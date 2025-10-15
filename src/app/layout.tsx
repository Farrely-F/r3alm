import type { Metadata } from "next";

import "./globals.css";
import { clashDisplay } from "./fonts";
import { WalletProvider } from "./WalletProvider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "R3ALM - Your Link. Your Value. Your Realm.",
  description:
    "R3ALM is a Web3 link-in-bio dApp that turns your profile into a personal payment gateway. Connect your wallet, share your identity, and get paid directly — all in one decentralized link.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${clashDisplay.variable} antialiased`}>
        <WalletProvider>{children}</WalletProvider>
        <Toaster />
      </body>
    </html>
  );
}
