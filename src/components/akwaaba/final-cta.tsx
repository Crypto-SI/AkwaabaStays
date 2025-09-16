import React from 'react';
import WaitlistForm from './waitlist-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface FinalCtaProps {
  onFormSubmit: () => void;
}

const FinalCta: React.FC<FinalCtaProps> = ({ onFormSubmit }) => {
  return (
    <section id="waitlist" className="py-16 md:py-24 bg-white/50 animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-xl bg-card">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl md:text-4xl text-primary">Be First to Own Akwaaba Stays</CardTitle>
                <CardDescription className="text-lg pt-2">
                    Join the waitlist for exclusive updates, early access to the token sale, and a copy of our litepaper.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <WaitlistForm onFormSubmit={onFormSubmit} />
            </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FinalCta;
