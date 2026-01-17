'use client'

import { useSearchParams } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { FiCheck, FiShoppingCart } from 'react-icons/fi'

interface DomainResult {
  domain: string
  available: boolean
  price: number
  isPremium: boolean
}

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q')
  const [results, setResults] = useState<DomainResult[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (query) {
      searchDomains(query)
    }
  }, [query])

  const searchDomains = async (searchQuery: string) => {
    setIsLoading(true)
    try {
      const response = await axios.get(`/api/domains/search?q=${encodeURIComponent(searchQuery)}`)
      setResults(response.data.results)
    } catch (error) {
      toast.error('Failed to search domains')
    } finally {
      setIsLoading(false)
    }
  }

  const addToCart = async (domain: DomainResult) => {
    try {
      await axios.post('/api/cart', {
        domainId: domain.domain,
        years: 1,
      })
      toast.success('Added to cart!')
    } catch (error) {
      toast.error('Failed to add to cart')
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">
        Search Results for "{query}"
      </h1>

      {isLoading ? (
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Searching domains...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((result) => (
            <div
              key={result.domain}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex items-center justify-between"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{result.domain}</h3>
                <div className="flex items-center gap-4">
                  {result.available ? (
                    <span className="flex items-center text-green-600 font-semibold">
                      <FiCheck className="mr-2" /> Available
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">Not Available</span>
                  )}
                  {result.isPremium && (
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Premium
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  ₹{result.price}
                </div>
                <p className="text-sm text-gray-500 mb-4">per year</p>
                {result.available && (
                  <button
                    onClick={() => addToCart(result)}
                    className="btn-primary flex items-center gap-2"
                  >
                    <FiShoppingCart />
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    }>
      <SearchContent />
    </Suspense>
  )
}
