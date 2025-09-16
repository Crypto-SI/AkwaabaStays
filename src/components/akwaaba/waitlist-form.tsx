"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  country: z.string().min(1, { message: "Please select your country." }),
  investmentRange: z.string().min(1, { message: "Please select an investment range." }),
  sendLitepaper: z.boolean().default(true),
});

interface WaitlistFormProps {
  onFormSubmit: () => void;
}

const investmentRanges = [
  "Under $1,000",
  "$1,000 - $5,000",
  "$5,000 - $25,000",
  "$25,000 - $100,000",
  "$100,000+",
];

const WaitlistForm: React.FC<WaitlistFormProps> = ({ onFormSubmit }) => {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            country: "",
            investmentRange: "",
            sendLitepaper: true,
        },
    });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // Mock API call
    console.log("Submitting waitlist form:", values);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, you would handle API errors here
    // For now, we assume success
    
    onFormSubmit();
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Country of Residence</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your country" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="gh">Ghana</SelectItem>
                        <SelectItem value="ng">Nigeria</SelectItem>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="gb">United Kingdom</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="investmentRange"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Investment Range</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a range" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {investmentRanges.map(range => (
                            <SelectItem key={range} value={range}>{range}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="sendLitepaper"
          render={({ field }) => (
            <FormItem>
              <div className="flex flex-row items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    Yes, send me the litepaper.
                  </FormLabel>
                </div>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Submitting..." : "Join the Waitlist"}
        </Button>
      </form>
    </Form>
  );
}

export default WaitlistForm;
