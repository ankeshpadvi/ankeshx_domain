// Razorpay Integration for Indian Payments
// Better than Stripe for India: 2% fee vs 2.9%, UPI support, faster settlements

import Razorpay from 'razorpay'

// Initialize Razorpay instance
export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
})

interface CreateOrderParams {
  amount: number // Amount in rupees
  currency?: string
  receipt?: string
  notes?: Record<string, any>
}

// Create Razorpay order
export async function createRazorpayOrder(params: CreateOrderParams) {
  try {
    const order = await razorpay.orders.create({
      amount: Math.round(params.amount * 100), // Convert to paise
      currency: params.currency || 'INR',
      receipt: params.receipt || `receipt_${Date.now()}`,
      notes: params.notes || {},
    })

    return {
      success: true,
      order,
    }
  } catch (error: any) {
    console.error('Razorpay order creation failed:', error)
    return {
      success: false,
      error: error.message,
    }
  }
}

// Verify payment signature
export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  try {
    const crypto = require('crypto')
    const secret = process.env.RAZORPAY_KEY_SECRET || ''
    
    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex')

    return generated_signature === signature
  } catch (error) {
    console.error('Signature verification failed:', error)
    return false
  }
}

// Fetch payment details
export async function getRazorpayPayment(paymentId: string) {
  try {
    const payment = await razorpay.payments.fetch(paymentId)
    return {
      success: true,
      payment,
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

// Create refund
export async function createRazorpayRefund(
  paymentId: string,
  amount?: number
) {
  try {
    const refund = await razorpay.payments.refund(paymentId, {
      amount: amount ? Math.round(amount * 100) : undefined,
    })

    return {
      success: true,
      refund,
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    }
  }
}

// Verify webhook signature
export function verifyRazorpayWebhook(
  webhookBody: string,
  webhookSignature: string
): boolean {
  try {
    const crypto = require('crypto')
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || ''
    
    const expected_signature = crypto
      .createHmac('sha256', secret)
      .update(webhookBody)
      .digest('hex')

    return expected_signature === webhookSignature
  } catch (error) {
    console.error('Webhook verification failed:', error)
    return false
  }
}

// Format amount for display
export function formatRazorpayAmount(paiseAmount: number): string {
  return `₹${(paiseAmount / 100).toFixed(2)}`
}

// Payment status types
export enum RazorpayPaymentStatus {
  CREATED = 'created',
  AUTHORIZED = 'authorized',
  CAPTURED = 'captured',
  REFUNDED = 'refunded',
  FAILED = 'failed',
}

// Supported payment methods
export const RAZORPAY_PAYMENT_METHODS = {
  card: 'Credit/Debit Card',
  upi: 'UPI',
  netbanking: 'Net Banking',
  wallet: 'Wallets',
  emi: 'EMI',
}
