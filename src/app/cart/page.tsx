'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import { FiTrash2 } from 'react-icons/fi'

interface CartItem {
  id: string
  years: number
  domain: {
    id: string
    name: string
    price: number
  }
}

export default function CartPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      fetchCart()
    }
  }, [status])

  const fetchCart = async () => {
    try {
      const response = await axios.get('/api/cart')
      setCartItems(response.data.items || [])
      setTotal(response.data.total || 0)
    } catch (error) {
      toast.error('Failed to load cart')
    } finally {
      setIsLoading(false)
    }
  }

  const removeItem = async (itemId: string) => {
    try {
      await axios.delete(`/api/cart?itemId=${itemId}`)
      toast.success('Item removed from cart')
      fetchCart()
    } catch (error) {
      toast.error('Failed to remove item')
    }
  }

  const handleCheckout = async () => {
    setIsCheckingOut(true)
    try {
      const response = await axios.post('/api/checkout')
      if (response.data.checkoutUrl) {
        window.location.href = response.data.checkoutUrl
      }
    } catch (error) {
      toast.error('Failed to proceed to checkout')
      setIsCheckingOut(false)
    }
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
          <button onClick={() => router.push('/')} className="btn-primary">
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex items-center justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.domain.name}</h3>
                  <p className="text-gray-600">
                    {item.years} year{item.years > 1 ? 's' : ''} - ₹{item.domain.price * item.years}
                  </p>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 hover:text-red-700 p-2"
                >
                  <FiTrash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-4">
              <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between font-bold text-xl border-t pt-2">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full btn-primary disabled:opacity-50"
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
