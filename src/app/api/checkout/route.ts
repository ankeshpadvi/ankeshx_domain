import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user's cart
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

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      )
    }

    // Calculate total
    const totalAmount = cart.items.reduce(
      (sum: number, item: any) => sum + item.domain.price * item.years,
      0
    )

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        totalAmount,
        status: 'PENDING',
        paymentStatus: 'PENDING',
        items: {
          create: cart.items.map((item: any) => ({
            domainId: item.domainId,
            years: item.years,
            price: item.domain.price * item.years,
          })),
        },
      },
      include: {
        items: {
          include: {
            domain: true,
          },
        },
      },
    })

    // Create Stripe checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: cart.items.map((item: any) => ({
        price_data: {
          currency: 'inr',
          product_data: {
            name: `${item.domain.name} (${item.years} year${item.years > 1 ? 's' : ''})`,
            description: `Domain registration for ${item.domain.name}`,
          },
          unit_amount: Math.round(item.domain.price * item.years * 100), // Convert to paise
        },
        quantity: 1,
      })),
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/cart`,
      metadata: {
        orderId: order.id,
        userId: session.user.id,
      },
    })

    // Update order with payment ID
    await prisma.order.update({
      where: { id: order.id },
      data: { paymentId: checkoutSession.id },
    })

    return NextResponse.json({
      orderId: order.id,
      checkoutUrl: checkoutSession.url,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
