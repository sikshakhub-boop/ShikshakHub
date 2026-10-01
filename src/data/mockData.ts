import { Course, ScheduleEvent, ResourceItem, StudentRecord, AssignmentItem, Announcement, User } from '../types';

export const DEMO_EDUCATOR: User = {
  id: 'usr_edu_np_1',
  name: 'Narayan Prasad Sharma',
  email: 'sikshakhub@gmail.com',
  phone: '9851024820',
  role: 'educator',
  category: 'gov_teacher',
  title: 'माध्यमिक तह शिक्षक (Secondary Level Educator & TSC Mentor)',
  institution: 'श्री विश्व निकेतन मा.वि. (Viswa Niketan Sec. School, Kathmandu)',
  district: 'Kathmandu',
  teachingLevel: 'मा.वि. (Secondary Level / Grades 11-12 & TSC)',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop',
  subjects: ['कम्पल्सरी गणित (Compulsory Math)', 'ऐच्छिक गणित (Opt. Math)', 'शिक्षक सेवा आयोग प्रथम पत्र (TSC First Paper)'],
  joinedDate: 'Bhadra 2080',
  onboardingCompleted: true,
};

export const DEMO_STUDENT: User = {
  id: 'usr_stu_np_1',
  name: 'Sushant Adhikari',
  email: 'sushant.adhikari@student.edu.np',
  phone: '9841234567',
  role: 'student',
  category: 'student',
  title: 'कक्षा १२ विज्ञान विद्यार्थी (Grade 12 Science)',
  institution: 'काठमाडौँ मोडेल कलेज (Kathmandu Model College)',
  district: 'Kathmandu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  subjects: ['Physics', 'Mathematics XII', 'Chemistry'],
  joinedDate: 'Baishakh 2081',
  onboardingCompleted: true,
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs-np-101',
    code: 'TSC-GEN-01',
    title: 'शिक्षक सेवा आयोग (TSC) प्रथम पत्र - सामान्य ज्ञान तथा शिक्षा',
    grade: 'मा.वि. / नि.मा.वि. तयारी (Secondary & Lower Secondary)',
    subject: 'सामान्य परीक्षा (First Paper GK, ICT & Education Act)',
    studentCount: 84,
    nextSchedule: 'आज बिहान ६:३० बजे (Today at 6:30 AM)',
    syllabusProgress: 68,
    accentColor: 'emerald',
    roomCode: 'SIKSHAK-TSC-LIVE',
    description: 'नेपालको संविधान, शिक्षा ऐन २०२८, शिक्षा नियमावली २०५९, शिक्षण सिकाइ विधि तथा सूचना प्रविधि नमुना अभ्यास।',
    curriculumType: 'TSC'
  },
  {
    id: 'crs-np-102',
    code: 'NEB-MATH-12',
    title: 'कक्षा १२ ऐच्छिक गणित (Class 12 Advanced Calculus & Vectors)',
    grade: 'कक्षा १२ (NEB Board)',
    subject: 'Mathematics (NEB Revised Curriculum)',
    studentCount: 52,
    nextSchedule: 'आज दिउँसो ३:३० बजे (Today at 3:30 PM)',
    syllabusProgress: 75,
    accentColor: 'blue',
    roomCode: 'SIKSHAK-NEB12-MATH',
    description: 'राष्ट्रिय परीक्षा बोर्ड (NEB) को नयाँ पाठ्क्रम अनुसार क्यालकुलस, भेक्टर, प्रोबाबामिलिटी र नमुना प्रश्न समाधान।',
    curriculumType: 'NEB'
  },
  {
    id: 'crs-np-103',
    code: 'SEE-SCI-10',
    title: 'SEE कक्षा १० अनिवार्य विज्ञान तथा प्रविधि (Science & Tech)',
    grade: 'कक्षा १० (SEE Board)',
    subject: 'विज्ञान तथा प्रविधि (Science & Technology)',
    studentCount: 65,
    nextSchedule: 'भोलि बिहान ७:०० बजे (Tomorrow at 7:00 AM)',
    syllabusProgress: 82,
    accentColor: 'teal',
    roomCode: 'SIKSHAK-SEE-SCI',
    description: 'CDC नेपालको नयाँ विशिष्टीकरण तालिका (Specification Grid) अनुसार भौतिक, रसायन, जीव र खगोल विज्ञानको अभ्यास।',
    curriculumType: 'SEE'
  },
  {
    id: 'crs-np-104',
    code: 'LP-CDC-PEDAGOGY',
    title: 'दैनिक पाठ योजना तथा शिक्षण सामग्री निर्माण कार्यशाला',
    grade: 'सामुदायिक तथा निजी विद्यालय शिक्षकहरूका लागि',
    subject: 'शिक्षक क्षमता विकास (Teacher Professional Development)',
    studentCount: 110,
    nextSchedule: 'शनिबार बिहान ८:०० बजे (Saturday at 8:00 AM)',
    syllabusProgress: 90,
    accentColor: 'indigo',
    roomCode: 'SIKSHAK-PEDAGOGY-ROOM',
    description: 'सक्षमतामा आधारित पाठ्यक्रम (Competency-Based Curriculum) मा आधारित दैनिक पाठ योजना र मूल्याङ्कन रुब्रिक्स।',
    curriculumType: 'CDC'
  }
];

