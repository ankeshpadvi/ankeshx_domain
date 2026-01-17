// Multi-Currency Support for Global Customers
// Automatically detect location and show prices in local currency

export interface Currency {
  code: string
  symbol: string
  name: string
  exchangeRate: number // Rate from INR
  markup: number // Additional markup for international
}

export const CURRENCIES: Record<string, Currency> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
    exchangeRate: 1,
    markup: 1.0,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    exchangeRate: 0.012, // 1 INR = 0.012 USD (approximately)
    markup: 1.25, // 25% higher for international
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    exchangeRate: 0.011,
    markup: 1.20,
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    exchangeRate: 0.0095,
    markup: 1.25,
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    name: 'Australian Dollar',
    exchangeRate: 0.019,
    markup: 1.25,
  },
  CAD: {
    code: 'CAD',
    symbol: 'C$',
    name: 'Canadian Dollar',
    exchangeRate: 0.017,
    markup: 1.25,
  },
  AED: {
    code: 'AED',
    symbol: 'د.إ',
    name: 'UAE Dirham',
    exchangeRate: 0.044,
    markup: 1.30,
  },
  SGD: {
    code: 'SGD',
    symbol: 'S$',
    name: 'Singapore Dollar',
    exchangeRate: 0.016,
    markup: 1.25,
  },
}

// Detect user's country from IP (requires external API)
export async function detectUserCountry(): Promise<string> {
  try {
    // Using ipapi.co (free tier: 1000 requests/day)
    const response = await fetch('https://ipapi.co/json/')
    const data = await response.json()
    return data.country_code || 'IN'
  } catch (error) {
    console.error('Failed to detect country:', error)
    return 'IN' // Default to India
  }
}

// Map country to currency
export function getCurrencyForCountry(countryCode: string): string {
  const countryToCurrency: Record<string, string> = {
    IN: 'INR',
    US: 'USD',
    GB: 'GBP',
    CA: 'CAD',
    AU: 'AUD',
    NZ: 'AUD',
    SG: 'SGD',
    AE: 'AED',
    SA: 'AED',
    // European countries
    DE: 'EUR',
    FR: 'EUR',
    IT: 'EUR',
    ES: 'EUR',
    NL: 'EUR',
    BE: 'EUR',
    AT: 'EUR',
    PT: 'EUR',
    IE: 'EUR',
  }

  return countryToCurrency[countryCode] || 'USD'
}

// Convert price from INR to target currency
export function convertPrice(
  priceINR: number,
  targetCurrency: string
): {
  amount: number
  formattedAmount: string
  currency: Currency
} {
  const currency = CURRENCIES[targetCurrency] || CURRENCIES.USD

  // Apply international markup
  const adjustedPrice = priceINR * currency.markup

  // Convert to target currency
  const convertedPrice = adjustedPrice * currency.exchangeRate

  // Round to appropriate decimal places
  const roundedPrice = Math.ceil(convertedPrice)

  return {
    amount: roundedPrice,
    formattedAmount: formatCurrency(roundedPrice, currency),
    currency,
  }
}

// Format currency with proper symbol and decimals
export function formatCurrency(amount: number, currency: Currency): string {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: currency.code === 'INR' ? 0 : 2,
    maximumFractionDigits: currency.code === 'INR' ? 0 : 2,
  }).format(amount)

  return `${currency.symbol}${formattedAmount}`
}

// Get exchange rates from external API (more accurate)
export async function updateExchangeRates(): Promise<Record<string, number>> {
  try {
    // Using exchangerate-api.com (free tier available)
    const response = await fetch(
      'https://api.exchangerate-api.com/v4/latest/INR'
    )
    const data = await response.json()
    return data.rates
  } catch (error) {
    console.error('Failed to fetch exchange rates:', error)
    // Return default rates
    return {
      USD: 0.012,
      EUR: 0.011,
      GBP: 0.0095,
      AUD: 0.019,
      CAD: 0.017,
      AED: 0.044,
      SGD: 0.016,
    }
  }
}

// Domain pricing by TLD (base prices in INR)
export const DOMAIN_PRICES_INR: Record<string, number> = {
  com: 999,
  net: 999,
  org: 899,
  in: 699,
  co: 1499,
  io: 2999,
  ai: 5999,
  xyz: 499,
  tech: 1199,
  online: 999,
  site: 799,
  store: 1299,
  app: 1999,
  dev: 1999,
}

// Get domain price in user's currency
export function getDomainPrice(
  tld: string,
  targetCurrency: string = 'INR'
): {
  amount: number
  formattedAmount: string
  currency: Currency
} {
  const basePriceINR = DOMAIN_PRICES_INR[tld] || 999
  return convertPrice(basePriceINR, targetCurrency)
}

// Payment gateway selection based on currency
export function getPaymentGateway(currency: string): 'razorpay' | 'stripe' {
  if (currency === 'INR') {
    return 'razorpay' // Better for India (2% fee, UPI)
  }
  return 'stripe' // Better for international (multi-currency)
}

// Example usage in components:
/*
// Get user's location and currency
const country = await detectUserCountry()
const currency = getCurrencyForCountry(country)

// Get price in user's currency
const price = getDomainPrice('com', currency)
console.log(price.formattedAmount) // "$15" or "₹999"

// Select appropriate payment gateway
const gateway = getPaymentGateway(currency)
console.log(gateway) // "razorpay" or "stripe"
*/

// Regional marketing messages
export const REGIONAL_MESSAGES: Record<string, string> = {
  IN: 'भारत में सबसे सस्ते डोमेन! 🇮🇳',
  US: 'Premium domains at the best price! 🇺🇸',
  GB: 'Register your domain today! 🇬🇧',
  EU: 'Professional domains for your business! 🇪🇺',
  AE: 'Premium domains for MENA region! 🇦🇪',
  AU: 'Australia\'s trusted domain provider! 🇦🇺',
  CA: 'Register your .ca domain today! 🇨🇦',
}

export function getRegionalMessage(countryCode: string): string {
  return REGIONAL_MESSAGES[countryCode] || REGIONAL_MESSAGES.US
}
