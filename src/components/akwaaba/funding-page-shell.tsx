"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import FundingHeader from './funding-header';
import Footer from './footer';

const stats = [
    { label: "Total Value Locked", value: "$12.5M" },
    { label: "Properties Funded", value: "15" },
    { label: "Active Investors", value: "5,000+" }
];

const fundingDistribution = [
    { label: "Token Distribution", value: "10,000 Tokens" },
    { label: "Funding Goal", value: "$1,000,000" },
    { label: "Funding Period", value: "30 Days" },
    { label: "Minimum Investment", value: "$100 (1 Token)" }
];

const FundingPage = () => {
    const { toast } = useToast();
    const [quantity, setQuantity] = useState(10);
    const tokenPrice = 100;

    const eligibilityImage = PlaceHolderImages.find(p => p.id === 'funding-eligibility-coin');
    const propertyImage = PlaceHolderImages.find(p => p.id === 'funding-property');
    const legalImage = PlaceHolderImages.find(p => p.id === 'funding-legal');

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);
        if (value >= 1) {
            setQuantity(value);
        } else if (e.target.value === "") {
            setQuantity(1);
        }
    };
    
    const handleBuy = () => {
        toast({
            title: 'Purchase processing...',
            description: `You are about to purchase ${quantity} tokens for $${(quantity * tokenPrice).toLocaleString()}. This feature is a prototype.`,
        })
    }

    return (
        <div className="bg-background text-foreground">
            <FundingHeader />
            <main className="container mx-auto px-4 md:px-6 py-12 md:py-16">
                <div className="grid gap-4 md:grid-cols-3 mb-16">
                    {stats.map(stat => (
                        <Card key={stat.label} className="p-6">
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                            <p className="text-3xl font-bold text-primary">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                <h2 className="text-3xl font-bold text-primary mb-6">Your Eligibility</h2>
                <Card className="mb-16 overflow-hidden">
                    <div className="grid md:grid-cols-2 items-center">
                        <div className="p-8 md:p-10">
                            <p className="text-sm font-semibold text-accent">ELIGIBILITY CHECK</p>
                            <h3 className="text-2xl font-bold text-primary mt-2">Hold $CHALET to Invest</h3>
                            <p className="mt-2 text-muted-foreground">You need to hold a minimum of 100 $CHALET tokens to participate in this funding round. Connect your wallet to check your balance.</p>
                            <Button variant="outline" className="mt-6" onClick={() => toast({ title: 'Checking Wallet Balance...', description: 'This feature is a prototype.' })}>
                                Check Wallet Balance
                            </Button>
                        </div>
                        <div className="relative h-64 md:h-full">
                           {eligibilityImage && <Image src={eligibilityImage.imageUrl} alt={eligibilityImage.description} layout="fill" objectFit="cover" data-ai-hint={eligibilityImage.imageHint} />}
                        </div>
                    </div>
                </Card>

                <h2 className="text-3xl font-bold text-primary mb-6">Purchase Property Tokens</h2>
                <Card className="mb-16 overflow-hidden">
                    <div className="grid md:grid-cols-2">
                        <div className="relative h-80 md:h-auto">
                            {propertyImage && <Image src={propertyImage.imageUrl} alt={propertyImage.description} layout="fill" objectFit="cover" data-ai-hint={propertyImage.imageHint} />}
                        </div>
                        <div className="p-8 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-primary">Aqua Safari Villa Tokens</h3>
                            <p className="mt-2 text-muted-foreground">Each token represents fractional ownership of the property. Invest with smaller amounts and diversify your luxury real estate portfolio.</p>
                            <Separator className="my-6" />
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-muted-foreground">Token Price</span>
                                <span className="font-bold text-primary">${tokenPrice} / token</span>
                            </div>
                            <div className="space-y-2 mb-4">
                                <label htmlFor="quantity" className="text-sm font-medium">Quantity</label>
                                <Input id="quantity" type="number" value={quantity} onChange={handleQuantityChange} min="1" />
                            </div>
                            <div className="flex justify-between items-center font-bold text-lg mb-6">
                                <span>Total Cost</span>
                                <span>${(quantity * tokenPrice).toLocaleString()}</span>
                            </div>
                            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/80" onClick={handleBuy}>Buy Tokens</Button>
                        </div>
                    </div>
                </Card>
                
                <h2 className="text-3xl font-bold text-primary mb-6">Funding Distribution</h2>
                <Card className="p-8 mb-16">
                    <ul className="space-y-4">
                        {fundingDistribution.map(item => (
                             <li key={item.label} className="flex justify-between items-center">
                                <span className="text-muted-foreground">{item.label}</span>
                                <span className="font-bold text-primary">{item.value}</span>
                            </li>
                        ))}
                    </ul>
                </Card>

                <h2 className="text-3xl font-bold text-primary mb-6">Legal & Compliance</h2>
                 <Card className="relative min-h-[250px] flex items-end p-8 overflow-hidden text-white">
                    {legalImage && <Image src={legalImage.imageUrl} alt={legalImage.description} layout="fill" objectFit="cover" className="brightness-50" data-ai-hint={legalImage.imageHint} />}
                    <div className="relative z-10 max-w-lg">
                        <h3 className="text-2xl font-bold">Disclaimer</h3>
                        <p className="mt-2 text-sm">Investing in real estate involves risks, including the potential loss of investment. This is not financial advice. Please review the full terms and conditions before investing.</p>
                        <Button variant="outline" className="mt-6 border-white text-white hover:bg-white/10" onClick={() => toast({ title: 'Viewing Terms & Conditions', description: 'This feature is a prototype.'})}>View Terms & Conditions</Button>
                    </div>
                </Card>

            </main>
            <Footer />
        </div>
    );
};

export default FundingPage;
