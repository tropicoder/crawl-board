'use client';
import { useAuth } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';

export default function AuthShell({ children }: { children: React.ReactNode }) {
  const { isSignedIn, isLoaded } = useAuth();
  const pathname = usePathname();

  // Loading state
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500 text-sm">Loading...</div>
      </div>
    );
  }

  // Not signed in or unauthorized: show only the page content, no sidebar
  if (!isSignedIn || pathname === '/unauthorized') {
    return <>{children}</>;
  }

  // Signed in: show sidebar + content
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}
