import { Aptos, AptosConfig, Network } from '@aptos-labs/ts-sdk';
import { Account } from '@aptos-labs/ts-sdk';
import { MODULE_ADDRESS, MODULE_NAME, NETWORK, NODE_URL } from './config';

// Initialize Aptos client
const config = new AptosConfig({
  network: NETWORK === 'testnet' ? Network.TESTNET : 
           NETWORK === 'mainnet' ? Network.MAINNET : 
           Network.DEVNET,
  fullnode: NODE_URL,
});

export const aptos = new Aptos(config);

// Initialize the donation box
export async function initialize(signer: Account): Promise<string> {
  try {
    const transaction = await aptos.transaction.build.simple({
      sender: signer.accountAddress,
      data: {
        function: `${MODULE_ADDRESS}::${MODULE_NAME}::initialize`,
        functionArguments: [],
      },
    });

    const pendingTransaction = await aptos.signAndSubmitTransaction({
      signer,
      transaction,
    });

    const result = await aptos.waitForTransaction({
      transactionHash: pendingTransaction.hash,
    });

    return result.hash;
  } catch (error) {
    console.error('Initialize error:', error);
    throw error;
  }
}

// Make a donation
export async function donate(
  signer: Account,
  amount: number
): Promise<string> {
  try {
    // Convert amount to octas (1 APT = 10^8 octas)
    const amountInOctas = Math.floor(amount * 100_000_000);

    const transaction = await aptos.transaction.build.simple({
      sender: signer.accountAddress,
      data: {
        function: `${MODULE_ADDRESS}::${MODULE_NAME}::donate`,
        functionArguments: [amountInOctas],
      },
    });

    const pendingTransaction = await aptos.signAndSubmitTransaction({
      signer,
      transaction,
    });

    const result = await aptos.waitForTransaction({
      transactionHash: pendingTransaction.hash,
    });

    return result.hash;
  } catch (error) {
    console.error('Donate error:', error);
    throw error;
  }
}

// Get total donations
export async function getTotal(): Promise<number> {
  try {
    const resource = await aptos.view({
      function: `${MODULE_ADDRESS}::${MODULE_NAME}::get_total`,
      functionArguments: [],
    });

    // Result is in octas, convert to APT
    const totalInOctas = Number(resource[0] as string);
    return totalInOctas / 100_000_000;
  } catch (error) {
    console.error('Get total error:', error);
    // If DonationBox doesn't exist yet, return 0
    return 0;
  }
}

// Check if DonationBox is initialized
export async function isInitialized(): Promise<boolean> {
  try {
    const resource = await aptos.getAccountResource({
      accountAddress: MODULE_ADDRESS,
      resourceType: `${MODULE_ADDRESS}::${MODULE_NAME}::DonationBox`,
    });
    return !!resource;
  } catch (error) {
    return false;
  }
}

