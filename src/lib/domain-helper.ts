// Domain Registration Handler
import { resellerAPI } from './reseller-api'
import { prisma } from './prisma'

interface DomainRegistrationData {
  domainName: string
  years: number
  userId: string
  orderId: string
  // Customer information
  customerName: string
  customerEmail: string
  customerPhone: string
  address: string
  city: string
  state: string
  country: string
  zipcode: string
}

export async function registerDomainWithReseller(
  data: DomainRegistrationData
): Promise<{
  success: boolean
  message: string
  registrationId?: string
}> {
  try {
    // Check if reseller API is configured
    const isConfigured = process.env.RESELLER_ID && process.env.RESELLER_API_KEY

    if (!isConfigured) {
      console.log('⚠️ Reseller API not configured - Demo mode')
      
      // In demo mode, just create a record in database
      await prisma.domain.upsert({
        where: { name: data.domainName },
        create: {
          name: data.domainName,
          extension: data.domainName.split('.').pop() || 'com',
          price: 999,
          isAvailable: false,
          isPremium: false,
        },
        update: {
          isAvailable: false,
        },
      })

      return {
        success: true,
        message: 'Domain registered successfully (Demo mode)',
        registrationId: `DEMO-${Date.now()}`,
      }
    }

    // Real registration with reseller API
    const registrationResult = await resellerAPI.registerDomain({
      domainName: data.domainName,
      years: data.years,
      customerId: data.userId,
      ns1: 'ns1.parkingcrew.net', // Default nameservers
      ns2: 'ns2.parkingcrew.net',
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      address: data.address,
      city: data.city,
      state: data.state,
      country: data.country,
      zipcode: data.zipcode,
    })

    if (registrationResult.success) {
      // Update domain status in database
      await prisma.domain.upsert({
        where: { name: data.domainName },
        create: {
          name: data.domainName,
          extension: data.domainName.split('.').pop() || 'com',
          price: 999,
          isAvailable: false,
          isPremium: false,
        },
        update: {
          isAvailable: false,
        },
      })

      return {
        success: true,
        message: 'Domain registered successfully',
        registrationId: registrationResult.orderId,
      }
    } else {
      return {
        success: false,
        message: registrationResult.error || 'Registration failed',
      }
    }
  } catch (error: any) {
    console.error('Domain registration error:', error)
    return {
      success: false,
      message: error.message || 'Failed to register domain',
    }
  }
}

// Calculate profit margin
export function calculateProfit(costPrice: number, sellingPrice: number): number {
  return sellingPrice - costPrice
}

// Get recommended selling price
export function getRecommendedPrice(tld: string): {
  cost: number
  recommended: number
  profit: number
} {
  const pricing: Record<string, { cost: number; recommended: number }> = {
    com: { cost: 700, recommended: 999 },
    in: { cost: 400, recommended: 699 },
    net: { cost: 750, recommended: 999 },
    org: { cost: 600, recommended: 899 },
    co: { cost: 1200, recommended: 1499 },
    io: { cost: 2500, recommended: 2999 },
    ai: { cost: 5000, recommended: 5999 },
    xyz: { cost: 200, recommended: 499 },
    tech: { cost: 800, recommended: 1199 },
    online: { cost: 600, recommended: 999 },
  }

  const price = pricing[tld] || { cost: 700, recommended: 999 }
  
  return {
    cost: price.cost,
    recommended: price.recommended,
    profit: price.recommended - price.cost,
  }
}

// Validate domain name
export function isValidDomainName(domain: string): {
  valid: boolean
  error?: string
} {
  // Basic validation
  const domainRegex = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i
  
  if (!domainRegex.test(domain)) {
    return {
      valid: false,
      error: 'Invalid domain name format',
    }
  }

  if (domain.length > 253) {
    return {
      valid: false,
      error: 'Domain name too long',
    }
  }

  const parts = domain.split('.')
  if (parts.length < 2) {
    return {
      valid: false,
      error: 'Domain must have an extension (e.g., .com)',
    }
  }

  return { valid: true }
}