export const INITIAL_SCHEDULE: ScheduleEvent[] = [
  {
    id: 'sch-np-1',
    title: 'शिक्षक सेवा आयोग: शिक्षा ऐन र नियमावली सम्बन्धी बहुवैकल्पिक प्रश्न (MCQs)',
    courseCode: 'TSC-GEN-01',
    courseTitle: 'शिक्षक सेवा आयोग (TSC) प्रथम पत्र',
    startTime: '०६:३० AM',
    endTime: '०७:४५ AM',
    day: 'Sunday',
    type: 'live',
    roomCode: 'SIKSHAK-TSC-LIVE',
    studentsEnrolled: 84,
    status: 'live'
  },
  {
    id: 'sch-np-2',
    title: 'NEB Class 12: Derivatives of Trigonometric Functions & Applications',
    courseCode: 'NEB-MATH-12',
    courseTitle: 'कक्षा १२ ऐच्छिक गणित',
    startTime: '०३:३० PM',
    endTime: '०४:४५ PM',
    day: 'Sunday',
    type: 'lecture',
    roomCode: 'SIKSHAK-NEB12-MATH',
    studentsEnrolled: 52,
    status: 'upcoming'
  },
  {
    id: 'sch-np-3',
    title: 'SEE Class 10: रासायनिक प्रतिक्रिया र अम्ल, क्षार तथा लवण (Model Questions)',
    courseCode: 'SEE-SCI-10',
    courseTitle: 'SEE कक्षा १० अनिवार्य विज्ञान',
    startTime: '०५:३० PM',
    endTime: '०६:३० PM',
    day: 'Monday',
    type: 'live',
    roomCode: 'SIKSHAK-SEE-SCI',
    studentsEnrolled: 65,
    status: 'upcoming'
  }
];

export const INITIAL_RESOURCES: ResourceItem[] = [
  {
    id: 'res-np-1',
    title: 'शिक्षक सेवा आयोग (TSC) प्रा.वि., नि.मा.वि. र मा.वि. नमुना प्रश्नोत्तर संग्रह (५० सेट)',
    subject: 'शिक्षक सेवा तयारी (TSC)',
    grade: 'खुला तथा आन्तरिक प्रतियोगिता',
    curriculum: 'TSC',
    format: 'PDF',
    fileSize: '4.8 MB',
    downloads: 3820,
    rating: 4.9,
    uploaderName: 'नारायण प्रसाद शर्मा (मा.वि. शिक्षक)',
    dateAdded: 'भदौ २४, २०८१',
    tag: 'TSC Model Set'
  },
  {
    id: 'res-np-2',
    title: 'कक्षा १० अनिवार्य गणित दैनिक पाठ योजना (Daily Lesson Plans - Full Syllabus CDC)',
    subject: 'अनिवार्य गणित (C. Math)',
    grade: 'कक्षा १० (SEE)',
    curriculum: 'CDC',
    format: 'DOCX',
    fileSize: '3.2 MB',
    downloads: 2450,
    rating: 5.0,
    uploaderName: 'शिक्षक हब स्रोत समूह (SikshakHub Resource Cell)',
    dateAdded: 'भदौ २२, २०८१',
    tag: 'पाठ योजना (Lesson Plan)'
  },
  {
    id: 'res-np-3',
    title: 'NEB Class 12 Physics Complete Handwritten Revision Notes & Formula Book',
    subject: 'Physics',
    grade: 'Class 12 (NEB)',
    curriculum: 'NEB',
    format: 'PDF',
    fileSize: '6.4 MB',
    downloads: 1980,
    rating: 4.8,
    uploaderName: 'ई. सन्तोष खतिवडा (KMC College)',
    dateAdded: 'भदौ १८, २०८१',
    tag: 'Revision Notes'
  },
  {
    id: 'res-np-4',
    title: 'SEE 2081 विज्ञान तथा प्रविधि नयाँ ग्रिड अनुसारको सम्भावित नमुना प्रश्नपत्र (हल सहित)',
    subject: 'विज्ञान तथा प्रविधि (Science)',
    grade: 'कक्षा १० (SEE)',
    curriculum: 'SEE',
    format: 'PDF',
    fileSize: '2.9 MB',
    downloads: 4120,
    rating: 4.9,
    uploaderName: 'रमेश पौडेल (विज्ञान शिक्षक)',
    dateAdded: 'भदौ १५, २०८१',
    tag: 'SEE Model Paper'
  },
  {
    id: 'res-np-5',
    title: 'शिक्षक अध्यापन अनुमतिपत्र (Teaching License) प्राथमिक तथा निम्न माध्यमिक पाठ्यक्रम र हातेपुस्तिका',
    subject: 'शिक्षक अनुमतिपत्र (License)',
    grade: 'अध्यापन अनुमतिपत्र',
    curriculum: 'TSC',
    format: 'PDF',
    fileSize: '3.7 MB',
    downloads: 5120,
    rating: 5.0,
    uploaderName: 'शिक्षक सेवा आयोग पूर्व-परीक्षक मञ्च',
    dateAdded: 'भदौ १०, २०८१',
    tag: 'अध्यापन अनुमतिपत्र'
  }
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'stu-np-1',
    name: 'प्रविण कार्की (Pravin Karki)',
    email: 'pravin.karki@gmail.com',
    phone: '9860112233',
    rollNo: 'TSC-01',
    enrolledCourse: 'शिक्षक सेवा आयोग (TSC) प्रथम पत्र',
    attendanceRate: 96,
    gradeAverage: '८८%',
    lastActive: '१० मिनेट अघि',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=120&auto=format&fit=crop',
    status: 'honor-roll'
  },
  {
    id: 'stu-np-2',
    name: 'सृष्टि थापा (Srishti Thapa)',
    email: 'srishti.thapa@gmail.com',
    phone: '9841889900',
    rollNo: 'TSC-09',
    enrolledCourse: 'शिक्षक सेवा आयोग (TSC) प्रथम पत्र',
    attendanceRate: 98,
    gradeAverage: '९२%',
    lastActive: '२५ मिनेट अघि',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=120&auto=format&fit=crop',
    status: 'honor-roll'
  },
  {
    id: 'stu-np-3',
    name: 'अमित कुमार साह (Amit Kr. Sah)',
    email: 'amit.sah@gmail.com',
    phone: '9812334455',
    rollNo: 'M12-14',
    enrolledCourse: 'कक्षा १२ ऐच्छिक गणित',
    attendanceRate: 88,
    gradeAverage: '८४%',
    lastActive: '१ घण्टा अघि',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
    status: 'active'
  },
  {
    id: 'stu-np-4',
    name: 'बिन्दु घिमिरे (Bindu Ghimire)',
    email: 'bindu.g@gmail.com',
    phone: '9801223344',
    rollNo: 'SEE-22',
    enrolledCourse: 'SEE कक्षा १० अनिवार्य विज्ञान',
    attendanceRate: 94,
    gradeAverage: '९०%',
    lastActive: 'भर्खरै',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop',
    status: 'active'
  }
];

