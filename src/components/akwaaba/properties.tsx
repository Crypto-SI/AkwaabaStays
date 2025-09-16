import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Users, Bed, Coins } from 'lucide-react';

const properties = [
  {
    name: 'Cape Coast Chalet',
    eta: 'ETA: Q3 2024',
    image: PlaceHolderImages.find(img => img.id === 'property-cape-coast'),
    capacity: 'Sleeps 4',
    rate: '$250-400/night',
  },
  {
    name: 'Aburi Mountain View',
    eta: 'ETA: Q4 2024',
    image: PlaceHolderImages.find(img => img.id === 'property-aburi'),
    capacity: 'Sleeps 6',
    rate: '$300-550/night',
  },
  {
    name: 'Ada Riverside Escape',
    eta: 'ETA: Q1 2025',
    image: PlaceHolderImages.find(img => img.id === 'property-ada'),
    capacity: 'Sleeps 2',
    rate: '$200-350/night',
  },
];

const Properties = () => {
  return (
    <section className="py-16 md:py-24 bg-white/50 animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="text-accent border-accent mb-2">
            Phase 1: 2 Chalets Funded Target Q2
          </Badge>
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Our Property Pipeline
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Starting with prime locations known for their beauty and rental demand, with more to come.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((prop, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              {prop.image && (
                <div className="relative h-56 w-full">
                  <Image
                    src={prop.image.imageUrl}
                    alt={prop.image.description}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    data-ai-hint={prop.image.imageHint}
                  />
                  <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">{prop.eta}</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{prop.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-3 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{prop.capacity}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Bed className="h-4 w-4" />
                        <span>2 Bedrooms</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Coins className="h-4 w-4" />
                        <span>{prop.rate}</span>
                    </div>
                </div>
              </CardContent>
              <CardFooter>
                 <Badge variant="secondary">Funding</Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
