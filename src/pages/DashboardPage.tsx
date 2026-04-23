import { useAuth } from '@/src/hooks/useAuth';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { motion } from 'motion/react';

export default function DashboardPage() {
  const { profile } = useAuth();

  const stats = [
    { title: 'Total Siswa', value: '1,248', icon: Users, color: 'bg-blue-500', trend: '+2.5%' },
    { title: 'Absensi Hari Ini', value: '94%', icon: CheckCircle2, color: 'bg-green-500', trend: '+1.2%' },
    { title: 'Terlambat', value: '12', icon: Clock, color: 'bg-amber-500', trend: '-5%' },
    { title: 'Izin/Sakit', value: '24', icon: AlertCircle, color: 'bg-primary', trend: '+3%' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-black text-neutral-900 tracking-tight">
          Halo, <span className="text-primary italic">{profile?.full_name?.split(' ')[0]}!</span>
        </h2>
        <p className="text-neutral-500 font-medium mt-1 uppercase tracking-widest text-xs">
          Panel Dashboard <span className="text-secondary font-black">{profile?.role}</span> • {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex items-center gap-5 hover:shadow-md transition-all group"
          >
            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-black/5 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{stat.title}</p>
              <div className="flex items-end gap-2">
                <h3 className="text-2xl font-black text-neutral-900">{stat.value}</h3>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${stat.trend.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {stat.trend}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Welcome Card */}
        <div className="lg:col-span-2 bg-primary rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20">
          <div className="relative z-10 flex flex-col h-full justify-between gap-8">
            <div>
              <h3 className="text-4xl font-black mb-4 leading-tight">Sistem Absensi Digital <br /><span className="text-secondary">Prima Unggul v2.0</span></h3>
              <p className="text-primary-foreground/80 max-w-md font-medium">
                Selamat bekerja! Pastikan Anda melakukan absensi mandiri tepat waktu hari ini untuk menjaga integritas data kehadiran.
              </p>
            </div>
            <div className="flex gap-4">
              <button className="bg-secondary text-primary px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2">
                Cek Absensi Karyawan
                <TrendingUp className="w-5 h-5" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-bold transition-all border border-white/10">
                Panduan Sistem
              </button>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-20 pointer-events-none translate-x-12">
             <Calendar className="w-full h-full text-white" strokeWidth={0.5} />
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100">
           <h4 className="font-black text-neutral-900 uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
             <Clock className="w-4 h-4 text-primary" />
             Agenda Terdekat
           </h4>
           <div className="space-y-6">
             {[
               { time: '07:00 - 08:30', title: 'Apel Pagi & Absensi', type: 'Umum' },
               { time: '09:00 - 10:30', title: 'Rapat Koordinasi Jurusan', type: 'Rapat' },
               { time: '13:00 - 14:30', title: 'Verifikasi Absensi Siswa', type: 'Admin' },
             ].map((item, i) => (
               <div key={i} className="flex gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                 <div className="w-1.5 h-auto bg-neutral-100 rounded-full group-hover:bg-primary transition-colors"></div>
                 <div>
                   <p className="text-[10px] font-bold text-primary uppercase mb-1">{item.time}</p>
                   <p className="text-sm font-bold text-neutral-800 leading-tight">{item.title}</p>
                   <p className="text-xs text-neutral-400 font-medium">{item.type}</p>
                 </div>
               </div>
             ))}
           </div>
           
           <button className="w-full mt-8 py-3 bg-neutral-50 text-neutral-500 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-neutral-100 transition-colors">
             Lihat Semua Jadwal
           </button>
        </div>
      </div>
    </div>
  );
}
