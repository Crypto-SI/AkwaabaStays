import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const prototypeSections = [
  {
    title: '1. Landing / Homepage',
    features: [
      'Hero: Logo, headline (“Own Paradise. Earn Income. Govern On-Chain”), CTAs (Join Waitlist, Download Litepaper).',
      'Value props: Fractional ownership, monthly income, governance perks.',
      'Token overview: 3-token system cards.',
      'Properties preview: first chalets (Cape Coast, Aburi).',
      'Footer: Socials, contact, legal links.',
    ],
  },
  {
    title: '2. Property Funding Page',
    description: 'e.g., $CAPECOAST',
    href: '/funding',
    features: [
      'Hero: Chalet photo/render + token badge.',
      'Stats: soft cap, hard cap, progress bar, time left.',
      'Wallet connect + eligibility badge (hold $CHALET?).',
      'Buy box: Amount input (USDC), confirm button.',
      'Distribution info: expected USDC yield, perks.',
      'Legal/compliance banner (KYC note).',
    ],
  },
  {
    title: '3. Dashboard (Investor View)',
    features: [
      'Wallet balances: $CHALET, Property Tokens, NFTs.',
      'Revenue tab: Monthly USDC payouts received.',
      'Burn tracker: $CHALET burned YTD.',
      'Staking tab: Stake/unstake $CHALET, lock timer, eligibility badge.',
      'Governance tab: Active proposals + “Mint Governance NFT” button if eligible.',
    ],
  },
  {
    title: '4. DAO Governance Screen',
    features: [
      'Proposal list (manager bids, budgets, upgrades).',
      'Each proposal card: title, details, voting buttons.',
      'Wallet voting power displayed.',
      'Treasury balance overview (fees collected, reserves).',
      'Past decisions archive.',
    ],
  },
   {
    title: '5. AI Sandbox',
    features: [
      'A dedicated space to experiment with generative AI features.',
      'Test out different AI models and prompts.',
      'Integrate AI-powered functionality into your application.',
      'Prototype new and innovative user experiences.',
    ],
  },
];

const PrototypePage = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary md:text-5xl">
            Application Prototype
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            This page outlines the core components of the Akwaaba Stays platform, from the initial user journey to investor governance.
          </p>
        </div>
        <div className="grid gap-8">
          {prototypeSections.map((section, index) => {
            const card = (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                    <CardTitle className="text-2xl text-primary">{section.title}</CardTitle>
                    {section.description && (
                    <CardDescription>{section.description}</CardDescription>
                    )}
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                    {section.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
                </Card>
            );

            if (section.href) {
                return <Link href={section.href} key={`link-${index}`}>{card}</Link>
            }

            return card;
          })}
        </div>
      </div>
    </section>
  );
};

export default PrototypePage;
