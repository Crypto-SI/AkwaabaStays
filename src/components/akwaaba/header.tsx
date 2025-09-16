"use client";

import React from 'react';
import Logo from './logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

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
            <Link href="/funding">Funding</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/prototype">Prototype</Link>
          </Button>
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
