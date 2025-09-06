'use client'

import { useState } from 'react'
import { 
  CogIcon, 
  ServerIcon, 
  CircleStackIcon, 
  CloudIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  ChartBarIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

interface SystemMetric {
  name: string
  value: string | number
  status: 'healthy' | 'warning' | 'error'
  unit?: string
  trend?: 'up' | 'down' | 'stable'
}

interface SystemLog {
  id: string
  timestamp: string
  level: 'info' | 'warning' | 'error' | 'debug'
  message: string
  source: string
}

interface Backup {
  id: string
  name: string
  type: 'full' | 'incremental' | 'differential'
  size: string
  createdAt: string
  status: 'completed' | 'in-progress' | 'failed'
}

export function SystemManagement() {
  const [activeTab, setActiveTab] = useState('overview')
  const [showBackupModal, setShowBackupModal] = useState(false)
  const [showLogsModal, setShowLogsModal] = useState(false)

  const [systemMetrics] = useState<SystemMetric[]>([
    { name: 'CPU Usage', value: 45, status: 'healthy', unit: '%', trend: 'stable' },
    { name: 'Memory Usage', value: 68, status: 'warning', unit: '%', trend: 'up' },
    { name: 'Disk Space', value: 23, status: 'healthy', unit: '%', trend: 'stable' },
    { name: 'Database Connections', value: 12, status: 'healthy', unit: 'active', trend: 'stable' },
    { name: 'Response Time', value: 245, status: 'healthy', unit: 'ms', trend: 'down' },
    { name: 'Uptime', value: '99.9', status: 'healthy', unit: '%', trend: 'stable' },
    { name: 'Active Users', value: 1247, status: 'healthy', unit: 'users', trend: 'up' },
    { name: 'API Requests/min', value: 3420, status: 'healthy', unit: 'req/min', trend: 'up' }
  ])

  const [systemLogs] = useState<SystemLog[]>([
    {
      id: '1',
      timestamp: '2024-01-20T10:30:00Z',
      level: 'info',
      message: 'User login successful: admin@reelestate.com',
      source: 'auth-service'
    },
    {
      id: '2',
      timestamp: '2024-01-20T10:28:15Z',
      level: 'warning',
      message: 'High memory usage detected: 85%',
      source: 'monitoring'
    },
    {
      id: '3',
      timestamp: '2024-01-20T10:25:30Z',
      level: 'error',
      message: 'Database connection timeout',
      source: 'database'
    },
    {
      id: '4',
      timestamp: '2024-01-20T10:22:45Z',
      level: 'info',
      message: 'Property listing updated: ID 12345',
      source: 'property-service'
    },
    {
      id: '5',
      timestamp: '2024-01-20T10:20:12Z',
      level: 'debug',
      message: 'Cache cleared for user session',
      source: 'cache-service'
    }
  ])

  const [backups] = useState<Backup[]>([
    {
      id: '1',
      name: 'Full Backup - 2024-01-20',
      type: 'full',
      size: '2.4 GB',
      createdAt: '2024-01-20T02:00:00Z',
      status: 'completed'
    },
    {
      id: '2',
      name: 'Incremental Backup - 2024-01-19',
      type: 'incremental',
      size: '156 MB',
      createdAt: '2024-01-19T02:00:00Z',
      status: 'completed'
    },
    {
      id: '3',
      name: 'Database Backup - 2024-01-18',
      type: 'differential',
      size: '890 MB',
      createdAt: '2024-01-18T02:00:00Z',
      status: 'completed'
    },
    {
      id: '4',
      name: 'Full Backup - 2024-01-17',
      type: 'full',
      size: '2.1 GB',
      createdAt: '2024-01-17T02:00:00Z',
      status: 'failed'
    }
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      case 'error': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'info': return 'text-blue-600 bg-blue-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      case 'error': return 'text-red-600 bg-red-100'
      case 'debug': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getBackupStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'in-progress': return 'text-blue-600 bg-blue-100'
      case 'failed': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗'
      case 'down': return '↘'
      case 'stable': return '→'
      default: return '→'
    }
  }

  const createBackup = () => {
    // In a real app, this would trigger a backup
    console.log('Creating backup...')
    setShowBackupModal(false)
  }

  const restartService = (service: string) => {
    // In a real app, this would restart the service
    console.log(`Restarting ${service}...`)
  }

  const clearCache = () => {
    // In a real app, this would clear the cache
    console.log('Clearing cache...')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">System Management</h2>
            <p className="text-gray-600">Monitor system health, logs, and maintenance</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setShowBackupModal(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <CircleStackIcon className="w-5 h-5 inline mr-2" />
              Create Backup
            </button>
            <button
              onClick={() => setShowLogsModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <DocumentTextIcon className="w-5 h-5 inline mr-2" />
              View Logs
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'overview', name: 'System Overview', icon: ChartBarIcon },
              { id: 'services', name: 'Services', icon: ServerIcon },
              { id: 'backups', name: 'Backups', icon: CircleStackIcon },
              { id: 'security', name: 'Security', icon: ShieldCheckIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* System Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">System Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {systemMetrics.map((metric, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-600">{metric.name}</h4>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(metric.status)}`}>
                        {metric.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">
                        {metric.value}{metric.unit}
                      </span>
                      <span className="text-lg text-gray-500">
                        {getTrendIcon(metric.trend || 'stable')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => clearCache()}
                      className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <ArrowPathIcon className="h-5 w-5 text-blue-600 mr-3" />
                        <span className="text-sm font-medium text-gray-900">Clear Cache</span>
                      </div>
                      <ArrowPathIcon className="h-4 w-4 text-gray-400" />
                    </button>
                    <button
                      onClick={() => restartService('web-server')}
                      className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <ServerIcon className="h-5 w-5 text-green-600 mr-3" />
                        <span className="text-sm font-medium text-gray-900">Restart Web Server</span>
                      </div>
                      <ArrowPathIcon className="h-4 w-4 text-gray-400" />
                    </button>
                    <button
                      onClick={() => restartService('database')}
                      className="w-full flex items-center justify-between p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <CircleStackIcon className="h-5 w-5 text-purple-600 mr-3" />
                        <span className="text-sm font-medium text-gray-900">Restart Database</span>
                      </div>
                      <ArrowPathIcon className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-4">System Status</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Web Server</span>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-sm text-green-600">Online</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Database</span>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-sm text-green-600">Online</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Cache Server</span>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
                        <span className="text-sm text-yellow-600">Warning</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Email Service</span>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-sm text-green-600">Online</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Service Management</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Web Server', status: 'running', port: 80, uptime: '15d 4h 32m' },
                  { name: 'Database', status: 'running', port: 5432, uptime: '15d 4h 32m' },
                  { name: 'Redis Cache', status: 'warning', port: 6379, uptime: '2d 12h 15m' },
                  { name: 'Email Service', status: 'running', port: 587, uptime: '15d 4h 32m' },
                  { name: 'File Storage', status: 'running', port: 9000, uptime: '15d 4h 32m' },
                  { name: 'Search Engine', status: 'stopped', port: 9200, uptime: '0d 0h 0m' }
                ].map((service, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-gray-900">{service.name}</h4>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        service.status === 'running' ? 'text-green-600 bg-green-100' :
                        service.status === 'warning' ? 'text-yellow-600 bg-yellow-100' :
                        'text-red-600 bg-red-100'
                      }`}>
                        {service.status}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>Port: {service.port}</div>
                      <div>Uptime: {service.uptime}</div>
                    </div>
                    <div className="mt-4 flex space-x-2">
                      <button
                        onClick={() => restartService(service.name)}
                        className="flex-1 px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Restart
                      </button>
                      <button
                        className="flex-1 px-3 py-1 text-xs bg-gray-600 text-white rounded hover:bg-gray-700"
                      >
                        Logs
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Backups Tab */}
          {activeTab === 'backups' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Backup Management</h3>
                <button
                  onClick={() => setShowBackupModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <CircleStackIcon className="w-4 h-4 inline mr-2" />
                  Create Backup
                </button>
              </div>

              <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Backup Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Size
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Created
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {backups.map((backup) => (
                      <tr key={backup.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {backup.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {backup.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {backup.size}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(backup.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getBackupStatusColor(backup.status)}`}>
                            {backup.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">Download</button>
                            <button className="text-green-600 hover:text-green-900">Restore</button>
                            <button className="text-red-600 hover:text-red-900">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Security Settings</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="text-md font-medium text-gray-900 mb-4">Authentication</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Two-Factor Authentication</span>
                      <button className="bg-green-600 text-white px-3 py-1 text-xs rounded">Enabled</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Password Policy</span>
                      <button className="bg-blue-600 text-white px-3 py-1 text-xs rounded">Configure</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Session Timeout</span>
                      <span className="text-sm text-gray-900">30 minutes</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="text-md font-medium text-gray-900 mb-4">API Security</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Rate Limiting</span>
                      <button className="bg-green-600 text-white px-3 py-1 text-xs rounded">Enabled</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">API Keys</span>
                      <button className="bg-blue-600 text-white px-3 py-1 text-xs rounded">Manage</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">CORS Policy</span>
                      <button className="bg-blue-600 text-white px-3 py-1 text-xs rounded">Configure</button>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="text-md font-medium text-gray-900 mb-4">SSL/TLS</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">SSL Certificate</span>
                      <button className="bg-green-600 text-white px-3 py-1 text-xs rounded">Valid</button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Expires</span>
                      <span className="text-sm text-gray-900">2024-12-15</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">TLS Version</span>
                      <span className="text-sm text-gray-900">1.3</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="text-md font-medium text-gray-900 mb-4">Monitoring</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Failed Login Attempts</span>
                      <span className="text-sm text-gray-900">3 (last 24h)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Suspicious Activity</span>
                      <span className="text-sm text-green-600">None</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Security Alerts</span>
                      <button className="bg-blue-600 text-white px-3 py-1 text-xs rounded">View</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Backup Modal */}
      {showBackupModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Create Backup</h3>
                <button
                  onClick={() => setShowBackupModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Backup Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="full">Full Backup</option>
                    <option value="incremental">Incremental Backup</option>
                    <option value="differential">Differential Backup</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Include</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm text-gray-700">Database</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm text-gray-700">User Files</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm text-gray-700">Configuration</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowBackupModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={createBackup}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Create Backup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logs Modal */}
      {showLogsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">System Logs</h3>
                <button
                  onClick={() => setShowLogsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-3">
                {systemLogs.map((log) => (
                  <div key={log.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(log.level)}`}>
                        {log.level.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-900 mb-1">{log.message}</p>
                    <p className="text-xs text-gray-500">Source: {log.source}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
