import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { resellerAPI } from '@/lib/reseller-api'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const query = searchParams.get('q')

    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      )
    }

    // Extract domain name and extension
    const domainParts = query.toLowerCase().split('.')
    const domainName = domainParts[0]
    const requestedExtension = domainParts[1] || ''

    // Common TLDs to check
    const extensions = requestedExtension 
      ? [requestedExtension]
      : ['com', 'net', 'org', 'in', 'co', 'io', 'ai', 'xyz']

    // Build domain list to check
    const domainsToCheck = extensions.map(ext => `${domainName}.${ext}`)

    // Check if reseller API is configured
    const useResellerAPI = process.env.RESELLER_ID && process.env.RESELLER_API_KEY

    let results

    if (useResellerAPI) {
      // Use real reseller API
      console.log('Using Reseller API for domain availability check')
      results = await resellerAPI.checkBulkAvailability(domainsToCheck)
    } else {
      // Fallback to database/mock data for testing
      console.log('Using mock data - Configure RESELLER_ID and RESELLER_API_KEY for real checks')
      
      results = await Promise.all(
        domainsToCheck.map(async (fullDomain) => {
          // Check if domain exists in database
          const existingDomain = await prisma.domain.findFirst({
            where: { name: fullDomain }
          })

          if (existingDomain) {
            return {
              domain: fullDomain,
              available: existingDomain.isAvailable,
              price: existingDomain.price,
              isPremium: existingDomain.isPremium,
            }
          }

          // Default pricing based on extension
          const ext = fullDomain.split('.').pop() || 'com'
          const defaultPrices: { [key: string]: number } = {
            com: 999,
          net: 899,
          org: 799,
          in: 599,
          co: 1199,
          io: 2999,
          ai: 4999,
          xyz: 399,
        }

        return {
          domain: fullDomain,
          available: true,
          price: defaultPrices[ext] || 999,
          isPremium: ['io', 'ai'].includes(ext),
          inDatabase: false,
        }
      })
    )

    return NextResponse.json({ results })
  } catch (error) {
    console.error('Domain search error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
