
"use client";

import React, { useContext } from 'react';
import Logo from './logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { WalletContext } from '@/components/akwaaba/wallet-provider';
import { Wallet } from 'lucide-react';

const navLinks = [
    { name: 'Properties', href: '#' },
    { name: 'Funding', href: '/funding', active: true },
    { name: 'Portfolio', href: '#' },
    { name: 'Rewards', href: '#' },
];

const FundingHeader = () => {
    const { setConnectWalletOpen, chaletBalance, usdcBalance } = useContext(WalletContext);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map(link => (
                <Link key={link.name} href={link.href} className={cn(
                    "text-sm font-medium transition-colors",
                    link.active ? "text-primary font-bold" : "text-muted-foreground hover:text-primary"
                )}>
                    {link.name}
                </Link>
            ))}
        </nav>
        <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4 border-r pr-4 mr-2">
                 <div className="text-right">
                    <div className="text-xs text-muted-foreground">$CHALET</div>
                    <div className="font-bold text-sm text-primary">{chaletBalance.toLocaleString()}</div>
                </div>
                <div className="text-right">
                    <div className="text-xs text-muted-foreground">USDC</div>
                    <div className="font-bold text-sm text-primary">${usdcBalance.toLocaleString()}</div>
                </div>
            </div>
            <Button variant="outline" onClick={() => setConnectWalletOpen(true)}>
                <Wallet className="mr-2 h-4 w-4" />
                Manage Wallet
            </Button>
            <Link href="/" passHref>
                <Button variant="ghost">Home</Button>
            </Link>
        </div>
      </div>
    </header>
  );
};

export default FundingHeader;
