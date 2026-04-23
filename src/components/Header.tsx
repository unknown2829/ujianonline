import { LogOut, Bell, Search } from 'lucide-react';
import { useAuth } from '@/src/hooks/useAuth';

export default function Header() {
  const { signOut, profile } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-neutral-200 fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-8 shadow-sm">
      <div className="flex-1 flex items-center max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input 
            type="text" 
            placeholder="Cari sesuatu..." 
            className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-neutral-400 hover:text-primary transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-[1px] bg-neutral-200 mx-2"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-neutral-800 uppercase tracking-tight">{profile?.full_name}</p>
            <p className="text-[10px] font-medium text-neutral-400 capitalize">{profile?.role}</p>
          </div>
          <button 
            onClick={signOut}
            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-md shadow-primary/20 hover:scale-105 active:scale-95"
          >
            <LogOut className="w-4 h-4 text-secondary" />
            Keluar
          </button>
        </div>
      </div>
    </header>
  );
}
