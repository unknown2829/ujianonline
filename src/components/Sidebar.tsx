import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  ClipboardList, 
  UserCog, 
  GraduationCap 
} from 'lucide-react';
import { useAuth } from '@/src/hooks/useAuth';
import { cn } from '@/src/lib/utils';

export default function Sidebar() {
  const { profile } = useAuth();
  const location = useLocation();

  const menuItems = [
    { 
      title: 'Dashboard', 
      icon: LayoutDashboard, 
      path: '/app', 
      roles: ['admin', 'guru', 'staff'] 
    },
    { 
      title: 'Absensi Mandiri', 
      icon: UserCheck, 
      path: '/app/absensi-karyawan', 
      roles: ['admin', 'guru', 'staff'] 
    },
    { 
      title: 'Absensi Siswa', 
      icon: Users, 
      path: '/app/absensi-siswa', 
      roles: ['admin', 'guru'] 
    },
    { 
      title: 'Rekap Absensi', 
      icon: ClipboardList, 
      path: '/app/rekap', 
      roles: ['admin', 'guru'],
      subItems: [
        { title: 'Karyawan', path: '/app/rekap/karyawan', roles: ['admin'] },
        { title: 'Siswa', path: '/app/rekap/siswa', roles: ['admin', 'guru'] },
      ]
    },
    { 
      title: 'Data Siswa', 
      icon: GraduationCap, 
      path: '/app/siswa', 
      roles: ['admin'] 
    },
    { 
      title: 'User Management', 
      icon: UserCog, 
      path: '/app/users', 
      roles: ['admin'] 
    },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(profile?.role || ''));

  return (
    <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col h-screen fixed left-0 top-0 text-neutral-600">
      <div className="p-6 border-b border-neutral-100">
        <Link to="/" className="flex flex-col items-center gap-1 group">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <GraduationCap className="text-secondary w-8 h-8" />
          </div>
          <div className="text-center">
            <h1 className="font-bold text-lg text-primary leading-tight">SMK PRIMA</h1>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-widest -mt-1">UNGGUL</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredMenu.map((item) => (
          <div key={item.path}>
            <Link
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group text-sm font-medium",
                location.pathname === item.path 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "hover:bg-neutral-50 hover:text-primary"
              )}
            >
              <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-secondary" : "text-neutral-400 group-hover:text-primary")} />
              {item.title}
            </Link>
            
            {item.subItems && (
              <div className="ml-9 mt-1 flex flex-col gap-1">
                {item.subItems.filter(sub => sub.roles.includes(profile?.role || '')).map(sub => (
                  <Link
                    key={sub.path}
                    to={sub.path}
                    className={cn(
                      "px-4 py-2 rounded-md text-xs font-medium transition-colors border-l-2",
                      location.pathname === sub.path 
                        ? "text-primary border-primary bg-primary/5 font-semibold" 
                        : "text-neutral-500 border-transparent hover:text-primary hover:border-primary/30"
                    )}
                  >
                    {sub.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-neutral-100">
        <div className="bg-neutral-50 rounded-xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold shadow-inner">
            {profile?.full_name?.[0].toUpperCase()}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold truncate text-primary uppercase">{profile?.full_name}</p>
            <p className="text-[10px] font-medium text-neutral-400 capitalize">{profile?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
