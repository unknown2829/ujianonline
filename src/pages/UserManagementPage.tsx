import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Loader2, 
  X, 
  UserCog,
  ShieldCheck,
  Mail,
  UserPlus,
  CheckCircle2
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { Profile, UserRole } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function UserManagementPage() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<Partial<Profile & { password?: string }>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('role', { ascending: true });

      if (error) throw error;
      setUsers(data || []);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (currentUser.id) {
        // Update profile
        const { error } = await supabase
          .from('profiles')
          .update({
            full_name: currentUser.full_name,
            role: currentUser.role
          })
          .eq('id', currentUser.id);
        if (error) throw error;
      } else {
        // Create user in Supabase Auth via signUp
        // Note: In real app, Admin adds via Service Role or Edge Function
        // Here we can use signUp but it's not ideal for admin panel
        // We'll show a notification that this needs Backend Integration
        alert('Fitur tambah user memerlukan konfigurasi Supabase Edge Functions / Admin API. Gunakan psql script untuk user manual.');
        throw new Error('Not implemented for client-side demo due to security restrictions.');
      }
      setIsModalOpen(false);
      setCurrentUser({});
      fetchUsers();
    } catch (err) {
      console.error('Error saving user:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus user ini? (Akan menghapus permanen semua data terkait)')) return;
    try {
      // In real scenario, delete from Auth via Admin API
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchUsers();
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  const filteredUsers = users.filter(u => 
    u.full_name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-neutral-900 tracking-tight flex items-center gap-3">
            <UserCog className="text-primary w-8 h-8" />
            User <span className="text-primary italic">Management</span>
          </h2>
          <p className="text-neutral-500 font-medium uppercase tracking-widest text-[10px] mt-1">
            Kelola Akses Karyawan, Guru, dan Administrator
          </p>
        </div>
        <button 
          onClick={() => { setCurrentUser({}); setIsModalOpen(true); }}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
        >
          <UserPlus className="w-5 h-5 text-secondary" />
          Tambah User Baru
        </button>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input 
            type="text" 
            placeholder="Cari Nama atau Email..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50/50 border-b border-neutral-100">
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">Nama User</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">Email</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest">Role</th>
                <th className="px-6 py-5 text-xs font-black text-neutral-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-neutral-500 font-bold uppercase tracking-widest text-xs">Singkronisasi Data...</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-neutral-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary text-secondary flex items-center justify-center font-black text-sm">
                          {user.full_name[0].toUpperCase()}
                        </div>
                        <span className="font-bold text-neutral-800">{user.full_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-neutral-500 font-medium text-sm">
                        <Mail className="w-3.5 h-3.5" />
                        {user.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                        user.role === 'admin' ? "bg-red-50 text-red-600 border-red-200" :
                        user.role === 'guru' ? "bg-amber-50 text-amber-600 border-amber-200" :
                        "bg-blue-50 text-blue-600 border-blue-200"
                      )}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => { setCurrentUser(user); setIsModalOpen(true); }}
                          className="p-2 text-neutral-400 hover:text-primary transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(user.id)}
                          className="p-2 text-neutral-400 hover:text-red-600 transition-colors"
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

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden" >
              <div className="bg-primary p-6 text-white flex justify-between items-center">
                <h3 className="font-black text-xl flex items-center gap-2 uppercase tracking-tighter">
                  {currentUser.id ? 'Edit User' : 'Tambah User Baru'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-6 h-6 text-secondary" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                {!currentUser.id && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Email Auth</label>
                    <input type="email" required value={currentUser.email || ''} onChange={(e) => setCurrentUser({...currentUser, email: e.target.value})} className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl outline-none font-bold" />
                  </div>
                )}
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Nama Lengkap</label>
                  <input type="text" required value={currentUser.full_name || ''} onChange={(e) => setCurrentUser({...currentUser, full_name: e.target.value})} className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl outline-none font-bold" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest px-1">Role Aplikasi</label>
                  <select required value={currentUser.role || ''} onChange={(e) => setCurrentUser({...currentUser, role: e.target.value as UserRole})} className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl outline-none font-bold uppercase" >
                    <option value="" disabled>Pilih Role</option>
                    <option value="admin">Admin</option>
                    <option value="guru">Guru</option>
                    <option value="staff">Tenaga Kependidikan (Staff)</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-6 py-3 bg-neutral-100 text-neutral-600 rounded-xl font-bold uppercase text-xs">Batal</button>
                  <button type="submit" disabled={submitting} className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 uppercase text-xs" >
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin text-secondary" /> : <><CheckCircle2 className="w-5 h-5 text-secondary" /> {currentUser.id ? 'Simpan Perubahan' : 'Buat User'}</>}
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
