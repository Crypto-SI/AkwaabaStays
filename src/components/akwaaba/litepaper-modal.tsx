"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface LitepaperModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LitepaperModal: React.FC<LitepaperModalProps> = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">Download Our Litepaper</DialogTitle>
          <DialogDescription>
            Get an in-depth look at our project, tokenomics, and legal structure.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 text-center">
            <p className="text-sm text-muted-foreground mb-4">Click the button below to download the PDF.</p>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="/akwaaba-stays-litepaper.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                </a>
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LitepaperModal;
