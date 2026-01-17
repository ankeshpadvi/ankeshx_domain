import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error) {
    console.error('Webhook signature verification failed:', error)
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    )
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const orderId = session.metadata?.orderId

    if (orderId) {
      // Update order status
      await prisma.order.update({
        where: { id: orderId },
        data: {
          status: 'COMPLETED',
          paymentStatus: 'PAID',
        },
      })

      // Get order items
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { items: true },
      })

      if (order) {
        // Mark domains as unavailable
        for (const item of order.items) {
          await prisma.domain.update({
            where: { id: item.domainId },
            data: { isAvailable: false },
          })
        }

        // Clear user's cart
        const cart = await prisma.cart.findUnique({
          where: { userId: order.userId },
        })

        if (cart) {
          await prisma.cartItem.deleteMany({
            where: { cartId: cart.id },
          })
        }
      }
    }
  }

  return NextResponse.json({ received: true })
}
