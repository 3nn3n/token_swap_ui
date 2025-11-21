"use client";

import React, { useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

export default function PluginComponent() {
  const { publicKey } = useWallet();

  useEffect(() => {
    if (!publicKey) return;

    // Dynamically import Jupiter plugin
    import("@jup-ag/plugin").then((mod) => {
      const { init } = mod;
      
      init({
        displayMode: "integrated",
        integratedTargetId: "jupiter-terminal",
        formProps: {
          initialInputMint: "So11111111111111111111111111111111111111112", // SOL
          initialOutputMint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC
        },
      });
    });
  }, [publicKey]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-8">Jupiter Swap</h1>
      {!publicKey ? (
        <p className="text-lg">Please connect your wallet to use the swap</p>
      ) : (
        <div id="jupiter-terminal" className="w-full max-w-md" />
      )}
    </div>
  );
}