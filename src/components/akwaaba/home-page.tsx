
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

interface ModalInfo {
  title: string;
  audioSrc: string;
  imageSrc: string;
}

export default function HomePage() {
  const [litepaperModalOpen, setLitepaperModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [audioModalOpen, setAudioModalOpen] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<ModalInfo | null>(null);

  const handleWaitlistSubmit = () => {
    setSuccessModalOpen(true);
  };
  
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  }

  const playAudio = (info: ModalInfo) => {
    setCurrentAudio(info);
    setAudioModalOpen(true);
  };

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
        <TokensUtility 
          onPlayAudio={() => playAudio({
            title: "Tokenomics Explained",
            audioSrc: "/Akwaaba_Stays__Unlocking_Luxury_Real_Estate_with_a_Three-Token_.mp4",
            imageSrc: "/akwaabaaudio.png"
          })} 
        />
        <SmartContracts 
          onPlayAudio={() => playAudio({
            title: "Smart Contracts Explained",
            audioSrc: "/Akwaaba_Stays__Fractional_Ownership,_Smart_Contracts,_and_Ghana.mp4",
            imageSrc: "/akwaabaaudio2.png"
          })}
        />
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
      {currentAudio && (
        <AudioPlayerModal 
          open={audioModalOpen} 
          onOpenChange={setAudioModalOpen}
          title={currentAudio.title}
          audioSrc={currentAudio.audioSrc}
          imageSrc={currentAudio.imageSrc}
        />
      )}
    </div>
  );
}
