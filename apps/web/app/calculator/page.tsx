'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { Button } from '../components/ui/Button'
import { 
  CalculatorIcon, 
  CurrencyDollarIcon, 
  HomeIcon, 
  ChartBarIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

interface CalculatorResults {
  maxHomePrice: number
  monthlyPayment: number
  downPayment: number
  loanAmount: number
  monthlyInsurance: number
  monthlyTaxes: number
  monthlyPMI: number
  totalMonthlyPayment: number
  debtToIncomeRatio: number
  isAffordable: boolean
  affordabilityMessage: string
}

export default function AffordabilityCalculator() {
  const [formData, setFormData] = useState({
    annualIncome: '',
    monthlyDebt: '',
    downPaymentPercent: '20',
    interestRate: '7.5',
    loanTerm: '30',
    monthlyInsurance: '150',
    monthlyTaxes: '300',
    creditScore: '720'
  })

  const [results, setResults] = useState<CalculatorResults | null>(null)
  const [showResults, setShowResults] = useState(false)

  const calculateAffordability = () => {
    const annualIncome = parseFloat(formData.annualIncome) || 0
    const monthlyDebt = parseFloat(formData.monthlyDebt) || 0
    const downPaymentPercent = parseFloat(formData.downPaymentPercent) / 100
    const interestRate = parseFloat(formData.interestRate) / 100 / 12 // Monthly rate
    const loanTerm = parseInt(formData.loanTerm) * 12 // Total months
    const monthlyInsurance = parseFloat(formData.monthlyInsurance) || 0
    const monthlyTaxes = parseFloat(formData.monthlyTaxes) || 0

    // Calculate maximum monthly payment (28% rule)
    const maxMonthlyPayment = (annualIncome / 12) * 0.28 - monthlyDebt

    // Calculate loan amount from monthly payment
    const monthlyPayment = maxMonthlyPayment - monthlyInsurance - monthlyTaxes
    const loanAmount = monthlyPayment * ((1 - Math.pow(1 + interestRate, -loanTerm)) / interestRate)

    // Calculate maximum home price
    const maxHomePrice = loanAmount / (1 - downPaymentPercent)
    const downPayment = maxHomePrice * downPaymentPercent

    // Calculate PMI if down payment is less than 20%
    let monthlyPMI = 0
    if (downPaymentPercent < 0.2) {
      monthlyPMI = (maxHomePrice * 0.005) / 12 // 0.5% annually
    }

    // Recalculate total monthly payment with PMI
    const totalMonthlyPayment = monthlyPayment + monthlyInsurance + monthlyTaxes + monthlyPMI

    // Calculate debt-to-income ratio
    const debtToIncomeRatio = ((totalMonthlyPayment + monthlyDebt) * 12) / annualIncome

    // Determine affordability
    const isAffordable = debtToIncomeRatio <= 0.36 && maxHomePrice > 0

    let affordabilityMessage = ''
    if (isAffordable) {
      affordabilityMessage = 'Great! You can afford this home based on your financial situation.'
    } else if (debtToIncomeRatio > 0.36) {
      affordabilityMessage = 'Your debt-to-income ratio is too high. Consider reducing debt or increasing income.'
    } else {
      affordabilityMessage = 'Unable to calculate affordability with current inputs.'
    }

    const calculatedResults: CalculatorResults = {
      maxHomePrice,
      monthlyPayment,
      downPayment,
      loanAmount,
      monthlyInsurance,
      monthlyTaxes,
      monthlyPMI,
      totalMonthlyPayment,
      debtToIncomeRatio,
      isAffordable,
      affordabilityMessage
    }

    setResults(calculatedResults)
    setShowResults(true)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercent = (percent: number) => {
    return `${(percent * 100).toFixed(1)}%`
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
              <CalculatorIcon className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Affordability Calculator
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Calculate how much home you can afford based on your income, debt, and financial situation.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <ChartBarIcon className="w-6 h-6 mr-3 text-blue-600" />
              Your Financial Information
            </h2>

            <div className="space-y-6">
              {/* Annual Income */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Income
                </label>
                <div className="relative">
                  <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.annualIncome}
                    onChange={(e) => handleInputChange('annualIncome', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="75000"
                  />
                </div>
              </div>

              {/* Monthly Debt */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Debt Payments
                </label>
                <div className="relative">
                  <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.monthlyDebt}
                    onChange={(e) => handleInputChange('monthlyDebt', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="500"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">Credit cards, car loans, student loans, etc.</p>
              </div>

              {/* Down Payment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Down Payment Percentage
                </label>
                <select
                  value={formData.downPaymentPercent}
                  onChange={(e) => handleInputChange('downPaymentPercent', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="3">3% (FHA Loan)</option>
                  <option value="5">5%</option>
                  <option value="10">10%</option>
                  <option value="15">15%</option>
                  <option value="20">20% (Conventional)</option>
                  <option value="25">25%</option>
                </select>
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.interestRate}
                  onChange={(e) => handleInputChange('interestRate', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="7.5"
                />
              </div>

              {/* Loan Term */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Term
                </label>
                <select
                  value={formData.loanTerm}
                  onChange={(e) => handleInputChange('loanTerm', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="15">15 years</option>
                  <option value="20">20 years</option>
                  <option value="25">25 years</option>
                  <option value="30">30 years</option>
                </select>
              </div>

              {/* Monthly Insurance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Home Insurance
                </label>
                <div className="relative">
                  <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.monthlyInsurance}
                    onChange={(e) => handleInputChange('monthlyInsurance', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="150"
                  />
                </div>
              </div>

              {/* Monthly Taxes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Property Taxes
                </label>
                <div className="relative">
                  <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.monthlyTaxes}
                    onChange={(e) => handleInputChange('monthlyTaxes', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="300"
                  />
                </div>
              </div>

              <Button 
                onClick={calculateAffordability}
                className="w-full py-4 text-lg font-semibold"
                size="lg"
              >
                Calculate Affordability
              </Button>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {showResults && results && (
              <>
                {/* Affordability Status */}
                <div className={`bg-white rounded-2xl shadow-xl p-8 ${
                  results.isAffordable ? 'border-l-4 border-green-500' : 'border-l-4 border-red-500'
                }`}>
                  <div className="flex items-center mb-4">
                    {results.isAffordable ? (
                      <CheckCircleIcon className="w-8 h-8 text-green-500 mr-3" />
                    ) : (
                      <ExclamationTriangleIcon className="w-8 h-8 text-red-500 mr-3" />
                    )}
                    <h3 className="text-2xl font-bold text-gray-900">
                      {results.isAffordable ? 'You Can Afford This!' : 'Consider Your Options'}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-6">{results.affordabilityMessage}</p>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-1">Maximum Home Price</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {formatCurrency(results.maxHomePrice)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <HomeIcon className="w-6 h-6 mr-3 text-blue-600" />
                    Monthly Payment Breakdown
                  </h3>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-gray-600">Principal & Interest</span>
                      <span className="font-semibold">{formatCurrency(results.monthlyPayment)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-gray-600">Property Taxes</span>
                      <span className="font-semibold">{formatCurrency(results.monthlyTaxes)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-gray-600">Home Insurance</span>
                      <span className="font-semibold">{formatCurrency(results.monthlyInsurance)}</span>
                    </div>
                    
                    {results.monthlyPMI > 0 && (
                      <div className="flex justify-between items-center py-3 border-b border-gray-100">
                        <span className="text-gray-600">PMI</span>
                        <span className="font-semibold">{formatCurrency(results.monthlyPMI)}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center py-4 bg-blue-50 rounded-lg px-4">
                      <span className="text-lg font-semibold text-gray-900">Total Monthly Payment</span>
                      <span className="text-xl font-bold text-blue-600">
                        {formatCurrency(results.totalMonthlyPayment)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Financial Summary</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-500 mb-1">Down Payment</p>
                      <p className="text-xl font-bold text-gray-900">
                        {formatCurrency(results.downPayment)}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-500 mb-1">Loan Amount</p>
                      <p className="text-xl font-bold text-gray-900">
                        {formatCurrency(results.loanAmount)}
                      </p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4 text-center col-span-2">
                      <p className="text-sm text-gray-500 mb-1">Debt-to-Income Ratio</p>
                      <p className={`text-2xl font-bold ${
                        results.debtToIncomeRatio <= 0.36 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatPercent(results.debtToIncomeRatio)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Recommended: 36% or less
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Information Panel */}
            <div className="bg-blue-50 rounded-2xl p-6">
              <div className="flex items-start">
                <InformationCircleIcon className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">How This Calculator Works</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Uses the 28% rule for housing expenses</li>
                    <li>• Considers your existing monthly debt</li>
                    <li>• Includes taxes, insurance, and PMI</li>
                    <li>• Calculates debt-to-income ratio</li>
                    <li>• Results are estimates only</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
