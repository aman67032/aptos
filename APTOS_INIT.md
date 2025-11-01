# Aptos Initialization Guide 🔧

This guide provides detailed steps for initializing your Aptos development environment.

## Quick Start 🚀

1. **Initialize Aptos Profile**
   ```powershell
   aptos init --network testnet
   ```
   This will:
   - Generate a new key pair
   - Create a default profile
   - Configure testnet settings

2. **Fund Your Account**
   ```powershell
   aptos account fund-with-faucet --amount 100000000
   ```
   This gives you 100 test APT.

## Detailed Setup Steps 📝

### 1. Profile Creation

```powershell
# Create a named profile
aptos init --network testnet --profile my_profile

# Create profile with specific address
aptos init --network testnet --profile my_profile --account <YOUR_ADDRESS>
```

### 2. Network Configuration

Available networks:
- `testnet` (recommended for development)
- `mainnet` (for production)
- `devnet` (for testing)

```powershell
# Switch networks
aptos init --network testnet --profile my_profile
aptos init --network mainnet --profile my_profile
```

### 3. Account Management

```powershell
# List accounts
aptos account list

# Show account details
aptos account show --profile my_profile

# Export private key
aptos key export --profile my_profile --output-file my_key.key
```

### 4. Environment Variables

Add to your `.env` file:
```env
APTOS_PROFILE=my_profile
APTOS_NODE_URL=https://fullnode.testnet.aptoslabs.com/v1
```

## Contract Configuration 📄

### 1. Update Move.toml

```toml
[package]
name = "aptos_donate"
version = "1.0.0"

[addresses]
aptos_donate = "_" # Will be replaced during deployment
```

### 2. Configure Named Addresses

```powershell
# Replace with your address during deployment
aptos move compile --named-addresses aptos_donate=default
```

## Verification Steps ✅

1. **Check Profile**
   ```powershell
   aptos config show-profiles
   ```

2. **Verify Account**
   ```powershell
   aptos account show
   ```

3. **Test Connection**
   ```powershell
   aptos node info
   ```

## Common Operations 🛠️

### Managing Multiple Profiles

```powershell
# Create testnet profile
aptos init --network testnet --profile testnet_profile

# Create mainnet profile
aptos init --network mainnet --profile mainnet_profile

# Switch between profiles
aptos config set-profile testnet_profile
aptos config set-profile mainnet_profile
```

### Account Operations

```powershell
# Check balance
aptos account balance

# List resources
aptos account list-resource

# View transactions
aptos account list-transactions
```

## Troubleshooting 🔧

### Common Issues

1. **"Profile not found"**
   - Verify profile name
   - Check `.aptos/config.yaml`
   - Reinitialize profile

2. **"Network connection failed"**
   - Check internet connection
   - Verify node URL
   - Try different network

3. **"Account not found"**
   - Fund account with faucet
   - Verify address format
   - Check network selection

## Development Tips 💡

1. **Use Named Profiles**
   - Create separate profiles for different networks
   - Use descriptive profile names
   - Keep track of profile configurations

2. **Backup Keys**
   ```powershell
   # Export keys
   aptos key export --profile my_profile --output-file backup_key.key
   ```

3. **Monitor Resources**
   ```powershell
   # View account resources
   aptos account list-resource
   ```

## Next Steps 📚

1. ✅ Initialize Aptos profile
2. ✅ Fund account with test tokens
3. ✅ Configure Move.toml
4. ⏭️ [Deploy contract](DEPLOYMENT_GUIDE.md)
5. ⏭️ [Set up frontend](FRONTEND_SETUP.md)