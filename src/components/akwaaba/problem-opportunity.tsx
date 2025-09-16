import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, CheckCircle } from 'lucide-react';

const problems = [
  'Illiquidity of real estate assets',
  'High financial barrier to entry',
  'Lack of access to African growth markets',
];

const opportunities = [
  'Fractional ownership via tokens',
  'On-chain transparency and liquidity',
  'Unique lifestyle and travel utility',
];

const ProblemOpportunity = () => {
  return (
    <section className="py-16 md:py-24 bg-background animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <Card className="bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl md:text-3xl text-destructive/80">
                <XCircle className="h-8 w-8 text-destructive/80" />
                The Problem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-lg text-muted-foreground">
                {problems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-3 mt-1 h-2 w-2 shrink-0 rounded-full bg-destructive/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-card shadow-lg border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl md:text-3xl text-primary">
                <CheckCircle className="h-8 w-8 text-primary" />
                The Opportunity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-lg text-foreground">
                {opportunities.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-3 mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProblemOpportunity;
