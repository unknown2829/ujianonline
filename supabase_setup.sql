/* 
  SQL Script for SMK Prima Unggul Database (Idempotent Version)
  Paste this into Supabase SQL Editor
*/

-- 1. Create Profiles Table (Sync with Auth)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT CHECK (role IN ('admin', 'guru', 'staff')) DEFAULT 'staff',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Students Table
CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nis TEXT UNIQUE NOT NULL,
  nama TEXT NOT NULL,
  kelas TEXT NOT NULL,
  jurusan TEXT CHECK (jurusan IN ('TKJ', 'DKV', 'AK', 'BC', 'MPLB', 'BD')) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Employee Attendance Table
CREATE TABLE IF NOT EXISTS attendance_employees (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  check_in_time TIME DEFAULT CURRENT_TIME NOT NULL,
  status TEXT CHECK (status IN ('hadir', 'izin', 'sakit')) DEFAULT 'hadir',
  UNIQUE(user_id, date)
);

-- 4. Create Student Attendance Table
CREATE TABLE IF NOT EXISTS attendance_students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE NOT NULL,
  teacher_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  status TEXT CHECK (status IN ('hadir', 'izin', 'sakit', 'alpha')) DEFAULT 'hadir',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS (safe to run multiple times)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_students ENABLE ROW LEVEL SECURITY;

-- 5. Set up RLS Policies (Drop first then create to avoid "already exists" errors)

DO $$ 
BEGIN
    -- Profiles Policies
    DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON profiles;
    DROP POLICY IF EXISTS "Users can update own profile." ON profiles;
    DROP POLICY IF EXISTS "Admins can manage all profiles" ON profiles;
    
    CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
    CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);
    CREATE POLICY "Admins can manage all profiles" ON profiles FOR ALL USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

    -- Students Policies
    DROP POLICY IF EXISTS "Students are viewable by authenticated users" ON students;
    DROP POLICY IF EXISTS "Admins can manage students" ON students;
    
    CREATE POLICY "Students are viewable by authenticated users" ON students FOR SELECT USING (auth.role() = 'authenticated');
    CREATE POLICY "Admins can manage students" ON students FOR ALL USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

    -- Employee Attendance Policies
    DROP POLICY IF EXISTS "Users manage own attendance" ON attendance_employees;
    DROP POLICY IF EXISTS "Admins viewed all employee attendance" ON attendance_employees;
    
    CREATE POLICY "Users manage own attendance" ON attendance_employees FOR ALL USING (auth.uid() = user_id);
    CREATE POLICY "Admins viewed all employee attendance" ON attendance_employees FOR SELECT USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
    );

    -- Student Attendance Policies
    DROP POLICY IF EXISTS "Admin and Teachers manage student attendance" ON attendance_students;
    
    CREATE POLICY "Admin and Teachers manage student attendance" ON attendance_students FOR ALL USING (
      EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'guru'))
    );
END $$;

-- 6. Trigger for Auto Profile Creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    new.id, 
    new.email, 
    new.raw_user_meta_data->>'full_name', 
    COALESCE(new.raw_user_meta_data->>'role', 'staff')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

