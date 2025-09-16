import { Alert, AlertDescription } from "@/components/ui/alert";
import { TriangleAlert } from "lucide-react";

const ComplianceBanner = () => {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-2">
            <Alert className="container mx-auto bg-foreground/90 text-background border-accent/50 backdrop-blur-sm max-w-4xl shadow-lg">
                <TriangleAlert className="h-4 w-4 text-accent" />
                <AlertDescription className="text-xs">
                    Content is for educational purposes only. Token availability may be restricted by jurisdiction. Real estate and crypto carry risk. Returns not guaranteed.
                </AlertDescription>
            </Alert>
        </div>
    );
};

export default ComplianceBanner;
