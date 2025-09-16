"use client";
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DaoHeader from './dao-header';
import Footer from './footer';
import { Badge } from '../ui/badge';
import DaoTreasuryChart from './dao-treasury-chart';

const proposals = [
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
];

const DaoPage = () => {
    const votingPower = {
        propertyTokens: 15,
        governanceNfts: 2,
        total: 17,
    };

    const treasury = {
        balance: 250000,
        feesCollected: 15000,
        maintenanceReserves: 50000,
        availableFunds: 200000,
    };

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
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-muted-foreground">Property Tokens Held</span>
                                            <span className="font-bold">{votingPower.propertyTokens}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-muted-foreground">Governance NFTs</span>
                                            <span className="font-bold">{votingPower.governanceNfts}</span>
                                        </div>
                                        <hr />
                                        <div className="flex justify-between items-center font-bold text-base">
                                            <span>Total Voting Weight</span>
                                            <span>{votingPower.total}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Treasury Balance</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-3xl font-bold mb-4">${treasury.balance.toLocaleString()}</p>
                                        <div className="space-y-2 text-sm mb-4">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Fees Collected</span>
                                                <span>${treasury.feesCollected.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Maintenance Reserves</span>
                                                <span>${treasury.maintenanceReserves.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between font-bold">
                                                <span>Available Funds</span>
                                                <span>${treasury.availableFunds.toLocaleString()}</span>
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
                         <div className="text-center py-16">
                            <h3 className="text-xl font-semibold">Treasury Details</h3>
                            <p className="text-muted-foreground">Detailed treasury information will be available here.</p>
                        </div>
                    </TabsContent>
                    <TabsContent value="archive">
                        <div className="text-center py-16">
                            <h3 className="text-xl font-semibold">Archived Proposals</h3>
                            <p className="text-muted-foreground">Past proposals and voting results will be displayed here.</p>
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
            <Footer />
        </div>
    );
};

export default DaoPage;
