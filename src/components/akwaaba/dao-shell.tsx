
"use client";
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DaoHeader from './dao-header';
import Footer from './footer';
import { Badge } from '../ui/badge';
import DaoTreasuryChart from './dao-treasury-chart';
import DaoTreasuryPieChart from './dao-treasury-pie-chart';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowDownLeft, ArrowUpRight, CheckCircle, XCircle } from 'lucide-react';
import UsdcTokenIcon from './icons/usdc-token-icon';
import EthTokenIcon from './icons/eth-token-icon';
import ChaletTokenIcon from './icons/chalet-token-icon';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const proposals = [
    {
        id: 'ASIP-003',
        title: 'Acquire New Property: Ada Riverside Escape',
        description: 'Proposal to acquire a new 2-bedroom riverside property in Ada, Ghana for a total cost of $350,000. This property is projected to yield 15-20% annually.',
        status: 'Voting',
        statusVariant: 'default',
        progress: 25,
        progressLabel: '25% For',
        timeRemaining: 'Voting ends in 21 days',
    },
    {
        id: 'ASIP-002',
        title: 'Select New Property Manager',
        description: "Evaluate and select a new property manager for the 'Coastal Retreat' property. This proposal includes profiles of three candidates and their proposed management strategies.",
        status: 'In Progress',
        statusVariant: 'default',
        progress: 40,
        progressLabel: '40% For',
        timeRemaining: 'Voting ends in 14 days',
    },
    {
        id: 'ASIP-001',
        title: 'Approve Budget for Property Enhancement',
        description: "Enhance the guest experience at the 'Serenity Villa' by upgrading the pool area and adding a new outdoor kitchen. This proposal seeks approval for a budget of $50,000.",
        status: 'Quorum Met',
        statusVariant: 'secondary',
        progress: 75,
        progressLabel: '75% For',
        timeRemaining: 'Voting ends in 7 days',
    },
];

const archivedProposals = [
    {
        id: 'ASIP-000',
        title: 'Appoint "Ghana Luxury Stays" as Property Manager for Cape Coast Chalet',
        outcome: 'Passed',
        outcomeVariant: 'green',
        for: '8.2M',
        against: '1.1M',
        date: '2024-06-15',
    },
    {
        id: 'ASIP-00-alpha',
        title: 'Ratify Q2 2024 Operations Budget',
        outcome: 'Passed',
        outcomeVariant: 'green',
        for: '9.8M',
        against: '200K',
        date: '2024-06-01',
    },
    {
        id: 'ASIP-00-beta',
        title: 'Explore acquisition of a non-core asset (commercial space)',
        outcome: 'Failed',
        outcomeVariant: 'red',
        for: '2.5M',
        against: '6.5M',
        date: '2024-05-20',
    },
];

const votingPowerByProperty = [
    {
        name: "Cape Coast Chalet",
        propertyTokens: 150000000,
        governanceNfts: 2,
    },
    {
        name: "Aburi Mountain View",
        propertyTokens: 75000000,
        governanceNfts: 1,
    },
    {
        name: "Ada Riverside Escape",
        propertyTokens: 250000000,
        governanceNfts: 3,
    },
    {
        name: "Serenity Villa",
        propertyTokens: 50000000,
        governanceNfts: 0,
    }
];


const treasury = {
    balance: 3000000,
    assets: [
        { name: 'USDC', value: 1200000, percentage: 40, icon: UsdcTokenIcon },
        { name: 'ETH', value: 900000, percentage: 30, icon: EthTokenIcon },
        { name: '$CHALET', value: 900000, percentage: 30, icon: ChaletTokenIcon },
    ],
    feesCollected: 15000,
    maintenanceReserves: 50000,
    availableFunds: 200000,
};

const transactions = [
    {
        type: 'in',
        description: 'Property Sale Proceeds (Aqua Safari Villa)',
        amount: '+ $50,000.00 USDC',
        date: '2024-07-28',
    },
    {
        type: 'out',
        description: 'Q2 Property Management Fees',
        amount: '- $15,000.00 USDC',
        date: '2024-07-25',
    },
    {
        type: 'in',
        description: 'DAO Staking Rewards Distribution',
        amount: '+ $2,500.00 USDC',
        date: '2024-07-20',
    },
    {
        type: 'out',
        description: 'Gas Fees for On-Chain Payouts',
        amount: '- $1,200.00 USDC',
        date: '2024-07-18',
    },
];


