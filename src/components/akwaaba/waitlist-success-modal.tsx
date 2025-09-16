"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Download } from "lucide-react";

interface WaitlistSuccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WaitlistSuccessModal: React.FC<WaitlistSuccessModalProps> = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="items-center text-center">
            <CheckCircle className="h-16 w-16 text-primary mb-4" />
          <DialogTitle className="text-2xl font-headline">You're on the list!</DialogTitle>
          <DialogDescription>
            Thank you for joining the Akwaaba Stays waitlist. We'll be in touch with exclusive updates.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 text-center">
            <p className="text-sm text-muted-foreground mb-4">In the meantime, feel free to download our litepaper.</p>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="/akwaaba-stays-litepaper.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Litepaper
                </a>
            </Button>
        </div>
        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)} className="w-full">
                Close
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WaitlistSuccessModal;
