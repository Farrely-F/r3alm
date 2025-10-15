// Supported tokens on Base Sepolia and Base Mainnet

export interface Token {
  symbol: string;
  name: string;
  decimals: number;
  address: {
    baseSepolia: string;
    base: string;
  };
  icon?: string;
}

export const SUPPORTED_TOKENS: Record<string, Token> = {
  IDRX: {
    symbol: "IDRX",
    name: "Indonesian Rupiah Token",
    decimals: 6,
    address: {
      baseSepolia: "0x...", // TODO: Add IDRX contract address on Base Sepolia
      base: "0x...", // TODO: Add IDRX contract address on Base Mainnet
    },
  },
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    address: {
      baseSepolia: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
      base: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    },
  },
};

export const DEFAULT_TOKEN = "IDRX";

// Helper function to get token by symbol
export function getToken(symbol: string): Token | undefined {
  return SUPPORTED_TOKENS[symbol.toUpperCase()];
}

// Helper function to get all supported token symbols
export function getSupportedTokenSymbols(): string[] {
  return Object.keys(SUPPORTED_TOKENS);
}

// Helper function to format token amount
export function formatTokenAmount(
  amount: number | string,
  decimals: number = 6
): string {
  const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  return numAmount.toFixed(decimals);
}
