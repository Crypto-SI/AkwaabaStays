import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Library, CircleDollarSign, BedDouble, ChevronRight } from 'lucide-react';

const steps = [
  {
    icon: Library,
    title: 'Invest',
    description: 'Complete KYC/AML and purchase $CHALET tokens representing fractional ownership of our properties.',
  },
  {
    icon: CircleDollarSign,
    title: 'Earn',
    description: 'Receive your share of rental income, paid out monthly in USDC directly to your wallet.',
  },
  {
    icon: BedDouble,
    title: 'Enjoy',
    description: 'Use your NFT Key for holder-only discounts, priority booking, and even free nights at our stays.',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24 bg-white/50 animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            A New Way to Own & Experience
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our model is simple, transparent, and designed for the modern investor and traveler.
          </p>
        </div>
        <div className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-4">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center">
              <Card className="w-full text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="mt-4 text-2xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{step.description}</CardDescription>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <ChevronRight className="absolute top-1/2 -right-6 hidden h-12 w-12 -translate-y-1/2 text-primary/30 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
