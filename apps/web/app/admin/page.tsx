'use client';

import { useState, useEffect } from 'react';
import { 
  ShieldCheckIcon, 
  UsersIcon, 
  ChatBubbleLeftRightIcon, 
  ChartBarIcon,
  CogIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  PhotoIcon,
  MegaphoneIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { LogoManagement } from '../components/admin/LogoManagement';
import { AdManager } from '../components/admin/AdManager';
import { ContentManagement } from '../components/admin/ContentManagement';
import { UsersManagement } from '../components/admin/UsersManagement';
import { SupportManagement } from '../components/admin/SupportManagement';
import { SystemManagement } from '../components/admin/SystemManagement';

interface AdminUser {
  id: string;
  email: string;
  profile: {
    firstName: string;
    lastName: string;
  };
}

interface SupportRequest {
  id: string;
  status: 'pending' | 'in_progress' | 'urgent' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  subject: string;
  message: string;
  createdAt: string;
  user: AdminUser;
  adminNotes?: string;
  assignedTo?: string;
}

interface DashboardData {
  userManagement: {
    totalUsers: number;
    totalProperties: number;
    totalPosts: number;
    activeSupportRequests: number;
  };
  systemHealth: {
    status: string;
    timestamp: string;
    services: {
      database: string;
      redis: string;
      api: string;
    };
  };
  supportRequests: SupportRequest[];
}

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedRequest, setSelectedRequest] = useState<SupportRequest | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simple local authentication - in production, this should be replaced with proper backend authentication
    const validCredentials = [
      { username: 'admin', password: 'admin123' },
      { username: 'superadmin', password: 'superadmin123' },
      { username: 'demo', password: 'demo123' }
    ];

    const isValid = validCredentials.some(
      cred => cred.username === username && cred.password === password
    );

    if (isValid) {
      // Create a mock token
      const mockToken = btoa(JSON.stringify({ 
        username, 
        role: 'admin', 
        exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      }));
      
      localStorage.setItem('adminToken', mockToken);
      setIsLoggedIn(true);
      loadDashboardData();
    } else {
      setError('Invalid username or password');
    }

    setLoading(false);
  };

  const loadDashboardData = async () => {
    // Mock dashboard data - in production, this should fetch from a real backend
    const mockData: DashboardData = {
      userManagement: {
        totalUsers: 1247,
        totalProperties: 3421,
        totalPosts: 892,
        activeSupportRequests: 23
      },
      systemHealth: {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        services: {
          database: 'healthy',
          redis: 'healthy',
          api: 'healthy'
        }
      },
      supportRequests: [
        {
          id: '1',
          status: 'urgent',
          priority: 'urgent',
          subject: 'Payment processing issue',
          message: 'Users are unable to complete property purchases due to payment gateway errors. This is affecting revenue significantly.',
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
          user: {
            id: 'user1',
            email: 'john.doe@example.com',
            profile: {
              firstName: 'John',
              lastName: 'Doe'
            }
          },
          adminNotes: 'Escalated to payment team',
          assignedTo: 'admin'
        },
        {
          id: '2',
          status: 'in_progress',
          priority: 'high',
          subject: 'Property listing not showing',
          message: 'My property listing was approved but it\'s not appearing in search results. I\'ve checked all the filters.',
          createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
          user: {
            id: 'user2',
            email: 'sarah.smith@example.com',
            profile: {
              firstName: 'Sarah',
              lastName: 'Smith'
            }
          },
          assignedTo: 'admin'
        },
        {
          id: '3',
          status: 'pending',
          priority: 'medium',
          subject: 'Account verification',
          message: 'I submitted my documents for verification 3 days ago but haven\'t received any update.',
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
          user: {
            id: 'user3',
            email: 'mike.johnson@example.com',
            profile: {
              firstName: 'Mike',
              lastName: 'Johnson'
            }
          }
        },
        {
          id: '4',
          status: 'resolved',
          priority: 'low',
          subject: 'Password reset issue',
          message: 'Unable to reset password using the email link. Getting an error message.',
          createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), // 2 days ago
          user: {
            id: 'user4',
            email: 'emma.wilson@example.com',
            profile: {
              firstName: 'Emma',
              lastName: 'Wilson'
            }
          },
          adminNotes: 'Password reset link regenerated and sent',
          assignedTo: 'admin'
        },
        {
          id: '5',
          status: 'pending',
          priority: 'medium',
          subject: 'Feature request: Advanced search filters',
          message: 'Would love to see more advanced search options like price range sliders and neighborhood-specific filters.',
          createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(), // 3 days ago
          user: {
            id: 'user5',
            email: 'david.brown@example.com',
            profile: {
              firstName: 'David',
              lastName: 'Brown'
            }
          }
        }
      ]
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    setDashboardData(mockData);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsLoggedIn(false);
    setDashboardData(null);
  };

  const updateSupportRequestStatus = (requestId: string, newStatus: SupportRequest['status']) => {
    if (!dashboardData) return;
    
    const updatedRequests = dashboardData.supportRequests.map(request =>
      request.id === requestId ? { ...request, status: newStatus } : request
    );
    
    setDashboardData({
      ...dashboardData,
      supportRequests: updatedRequests
    });
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsLoggedIn(true);
      loadDashboardData();
    }
  }, []);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-blue-100">
            <ShieldCheckIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Admin Access
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to access the admin dashboard
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <div className="mt-1">
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Enter admin username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="mt-1">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Enter admin password"
                  />
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center">{error}</div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Default Credentials</span>
                </div>
              </div>
              <div className="mt-4 text-center text-xs text-gray-500">
                <p className="font-semibold mb-2">Available Login Credentials:</p>
                <div className="space-y-1">
                  <p><strong>admin</strong> / admin123</p>
                  <p><strong>superadmin</strong> / superadmin123</p>
                  <p><strong>demo</strong> / demo123</p>
                </div>
                <p className="mt-2 text-red-500">⚠️ Change these credentials in production!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <ShieldCheckIcon className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <nav className="flex space-x-8">
          {[
            { id: 'dashboard', name: 'Dashboard', icon: ChartBarIcon },
            { id: 'users', name: 'Users', icon: UsersIcon },
            { id: 'support', name: 'Support', icon: ChatBubbleLeftRightIcon },
            { id: 'ads', name: 'Ad Manager', icon: MegaphoneIcon },
            { id: 'content', name: 'Content Management', icon: DocumentTextIcon },
            { id: 'logo', name: 'Logo Management', icon: PhotoIcon },
            { id: 'system', name: 'System', icon: CogIcon },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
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

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && dashboardData && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <UsersIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                        <dd className="text-lg font-medium text-gray-900">{dashboardData.userManagement.totalUsers}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <ChartBarIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Properties</dt>
                        <dd className="text-lg font-medium text-gray-900">{dashboardData.userManagement.totalProperties}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <ChatBubbleLeftRightIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Posts</dt>
                        <dd className="text-lg font-medium text-gray-900">{dashboardData.userManagement.totalPosts}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <ExclamationTriangleIcon className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Active Issues</dt>
                        <dd className="text-lg font-medium text-gray-900">{dashboardData.userManagement.activeSupportRequests}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">System Health</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center">
                    <CheckCircleIcon className={`h-5 w-5 mr-2 ${
                      dashboardData.systemHealth.services.database === 'healthy' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className="text-sm font-medium">Database: {dashboardData.systemHealth.services.database}</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className={`h-5 w-5 mr-2 ${
                      dashboardData.systemHealth.services.redis === 'healthy' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className="text-sm font-medium">Redis: {dashboardData.systemHealth.services.redis}</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className={`h-5 w-5 mr-2 ${
                      dashboardData.systemHealth.services.api === 'healthy' ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className="text-sm font-medium">API: {dashboardData.systemHealth.services.api}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Support Requests */}
            <div className="bg-white shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Recent Support Requests</h3>
                <div className="space-y-4">
                  {dashboardData.supportRequests.map((request) => (
                    <div key={request.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">{request.subject}</h4>
                          <p className="text-sm text-gray-500 mt-1">{request.message.substring(0, 100)}...</p>
                          <div className="flex items-center mt-2 space-x-4">
                            <span className="text-xs text-gray-400">
                              {new Date(request.createdAt).toLocaleDateString()}
                            </span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              request.status === 'resolved' ? 'bg-green-100 text-green-800' :
                              request.status === 'urgent' ? 'bg-red-100 text-red-800' :
                              request.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {request.status.replace('_', ' ')}
                            </span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              request.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                              request.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                              request.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {request.priority}
                            </span>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-sm text-gray-900">{request.user.profile.firstName} {request.user.profile.lastName}</p>
                          <p className="text-sm text-gray-500">{request.user.email}</p>
                          <div className="mt-2 flex space-x-2">
                            {request.status !== 'resolved' && (
                              <button
                                onClick={() => updateSupportRequestStatus(request.id, 'resolved')}
                                className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded hover:bg-green-200 transition-colors"
                              >
                                Mark Resolved
                              </button>
                            )}
                            {request.status === 'pending' && (
                              <button
                                onClick={() => updateSupportRequestStatus(request.id, 'in_progress')}
                                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded hover:bg-blue-200 transition-colors"
                              >
                                Start Progress
                              </button>
                            )}
                            <button
                              onClick={() => setSelectedRequest(request)}
                              className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded hover:bg-gray-200 transition-colors"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <UsersManagement />
        )}

        {activeTab === 'support' && (
          <SupportManagement />
        )}

        {activeTab === 'ads' && (
          <AdManager />
        )}

        {activeTab === 'content' && (
          <ContentManagement />
        )}

        {activeTab === 'logo' && (
          <LogoManagement />
        )}

        {activeTab === 'system' && (
          <SystemManagement />
        )}
      </div>

      {/* Support Request Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Support Request Details</h3>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900">Subject</h4>
                  <p className="text-gray-700">{selectedRequest.subject}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">Message</h4>
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedRequest.message}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900">Status</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedRequest.status === 'resolved' ? 'bg-green-100 text-green-800' :
                      selectedRequest.status === 'urgent' ? 'bg-red-100 text-red-800' :
                      selectedRequest.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedRequest.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900">Priority</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedRequest.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                      selectedRequest.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      selectedRequest.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedRequest.priority}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">User Information</h4>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm"><strong>Name:</strong> {selectedRequest.user.profile.firstName} {selectedRequest.user.profile.lastName}</p>
                    <p className="text-sm"><strong>Email:</strong> {selectedRequest.user.email}</p>
                    <p className="text-sm"><strong>Submitted:</strong> {new Date(selectedRequest.createdAt).toLocaleString()}</p>
                  </div>
                </div>

                {selectedRequest.adminNotes && (
                  <div>
                    <h4 className="font-medium text-gray-900">Admin Notes</h4>
                    <p className="text-gray-700 bg-blue-50 p-3 rounded-lg">{selectedRequest.adminNotes}</p>
                  </div>
                )}

                <div className="flex space-x-3 pt-4">
                  {selectedRequest.status !== 'resolved' && (
                    <button
                      onClick={() => {
                        updateSupportRequestStatus(selectedRequest.id, 'resolved');
                        setSelectedRequest(null);
                      }}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Mark as Resolved
                    </button>
                  )}
                  {selectedRequest.status === 'pending' && (
                    <button
                      onClick={() => {
                        updateSupportRequestStatus(selectedRequest.id, 'in_progress');
                        setSelectedRequest(null);
                      }}
                      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Start Progress
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedRequest(null)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
