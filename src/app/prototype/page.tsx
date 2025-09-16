import PrototypePage from '@/components/akwaaba/prototype-page';
import Footer from '@/components/akwaaba/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Logo from '@/components/akwaaba/logo';

export default function Prototype() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
       <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm shadow-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
            <Logo />
            <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
                <Link href="/">Home</Link>
            </Button>
            </div>
        </div>
       </header>
      <main className="flex-1">
        <PrototypePage />
      </main>
      <Footer />
    </div>
  );
}
