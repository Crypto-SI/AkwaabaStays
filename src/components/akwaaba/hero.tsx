import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface HeroProps {
  onJoinWaitlist: () => void;
  onDownloadLitepaper: () => void;
}

const Hero: React.FC<HeroProps> = ({ onJoinWaitlist, onDownloadLitepaper }) => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const trustBadges = [
    PlaceHolderImages.find(img => img.id === 'trust-badge-1'),
    PlaceHolderImages.find(img => img.id === 'trust-badge-2'),
    PlaceHolderImages.find(img => img.id === 'trust-badge-3'),
  ].filter(Boolean);

  return (
    <section className="relative -mt-20 flex h-[100vh] min-h-[700px] items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/60" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center p-4">
        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg md:text-7xl lg:text-8xl">
          Own a Piece of Paradise.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-sand md:text-xl">
          From £250, access fractional Ghana real estate. Monthly USDC income. Member-only stays.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button size="lg" onClick={onJoinWaitlist} className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
            Join Waitlist
          </Button>
          <Button size="lg" variant="outline" onClick={onDownloadLitepaper} className="border-sand text-sand hover:bg-sand/10 hover:text-white shadow-lg">
            Download Litepaper
          </Button>
        </div>
        <div className="mt-12">
          <p className="text-sm text-sand/80">AS SEEN IN</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 opacity-80">
            {trustBadges.map((badge, index) =>
              badge ? (
                <div key={index} className="relative h-10 w-28">
                  <Image
                    src={badge.imageUrl}
                    alt={badge.description}
                    width={150}
                    height={60}
                    className="object-contain invert brightness-0 filter"
                    data-ai-hint={badge.imageHint}
                  />
                </div>
              ) : null
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
