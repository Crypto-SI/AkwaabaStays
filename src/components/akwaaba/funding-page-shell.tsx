
"use client";

import React, { useState, useMemo, useCallback, useContext } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import FundingHeader from './funding-header';
import Footer from './footer';
import { Label } from '../ui/label';
import { WalletContext } from '@/components/akwaaba/wallet-provider';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';

const stats = [
    { label: "Total Value Locked", value: "$12.5M" },
    { label: "Properties Funded", value: "15" },
    { label: "Active Investors", value: "5,000+" }
];

const tokenPrice = 0.00035;
const fundingGoal = 350000;
const totalTokens = 1000000000;
const requiredChaletBalance = 100;
const fundingProgress = 14;
const fundedAmount = (fundingGoal * fundingProgress) / 100;


const fundingDistribution = [
    { label: "Token Distribution", value: `${totalTokens.toLocaleString()} Tokens` },
    { label: "Funding Goal", value: `$${fundingGoal.toLocaleString()}` },
    { label: "Funding Period", value: "30 Days" },
];

const FundingPage = () => {
    const { toast } = useToast();
    const [quantity, setQuantity] = useState<number | string>("");
    const [usdAmount, setUsdAmount] = useState<number | string>("");
    const { chaletBalance, usdcBalance, setConnectWalletOpen } = useContext(WalletContext);


    const isEligible = chaletBalance >= requiredChaletBalance;

    const eligibilityImage = PlaceHolderImages.find(p => p.id === 'funding-eligibility-coin');
    const propertyImage = PlaceHolderImages.find(p => p.id === 'funding-property');
    const legalImage = PlaceHolderImages.find(p => p.id === 'funding-legal');

    const handleQuantityChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const numericValue = parseFloat(value.replace(/,/g, ''));
    
        if (value === "") {
            setQuantity("");
            setUsdAmount("");
        } else if (!isNaN(numericValue) && numericValue >= 0) {
            setQuantity(numericValue.toLocaleString());
            setUsdAmount(parseFloat((numericValue * tokenPrice).toPrecision(10)));
        } else if (value === "" || value.endsWith(',')) {
            setQuantity(value);
        }
    }, []);
    
    const handleUsdAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === "") {
            setQuantity("");
            setUsdAmount("");
        } else {
            const numValue = parseFloat(value);
            if (!isNaN(numValue) && numValue >= 0) {
                setUsdAmount(value);
                const tokenQuantity = parseFloat((numValue / tokenPrice).toPrecision(10));
                setQuantity(tokenQuantity.toLocaleString());
            }
        }
    }, []);

    const totalCost = useMemo(() => {
        const numAmount = Number(usdAmount);
        if (!isNaN(numAmount) && numAmount > 0) {
            return numAmount;
        }
        return 0;
    }, [usdAmount]);
    
    const handleBuy = () => {
        const numQuantity = Number(String(quantity).replace(/,/g, ''));
        
        if (!isEligible) {
            toast({
                title: 'Eligibility Check Failed',
                description: `You need at least ${requiredChaletBalance} $CHALET tokens to invest.`,
                variant: 'destructive'
            });
            return;
        }

        if (numQuantity > chaletBalance) {
            toast({
                title: 'Insufficient $CHALET Balance',
                description: `To purchase ${numQuantity.toLocaleString()} property tokens, you must hold an equal amount of $CHALET tokens. Your balance is ${chaletBalance.toLocaleString()}.`,
                variant: 'destructive'
            });
            return;
        }

        if (totalCost > usdcBalance) {
            toast({
                title: 'Insufficient USDC Balance',
                description: `Your wallet has $${usdcBalance.toLocaleString()} USDC, but the cost is $${totalCost.toLocaleString()}.`,
                variant: 'destructive'
            });
            return;
        }
        toast({
            title: 'Purchase processing...',
            description: `You are about to purchase ${numQuantity.toLocaleString()} tokens for $${totalCost.toLocaleString()}. This feature is a prototype.`,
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
                            <p className="mt-2 text-muted-foreground">You need to hold a minimum of ${requiredChaletBalance.toLocaleString()} $CHALET tokens to participate in this funding round. Connect your wallet to check your balance.</p>
                            <div className={cn(
                                "mt-4 flex items-center gap-3 rounded-md p-3 text-sm font-medium",
                                isEligible ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            )}>
                                {isEligible ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                                <span>
                                    Your Balance: ${chaletBalance.toLocaleString()} $CHALET. {isEligible ? "You are eligible." : "You are not eligible."}
                                </span>
                            </div>
                            <Button variant="outline" className="mt-4" onClick={() => setConnectWalletOpen(true)}>
                                Manage Wallet Balance
                            </Button>
                        </div>
                        <div className="relative h-64 md:h-full">
                           {eligibilityImage && <Image src={eligibilityImage.imageUrl} alt={eligibilityImage.description} fill objectFit="cover" data-ai-hint={eligibilityImage.imageHint} />}
                        </div>
                    </div>
                </Card>

                <h2 className="text-3xl font-bold text-primary mb-6">Purchase Property Tokens</h2>
                <Card className="mb-16 overflow-hidden">
                    <div className="grid md:grid-cols-2">
                        <div className="relative h-80 md:h-auto">
                            {propertyImage && <Image src={propertyImage.imageUrl} alt={propertyImage.description} fill objectFit="cover" data-ai-hint={propertyImage.imageHint} />}
                        </div>
                        <div className="p-8 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-primary">Aqua Safari Villa Tokens</h3>
                            <p className="mt-2 text-muted-foreground">Each token represents fractional ownership of the property. Invest with smaller amounts and diversify your luxury real estate portfolio.</p>
                            <Separator className="my-6" />
                             <div className="space-y-3 mb-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Property Price</span>
                                    <span className="font-bold text-primary">${fundingGoal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Token Price</span>
                                    <span className="font-bold text-primary">${tokenPrice} / token</span>
                                </div>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div className="space-y-2">
                                    <Label htmlFor="quantity">Token Quantity</Label>
                                    <Input id="quantity" type="text" value={quantity} onChange={handleQuantityChange} min="1" placeholder="e.g. 100,000" />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="usd_amount">USD Amount</Label>
                                    <Input id="usd_amount" type="number" value={usdAmount} onChange={handleUsdAmountChange} step="10" placeholder="e.g. 35" />
                                </div>
                            </div>
                            <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                                <span>Your USDC Balance</span>
                                <span>${usdcBalance.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center font-bold text-lg mb-6">
                                <span>Total Cost</span>
                                <span>${totalCost.toLocaleString()}</span>
                            </div>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <div className='w-full'>
                                            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/80" onClick={handleBuy} disabled={!isEligible}>
                                                {!isEligible ? 'Ineligible to Buy' : 'Buy Tokens'}
                                            </Button>
                                        </div>
                                    </TooltipTrigger>
                                    {!isEligible && (
                                    <TooltipContent>
                                        <p>You need at least {requiredChaletBalance} $CHALET to invest.</p>
                                    </TooltipContent>
                                    )}
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    </div>
                </Card>
                
                <h2 className="text-3xl font-bold text-primary mb-6">Funding Progress</h2>
                <Card className="p-8 mb-16">
                    <div className="space-y-4">
                        <Progress value={fundingProgress} className="w-full" />
                        <div className="flex justify-between items-center font-medium">
                            <span className="text-primary">{fundingProgress}% Funded</span>
                            <span className="text-primary">16 Days Left</span>
                            <span className="text-muted-foreground">${fundedAmount.toLocaleString()} / ${fundingGoal.toLocaleString()}</span>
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
                    {legalImage && <Image src={legalImage.imageUrl} alt={legalImage.description} fill objectFit="cover" className="brightness-50" data-ai-hint={legalImage.imageHint} />}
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

    
