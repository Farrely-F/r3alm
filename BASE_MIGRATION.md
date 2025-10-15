# Base Chain Migration Guide - R3ALM

## Overview

R3ALM (formerly Relynk) has been successfully migrated from Aptos to Base chain! This document outlines the changes made and next steps.

## Changes Made

### 1. **Dependencies Updated** (`package.json`)

- ❌ Removed: `@aptos-labs/ts-sdk`, `@aptos-labs/wallet-adapter-react`
- ✅ Added:
  - `@rainbow-me/rainbowkit` - Modern wallet connection UI
  - `wagmi` - React hooks for Ethereum/Base
  - `viem` - TypeScript interface for Ethereum
  - `@tanstack/react-query` - Required for wagmi

### 2. **Wallet Provider** (`src/app/WalletProvider.tsx`)

- Replaced Aptos wallet adapter with wagmi + RainbowKit
- Configured for Base mainnet and Base Sepolia testnet
- Integrated WalletConnect for mobile wallet support

### 3. **Wallet Selector** (`src/components/wallet-selector.tsx`)

- Completely rewritten to use RainbowKit's ConnectButton
- Supports all major Ethereum wallets (MetaMask, Coinbase Wallet, WalletConnect, etc.)
- Better UX with network switching support

### 4. **Blockchain Client** (`src/lib/aptos.ts`)

- Replaced Aptos client with viem public clients
- Configured for Base mainnet and Base Sepolia testnet
- Ready for contract interactions

### 5. **UI Text Updates**

Updated all user-facing text from "Aptos" to "Base":

- Hero section
- Features section
- Stats section
- Footer
- Checkout page
- Withdrawal form

### 6. **Color Theme** (`src/app/globals.css`)

- Updated to Base's signature blue color scheme
- Primary color: Base blue (#0052FF)
- All UI elements now match Base branding

## Next Steps

### 1. **Get a WalletConnect Project ID**

1. Visit https://cloud.walletconnect.com/
2. Create a free account
3. Create a new project
4. Copy your Project ID
5. Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
   ```

### 2. **Test the Wallet Connection**

```bash
npm run dev
```

- Click "Connect Wallet" button
- Test with MetaMask, Coinbase Wallet, or WalletConnect
- Verify network switching works (should prompt to switch to Base)

### 3. **Update Smart Contracts (If Applicable)**

If you have smart contracts:

- Deploy them to Base network
- Update contract addresses in your code
- Test all contract interactions

### 4. **Supported Tokens**

**IDRX (Indonesian Rupiah Token)**

- Contract on Base Sepolia: `TBD` (Deploy your IDRX token contract)
- Contract on Base Mainnet: `TBD`
- Decimals: 6

**USDC (USD Coin)**

- Contract on Base: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Contract on Base Sepolia: `0x036CbD53842c5426634e7929541eC2318f3dCF7e`
- Decimals: 6

Token configuration is stored in `src/lib/tokens.ts` - update contract addresses once deployed.

### 5. **Update Payment Logic**

You'll need to implement actual payment logic using:

- `wagmi` hooks for wallet interactions
- `viem` for contract calls
- IDRX and USDC token transfers on Base
- Token configuration in `src/lib/tokens.ts`

## Key Resources

- **Base Documentation**: https://docs.base.org/
- **Wagmi Documentation**: https://wagmi.sh/
- **RainbowKit Documentation**: https://www.rainbowkit.com/
- **Viem Documentation**: https://viem.sh/
- **Base Faucet (Testnet)**: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet

## Network Details

### Base Mainnet

- Chain ID: 8453
- RPC URL: https://mainnet.base.org
- Block Explorer: https://basescan.org

### Base Sepolia (Testnet)

- Chain ID: 84532
- RPC URL: https://sepolia.base.org
- Block Explorer: https://sepolia.basescan.org
- Faucet: https://www.coinbase.com/faucets/base-ethereum-goerli-faucet

## Troubleshooting

### Wallet Not Connecting

- Ensure you have a WalletConnect Project ID set in `.env.local`
- Check that your wallet extension is installed and unlocked
- Try refreshing the page

### Wrong Network Error

- The app will prompt users to switch to Base network
- Users can click the "Wrong network" button to switch automatically

### TypeScript Errors

- Run `npm install` to ensure all dependencies are installed
- Restart your TypeScript server in VS Code

## Support

If you encounter any issues:

1. Check the browser console for errors
2. Verify all environment variables are set
3. Ensure you're on the correct network (Base or Base Sepolia)
4. Check that your wallet has some ETH for gas fees

---

**Migration completed successfully! 🎉**
Your app is now ready to deploy on Base chain.
