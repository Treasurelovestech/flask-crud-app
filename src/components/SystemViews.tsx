import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Activity, User, Edit3, Settings, Shield } from 'lucide-react';
import { Activity as AppActivity } from '../types';

// ==================== ACTIVITY LOG DRAWER ====================
interface ActivityLogDrawerProps {
  isOpen: boolean;
  activities: AppActivity[];
  onClose: () => void;
  onPurge: () => void;
}

export function ActivityLogDrawer({ isOpen, activities, onClose, onPurge }: ActivityLogDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-55"
      />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="fixed inset-y-0 right-0 max-w-md w-full bg-white dark:bg-slate-900 border-l border-slate-205 dark:border-slate-800 shadow-2xl z-55 flex flex-col"
      >
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/20">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <Activity size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Registrar System Activity Log</h2>
              <p className="text-[10px] text-slate-450 mt-0.5">Secure ledger of all operational student registry logs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-655 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {activities.length > 0 ? (
            activities.map(log => (
              <div 
                key={log.id}
                className="p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 hover:border-indigo-500/10 transition"
              >
                <div className="flex justify-between items-start gap-2">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                    log.action === 'Student Added' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-450' :
                    log.action === 'Student Updated' ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' :
                    log.action === 'Student Deleted' ? 'bg-rose-500/10 text-rose-505' :
                    'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  }`}>
                    {log.action}
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-750 dark:text-slate-300 font-semibold mt-2 leading-relaxed">
                  {log.details}
                </p>
                <div className="text-[9px] text-slate-400 font-mono mt-1 text-right">
                  {new Date(log.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400">
              No registry activities synchronized.
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-955 flex items-center justify-between">
          <button
            onClick={onPurge}
            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-650 text-[10px] font-extrabold rounded-lg border border-rose-200/50 transition cursor-pointer"
          >
            Purge Logs
          </button>
          <span className="text-[9.5px] text-slate-400 font-mono">
            {activities.length} entries registered
          </span>
        </div>
      </motion.div>
    </>
  );
}


// ==================== MY PROFILE MODAL ====================
interface MyProfileModalProps {
  isOpen: boolean;
  currentUser: { name: string; email: string; role: string } | null;
  onClose: () => void;
}

export function MyProfileModal({ isOpen, currentUser, onClose }: MyProfileModalProps) {
  if (!isOpen || !currentUser) return null;

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-6 shadow-2xl z-10 overflow-hidden text-center"
      >
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-r from-emerald-500 to-indigo-650" />
        
        <div className="relative z-10 flex flex-col items-center mt-6">
          <div className="w-16 h-16 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 text-slate-805 dark:bg-slate-955 dark:text-white flex items-center justify-center text-xl font-extrabold shadow-md mb-3">
            {currentUser.name.charAt(0)}
          </div>
          
          <h3 className="text-sm font-bold text-slate-850 dark:text-white">{currentUser.name}</h3>
          <p className="text-[10px] font-bold text-indigo-650 dark:text-indigo-405 uppercase tracking-wider">{currentUser.role}</p>
          <p className="text-[10.5px] text-slate-400 mt-0.5">{currentUser.email}</p>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/60 space-y-3.5 text-xs text-left">
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-95 /20 px-3 py-2 rounded-xl border border-slate-100 dark:border-slate-850">
            <span className="text-slate-450">Institutional Node</span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-200">UNILAG Main Campus</span>
          </div>
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-95 /20 px-3 py-2 rounded-xl border border-slate-100 dark:border-slate-850">
            <span className="text-slate-450">Secured Authority Level</span>
            <span className="badge font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[10px]">Level 4 • Registrar</span>
          </div>
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-95 /20 px-3 py-2 rounded-xl border border-slate-100 dark:border-slate-855">
            <span className="text-slate-450">Database Handshake</span>
            <span className="font-semibold text-slate-800 dark:text-slate-205">Active (Local Recovery)</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition duration-150 cursor-pointer"
        >
          Dismiss Profile
        </button>
      </motion.div>
    </div>
  );
}


// ==================== EDIT PROFILE MODAL ====================
interface EditProfileFormState {
  name: string;
  role: string;
}

interface EditProfileModalProps {
  isOpen: boolean;
  form: EditProfileFormState;
  onFormChange: (form: EditProfileFormState) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function EditProfileModal({ isOpen, form, onFormChange, onClose, onSubmit }: EditProfileModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-xs bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-5 shadow-2xl z-10 overflow-hidden"
      >
        <h3 className="text-sm font-bold text-slate-855 dark:text-white mb-2 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <Edit3 size={15} className="text-indigo-500" />
          <span>Edit Registrar Profile</span>
        </h3>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Advisor Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => onFormChange({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 border-slate-200 dark:bg-slate-950 dark:border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-850 dark:text-slate-100 focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Administrative Role</label>
            <select
              value={form.role}
              onChange={(e) => onFormChange({ ...form, role: e.target.value })}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 border-slate-205 dark:bg-slate-950 dark:border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <option value="Academic Advisor">Academic Advisor</option>
              <option value="Department Coordinator">Department Coordinator</option>
              <option value="Hostel Registrar">Hostel Registrar</option>
              <option value="Head Academic Registrar">Head Academic Registrar</option>
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition shadow-md shadow-indigo-650/15"
            >
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}


// ==================== SYSTEM SETTINGS MODAL ====================
interface SettingsModalProps {
  isOpen: boolean;
  theme: 'light' | 'dark';
  onThemeToggle: (t: 'light' | 'dark') => void;
  onClose: () => void;
  onSetToast: (msg: string, type: 'info') => void;
}

export function SettingsModal({ isOpen, theme, onThemeToggle, onClose, onSetToast }: SettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl z-10 overflow-hidden"
      >
        <h3 className="text-sm font-bold text-slate-850 dark:text-white mb-3 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <Settings size={15} className="text-indigo-500" />
          <span>EduTrack Node Settings</span>
        </h3>

        <div className="space-y-4 text-left">
          {/* Display Mode Toggle */}
          <div>
            <span className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider mb-2">Display Mode Preference</span>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/55 dark:border-slate-850">
              <button
                onClick={() => {
                  onThemeToggle('light');
                  document.documentElement.classList.remove('dark');
                  onSetToast("Light display configuration applied.", "info");
                }}
                className={`py-1.5 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${theme === 'light' ? 'bg-white text-indigo-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <span>Light</span>
              </button>
              <button
                onClick={() => {
                  onThemeToggle('dark');
                  document.documentElement.classList.add('dark');
                  onSetToast("Optimum dark display configuration applied.", "info");
                }}
                className={`py-1.5 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${theme === 'dark' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-355'}`}
              >
                <span>Dark</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Local Automated Backup</p>
                <p className="text-[10px] text-slate-400">Save recovery cache on intervals</p>
              </div>
              <input 
                type="checkbox" 
                defaultChecked 
                onChange={(e) => onSetToast(e.target.checked ? "Auto-backup enabled" : "Auto-backup disabled", "info")}
                className="w-4 h-4 text-indigo-600 bg-slate-50 border-slate-200 rounded focus:ring-indigo-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Strict CGPA Integrity</p>
                <p className="text-[10px] text-slate-400 font-medium">Verify bounds before syncing</p>
              </div>
              <input 
                type="checkbox" 
                defaultChecked 
                disabled
                className="w-4 h-4 text-indigo-600 bg-slate-105 border-slate-300 rounded cursor-not-allowed"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full mt-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition shadow cursor-pointer"
          >
            Apply & Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}
