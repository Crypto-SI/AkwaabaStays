import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Layers, KeyRound, Flame, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TokensUtilityProps {
  onPlayAudio: () => void;
}

const TokensUtility: React.FC<TokensUtilityProps> = ({ onPlayAudio }) => {
  return (
    <section className="py-16 md:py-24 bg-background animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Tokens & Utility</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A multi-token ecosystem for ownership, governance, and value accrual.
          </p>
          <Button variant="link" onClick={onPlayAudio} className="mt-4 text-accent">
            <PlayCircle className="mr-2 h-5 w-5" />
            Listen to the Three-Token Strategy
          </Button>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          <Card className="bg-card shadow-lg lg:col-span-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Layers className="h-7 w-7 text-accent" />
                  Property Tokens
                </CardTitle>
                <Badge variant="outline" className="border-accent text-accent">ERC-20</Badge>
              </div>
              <CardDescription className="pt-2">
                Your direct stake in an individual property, e.g., $ABURI-MOUNTAIN-VIEW.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
                <p>✓ Fractional ownership of a specific property SPV.</p>
                <p>✓ Receive monthly rental income from that property.</p>
                <p>✓ Tradable on supported secondary markets for liquidity.</p>
            </CardContent>
          </Card>
          <Card className="bg-card shadow-lg lg:col-span-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <KeyRound className="h-7 w-7 text-accent" />
                  Governance NFTs
                </CardTitle>
                <Badge variant="outline" className="border-accent text-accent">ERC-721</Badge>
              </div>
              <CardDescription className="pt-2">
                Your key to property management decisions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
                <p>✓ Mintable by holding 100M of a specific Property Token.</p>
                <p>✓ Vote on property managers and their compensation.</p>
                <p>✓ Entitles holder to special stay rights and booking perks.</p>
            </CardContent>
          </Card>
           <Card className="bg-card shadow-lg lg:col-span-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Flame className="h-7 w-7 text-accent" />
                  $CHALET Token
                </CardTitle>
                <Badge variant="outline" className="border-accent text-accent">UTILITY</Badge>
              </div>
              <CardDescription className="pt-2">
                The value accrual token for the entire ecosystem.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
                <p>✓ Captures value from across the property portfolio.</p>
                <p>✓ Managers pay fees to buy & burn $CHALET, reducing supply.</p>
                <p>✓ Staking rewards and access to future platform features.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TokensUtility;
