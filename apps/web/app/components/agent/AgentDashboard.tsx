'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { UserPlusIcon, ChartBarIcon, UsersIcon, ChatBubbleLeftRightIcon, EyeIcon, TrashIcon } from '@heroicons/react/24/outline'

interface Client {
  id: string
  name: string
  email: string
  properties: string[]
  lastActive: Date
  questionsAsked: number
}

const mockClients: Client[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    properties: ['123 Main St', '456 Oak Ave'],
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    questionsAsked: 12
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    properties: ['789 Pine Rd'],
    lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    questionsAsked: 8
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    properties: ['321 Elm St', '654 Maple Dr'],
    lastActive: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    questionsAsked: 15
  }
]

export function AgentDashboard() {
  const [clients, setClients] = useState<Client[]>(mockClients)
  const [showAddClient, setShowAddClient] = useState(false)
  const [newClient, setNewClient] = useState({ name: '', email: '' })

  const handleAddClient = () => {
    if (newClient.name && newClient.email) {
      const client: Client = {
        id: Date.now().toString(),
        name: newClient.name,
        email: newClient.email,
        properties: [],
        lastActive: new Date(),
        questionsAsked: 0
      }
      setClients(prev => [...prev, client])
      setNewClient({ name: '', email: '' })
      setShowAddClient(false)
    }
  }

  const handleRemoveClient = (clientId: string) => {
    setClients(prev => prev.filter(client => client.id !== clientId))
  }

  const totalQuestions = clients.reduce((sum, client) => sum + client.questionsAsked, 0)
  const activeClients = clients.filter(client => 
    Date.now() - client.lastActive.getTime() < 24 * 60 * 60 * 1000
  ).length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Agent Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your clients and track their engagement</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <UsersIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Clients</p>
              <p className="text-2xl font-bold text-gray-900">{clients.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <ChatBubbleLeftRightIcon className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Questions Asked</p>
              <p className="text-2xl font-bold text-gray-900">{totalQuestions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Today</p>
              <p className="text-2xl font-bold text-gray-900">{activeClients}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mb-8">
        <Button
          onClick={() => setShowAddClient(true)}
          className="flex items-center space-x-2"
        >
          <UserPlusIcon className="w-5 h-5" />
          <span>Add New Client</span>
        </Button>
      </div>

      {/* Add Client Modal */}
      {showAddClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Client</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={newClient.name}
                  onChange={(e) => setNewClient(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Client name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={newClient.email}
                  onChange={(e) => setNewClient(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="client@email.com"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={handleAddClient}
                  disabled={!newClient.name || !newClient.email}
                  className="flex-1"
                >
                  Add Client
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAddClient(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clients List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Your Clients</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {clients.map((client) => (
            <div key={client.id} className="px-6 py-4 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">
                        {client.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{client.name}</h3>
                      <p className="text-sm text-gray-500">{client.email}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    <span>{client.properties.length} properties</span>
                    <span>{client.questionsAsked} questions</span>
                    <span>Last active: {client.lastActive.toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <EyeIcon className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveClient(client.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
