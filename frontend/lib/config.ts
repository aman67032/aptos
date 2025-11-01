export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '';
export const MODULE_NAME = 'donation';
export const NETWORK = (process.env.NEXT_PUBLIC_NETWORK || 'testnet') as 'testnet' | 'mainnet' | 'devnet';
export const NODE_URL = process.env.NEXT_PUBLIC_APTOS_NODE_URL || 'https://fullnode.testnet.aptoslabs.com/v1';

export const MODULE_ADDRESS = CONTRACT_ADDRESS || 'YOUR_DEPLOYED_CONTRACT_ADDRESS';

if (!CONTRACT_ADDRESS && typeof window !== 'undefined') {
  console.warn('⚠️ Contract address not configured. Please update lib/config.ts with your deployed contract address.');
}

