
"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { Play, Pause, Rewind, FastForward, Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({ open, onOpenChange }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [randomHeights, setRandomHeights] = useState<number[]>([]);

    const popupImage = PlaceHolderImages.find(p => p.id === 'audio-popup');

    useEffect(() => {
        if (open) {
            if (audioRef.current) {
                audioRef.current.play().catch(e => console.error("Audio play failed", e));
                setIsPlaying(true);
            }
            // Generate random heights only once when the modal opens
            setRandomHeights(Array.from({ length: 20 }, () => Math.random() * 80 + 20));
        } else if (!open && audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    }, [open]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleSeek = (seconds: number) => {
        if (audioRef.current) {
            audioRef.current.currentTime += seconds;
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !audioRef.current.muted;
            setIsMuted(audioRef.current.muted);
        }
    };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl bg-foreground/90 text-background border-accent/50 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-background">Tokenomics Explained</DialogTitle>
        </DialogHeader>
        <div className="relative aspect-video w-full rounded-lg overflow-hidden">
            {popupImage && (
                <Image 
                    src={popupImage.imageUrl} 
                    alt={popupImage.description}
                    fill
                    style={{objectFit: 'cover'}}
                    data-ai-hint={popupImage.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="w-full h-24 flex items-center justify-center gap-2">
                    {randomHeights.map((height, i) => (
                        <div
                            key={i}
                            className="w-1 bg-accent/50 rounded-full"
                            style={{
                                height: isPlaying ? `${height}%` : '20%',
                                animationName: isPlaying ? 'sound-wave' : 'none',
                                animationDuration: `1.${i % 5}s`,
                                animationTimingFunction: 'ease-in-out',
                                animationIterationCount: 'infinite',
                                animationDirection: 'alternate',
                                animationDelay: `${i * 0.1}s`
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
        <div className="mt-4">
            <audio 
                ref={audioRef}
                src="/Akwaaba_Stays__Unlocking_Luxury_Real_Estate_with_a_Three-Token_.mp4" 
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
            />
            <div className="flex items-center justify-center gap-4 text-background">
                <Button variant="ghost" size="icon" onClick={() => handleSeek(-10)}>
                    <Rewind />
                </Button>
                <Button variant="ghost" size="icon" onClick={togglePlay} className="h-16 w-16 bg-accent/20 hover:bg-accent/40 rounded-full">
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleSeek(10)}>
                    <FastForward />
                </Button>
                <Button variant="ghost" size="icon" onClick={toggleMute} className="absolute right-6 bottom-6">
                    {isMuted ? <VolumeX /> : <Volume2 />}
                </Button>
            </div>
        </div>
      </DialogContent>
       <style jsx global>{`
        @keyframes sound-wave {
          0% {
            height: 20%;
          }
          100% {
            height: 100%;
          }
        }
      `}</style>
    </Dialog>
  );
};

export default AudioPlayerModal;
