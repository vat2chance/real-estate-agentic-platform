import { ClientPortal } from '../components/client/ClientPortal'
import { Navigation } from '../components/layout/Navigation'

export default function ClientPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Your Property Portal
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get instant answers to all your property questions. Our AI assistant is here to help 24/7.
            </p>
          </div>
          
          <ClientPortal />
          
          <div className="mt-12 text-center">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                How It Works
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
                <div>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">1</span>
                  </div>
                  <p>Ask any question about properties, neighborhoods, or market trends</p>
                </div>
                <div>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">2</span>
                  </div>
                  <p>Get instant, accurate answers powered by AI</p>
                </div>
                <div>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">3</span>
                  </div>
                  <p>Access information anytime, anywhere</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
