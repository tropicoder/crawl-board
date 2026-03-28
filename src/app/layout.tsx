import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import './globals.css';
import AuthShell from '@/components/AuthShell';

export const metadata: Metadata = {
  title: 'Crawler Dashboard',
  description: 'Security audit dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider appearance={{ theme: dark }}>
      <html lang="en" className="dark">
        <body className="min-h-screen bg-gray-950 text-gray-100">
          <AuthShell>{children}</AuthShell>
        </body>
      </html>
    </ClerkProvider>
  );
}
