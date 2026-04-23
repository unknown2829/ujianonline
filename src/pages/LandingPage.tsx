import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  GraduationCap, 
  Briefcase, 
  Users, 
  Globe 
} from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingPage() {
  const majors = [
    { code: 'TKJ', name: 'Teknik Komputer & Jaringan', desc: 'Membangun infrastruktur jaringan dan sistem server.' },
    { code: 'DKV', name: 'Desain Komunikasi Visual', desc: 'Kreativitas seni visual dan multimedia digital.' },
    { code: 'AK', name: 'Akuntansi', desc: 'Pengelolaan keuangan dan audit yang presisi.' },
    { code: 'BC', name: 'Broadcasting', desc: 'Dunia pertelevisian dan produksi konten kreatif.' },
    { code: 'MPLB', name: 'Manajemen Perkantoran', desc: 'Administrasi perkantoran dan bisnis modern.' },
    { code: 'BD', name: 'Bisnis Digital', desc: 'Pemasaran online dan digital entrepreneurship.' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="text-secondary w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-primary tracking-tight">SMK PRIMA UNGGUL</h1>
              <p className="text-[10px] font-bold text-secondary tracking-widest -mt-1 uppercase">Leading Vocational School</p>
            </div>
          </div>
          <Link 
            to="/login" 
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 flex items-center gap-2 group"
          >
            Masuk ke Aplikasi
            <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative">
        <div className="absolute top-0 right-0 -z-10 translate-x-1/4 -translate-y-1/4 opacity-10">
          <div className="w-[800px] h-[800px] border-[100px] border-primary rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-bold text-xs rounded-full mb-6 uppercase tracking-widest border border-primary/20">
              Profil SMK Prima Unggul
            </span>
            <h2 className="text-6xl font-extrabold text-neutral-900 leading-[1.1] mb-8">
              Membangun <span className="text-primary italic">Kompetensi</span>, <br />
              Meraih <span className="text-secondary drop-shadow-sm font-black">Keunggulan</span>.
            </h2>
            <p className="text-lg text-neutral-600 mb-10 max-w-xl leading-relaxed">
              SMK Prima Unggul merupakan institusi pendidikan kejuruan yang berfokus pada persiapan lulusan yang kompeten, kreatif, dan siap bersaing di era digital global.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login" className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-primary/20">
                Akses Dashboard
              </Link>
              <div className="flex -space-x-3 items-center ml-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/student${i}/100/100`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="Student" referrerPolicy="no-referrer" />
                ))}
                <div className="pl-6">
                  <p className="text-sm font-bold text-neutral-900">2,500+ Alumni</p>
                  <p className="text-xs text-neutral-500 font-medium">Bekerja di Perusahaan Nasional</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl skew-y-3 transform hover:skew-y-0 transition-all duration-700">
              <img src="https://picsum.photos/seed/school/800/600" className="w-full h-full object-cover" alt="School" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <p className="text-white font-black text-4xl leading-tight">Masa Depan <br /><span className="text-secondary">Dimulai Disini.</span></p>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary rounded-full -z-10 animate-pulse"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary rounded-2xl -z-10 rotate-12"></div>
          </motion.div>
        </div>
      </section>

      {/* Majors Section */}
      <section className="py-24 bg-neutral-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-extrabold text-neutral-900 mb-4 tracking-tight">Pilihan Jurusan Unggulan</h3>
            <p className="text-neutral-500 max-w-2xl mx-auto font-medium">
              Kami menawarkan kurikulum berbasis industri untuk 6 kompetensi keahlian yang paling dibutuhkan di dunia kerja saat ini.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {majors.map((major, index) => (
              <motion.div 
                key={major.code}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 hover:shadow-xl hover:border-primary/20 transition-all group"
              >
                <div className="w-14 h-14 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <span className="text-xl font-black text-primary group-hover:text-secondary">{major.code}</span>
                </div>
                <h4 className="text-xl font-bold text-neutral-900 mb-3">{major.name}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                  {major.desc}
                </p>
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  Selengkapnya <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features/Stats */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
          <div className="text-center">
            <p className="text-5xl font-black text-secondary mb-2">35+</p>
            <p className="text-neutral-200 font-bold uppercase tracking-widest text-xs">Tahun Dedikasi</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black text-secondary mb-2">98%</p>
            <p className="text-neutral-200 font-bold uppercase tracking-widest text-xs">Tingkat Kelulusan</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black text-secondary mb-2">50+</p>
            <p className="text-neutral-200 font-bold uppercase tracking-widest text-xs">Partner Industri</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black text-secondary mb-2">120+</p>
            <p className="text-neutral-200 font-bold uppercase tracking-widest text-xs">Tenaga Pendidik</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-neutral-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <GraduationCap className="text-secondary w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-primary tracking-tight">SMK PRIMA UNGGUL</span>
          </div>
          <p className="text-neutral-400 text-sm font-medium">© 2026 SMK Prima Unggul. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="text-neutral-400 hover:text-primary transition-colors"><Globe className="w-5 h-5" /></Link>
            <Link to="#" className="text-neutral-400 hover:text-primary transition-colors"><Users className="w-5 h-5" /></Link>
            <Link to="#" className="text-neutral-400 hover:text-primary transition-colors"><Briefcase className="w-5 h-5" /></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
