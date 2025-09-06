'use client'

import { useState } from 'react'
import { 
  BookOpenIcon, 
  CheckCircleIcon, 
  ClockIcon, 
  CurrencyDollarIcon,
  HomeIcon,
  DocumentTextIcon,
  CalculatorIcon,
  PhoneIcon,
  UserGroupIcon,
  LightBulbIcon,
  ArrowRightIcon,
  PlayIcon,
  ArrowDownTrayIcon,
  ShareIcon
} from '@heroicons/react/24/outline'

interface Step {
  id: number
  title: string
  description: string
  duration: string
  cost: string
  tips: string[]
  checklist: string[]
  resources: {
    title: string
    type: 'document' | 'calculator' | 'video' | 'article'
    url?: string
  }[]
}

export default function EducationPage() {
  const [activeStep, setActiveStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const homeBuyingSteps: Step[] = [
    {
      id: 1,
      title: "Assess Your Financial Readiness",
      description: "Before you start looking at homes, it's crucial to understand your financial situation and determine how much you can afford.",
      duration: "1-2 weeks",
      cost: "Free",
      tips: [
        "Check your credit score and work on improving it if needed",
        "Calculate your debt-to-income ratio (should be below 43%)",
        "Save for a down payment (typically 3-20% of home price)",
        "Build an emergency fund (3-6 months of expenses)"
      ],
      checklist: [
        "Review credit report and score",
        "Calculate monthly income and expenses",
        "Determine down payment amount",
        "Set aside money for closing costs (2-5% of home price)",
        "Build emergency fund"
      ],
      resources: [
        { title: "Mortgage Affordability Calculator", type: "calculator" },
        { title: "Credit Score Improvement Guide", type: "document" },
        { title: "Budget Planning Worksheet", type: "document" }
      ]
    },
    {
      id: 2,
      title: "Get Pre-approved for a Mortgage",
      description: "Getting pre-approved shows sellers you're a serious buyer and helps you understand exactly how much you can borrow.",
      duration: "1-3 days",
      cost: "Free (some lenders may charge)",
      tips: [
        "Shop around with multiple lenders for the best rates",
        "Get pre-approved, not just pre-qualified",
        "Lock in your rate if you find a good deal",
        "Understand the difference between pre-approval and pre-qualification"
      ],
      checklist: [
        "Gather financial documents (pay stubs, tax returns, bank statements)",
        "Research and compare lenders",
        "Submit pre-approval application",
        "Review and compare loan offers",
        "Get pre-approval letter"
      ],
      resources: [
        { title: "Lender Comparison Tool", type: "calculator" },
        { title: "Pre-approval Checklist", type: "document" },
        { title: "Understanding Mortgage Types", type: "article" }
      ]
    },
    {
      id: 3,
      title: "Find a Real Estate Agent",
      description: "A good real estate agent will guide you through the entire process, from finding homes to closing the deal.",
      duration: "1-2 weeks",
      cost: "Free (agent is paid by seller)",
      tips: [
        "Ask for referrals from friends and family",
        "Interview multiple agents before choosing",
        "Look for agents with experience in your target area",
        "Check their credentials and reviews"
      ],
      checklist: [
        "Research local real estate agents",
        "Interview 3-5 potential agents",
        "Check agent credentials and reviews",
        "Sign buyer's agreement",
        "Discuss your needs and preferences"
      ],
      resources: [
        { title: "Agent Interview Questions", type: "document" },
        { title: "Find Local Agents", type: "article" },
        { title: "Understanding Agent Commissions", type: "article" }
      ]
    },
    {
      id: 4,
      title: "Start House Hunting",
      description: "This is the fun part! Work with your agent to find homes that meet your criteria and budget.",
      duration: "2-6 months",
      cost: "Free (except for your time)",
      tips: [
        "Make a list of must-haves vs. nice-to-haves",
        "Visit homes at different times of day",
        "Take photos and notes during showings",
        "Don't rush into a decision"
      ],
      checklist: [
        "Define your home criteria",
        "Set up home search alerts",
        "Schedule home viewings",
        "Take detailed notes and photos",
        "Compare properties"
      ],
      resources: [
        { title: "Home Search Checklist", type: "document" },
        { title: "Property Comparison Tool", type: "calculator" },
        { title: "Neighborhood Research Guide", type: "article" }
      ]
    },
    {
      id: 5,
      title: "Make an Offer",
      description: "When you find the right home, your agent will help you craft a competitive offer that protects your interests.",
      duration: "1-3 days",
      cost: "Earnest money (1-3% of offer)",
      tips: [
        "Research recent sales in the area",
        "Consider market conditions",
        "Include contingencies to protect yourself",
        "Be prepared to negotiate"
      ],
      checklist: [
        "Review comparable sales",
        "Determine offer amount",
        "Include necessary contingencies",
        "Submit offer with earnest money",
        "Negotiate if counter-offer is received"
      ],
      resources: [
        { title: "Offer Letter Template", type: "document" },
        { title: "Negotiation Strategies", type: "article" },
        { title: "Understanding Contingencies", type: "article" }
      ]
    },
    {
      id: 6,
      title: "Get a Home Inspection",
      description: "A professional inspection will reveal any issues with the home that could affect your decision or negotiations.",
      duration: "2-3 hours (inspection) + 1-2 days (report)",
      cost: "$300-$600",
      tips: [
        "Hire a licensed and experienced inspector",
        "Attend the inspection if possible",
        "Review the report carefully",
        "Consider additional specialized inspections"
      ],
      checklist: [
        "Hire a qualified home inspector",
        "Schedule the inspection",
        "Attend the inspection",
        "Review inspection report",
        "Request repairs or credits if needed"
      ],
      resources: [
        { title: "Home Inspector Checklist", type: "document" },
        { title: "Understanding Inspection Reports", type: "article" },
        { title: "Common Home Issues to Watch For", type: "article" }
      ]
    },
    {
      id: 7,
      title: "Finalize Your Mortgage",
      description: "Work with your lender to complete the mortgage application and get final approval for your loan.",
      duration: "2-4 weeks",
      cost: "Varies by lender",
      tips: [
        "Respond quickly to lender requests",
        "Don't make major financial changes",
        "Keep all documents organized",
        "Ask questions if you don't understand something"
      ],
      checklist: [
        "Submit all required documents",
        "Respond to underwriting requests",
        "Lock in final interest rate",
        "Get final loan approval",
        "Review closing disclosure"
      ],
      resources: [
        { title: "Mortgage Document Checklist", type: "document" },
        { title: "Understanding Closing Costs", type: "calculator" },
        { title: "Mortgage Process Timeline", type: "article" }
      ]
    },
    {
      id: 8,
      title: "Close on Your Home",
      description: "The final step! Sign all the paperwork, pay closing costs, and get the keys to your new home.",
      duration: "1-2 hours",
      cost: "Closing costs (2-5% of home price)",
      tips: [
        "Review all documents before signing",
        "Bring a valid ID and cashier's check",
        "Ask questions if anything is unclear",
        "Get copies of all signed documents"
      ],
      checklist: [
        "Schedule closing appointment",
        "Review closing disclosure",
        "Bring required documents and payment",
        "Sign all closing documents",
        "Receive keys and ownership documents"
      ],
      resources: [
        { title: "Closing Day Checklist", type: "document" },
        { title: "Understanding Closing Documents", type: "article" },
        { title: "Post-Closing Checklist", type: "document" }
      ]
    }
  ]

  const toggleStepCompletion = (stepId: number) => {
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter(id => id !== stepId))
    } else {
      setCompletedSteps([...completedSteps, stepId])
    }
  }

  const currentStep = homeBuyingSteps.find(step => step.id === activeStep)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Home Buying Education Center
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn everything you need to know about buying a home with our comprehensive, step-by-step guide designed for first-time and experienced buyers.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Steps Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Home Buying Steps</h2>
              <div className="space-y-2">
                {homeBuyingSteps.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      activeStep === step.id
                        ? 'bg-blue-50 border-2 border-blue-200 text-blue-900'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
                          completedSteps.includes(step.id)
                            ? 'bg-green-500 text-white'
                            : activeStep === step.id
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-300 text-gray-600'
                        }`}>
                          {completedSteps.includes(step.id) ? (
                            <CheckCircleIcon className="w-4 h-4" />
                          ) : (
                            step.id
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-sm">{step.title}</div>
                          <div className="text-xs text-gray-500">{step.duration}</div>
                        </div>
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Progress</span>
                  <span>{completedSteps.length} of {homeBuyingSteps.length}</span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(completedSteps.length / homeBuyingSteps.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step Content */}
          <div className="lg:col-span-2">
            {currentStep && (
              <div className="bg-white rounded-lg shadow">
                {/* Step Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{currentStep.title}</h2>
                      <p className="text-gray-600 mt-2">{currentStep.description}</p>
                    </div>
                    <button
                      onClick={() => toggleStepCompletion(currentStep.id)}
                      className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                        completedSteps.includes(currentStep.id)
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                      }`}
                    >
                      <CheckCircleIcon className="w-5 h-5 mr-2" />
                      {completedSteps.includes(currentStep.id) ? 'Completed' : 'Mark Complete'}
                    </button>
                  </div>
                  
                  <div className="flex items-center mt-4 space-x-6 text-sm text-gray-600">
                    <div className="flex items-center">
                      <ClockIcon className="w-4 h-4 mr-2" />
                      <span>Duration: {currentStep.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <CurrencyDollarIcon className="w-4 h-4 mr-2" />
                      <span>Cost: {currentStep.cost}</span>
                    </div>
                  </div>
                </div>

                {/* Step Content */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Tips */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <LightBulbIcon className="w-5 h-5 mr-2 text-yellow-500" />
                        Pro Tips
                      </h3>
                      <ul className="space-y-3">
                        {currentStep.tips.map((tip, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Checklist */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <CheckCircleIcon className="w-5 h-5 mr-2 text-green-500" />
                        Checklist
                      </h3>
                      <ul className="space-y-3">
                        {currentStep.checklist.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-5 h-5 border-2 border-gray-300 rounded mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Resources */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <DocumentTextIcon className="w-5 h-5 mr-2 text-blue-500" />
                      Resources & Tools
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentStep.resources.map((resource, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{resource.title}</h4>
                            <div className="flex space-x-2">
                              {resource.type === 'calculator' && <CalculatorIcon className="w-4 h-4 text-blue-500" />}
                              {resource.type === 'document' && <DocumentTextIcon className="w-4 h-4 text-green-500" />}
                              {resource.type === 'video' && <PlayIcon className="w-4 h-4 text-red-500" />}
                              {resource.type === 'article' && <BookOpenIcon className="w-4 h-4 text-purple-500" />}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                              View
                            </button>
                            <button className="text-gray-600 hover:text-gray-800 text-sm">
                              <ArrowDownTrayIcon className="w-4 h-4 inline mr-1" />
                              Download
                            </button>
                            <button className="text-gray-600 hover:text-gray-800 text-sm">
                              <ShareIcon className="w-4 h-4 inline mr-1" />
                              Share
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="px-6 py-4 bg-gray-50 rounded-b-lg flex justify-between">
                  <button
                    onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
                    disabled={activeStep === 1}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous Step
                  </button>
                  <button
                    onClick={() => setActiveStep(Math.min(homeBuyingSteps.length, activeStep + 1))}
                    disabled={activeStep === homeBuyingSteps.length}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Additional Resources Section */}
        <div className="mt-12">
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Learning Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CalculatorIcon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Mortgage Calculators</h3>
                <p className="text-sm text-gray-600 mb-4">Calculate payments, affordability, and more</p>
                <button className="text-blue-600 hover:text-blue-800 font-medium">Explore Tools</button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpenIcon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Educational Articles</h3>
                <p className="text-sm text-gray-600 mb-4">In-depth guides and market insights</p>
                <button className="text-green-600 hover:text-green-800 font-medium">Read Articles</button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserGroupIcon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Expert Advice</h3>
                <p className="text-sm text-gray-600 mb-4">Connect with real estate professionals</p>
                <button className="text-purple-600 hover:text-purple-800 font-medium">Find Experts</button>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <PhoneIcon className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Get Help</h3>
                <p className="text-sm text-gray-600 mb-4">Speak with our support team</p>
                <button className="text-yellow-600 hover:text-yellow-800 font-medium">Contact Us</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
