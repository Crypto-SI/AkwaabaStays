
"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from 'next/image';
import { Button } from '../ui/button';
import { Play, Pause, Rewind, FastForward, Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  audioSrc: string;
  imageSrc: string;
}

const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({ open, onOpenChange, title, audioSrc, imageSrc }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [randomHeights, setRandomHeights] = useState<number[]>([]);

     useEffect(() => {
        if (open && audioRef.current) {
            audioRef.current.load(); // Load the new source
            audioRef.current.play().catch(e => console.error("Audio play failed", e));
            setIsPlaying(true);
            if (randomHeights.length === 0) {
              setRandomHeights(Array.from({ length: 20 }, () => Math.random() * 80 + 20));
            }
        } else if (!open && audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    }, [open, audioSrc, randomHeights.length]);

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
          <DialogTitle className="text-2xl font-headline text-background">{title}</DialogTitle>
        </DialogHeader>
        <div className="relative aspect-video w-full rounded-lg overflow-hidden">
            <Image 
                src={imageSrc}
                alt="Akwaaba Stays Audio Visual"
                fill
                style={{objectFit: 'cover'}}
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="w-full h-24 flex items-center justify-center gap-2">
                    {randomHeights.map((height, i) => (
                        <div
                            key={i}
                            className="w-1 bg-accent/50 rounded-full"
                            style={{
                                height: isPlaying ? `${height}%` : '20%',
                                animation: isPlaying ? `sound-wave 1.${i % 5}s ease-in-out infinite alternate ${i * 0.1}s` : 'none',
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
        <div className="mt-4">
            <audio 
                ref={audioRef}
                src={audioSrc}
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
