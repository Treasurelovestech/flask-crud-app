import React from 'react';
import { motion } from 'motion/react';
import { X, Mail, Phone, Edit3, Trash2 } from 'lucide-react';
import { Student } from '../types';

interface StudentDetailDrawerProps {
  isOpen: boolean;
  student: Student | null;
  onClose: () => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  getStatusBadge: (status: string) => string;
  getAttendanceBarClass: (rate: number) => string;
}

export default function StudentDetailDrawer({
  isOpen,
  student,
  onClose,
  onEdit,
  onDelete,
  getStatusBadge,
  getAttendanceBarClass
}: StudentDetailDrawerProps) {
  if (!isOpen || !student) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black z-40"
      />

      {/* Profile Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 right-0 max-w-lg w-full bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col border-l border-slate-205 dark:border-slate-800"
      >
        {/* Drawer Header */}
        <div className="relative pt-12 pb-6 px-6 border-b border-slate-250 dark:border-slate-805 bg-slate-50 dark:bg-slate-950/30 flex justify-between items-start">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-950/60 transition-all cursor-pointer"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-2xl uppercase shadow-md ${student.avatarColor}`}>
              {student.firstName.charAt(0)}{student.lastName.charAt(0)}
            </div>
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-1 uppercase tracking-wider ${getStatusBadge(student.status)}`}>
                {student.status} Enrollment
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {student.firstName} {student.lastName}
              </h2>
              <p className="text-xs font-mono text-slate-450 mt-1 bg-slate-200/50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-300/20 dark:border-slate-800/60 inline-block">
                ID: {student.rollNumber}
              </p>
            </div>
          </div>
        </div>

        {/* bio scrollable content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Visual Performance Stats banner */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 text-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-505 block mb-1">Cumulative GPA</span>
              <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {student.gpa.toFixed(2)}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block font-medium">Standard scale of 4.0</span>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 text-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-505 block mb-1">Attendance Rate</span>
              <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                {student.attendance}%
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block font-medium flex items-center justify-center gap-1">
                <span className={`w-2 h-2 rounded-full ${getAttendanceBarClass(student.attendance)}`} />
                <span>{student.attendance >= 90 ? 'Excellent' : 'Under Assessment'}</span>
              </span>
            </div>
          </div>

          {/* Core Fields Grid */}
          <div className="space-y-3.5 pt-4">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-1.5">
              Personal File Registry Summary
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase block">Course of Study</span>
                <div className="text-sm font-bold text-slate-700 dark:text-slate-200">{student.major}</div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase block">Age Group</span>
                <div className="text-sm font-bold text-slate-700 dark:text-slate-200">{student.age} Years Old</div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase block">Academic Level Cohort</span>
                <div className="text-sm font-extrabold text-indigo-600 dark:text-indigo-405 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-0.5 rounded-lg border border-indigo-200/20 inline-block">
                  {student.level} Level
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase block">Cumulative standing status</span>
                <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {student.gpa >= 3.5 ? 'Honor Roll List' : student.gpa >= 2.0 ? 'Good Standing' : 'Academic Focus Warning'}
                </div>
              </div>
            </div>
          </div>

          {/* Address Directory */}
          <div className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-1.5">
              Communications Directory
            </h3>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-95 /40 border border-slate-200/50 dark:border-slate-800">
                <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-500">
                  <Mail size={14} />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Academic Mail Address</span>
                  <a href={`mailto:${student.email}`} className="text-sm font-semibold text-slate-750 dark:text-indigo-400 hover:underline">
                    {student.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800">
                <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-500">
                  <Phone size={14} />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Authorized Phone Contact</span>
                  <a href={`tel:${student.phone}`} className="text-sm font-semibold text-slate-750 dark:text-slate-200 hover:underline">
                    {student.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Observations */}
          <div className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-1.5">
              Official Academic Notes
            </h3>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 text-sm leading-relaxed text-slate-650 dark:text-slate-300 italic">
              {student.notes ? student.notes : "No custom notes or observation anomalies uploaded by academic advisors."}
            </div>
          </div>

        </div>

        {/* Footer controls */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex gap-3 bg-slate-50 dark:bg-slate-950/20">
          <button
            onClick={() => onEdit(student)}
            className="flex-1 inline-flex justify-center items-center gap-2 py-2.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 text-sm font-semibold rounded-xl border border-indigo-200/30 transition cursor-pointer"
          >
            <Edit3 size={15} />
            <span>Modify File</span>
          </button>
          <button
            onClick={() => onDelete(student)}
            className="flex-1 inline-flex justify-center items-center gap-2 py-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/50 text-rose-600 dark:text-rose-450 text-sm font-semibold rounded-xl border border-rose-200/30 transition cursor-pointer"
          >
            <Trash2 size={15} />
            <span>Erase File</span>
          </button>
        </div>

      </motion.div>
    </>
  );
}
