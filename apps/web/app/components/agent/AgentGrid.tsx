'use client'

import { AgentCard } from './AgentCard'
import { Agent } from '../../types/agent'

interface AgentGridProps {
  agents?: Agent[]
  loading?: boolean
  onFavorite?: (agentId: string) => void
  onContact?: (agentId: string) => void
  onViewProfile?: (agentId: string) => void
  favorites?: Set<string>
}

export function AgentGrid({ 
  agents = [], 
  loading = false, 
  onFavorite, 
  onContact, 
  onViewProfile,
  favorites = new Set()
}: AgentGridProps) {
  if (loading) {
    return (
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading agents...</p>
          </div>
        </div>
      </div>
    )
  }

  if (agents.length === 0) {
    return (
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No agents found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search criteria or browse our featured agents
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {agents.map((agent) => (
            <AgentCard 
              key={agent.id} 
              agent={agent}
              onFavorite={onFavorite}
              onContact={onContact}
              onViewProfile={onViewProfile}
              isFavorite={favorites.has(agent.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
