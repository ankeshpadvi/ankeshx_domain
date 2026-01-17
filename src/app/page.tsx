'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FiSearch } from 'react-icons/fi'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const popularExtensions = [
    { ext: '.com', price: '₹999', color: 'bg-blue-500' },
    { ext: '.in', price: '₹599', color: 'bg-green-500' },
    { ext: '.io', price: '₹2999', color: 'bg-purple-500' },
    { ext: '.ai', price: '₹4999', color: 'bg-pink-500' },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
          Find Your Perfect Domain
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Search millions of domains and get yours today
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for your domain name..."
              className="input-field pr-32 text-lg h-16"
            />
            <button
              type="submit"
              className="absolute right-2 btn-primary h-12 flex items-center gap-2"
            >
              <FiSearch className="w-5 h-5" />
              Search
            </button>
          </div>
        </form>
      </div>

      {/* Popular Extensions */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-bold text-center mb-8">Popular Extensions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {popularExtensions.map((item) => (
            <div
              key={item.ext}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setSearchQuery(`yourname${item.ext}`)}
            >
              <div className={`${item.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-white text-2xl font-bold">{item.ext}</span>
              </div>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{item.price}</p>
              <p className="text-sm text-gray-500">per year</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiSearch className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Easy Search</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Find the perfect domain with our powerful search tool
          </p>
        </div>

        <div className="text-center p-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🔒</span>
          </div>
          <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Safe and secure payment processing with Stripe
          </p>
        </div>

        <div className="text-center p-6">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚡</span>
          </div>
          <h3 className="text-xl font-bold mb-2">Instant Setup</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Get your domain registered and ready to use immediately
          </p>
        </div>
      </div>
    </div>
  )
}
