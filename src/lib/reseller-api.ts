// ResellerClub API Integration
// Documentation: https://manage.resellerclub.com/kb/answer/744

interface ResellerClubConfig {
  resellerId: string
  apiKey: string
  baseUrl: string
  testMode: boolean
}

class ResellerClubAPI {
  private config: ResellerClubConfig

  constructor() {
    this.config = {
      resellerId: process.env.RESELLER_ID || '',
      apiKey: process.env.RESELLER_API_KEY || '',
      baseUrl: process.env.RESELLER_API_URL || 'https://httpapi.com/api',
      testMode: process.env.RESELLER_TEST_MODE === 'true',
    }
  }

  private async makeRequest(endpoint: string, params: Record<string, any>) {
    const url = new URL(`${this.config.baseUrl}${endpoint}`)
    
    // Add authentication
    url.searchParams.append('auth-userid', this.config.resellerId)
    url.searchParams.append('api-key', this.config.apiKey)
    
    // Add other parameters
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value))
    })

    const response = await fetch(url.toString())
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`)
    }

    return response.json()
  }

  // Check domain availability
  async checkAvailability(domainName: string): Promise<{
    available: boolean
    domain: string
  }> {
    try {
      const response = await this.makeRequest('/domains/available.json', {
        'domain-name': domainName.split('.'),
        'tlds': [domainName.split('.').pop()],
      })

      return {
        available: response.status === 'available',
        domain: domainName,
      }
    } catch (error) {
      console.error('Domain availability check failed:', error)
      throw error
    }
  }

  // Get domain pricing
  async getDomainPricing(tld: string): Promise<number> {
    try {
      const response = await this.makeRequest('/products/customer-price.json', {
        'product-key': `domreg-${tld}`,
      })

      return parseFloat(response.sellingcurrencyprice || '999')
    } catch (error) {
      console.error('Failed to get pricing:', error)
      
      // Fallback pricing
      const defaultPrices: Record<string, number> = {
        com: 999,
        in: 699,
        net: 999,
        org: 899,
        co: 1499,
        io: 2999,
        ai: 5999,
        xyz: 499,
      }
      
      return defaultPrices[tld] || 999
    }
  }

  // Register domain
  async registerDomain(params: {
    domainName: string
    years: number
    customerId: string
    ns1: string
    ns2: string
    // Customer details
    customerName: string
    customerEmail: string
    customerPhone: string
    address: string
    city: string
    state: string
    country: string
    zipcode: string
  }): Promise<{
    success: boolean
    orderId?: string
    error?: string
  }> {
    try {
      const response = await this.makeRequest('/domains/register.json', {
        'domain-name': params.domainName,
        years: params.years,
        'customer-id': params.customerId,
        ns: [params.ns1, params.ns2],
        'invoice-option': 'NoInvoice',
        'protect-privacy': true,
      })

      return {
        success: response.status === 'Success',
        orderId: response.orderid,
      }
    } catch (error: any) {
      console.error('Domain registration failed:', error)
      return {
        success: false,
        error: error.message,
      }
    }
  }

  // Transfer domain
  async transferDomain(params: {
    domainName: string
    authCode: string
    customerId: string
  }): Promise<{
    success: boolean
    transferId?: string
    error?: string
  }> {
    try {
      const response = await this.makeRequest('/domains/transfer.json', {
        'domain-name': params.domainName,
        'auth-code': params.authCode,
        'customer-id': params.customerId,
        'invoice-option': 'NoInvoice',
      })

      return {
        success: response.status === 'Success',
        transferId: response.orderid,
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      }
    }
  }

  // Get domain details
  async getDomainDetails(domainName: string): Promise<any> {
    try {
      const response = await this.makeRequest('/domains/details.json', {
        'domain-name': domainName,
        options: 'All',
      })

      return response
    } catch (error) {
      console.error('Failed to get domain details:', error)
      throw error
    }
  }

  // Renew domain
  async renewDomain(params: {
    orderId: string
    years: number
    currentExpiryDate: string
  }): Promise<{
    success: boolean
    error?: string
  }> {
    try {
      const response = await this.makeRequest('/domains/renew.json', {
        'order-id': params.orderId,
        years: params.years,
        'exp-date': params.currentExpiryDate,
        'invoice-option': 'NoInvoice',
      })

      return {
        success: response.status === 'Success',
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      }
    }
  }

  // Bulk domain availability check
  async checkBulkAvailability(domains: string[]): Promise<
    Array<{
      domain: string
      available: boolean
      price: number
    }>
  > {
    const results = await Promise.all(
      domains.map(async (domain) => {
        try {
          const availability = await this.checkAvailability(domain)
          const tld = domain.split('.').pop() || 'com'
          const price = await this.getDomainPricing(tld)

          return {
            domain,
            available: availability.available,
            price,
          }
        } catch (error) {
          console.error(`Failed to check ${domain}:`, error)
          return {
            domain,
            available: false,
            price: 999,
          }
        }
      })
    )

    return results
  }
}

// Export singleton instance
export const resellerAPI = new ResellerClubAPI()

// Alternative: GoDaddy API
export class GoDaddyAPI {
  // Implementation for GoDaddy reseller API
  // Similar structure to ResellerClubAPI
}

// Alternative: Namecheap API
export class NamecheapAPI {
  // Implementation for Namecheap reseller API
  // Similar structure to ResellerClubAPI
}
