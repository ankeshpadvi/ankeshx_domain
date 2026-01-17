import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const cart = await prisma.cart.findUnique({
      where: { userId: session.user.id },
      include: {
        items: {
          include: {
            domain: true,
          },
        },
      },
    })

    if (!cart) {
      return NextResponse.json({ cart: null, items: [], total: 0 })
    }

    const total = cart.items.reduce(
      (sum: number, item: any) => sum + item.domain.price * item.years,
      0
    )

    return NextResponse.json({ cart, items: cart.items, total })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { domainId, years = 1 } = body

    // Verify domain exists and is available
    const domain = await prisma.domain.findUnique({
      where: { id: domainId },
    })

    if (!domain || !domain.isAvailable) {
      return NextResponse.json(
        { error: 'Domain not available' },
        { status: 400 }
      )
    }

    // Get or create cart
    let cart = await prisma.cart.findUnique({
      where: { userId: session.user.id },
    })

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: session.user.id },
      })
    }

    // Add item to cart
    const cartItem = await prisma.cartItem.upsert({
      where: {
        cartId_domainId: {
          cartId: cart.id,
          domainId: domainId,
        },
      },
      update: { years },
      create: {
        cartId: cart.id,
        domainId: domainId,
        years,
      },
      include: {
        domain: true,
      },
    })

    return NextResponse.json({ cartItem }, { status: 201 })
  } catch (error) {
    console.error('Cart error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const searchParams = req.nextUrl.searchParams
    const itemId = searchParams.get('itemId')

    if (!itemId) {
      return NextResponse.json(
        { error: 'Item ID is required' },
        { status: 400 }
      )
    }

    await prisma.cartItem.delete({
      where: { id: itemId },
    })

    return NextResponse.json({ message: 'Item removed from cart' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
