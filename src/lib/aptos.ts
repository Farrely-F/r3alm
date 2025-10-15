import { createPublicClient, http } from "viem";
import { base, baseSepolia } from "viem/chains";

// Base mainnet client
export const baseClient = createPublicClient({
  chain: base,
  transport: http(),
});

// Base Sepolia testnet client
export const baseSepoliaClient = createPublicClient({
  chain: baseSepolia,
  transport: http(),
});

// Default to Base Sepolia testnet for development
export const client = baseSepoliaClient;
