import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const pressLogos = [
  PlaceHolderImages.find(img => img.id === 'press-logo-1'),
  PlaceHolderImages.find(img => img.id === 'press-logo-2'),
  PlaceHolderImages.find(img => img.id === 'press-logo-3'),
].filter(Boolean);

const quotes = [
  {
    quote: "Akwaaba Stays is the missing piece for diaspora investors looking to tap into African real estate. The model is transparent and the perks are a huge bonus.",
    author: "Early Investor",
    role: "Angel Investor"
  },
  {
    quote: "The vision for a tech-enabled, luxury hospitality experience in Ghana is incredibly exciting. It's exactly what the market needs.",
    author: "Future Guest",
    role: "Tech Entrepreneur"
  }
];

const SocialProof = () => {
  return (
    <section className="py-16 md:py-24 bg-white/50 animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm uppercase tracking-widest text-muted-foreground">In The Press</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {pressLogos.map((logo, index) => logo ? (
            <div key={index} className="relative h-10 w-36 opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
              <Image src={logo.imageUrl} alt={logo.description} layout="fill" objectFit="contain" data-ai-hint={logo.imageHint} />
            </div>
          ) : null)}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {quotes.map((item, index) => (
            <Card key={index} className="bg-card shadow-sm">
              <CardContent className="p-6">
                <blockquote className="text-lg italic text-foreground">
                  “{item.quote}”
                </blockquote>
                <footer className="mt-4">
                  <p className="font-bold font-headline">{item.author}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </footer>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