export const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-np-1',
    title: 'TSC नमुना परीक्षा १: नेपालको संविधान र शिक्षा ऐन बहुवैकल्पिक उत्तरपुस्तिका',
    courseTitle: 'शिक्षक सेवा आयोग प्रथम पत्र',
    dueDate: 'असोज ५, २०८१',
    submittedCount: 78,
    totalStudents: 84,
    status: 'needs_grading'
  },
  {
    id: 'asg-np-2',
    title: 'कक्षा १२ गणित: Derivatives & Tangents Homework Sheet #4',
    courseTitle: 'कक्षा १२ ऐच्छिक गणित',
    dueDate: 'असोज ८, २०८१',
    submittedCount: 46,
    totalStudents: 52,
    status: 'in_progress'
  },
  {
    id: 'asg-np-3',
    title: 'SEE Science: रासायनिक समीकरण सन्तुलन तथा आवर्त तालिका अभ्यास',
    courseTitle: 'SEE कक्षा १० विज्ञान',
    dueDate: 'असोज २, २०८१',
    submittedCount: 65,
    totalStudents: 65,
    status: 'completed'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-np-1',
    title: 'शिक्षक सेवा आयोग (TSC) खुला प्रतियोगितात्मक परीक्षा सम्बन्धी जरुरी सूचना',
    message: 'माध्यमिक र निम्न माध्यमिक तहको प्रथम पत्रको तयारी कक्षा दैनिक बिहान ६:३० बजे प्रत्यक्ष (Live) सञ्चालन भइरहेको छ। रेकर्डेड भिडियो तथा नमुना प्रश्नहरू रिसोर्स हबमा उपलब्ध छन्।',
    date: 'आज बिहान ७:०० बजे',
    targetCourse: 'TSC Aspirants',
    priority: 'urgent'
  },
  {
    id: 'ann-np-2',
    title: 'सामुदायिक तथा निजी विद्यालयहरूका लागि नयाँ पाठ योजना फारम उपलब्ध',
    message: 'पाठ्यक्रम विकास केन्द्र (CDC) को नयाँ निर्देशन अनुसारको दैनिक पाठ योजना (Daily Lesson Plan) को एडिट गर्न मिल्ने Word फाइल अपलोड गरिएको छ।',
    date: 'हिजो',
    targetCourse: 'All Teachers',
    priority: 'normal'
  }
];
