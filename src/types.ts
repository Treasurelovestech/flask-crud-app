export type StudentStatus = 'Active' | 'Suspended' | 'Graduated';

export interface Student {
  id: string;
  rollNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  major: string;
  gpa: number;
  status: StudentStatus;
  enrollmentDate: string;
  avatarColor: string;
  attendance: number; // percentage (0 - 100)
  notes?: string;
  level: number; // 100, 200, 300, or 400
}

export interface StudentFilters {
  search: string;
  major: string;
  status: string;
  level: 'all' | 100 | 200 | 300 | 400;
  gpaRange: 'all' | 'high' | 'mid' | 'low'; // high >= 3.5, mid 2.5-3.49, low < 2.5
  attendanceRange: 'all' | 'high' | 'mid' | 'low'; // high >= 95, mid 75-94, low < 75
  sortBy: 'lastName' | 'gpa' | 'attendance' | 'rollNumber' | 'enrollmentDate' | 'level';
  sortOrder: 'asc' | 'desc';
}

export interface Activity {
  id: string;
  action: 'Student Added' | 'Student Updated' | 'Student Deleted' | 'Record Exported';
  details: string;
  timestamp: string;
}

export interface AcademicStats {
  totalStudents: number;
  activeCount: number;
  averageGpa: number;
  averageAttendance: number;
}
