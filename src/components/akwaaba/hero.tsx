
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlayCircle, X } from 'lucide-react';

interface HeroProps {
  onJoinWaitlist: () => void;
  onDownloadLitepaper: () => void;
}

const Hero: React.FC<HeroProps> = ({ onJoinWaitlist, onDownloadLitepaper }) => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const [videoOpen, setVideoOpen] = useState(false);
  const videoId = 'iYU9B2K2Huw';

  return (
    <>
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
            <button onClick={() => setVideoOpen(true)} className="relative group w-48 h-28 rounded-lg overflow-hidden shadow-lg transition-transform transform hover:scale-105">
                <Image 
                    src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                    alt="Watch video thumbnail"
                    layout="fill"
                    objectFit="cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <PlayCircle className="h-10 w-10 text-white/80 group-hover:text-white transition-colors" />
                    <span className="text-sm font-semibold mt-1">Watch Video</span>
                </div>
            </button>
          </div>
        </div>
      </section>

      {videoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm" onClick={() => setVideoOpen(false)}>
          <div className="relative w-full max-w-4xl aspect-video mx-4" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg shadow-2xl"
            ></iframe>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setVideoOpen(false)}
              className="absolute -top-10 -right-2 text-white hover:text-white hover:bg-white/20 rounded-full"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;
