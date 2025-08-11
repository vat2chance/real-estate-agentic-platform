import { ChatBubbleLeftRightIcon, UserGroupIcon, ShieldCheckIcon, ClockIcon, ChartBarIcon, GlobeAltIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: '24/7 Client Access',
    description: 'Your clients can get property information and ask questions anytime, day or night.',
    icon: ClockIcon,
  },
  {
    name: 'AI-Powered Responses',
    description: 'Intelligent answers to common questions about properties, neighborhoods, and market trends.',
    icon: ChatBubbleLeftRightIcon,
  },
  {
    name: 'Client Management',
    description: 'Easily manage client access and track their property interests and questions.',
    icon: UserGroupIcon,
  },
  {
    name: 'Secure Access',
    description: 'Private, secure client portals with controlled access to property information.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Analytics & Insights',
    description: 'Track client engagement and understand what properties generate the most interest.',
    icon: ChartBarIcon,
  },
  {
    name: 'Global Reach',
    description: 'Serve clients anywhere in the world with our cloud-based platform.',
    icon: GlobeAltIcon,
  },
]

export function FeaturesSection() {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything You Need to Serve Your Clients
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Transform your real estate business with our comprehensive self-service platform.
          </p>
        </div>
        
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative p-6 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors duration-200">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-200">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.name}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
