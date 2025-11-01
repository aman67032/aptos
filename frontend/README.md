# Aptos Donation Frontend

Next.js frontend for the Aptos Donation Platform.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```env
NEXT_PUBLIC_APTOS_NODE_URL=https://fullnode.testnet.aptoslabs.com/v1
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
```

3. Start development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

- `app/` - Next.js app directory
- `components/` - React components
- `contexts/` - React contexts for state management
- `lib/` - Utilities and Aptos integration

## Features

- Petra Wallet integration
- Real-time donation totals
- Transaction signing and submission
- Modern UI with Tailwind CSS

