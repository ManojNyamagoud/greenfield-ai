import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, CloudRain, Sun, Wind, Snowflake } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Weather Alerts | GreenField AI',
};


const alerts = [
  {
    id: 1,
    variant: "destructive",
    icon: <AlertTriangle className="h-5 w-5" />,
    title: "Severe Storm Warning",
    time: "2 hours ago",
    description: "A severe thunderstorm is approaching your area with high winds and heavy rain. Expected arrival in 1 hour. Secure equipment and livestock.",
  },
  {
    id: 2,
    variant: "default",
    icon: <CloudRain className="h-5 w-5" />,
    title: "Heavy Rainfall Advisory",
    time: "8 hours ago",
    description: "Expect 2-3 inches of rain over the next 24 hours. Monitor fields for potential flooding.",
  },
  {
    id: 3,
    variant: "default",
    icon: <Sun className="h-5 w-5 text-orange-500" />,
    title: "Heatwave Alert",
    time: "1 day ago",
    description: "Temperatures will exceed 35°C for the next 3 days. Ensure adequate hydration for crops and livestock.",
  },
    {
    id: 4,
    variant: "default",
    icon: <Snowflake className="h-5 w-5 text-blue-400" />,
    title: "Frost Advisory",
    time: "2 days ago",
    description: "Temperatures are expected to drop near freezing tonight. Protect sensitive crops from potential frost damage.",
  },
];

export default function WeatherAlertsPage() {
  return (
    <div className="container mx-auto p-0">
       <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Weather Alerts
        </h1>
        <p className="text-muted-foreground">
          Stay informed about critical weather conditions affecting your farm.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>
            Here are the latest weather updates for your registered location.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Alert key={alert.id} variant={alert.variant as "default" | "destructive"}>
                <div className="flex items-start gap-4">
                    <div className="pt-1">{alert.icon}</div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <AlertTitle className="font-headline text-lg">{alert.title}</AlertTitle>
                            <span className="text-xs text-muted-foreground">{alert.time}</span>
                        </div>
                        <AlertDescription>
                            {alert.description}
                        </AlertDescription>
                    </div>
                </div>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
