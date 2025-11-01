'use client'

import { useState, useEffect } from 'react'
import { useWallet } from '@/contexts/WalletContext'
import { donate, getTotal, initialize, isInitialized } from '@/lib/aptos'
import { Account } from '@aptos-labs/ts-sdk'
import { MODULE_ADDRESS, MODULE_NAME } from '@/lib/config'

export default function DonationBox() {
  const { account } = useWallet()
  const [total, setTotal] = useState<number>(0)
  const [amount, setAmount] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const [checkingInit, setCheckingInit] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (account) {
      checkInitialization()
      loadTotal()
    }
  }, [account])

  const checkInitialization = async () => {
    try {
      setCheckingInit(true)
      const isInit = await isInitialized()
      setInitialized(isInit)
    } catch (error) {
      console.error('Check initialization error:', error)
      setInitialized(false)
    } finally {
      setCheckingInit(false)
    }
  }

  const loadTotal = async () => {
    try {
      const totalAmount = await getTotal()
      setTotal(totalAmount)
    } catch (error) {
      console.error('Load total error:', error)
      setTotal(0)
    }
  }

  const handleInitialize = async () => {
    if (!account || !window.petra) {
      setError('Please connect your wallet first')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Get account from Petra wallet
      const petraAccount = await window.petra.account()
      const accountAddress = AccountAddress.fromString(petraAccount.address)
      
      // For Petra wallet, we need to use the wallet's signing capability
      // This is a simplified version - in production, use proper wallet integration
      alert('Please initialize the DonationBox using the Aptos CLI or ensure the contract is properly initialized.')
      await checkInitialization()
    } catch (error: any) {
      console.error('Initialize error:', error)
      setError(error.message || 'Failed to initialize DonationBox')
    } finally {
      setLoading(false)
    }
  }

  const handleDonate = async () => {
    if (!account) {
      setError('Please connect your wallet first')
      return
    }

    const donateAmount = parseFloat(amount)
    if (isNaN(donateAmount) || donateAmount <= 0) {
      setError('Please enter a valid donation amount')
      return
    }

    if (!window.petra) {
      setError('Petra wallet not found')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Convert amount to octas (1 APT = 10^8 octas)
      const amountInOctas = Math.floor(donateAmount * 100_000_000)

      // Use Petra wallet's transaction API
      const transaction = {
        type: 'entry_function_payload',
        function: `${MODULE_ADDRESS}::${MODULE_NAME}::donate`,
        typeArguments: [],
        arguments: [amountInOctas.toString()],
      }

      // Sign and submit transaction via Petra wallet
      const response = await window.petra.signAndSubmitTransaction(transaction)

      if (response) {
        setAmount('')
        // Wait a bit for transaction to process
        setTimeout(() => {
          loadTotal()
        }, 2000)
      }
    } catch (error: any) {
      console.error('Donate error:', error)
      if (error.code === 4001) {
        setError('Transaction rejected by user')
      } else {
        setError(error.message || 'Failed to donate. Make sure DonationBox is initialized.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (checkingInit) {
    return (
      <div className="text-center py-4">
        <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
        <p className="mt-2 text-sm text-gray-600">Checking status...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Donation Box</h2>
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Total Donations</p>
          <p className="text-3xl font-bold text-blue-700">
            {total.toFixed(2)} APT
          </p>
        </div>
      </div>

      {!initialized && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800 mb-3">
            The DonationBox needs to be initialized before donations can be made.
          </p>
          <button
            onClick={handleInitialize}
            disabled={loading}
            className="w-full px-4 py-2 bg-yellow-600 text-white font-medium rounded-lg hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Initializing...' : 'Initialize DonationBox'}
          </button>
        </div>
      )}

      {initialized && (
        <div className="space-y-4">
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Donation Amount (APT)
            </label>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={handleDonate}
            disabled={loading || !amount || parseFloat(amount) <= 0}
            className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg shadow-md hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200"
          >
            {loading ? 'Processing...' : 'Donate'}
          </button>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      <button
        onClick={loadTotal}
        className="w-full px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
      >
        Refresh Total
      </button>
    </div>
  )
}

