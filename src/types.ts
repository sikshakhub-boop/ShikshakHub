export type UserRole = 'educator' | 'student' | 'institute';

export type WebsiteView = 'home' | 'tools' | 'resources' | 'salary-in-nepal' | 'teacher-transfer' | 'about' | 'blog' | 'contact' | 'disclaimer' | 'privacy-policy' | 'terms' | 'tsc-omr-sheet' | 'tsc-annual-calendar' | 'author' | 'login' | 'register' | 'dashboard';

export type TeacherCategory =
  | 'tsc_aspirant'      // शिक्षक सेवा आयोग तयारी (TSC Aspirant)
  | 'gov_teacher'       // सरकारी / सामुदायिक विद्यालय शिक्षक (Government School Teacher)
  | 'private_teacher'   // संस्थागत / निजी विद्यालय शिक्षक (Private School Teacher)
  | 'student'           // विद्यार्थी (SEE / +2 / University)
  | 'school';           // विद्यालय प्रशासन (School Admin)

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  category?: TeacherCategory;
  title: string;
  institution: string;
  district?: string;
  teachingLevel?: string;
  avatar?: string;
  subjects?: string[];
  joinedDate: string;
  onboardingCompleted?: boolean;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  grade: string;
  subject: string;
  studentCount: number;
  nextSchedule: string;
  syllabusProgress: number; // 0 - 100
  accentColor: string;
  roomCode: string;
  description: string;
  curriculumType?: 'CDC' | 'NEB' | 'TSC' | 'SEE';
}

export interface ScheduleEvent {
  id: string;
  title: string;
  courseCode: string;
  courseTitle: string;
  startTime: string;
  endTime: string;
  day: 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  type: 'live' | 'lecture' | 'lab' | 'consultation' | 'exam_prep';
  roomCode: string;
  studentsEnrolled: number;
  status: 'live' | 'upcoming' | 'completed';
}

export interface ResourceItem {
  id: string;
  title: string;
  subject: string;
  grade: string;
  curriculum: 'CDC' | 'NEB' | 'TSC' | 'SEE' | 'TOOLS';
  format: 'PDF' | 'DOCX' | 'SLIDES' | 'VIDEO' | 'TOOL' | 'CALC';
  fileSize: string;
  downloads: number;
  rating: number;
  uploaderName: string;
  dateAdded: string;
  tag: string;
  url?: string;
  description?: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  rollNo: string;
  enrolledCourse: string;
  attendanceRate: number;
  gradeAverage: string;
  lastActive: string;
  avatar: string;
  status: 'active' | 'at-risk' | 'honor-roll';
}

export interface AssignmentItem {
  id: string;
  title: string;
  courseTitle: string;
  dueDate: string;
  submittedCount: number;
  totalStudents: number;
  status: 'needs_grading' | 'in_progress' | 'completed';
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  targetCourse: string;
  priority: 'normal' | 'urgent';
}

export type CourseCategory = 'tsc' | 'tpd' | 'license' | 'board' | 'ict';

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'live' | 'pdf' | 'quiz';
  completed?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: CourseLesson[];
}

export interface HubCourse {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  category: CourseCategory;
  level: string;
  subject: string;
  instructor: {
    name: string;
    title: string;
    institution: string;
    avatar: string;
    rating: number;
    experience: string;
  };
  studentCount: number;
  rating: number;
  reviewCount: number;
  totalHours: string;
  totalLessons: number;
  batchSchedule: string;
  enrolled: boolean;
  progress: number;
  accentColor: string;
  badge: string;
  description: string;
  objectives: string[];
  modules: CourseModule[];
  materials: { title: string; type: string; size: string }[];
  isCertified: boolean;
  priceTag: string;
}
