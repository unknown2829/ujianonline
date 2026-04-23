import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Loader2, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  ClipboardList,
  Save
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { Student, AttendanceStatus, Major } from '@/src/types';
import { useAuth } from '@/src/hooks/useAuth';
import { cn } from '@/src/lib/utils';

export default function StudentAttendancePage() {
  const { profile } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedMajor, setSelectedMajor] = useState<Major | 'All'>('All');
  const [attendanceData, setAttendanceData] = useState<Record<string, AttendanceStatus>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('nama', { ascending: true });

      if (error) throw error;
      setStudents(data || []);
      
      // Initialize attendance data with 'hadir'
      const initial: Record<string, AttendanceStatus> = {};
      data?.forEach(s => { initial[s.id] = 'hadir'; });
      setAttendanceData(initial);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceData(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSubmit = async () => {
    if (!profile) return;
    setSubmitting(true);
    try {
      const date = new Date().toISOString().split('T')[0];
      const records = Object.entries(attendanceData).map(([studentId, status]) => ({
        student_id: studentId,
        teacher_id: profile.id,
        date,
        status
      }));

      // Insert or upsert (need to handle duplicates in real app)
      const { error } = await supabase
        .from('attendance_students')
        .insert(records);

      if (error) throw error;
      alert('Absensi siswa berhasil disimpan!');
    } catch (err) {
      console.error('Error saving attendance:', err);
      alert('Gagal menyimpan absensi. Mungkin data hari ini sudah ada.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.nama.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search);
    const matchesMajor = selectedMajor === 'All' || s.jurusan === selectedMajor;
    return matchesSearch && matchesMajor;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-neutral-900 tracking-tight flex items-center gap-3">
            <ClipboardList className="text-primary w-8 h-8" />
            Absensi <span className="text-primary italic">Siswa</span>
          </h2>
          <p className="text-neutral-500 font-bold uppercase tracking-widest text-[10px] mt-1">
            Input Kehadiran Peserta Didik Per Hari Ini
          </p>
        </div>
        <button 
          onClick={handleSubmit}
          disabled={submitting || filteredStudents.length === 0}
          className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin text-secondary" /> : <Save className="w-5 h-5 text-secondary" />}
          Simpan Semua Absensi
        </button>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full text-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input 
            type="text" 
            placeholder="Cari Nama Siswa..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'TKJ', 'DKV', 'AK', 'BC', 'MPLB', 'BD'].map(m => (
            <button 
               key={m}
               onClick={() => setSelectedMajor(m as any)}
               className={cn(
                 "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all shrink-0",
                 selectedMajor === m ? "bg-primary text-white border-primary" : "bg-white text-neutral-400 border-neutral-100 hover:border-primary/30"
               )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50/50 border-b border-neutral-100">
                <th className="px-6 py-5 text-[10px] font-black text-neutral-400 uppercase tracking-widest">NIS</th>
                <th className="px-6 py-5 text-[10px] font-black text-neutral-400 uppercase tracking-widest">Nama Siswa</th>
                <th className="px-6 py-5 text-[10px] font-black text-neutral-400 uppercase tracking-widest text-center">Status Kehadiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {loading ? (
                <tr>
                  <td colSpan={3} className="py-20 text-center">
                     <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto" />
                  </td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-20 text-center text-neutral-400 font-medium italic">Tidak ada data.</td>
                </tr>
              ) : (
                filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs font-bold text-neutral-400">{s.nis}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-neutral-800">{s.nama}</p>
                        <p className="text-[10px] font-black text-primary uppercase">{s.kelas} • {s.jurusan}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        {[
                          { val: 'hadir', label: 'H' , color: 'peer-checked:bg-green-500 peer-checked:text-white', icon: CheckCircle2 },
                          { val: 'izin', label: 'I' , color: 'peer-checked:bg-amber-500 peer-checked:text-white', icon: AlertCircle },
                          { val: 'sakit', label: 'S' , color: 'peer-checked:bg-blue-500 peer-checked:text-white', icon: AlertCircle },
                          { val: 'alpha', label: 'A' , color: 'peer-checked:bg-primary peer-checked:text-white', icon: XCircle },
                        ].map((btn) => (
                          <label key={btn.val} className="cursor-pointer">
                            <input 
                              type="radio" 
                              name={`attendance-${s.id}`} 
                              value={btn.val}
                              checked={attendanceData[s.id] === btn.val}
                              onChange={() => handleStatusChange(s.id, btn.val as AttendanceStatus)}
                              className="peer hidden"
                            />
                            <div className={cn(
                              "w-10 h-10 rounded-xl flex items-center justify-center border-2 border-neutral-100 text-neutral-400 font-black transition-all hover:border-neutral-200",
                              btn.color
                            )}>
                              {btn.label}
                            </div>
                          </label>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
