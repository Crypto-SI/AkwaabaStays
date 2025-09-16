"use client";

import React from 'react';
import Logo from './logo';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const navLinks = [
    { name: 'Properties', href: '#' },
    { name: 'Funding', href: '/funding', active: true },
    { name: 'Portfolio', href: '#' },
    { name: 'Rewards', href: '#' },
];

const FundingHeader = () => {
  const { toast } = useToast();

  const handleConnectWallet = () => {
    toast({
      title: 'Connecting Wallet...',
      description: 'Wallet connection feature coming soon.',
    });
  };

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
            <Link href="/" passHref>
                <Button variant="outline">Home</Button>
            </Link>
            <Button onClick={handleConnectWallet} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Connect Wallet
            </Button>
        </div>
      </div>
    </header>
  );
};

export default FundingHeader;
