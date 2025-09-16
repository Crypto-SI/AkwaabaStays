import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What do I legally own?',
    answer: 'You own fractional shares in the Special Purpose Vehicle (SPV), a registered company in Ghana that legally owns the property. This is represented by the $CHALET tokens.',
  },
  {
    question: 'How do payouts work?',
    answer: 'Net rental income (after operational costs, taxes, and fees) is calculated monthly. Your share is distributed in USDC stablecoin to the wallet holding your tokens.',
  },
  {
    question: 'Can I stay at a property without owning tokens?',
    answer: 'Yes, properties are available for public booking through standard platforms. However, token and NFT holders receive significant discounts and priority access.',
  },
  {
    question: 'What are the options for resale and liquidity?',
    answer: 'The $CHALET tokens are ERC-20 compliant and can be traded on supported decentralized exchanges (DEXs) or peer-to-peer, providing a path to liquidity not found in traditional real estate.',
  },
  {
    question: 'What is the jurisdiction and what are the KYC requirements?',
    answer: 'The legal entities are based in Ghana. All investors must pass standard Know Your Customer (KYC) and Anti-Money Laundering (AML) checks to comply with regulations.',
  },
  {
    question: 'What are the primary risks?',
    answer: 'Real estate and crypto investments both carry risks, including market fluctuations, rental vacancy, regulatory changes, and smart contract vulnerabilities. Returns are not guaranteed. Please read our full risk disclosure.',
  },
];

const Faq = () => {
  return (
    <section className="py-16 md:py-24 bg-background animate-fade-in-up">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="mt-12 w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Faq;
