import type {Metadata} from 'next';
import './globals.css';
import { AppProvider } from '@/contexts/app-provider';
import { AppLayout } from '@/components/app-layout';

export const metadata: Metadata = {
  title: 'StaffHub',
  description: 'Manage your staff with ease.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased h-full bg-background">
          <AppProvider>
              <AppLayout>
                  {children}
              </AppLayout>
          </AppProvider>
      </body>
    </html>
  );
}
