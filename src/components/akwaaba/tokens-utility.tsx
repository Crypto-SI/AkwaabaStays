import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Layers, KeyRound } from 'lucide-react';

const TokensUtility = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Tokens & Utility</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Two assets, two distinct functions. One powerful ecosystem.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Layers className="h-7 w-7 text-accent" />
                  $CHALET Token
                </CardTitle>
                <Badge variant="outline" className="border-accent text-accent">ERC-20</Badge>
              </div>
              <CardDescription className="pt-2">
                Your stake in the property portfolio.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
                <p>✓ Fractional ownership of the underlying real estate SPV.</p>
                <p>✓ Monthly revenue share from rental income (paid in USDC).</p>
                <p>✓ Tradable on supported secondary markets for liquidity.</p>
            </CardContent>
          </Card>
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <KeyRound className="h-7 w-7 text-accent" />
                  NFT Keys
                </CardTitle>
                <Badge variant="outline" className="border-accent text-accent">ERC-721</Badge>
              </div>
              <CardDescription className="pt-2">
                Your key to exclusive member benefits.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-base">
                <p>✓ Entitles holder to stay rights and booking privileges.</p>
                <p>✓ Unlocks priority booking windows and exclusive discounts.</p>
                <p>✓ Access to a community of like-minded investors and travelers.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TokensUtility;
