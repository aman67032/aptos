'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface WalletContextType {
  account: string | null
  isConnected: boolean
  connect: () => Promise<void>
  disconnect: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    // Check if wallet is already connected
    checkConnection()
    
    // Listen for account changes
    if (typeof window !== 'undefined' && window.petra) {
      window.petra.on('accountChange', handleAccountChange)
      window.petra.on('networkChange', handleNetworkChange)
      
      return () => {
        window.petra?.removeListener('accountChange', handleAccountChange)
        window.petra?.removeListener('networkChange', handleNetworkChange)
      }
    }
  }, [])

  const checkConnection = async () => {
    if (typeof window !== 'undefined' && window.petra) {
      try {
        const isPetra = await window.petra.isConnected()
        if (isPetra) {
          const account = await window.petra.account()
          setAccount(account.address)
          setIsConnected(true)
        }
      } catch (error) {
        console.error('Check connection error:', error)
      }
    }
  }

  const handleAccountChange = (newAccount: any) => {
    if (newAccount?.address) {
      setAccount(newAccount.address)
      setIsConnected(true)
    } else {
      setAccount(null)
      setIsConnected(false)
    }
  }

  const handleNetworkChange = (network: any) => {
    console.log('Network changed:', network)
    // Optionally refresh data when network changes
  }

  const connect = async () => {
    if (typeof window === 'undefined' || !window.petra) {
      alert('Please install Petra wallet extension from https://petra.app')
      window.open('https://petra.app', '_blank')
      return
    }

    try {
      const response = await window.petra.connect()
      if (response?.address) {
        setAccount(response.address)
        setIsConnected(true)
      }
    } catch (error: any) {
      if (error.code === 4001) {
        // User rejected the request
        console.log('User rejected connection request')
      } else {
        console.error('Connect error:', error)
        alert('Failed to connect wallet. Please make sure Petra wallet is unlocked.')
      }
    }
  }

  const disconnect = async () => {
    try {
      if (typeof window !== 'undefined' && window.petra) {
        await window.petra.disconnect()
      }
    } catch (error) {
      console.error('Disconnect error:', error)
    } finally {
      setAccount(null)
      setIsConnected(false)
    }
  }

  return (
    <WalletContext.Provider value={{ account, isConnected, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

// Extend Window interface for Petra wallet
declare global {
  interface Window {
    petra?: {
      isConnected: () => Promise<boolean>
      connect: () => Promise<{ address: string }>
      disconnect: () => Promise<void>
      account: () => Promise<{ address: string }>
      signAndSubmitTransaction: (transaction: any) => Promise<{ hash: string }>
      on: (event: string, callback: (data: any) => void) => void
      removeListener: (event: string, callback: (data: any) => void) => void
    }
  }
}

