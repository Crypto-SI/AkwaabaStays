
"use client";

import React, { useContext } from 'react';
import Image from 'next/image';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, Calendar } from 'lucide-react';
import { WalletContext } from './wallet-provider';
import DashboardHeader from './dashboard-header';
import ChaletTokenIcon from './icons/chalet-token-icon';
import UsdcTokenIcon from './icons/usdc-token-icon';
import EthTokenIcon from './icons/eth-token-icon';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const monthlyEarningsData = [
  { month: 'Jan', earnings: 1800 },
  { month: 'Feb', earnings: 1500 },
  { month: 'Mar', earnings: 2200 },
  { month: 'Apr', earnings: 1900 },
  { month: 'May', earnings: 2800 },
  { month: 'Jun', earnings: 3200 },
  { month: 'Jul', earnings: 3500 },
  { month: 'Aug', earnings: 3100 },
  { month: 'Sep', earnings: 2600 },
  { month: 'Oct', earnings: 2300 },
  { month: 'Nov', earnings: 2700 },
  { month: 'Dec', earnings: 3800 },
];

const teamMember1 = PlaceHolderImages.find(p => p.id === 'team-member-1');

const DashboardShell = () => {
    const { chaletBalance, usdcBalance } = useContext(WalletContext);
    const ethBalance = 1.25;

    return (
        <div className="bg-background text-foreground min-h-screen">
            <DashboardHeader />

            <main className="container mx-auto px-4 md:px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Monthly Earnings */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Monthly Earnings</CardTitle>
                                <CardDescription>Your total earnings from all properties this year.</CardDescription>
                            </CardHeader>
                            <CardContent className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={monthlyEarningsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                        <defs>
                                            <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
                                        <Tooltip 
                                            contentStyle={{
                                                backgroundColor: 'hsl(var(--card))',
                                                border: '1px solid hsl(var(--border))',
                                                borderRadius: 'var(--radius)',
                                            }}
                                            labelStyle={{ color: 'hsl(var(--foreground))' }}
                                        />
                                        <Area type="monotone" dataKey="earnings" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorEarnings)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        {/* Staking & Governance */}
                        <Tabs defaultValue="staking">
                            <TabsList>
                                <TabsTrigger value="staking">Staking</TabsTrigger>
                                <TabsTrigger value="governance">Governance</TabsTrigger>
                            </TabsList>
                            <TabsContent value="staking">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Stake your $CHALET</CardTitle>
                                        <CardDescription>Lock your tokens to increase your governance power and earn rewards.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="p-4 bg-muted rounded-md flex items-center justify-between">
                                            <div>
                                                <div className="text-sm text-muted-foreground">Staked Balance</div>
                                                <div className="text-2xl font-bold">150,000 $CHALET</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm text-muted-foreground">APR</div>
                                                <div className="text-2xl font-bold text-green-500">8.5%</div>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <Button className="flex-1">Stake</Button>
                                            <Button variant="outline" className="flex-1">Unstake</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                             <TabsContent value="governance">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Governance</CardTitle>
                                        <CardDescription>Participate in proposals and shape the future of Akwaaba Stays.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="border rounded-lg p-4 flex justify-between items-center">
                                            <div>
                                                <p className="font-semibold">Proposal #003: Appoint New Property Manager</p>
                                                <p className="text-sm text-muted-foreground">Voting ends in 3 days</p>
                                            </div>
                                            <Button variant="outline">Vote</Button>
                                        </div>
                                         <div className="border rounded-lg p-4 flex justify-between items-center opacity-60">
                                            <div>
                                                <p className="font-semibold">Proposal #002: Q3 Budget Allocation</p>
                                                <p className="text-sm text-muted-foreground">Closed</p>
                                            </div>
                                            <Button variant="ghost" disabled>View</Button>
                                        </div>
                                        <Button className="w-full">Mint Governance NFT (Eligible)</Button>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                        {/* My Wallet */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle>My Wallet</CardTitle>
                                {teamMember1 && <Avatar>
                                    <AvatarImage src={teamMember1.imageUrl} alt="User Avatar" />
                                    <AvatarFallback>U</AvatarFallback>
                                </Avatar>}
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-md">
                                    <ChaletTokenIcon className="h-8 w-8" />
                                    <div className="flex-1">
                                        <p className="font-bold">$CHALET</p>
                                        <p className="text-xs text-muted-foreground">Governance Token</p>
                                    </div>
                                    <p className="font-bold text-right">{chaletBalance.toLocaleString()}</p>
                                </div>
                                <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-md">
                                    <UsdcTokenIcon className="h-8 w-8" />
                                    <div className="flex-1">
                                        <p className="font-bold">USDC</p>
                                        <p className="text-xs text-muted-foreground">Stablecoin</p>
                                    </div>
                                    <p className="font-bold text-right">${usdcBalance.toLocaleString()}</p>
                                </div>
                                 <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-md">
                                    <EthTokenIcon className="h-8 w-8" />
                                    <div className="flex-1">
                                        <p className="font-bold">ETH</p>
                                        <p className="text-xs text-muted-foreground">Gas</p>
                                    </div>
                                    <p className="font-bold text-right">{ethBalance.toLocaleString()}</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Burn Tracker */}
                        <Card>
                            <CardHeader>
                                <CardTitle>$CHALET Burn Tracker</CardTitle>
                                <CardDescription>Total tokens burned from the ecosystem from fees.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-destructive">1,234,567</div>
                                <p className="text-sm text-muted-foreground">tokens burned this year</p>
                                <Progress value={25} className="mt-4" />
                            </CardContent>
                        </Card>

                         {/* Notifications */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Bell className="h-5 w-5" />
                                    Recent Activity
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                               <div className="flex items-start gap-3">
                                    <Calendar className="h-4 w-4 mt-1 text-muted-foreground" />
                                    <p className="text-sm">Monthly earnings of <span className="font-bold">$2,800</span> distributed for May.</p>
                               </div>
                               <div className="flex items-start gap-3">
                                    <Calendar className="h-4 w-4 mt-1 text-muted-foreground" />
                                    <p className="text-sm">Governance vote on <span className="font-bold">Proposal #002</span> has passed.</p>
                               </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardShell;

    