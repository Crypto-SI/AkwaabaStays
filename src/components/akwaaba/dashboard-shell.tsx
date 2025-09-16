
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
  { month: 'Jun', earnings