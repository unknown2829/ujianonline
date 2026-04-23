import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Loader2, 
  X, 
  GraduationCap, 
  Filter,
  CheckCircle2
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { Student, Major } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<Partial<Student>>({});
  const [submitting, setSubmitting] = useState(false);

  const filterOptions: Major[] = ['TKJ', 'DKV', 'AK', 'BC', 'MPLB', 'BD'];
  const [selectedMajor, setSelectedMajor] = useState<Major | 'All'>('All');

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
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (currentStudent.id) {
        const { error } = await supabase
          .from('students')
          .update(currentStudent)
          .eq('id', currentStudent.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('students')
          .insert([currentStudent]);
        if (error) throw error;
      }
      setIsModalOpen(false);
      setCurrentStudent({});
      fetchStudents();
    } catch (err) {
      console.error('Error saving student:', err);
      alert('Gagal menyimpan data siswa.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data siswa ini?')) return;
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
    }
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.nama.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search);
    const matchesMajor = selectedMajor === 'All' || s.jurusan === selectedMajor;
    return matchesSearch && matchesMajor;
  });

  return (
    <div className="space-y-8">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-neutral-900 tracking-tight flex items-center gap-3">
            <GraduationCap className="text-primary w-8 h-8" />
            Data <span className="text-primary italic">Siswa</span>
          </h2>
          <p className="text-neutral-500 font-medium uppercase tracking-widest text-[10px] mt-1">
            Manajemen Seluruh Data Peserta Didik SMK Prima Unggul
          </p>
        </div>
        <button 
          onClick={() => { setCurrentStudent({}); setIsModalOpen(true); }}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-5 h-5 text-secondary" />
          Tambah Siswa Baru
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input 
            type="text" 
            placeholder="Cari Nama atau NIS..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-neutral-400 mr-2 shrink-0" />
          <button 
            onClick={() => setSelectedMajor('All')}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-bold transition-all shrink-0 uppercase tracking-tighter",
              selectedMajor === 'All' ? "bg-primary text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
            )}
          >
            Semua
          </button>
          {filterOptions.map(m => (
            <button 
               key={m}
               onClick={() => setSelectedMajor(m)}
               className={cn(
                 "px-4 py-2 rounded-lg text-xs font-bold transition-all shrink-0 uppercase tracking-tighter",
                 selectedMajor === m ? "bg-primary text-white" : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
               )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Table Area */}
      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50/50 border-b border-neutral-100">
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">NIS</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">Nama Lengkap</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">Kelas</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">Jurusan</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-neutral-500 font-bold uppercase tracking-widest text-xs">Memuat Data...</p>
                  </td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <p className="text-neutral-400 font-medium">Tidak ada data siswa ditemukan.</p>
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-neutral-50/50 transition-colors group">
                    <td className="px-6 py-4 font-mono text-sm font-bold text-primary">{student.nis}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs">
                          {student.nama[0]}
                        </div>
                        <span className="font-bold text-neutral-800">{student.nama}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-neutral-100 rounded-full text-xs font-bold text-neutral-600 border border-neutral-200">
                        {student.kelas}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-black text-primary text-xs uppercase tracking-tighter">{student.jurusan}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => { setCurrentStudent(student); setIsModalOpen(true); }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(student.id)}
                          className="p-2 text-primary hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="bg-primary p-6 text-white flex justify-between items-center">
                <h3 className="font-black text-xl flex items-center gap-2 uppercase tracking-tighter">
                  {currentStudent.id ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-6 h-6 text-secondary" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">NIS</label>
                    <input 
                      type="text" 
                      required
                      value={currentStudent.nis || ''}
                      onChange={(e) => setCurrentStudent({...currentStudent, nis: e.target.value})}
                      placeholder="Contoh: 2122001"
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-bold font-mono"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Kelas</label>
                    <input 
                      type="text" 
                      required
                      value={currentStudent.kelas || ''}
                      onChange={(e) => setCurrentStudent({...currentStudent, kelas: e.target.value})}
                      placeholder="Contoh: XII - 1"
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Nama Lengkap</label>
                  <input 
                    type="text" 
                    required
                    value={currentStudent.nama || ''}
                    onChange={(e) => setCurrentStudent({...currentStudent, nama: e.target.value})}
                    placeholder="Masukkan nama lengkap siswa"
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-bold"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Jurusan</label>
                  <select 
                    required
                    value={currentStudent.jurusan || ''}
                    onChange={(e) => setCurrentStudent({...currentStudent, jurusan: e.target.value as Major})}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-bold uppercase"
                  >
                    <option value="" disabled>Pilih Jurusan</option>
                    {filterOptions.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 bg-neutral-100 text-neutral-600 rounded-xl font-bold hover:bg-neutral-200 transition-all uppercase text-xs"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    disabled={submitting}
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 uppercase text-xs"
                  >
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin text-secondary" /> : (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-secondary" />
                        Simpan Data
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
