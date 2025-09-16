
"use client";

import React, { useState } from 'react';
import Header from './header';
import Hero from './hero';
import ProblemOpportunity from './problem-opportunity';
import HowItWorks from './how-it-works';
import FundingPhase from './funding-phase';
import TokensUtility from './tokens-utility';
import SmartContracts from './smart-contracts';
import LegalCompliance from './legal-compliance';
import Properties from './properties';
import ImpactOps from './impact-ops';
import Roadmap from './roadmap';
import Team from './team';
import SocialProof from './social-proof';
import Faq from './faq';
import FinalCta from './final-cta';
import Footer from './footer';
import ComplianceBanner from './compliance-banner';
import LitepaperModal from './litepaper-modal';
import WaitlistSuccessModal from './waitlist-success-modal';
import AudioPlayerModal from './audio-player-modal';

export default function HomePage() {
  const [litepaperModalOpen, setLitepaperModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [audioModalOpen, setAudioModalOpen] = useState(false);

  const handleWaitlistSubmit = () => {
    setSuccessModalOpen(true);
  };
  
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header 
        onJoinWaitlist={scrollToWaitlist}
        onDownloadLitepaper={() => setLitepaperModalOpen(true)} 
      />
      <main className="flex-1">
        <Hero 
          onJoinWaitlist={scrollToWaitlist}
          onDownloadLitepaper={() => setLitepaperModalOpen(true)} 
        />
        <ProblemOpportunity />
        <HowItWorks />
        <FundingPhase />
        <TokensUtility onPlayAudio={() => setAudioModalOpen(true)} />
        <SmartContracts />
        <Properties />
        <ImpactOps />
        <Roadmap />
        <LegalCompliance />
        <Team />
        <SocialProof />
        <Faq />
        <FinalCta onFormSubmit={handleWaitlistSubmit} />
      </main>
      <Footer />
      <ComplianceBanner />
      <LitepaperModal open={litepaperModalOpen} onOpenChange={setLitepaperModalOpen} />
      <WaitlistSuccessModal open={successModalOpen} onOpenChange={setSuccessModalOpen} />
      <AudioPlayerModal open={audioModalOpen} onOpenChange={setAudioModalOpen} />
    </div>
  );
}
