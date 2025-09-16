import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Users, LayoutDashboard } from 'lucide-react';

const points = [
  {
    icon: Leaf,
    title: 'Eco-Friendly Construction',
    description: 'We prioritize solar power, rainwater harvesting, and locally sourced, sustainable materials for a minimal environmental footprint.',
  },
  {
    icon: Users,
    title: 'Local Job Creation',
    description: 'From construction to hospitality, we partner with local craftsmen and communities, creating jobs and fostering skills.',
  },
  {
    icon: LayoutDashboard,
    title: 'Transparent Operations',
    description: 'Our ops stack includes modern booking integrations and transparent dashboards for investors to track performance and payouts.',
  },
];

const ImpactOps = () => {
  return (
    <section className="py-16 md:py-24 bg-background animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Profit with Purpose
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We're building more than just properties; we're building a sustainable ecosystem that benefits investors, guests, and Ghana.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {points.map((point, index) => (
            <Card key={index} className="border-0 shadow-none bg-transparent">
              <CardHeader className="items-center text-center">
                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <point.icon className="h-8 w-8" />
                  </div>
                <CardTitle className="pt-4 text-xl">{point.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                {point.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactOps;
