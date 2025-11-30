"use client";

import { useState, useEffect } from "react";
import { summarizeFarmExpenses } from "@/ai/flows/summarize-farm-expenses";
import type { SummarizeFarmExpensesOutput } from "@/ai/flows/summarize-farm-expenses";
import CostChart from "@/components/feature-specific/cost-chart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, Lightbulb, PlusCircle, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

type Expense = {
  id: number;
  category: string;
  amount: number;
  date: string;
};

const initialExpenses: Expense[] = [
  { id: 1, category: "Seeds", amount: 500, date: "2023-10-05" },
  { id: 2, category: "Fertilizer", amount: 750, date: "2023-10-10" },
  { id: 3, category: "Machinery", amount: 1200, date: "2023-10-12" },
  { id: 4, category: "Labor", amount: 2000, date: "2023-10-15" },
  { id: 5, category: "Fertilizer", amount: 600, date: "2023-10-25" },
];

const expenseCategories = ["Seeds", "Fertilizer", "Machinery", "Labor", "Pesticides", "Utilities", "Other"];

// A selection of common currencies. A real-world app might fetch this from an API.
const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
    { code: 'RUB', symbol: '₽', name: 'Russian Ruble' },
    { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
];

export default function CostTrackingPage() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [summary, setSummary] = useState<SummarizeFarmExpensesOutput | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currencySymbol, setCurrencySymbol] = useState("$");
  const { toast } = useToast();

  useEffect(() => {
    const updateCurrency = () => {
        const storedCurrencyCode = localStorage.getItem("currency") || "USD";
        const currency = currencies.find(c => c.code === storedCurrencyCode);
        setCurrencySymbol(currency ? currency.symbol : "$");
    };

    updateCurrency();

    window.addEventListener("storage", updateCurrency);
    return () => {
        window.removeEventListener("storage", updateCurrency);
    }
  }, []);

  const handleAddExpense = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const category = formData.get("category") as string;
    const amount = parseFloat(formData.get("amount") as string);
    
    if (!category || !amount || isNaN(amount)) {
      toast({ title: "Invalid Input", description: "Please fill in all fields correctly.", variant: "destructive" });
      return;
    }

    const newExpense: Expense = {
      id: Date.now(),
      category,
      amount,
      date: new Date().toISOString().split("T")[0],
    };

    setExpenses((prev) => [...prev, newExpense]);
    toast({ title: "Expense Added", description: `${category} expense of ${currencySymbol}${amount} has been added.` });
    setIsDialogOpen(false);
  };
  
  const handleGetSummary = async () => {
    setLoadingSummary(true);
    setSummary(null);
    try {
      const expensesData = expenses.map(e => `${e.category}: ${currencySymbol}${e.amount}`).join(', ');
      const result = await summarizeFarmExpenses({ expensesData });
      setSummary(result);
    } catch (error) {
      toast({ title: "Summary Failed", description: "Could not generate AI summary.", variant: "destructive" });
    } finally {
      setLoadingSummary(false);
    }
  }

  const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);

  return (
    <div className="container mx-auto p-0 space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Farm Cost Tracking
        </h1>
        <p className="text-muted-foreground">
          Monitor your expenses and get AI-powered insights to improve
          profitability.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Expense Overview</CardTitle>
              <CardDescription>Visualize your spending distribution.</CardDescription>
            </div>
             <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Expense</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Expense</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddExpense}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="category" className="text-right">Category</Label>
                      <Select name="category">
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {expenseCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="amount" className="text-right">Amount ({currencySymbol})</Label>
                      <Input id="amount" name="amount" type="number" step="0.01" className="col-span-3" />
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Add Expense</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <CostChart data={expenses} currencySymbol={currencySymbol} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              AI Financial Advisor <Sparkles className="h-5 w-5 text-accent" />
            </CardTitle>
            <Button onClick={handleGetSummary} disabled={loadingSummary} variant="outline" size="sm">
                {loadingSummary ? "Analyzing..." : "Generate AI Insights"}
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {loadingSummary && <Skeleton className="h-48 w-full" />}
            {summary ? (
                 <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-sm mb-2 flex items-center gap-2"><DollarSign className="h-4 w-4 text-primary"/> Summary</h3>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">{summary.summary}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-sm mb-2 flex items-center gap-2"><Lightbulb className="h-4 w-4 text-primary"/> Insights</h3>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">{summary.insights}</p>
                    </div>
                 </div>
            ) : (
                !loadingSummary && <div className="text-center text-sm text-muted-foreground p-4">Click the button to generate AI-powered insights on your spending.</div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Expense Log</CardTitle>
          <CardDescription>A detailed record of all your farm expenses.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">{expense.category}</TableCell>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell className="text-right">
                    {currencySymbol}{expense.amount.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted/80 font-bold hover:bg-muted/80">
                  <TableCell colSpan={2}>Total</TableCell>
                  <TableCell className="text-right">{currencySymbol}{totalExpenses.toFixed(2)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
