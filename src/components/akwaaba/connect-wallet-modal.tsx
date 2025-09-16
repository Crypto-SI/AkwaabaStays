
"use client";

import React, { useContext } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WalletContext } from './wallet-provider';

const ConnectWalletModal = () => {
    const { 
        chaletBalance, 
        setChaletBalance, 
        usdcBalance, 
        setUsdcBalance, 
        connectWalletOpen, 
        setConnectWalletOpen 
    } = useContext(WalletContext);

    const handleChaletChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setChaletBalance(Number(value));
    };

    const handleUsdcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setUsdcBalance(Number(value));
    };


  return (
    <Dialog open={connectWalletOpen} onOpenChange={setConnectWalletOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">Simulate Wallet</DialogTitle>
          <DialogDescription>
            Adjust your token balances to see how the prototype responds to different wallet states. This is for demonstration purposes only.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="chalet-balance">$CHALET Token Balance</Label>
                <Input 
                    id="chalet-balance"
                    type="number"
                    value={chaletBalance}
                    onChange={handleChaletChange}
                    placeholder="e.g., 100"
                />
            </div>
             <div className="space-y-2">
                <Label htmlFor="usdc-balance">USDC Balance</Label>
                <Input 
                    id="usdc-balance"
                    type="number"
                    value={usdcBalance}
                    onChange={handleUsdcChange}
                    placeholder="e.g., 5000"
                />
            </div>
        </div>
        <DialogFooter>
            <Button onClick={() => setConnectWalletOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConnectWalletModal;

    