const DaoPage = () => {
    return (
        <div className="bg-background text-foreground min-h-screen">
            <DaoHeader />
            <main className="container mx-auto px-4 md:px-6 py-12 md:py-16">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary">DAO Governance</h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        A transparent and fair decision-making hub for Akwaaba Stays investors. View proposals, cast your vote, and monitor treasury data.
                    </p>
                </div>

                <Tabs defaultValue="active-proposals" className="w-full">
                    <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
                        <TabsTrigger value="active-proposals">Active Proposals</TabsTrigger>
                        <TabsTrigger value="treasury">Treasury</TabsTrigger>
                        <TabsTrigger value="archive">Archive</TabsTrigger>
                    </TabsList>
                    <TabsContent value="active-proposals">
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                                <h2 className="text-2xl font-bold text-primary">Active Proposals</h2>
                                {proposals.map(proposal => (
                                    <Card key={proposal.id}>
                                        <CardHeader>
                                            <div className="flex justify-between items-start">
                                                <CardTitle className="text-xl">{proposal.id}: {proposal.title}</CardTitle>
                                                <Badge variant={proposal.status === 'Quorum Met' ? 'secondary' : 'default'} 
                                                    className={proposal.status === 'Quorum Met' ? 'bg-green-100 text-green-800 border-green-200' : ''}>
                                                    {proposal.status}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-muted-foreground mb-6">{proposal.description}</p>
                                            <div className="space-y-2 mb-6">
                                                <Progress value={proposal.progress} />
                                                <div className="flex justify-between text-sm text-muted-foreground">
                                                    <span>{proposal.progressLabel}</span>
                                                    <span>{proposal.timeRemaining}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <Button className='bg-primary hover:bg-primary/90'>For</Button>
                                                <Button variant="outline">Against</Button>
                                                <Button variant="ghost">Abstain</Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                            <div className="space-y-8">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Wallet Voting Power</CardTitle>
                                        <CardDescription>Your voting weight per property.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Carousel
                                            opts={{
                                                align: "start",
                                            }}
                                            className="w-full max-w-sm"
                                        >
                                            <CarouselContent>
                                                {votingPowerByProperty.map((property, index) => {
                                                    const tokenVotes = property.propertyTokens / 1000000;
                                                    const totalVotes = tokenVotes + property.governanceNfts;
                                                    return(
                                                        <CarouselItem key={index}>
                                                            <div className="p-1">
                                                                <h4 className="font-bold text-primary mb-4">{property.name}</h4>
                                                                <div className="space-y-3">
                                                                     <div className="flex justify-between items-center text-sm">
                                                                        <span className="text-muted-foreground">Property Tokens Held</span>
                                                                        <span className="font-bold">{property.propertyTokens.toLocaleString()}</span>
                                                                    </div>
                                                                    <div className="flex justify-between items-center text-sm">
                                                                        <span className="text-muted-foreground">Governance NFTs</span>
                                                                        <span className="font-bold">{property.governanceNfts.toLocaleString()}</span>
                                                                    </div>
                                                                    <hr />
                                                                    <div className="flex justify-between items-center font-bold text-base">
                                                                        <span>Total Voting Weight</span>
                                                                        <span>{totalVotes.toLocaleString()}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </CarouselItem>
                                                    )
                                                })}
                                            </CarouselContent>
                                            <CarouselPrevious className="absolute -left-12 top-1/2 -translate-y-1/2 h-10 w-10 bg-primary text-primary-foreground hover:bg-primary/90" />
                                            <CarouselNext className="absolute -right-12 top-1/2 -translate-y-1/2 h-10 w-10 bg-primary text-primary-foreground hover:bg-primary/90" />
                                        </Carousel>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Treasury Balance</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-3xl font-bold mb-4">${treasury.availableFunds.toLocaleString()}</p>
                                        <div className="space-y-2 text-sm mb-4">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Total Value</span>
                                                <span>${treasury.balance.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Fees Collected</span>
                                                <span>${treasury.feesCollected.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Maintenance Reserves</span>
                                                <span>${treasury.maintenanceReserves.toLocaleString()}</span>
                                            </div>
                                        </div>
                                        <div className="h-24">
                                           <DaoTreasuryChart />
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="treasury">
                         <div className="grid lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Recent Transactions</CardTitle>
                                        <CardDescription>A log of the most recent treasury activities.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Description</TableHead>
                                                    <TableHead className="text-right">Amount</TableHead>
                                                    <TableHead>Date</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {transactions.map((tx, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell>
                                                            <div className="flex items-center gap-3">
                                                                <div className={`rounded-full p-1.5 ${tx.type === 'in' ? 'bg-green-100' : 'bg-red-100'}`}>
                                                                    {tx.type === 'in' ? <ArrowDownLeft className="h-4 w-4 text-green-600" /> : <ArrowUpRight className="h-4 w-4 text-red-600" />}
                                                                </div>
                                                                <span className="font-medium">{tx.description}</span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className={`text-right font-mono ${tx.type === 'in' ? 'text-green-600' : 'text-red-600'}`}>{tx.amount}</TableCell>
                                                        <TableCell className="text-muted-foreground">{tx.date}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>
                            </div>
                             <div className="space-y-8">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Treasury Holdings</CardTitle>
                                        <CardDescription>Total Value: ${treasury.balance.toLocaleString()}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="h-48 mb-6">
                                            <DaoTreasuryPieChart data={treasury.assets} />
                                        </div>
                                        <div className="space-y-4">
                                            {treasury.assets.map(asset => {
                                                const Icon = asset.icon;
                                                return (
                                                    <div key={asset.name} className="flex items-center">
                                                        <Icon className="h-6 w-6 mr-3" />
                                                        <div className="flex-1">
                                                            <div className="font-bold">{asset.name}</div>
                                                            <div className="text-sm text-muted-foreground">${asset.value.toLocaleString()}</div>
                                                        </div>
                                                        <div className="font-bold">{asset.percentage}%</div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                         </div>
                    </TabsContent>
                    <TabsContent value="archive">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-2xl font-bold text-primary mb-8">Archived Proposals</h2>
                            <div className="space-y-6">
                                {archivedProposals.map(proposal => (
                                    <Card key={proposal.id}>
                                        <CardContent className="p-6">
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                                                <div className="md:col-span-2">
                                                    <p className="font-bold text-lg">{proposal.id}: {proposal.title}</p>
                                                    <p className="text-sm text-muted-foreground">Closed on {proposal.date}</p>
                                                </div>
                                                <div>
                                                    <Badge variant={proposal.outcomeVariant === 'green' ? 'secondary' : 'destructive'}
                                                        className={proposal.outcomeVariant === 'green' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                                        {proposal.outcome}
                                                    </Badge>
                                                </div>
                                                <div className="text-sm">
                                                    <p className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> For: {proposal.for}</p>
                                                    <p className="flex items-center gap-2"><XCircle className="h-4 w-4 text-red-600" /> Against: {proposal.against}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
            <Footer />
        </div>
    );
};

export default DaoPage;
