'use client'

import WalletConnect from '@/components/WalletConnect'
import DonationBox from '@/components/DonationBox'
import { useWallet } from '@/contexts/WalletContext'

export default function Home() {
  const { account } = useWallet()

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            Aptos Donation Platform
          </h1>
          <p className="text-lg text-gray-600">
            Make decentralized donations on the Aptos blockchain
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
          <WalletConnect />
          
          {account && (
            <div className="pt-4 border-t border-gray-200">
              <DonationBox />
            </div>
          )}
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>Built on Aptos Testnet</p>
          <p className="mt-2">
            Powered by{' '}
            <a
              href="https://petra.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:underline"
            >
              Petra Wallet
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}

