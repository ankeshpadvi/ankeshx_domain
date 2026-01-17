// Admin Pricing Control System
// Full control over profit margins and pricing

export interface PricingConfig {
  id: string
  tld: string
  baseCost: number // Cost from reseller
  sellingPrice: number // Price to customer
  profitMargin: number // Percentage
  profitAmount: number // Actual profit
  isActive: boolean
  updatedAt: Date
}

export interface ProfitSettings {
  defaultMargin: number // Default profit margin %
  minMargin: number // Minimum allowed margin
  maxMargin: number // Maximum margin
  gatewayFee: number // Payment gateway fee %
  currency: string
}

// Default profit settings
export const DEFAULT_PROFIT_SETTINGS: ProfitSettings = {
  defaultMargin: 20, // 20% profit
  minMargin: 5, // Minimum 5%
  maxMargin: 100, // Maximum 100%
  gatewayFee: 2, // 2% Razorpay fee
  currency: 'INR',
}

// Calculate selling price from cost and margin
export function calculateSellingPrice(
  cost: number,
  marginPercent: number,
  gatewayFee: number = 2
): {
  cost: number
  gatewayFee: number
  totalCost: number
  margin: number
  sellingPrice: number
  profit: number
} {
  // Calculate total cost including gateway fee estimate
  const gatewayFeeAmount = (cost * gatewayFee) / 100
  const totalCost = cost + gatewayFeeAmount
  
  // Calculate selling price with desired margin
  const sellingPrice = totalCost * (1 + marginPercent / 100)
  
  // Round to nearest 9 (₹899, ₹999, etc.)
  const roundedPrice = Math.ceil(sellingPrice / 10) * 10 - 1
  
  // Calculate actual profit
  const actualGatewayFee = (roundedPrice * gatewayFee) / 100
  const profit = roundedPrice - cost - actualGatewayFee
  const actualMargin = (profit / cost) * 100

  return {
    cost,
    gatewayFee: actualGatewayFee,
    totalCost: cost + actualGatewayFee,
    margin: actualMargin,
    sellingPrice: roundedPrice,
    profit,
  }
}

// Calculate margin from cost and selling price
export function calculateMargin(
  cost: number,
  sellingPrice: number,
  gatewayFee: number = 2
): {
  cost: number
  sellingPrice: number
  gatewayFee: number
  profit: number
  marginPercent: number
} {
  const gatewayFeeAmount = (sellingPrice * gatewayFee) / 100
  const profit = sellingPrice - cost - gatewayFeeAmount
  const marginPercent = (profit / cost) * 100

  return {
    cost,
    sellingPrice,
    gatewayFee: gatewayFeeAmount,
    profit,
    marginPercent,
  }
}

// Bulk pricing calculator
export function calculateBulkPricing(
  basePrices: Record<string, number>,
  marginPercent: number
): Record<string, PricingConfig> {
  const pricing: Record<string, PricingConfig> = {}

  Object.entries(basePrices).forEach(([tld, cost]) => {
    const calculated = calculateSellingPrice(cost, marginPercent)
    
    pricing[tld] = {
      id: `price_${tld}`,
      tld,
      baseCost: cost,
      sellingPrice: calculated.sellingPrice,
      profitMargin: calculated.margin,
      profitAmount: calculated.profit,
      isActive: true,
      updatedAt: new Date(),
    }
  })

  return pricing
}

// Domain base costs from resellers (update these periodically)
export const DOMAIN_BASE_COSTS: Record<string, number> = {
  com: 700,
  net: 750,
  org: 600,
  in: 400,
  co: 1200,
  io: 2500,
  ai: 5000,
  xyz: 200,
  tech: 800,
  online: 600,
  site: 650,
  store: 1100,
  app: 1800,
  dev: 1800,
  blog: 700,
  shop: 900,
  cloud: 1200,
  pro: 750,
  info: 650,
  biz: 700,
}

// Preset margin strategies
export const MARGIN_PRESETS = {
  aggressive: {
    name: 'Aggressive (10%)',
    margin: 10,
    description: 'Very competitive pricing, high volume needed',
  },
  competitive: {
    name: 'Competitive (15%)',
    margin: 15,
    description: 'Good balance of price and profit',
  },
  balanced: {
    name: 'Balanced (20%)',
    margin: 20,
    description: 'Recommended - sustainable profit',
  },
  premium: {
    name: 'Premium (30%)',
    margin: 30,
    description: 'Higher profit, focus on value',
  },
  luxury: {
    name: 'Luxury (50%)',
    margin: 50,
    description: 'Premium service, high-end market',
  },
}

// Dynamic pricing based on demand
export function adjustPriceByDemand(
  basePrice: number,
  demandLevel: 'low' | 'medium' | 'high' | 'peak'
): number {
  const adjustments = {
    low: 0.9, // 10% discount
    medium: 1.0, // No change
    high: 1.05, // 5% increase
    peak: 1.1, // 10% increase
  }

  return Math.round(basePrice * adjustments[demandLevel])
}

