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
import { useToast } from "@/hooks/use-toast";
import { DollarSign, CheckCircle } from "lucide-react";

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
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    const storedCurrency = localStorage.getItem("currency");
    if (storedCurrency) {
      setSelectedCurrency(storedCurrency);
    }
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
    </div>
  );
}
