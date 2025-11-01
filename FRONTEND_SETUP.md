# Frontend Setup Guide 🎨

This guide walks you through setting up and running the Next.js frontend for the Aptos Donation platform.

## Prerequisites

1. **Node.js**
   - Version 18 or higher required
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **Petra Wallet**
   - Install from [petra.app](https://petra.app)
   - Create or import your account
   - Switch to Testnet network

## Quick Start 🚀

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Environment Setup**
   Create `.env.local` file:
   ```env
   NEXT_PUBLIC_APTOS_NODE_URL=https://fullnode.testnet.aptoslabs.com/v1
   NEXT_PUBLIC_NETWORK=testnet
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Project Structure 📁

```
frontend/
├── app/                 # Next.js 13+ app directory
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── DonationBox.tsx
│   └── WalletConnect.tsx
├── contexts/          # React contexts
│   └── WalletContext.tsx
└── lib/              # Utilities
    ├── config.ts     # App configuration
    └── aptos.ts      # Aptos integration
```

## Configuration ⚙️

1. **Update Contract Address**
   After deploying the contract, update `lib/config.ts`:
   ```typescript
   export const CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
   ```

2. **Network Configuration**
   Default network is Testnet. To change:
   - Update `.env.local`
   - Modify `lib/config.ts` network settings
   - Switch Petra wallet network

## Running Tests 🧪

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e
```

## Build for Production 🏗️

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Troubleshooting 🔧

### Common Issues

1. **"Petra wallet not found"**
   - Install Petra wallet extension
   - Refresh the page
   - Check if wallet is locked

2. **"Network mismatch"**
   - Ensure Petra wallet is on Testnet
   - Check `.env.local` configuration
   - Verify contract deployment network

3. **"Transaction failed"**
   - Check testnet APT balance
   - Verify contract address
   - Review transaction parameters

## Development Tips 💡

1. **Hot Reload**
   - Next.js supports hot reloading
   - Changes reflect immediately
   - Keep developer console open

2. **Wallet Integration**
   ```typescript
   import { useWallet } from '@contexts/WalletContext';
   
   const { connect, account } = useWallet();
   ```

3. **Contract Interaction**
   ```typescript
   import { donate } from '@lib/aptos';
   
   await donate(amount);
   ```

## Useful Commands 📝

```bash
# Development
npm run dev           # Start dev server
npm run lint         # Run ESLint
npm run format       # Format with Prettier

# Testing
npm run test         # Run tests
npm run test:watch   # Watch mode

# Production
npm run build        # Production build
npm start           # Start production server
```