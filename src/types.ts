export type UserRole = 'admin' | 'guru' | 'staff';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
}

export type Major = 'TKJ' | 'DKV' | 'AK' | 'BC' | 'MPLB' | 'BD';

export interface Student {
  id: string;
  nis: string;
  nama: string;
  kelas: string;
  jurusan: Major;
  created_at?: string;
}

export type AttendanceStatus = 'hadir' | 'izin' | 'sakit' | 'alpha';

export interface EmployeeAttendance {
  id: string;
  user_id: string;
  date: string;
  check_in_time: string;
  status: AttendanceStatus;
}

export interface StudentAttendance {
  id: string;
  student_id: string;
  teacher_id: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
}
