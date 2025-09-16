
"use client";

import React, { createContext, useState, ReactNode } from 'react';
import ConnectWalletModal from './connect-wallet-modal';

interface WalletContextType {
  chaletBalance: number;
  setChaletBalance: (balance: number) => void;
  usdcBalance: number;
  setUsdcBalance: (balance: number) => void;
  connectWalletOpen: boolean;
  setConnectWalletOpen: (open: boolean) => void;
}

export const WalletContext = createContext<WalletContextType>({
  chaletBalance: 250000,
  setChaletBalance: () => {},
  usdcBalance: 5000,
  setUsdcBalance: () => {},
  connectWalletOpen: false,
  setConnectWalletOpen: () => {},
});

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [chaletBalance, setChaletBalance] = useState(250000);
  const [usdcBalance, setUsdcBalance] = useState(5000);
  const [connectWalletOpen, setConnectWalletOpen] = useState(false);

  return (
    <WalletContext.Provider
      value={{
        chaletBalance,
        setChaletBalance,
        usdcBalance,
        setUsdcBalance,
        connectWalletOpen,
        setConnectWalletOpen,
      }}
    >
      {children}
      <ConnectWalletModal />
    </WalletContext.Provider>
  );
};
