import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building, Flame, Coins, Check } from 'lucide-react';

const FundingPhase = () => {
  return (
    <section className="py-16 md:py-24 bg-background animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            The Funding Phase
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Be part of the foundation. Help bring new properties to life and earn your stake from day one.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          <Card className="bg-card shadow-md">
            <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Building className="h-8 w-8" />
                </div>
              <CardTitle>1. Property Identified</CardTitle>
              <CardDescription>
                A new property for purchase or construction enters the funding phase.
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="bg-card shadow-md">
            <CardHeader>
               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Flame className="h-8 w-8" />
                </div>
              <CardTitle>2. Lock $CHALET</CardTitle>
              <CardDescription>
                To participate, you need an equivalent amount of $CHALET tokens to match your funding amount.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card shadow-md">
            <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Coins className="h-8 w-8" />
                </div>
              <CardTitle>3. Fund the Property</CardTitle>
              <CardDescription>
                Contribute USDC to the funding pool during the limited funding window.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card shadow-md">
            <CardHeader>
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Check className="h-8 w-8" />
                </div>
              <CardTitle>4. Receive Tokens</CardTitle>
              <CardDescription>
                Once funded, you receive a proportional amount of the new property tokens.
              </CardDescription>
            </CardHeader>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default FundingPhase;
