import FeatureCard from '@/components/dashboard/feature-card';
import {
  Leaf,
  Droplets,
  DollarSign,
  LineChart,
  Cloudy,
  TestTube2,
  Tractor,
  Home,
  Settings,
  Mic,
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | AgriVision AI',
};

const features = [
  {
    title: 'AI Crop Disease Detection',
    description: 'Diagnose plant diseases from leaf images.',
    href: '/crop-disease',
    icon: <Leaf className="h-8 w-8" />,
  },
  {
    title: 'AI Soil Analysis',
    description: 'Analyze soil health and get crop recommendations.',
    href: '/soil-analysis',
    icon: <TestTube2 className="h-8 w-8" />,
  },
  {
    title: 'Smart Irrigation Advisor',
    description: 'Optimize water usage with smart schedules.',
    href: '/irrigation-advisor',
    icon: <Droplets className="h-8 w-8" />,
  },
  {
    title: 'Weather Alerts',
    description: 'Receive timely alerts for critical weather events.',
    href: '/weather-alerts',
    icon: <Cloudy className="h-8 w-8" />,
  },
  {
    title: 'Farm Cost Tracking',
    description: 'Manage expenses and get AI-powered insights.',
    href: '/cost-tracking',
    icon: <DollarSign className="h-8 w-8" />,
  },
  {
    title: 'AI Market Price Prediction',
    description: 'Forecast crop prices to maximize profits.',
    href: '/market-prediction',
    icon: <LineChart className="h-8 w-8" />,
  },
  {
    title: 'AI Voice Assistant',
    description: 'Ask farming questions with your voice.',
    href: '/voice-assistant',
    icon: <Mic className="h-8 w-8" />,
  },
  {
    title: 'Settings',
    description: 'Customize your application preferences.',
    href: '/settings',
    icon: <Settings className="h-8 w-8" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          AgriVision AI Dashboard
        </h1>
        <p className="text-muted-foreground">
          Your all-in-one smart farming assistant.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </div>
  );
}
