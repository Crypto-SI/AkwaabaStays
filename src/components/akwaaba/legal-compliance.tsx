import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield } from 'lucide-react';

const LegalCompliance = () => {
  return (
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
                <Button variant="outline" disabled>Term Sheet</Button>
                <Button variant="outline" disabled>Risk Factors</Button>
                <Button variant="outline" disabled>FAQs</Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
};

export default LegalCompliance;
