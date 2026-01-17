'use client'

// Admin Pricing Dashboard Component
// Easy UI to control all pricing and margins

import { useState, useEffect } from 'react'
import { 
  calculateSellingPrice, 
  calculateMargin,
  DOMAIN_BASE_COSTS,
  MARGIN_PRESETS,
  compareWithCompetitors,
  forecastProfit 
} from '@/lib/pricing-control'

export default function PricingControlDashboard() {
  const [selectedTLD, setSelectedTLD] = useState('com')
  const [baseCost, setBaseCost] = useState(700)
  const [profitMargin, setProfitMargin] = useState(20)
  const [sellingPrice, setSellingPrice] = useState(899)
  const [mode, setMode] = useState<'margin' | 'price'>('margin')

  // Calculate pricing when margin changes
  useEffect(() => {
    if (mode === 'margin') {
      const calculated = calculateSellingPrice(baseCost, profitMargin)
      setSellingPrice(calculated.sellingPrice)
    }
  }, [baseCost, profitMargin, mode])

  // Calculate margin when price changes
  useEffect(() => {
    if (mode === 'price') {
      const calculated = calculateMargin(baseCost, sellingPrice)
      setProfitMargin(Math.round(calculated.marginPercent))
    }
  }, [baseCost, sellingPrice, mode])

  const currentPricing = mode === 'margin' 
    ? calculateSellingPrice(baseCost, profitMargin)
    : calculateMargin(baseCost, sellingPrice)

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Pricing Control Center</h1>

      {/* Quick Preset Buttons */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Quick Presets</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {Object.entries(MARGIN_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => {
                setProfitMargin(preset.margin)
                setMode('margin')
              }}
              className={`p-4 rounded-lg border-2 transition-all ${
                profitMargin === preset.margin
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="font-bold text-lg">{preset.margin}%</div>
              <div className="text-sm text-gray-600">{preset.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Pricing Calculator */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Set Your Pricing</h2>
          
          {/* TLD Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Domain Extension</label>
            <select
              value={selectedTLD}
              onChange={(e) => {
                setSelectedTLD(e.target.value)
                setBaseCost(DOMAIN_BASE_COSTS[e.target.value] || 700)
              }}
              className="w-full p-2 border rounded"
            >
              {Object.keys(DOMAIN_BASE_COSTS).map((tld) => (
                <option key={tld} value={tld}>.{tld}</option>
              ))}
            </select>
          </div>

          {/* Base Cost */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Base Cost (from reseller)
            </label>
            <input
              type="number"
              value={baseCost}
              onChange={(e) => setBaseCost(Number(e.target.value))}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Mode Toggle */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Control Mode</label>
            <div className="flex gap-2">
              <button
                onClick={() => setMode('margin')}
                className={`flex-1 p-2 rounded ${
                  mode === 'margin'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100'
                }`}
              >
                By Margin %
              </button>
              <button
                onClick={() => setMode('price')}
                className={`flex-1 p-2 rounded ${
                  mode === 'price'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100'
                }`}
              >
                By Price
              </button>
            </div>
          </div>

          {/* Profit Margin Slider */}
          {mode === 'margin' && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Profit Margin: {profitMargin}%
              </label>
              <input
                type="range"
                min="5"
                max="100"
                value={profitMargin}
                onChange={(e) => setProfitMargin(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>5% (Low)</span>
                <span>50% (Medium)</span>
                <span>100% (High)</span>
              </div>
            </div>
          )}

          {/* Selling Price Input */}
          {mode === 'price' && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Selling Price
              </label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="w-full p-2 border rounded"
              />
            </div>
          )}
        </div>

        {/* Results Section */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Pricing Breakdown</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-white rounded">
              <span className="text-gray-600">Base Cost</span>
              <span className="font-bold">₹{currentPricing.cost}</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-white rounded">
              <span className="text-gray-600">Gateway Fee (2%)</span>
              <span className="font-bold text-red-600">
                -₹{currentPricing.gatewayFee.toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-white rounded">
              <span className="text-gray-600">Total Cost</span>
              <span className="font-bold">
                ₹{(currentPricing.cost + currentPricing.gatewayFee).toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-green-100 rounded border-2 border-green-500">
              <span className="font-semibold">Your Profit</span>
              <span className="font-bold text-green-700 text-xl">
                ₹{currentPricing.profit.toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-blue-100 rounded border-2 border-blue-500">
              <span className="font-semibold">Selling Price</span>
              <span className="font-bold text-blue-700 text-2xl">
                ₹{currentPricing.sellingPrice}
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-purple-100 rounded">
              <span className="font-semibold">Profit Margin</span>
              <span className="font-bold text-purple-700">
                {currentPricing.marginPercent?.toFixed(1) || 
                 currentPricing.margin?.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Volume Projections */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Profit Projections</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {[50, 100, 200, 500].map((volume) => {
            const monthlyProfit = volume * currentPricing.profit
            const annualProfit = monthlyProfit * 12
            
            return (
              <div key={volume} className="p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">
                  {volume} domains/month
                </div>
                <div className="text-2xl font-bold text-green-600 mb-1">
                  ₹{monthlyProfit.toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">
                  Annual: ₹{annualProfit.toLocaleString()}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* All TLDs Pricing Table */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">
          All Domains at {profitMargin}% Margin
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Extension</th>
                <th className="p-3 text-right">Cost</th>
                <th className="p-3 text-right">Selling Price</th>
                <th className="p-3 text-right">Profit</th>
                <th className="p-3 text-right">Margin</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(DOMAIN_BASE_COSTS).map(([tld, cost]) => {
                const calc = calculateSellingPrice(cost, profitMargin)
                return (
                  <tr key={tld} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-semibold">.{tld}</td>
                    <td className="p-3 text-right">₹{cost}</td>
                    <td className="p-3 text-right font-bold text-blue-600">
                      ₹{calc.sellingPrice}
                    </td>
                    <td className="p-3 text-right font-bold text-green-600">
                      ₹{calc.profit.toFixed(0)}
                    </td>
                    <td className="p-3 text-right text-purple-600">
                      {calc.margin.toFixed(1)}%
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export/Save Section */}
      <div className="bg-blue-50 p-6 rounded-lg shadow mt-6">
        <h3 className="font-semibold mb-3">Ready to Apply?</h3>
        <div className="flex gap-3">
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Save Pricing
          </button>
          <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Export CSV
          </button>
          <button className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700">
            Print Report
          </button>
        </div>
      </div>
    </div>
  )
}
