import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/src/hooks/useAuth';

export default function ProtectedRoute({ children, role }: { children: React.ReactNode, role?: string | string[] }) {
  const { session, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-50 px-6 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
        <p className="text-neutral-500 font-bold uppercase tracking-widest text-xs">Menghubungkan ke Server...</p>
        
        {/* Helper for users who haven't set secrets yet */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-xl max-w-md text-left">
          <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Tips Preview:</p>
          <p className="text-xs text-amber-700 leading-relaxed">
            Jika loading tidak selesai, pastikan Anda sudah memasukkan <b>VITE_SUPABASE_URL</b> dan <b>VITE_SUPABASE_ANON_KEY</b> di panel <b>Secrets</b> di AI Studio.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && profile) {
    const roles = Array.isArray(role) ? role : [role];
    if (!roles.includes(profile.role)) {
      return <Navigate to="/app" replace />;
    }
  }

  return <>{children}</>;
}
