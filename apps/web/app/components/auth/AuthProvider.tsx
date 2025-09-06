'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  email: string
  name: string
  avatar?: string
  userType: 'client' | 'realtor'
  profileComplete: boolean
  verified: boolean
  createdAt: string
  lastLogin: string
  // Additional profile fields
  firstName?: string
  lastName?: string
  phone?: string
  dateOfBirth?: string
  city?: string
  state?: string
  zipCode?: string
  preferredAreas?: string[]
  budgetRange?: {
    min: number
    max: number
  }
  propertyTypes?: string[]
  bedrooms?: number
  bathrooms?: number
  squareFootage?: number
  timeline?: string
  financing?: string
  mustHaves?: string[]
  dealBreakers?: string[]
  licenseNumber?: string
  brokerage?: string
  yearsOfExperience?: number
  specializations?: string[]
  languages?: string[]
  certifications?: string[]
  averagePriceRange?: {
    min: number
    max: number
  }
  serviceAreas?: string[]
  communicationPreference?: string
  availability?: string[]
  additionalInfo?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (method: 'google' | 'facebook' | 'apple' | 'email', credentials?: { email: string; password: string }) => Promise<{ success: boolean; error?: string }>
  signUp: (method: 'google' | 'facebook' | 'apple' | 'email', credentials?: { email: string; password: string; name: string; userType: 'client' | 'realtor' } | { userType: 'client' | 'realtor' }) => Promise<{ success: boolean; error?: string }>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>
  isAuthenticated: boolean
  checkAuthStatus: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('auth_token')
      const userData = localStorage.getItem('user_data')
      
      if (token && userData) {
        // In a real app, validate token with backend
        const parsedUser = JSON.parse(userData)
        
        // Check if token is expired (mock implementation)
        const tokenTimestamp = localStorage.getItem('token_timestamp')
        const tokenAge = tokenTimestamp ? Date.now() - parseInt(tokenTimestamp) : 0
        const tokenExpiry = 24 * 60 * 60 * 1000 // 24 hours
        
        if (tokenAge < tokenExpiry) {
          setUser(parsedUser)
        } else {
          // Token expired, clear storage
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user_data')
          localStorage.removeItem('token_timestamp')
          setUser(null)
        }
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (method: 'google' | 'facebook' | 'apple' | 'email', credentials?: { email: string; password: string }): Promise<{ success: boolean; error?: string }> => {
    setLoading(true)
    try {
      console.log(`Attempting to sign in with ${method}`, credentials)
      let userData: User

      switch (method) {
        case 'google':
          userData = await signInWithGoogle()
          break
        case 'facebook':
          userData = await signInWithFacebook()
          break
        case 'apple':
          userData = await signInWithApple()
          break
        case 'email':
          if (!credentials) {
            throw new Error('Email credentials required')
          }
          userData = await signInWithEmail(credentials)
          break
        default:
          throw new Error('Invalid sign-in method')
      }

      console.log('Sign in successful, user data:', userData)
      setUser(userData)
      const token = 'mock_token_' + Date.now()
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_data', JSON.stringify(userData))
      localStorage.setItem('token_timestamp', Date.now().toString())
      
      return { success: true }
    } catch (error) {
      console.error('Sign in failed:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Sign in failed' }
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (method: 'google' | 'facebook' | 'apple' | 'email', credentials?: { email: string; password: string; name: string; userType: 'client' | 'realtor' } | { userType: 'client' | 'realtor' }): Promise<{ success: boolean; error?: string }> => {
    setLoading(true)
    try {
      console.log(`Attempting to sign up with ${method}`, credentials)
      let userData: User

      switch (method) {
        case 'google':
          userData = await signUpWithGoogle(credentials?.userType || 'client')
          break
        case 'facebook':
          userData = await signUpWithFacebook(credentials?.userType || 'client')
          break
        case 'apple':
          userData = await signUpWithApple(credentials?.userType || 'client')
          break
        case 'email':
          if (!credentials || !('email' in credentials)) {
            throw new Error('Email credentials required')
          }
          userData = await signUpWithEmail(credentials)
          break
        default:
          throw new Error('Invalid sign-up method')
      }

      console.log('Sign up successful, user data:', userData)
      setUser(userData)
      const token = 'mock_token_' + Date.now()
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_data', JSON.stringify(userData))
      localStorage.setItem('token_timestamp', Date.now().toString())
      
      return { success: true }
    } catch (error) {
      console.error('Sign up failed:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Sign up failed' }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    setLoading(true)
    try {
      setUser(null)
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
      localStorage.removeItem('token_timestamp')
    } catch (error) {
      console.error('Sign out failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: 'No user logged in' }
    }
    
    try {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem('user_data', JSON.stringify(updatedUser))
      return { success: true }
    } catch (error) {
      console.error('Profile update failed:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Profile update failed' }
    }
  }

  // Mock authentication methods with better error handling
  const signInWithGoogle = async (): Promise<User> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const timestamp = Date.now()
    // In a real app, this would integrate with Google OAuth
    return {
      id: 'google_' + timestamp,
      email: `google_user_${timestamp}@gmail.com`,
      name: `Google User ${timestamp}`,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      userType: 'client',
      profileComplete: false,
      verified: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  }

  const signInWithFacebook = async (): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const timestamp = Date.now()
    return {
      id: 'facebook_' + timestamp,
      email: `facebook_user_${timestamp}@facebook.com`,
      name: `Facebook User ${timestamp}`,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      userType: 'client',
      profileComplete: false,
      verified: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  }

  const signInWithApple = async (): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const timestamp = Date.now()
    return {
      id: 'apple_' + timestamp,
      email: `apple_user_${timestamp}@icloud.com`,
      name: `Apple User ${timestamp}`,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      userType: 'client',
      profileComplete: false,
      verified: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  }

  const signInWithEmail = async (credentials: { email: string; password: string }): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Email signin credentials:', credentials)
    
    // Mock validation
    if (!credentials.email || !credentials.password) {
      throw new Error('Email and password are required')
    }
    
    if (credentials.password.length < 6) {
      throw new Error('Password must be at least 6 characters long')
    }
    
    // Mock user lookup - check if user exists
    const existingUser = localStorage.getItem('user_' + credentials.email)
    console.log('Looking for existing user:', credentials.email, 'Found:', existingUser)
    
    if (!existingUser) {
      throw new Error('Invalid email or password')
    }
    
    const user = JSON.parse(existingUser)
    if (user.password !== credentials.password) {
      throw new Error('Invalid email or password')
    }
    
    console.log('User authenticated successfully:', user)
    
    return {
      ...user,
      lastLogin: new Date().toISOString()
    }
  }

  const signUpWithGoogle = async (userType: 'client' | 'realtor' = 'client'): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const timestamp = Date.now()
    return {
      id: 'google_' + timestamp,
      email: `google_user_${timestamp}@gmail.com`,
      name: `Google User ${timestamp}`,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      userType: userType,
      profileComplete: false,
      verified: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  }

  const signUpWithFacebook = async (userType: 'client' | 'realtor' = 'client'): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const timestamp = Date.now()
    return {
      id: 'facebook_' + timestamp,
      email: `facebook_user_${timestamp}@facebook.com`,
      name: `Facebook User ${timestamp}`,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      userType: userType,
      profileComplete: false,
      verified: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  }

  const signUpWithApple = async (userType: 'client' | 'realtor' = 'client'): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const timestamp = Date.now()
    return {
      id: 'apple_' + timestamp,
      email: `apple_user_${timestamp}@icloud.com`,
      name: `Apple User ${timestamp}`,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      userType: userType,
      profileComplete: false,
      verified: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  }

  const signUpWithEmail = async (credentials: { email: string; password: string; name: string; userType: 'client' | 'realtor' }): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Email signup credentials:', credentials)
    
    // Mock validation
    if (!credentials.email || !credentials.password || !credentials.name) {
      throw new Error('All fields are required')
    }
    
    if (credentials.password.length < 6) {
      throw new Error('Password must be at least 6 characters long')
    }
    
    // Check if user already exists
    const existingUser = localStorage.getItem('user_' + credentials.email)
    if (existingUser) {
      throw new Error('User with this email already exists')
    }
    
    const newUser = {
      id: 'email_' + Date.now(),
      email: credentials.email,
      name: credentials.name,
      userType: credentials.userType,
      profileComplete: false,
      verified: false,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      password: credentials.password // In real app, this would be hashed
    }
    
    console.log('Creating new user:', newUser)
    
    // Store user data (mock database)
    localStorage.setItem('user_' + credentials.email, JSON.stringify(newUser))
    
    return newUser
  }

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
    isAuthenticated: !!user,
    checkAuthStatus
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
