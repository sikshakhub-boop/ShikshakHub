import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  BookOpen,
  Search,
  CheckCircle2,
  Clock,
  Users,
  Star,
  Award,
  Plus,
  PlayCircle,
  Video,
  Sparkles,
  Calendar,
  Layers,
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';
import { HubCourse, CourseCategory } from '../../types';
import { Language } from '../../data/translations';
import { CourseDetailModal } from './CourseDetailModal';
import { NewCourseModal } from './NewCourseModal';

interface CoursesViewProps {
  courses: HubCourse[];
  language: Language;
  onToast: (msg: string) => void;
  onUpdateCourse: (course: HubCourse) => void;
  onAddCourse: (course: HubCourse) => void;
  onLaunchLive?: (course: HubCourse) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  courses,
  language,
  onToast,
  onUpdateCourse,
  onAddCourse,
  onLaunchLive,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'newest'>('popular');

  // Modals state
  const [activeCourseDetail, setActiveCourseDetail] = useState<HubCourse | null>(null);
  const [newCourseModalOpen, setNewCourseModalOpen] = useState(false);

  // Enrolled courses
  const enrolledCourses = useMemo(() => courses.filter((c) => c.enrolled), [courses]);
  const primaryActiveCourse = enrolledCourses[0] || null;

  // Filtered courses
  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        // Category filter
        if (selectedCategory === 'my_courses') {
          if (!c.enrolled) return false;
        } else if (selectedCategory === 'tsc_all') {
          if (c.category !== 'tsc' && c.category !== 'license') return false;
        } else if (selectedCategory === 'tpd_ict') {
          if (c.category !== 'tpd' && c.category !== 'ict') return false;
        } else if (selectedCategory === 'board') {
          if (c.category !== 'board') return false;
        } else if (selectedCategory === 'free') {
          if (!c.priceTag.toLowerCase().includes('निःशुल्क') && !c.priceTag.toLowerCase().includes('free')) return false;
        }

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = c.title.toLowerCase().includes(q) || c.titleEn.toLowerCase().includes(q);
          const matchCode = c.code.toLowerCase().includes(q);
          const matchInstructor = c.instructor.name.toLowerCase().includes(q);
          const matchSubject = c.subject.toLowerCase().includes(q);
          const matchLevel = c.level.toLowerCase().includes(q);
          if (!matchTitle && !matchCode && !matchInstructor && !matchSubject && !matchLevel) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return b.id.localeCompare(a.id);
        return b.studentCount - a.studentCount;
      });
  }, [courses, selectedCategory, searchQuery, sortBy]);

  const handleToggleEnroll = (courseId: string) => {
    const target = courses.find((c) => c.id === courseId);
    if (target) {
      const updated = {
        ...target,
        enrolled: !target.enrolled,
        studentCount: target.enrolled ? target.studentCount - 1 : target.studentCount + 1,
        progress: target.enrolled ? 0 : target.progress || 10,
      };
      onUpdateCourse(updated);
      if (activeCourseDetail && activeCourseDetail.id === courseId) {
        setActiveCourseDetail(updated);
      }
    }
  };

  const handleLessonToggleComplete = (courseId: string, lessonId: string) => {
    const target = courses.find((c) => c.id === courseId);
    if (!target) return;

    const updatedModules = target.modules.map((m) => ({
      ...m,
      lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, completed: !l.completed } : l)),
    }));

    const totalLessons = updatedModules.reduce((acc, m) => acc + m.lessons.length, 0);
    const completedCount = updatedModules.reduce(
      (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
      0
    );
    const newProgress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    const updatedCourse = {
      ...target,
      enrolled: true,
      modules: updatedModules,
      progress: newProgress,
    };

    onUpdateCourse(updatedCourse);
    if (activeCourseDetail && activeCourseDetail.id === courseId) {
      setActiveCourseDetail(updatedCourse);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-purple-100 text-purple-900 border border-purple-200">
              {language === 'np' ? 'शिक्षक अनलाइन एकेडेमी' : 'Teacher Online Academy'}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              TSC • TPD • SEE • Board Prep
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {language === 'np' ? 'अनलाइन कोर्सहरू तथा लाइभ ब्याचहरू' : 'Online Courses & Live Batches'}
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            {language === 'np'
              ? 'शिक्षक सेवा आयोग (TSC), अध्यापन अनुमतिपत्र, शिक्षण सीप विकास (ICT) र विद्यालय तहका गुणस्तरीय अनलाइन कोर्सहरू।'
              : 'Official TSC exam preparation, teaching licenses, classroom ICT workshops, and board revision courses.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setNewCourseModalOpen(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs inline-flex items-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'np' ? 'नयाँ कोर्स सिर्जना गर्नुहोस्' : 'Create / Publish Course'}</span>
          </button>
        </div>
      </div>

      {/* Top Summary Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 block uppercase">
              {language === 'np' ? 'मेरा कोर्सहरू' : 'Enrolled Courses'}
            </span>
            <span className="text-xl font-extrabold text-emerald-700">
              {enrolledCourses.length} {language === 'np' ? 'वटा' : 'Batches'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 block uppercase">
              {language === 'np' ? 'उपलब्ध कोर्स' : 'Available Courses'}
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              {courses.length} {language === 'np' ? 'वटा' : 'Total'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 block uppercase">
              {language === 'np' ? 'लाइभ ब्याचहरू' : 'Live Batches'}
            </span>
            <span className="text-xl font-extrabold text-rose-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span>
              {language === 'np' ? 'बिहान र साँझ' : 'Morning & Eve'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
            <Video className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 block uppercase">
              {language === 'np' ? 'सहभागिता प्रमाणपत्र' : 'Certifications'}
            </span>
            <span className="text-xl font-extrabold text-amber-700">
              {language === 'np' ? 'सत्यापित डिजिटल' : 'Verified'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Featured "Continue Learning" Card (if user has enrolled courses) */}
      {primaryActiveCourse && (
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-xl p-5 sm:p-6 shadow-md border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-400 text-slate-950 uppercase tracking-wider">
                {language === 'np' ? 'सिकाइ जारी राख्नुहोस्' : 'Continue Learning'}
              </span>
              <span className="text-xs text-emerald-300 font-mono font-bold">
                {primaryActiveCourse.code}
              </span>
              <span className="text-xs text-slate-400">• {primaryActiveCourse.level}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              {primaryActiveCourse.title}
            </h3>

            <p className="text-xs text-slate-300 line-clamp-1">
              {primaryActiveCourse.description}
            </p>

            <div className="space-y-1 pt-1 max-w-md">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>{language === 'np' ? 'पाठ्यक्रम प्रगति' : 'Syllabus Progress'}</span>
                <span className="text-emerald-300 font-bold">{primaryActiveCourse.progress}%</span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${primaryActiveCourse.progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveCourseDetail(primaryActiveCourse)}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-lg shadow-xs inline-flex items-center gap-2 transition-transform hover:scale-102"
            >
              <PlayCircle className="w-4 h-4" />
              <span>{language === 'np' ? 'कक्षा सुरु गर्नुहोस्' : 'Resume Lesson'}</span>
            </button>

            {onLaunchLive && (
              <button
                onClick={() => onLaunchLive(primaryActiveCourse)}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-lg border border-white/20 inline-flex items-center gap-2 transition-colors"
              >
                <Video className="w-4 h-4 text-rose-400" />
                <span>{language === 'np' ? 'लाइभ कोठामा जानुहोस्' : 'Live Room'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {language === 'np' ? 'सबै कोर्सहरू' : 'All Courses'} ({courses.length})
          </button>

          <button
            onClick={() => setSelectedCategory('my_courses')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              selectedCategory === 'my_courses'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'मेरा कोर्सहरू' : 'My Enrolled'}</span>
            <span className="px-1.5 rounded-md text-[10px] bg-white/20 font-mono">
              {enrolledCourses.length}
            </span>
          </button>

          <button
            onClick={() => setSelectedCategory('tsc_all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'tsc_all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🎯 {language === 'np' ? 'शिक्षक सेवा आयोग (TSC & License)' : 'TSC & License'}
          </button>

          <button
            onClick={() => setSelectedCategory('tpd_ict')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'tpd_ict'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            💻 {language === 'np' ? 'शिक्षक तालिम र ICT' : 'Teacher TPD & ICT'}
          </button>

          <button
            onClick={() => setSelectedCategory('board')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'board'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            📚 {language === 'np' ? 'SEE र +२ बोर्ड परीक्षा' : 'SEE & +2 Board'}
          </button>

          <button
            onClick={() => setSelectedCategory('free')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === 'free'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🆓 {language === 'np' ? 'निःशुल्क ब्याचहरू' : 'Free Batches'}
          </button>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'np'
                  ? 'कोर्स, शिक्षक, कोड वा विषय खोज्नुहोस्...'
                  : 'Search courses, instructor, code...'
              }
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
              {language === 'np' ? 'क्रमबद्ध गर्नुहोस्:' : 'Sort by:'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="p-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-semibold focus:outline-hidden focus:border-emerald-500"
            >
              <option value="popular">{language === 'np' ? 'धेरै विद्यार्थी (Popular)' : 'Most Enrolled'}</option>
              <option value="rating">{language === 'np' ? 'उच्च मूल्याङ्कन (Top Rated)' : 'Highest Rated'}</option>
              <option value="newest">{language === 'np' ? 'नयाँ कोर्स (Newest)' : 'Newest'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
          <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-extrabold text-slate-800">
            {language === 'np' ? 'कुनै कोर्स फेला परेन' : 'No courses found'}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {language === 'np'
              ? 'तपाईँको खोजसँग मेल खाने कोर्स भेटिएन। कृपया अर्को शब्द वा वर्ग छनोट गर्नुहोस्।'
              : 'Try searching with different keywords or clearing selected filters.'}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg"
          >
            {language === 'np' ? 'फिल्टरहरू रिसेट गर्नुहोस्' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((crs) => {
            const totalLessons = crs.modules.reduce((acc, m) => acc + m.lessons.length, 0);

            return (
              <div
                key={crs.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Card Header & Badge Strip */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                      {crs.code}
                    </span>

                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200">
                      {crs.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 font-medium block">
                      {crs.level}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mt-0.5">
                      {crs.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {crs.description}
                  </p>

                  {/* Instructor Pill */}
                  <div className="flex items-center gap-2.5 pt-1">
                    <img
                      src={crs.instructor.avatar}
                      alt={crs.instructor.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {crs.instructor.name}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {crs.instructor.institution}
                      </p>
                    </div>
                  </div>

                  {/* Meta Stats Row */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{crs.totalHours}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      <span>{totalLessons} {language === 'np' ? 'पाठ' : 'Lessons'}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-slate-700">{crs.rating}</span>
                      <span className="text-[10px] text-slate-400">({crs.reviewCount})</span>
                    </div>
                  </div>

                  {/* If Enrolled: Progress bar */}
                  {crs.enrolled && (
                    <div className="pt-2 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-emerald-800 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          {language === 'np' ? 'दर्ता गरिएको' : 'Enrolled'}
                        </span>
                        <span className="text-emerald-700">{crs.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                          style={{ width: `${crs.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700">
                    {crs.priceTag}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveCourseDetail(crs)}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 transition-colors"
                    >
                      {language === 'np' ? 'पाठ्यक्रम' : 'Curriculum'}
                    </button>

                    {crs.enrolled ? (
                      <button
                        onClick={() => setActiveCourseDetail(crs)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1 shadow-2xs"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'सिक्नुहोस्' : 'Continue'}</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          handleToggleEnroll(crs.id);
                          onToast(`🎉 Enrolled in "${crs.title}" successfully!`);
                        }}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg inline-flex items-center gap-1 shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'दर्ता' : 'Enroll'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Course Detail Modal */}
      {activeCourseDetail && (
        <CourseDetailModal
          course={activeCourseDetail}
          isOpen={!!activeCourseDetail}
          onClose={() => setActiveCourseDetail(null)}
          language={language}
          onEnrollToggle={handleToggleEnroll}
          onLessonToggleComplete={handleLessonToggleComplete}
          onToast={onToast}
          onLaunchLive={onLaunchLive}
        />
      )}

      {/* New Course Modal */}
      {newCourseModalOpen && (
        <NewCourseModal
          isOpen={newCourseModalOpen}
          onClose={() => setNewCourseModalOpen(false)}
          language={language}
          onAddCourse={(newCrs) => {
            onAddCourse(newCrs);
          }}
          onToast={onToast}
        />
      )}
    </div>
  );
};
