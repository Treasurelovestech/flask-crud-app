import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, Check, Award, Clock, GraduationCap, 
  Calendar, BookMarked, BookOpen 
} from 'lucide-react';
import { Student, AcademicStats } from '../types';

interface DashboardViewProps {
  currentUser: any;
  students: Student[];
  statistics: AcademicStats;
  recentRegistrations: Student[];
  setFilters: React.Dispatch<React.SetStateAction<any>>;
  setCurrentView: (view: 'dashboard' | 'list') => void;
  openAddMode: () => void;
  setSelectedStudent: (student: Student) => void;
  setIsDetailOpen: (open: boolean) => void;
}

export function DashboardView({
  currentUser,
  students,
  statistics,
  recentRegistrations,
  setFilters,
  setCurrentView,
  openAddMode,
  setSelectedStudent,
  setIsDetailOpen
}: DashboardViewProps) {
  return (
    <div className="space-y-6 text-left">
      
      {/* Elegant simplified welcome banner */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-md">
        <div className="relative z-10 max-w-xl">
          <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-xs font-bold tracking-wider uppercase">
            UNILAG Administration Node
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-3 text-white leading-tight">
            Welcome Back, {currentUser?.name || "Academic Registrar"}
          </h2>
          <p className="text-xs text-indigo-200 mt-1 font-semibold leading-relaxed">
            Active database contains exactly {students.length} scholars matriculated across senior and junior year cohorts. Use cohort cards below to navigate specialized levels.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => {
                setFilters((prev: any) => ({ ...prev, level: 'all' }));
                setCurrentView('list');
              }}
              className="py-1.5 px-3.5 bg-white text-indigo-950 font-bold text-xs rounded-xl hover:bg-slate-100 transition cursor-pointer"
            >
              Manage Roster
            </button>
            <button
              onClick={openAddMode}
              className="py-1.5 px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition cursor-pointer border border-white/10"
            >
              Quick Add Scholar
            </button>
          </div>
        </div>
        <div className="absolute right-6 bottom-0 top-0 w-1/3 hidden md:flex items-center justify-end text-white/5 pointer-events-none">
          <GraduationCap size={150} />
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">Total Enrollment</span>
            <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-405">
              <Users size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {statistics.totalStudents} <span className="text-xs text-slate-400 font-normal">Registered</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            100% capacity filled
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-205 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">Active Scholars</span>
            <div className="p-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-450">
              <Check size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {statistics.activeCount}
          </div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
            <span className="text-emerald-500 font-bold">{Math.round((statistics.activeCount / (statistics.totalStudents || 1)) * 100)}%</span>
            <span>in active compliance</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-205 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">Average GPA</span>
            <div className="p-1.5 rounded-xl bg-violet-50 dark:bg-violet-950 text-violet-605 dark:text-violet-400">
              <Award size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {statistics.averageGpa} <span className="text-xs text-slate-400 font-normal">/ 4.0</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            Institutional merit scale
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-205 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">Attendance Index</span>
            <div className="p-1.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-605 dark:text-amber-400">
              <Clock size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {statistics.averageAttendance}%
          </div>
          <div className="text-[10px] text-slate-400 mt-1">
            Roster session presence
          </div>
        </div>

      </div>

      {/* Level Cards Directory */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-bold text-slate-405 dark:text-slate-500 uppercase tracking-widest block">
          Cohort Level Registry Directories
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* All Levels */}
          <button
            onClick={() => {
              setFilters((prev: any) => ({ ...prev, level: 'all' }));
              setCurrentView('list');
            }}
            className="text-left p-4 rounded-2xl border bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-all hover:border-indigo-500 hover:shadow-sm cursor-pointer"
          >
            <div className="p-2 w-max rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 mb-3">
              <Users size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">All Levels</h4>
            <p className="text-[9.5px] text-slate-400 dark:text-slate-500 mt-0.5">Academic Master ledger</p>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[9.5px] text-slate-400 font-semibold">Total Scholars:</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{students.length}</span>
            </div>
          </button>

          {/* 100 Level Card */}
          <button
            onClick={() => {
              setFilters((prev: any) => ({ ...prev, level: 100 }));
              setCurrentView('list');
            }}
            className="text-left p-4 rounded-2xl border bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-all hover:border-indigo-500 hover:shadow-sm cursor-pointer"
          >
            <div className="p-2 w-max rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-500 mb-3">
              <Calendar size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">100 Level</h4>
            <p className="text-[9.5px] text-slate-400 dark:text-slate-500 mt-0.5">Freshman Class Cohort</p>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[9.5px] text-slate-400 font-semibold">Total Scholars:</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {students.filter(s => s.level === 100).length}
              </span>
            </div>
          </button>

          {/* 200 Level Card */}
          <button
            onClick={() => {
              setFilters((prev: any) => ({ ...prev, level: 200 }));
              setCurrentView('list');
            }}
            className="text-left p-4 rounded-2xl border bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-all hover:border-indigo-500 hover:shadow-sm cursor-pointer"
          >
            <div className="p-2 w-max rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-500 mb-3">
              <BookMarked size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">200 Level</h4>
            <p className="text-[9.5px] text-slate-400 dark:text-slate-500 mt-0.5">Sophomore Class Cohort</p>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[9.5px] text-slate-400 font-semibold">Total Scholars:</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {students.filter(s => s.level === 200).length}
              </span>
            </div>
          </button>

          {/* 300 Level Card */}
          <button
            onClick={() => {
              setFilters((prev: any) => ({ ...prev, level: 300 }));
              setCurrentView('list');
            }}
            className="text-left p-4 rounded-2xl border bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-all hover:border-indigo-500 hover:shadow-sm cursor-pointer"
          >
            <div className="p-2 w-max rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-500 mb-3">
              <Award size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-105">300 Level</h4>
            <p className="text-[9.5px] text-slate-400 dark:text-slate-500 mt-0.5">Junior Class Cohort</p>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[9.5px] text-slate-400 font-semibold">Total Scholars:</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {students.filter(s => s.level === 300).length}
              </span>
            </div>
          </button>

          {/* 400 Level Card */}
          <button
            onClick={() => {
              setFilters((prev: any) => ({ ...prev, level: 400 }));
              setCurrentView('list');
            }}
            className="text-left p-4 rounded-2xl border bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-all hover:border-indigo-500 hover:shadow-sm cursor-pointer"
          >
            <div className="p-2 w-max rounded-xl bg-slate-55 dark:bg-slate-950 text-slate-500 mb-3">
              <GraduationCap size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-110">400 Level</h4>
            <p className="text-[9.5px] text-slate-400 dark:text-slate-500 mt-0.5">Senior Class Cohort</p>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-[9.5px] text-slate-400 font-semibold">Total Scholars:</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {students.filter(s => s.level === 400).length}
              </span>
            </div>
          </button>

        </div>
      </div>

      {/* Bento charts and listings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Bento: Student Distribution Chart */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Student Cohort Distribution Chart</h4>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-650">Realtime Database Sync</span>
          </div>

          <div className="p-4 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 rounded-2xl">
            <div className="flex justify-between items-end h-40 gap-4 pt-4 px-2">
              {[100, 200, 300, 400].map(level => {
                const count = students.filter(s => s.level === level).length;
                const scaledHeight = count === 0 ? "4%" : `${(count / 25) * 100}%`;
                return (
                  <div key={level} className="flex-1 flex flex-col items-center group">
                    <div className="w-full bg-slate-150 dark:bg-slate-850 rounded-xl relative h-32 flex items-end overflow-hidden pb-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: scaledHeight }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        onClick={() => {
                          setFilters((prev: any) => ({ ...prev, level }));
                          setCurrentView('list');
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-650 rounded-t-lg transition-all flex items-end justify-center py-2 relative cursor-pointer"
                      >
                        <span className="text-[9.5px] text-white font-extrabold group-hover:block hidden absolute top-2">
                          {count}
                        </span>
                      </motion.div>
                    </div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-2">{level} Level</span>
                    <span className="text-[9.5px] text-slate-400 mt-0.5">{count} Scholars</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 text-[10.5px] text-slate-450 leading-relaxed bg-indigo-50/30 dark:bg-indigo-950/40 p-3 rounded-xl border border-indigo-200/20">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">CGPA Distribution Overview: </span>
            Balanced student quotas maintained dynamically. Each level is populated with exactly 20 scholars to optimize cohort analysis models and ensure fair tutor-student ratios.
          </div>
        </div>

        {/* Right Bento: Recent Registrations & Active Quick logs */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-5 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Recent Registrations (Latest 5)</h4>
            <span className="badge font-bold text-emerald-605 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[9px] uppercase">Roster Active</span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px]">
            {recentRegistrations.slice(0, 5).map(student => (
              <div
                key={student.id}
                onClick={() => { setSelectedStudent(student); setIsDetailOpen(true); }}
                className="group p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-955/20 hover:bg-indigo-50/25 dark:hover:bg-indigo-950/20 hover:border-indigo-500/20 transition duration-150 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-xs uppercase shadow-sm ${student.avatarColor} text-white`}>
                    {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      {student.firstName} {student.lastName}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5 truncate max-w-[150px]">{student.major}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-1.5 py-0.5 rounded-md text-[8.5px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 leading-none uppercase">
                    {student.level}L
                  </span>
                  <span className="block text-[9.5px] font-mono text-slate-400 mt-1">{student.rollNumber}</span>
                </div>
              </div>
            ))}
            {recentRegistrations.length === 0 && (
              <div className="text-center text-xs text-slate-400 py-12">
                No records uploaded.
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setFilters((prev: any) => ({ ...prev, level: 'all' }));
              setCurrentView('list');
            }}
            className="w-full mt-4 py-2 bg-indigo-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-xl transition cursor-pointer text-center"
          >
            View Complete Student Directory
          </button>
        </div>

      </div>

    </div>
  );
}
