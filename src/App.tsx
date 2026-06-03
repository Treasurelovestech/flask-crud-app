import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  GraduationCap, 
  Award, 
  Calendar, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  X, 
  Check, 
  AlertCircle, 
  Sparkles, 
  FileText, 
  Phone, 
  Mail, 
  Hash, 
  Clock, 
  UserPlus, 
  RotateCcw,
  BookOpen,
  ArrowUpDown,
  BookMarked,
  LogOut,
  Lock,
  Shield,
  User,
  Settings,
  Activity,
  Download,
  ArrowLeft,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, StudentFilters, AcademicStats, StudentStatus, Activity as AppActivity } from './types';
import { INITIAL_STUDENTS, MAJORS_LIST, AVATAR_COLORS } from './data';
import StudentDetailDrawer from './components/StudentDetailDrawer';
import { ActivityLogDrawer, MyProfileModal, EditProfileModal, SettingsModal } from './components/SystemViews';
import { DashboardView } from './components/DashboardView';
import { StudentListView } from './components/StudentListView';

export default function App() {
  // Navigation & View Mode State
  const [currentView, setCurrentView] = useState<'dashboard' | 'list'>('dashboard');
  
  // Database States
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  
  // Authentication states
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: 'admin@unilag.edu.ng', password: 'password' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'Academic Advisor' });
  const [authError, setAuthError] = useState('');

  // UI Panels / Drawers Control
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editTargetStudent, setEditTargetStudent] = useState<Student | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  
  // Custom Modals and Dropdowns
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isActivityLogOpen, setIsActivityLogOpen] = useState(false);
  const [isMyProfileOpen, setIsMyProfileOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [sysTheme, setSysTheme] = useState<'light' | 'dark'>('light');

  // Edit profile form state
  const [editProfileForm, setEditProfileForm] = useState({ name: '', role: '' });
  
  // Registrar Activity logs state
  const [activities, setActivities] = useState<AppActivity[]>([]);

  // Interactive Toast State
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type: 'success' | 'info' | 'error' }>>([]);
  
  // Search & Filter Settings state
  const [filters, setFilters] = useState<StudentFilters>({
    search: '',
    major: '',
    status: '',
    level: 'all',
    gpaRange: 'all',
    attendanceRange: 'all',
    sortBy: 'lastName',
    sortOrder: 'asc'
  });

  // New/Edit Student Form state variables
  const [formFields, setFormFields] = useState({
    firstName: '',
    lastName: '',
    rollNumber: '',
    email: '',
    phone: '',
    age: '',
    major: MAJORS_LIST[0],
    gpa: '',
    status: 'Active' as StudentStatus,
    attendance: '90',
    notes: '',
    level: '100'
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Load students from database API
  const refreshStudentsFromAPI = async () => {
    try {
      const response = await fetch('/api/students');
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      }
    } catch (e) {
      console.error("Failed to load students registry from database", e);
    }
  };

  // Load activity logs from database API
  const refreshActivitiesFromAPI = async () => {
    try {
      const response = await fetch('/api/activities');
      if (response.ok) {
        const data = await response.json();
        setActivities(data);
      }
    } catch (e) {
      console.error("Failed to load operational logs from database", e);
    }
  };

  // Central log generator function (used for client-triggered events like custom CSV export)
  const logActivity = async (action: AppActivity['action'], details: string) => {
    try {
      const response = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, details })
      });
      if (response.ok) {
        refreshActivitiesFromAPI();
      }
    } catch (e) {
      console.error("Operational log registration failure", e);
    }
  };

  // 1. Initial State Hydrator - Synchronizes with SQLite database via API
  useEffect(() => {
    try {
      // Seed pre-enrolled user accounts list
      const existingAccounts = localStorage.getItem('users_list_db');
      if (!existingAccounts) {
        const seedUsers = [
          { name: 'Dr. Joseph Adebayo', email: 'admin@unilag.edu.ng', password: 'password', role: 'Head Academic Registrar' }
        ];
        localStorage.setItem('users_list_db', JSON.stringify(seedUsers));
      }

      // Restore active user session
      const activeSession = localStorage.getItem('active_user_session');
      if (activeSession) {
        const parsed = JSON.parse(activeSession);
        setCurrentUser(parsed);
        setEditProfileForm({ name: parsed.name, role: parsed.role });
      }

      // Load active database datasets from backend API
      refreshStudentsFromAPI();
      refreshActivitiesFromAPI();

      // Restore system theme
      const savedTheme = localStorage.getItem('sys_theme') as 'light' | 'dark';
      if (savedTheme === 'dark') {
        setSysTheme('dark');
        document.documentElement.classList.add('dark');
      } else {
        setSysTheme('light');
        document.documentElement.classList.remove('dark');
      }

    } catch (e) {
      console.error("Local database retrieval failure, fallback to presets", e);
    }
  }, []);

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const accountsStr = localStorage.getItem('users_list_db') || '[]';
      const accounts = JSON.parse(accountsStr);
      const matched = accounts.find((a: any) => a.email.toLowerCase() === loginForm.email.toLowerCase().trim() && a.password === loginForm.password);
      
      if (matched) {
        const sessionUser = { name: matched.name, email: matched.email, role: matched.role };
        setCurrentUser(sessionUser);
        localStorage.setItem('active_user_session', JSON.stringify(sessionUser));
        triggerToast(`Welcome back, ${matched.name}! Dynamic registry loaded.`, 'success');
      } else {
        setAuthError('Authentication failed. Please verify credentials or register a registration administrator.');
        triggerToast('Access denied.', 'error');
      }
    } catch (err) {
      setAuthError('External registry validation server timed out.');
    }
  };

  // Register handler
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    
    if (!registerForm.name.trim() || !registerForm.email.trim() || !registerForm.password) {
      setAuthError('Registry credentials can not be empty.');
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      setAuthError('Passwords do not match. Check confirm field.');
      return;
    }
    if (registerForm.password.length < 4) {
      setAuthError('Security protocols require at least 4 text characters.');
      return;
    }

    try {
      const accountsStr = localStorage.getItem('users_list_db') || '[]';
      const accounts = JSON.parse(accountsStr);
      
      const alreadyExists = accounts.some((a: any) => a.email.toLowerCase() === registerForm.email.toLowerCase().trim());
      if (alreadyExists) {
        setAuthError('An administrator is already registered with this university email.');
        return;
      }

      const newAccount = {
        name: registerForm.name.trim(),
        email: registerForm.email.trim().toLowerCase(),
        password: registerForm.password,
        role: registerForm.role
      };

      const updatedAccounts = [...accounts, newAccount];
      localStorage.setItem('users_list_db', JSON.stringify(updatedAccounts));

      // Auto login user after sign up
      const sessionUser = { name: newAccount.name, email: newAccount.email, role: newAccount.role };
      setCurrentUser(sessionUser);
      localStorage.setItem('active_user_session', JSON.stringify(sessionUser));
      
      triggerToast(`Account registered and logged in: ${newAccount.name}`, 'success');
      setIsRegisterMode(false);
      setRegisterForm({ name: '', email: '', password: '', confirmPassword: '', role: 'Academic Advisor' });
    } catch (err) {
      setAuthError('Error submitting registry log.');
    }
  };

  // Sign out handler
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('active_user_session');
    triggerToast('Logged out successfully. Secure registry database locked.', 'info');
  };

  // Export entire student registry matrix as CSV
  const handleExportRegistry = () => {
    try {
      const headers = ['ID', 'Roll Number', 'First Name', 'Last Name', 'Email', 'Phone', 'Age', 'Course of Study', 'GPA', 'Status', 'Enrollment Date', 'Attendance %', 'Level'];
      const rows = students.map(s => [
        s.id,
        s.rollNumber,
        s.firstName,
        s.lastName,
        s.email,
        s.phone,
        s.age,
        s.major,
        s.gpa,
        s.status,
        s.enrollmentDate,
        s.attendance,
        s.level
      ]);
      
      const csvLines = [
        headers.join(','),
        ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))
      ];
      
      const csvStr = csvLines.join('\n');
      const blob = new Blob([csvStr], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `unilag_edutrack_registry_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      triggerToast("Registry matrix successfully exported to CSV.", "success");
      logActivity("Record Exported", `All ${students.length} level cohort directories exported as dynamic archive package.`);
    } catch (e) {
      triggerToast("Failed to export registry status.", "error");
    }
  };

  // 2. Local database state synchronizer
  const saveToDatabase = (updatedList: Student[]) => {
    setStudents(updatedList);
    try {
      localStorage.setItem('students_dashboard_db', JSON.stringify(updatedList));
    } catch (e) {
      console.error("Local database persist failure", e);
    }
  };

  // 3. Custom toast generator
  const triggerToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // 4. Computation of Dynamic Academic Statistics
  const statistics: AcademicStats = useMemo(() => {
    if (students.length === 0) {
      return { totalStudents: 0, activeCount: 0, averageGpa: 0, averageAttendance: 0 };
    }
    const total = students.length;
    const active = students.filter(s => s.status === 'Active').length;
    
    const sumGpa = students.reduce((acc, s) => acc + s.gpa, 0);
    const avgGpa = parseFloat((sumGpa / total).toFixed(2));
    
    const sumAttendance = students.reduce((acc, s) => acc + s.attendance, 0);
    const avgAttendance = Math.round(sumAttendance / total);

    return {
      totalStudents: total,
      activeCount: active,
      averageGpa: avgGpa,
      averageAttendance: avgAttendance
    };
  }, [students]);

  // Compute level stats for cohort navigation summary
  const levelStats = useMemo(() => {
    return [100, 200, 300, 400].reduce((acc, lvl) => {
      const lvlStudents = students.filter(s => s.level === lvl);
      acc[lvl] = {
        total: lvlStudents.length,
        active: lvlStudents.filter(s => s.status === 'Active').length,
        suspended: lvlStudents.filter(s => s.status === 'Suspended').length,
        graduated: lvlStudents.filter(s => s.status === 'Graduated').length,
      };
      return acc;
    }, {} as Record<number, { total: number; active: number; suspended: number; graduated: number }>);
  }, [students]);

  // Compute recent registrations (latest 5 based on enrollment date)
  const recentRegistrations = useMemo(() => {
    return [...students]
      .sort((a, b) => b.enrollmentDate.localeCompare(a.enrollmentDate))
      .slice(0, 5);
  }, [students]);

  // 5. Filter & Sort Logic Pipeline
  const filteredAndSortedStudents = useMemo(() => {
    let result = [...students];

    // LIVE FUZZY SEARCH (Hits on fields: Name, Roll Number, Email, Department)
    if (filters.search.trim()) {
      const query = filters.search.toLowerCase().trim();
      result = result.filter(s => 
        s.firstName.toLowerCase().includes(query) ||
        s.lastName.toLowerCase().includes(query) ||
        `${s.firstName} ${s.lastName}`.toLowerCase().includes(query) ||
        s.rollNumber.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query) ||
        s.major.toLowerCase().includes(query)
      );
    }

    // MAJOR ACADEMIC FILTER
    if (filters.major) {
      result = result.filter(s => s.major === filters.major);
    }

    // SYSTEM STATUS FILTER
    if (filters.status) {
      result = result.filter(s => s.status === filters.status);
    }

    // COHORT LEVEL FILTER
    if (filters.level !== 'all') {
      result = result.filter(s => s.level === filters.level);
    }

    // PERFORMANCE / GPA SEGMENTS
    if (filters.gpaRange !== 'all') {
      if (filters.gpaRange === 'high') {
        result = result.filter(s => s.gpa >= 3.5);
      } else if (filters.gpaRange === 'mid') {
        result = result.filter(s => s.gpa >= 2.5 && s.gpa < 3.5);
      } else if (filters.gpaRange === 'low') {
        result = result.filter(s => s.gpa < 2.5);
      }
    }

    // LECTURE ATTENDANCE FILTER
    if (filters.attendanceRange !== 'all') {
      if (filters.attendanceRange === 'high') {
        result = result.filter(s => s.attendance >= 95);
      } else if (filters.attendanceRange === 'mid') {
        result = result.filter(s => s.attendance >= 75 && s.attendance < 95);
      } else if (filters.attendanceRange === 'low') {
        result = result.filter(s => s.attendance < 75);
      }
    }

    // MULTI-METRIC SORT
    result.sort((a, b) => {
      let comparison = 0;
      const key = filters.sortBy;

      if (key === 'lastName') {
        comparison = a.lastName.localeCompare(b.lastName);
      } else if (key === 'gpa') {
        comparison = a.gpa - b.gpa;
      } else if (key === 'attendance') {
        comparison = a.attendance - b.attendance;
      } else if (key === 'rollNumber') {
        comparison = a.rollNumber.localeCompare(b.rollNumber);
      } else if (key === 'enrollmentDate') {
        comparison = a.enrollmentDate.localeCompare(b.enrollmentDate);
      } else if (key === 'level') {
        comparison = a.level - b.level;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [students, filters]);

  // 6. Form helper: initiate additions
  const openAddMode = () => {
    // Generate intelligent Roll Number helper suggestion
    const tempCount = students.length + 101;
    const suggestedRoll = `CS-2026-${tempCount}`;
    
    setEditTargetStudent(null);
    setFormFields({
      firstName: '',
      lastName: '',
      rollNumber: suggestedRoll,
      email: '',
      phone: '',
      age: '20',
      major: MAJORS_LIST[0],
      gpa: '3.50',
      status: 'Active',
      attendance: '92',
      notes: '',
      level: '100'
    });
    setFormErrors({});
    setIsAddEditOpen(true);
  };

  // 7. Form helper: initiate updates
  const openEditMode = (student: Student, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); // Avoid triggering full details popup modal
    setEditTargetStudent(student);
    setFormFields({
      firstName: student.firstName,
      lastName: student.lastName,
      rollNumber: student.rollNumber,
      email: student.email,
      phone: student.phone,
      age: String(student.age),
      major: student.major,
      gpa: String(student.gpa),
      status: student.status,
      attendance: String(student.attendance),
      notes: student.notes || '',
      level: String(student.level || 100)
    });
    setFormErrors({});
    setIsAddEditOpen(true);
  };

  // 8. Delete Operation Handler - Triggers the Elegant Custom Confirmation Modal
  const handleDeleteStudent = (student: Student, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); // Stop details peek drawer from showing up
    setStudentToDelete(student);
  };

  const confirmDeleteStudent = async () => {
    if (!studentToDelete) return;
    try {
      const response = await fetch(`/api/students/${studentToDelete.id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        triggerToast(`Successfully deleted student file for ${studentToDelete.firstName} ${studentToDelete.lastName}`, 'info');
        refreshStudentsFromAPI();
        refreshActivitiesFromAPI();
        if (selectedStudent?.id === studentToDelete.id) {
          setIsDetailOpen(false);
        }
      } else {
        const errData = await response.json();
        triggerToast(`Failed to delete student: ${errData.error || 'Server error'}`, 'error');
      }
    } catch (err) {
      triggerToast("Failed to connect to registrar deletion server.", 'error');
    }
    setStudentToDelete(null);
  };

  // 9. Client Form Validator
  const validateForm = (): boolean => {
    const errorLog: Record<string, string> = {};
    
    if (!formFields.firstName.trim()) errorLog.firstName = "First Name is required.";
    if (!formFields.lastName.trim()) errorLog.lastName = "Last Name is required.";
    
    // Check Roll Number availability
    if (!formFields.rollNumber.trim()) {
      errorLog.rollNumber = "Roll Identification Code is required.";
    } else {
      const rollDup = students.some(s => 
        s.rollNumber.toLowerCase() === formFields.rollNumber.trim().toLowerCase() && 
        (!editTargetStudent || s.id !== editTargetStudent.id)
      );
      if (rollDup) {
        errorLog.rollNumber = "This Roll Number is already registered with another student.";
      }
    }

    // Email Pattern check
    const emailStr = formFields.email.trim();
    if (!emailStr) {
      errorLog.email = "Academic Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr)) {
      errorLog.email = "Please specify a valid email address.";
    } else {
      const emailDup = students.some(s => 
        s.email.toLowerCase() === emailStr.toLowerCase() && 
        (!editTargetStudent || s.id !== editTargetStudent.id)
      );
      if (emailDup) {
        errorLog.email = "This email is registered to another student file.";
      }
    }

    // Phone checks
    if (!formFields.phone.trim()) {
      errorLog.phone = "Active Contact Number is required.";
    }

    // Age constraints
    const numericAge = parseInt(formFields.age);
    if (!formFields.age || isNaN(numericAge) || numericAge < 16 || numericAge > 90) {
      errorLog.age = "Student Age must be a reasonable number between 16 and 90.";
    }

    // GPA constraints
    const numericGpa = parseFloat(formFields.gpa);
    if (formFields.gpa === '' || isNaN(numericGpa) || numericGpa < 0.0 || numericGpa > 4.00) {
      errorLog.gpa = "Current cumulative GPA must stand firmly between 0.00 and 4.00.";
    }

    // Attendance bounds
    const numericAttendance = parseInt(formFields.attendance);
    if (formFields.attendance === '' || isNaN(numericAttendance) || numericAttendance < 0 || numericAttendance > 100) {
      errorLog.attendance = "Attendance rate must fall under a percentage between 0 and 100.";
    }

    setFormErrors(errorLog);
    return Object.keys(errorLog).length === 0;
  };

  // 10. Form submission processor for both Create & Update actions
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      triggerToast("Please resolve validation errors highlighted in the portal.", "error");
      return;
    }

    if (editTargetStudent) {
      // Perform Update API call
      const payload = {
        firstName: formFields.firstName.trim(),
        lastName: formFields.lastName.trim(),
        rollNumber: formFields.rollNumber.toUpperCase().trim(),
        email: formFields.email.trim(),
        phone: formFields.phone.trim(),
        age: parseInt(formFields.age),
        major: formFields.major,
        gpa: parseFloat(parseFloat(formFields.gpa).toFixed(2)),
        status: formFields.status,
        attendance: Math.round(parseFloat(formFields.attendance)),
        notes: formFields.notes.trim(),
        level: parseInt(formFields.level || '100')
      };

      try {
        const response = await fetch(`/api/students/${editTargetStudent.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          triggerToast(`Successfully updated files for ${payload.firstName} ${payload.lastName}`, 'success');
          refreshStudentsFromAPI();
          refreshActivitiesFromAPI();
          
          if (selectedStudent?.id === editTargetStudent.id) {
            setSelectedStudent(prev => prev ? { ...prev, ...payload } as Student : null);
          }
        } else {
          const errData = await response.json();
          triggerToast(`Failed to update student: ${errData.error || 'Server error'}`, 'error');
        }
      } catch (err) {
        triggerToast("Failed to connect to registrar update server.", 'error');
      }

    } else {
      // Perform Create API call
      const randomColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
      const payload = {
        firstName: formFields.firstName.trim(),
        lastName: formFields.lastName.trim(),
        rollNumber: formFields.rollNumber.toUpperCase().trim(),
        email: formFields.email.trim(),
        phone: formFields.phone.trim(),
        age: parseInt(formFields.age),
        major: formFields.major,
        gpa: parseFloat(parseFloat(formFields.gpa).toFixed(2)),
        status: formFields.status,
        attendance: Math.round(parseFloat(formFields.attendance)),
        notes: formFields.notes.trim(),
        level: parseInt(formFields.level || '100'),
        avatarColor: randomColor
      };

      try {
        const response = await fetch('/api/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (response.ok) {
          triggerToast(`Registered new student profile: ${payload.firstName} ${payload.lastName}`, 'success');
          refreshStudentsFromAPI();
          refreshActivitiesFromAPI();
        } else {
          const errData = await response.json();
          triggerToast(`Failed to create student: ${errData.error || 'Server error'}`, 'error');
        }
      } catch (err) {
        triggerToast("Failed to connect to enrollment server.", 'error');
      }
    }

    setIsAddEditOpen(false);
  };

  // Reset filter settings handler
  const handleResetFilters = () => {
    setFilters({
      search: '',
      major: '',
      status: '',
      level: 'all',
      gpaRange: 'all',
      attendanceRange: 'all',
      sortBy: 'lastName',
      sortOrder: 'asc'
    });
    triggerToast("Filters successfully reverted to default cohort directory views.", "info");
  };

  // Status visual badge formatting
  const getStatusBadge = (status: StudentStatus) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20';
      case 'Suspended':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20';
      case 'Graduated':
        return 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  // GPA color status code indicator
  const getGpaColorClass = (gpa: number) => {
    if (gpa >= 3.6) return 'text-violet-600 dark:text-violet-400 font-bold';
    if (gpa >= 3.0) return 'text-emerald-600 dark:text-emerald-400 font-semibold';
    if (gpa >= 2.0) return 'text-amber-600 dark:text-amber-400';
    return 'text-rose-600 dark:text-rose-400 font-bold';
  };

  // Attendance meter indicator styling
  const getAttendanceBarClass = (rate: number) => {
    if (rate >= 90) return 'bg-emerald-500';
    if (rate >= 75) return 'bg-blue-500';
    if (rate >= 60) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  // If not authenticated, return the beautiful registration and login portal
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 selection:bg-emerald-500/30 selection:text-emerald-300 font-sans antialiased relative overflow-hidden animate-fade-in">
        {/* Animated Ambient Accents */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="absolute top-5 right-5 pointer-events-none">
          {/* Toast overlay inside authorization screen */}
          <div className="flex flex-col gap-2 max-w-sm w-full pointer-events-auto">
            <AnimatePresence>
              {toasts.map(t => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className={`p-4 rounded-xl shadow-lg border flex items-start gap-3 bg-slate-900 pointer-events-auto ${
                    t.type === 'success' ? 'border-emerald-500/30' : 
                    t.type === 'error' ? 'border-rose-500/30' : 'border-blue-500/30'
                  }`}
                >
                  <div className="mt-0.5">
                    {t.type === 'success' && <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400"><Check size={16} /></div>}
                    {t.type === 'error' && <div className="p-1 rounded-full bg-rose-500/20 text-rose-500"><AlertCircle size={16} /></div>}
                    {t.type === 'info' && <div className="p-1 rounded-full bg-blue-500/20 text-blue-500"><Sparkles size={16} /></div>}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-200">{t.message}</p>
                  </div>
                  <button onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))} className="text-slate-450 hover:text-slate-200 cursor-pointer">
                    <X size={14} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full bg-slate-950/40 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl relative z-10"
        >
          {/* Logo Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-3.5 bg-gradient-to-tr from-indigo-600 to-emerald-650 text-white rounded-2xl shadow-xl shadow-indigo-600/10 mb-4">
              <GraduationCap size={36} className="animate-pulse" />
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              EduTrack
            </h2>
            <p className="text-slate-400 text-xs mt-1.5 max-w-xs leading-relaxed">
              Nigerian Higher Education Institution Registry Portal<br />
              <span className="text-[10px] text-slate-500 font-mono">University of Lagos Node</span>
            </p>
          </div>

          <div className="bg-slate-900/50 p-1.5 rounded-xl border border-slate-800 mb-6 flex gap-1">
            <button
              onClick={() => { setIsRegisterMode(false); setAuthError(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${!isRegisterMode ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Portal Log In
            </button>
            <button
              onClick={() => { setIsRegisterMode(true); setAuthError(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${isRegisterMode ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Enroll Registrar
            </button>
          </div>

          {authError && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex gap-2 items-start"
            >
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>{authError}</span>
            </motion.div>
          )}

          {!isRegisterMode ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Registry Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="email"
                    required
                    value={loginForm.email}
                    onChange={e => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all placeholder:text-slate-600"
                    placeholder="registrar@unilag.edu.ng"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Access PIN / Password</label>
                  <span 
                    className="text-[10px] text-indigo-400 cursor-pointer hover:underline" 
                    onClick={() => triggerToast("Use the pre-enrolled admin account details below, or register any new registration advisor on this node.", "info")}
                  >
                    Bypass PIN?
                  </span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={e => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all placeholder:text-slate-600"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 mt-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm rounded-xl transition duration-150 shadow-lg shadow-indigo-600/10 cursor-pointer"
              >
                Authenticate Registrar
              </button>

              <div className="mt-4 pt-4 border-t border-slate-800/60 text-center text-[11px] text-slate-505">
                <p>Pre-enrolled Credentials:</p>
                <p className="font-mono text-slate-400 mt-1 select-all bg-slate-900 py-1 px-2.5 rounded inline-block">email: <strong className="text-white">admin@unilag.edu.ng</strong> • password: <strong className="text-white">password</strong></p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Registrar Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="text"
                    required
                    value={registerForm.name}
                    onChange={e => setRegisterForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all placeholder:text-slate-600"
                    placeholder="Dr. Ngozi Eze"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">University Registry Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input
                    type="email"
                    required
                    value={registerForm.email}
                    onChange={e => setRegisterForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all placeholder:text-slate-600"
                    placeholder="n.eze@unilag.edu.ng"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Administration Role</label>
                <select
                  value={registerForm.role}
                  onChange={e => setRegisterForm(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all cursor-pointer text-slate-200"
                >
                  <option value="Academic Advisor">Academic Advisor</option>
                  <option value="Department Coordinator">Department Coordinator</option>
                  <option value="Hostel Registrar">Hostel Registrar</option>
                  <option value="Head Academic Registrar">Head Academic Registrar</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Access PIN</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-505" size={16} />
                    <input
                      type="password"
                      required
                      value={registerForm.password}
                      onChange={e => setRegisterForm(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all placeholder:text-slate-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Confirm PIN</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-505" size={16} />
                    <input
                      type="password"
                      required
                      value={registerForm.confirmPassword}
                      onChange={e => setRegisterForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all placeholder:text-slate-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 mt-2 bg-gradient-to-r from-emerald-600 to-indigo-650 hover:from-emerald-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl transition duration-150 shadow-lg shadow-emerald-600/10 cursor-pointer"
              >
                Enroll & Authenticate
              </button>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 font-sans antialiased pb-12 animate-fade-in">
      {/* Toast Alert Notification Elements overlay */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`p-4 rounded-xl shadow-lg border flex items-start gap-3 bg-white dark:bg-slate-900 pointer-events-auto ${
                t.type === 'success' ? 'border-emerald-500/30' : 
                t.type === 'error' ? 'border-rose-500/30' : 'border-blue-500/30'
              }`}
            >
              <div className="mt-0.5">
                {t.type === 'success' && <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"><Check size={16} /></div>}
                {t.type === 'error' && <div className="p-1 rounded-full bg-rose-500/20 text-rose-500"><AlertCircle size={16} /></div>}
                {t.type === 'info' && <div className="p-1 rounded-full bg-blue-500/20 text-blue-500"><Sparkles size={16} /></div>}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{t.message}</p>
              </div>
              <button onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Header Banner */}
      <header className="bg-white border-b border-slate-205 dark:bg-slate-900 dark:border-slate-800 transition-colors sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center bg-white dark:bg-slate-900">
          
          {/* Top Left: Profile Avatar with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileMenuOpen(prev => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border border-slate-200/50 dark:border-slate-800 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-indigo-650 text-white font-extrabold flex items-center justify-center text-xs uppercase shadow-sm">
                {currentUser?.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden sm:block text-left">
                <span className="block text-xs font-bold text-slate-800 dark:text-slate-105 leading-tight">{currentUser?.name}</span>
                <span className="block text-[10px] text-slate-400 font-bold leading-none mt-0.5">{currentUser?.role}</span>
              </div>
              <ChevronDown size={14} className={`text-slate-400 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Profile Dropdown Menu */}
            {isProfileMenuOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setIsProfileMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute left-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl shadow-xl z-40 py-2 text-left"
                >
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Registrar Authority</span>
                    <span className="text-xs font-bold text-slate-705 dark:text-slate-200 block mt-0.5 truncate">{currentUser?.email}</span>
                  </div>

                  <button
                    onClick={() => { setIsMyProfileOpen(true); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 transition cursor-pointer"
                  >
                    <User size={13} className="text-indigo-500" />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => { 
                      setEditProfileForm({ name: currentUser?.name || '', role: currentUser?.role || 'Academic Registrar' });
                      setIsEditProfileOpen(true); 
                      setIsProfileMenuOpen(false); 
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Edit3 size={13} className="text-emerald-500" />
                    <span>Edit Profile</span>
                  </button>

                  <button
                    onClick={() => { setIsSettingsOpen(true); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Settings size={13} className="text-amber-500" />
                    <span>Settings</span>
                  </button>

                  <button
                    onClick={() => { setIsActivityLogOpen(true); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 transition cursor-pointer"
                  >
                    <Activity size={13} className="text-cyan-500" />
                    <span>Activity Log</span>
                  </button>

                  <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                  <button
                    onClick={() => { handleLogout(); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-xs font-semibold text-rose-600 dark:text-rose-450 flex items-center gap-2 transition cursor-pointer"
                  >
                    <LogOut size={13} />
                    <span>Logout</span>
                  </button>
                </motion.div>
              </>
            )}
          </div>

          {/* Logo Name Center */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
            <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <GraduationCap size={18} />
            </div>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">EduTrack</span>
          </div>

          {/* Top Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportRegistry}
              className="py-1.5 px-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl border border-slate-200/50 dark:border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
              title="Export registry matrix"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Export Status</span>
            </button>
            <button
              onClick={openAddMode}
              className="py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              <Plus size={14} />
              <span>Enroll Scholar</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Workspace switched between Dashboard View and Student List View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {currentView === 'dashboard' ? (
          <DashboardView
            currentUser={currentUser}
            students={students}
            statistics={statistics}
            recentRegistrations={recentRegistrations}
            setFilters={setFilters}
            setCurrentView={setCurrentView}
            openAddMode={openAddMode}
            setSelectedStudent={setSelectedStudent}
            setIsDetailOpen={setIsDetailOpen}
          />
        ) : (
          <StudentListView
            students={students}
            filteredAndSortedStudents={filteredAndSortedStudents}
            filters={filters}
            setFilters={setFilters}
            setCurrentView={setCurrentView}
            handleResetFilters={handleResetFilters}
            getStatusBadge={getStatusBadge}
            getGpaColorClass={getGpaColorClass}
            getAttendanceBarClass={getAttendanceBarClass}
            setSelectedStudent={setSelectedStudent}
            setIsDetailOpen={setIsDetailOpen}
            openEditMode={openEditMode}
            handleDeleteStudent={handleDeleteStudent}
            majorsList={MAJORS_LIST}
          />
        )}
      </main>

      {/* Legacy inline dashboard details container wrapped to avoid DOM inclusion */}
      <div className="hidden">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Dynamic Bento Box Metrics summary row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all hover:border-indigo-500/30">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider text-uppercase block">
                TOTAL STUDENTS
              </span>
              <div className="p-1.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Users size={18} />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {statistics.totalStudents}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Active matriculated entries
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all hover:border-emerald-500/30">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider text-uppercase block">
                ACTIVE SCHOLARS
              </span>
              <div className="p-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                <Check size={18} />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {statistics.activeCount}
            </div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold animate-pulse">
                {statistics.totalStudents > 0 ? Math.round((statistics.activeCount / statistics.totalStudents) * 100) : 0}%
              </span>
              <span>of total registry list</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all hover:border-violet-500/30">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider text-uppercase block">
                AVERAGE GPA
              </span>
              <div className="p-1.5 rounded-xl bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400">
                <Award size={18} />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {statistics.averageGpa} <span className="text-xs text-slate-400 font-normal">/ 4.00</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Target institutional goal: 3.20
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all hover:border-amber-500/30">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider text-uppercase block">
                ATTENDANCE RATE
              </span>
              <div className="p-1.5 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                <Clock size={18} />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {statistics.averageAttendance}%
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Daily lecture compliance index
            </div>
          </div>

        </div>

        {/* Level Cohort Navigation Console */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <BookOpen size={14} className="text-indigo-500" />
              <span>Cohort Level Directory Navigator</span>
            </h2>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 rounded-full font-bold">
              Multi-Level Console
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* "All Levels" Trigger Tab */}
            <button
              onClick={() => setFilters(prev => ({ ...prev, level: 'all' }))}
              className={`text-left p-4.5 rounded-2xl border transition-all duration-250 cursor-pointer relative overflow-hidden ${
                filters.level === 'all'
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-indigo-500 shadow-lg shadow-indigo-600/15'
                  : 'bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-indigo-500/35 hover:shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2.5 rounded-xl ${filters.level === 'all' ? 'bg-white/15 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-550'}`}>
                  <Users size={18} />
                </div>
                <div className={`px-2 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider ${filters.level === 'all' ? 'bg-white/20 text-white animate-pulse' : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'}`}>
                  All Classes
                </div>
              </div>
              <h3 className="text-sm font-bold tracking-tight">All Levels</h3>
              <p className={`text-[10.5px] mt-0.5 font-medium ${filters.level === 'all' ? 'text-indigo-100/90' : 'text-slate-400 dark:text-slate-500'}`}>
                Complete Institutional Roster
              </p>
              
              <div className={`mt-4 pt-3 border-t text-[10.5px] flex items-center justify-between ${filters.level === 'all' ? 'border-white/10 text-indigo-150' : 'border-slate-100 dark:border-slate-800/80 text-slate-400'}`}>
                <span>Registered Students</span>
                <span className="font-bold">{students.length} Entries</span>
              </div>
            </button>

            {/* 100 Level Cohort Tab */}
            <button
              onClick={() => setFilters(prev => ({ ...prev, level: 100 }))}
              className={`text-left p-4.5 rounded-2xl border transition-all duration-250 cursor-pointer relative overflow-hidden ${
                filters.level === 100
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-indigo-500 shadow-lg shadow-indigo-600/15'
                  : 'bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-indigo-500/35 hover:shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2.5 rounded-xl ${filters.level === 100 ? 'bg-white/15 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-400'}`}>
                  <BookOpen size={18} />
                </div>
                <div className={`px-2.5 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider ${filters.level === 100 ? 'bg-white/20 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400'}`}>
                  Freshman
                </div>
              </div>
              <h3 className="text-sm font-bold tracking-tight">100 Level</h3>
              <p className={`text-[10.5px] mt-0.5 font-medium ${filters.level === 100 ? 'text-indigo-100/95' : 'text-slate-400 dark:text-slate-500'}`}>
                First Year Cohort
              </p>
              
              <div className={`mt-4 pt-3 border-t text-[10.5px] space-y-1 ${filters.level === 100 ? 'border-white/10 text-indigo-150' : 'border-slate-100 dark:border-slate-800/80 text-slate-400'}`}>
                <div className="flex justify-between">
                  <span>Active Scholars:</span>
                  <span className="font-bold">{levelStats[100]?.active || 0}</span>
                </div>
                <div className="flex justify-between text-[9.5px] opacity-80">
                  <span>Suspended:</span>
                  <span>{levelStats[100]?.suspended || 0}</span>
                </div>
              </div>
            </button>

            {/* 200 Level Cohort Tab */}
            <button
              onClick={() => setFilters(prev => ({ ...prev, level: 200 }))}
              className={`text-left p-4.5 rounded-2xl border transition-all duration-250 cursor-pointer relative overflow-hidden ${
                filters.level === 200
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-indigo-500 shadow-lg shadow-indigo-600/15'
                  : 'bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-indigo-500/35 hover:shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2.5 rounded-xl ${filters.level === 200 ? 'bg-white/15 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-400'}`}>
                  <BookMarked size={18} />
                </div>
                <div className={`px-2.5 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider ${filters.level === 200 ? 'bg-white/20 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400'}`}>
                  Sophomore
                </div>
              </div>
              <h3 className="text-sm font-bold tracking-tight">200 Level</h3>
              <p className={`text-[10.5px] mt-0.5 font-medium ${filters.level === 200 ? 'text-indigo-100/95' : 'text-slate-400 dark:text-slate-500'}`}>
                Second Year Cohort
              </p>
              
              <div className={`mt-4 pt-3 border-t text-[10.5px] space-y-1 ${filters.level === 200 ? 'border-white/10 text-indigo-150' : 'border-slate-100 dark:border-slate-800/80 text-slate-400'}`}>
                <div className="flex justify-between">
                  <span>Active Scholars:</span>
                  <span className="font-bold">{levelStats[200]?.active || 0}</span>
                </div>
                <div className="flex justify-between text-[9.5px] opacity-80">
                  <span>Suspended:</span>
                  <span>{levelStats[200]?.suspended || 0}</span>
                </div>
              </div>
            </button>

            {/* 300 Level Cohort Tab */}
            <button
              onClick={() => setFilters(prev => ({ ...prev, level: 300 }))}
              className={`text-left p-4.5 rounded-2xl border transition-all duration-250 cursor-pointer relative overflow-hidden ${
                filters.level === 300
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-indigo-500 shadow-lg shadow-indigo-600/15'
                  : 'bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-indigo-500/35 hover:shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2.5 rounded-xl ${filters.level === 300 ? 'bg-white/15 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-400'}`}>
                  <Award size={18} />
                </div>
                <div className={`px-2.5 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider ${filters.level === 300 ? 'bg-white/20 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400'}`}>
                  Junior
                </div>
              </div>
              <h3 className="text-sm font-bold tracking-tight">300 Level</h3>
              <p className={`text-[10.5px] mt-0.5 font-medium ${filters.level === 300 ? 'text-indigo-100/95' : 'text-slate-400 dark:text-slate-500'}`}>
                Third Year Cohort
              </p>
              
              <div className={`mt-4 pt-3 border-t text-[10.5px] space-y-1 ${filters.level === 300 ? 'border-white/10 text-indigo-150' : 'border-slate-100 dark:border-slate-800/80 text-slate-400'}`}>
                <div className="flex justify-between">
                  <span>Active Scholars:</span>
                  <span className="font-bold">{levelStats[300]?.active || 0}</span>
                </div>
                <div className="flex justify-between text-[9.5px] opacity-80">
                  <span>Suspended:</span>
                  <span>{levelStats[300]?.suspended || 0}</span>
                </div>
              </div>
            </button>

            {/* 400 Level Cohort Tab */}
            <button
              onClick={() => setFilters(prev => ({ ...prev, level: 400 }))}
              className={`text-left p-4.5 rounded-2xl border transition-all duration-250 cursor-pointer relative overflow-hidden ${
                filters.level === 400
                  ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-indigo-500 shadow-lg shadow-indigo-600/15'
                  : 'bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-indigo-500/35 hover:shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2.5 rounded-xl ${filters.level === 400 ? 'bg-white/15 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-400'}`}>
                  <GraduationCap size={18} />
                </div>
                <div className={`px-2.5 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider ${filters.level === 400 ? 'bg-white/20 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-950 text-slate-500 dark:text-slate-400'}`}>
                  Senior
                </div>
              </div>
              <h3 className="text-sm font-bold tracking-tight">400 Level</h3>
              <p className={`text-[10.5px] mt-0.5 font-medium ${filters.level === 400 ? 'text-indigo-100/95' : 'text-slate-400 dark:text-slate-500'}`}>
                Graduation Candidates
              </p>
              
              <div className={`mt-4 pt-3 border-t text-[10.5px] space-y-1 ${filters.level === 400 ? 'border-white/10 text-indigo-150' : 'border-slate-100 dark:border-slate-800/80 text-slate-400'}`}>
                <div className="flex justify-between text-[10px]">
                  <span>Active / Graduated:</span>
                  <span className="font-bold">{levelStats[400]?.active || 0} / {levelStats[400]?.graduated || 0}</span>
                </div>
                <div className="flex justify-between text-[9.5px] opacity-80">
                  <span>Suspended:</span>
                  <span>{levelStats[400]?.suspended || 0}</span>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Unified Search, Filtration, Sort Workspace */}
        <section className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 mb-6 transition-all shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Live Fuzzy Name searches */}
            <div className="relative md:col-span-2">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
              <input
                type="text"
                placeholder="Search students by name, email, roll number..."
                value={filters.search}
                onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm placeholder-slate-400 transition-all"
              />
              {filters.search && (
                <button 
                  onClick={() => setFilters(prev => ({ ...prev, search: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Department Dropdowns */}
            <div>
              <div className="relative">
                <select
                  value={filters.major}
                  onChange={e => setFilters(prev => ({ ...prev, major: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all cursor-pointer"
                >
                  <option value="">All Academic Majors</option>
                  {MAJORS_LIST.map(majorOption => (
                    <option key={majorOption} value={majorOption}>{majorOption}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Status Selector dropdown */}
            <div>
              <div className="relative">
                <select
                  value={filters.status}
                  onChange={e => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all cursor-pointer"
                >
                  <option value="">All Enrollment Statuses</option>
                  <option value="Active">Active Scholars</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Graduated">Graduated Alumni</option>
                </select>
              </div>
            </div>

          </div>

          {/* Sub Row: Grade Selectors & Sorting parameters */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-slate-100 dark:border-slate-800/60 mt-4 pt-4 gap-4">
            
            <div className="flex flex-wrap items-center gap-3">
              {/* GPA bracket Filter buttons */}
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl text-xs font-medium border border-slate-200/50 dark:border-slate-800">
                <span className="px-2 text-slate-400 block sm:inline">GPA Grade:</span>
                <button
                  onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'all' }))}
                  className={`px-3 py-1 rounded-lg transition-all ${filters.gpaRange === 'all' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'high' }))}
                  className={`px-3 py-1 rounded-lg transition-all ${filters.gpaRange === 'high' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
                  title="GPA >= 3.50"
                >
                  Honors (3.5+)
                </button>
                <button
                  onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'mid' }))}
                  className={`px-3 py-1 rounded-lg transition-all ${filters.gpaRange === 'mid' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
                  title="GPA 2.50 to 3.49"
                >
                  Satisfactory (2.5-3.5)
                </button>
                <button
                  onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'low' }))}
                  className={`px-3 py-1 rounded-lg transition-all ${filters.gpaRange === 'low' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}`}
                  title="GPA < 2.50"
                >
                  Academic Warning
                </button>
              </div>
            </div>

            {/* Pivot Sorting parameters and order toggle */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">Sort By</span>
                <select
                  value={filters.sortBy}
                  onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  className="px-2.5 py-1.5 border rounded-lg bg-slate-100 border-slate-200 dark:bg-slate-950 dark:border-slate-800 text-xs focus:outline-none transition-all cursor-pointer text-slate-700 dark:text-slate-350"
                >
                  <option value="lastName">Last Name</option>
                  <option value="gpa">Grading GPA</option>
                  <option value="attendance">Attendance Rate</option>
                  <option value="rollNumber">Roll / Student ID</option>
                  <option value="enrollmentDate">Enrollment Date</option>
                </select>
              </div>

              <button
                onClick={() => setFilters(prev => ({ ...prev, sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc' }))}
                className="p-2 border rounded-lg bg-slate-100 border-slate-200 dark:bg-slate-950 dark:border-slate-800 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                title="Toggle sorting direction order"
              >
                <ArrowUpDown size={14} className={filters.sortOrder === 'desc' ? 'rotate-180 transition-transform' : 'transition-transform'} />
              </button>

              {(filters.search || filters.major || filters.status || filters.gpaRange !== 'all') && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1.5 py-1.5 px-3 bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450 border border-rose-200/50 hover:bg-rose-100 rounded-lg text-xs font-medium cursor-pointer"
                  title="Clear all active searching & filtering locks"
                >
                  <RotateCcw size={12} />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

          </div>
        </section>

        {/* Database Content Table layout Workspace */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all shadow-sm">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-left">roll Number</th>
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-left">Student scholar</th>
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-left">academic major</th>
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Gpa score</th>
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-left">daily Attendance</th>
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Enroll status</th>
                  <th className="py-4 px-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredAndSortedStudents.length > 0 ? (
                  filteredAndSortedStudents.map(student => {
                    const initials = `${student.firstName.charAt(0)}${student.lastName.charAt(0)}`;
                    return (
                      <tr 
                        key={student.id}
                        onClick={() => { setSelectedStudent(student); setIsDetailOpen(true); }}
                        className="group hover:bg-slate-50/40 dark:hover:bg-slate-800/10 cursor-pointer transition-colors"
                      >
                        {/* Roll Number */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-450 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 font-medium bg-slate-100 dark:bg-slate-950 px-2 py-1 rounded-md border border-slate-200/40 dark:border-slate-800/50">
                            {student.rollNumber}
                          </span>
                        </td>

                        {/* Name & Avatar Info */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs uppercase shadow-sm ${student.avatarColor}`}>
                              {initials}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {student.lastName}, {student.firstName}
                              </div>
                              <div className="text-xs text-slate-400">
                                {student.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Major / Department & Level badge beneath */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                            {student.major}
                          </div>
                          <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider mt-0.5">
                            {student.level} Level
                          </div>
                        </td>

                        {/* Numeric GPA rating */}
                        <td className="py-4 px-5 text-center whitespace-nowrap text-sm">
                          <span className={`${getGpaColorClass(student.gpa)} bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-200/50 dark:border-slate-800/40`}>
                            {student.gpa.toFixed(2)}
                          </span>
                        </td>

                        {/* Attendance Tracker Visual progress */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="max-w-[120px] w-full">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                {student.attendance}%
                              </span>
                              <span className="text-[9px] text-slate-400 font-medium">
                                {student.attendance >= 90 ? 'High' : student.attendance >= 75 ? 'Standard' : 'Low'}
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-200/10">
                              <div 
                                className={`h-full rounded-full ${getAttendanceBarClass(student.attendance)}`}
                                style={{ width: `${student.attendance}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Status Check badges */}
                        <td className="py-4 px-5 text-center whitespace-nowrap">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(student.status)}`}>
                            {student.status}
                          </span>
                        </td>

                        {/* Action Control Hub */}
                        <td className="py-4 px-5 text-center whitespace-nowrap" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => { setSelectedStudent(student); setIsDetailOpen(true); }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                              title="Show Scholar Academic Biography Details"
                            >
                              <Eye size={15} />
                            </button>
                            <button
                              onClick={(e) => openEditMode(student, e)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                              title="Modify Scholar Records"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              onClick={(e) => handleDeleteStudent(student, e)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-450 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                              title="Erase Scholar Files Permanently"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-12 text-center">
                      <div className="max-w-md mx-auto flex flex-col items-center">
                        <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-950 text-slate-400 mb-3 border border-slate-200 dark:border-slate-800 border-dashed">
                          <Users size={32} />
                        </div>
                        <h3 className="text-md font-bold text-slate-700 dark:text-white">
                          No Student Files Found
                        </h3>
                        <p className="text-sm text-slate-400 mt-1 px-4">
                          We found no records matches. Try loosening filter constraints, modifying your search, or enroll a new scholar profile now.
                        </p>
                        <button
                          onClick={handleResetFilters}
                          className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 transition"
                        >
                          Clear Active Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer of Table stating counts listed */}
          <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-950/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-450 font-medium">
            <span>
              Showing <strong className="text-slate-700 dark:text-white">{filteredAndSortedStudents.length}</strong> of <strong className="text-slate-700 dark:text-white">{students.length}</strong> enrolled student profiles
            </span>
            <span className="text-slate-400">
              LocalStorage Database Mode • Sync Active
            </span>
          </div>

        </div>

      </main>
      </div>

      {/* CREATE & EDIT SCHOLAR FORM PANEL (Slide-in Right Drawer Overlay) */}
      <AnimatePresence>
        {isAddEditOpen && (
          <>
            {/* Backdrop layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddEditOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Sidebar drawer card panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 max-w-lg w-full bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col border-l border-slate-200 dark:border-slate-800"
            >
              {/* Drawer Header block */}
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/20">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                    <UserPlus size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {editTargetStudent ? 'Edit Scholar File' : 'Enroll New Scholar'}
                    </h2>
                    <p className="text-xs text-slate-450 mt-0.5">
                      Ensure file information is compliant with academic board guidelines.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAddEditOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-950/60 transition-all cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Scrollable Content form workspace */}
              <form onSubmit={handleSubmitForm} className="flex-1 overflow-y-auto p-6 space-y-5">
                
                {/* Section: Academic Identity */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-indigo-500/90 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
                    <BookMarked size={12} />
                    <span>Academic Membership Credentials</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        First Name <strong className="text-rose-500">*</strong>
                      </label>
                      <input
                        type="text"
                        required
                        value={formFields.firstName}
                        onChange={e => setFormFields(prev => ({ ...prev, firstName: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.firstName ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                        placeholder="Marcus"
                      />
                      {formErrors.firstName && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.firstName}</span>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Last Name <strong className="text-rose-500">*</strong>
                      </label>
                      <input
                        type="text"
                        required
                        value={formFields.lastName}
                        onChange={e => setFormFields(prev => ({ ...prev, lastName: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.lastName ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                        placeholder="Vance"
                      />
                      {formErrors.lastName && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.lastName}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Roll / Student ID <strong className="text-rose-500">*</strong>
                      </label>
                      <input
                        type="text"
                        required
                        value={formFields.rollNumber}
                        onChange={e => setFormFields(prev => ({ ...prev, rollNumber: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.rollNumber ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                        placeholder="CS-2026-101"
                      />
                      {formErrors.rollNumber && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.rollNumber}</span>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Student Age <strong className="text-rose-500">*</strong>
                      </label>
                      <input
                        type="number"
                        min="16"
                        max="90"
                        required
                        value={formFields.age}
                        onChange={e => setFormFields(prev => ({ ...prev, age: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.age ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                        placeholder="20"
                      />
                      {formErrors.age && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.age}</span>}
                    </div>
                  </div>
                </div>

                {/* Section: Academic Courses & Performance parameters */}
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-xs font-bold text-indigo-500/90 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
                    <BookOpen size={12} />
                    <span>Academic Matrix & Faculty Placement</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      Course of Study
                    </label>
                    <select
                      value={formFields.major}
                      onChange={e => setFormFields(prev => ({ ...prev, major: e.target.value }))}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                    >
                      {MAJORS_LIST.map(mo => (
                        <option key={mo} value={mo}>{mo}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Cumulative GPA <strong className="text-rose-500">*</strong> <span className="font-mono text-slate-400">(0.00-4.00)</span>
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.0"
                        max="4.00"
                        required
                        value={formFields.gpa}
                        onChange={e => setFormFields(prev => ({ ...prev, gpa: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.gpa ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                        placeholder="3.50"
                      />
                      {formErrors.gpa && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.gpa}</span>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Lecture Attendance (%) <strong className="text-rose-500">*</strong> <span className="font-mono text-slate-400">(0-100)</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        required
                        value={formFields.attendance}
                        onChange={e => setFormFields(prev => ({ ...prev, attendance: e.target.value }))}
                        className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.attendance ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                        placeholder="95"
                      />
                      {formErrors.attendance && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.attendance}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Enrollment Status
                      </label>
                      <select
                        value={formFields.status}
                        onChange={e => setFormFields(prev => ({ ...prev, status: e.target.value as StudentStatus }))}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                      >
                        <option value="Active">Active</option>
                        <option value="Suspended">Suspended</option>
                        <option value="Graduated">Graduated</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        Academic Level Class
                      </label>
                      <select
                        value={formFields.level}
                        onChange={e => setFormFields(prev => ({ ...prev, level: e.target.value }))}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
                      >
                        <option value="100">100 Level</option>
                        <option value="200">200 Level</option>
                        <option value="300">300 Level</option>
                        <option value="400">400 Level</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section: Communications Contact info */}
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-xs font-bold text-indigo-500/90 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
                    <Mail size={12} />
                    <span>Communication & Personal Contacts</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      Academic Email Address <strong className="text-rose-500">*</strong>
                    </label>
                    <input
                      type="email"
                      required
                      value={formFields.email}
                      onChange={e => setFormFields(prev => ({ ...prev, email: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.email ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                      placeholder="alex.mercer@academy.org"
                    />
                    {formErrors.email && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.email}</span>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      Active Phone Contact <strong className="text-rose-500">*</strong>
                    </label>
                    <input
                      type="text"
                      required
                      value={formFields.phone}
                      onChange={e => setFormFields(prev => ({ ...prev, phone: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 focus:outline-none focus:ring-2 text-sm focus:ring-indigo-500/20 ${formErrors.phone ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-slate-200 focus:border-indigo-500'}`}
                      placeholder="+1 (555) 234-5678"
                    />
                    {formErrors.phone && <span className="text-[10px] text-rose-500 mt-1 block">{formErrors.phone}</span>}
                  </div>
                </div>

                {/* Section: Academic Advisor Observation log Notes */}
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-xs font-bold text-indigo-500/90 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1">
                    <FileText size={12} />
                    <span>Academic Advisor Logs & Observations</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                      Observations Log (Optional)
                    </label>
                    <textarea
                      value={formFields.notes}
                      onChange={e => setFormFields(prev => ({ ...prev, notes: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 dark:bg-slate-950 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder-slate-400 resize-none"
                      placeholder="Add observations status, awards, academic support notices..."
                    />
                  </div>
                </div>

              </form>

              {/* Drawer Footer controls */}
              <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50 dark:bg-slate-950/20">
                <button
                  type="button"
                  onClick={() => setIsAddEditOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitForm}
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition shadow-sm shadow-indigo-600/10 cursor-pointer"
                >
                  {editTargetStudent ? 'Apply Changes' : 'Confirm Registration'}
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* STUDENT DETAILED ACADEMIC DOSSIER DRAWER */}
      <AnimatePresence>
        {isDetailOpen && selectedStudent && (
          <StudentDetailDrawer
            isOpen={isDetailOpen}
            student={selectedStudent}
            onClose={() => setIsDetailOpen(false)}
            onEdit={(student) => { setIsDetailOpen(false); openEditMode(student); }}
            onDelete={(student) => handleDeleteStudent(student)}
            getStatusBadge={getStatusBadge}
            getAttendanceBarClass={getAttendanceBarClass}
          />
        )}
      </AnimatePresence>

      {/* SYSTEM ACTIVITIES LOG AND DIALOG ENTRIES */}
      <AnimatePresence>
        {isActivityLogOpen && (
          <ActivityLogDrawer
            isOpen={isActivityLogOpen}
            activities={activities}
            onClose={() => setIsActivityLogOpen(false)}
            onPurge={() => {
              if (window.confirm("Are you sure you want to purge all active system activity audit logs?")) {
                setActivities([]);
                localStorage.setItem('activities_log_db', JSON.stringify([]));
                triggerToast("Operational log database purged.", "info");
              }
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMyProfileOpen && (
          <MyProfileModal
            isOpen={isMyProfileOpen}
            currentUser={currentUser}
            onClose={() => setIsMyProfileOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEditProfileOpen && (
          <EditProfileModal
            isOpen={isEditProfileOpen}
            form={editProfileForm}
            onFormChange={(form) => setEditProfileForm(form)}
            onClose={() => setIsEditProfileOpen(false)}
            onSubmit={(e) => {
              e.preventDefault();
              if (!editProfileForm.name.trim()) {
                triggerToast("Registrar full name is required.", "error");
                return;
              }
              const updatedSession = {
                ...currentUser!,
                name: editProfileForm.name,
                role: editProfileForm.role
              };
              setCurrentUser(updatedSession);
              localStorage.setItem('active_user_session', JSON.stringify(updatedSession));
              
              const usersList = JSON.parse(localStorage.getItem('users_list_db') || '[]');
              const updatedList = usersList.map((u: any) => u.email === currentUser?.email ? { ...u, name: editProfileForm.name, role: editProfileForm.role } : u);
              localStorage.setItem('users_list_db', JSON.stringify(updatedList));

              triggerToast("Registrar session fields successfully synced.", "success");
              logActivity('Student Updated', `Registrar profile updated: Name to '${editProfileForm.name}'`);
              setIsEditProfileOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal
            isOpen={isSettingsOpen}
            theme={sysTheme}
            onThemeToggle={(theme) => {
              setSysTheme(theme);
              localStorage.setItem('sys_theme', theme);
            }}
            onClose={() => setIsSettingsOpen(false)}
            onSetToast={(msg, type) => triggerToast(msg, type)}
          />
        )}
      </AnimatePresence>

      {/* CUSTOM ELEGANT DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {studentToDelete && (
          <>
            {/* Backdrop layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setStudentToDelete(null)}
              className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 pointer-events-auto"
            />

            {/* Modal Body container */}
            <div className="fixed inset-0 flex items-center justify-center p-4 z-51 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2 }}
                className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-805 p-6 rounded-3xl shadow-2xl z-52 pointer-events-auto text-center"
              >
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-2xl bg-rose-50 dark:bg-rose-955 text-rose-600 dark:text-rose-450 border border-rose-200/20 dark:border-rose-900/20 mb-4 shadow-sm">
                  <AlertCircle size={24} />
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Erase Scholar Records?
                </h3>
                
                <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed mb-6">
                  Are you absolutely sure you want to permanently erase the academic file of{' '}
                  <strong className="text-slate-800 dark:text-slate-100 font-bold">
                    {studentToDelete.firstName} {studentToDelete.lastName}
                  </strong>
                  ? Once processed, all matriculation scores and enrollment logs are completely lost.
                </p>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStudentToDelete(null)}
                    className="flex-1 py-2.5 px-4 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-105 dark:hover:bg-slate-800 rounded-xl text-xs font-bold transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmDeleteStudent}
                    className="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition shadow-sm hover:shadow-rose-600/15 cursor-pointer"
                  >
                    Confirm Deletion
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
