"use client";

import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield } from 'lucide-react';
import React, { useState } from 'react';
import InfoModal from './info-modal';

const LegalCompliance = () => {
    const [modalContent, setModalContent] = useState<{ title: string, children: React.ReactNode } | null>(null);

    const legalContent = (
        <div className="space-y-4">
            <div>
                <h3 className="font-bold text-lg text-primary">Structure</h3>
                <p>Each property is owned through a dedicated Ghanaian Special Purpose Vehicle (SPV), incorporated as a company limited by shares under Ghanaian law.</p>
                <p>This structure ensures clear ownership rights, separation from other assets, and bankruptcy remoteness.</p>
            </div>
            <div>
                <h3 className="font-bold text-lg text-primary">Regulatory Compliance</h3>
                <p>For public fundraising rounds, we will comply with Securities and Exchange Commission (SEC) Ghana regulations, including approval of offering documents where applicable.</p>
                <p>All tokenized offerings will be structured to align with both Ghanaian corporate law and international best practices.</p>
            </div>
            <div>
                <h3 className="font-bold text-lg text-primary">Investor Verification</h3>
                <p>All participants must complete KYC (Know Your Customer) and AML (Anti-Money Laundering) checks.</p>
                <p>Access to funding rounds will be restricted to eligible jurisdictions based on applicable laws.</p>
            </div>
            <div>
                <h3 className="font-bold text-lg text-primary">Disclaimer</h3>
                <p className="text-sm">This content is for informational purposes only. Nothing here constitutes investment advice, an offer, or solicitation. Investments in real estate and digital assets involve risk, and investors should consult their advisors before making commitments.</p>
            </div>
        </div>
    );

    const termSheetContent = (
        <div className="space-y-4">
            <p><strong>Issuer:</strong> [Property SPV Name] Ltd., incorporated in Ghana.</p>
            <p><strong>Token Name:</strong> [Property Token] (e.g., $CAPECOAST).</p>
            <p><strong>Token Type:</strong> ERC-20, fractional ownership rights in SPV.</p>
            <p><strong>Governance Token:</strong> ERC-721 NFT, mintable at 100M+ Property Tokens.</p>
            <p><strong>Utility Token:</strong> $CHALET – required to access funding rounds and captures ecosystem value.</p>
            
            <div>
                <h3 className="font-bold text-lg text-primary">Use of Proceeds:</h3>
                <ul className="list-disc list-inside">
                    <li>Property acquisition/construction.</li>
                    <li>Renovation and furnishing.</li>
                    <li>Operational reserves (maintenance, staffing, marketing).</li>
                </ul>
            </div>
            <div>
                <h3 className="font-bold text-lg text-primary">Revenue Model:</h3>
                <ul className="list-disc list-inside">
                    <li>Rental income distributed monthly in USDC to Property Token holders.</li>
                    <li>Manager fees paid in $CHALET → A percentage is used in a buy-and-burn mechanism.</li>
                </ul>
            </div>
             <div>
                <h3 className="font-bold text-lg text-primary">Investor Rights:</h3>
                <ul className="list-disc list-inside">
                    <li>Economic rights: pro-rata share of rental income.</li>
                    <li>Governance rights (via NFT): vote on property management decisions.</li>
                    <li>Transferability: tokens tradable on supported secondary markets (subject to KYC/AML).</li>
                </ul>
            </div>
            <div>
                <h3 className="font-bold text-lg text-primary">Compliance:</h3>
                 <ul className="list-disc list-inside">
                    <li>Investors must undergo KYC/AML.</li>
                    <li>SPV filings with Ghana SEC where applicable.</li>
                </ul>
            </div>
        </div>
    );

    const riskFactorsContent = (
        <div className="space-y-4">
            <p>Investors should carefully consider the following risks:</p>
            <div>
                <h3 className="font-semibold text-primary">Regulatory Risk</h3>
                <p>Tokenized real estate is a developing area. Future changes in law may affect operations, liquidity, or investor rights.</p>
            </div>
             <div>
                <h3 className="font-semibold text-primary">Market Risk</h3>
                <p>Rental income depends on tourism demand and seasonal variations. Downturns could reduce yields.</p>
            </div>
            <div>
                <h3 className="font-semibold text-primary">Liquidity Risk</h3>
                <p>Secondary markets may not always be available or liquid. Investors may face delays in selling tokens.</p>
            </div>
            <div>
                <h3 className="font-semibold text-primary">Operational Risk</h3>
                <p>Poor property management, maintenance failures, or unforeseen expenses could reduce income or require additional capital.</p>
            </div>
            <div>
                <h3 className="font-semibold text-primary">Technology Risk</h3>
                <p>Smart contracts or blockchain infrastructure may contain vulnerabilities, leading to loss or delays.</p>
            </div>
            <div>
                <h3 className="font-semibold text-primary">Currency Risk</h3>
                <p>Income is generated in Ghanaian Cedi but distributed in USDC; FX volatility may impact returns.</p>
            </div>
             <div>
                <h3 className="font-semibold text-primary">Legal/Ownership Risk</h3>
                <p>While SPV structures provide clarity, disputes or legal challenges could arise.</p>
            </div>
            <p className="text-sm"><strong>Note:</strong> This list is non-exhaustive. Investors must conduct their own due diligence.</p>
        </div>
    );

  return (
    <>
    <section className="py-16 md:py-24 bg-background animate-fade-in-up">
      <div className="container mx-auto px-4 md:px-6">
        <Alert className="bg-card shadow-sm border-primary/20">
          <Shield className="h-5 w-5 text-primary" />
          <AlertTitle className="text-xl md:text-2xl font-headline text-primary">Legal & Compliance</AlertTitle>
          <AlertDescription className="mt-4 text-base text-muted-foreground space-y-4">
            <p>
              Each property is held within a dedicated Ghanaian Special Purpose Vehicle (SPV), structured as a company limited by shares. This ensures clear, bankruptcy-remote ownership. For any public investment offerings, we will adhere to relevant securities regulations and provide necessary documentation.
            </p>
            <p>
              All investors are required to undergo KYC/AML verification. This content is for informational purposes only and does not constitute investment advice.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
                <Button variant="outline" onClick={() => setModalContent({title: "Term Sheet", children: termSheetContent})}>Term Sheet</Button>
                <Button variant="outline" onClick={() => setModalContent({title: "Risk Factors", children: riskFactorsContent})}>Risk Factors</Button>
                <Button variant="outline" onClick={() => setModalContent({title: "Legal Deep Dive", children: legalContent})}>Legal Deep Dive</Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    </section>
    {modalContent && (
        <InfoModal
            open={!!modalContent}
            onOpenChange={() => setModalContent(null)}
            title={modalContent.title}
        >
            {modalContent.children}
        </InfoModal>
    )}
    </>
  );
};

export default LegalCompliance;
