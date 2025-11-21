"use client";

import React, { FC, ReactNode, useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import PluginComponent from "./components/plugin";

interface SolanaProviderProps {
  children: ReactNode;
}

export const SolanaProvider: FC<SolanaProviderProps> = ({ children }) => {
  const network = WalletAdapterNetwork.Devnet;

  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className=" z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className=" text-4xl font-bold mb-8 text-center">Solana Token Swap</h1>
        <div className="  flex-column items-center justify-center mb-8">
          <div className=" flex justify-center items-center">
          <WalletMultiButton />
          </div>
          <div  className="items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
          <PluginComponent />
          </div>
        </div>
        <div className="bg-white/10 p-8 rounded-lg">
          <p className="text-center">Connect your wallet to get started</p>
        </div>
      </div>
    </main>
  );
}