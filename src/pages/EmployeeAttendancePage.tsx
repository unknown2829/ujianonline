import { useState, useEffect } from 'react';
import { 
  UserCheck, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  History
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { EmployeeAttendance, AttendanceStatus } from '@/src/types';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function EmployeeAttendancePage() {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<EmployeeAttendance[]>([]);
  const [todayAttendance, setTodayAttendance] = useState<EmployeeAttendance | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    fetchAttendance();
    return () => clearInterval(timer);
  }, []);

  const fetchAttendance = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('attendance_employees')
        .select('*')
        .eq('user_id', profile.id)
        .order('date', { ascending: false })
        .limit(10);

      if (error) throw error;
      setHistory(data || []);
      
      const today = new Date().toISOString().split('T')[0];
      const todayEntry = data?.find(a => a.date === today);
      setTodayAttendance(todayEntry || null);
    } catch (err) {
      console.error('Error fetching attendance:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async (status: AttendanceStatus = 'hadir') => {
    if (!profile) return;
    setSubmitting(true);
    try {
      const now = new Date();
      const { error } = await supabase
        .from('attendance_employees')
        .insert([{
          user_id: profile.id,
          date: now.toISOString().split('T')[0],
          check_in_time: now.toTimeString().split(' ')[0],
          status
        }]);

      if (error) throw error;
      fetchAttendance();
    } catch (err) {
      console.error('Error submitting attendance:', err);
      alert('Gagal melakukan absensi. Mungkin Anda sudah absen hari ini.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-black text-neutral-900 tracking-tight flex items-center justify-center gap-3">
          <UserCheck className="text-primary w-10 h-10" />
          Absensi <span className="text-primary italic">Mandiri</span>
        </h2>
        <p className="text-neutral-500 font-bold uppercase tracking-widest text-[10px] mt-2">
          Pencatatan Kehadiran Karyawan & Tenaga Pendidik SMK Prima Unggul
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 ring-offset-4">
        {/* Check-in Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-neutral-100 flex flex-col items-center text-center">
          <div className="mb-6">
            <p className="text-4xl font-black text-primary tabular-nums">
              {currentTime.toLocaleTimeString('id-ID', { hour12: false })}
            </p>
            <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mt-1">
              {currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div className="w-full h-px bg-neutral-100 mb-8"></div>

          {todayAttendance ? (
            <div className="space-y-6 w-full">
              <div className="bg-green-50 text-green-700 p-6 rounded-2xl border border-green-200 flex flex-col items-center gap-2">
                <CheckCircle2 className="w-10 h-10 mb-2" />
                <h4 className="font-black text-xl uppercase tracking-tighter">Sudah Absen</h4>
                <p className="text-sm font-medium">Terimakasih, kehadiran Anda telah tercatat.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-50 p-4 rounded-xl">
                    <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Jam Absen</p>
                    <p className="font-bold text-neutral-800">{todayAttendance.check_in_time}</p>
                </div>
                <div className="bg-neutral-50 p-4 rounded-xl">
                    <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="font-bold text-primary uppercase text-sm">{todayAttendance.status}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 w-full">
              <div className="flex gap-3">
                <button 
                  onClick={() => handleCheckIn('hadir')}
                  disabled={submitting}
                  className="flex-1 bg-primary hover:bg-primary-dark text-white p-6 rounded-2xl font-black uppercase tracking-tighter shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 flex flex-col items-center gap-3"
                >
                  {submitting ? <Loader2 className="w-6 h-6 animate-spin text-secondary" /> : <Clock className="w-8 h-8 text-secondary" />}
                  Hadir
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                 <button 
                  onClick={() => handleCheckIn('izin')}
                  disabled={submitting}
                  className="bg-amber-50 hover:bg-amber-100 text-amber-600 p-4 rounded-xl font-bold uppercase text-xs transition-colors border border-amber-200"
                >
                  Izin
                </button>
                <button 
                  onClick={() => handleCheckIn('sakit')}
                  disabled={submitting}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-600 p-4 rounded-xl font-bold uppercase text-xs transition-colors border border-blue-200"
                >
                  Sakit
                </button>
              </div>
              <p className="text-[10px] text-neutral-400 font-medium">
                Sistem mendeteksi kehadiran Anda berdasarkan jam server. <br />
                Penyalahgunaan data akan ditindaklanjuti.
              </p>
            </div>
          )}
        </div>

        {/* History Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 overflow-hidden">
          <h4 className="font-black text-neutral-900 uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
             <History className="w-4 h-4 text-primary" />
             Riwayat 10 Hari Terakhir
          </h4>

          <div className="space-y-4">
            {loading ? (
              <div className="py-12 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
                <p className="text-xs font-bold text-neutral-400">MEMUAT RIWAYAT...</p>
              </div>
            ) : history.length === 0 ? (
              <p className="text-center py-12 text-neutral-400 text-sm font-medium italic">Belum ada riwayat absensi.</p>
            ) : (
              history.map((item, i) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-neutral-50 rounded-2xl border border-neutral-100 hover:border-primary/20 transition-all">
                  <div>
                    <p className="text-xs font-bold text-neutral-800">{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <p className="text-[10px] font-medium text-neutral-400 italic">Pukul {item.check_in_time}</p>
                  </div>
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                    item.status === 'hadir' ? "bg-green-50 text-green-600 border-green-200" :
                    item.status === 'izin' ? "bg-amber-50 text-amber-600 border-amber-200" :
                    "bg-blue-50 text-blue-600 border-blue-200"
                  )}>
                    {item.status}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
