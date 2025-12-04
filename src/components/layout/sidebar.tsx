"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Home,
  Leaf,
  TestTube2,
  Droplets,
  Cloudy,
  DollarSign,
  LineChart,
  Tractor,
  Settings,
  Mic,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/community", label: "Community", icon: MessageSquare },
  { href: "/crop-disease", label: "Crop Disease", icon: Leaf },
  { href: "/soil-analysis", label: "Soil Analysis", icon: TestTube2 },
  {
    href: "/irrigation-advisor",
    label: "Irrigation Advisor",
    icon: Droplets,
  },
  { href: "/weather-alerts", label: "Weather Alerts", icon: Cloudy },
  { href: "/cost-tracking", label: "Cost Tracking", icon: DollarSign },
  {
    href: "/market-prediction",
    label: "Market Prediction",
    icon: LineChart,
  },
  { href: "/voice-assistant", label: "Voice Assistant", icon: Mic },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-border/50 bg-card"
    >
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Tractor className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold group-data-[collapsible=icon]:hidden">
            AgriVision
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map(({ href, label, icon: Icon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(href) && href !== "/"}
                tooltip={{ children: label, side: "right", align: "start" }}
              >
                <Link href={href}>
                  <Icon />
                  <span>{label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
