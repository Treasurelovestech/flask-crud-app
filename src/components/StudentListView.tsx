import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, Check, Award, Clock, GraduationCap, 
  Search, ArrowLeft, ArrowUpDown, RotateCcw, 
  Eye, Edit3, Trash2, Filter, AlertCircle 
} from 'lucide-react';
import { Student, StudentFilters } from '../types';

interface StudentListViewProps {
  students: Student[];
  filteredAndSortedStudents: Student[];
  filters: StudentFilters;
  setFilters: React.Dispatch<React.SetStateAction<StudentFilters>>;
  setCurrentView: (view: 'dashboard' | 'list') => void;
  handleResetFilters: () => void;
  getStatusBadge: (status: string) => string;
  getGpaColorClass: (gpa: number) => string;
  getAttendanceBarClass: (attendance: number) => string;
  setSelectedStudent: (student: Student) => void;
  setIsDetailOpen: (open: boolean) => void;
  openEditMode: (student: Student, e?: React.MouseEvent) => void;
  handleDeleteStudent: (student: Student, e?: React.MouseEvent) => void;
  majorsList: string[];
}

export function StudentListView({
  students,
  filteredAndSortedStudents,
  filters,
  setFilters,
  setCurrentView,
  handleResetFilters,
  getStatusBadge,
  getGpaColorClass,
  getAttendanceBarClass,
  setSelectedStudent,
  setIsDetailOpen,
  openEditMode,
  handleDeleteStudent,
  majorsList
}: StudentListViewProps) {
  return (
    <div className="space-y-4 text-left">
      
      {/* Header controls and Back to dashboard toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl mb-2">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="py-1.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl border border-slate-200/50 dark:border-slate-705 transition flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Return to Dashboard</span>
        </button>
        
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl text-xs font-bold border border-slate-200/55 dark:border-slate-800 w-full sm:w-auto overflow-x-auto whitespace-nowrap">
          <span className="px-2 text-slate-400">Cohort Level:</span>
          {[
            { label: "All Levels", val: 'all' },
            { label: "100L", val: 100 },
            { label: "200L", val: 200 },
            { label: "300L", val: 300 },
            { label: "400L", val: 400 }
          ].map(l => (
            <button
              key={l.val}
              onClick={() => setFilters(prev => ({ ...prev, level: l.val as any }))}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${filters.level === l.val ? 'bg-indigo-650 text-white shadow' : 'text-slate-600 dark:text-slate-400'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONDITIONAL FILTERS MODULE */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
        
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-805 pb-2.5">
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-indigo-500" />
            <h3 className="text-xs font-extrabold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
              {filters.level === 'all' ? "All Levels" : `${filters.level} Level`} Filter Parameters
            </h3>
          </div>
          <span className="text-[10px] font-mono font-semibold text-slate-400">
            {filteredAndSortedStudents.length} entries filtered
          </span>
        </div>

        {/* Filtering Fields Row Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Searching by keyword */}
          <div>
            <label className="block text-[9px] font-extrabold text-slate-405 uppercase tracking-wider mb-1.5">Search Student Scholar</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search name, student index..."
                value={filters.search}
                onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="w-full pl-8 pr-3 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-805 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-slate-100 transition"
              />
              <Search className="absolute left-2.5 top-2.5 text-slate-400" size={12} />
            </div>
          </div>

          {/* Course of study filtering (Academic Major renamed Course of Study) */}
          <div>
            <label className="block text-[9px] font-extrabold text-slate-405 uppercase tracking-wider mb-1.5">Course of Study</label>
            <select
              value={filters.major}
              onChange={e => setFilters(prev => ({ ...prev, major: e.target.value }))}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <option value="">All Courses of Study</option>
              {majorsList.map(major => (
                <option key={major} value={major}>{major}</option>
              ))}
            </select>
          </div>

          {/* Enrollment Status */}
          <div>
            <label className="block text-[9px] font-extrabold text-slate-405 uppercase tracking-wider mb-1.5">Enrollment Status</label>
            <select
              value={filters.status}
              onChange={e => setFilters(prev => ({ ...prev, status: e.target.value as any }))}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 border-slate-205 dark:bg-slate-950 dark:border-slate-850 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-slate-250 cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Graduated">Graduated</option>
            </select>
          </div>

          {/* Sorting configuration */}
          <div>
            <label className="block text-[9px] font-extrabold text-slate-405 uppercase tracking-wider mb-1.5">Pivot Sort Matrix</label>
            <div className="flex gap-2">
              <select
                value={filters.sortBy}
                onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                className="flex-1 px-2.5 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-955 dark:border-slate-800 text-xs focus:outline-none transition cursor-pointer text-slate-700 dark:text-slate-205"
              >
                <option value="lastName">Last Name</option>
                <option value="gpa">Grading GPA</option>
                <option value="attendance">Attendance Index</option>
                <option value="rollNumber">Student ID Code</option>
              </select>
              <button
                onClick={() => setFilters(prev => ({ ...prev, sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc' }))}
                className="p-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-800 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer"
                title="Toggle sorting direction"
              >
                <ArrowUpDown size={14} className={filters.sortOrder === 'desc' ? 'rotate-180 transition-transform' : 'transition-transform'} />
              </button>
            </div>
          </div>

        </div>

        {/* Inline Custom Attendance and GPA selectors */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-slate-100 dark:border-slate-805 justify-between items-start sm:items-center">
          
          {/* Attendance compliance filter segment */}
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl text-[10.5px] font-semibold border border-slate-200/50 dark:border-slate-800 w-full sm:w-auto">
            <span className="px-2 text-slate-400">Attendance Filter:</span>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, attendanceRange: 'all' }))}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${filters.attendanceRange === 'all' ? 'bg-indigo-600 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
            >
              All Rates
            </button>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, attendanceRange: 'high' }))}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${filters.attendanceRange === 'high' ? 'bg-indigo-650 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
              title="Attendance level >= 90%"
            >
              High (90%+)
            </button>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, attendanceRange: 'mid' }))}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${filters.attendanceRange === 'mid' ? 'bg-indigo-650 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
              title="Attendance level between 75% and 89%"
            >
              Satisfactory (75-89%)
            </button>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, attendanceRange: 'low' }))}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${filters.attendanceRange === 'low' ? 'bg-indigo-650 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
              title="Attendance level < 75%"
            >
              Low
            </button>
          </div>

          {/* GPA Grade selector */}
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-955 p-1 rounded-xl text-[10.5px] font-semibold border border-slate-200/55 dark:border-slate-800 w-full sm:w-auto">
            <span className="px-2 text-slate-400">Grading CGPA:</span>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'all' }))}
              className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${filters.gpaRange === 'all' ? 'bg-indigo-650 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
            >
              All Bounds
            </button>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'high' }))}
              className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${filters.gpaRange === 'high' ? 'bg-indigo-655 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
            >
              First Class (3.5+)
            </button>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'mid' }))}
              className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${filters.gpaRange === 'mid' ? 'bg-indigo-655 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
            >
              Satisfactory (2.5-3.5)
            </button>
            <button
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, gpaRange: 'low' }))}
              className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${filters.gpaRange === 'low' ? 'bg-indigo-655 text-white shadow-sm font-bold' : 'text-slate-600 dark:text-slate-450'}`}
            >
              Warning
            </button>
          </div>

          {/* Reset Filters Toggle button */}
          {(filters.search || filters.major || filters.status || filters.gpaRange !== 'all' || filters.attendanceRange !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1.5 py-1 px-3 bg-indigo-50 text-indigo-700 hover:bg-slate-50 dark:bg-slate-900 rounded-lg text-xs font-bold border border-indigo-200/30 transition cursor-pointer w-full sm:w-auto justify-center"
            >
              <RotateCcw size={12} />
              <span>Clear Search Filters</span>
            </button>
          )}

        </div>

      </section>

      {/* Complete Data Grid Table layout */}
      <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-955/20 border-b border-slate-200 dark:border-slate-800">
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-left">roll Number</th>
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-left">Student scholar</th>
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-left">Course of study</th>
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">Gpa Standing</th>
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-left">Attendance</th>
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">Enroll status</th>
                <th className="py-3 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {filteredAndSortedStudents.map(student => {
                const initials = `${student.firstName.charAt(0)}${student.lastName.charAt(0)}`;
                return (
                  <tr
                    key={student.id}
                    onClick={() => { setSelectedStudent(student); setIsDetailOpen(true); }}
                    className="group hover:bg-slate-50/40 dark:hover:bg-slate-800/10 cursor-pointer transition-colors"
                  >
                    {/* Roll Number Index */}
                    <td className="py-3 px-4 whitespace-nowrap text-left">
                      <span className="font-mono text-[10.5px] text-slate-550 group-hover:text-indigo-600 dark:group-hover:text-indigo-405 font-bold bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-200/40 dark:border-slate-800/60">
                        {student.rollNumber}
                      </span>
                    </td>

                    {/* Student identity name and mail */}
                    <td className="py-3 px-4 whitespace-nowrap text-left">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-[10px] uppercase shadow-sm ${student.avatarColor} text-white`}>
                          {initials}
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-405 transition-colors">
                            {student.lastName}, {student.firstName}
                          </div>
                          <div className="text-[10px] text-slate-400 leading-none mt-0.5">
                            {student.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Course of study Dept details */}
                    <td className="py-3 px-4 whitespace-nowrap text-left">
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {student.major}
                      </div>
                      <div className="text-[9.5px] text-indigo-600 dark:text-indigo-400 font-extrabold uppercase mt-0.5 animate-pulse">
                        {student.level} Level
                      </div>
                    </td>

                    {/* CGPA index score */}
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className={`text-[11px] font-bold ${getGpaColorClass(student.gpa)} bg-slate-50 dark:bg-slate-950 px-2.5 py-0.5 rounded border border-slate-200/40 dark:border-slate-800/40`}>
                        {student.gpa.toFixed(2)}
                      </span>
                    </td>

                    {/* Attendance percentage indicator bar */}
                    <td className="py-3 px-4 whitespace-nowrap text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 w-8">{student.attendance}%</span>
                        <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${getAttendanceBarClass(student.attendance)}`}
                            style={{ width: `${student.attendance}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${getStatusBadge(student.status)}`}>
                        {student.status}
                      </span>
                    </td>

                    {/* Primary buttons CRUD trigger */}
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <div className="flex gap-1.5 justify-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => { setSelectedStudent(student); setIsDetailOpen(true); }}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-indigo-605 outline-none rounded-lg transition cursor-pointer"
                          title="Inspect academic dossiers"
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          onClick={(e) => openEditMode(student, e)}
                          className="p-1.5 hover:bg-slate-105 dark:hover:bg-slate-800 text-slate-500 hover:text-emerald-500 outline-none rounded-lg transition cursor-pointer"
                          title="Edit scholar record file"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={(e) => handleDeleteStudent(student, e)}
                          className="p-1.5 hover:bg-slate-105 dark:hover:bg-slate-800 text-slate-500 hover:text-rose-600 outline-none rounded-lg transition cursor-pointer"
                          title="Erase student from roster"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredAndSortedStudents.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 px-4 text-center text-slate-405">
                    <AlertCircle size={24} className="mx-auto text-slate-300 dark:text-slate-700 mb-2" />
                    <p className="text-xs font-bold">No students match current search variables.</p>
                    <p className="text-[10px] text-slate-400 mt-1">Adjust filters or return directory level cohort.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Complete Database list footer details */}
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-805 flex justify-between items-center text-[10.5px] font-semibold text-slate-400">
          <span>
            Showing <strong className="text-slate-700 dark:text-indigo-400 font-bold">{filteredAndSortedStudents.length}</strong> of <strong className="text-slate-700 dark:text-slate-100 font-bold">{students.length}</strong> active scholar files
          </span>
          <span>
            LocalStorage Mode • Sync Live
          </span>
        </div>

      </div>

    </div>
  );
}