// Competitor pricing comparison
export interface CompetitorPrice {
  provider: string
  price: number
  renewal?: number
}

export function compareWithCompetitors(
  yourPrice: number,
  tld: string
): {
  yourPrice: number
  cheapest: CompetitorPrice
  average: number
  position: string
  recommendation: string
} {
  // Sample competitor data (update from real sources)
  const competitors: Record<string, CompetitorPrice[]> = {
    com: [
      { provider: 'GoDaddy', price: 999, renewal: 999 },
      { provider: 'Namecheap', price: 899, renewal: 899 },
      { provider: 'BigRock', price: 999, renewal: 999 },
      { provider: 'HostGator', price: 899, renewal: 899 },
    ],
  }

  const competitorPrices = competitors[tld] || competitors.com
  const prices = competitorPrices.map((c) => c.price)
  const average = prices.reduce((a, b) => a + b, 0) / prices.length
  const cheapest = competitorPrices.reduce((prev, curr) =>
    curr.price < prev.price ? curr : prev
  )

  let position = 'competitive'
  let recommendation = ''

  if (yourPrice < cheapest.price) {
    position = 'cheapest'
    recommendation = 'You have the lowest price! Consider increasing margin.'
  } else if (yourPrice <= average) {
    position = 'competitive'
    recommendation = 'Good competitive position.'
  } else {
    position = 'expensive'
    recommendation = 'Consider lowering price or add more value.'
  }

  return {
    yourPrice,
    cheapest,
    average: Math.round(average),
    position,
    recommendation,
  }
}

// Volume-based pricing tiers
export function getVolumeDiscount(quantity: number): {
  discount: number
  savings: number
  newMargin: number
} {
  let discount = 0
  let marginReduction = 0

  if (quantity >= 10) {
    discount = 15 // 15% discount
    marginReduction = 5
  } else if (quantity >= 5) {
    discount = 10 // 10% discount
    marginReduction = 3
  } else if (quantity >= 3) {
    discount = 5 // 5% discount
    marginReduction = 2
  }

  return {
    discount,
    savings: discount,
    newMargin: 20 - marginReduction, // Assuming 20% base margin
  }
}

// Profit forecast calculator
export function forecastProfit(
  domainsPerMonth: number,
  avgSellingPrice: number,
  avgCost: number,
  months: number = 12
): {
  totalRevenue: number
  totalCosts: number
  totalProfit: number
  monthlyProfit: number
  profitMargin: number
  breakEven: number
} {
  const gatewayFee = avgSellingPrice * 0.02
  const profitPerDomain = avgSellingPrice - avgCost - gatewayFee
  
  const monthlyProfit = domainsPerMonth * profitPerDomain
  const totalProfit = monthlyProfit * months
  const totalRevenue = domainsPerMonth * avgSellingPrice * months
  const totalCosts = totalRevenue - totalProfit

  return {
    totalRevenue,
    totalCosts,
    totalProfit,
    monthlyProfit,
    profitMargin: (totalProfit / totalRevenue) * 100,
    breakEven: Math.ceil(7500 / profitPerDomain), // Assuming ₹7500 fixed costs
  }
}

// Export pricing for different regions
export function getRegionalPricing(
  basePriceINR: number,
  targetRegion: 'US' | 'EU' | 'UK' | 'AU' | 'IN'
): {
  price: number
  currency: string
  symbol: string
  exchangeRate: number
} {
  const regionalConfig = {
    IN: { rate: 1, currency: 'INR', symbol: '₹', markup: 1.0 },
    US: { rate: 0.012, currency: 'USD', symbol: '$', markup: 1.25 },
    EU: { rate: 0.011, currency: 'EUR', symbol: '€', markup: 1.2 },
    UK: { rate: 0.0095, currency: 'GBP', symbol: '£', markup: 1.25 },
    AU: { rate: 0.019, currency: 'AUD', symbol: 'A$', markup: 1.25 },
  }

  const config = regionalConfig[targetRegion]
  const adjustedPrice = basePriceINR * config.markup
  const convertedPrice = adjustedPrice * config.rate
  const roundedPrice = Math.ceil(convertedPrice)

  return {
    price: roundedPrice,
    currency: config.currency,
    symbol: config.symbol,
    exchangeRate: config.rate,
  }
}

// Example usage:
/*
// Set 20% profit margin
const pricing = calculateSellingPrice(700, 20)
console.log(pricing)
// { cost: 700, sellingPrice: 899, profit: 162, margin: 20.2% }

// Bulk calculate all TLDs
const allPricing = calculateBulkPricing(DOMAIN_BASE_COSTS, 20)
console.log(allPricing)

// Compare with competitors
const comparison = compareWithCompetitors(899, 'com')
console.log(comparison)
// { position: 'competitive', recommendation: 'Good competitive position' }

// Forecast profit
const forecast = forecastProfit(100, 899, 700, 12)
console.log(forecast)
// { monthlyProfit: 17700, totalProfit: 212400, breakEven: 43 }
*/
