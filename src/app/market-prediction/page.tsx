"use client";

import { useState } from "react";
import { predictMarketPrices } from "@/ai/flows/predict-market-prices";
import type { PredictMarketPricesOutput } from "@/ai/flows/predict-market-prices";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, LineChart, Sparkles, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockCurrentPrices: Record<string, string> = {
    "wheat": "250 / ton",
    "corn": "180 / ton",
    "soybeans": "550 / ton",
    "rice": "400 / ton",
    "cotton": "0.85 / lb"
};

const countries = [
    { code: 'US', name: 'United States', currency: '$' },
    { code: 'IN', name: 'India', currency: '₹' },
    { code: 'GB', name: 'United Kingdom', currency: '£' },
    { code: 'EU', name: 'European Union', currency: '€' },
    { code: 'BR', name: 'Brazil', currency: 'R$' },
    { code: 'CN', name: 'China', currency: '¥' },
    { code: 'AU', name: 'Australia', currency: 'A$' },
    { code: 'CA', name: 'Canada', currency: 'C$' },
    { code: 'ZA', name: 'South Africa', currency: 'R' },
];


export default function MarketPredictionPage() {
  const [cropName, setCropName] = useState("");
  const [countryCode, setCountryCode] = useState("US");
  const [result, setResult] = useState<PredictMarketPricesOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handlePrediction = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!cropName || !countryCode) {
      toast({
        title: "Information Required",
        description: "Please enter a crop name and select a country.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const selectedCountry = countries.find(c => c.code === countryCode)?.name || "";
      const response = await predictMarketPrices({ cropName, country: selectedCountry });
      setResult(response);
    } catch (error) {
      console.error("Error predicting market prices:", error);
      toast({
        title: "Prediction Failed",
        description: "There was an error generating the price prediction. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedCountryInfo = countries.find(c => c.code === countryCode);
  const currencySymbol = selectedCountryInfo?.currency || '$';
  const currentPriceValue = mockCurrentPrices[cropName.toLowerCase() as keyof typeof mockCurrentPrices] || "N/A";
  const currentPrice = currentPriceValue === "N/A" ? "N/A" : `${currencySymbol}${currentPriceValue}`;

  return (
    <div className="container mx-auto p-0">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          AI Market Price Prediction
        </h1>
        <p className="text-muted-foreground">
          Forecast future market prices for your crops to maximize profit.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Get Price Forecast</CardTitle>
              <CardDescription>
                Enter a crop and country to begin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePrediction} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="crop-name">Crop Name</Label>
                  <Input
                    id="crop-name"
                    placeholder="e.g., Wheat, Corn, Soybeans"
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                   <Select value={countryCode} onValueChange={setCountryCode} disabled={loading}>
                    <SelectTrigger id="country">
                      <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((c) => (
                        <SelectItem key={c.code} value={c.code}>
                          {c.name} ({c.currency})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? "Forecasting..." : "Forecast Prices"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Market Analysis for {cropName || "..."} in {selectedCountryInfo?.name || "..."}</CardTitle>
                    <CardDescription>Comparison of current and predicted prices.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading && <PredictionSkeleton />}
                    {!loading && result && (
                         <div className="flex flex-col md:flex-row items-stretch gap-4">
                            <div className="flex-1 rounded-lg border bg-card p-6 text-center">
                                <h3 className="font-headline text-muted-foreground">Current Market Price</h3>
                                <p className="text-3xl font-bold my-4">{currentPrice}</p>
                                <div className="flex items-center justify-center text-sm text-muted-foreground gap-2"><LineChart className="h-4 w-4"/>Based on latest market data</div>
                            </div>
                            <div className="hidden md:flex items-center justify-center">
                                <ArrowRight className="h-8 w-8 text-muted-foreground"/>
                            </div>
                             <div className="flex-1 rounded-lg border-2 border-primary bg-primary/5 p-6 text-center">
                                <h3 className="font-headline text-primary">AI Predicted Price (Next Quarter)</h3>
                                <p className="text-3xl font-bold my-4 text-primary">{result.predictedPrices}</p>
                                <div className="flex items-center justify-center text-sm text-primary gap-2"><Sparkles className="h-4 w-4"/>Powered by AI forecasting</div>
                            </div>
                         </div>
                    )}
                     {!loading && !result && (
                        <div className="flex h-56 items-center justify-center rounded-lg border-2 border-dashed bg-muted/50">
                            <div className="text-center">
                                <TrendingUp className="mx-auto h-12 w-12 text-muted-foreground" />
                                <p className="mt-2 text-muted-foreground">
                                    Price forecast will be shown here.
                                </p>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}


function PredictionSkeleton() {
    return (
      <div className="flex flex-col md:flex-row items-stretch gap-4">
        <div className="flex-1">
          <Skeleton className="h-48 w-full" />
        </div>
        <div className="hidden md:flex items-center justify-center">
          <ArrowRight className="h-8 w-8 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }
