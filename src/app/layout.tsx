import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'GreenField AI',
  description: 'AI-powered smart farming assistant',
};

function AppFooter() {
  return (
    <footer className="border-t bg-card/80 py-4 px-4 md:px-8 text-center text-sm text-muted-foreground">
      <div className="flex justify-center gap-4">
        <p>&copy; {new Date().getFullYear()} GreenField AI. All rights reserved.</p>
        <Link href="/privacy-policy" className="hover:text-primary">
          Privacy Policy
        </Link>
        <Link href="/terms-and-conditions" className="hover:text-primary">
          Terms & Conditions
        </Link>
      </div>
    </footer>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased',
          'bg-background text-foreground'
        )}
      >
        <SidebarProvider>
          <div className="flex min-h-screen w-full flex-col">
            <AppSidebar />
            <div className="flex flex-1 flex-col md:pl-[var(--sidebar-width-icon)]">
              <Header />
              <main className="flex-1 p-4 md:p-8">{children}</main>
              <AppFooter />
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
