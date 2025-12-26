
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, CheckCircle, Gift, Copy, Share2 } from "lucide-react";

// A selection of common currencies. A real-world app might fetch this from an API.
const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
    { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
    { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
    { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷' },
    { code: 'RUB', symbol: '₽', name: 'Russian Ruble', flag: '🇷🇺' },
    { code: 'ZAR', symbol: 'R', name: 'South African Rand', flag: '🇿🇦' },
];

export default function SettingsPage() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [isClient, setIsClient] = useState(false);
  const [referralLink, setReferralLink] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    const storedCurrency = localStorage.getItem("currency");
    if (storedCurrency) {
      setSelectedCurrency(storedCurrency);
    }
    // In a real app, this link would be dynamically generated per user
    setReferralLink(`${window.location.origin}/register?ref=user123`);
  }, []);

  const handleSave = () => {
    localStorage.setItem("currency", selectedCurrency);
    toast({
      title: "Settings Saved",
      description: `Currency has been set to ${selectedCurrency}.`,
    });
    // This will trigger a refresh for other components using the currency
    window.dispatchEvent(new Event("storage"));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink).then(() => {
      toast({
        title: "Link Copied",
        description: "Your referral link has been copied to the clipboard.",
      });
    }).catch(err => {
        toast({
            title: "Copy Failed",
            description: "Could not copy the link. Please try again.",
            variant: "destructive"
        })
    });
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join me on GreenField AI!',
        text: 'Check out GreenField AI, the smart farming assistant. Use my link to sign up!',
        url: referralLink,
      }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback for browsers that don't support the Web Share API
        handleCopy();
        toast({
            title: "Sharing not supported",
            description: "Your browser does not support native sharing. The link has been copied to your clipboard instead.",
        })
    }
  }


  return (
    <div className="container mx-auto p-0 space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your application preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
            <CardTitle>Currency Settings</CardTitle>
            <CardDescription>
                Choose the currency to be used for financial tracking.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="max-w-sm space-y-2">
                <Label htmlFor="currency-select">Currency</Label>
                {isClient && (
                    <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                        <SelectTrigger id="currency-select">
                            <SelectValue placeholder="Select a currency" />
                        </SelectTrigger>
                        <SelectContent>
                            {currencies.map((c) => (
                            <SelectItem key={c.code} value={c.code}>
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{c.flag}</span>
                                    <span>{c.name} ({c.code}) - {c.symbol}</span>
                                </div>
                            </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
            
            </div>
            <Button onClick={handleSave}>
                <CheckCircle className="mr-2 h-4 w-4" /> Save Preferences
            </Button>
            </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Gift className="h-5 w-5 text-primary"/> Refer a Friend</CardTitle>
            <CardDescription>
              Share the app with other farmers and earn rewards.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="referral-link">Your Referral Link</Label>
              <div className="flex gap-2">
                <Input id="referral-link" value={referralLink} readOnly />
                <Button variant="outline" size="icon" onClick={handleCopy} aria-label="Copy referral link">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button onClick={handleShare} className="w-full">
              <Share2 className="mr-2 h-4 w-4" /> Share Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
