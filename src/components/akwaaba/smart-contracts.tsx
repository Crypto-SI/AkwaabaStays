
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Gem, ShieldCheck, Vote, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SmartContractsProps {
  onPlayAudio: () => void;
}

const contracts = [
  {
    icon: DollarSign,
    title: "Earnings Contract",
    description: "Receives all rental revenue from property operations and automates monthly USDC payouts to token holders after allocating to a maintenance reserve.",
    details: [
        "Allocates 10-15% to maintenance reserve.",
        "Distributes remainder monthly in USDC.",
        "On-chain dashboard for full transparency."
    ]
  },
  {
    icon: Gem,
    title: "NFT Minting Contract",
    description: "Enables eligible Property Token holders to convert their stake into a Governance NFT, unlocking voting rights and exclusive perks.",
    details: [
        "Requires holding ≥100M of a property's tokens.",
        "Tokens are burned or escrowed to mint the NFT.",
        "Unlocks voting rights and stay-related perks."
    ]
  },
  {
    icon: ShieldCheck,
    title: "Staking Contract ($CHALET)",
    description: "Governs access to new property funding rounds by requiring users to stake $CHALET, creating supply pressure and rewarding long-term holders.",
    details: [
        "Stake $CHALET for a lockup period to qualify for new raises.",
        "Unstaking includes a cooling-off period to reduce speculation.",
        "Creates real utility and demand for the $CHALET token."
    ]
  },
  {
    icon: Vote,
    title: "DAO Contract",
    description: "Facilitates decentralized decision-making for property management and ecosystem evolution, hosted on a platform like Agora or Snapshot.",
    details: [
        "Property managers submit proposals via a bidding system.",
        "Token and NFT holders vote on key decisions.",
        "Provides oversight for the DAO treasury."
    ]
  }
];

const SmartContracts: React.FC<SmartContractsProps> = ({ onPlayAudio }) => {
  return (
    <section className="py-16 md:py-24 bg-white/50 animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Audited Smart Contracts
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            To ensure transparency, security, and automation, Akwaaba Stays will deploy a suite of audited smart contracts across the ecosystem.
          </p>
           <Button variant="link" onClick={onPlayAudio} className="mt-4 text-accent">
            <PlayCircle className="mr-2 h-5 w-5" />
            Listen to the Smart Contract Strategy
          </Button>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {contracts.map((contract, index) => (
            <Card key={index} className="bg-card shadow-lg flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <contract.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div>
                    <CardTitle className="text-xl">{contract.title}</CardTitle>
                    <CardDescription className="mt-1">{contract.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-muted-foreground">
                    {contract.details.map((detail, i) => (
                        <li key={i} className="flex items-start">
                            <span className="mr-3 mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/50" />
                            <span>{detail}</span>
                        </li>
                    ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartContracts;
