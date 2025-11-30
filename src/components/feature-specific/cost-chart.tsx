"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

type Expense = {
  category: string;
  amount: number;
};

interface CostChartProps {
  data: Expense[];
  currencySymbol: string;
}

export default function CostChart({ data, currencySymbol }: CostChartProps) {
  const aggregatedData = data.reduce((acc, expense) => {
    const existing = acc.find((item) => item.name === expense.category);
    if (existing) {
      existing.total += expense.amount;
    } else {
      acc.push({ name: expense.category, total: expense.amount });
    }
    return acc;
  }, [] as { name: string; total: number }[]);

  return (
    <div className="h-[300px] w-full">
      <ChartContainer
        config={{
          total: {
            label: "Total",
            color: "hsl(var(--chart-1))",
          },
        }}
        className="h-full w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={aggregatedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
              tickFormatter={(value) => `${currencySymbol}${value}`}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <Tooltip
              cursor={{ fill: "hsl(var(--accent) / 0.2)" }}
              content={<ChartTooltipContent indicator="dot" formatter={(value, name, props) => {
                  return `${currencySymbol}${props.payload.total.toFixed(2)}`
              }} />}
            />
            <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
