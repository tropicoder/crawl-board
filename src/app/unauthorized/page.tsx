'use client';
import { useClerk } from '@clerk/nextjs';

export default function UnauthorizedPage() {
  const { signOut } = useClerk();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 -m-6">
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 max-w-md text-center">
        <div className="text-red-500 text-4xl mb-4">⛔</div>
        <h1 className="text-xl font-bold mb-2">Access Denied</h1>
        <p className="text-gray-400 text-sm mb-6">
          Your are not authorized to access this dashboard. 
        </p>
        <button
          onClick={() => signOut({ redirectUrl: '/sign-in' })}
          className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded text-sm transition-colors"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
