# R3ALM - Quick Setup Guide

**Your Link. Your Value. Your Realm.**

## Required: WalletConnect Project ID

To enable wallet connections, you need a WalletConnect Project ID:

### Steps:

1. Go to https://cloud.walletconnect.com/
2. Sign up for a free account
3. Create a new project
4. Copy your Project ID

### Create `.env.local` file:

```bash
# In the root directory, create .env.local
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

## Run the App

```bash
# Install dependencies (already done)
npm install

# Start development server
npm run dev
```

Visit http://localhost:3000 and test the wallet connection!

## Base Chain Theme

The app now uses Base's signature blue color scheme:

- Primary: Base Blue (#0052FF)
- All UI elements match Base branding
- Ready for deployment on Base network

## Need Help?

Check `BASE_MIGRATION.md` for detailed migration information and troubleshooting.
