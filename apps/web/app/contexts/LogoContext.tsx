'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface LogoContextType {
  currentLogo: string
  setCurrentLogo: (logo: string) => void
  uploadLogo: (file: File) => Promise<void>
  resetToDefault: () => void
}

const LogoContext = createContext<LogoContextType | undefined>(undefined)

export function LogoProvider({ children }: { children: ReactNode }) {
  const [currentLogo, setCurrentLogo] = useState('/logo.svg')

  // Load saved logo from localStorage on mount
  useEffect(() => {
    const savedLogo = localStorage.getItem('customLogo')
    if (savedLogo) {
      setCurrentLogo(savedLogo)
    }
  }, [])

  const uploadLogo = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        const result = e.target?.result as string
        if (result) {
          // Store the base64 data URL in localStorage
          localStorage.setItem('customLogo', result)
          // Add timestamp to force refresh
          const timestampedLogo = `${result}?t=${Date.now()}`
          setCurrentLogo(timestampedLogo)
          resolve()
        } else {
          reject(new Error('Failed to read file'))
        }
      }
      
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsDataURL(file)
    })
  }

  const resetToDefault = () => {
    localStorage.removeItem('customLogo')
    // Add timestamp to force refresh
    setCurrentLogo(`/logo.svg?t=${Date.now()}`)
  }

  return (
    <LogoContext.Provider value={{
      currentLogo,
      setCurrentLogo,
      uploadLogo,
      resetToDefault
    }}>
      {children}
    </LogoContext.Provider>
  )
}

export function useLogo() {
  const context = useContext(LogoContext)
  if (context === undefined) {
    throw new Error('useLogo must be used within a LogoProvider')
  }
  return context
}
