import { AgentDashboard } from '../components/agent/AgentDashboard'
import { Navigation } from '../components/layout/Navigation'

export default function AgentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <AgentDashboard />
    </div>
  )
}
