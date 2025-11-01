'use client'

import { useWallet } from '@/contexts/WalletContext'

export default function WalletConnect() {
  const { account, isConnected, connect, disconnect } = useWallet()

  const formatAddress = (address: string) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (isConnected && account) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div>
              <p className="text-sm font-medium text-green-800">Wallet Connected</p>
              <p className="text-xs text-green-600 font-mono">{formatAddress(account)}</p>
            </div>
          </div>
          <button
            onClick={disconnect}
            className="px-4 py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
          >
            Disconnect
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <button
        onClick={connect}
        className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200"
      >
        Connect Petra Wallet
      </button>
      <p className="text-sm text-gray-500 text-center">
        Connect your Petra wallet to start donating
      </p>
    </div>
  )
}

