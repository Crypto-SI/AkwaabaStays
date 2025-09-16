
"use client";

import React from 'react';
import Logo from './logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from 'lucide-react';

interface HeaderProps {
  onJoinWaitlist: () => void;
  onDownloadLitepaper: () => void;
}

const Header: React.FC<HeaderProps> = ({ onJoinWaitlist, onDownloadLitepaper }) => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      scrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/brand">Brand</Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Prototype
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/funding">Funding</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dao">DAO</Link>
              </DropdownMenuItem>
               <DropdownMenuItem asChild>
                <Link href="/">Landing Page</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" onClick={onDownloadLitepaper} className="hidden sm:flex border-accent text-accent hover:bg-accent/10 hover:text-accent">
            Litepaper
          </Button>
          <Button onClick={onJoinWaitlist} className="bg-accent text-accent-foreground hover:bg-accent/90">
            Join Waitlist
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
