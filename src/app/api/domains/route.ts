import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const category = searchParams.get('category')
    const isPremium = searchParams.get('premium')
    
    const domains = await prisma.domain.findMany({
      where: {
        isAvailable: true,
        ...(category && { category }),
        ...(isPremium && { isPremium: isPremium === 'true' }),
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    return NextResponse.json({ domains })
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

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { name, extension, price, isPremium, category, description } = body

    const domain = await prisma.domain.create({
      data: {
        name: `${name}.${extension}`,
        extension,
        price: parseFloat(price),
        isPremium: isPremium || false,
        category,
        description,
        isAvailable: true,
      }
    })

    return NextResponse.json({ domain }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
