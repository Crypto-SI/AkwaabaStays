
"use client";

import React, { useContext } from 'react';
import Logo from './logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { WalletContext } from '@/components/akwaaba/wallet-provider';
import { Wallet, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navLinks = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Funding', href: '/funding' },
    { name: 'DAO', href: '/dao', active: true },
];

const DaoHeader = () => {
    const { setConnectWalletOpen } = useContext(WalletContext);
    const teamMember1 = PlaceHolderImages.find(p => p.id === 'team-member-1');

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
            <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
            </Button>
             {teamMember1 && <Avatar>
                <AvatarImage src={teamMember1.imageUrl} alt="User Avatar" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>}
            <Button variant="outline" onClick={() => setConnectWalletOpen(true)}>
                <Wallet className="mr-2 h-4 w-4" />
                Manage Wallet
            </Button>
        </div>
      </div>
    </header>
  );
};

export default DaoHeader;
