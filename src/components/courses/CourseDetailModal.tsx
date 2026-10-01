import React, { useState } from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  PlayCircle,
  FileText,
  HelpCircle,
  Download,
  Award,
  Calendar,
  Users,
  Clock,
  Star,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Video,
  Share2,
  GraduationCap
} from 'lucide-react';
import { HubCourse, CourseLesson } from '../../types';
import { Language } from '../../data/translations';

interface CourseDetailModalProps {
  course: HubCourse;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onEnrollToggle: (courseId: string) => void;
  onLessonToggleComplete: (courseId: string, lessonId: string) => void;
  onToast: (msg: string) => void;
  onLaunchLive?: (course: HubCourse) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  isOpen,
  onClose,
  language,
  onEnrollToggle,
  onLessonToggleComplete,
  onToast,
  onLaunchLive,
}) => {
  const [activeTab, setActiveTab] = useState<'curriculum' | 'instructor' | 'materials' | 'certificate'>('curriculum');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'lic-mod-1': true,
    'ict-mod-1': true,
    'tpd-mod-1': true,
    'math-mod-1': true,
    'see-mod-1': true,
    'neb-mod-1': true,
    'pri-mod-1': true,
  });
  const [selectedLesson, setSelectedLesson] = useState<CourseLesson | null>(
    course.modules[0]?.lessons[0] || null
  );
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  if (!isOpen) return null;

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const totalLessonsCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessonsCount = course.modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
    0
  );
  const calculatedProgress =
    totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Top Header Banner */}
        <div className="relative bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {course.code}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/10 text-slate-200">
              {course.level}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {course.rating} ({course.reviewCount})
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-400 text-slate-950">
              {course.priceTag}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
            {language === 'np' ? course.title : course.titleEn}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 mt-2 line-clamp-2 max-w-3xl">
            {course.description}
          </p>

          {/* Quick Meta Row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 pt-3 border-t border-white/10 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-7 h-7 rounded-full object-cover border border-white/30"
              />
              <span className="font-semibold text-white">{course.instructor.name}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{course.totalHours}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>{totalLessonsCount} {language === 'np' ? 'पाठहरू' : 'Lessons'}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>{course.studentCount.toLocaleString()} {language === 'np' ? 'शिक्षार्थी' : 'Students'}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>{course.batchSchedule}</span>
            </div>
          </div>
        </div>

        {/* Enrollment & Action Bar */}
        <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            {course.enrolled ? (
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {language === 'np' ? 'दर्ता गरिएको छ (Enrolled)' : 'Enrolled'}
                </span>
                <div className="text-xs">
                  <span className="font-bold text-slate-700">
                    {language === 'np' ? 'प्रगति:' : 'Progress:'} {calculatedProgress}% ({completedLessonsCount}/{totalLessonsCount})
                  </span>
                  <div className="w-36 bg-slate-200 h-2 rounded-full overflow-hidden mt-1">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${calculatedProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <span className="text-xs text-slate-600 font-medium">
                {language === 'np'
                  ? 'निःशुल्क दर्ता गरी पाठ्यक्रमका सम्पूर्ण पाठहरू र नोटहरू प्राप्त गर्नुहोस्।'
                  : 'Enroll for free to access all lessons, notes, and interactive live batches.'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onEnrollToggle(course.id);
                onToast(
                  course.enrolled
                    ? `Course "${course.title}" enrollment updated.`
                    : `🎉 Successfully enrolled in "${course.title}"!`
                );
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                course.enrolled
                  ? 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
              }`}
            >
              {course.enrolled ? (
                <span>{language === 'np' ? 'दर्ता रद्द गर्नुहोस्' : 'Unenroll'}</span>
              ) : (
                <>
                  <GraduationCap className="w-4 h-4" />
                  <span>{language === 'np' ? 'निःशुल्क दर्ता गर्नुहोस्' : 'Enroll Now (Free)'}</span>
                </>
              )}
            </button>

            {onLaunchLive && (
              <button
                onClick={() => onLaunchLive(course)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs"
              >
                <Video className="w-4 h-4" />
                <span>{language === 'np' ? 'लाइभ कक्षामा जोडिनुहोस्' : 'Join Live Class'}</span>
              </button>
            )}

            <button
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                onToast('Course link copied to clipboard!');
              }}
              className="p-2 bg-white hover:bg-slate-100 text-slate-600 rounded-lg border border-slate-200"
              title="Share Course"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-200 px-6 bg-white gap-6 text-xs font-bold overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`py-3.5 border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'curriculum'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'np' ? 'पाठ्यक्रम तथा पाठहरू' : 'Curriculum & Lessons'}</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">
              {totalLessonsCount}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('instructor')}
            className={`py-3.5 border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'instructor'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{language === 'np' ? 'प्रशिक्षक प्रोफाइल' : 'Instructor'}</span>
          </button>

          <button
            onClick={() => setActiveTab('materials')}
            className={`py-3.5 border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'materials'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{language === 'np' ? 'अध्ययन सामग्री तथा नोट' : 'Study Notes & PDFs'}</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">
              {course.materials.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('certificate')}
            className={`py-3.5 border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'certificate'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{language === 'np' ? 'प्रमाणपत्र (Certificate)' : 'Certificate'}</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          {/* TAB 1: CURRICULUM */}
          {activeTab === 'curriculum' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (8 cols): Interactive Lesson Player or Lesson List */}
              <div className="lg:col-span-8 space-y-4">
                {/* Active Lesson Preview / Player Box */}
                {selectedLesson && (
                  <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800">
                          {selectedLesson.type}
                        </span>
                        <span className="text-xs text-slate-500">{selectedLesson.duration}</span>
                      </div>

                      <button
                        onClick={() => {
                          onLessonToggleComplete(course.id, selectedLesson.id);
                          onToast(
                            selectedLesson.completed
                              ? 'Lesson marked as unread'
                              : 'Lesson marked as complete! 🎉'
                          );
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                          selectedLesson.completed
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            selectedLesson.completed ? 'text-emerald-600' : 'text-slate-400'
                          }`}
                        />
                        <span>
                          {selectedLesson.completed
                            ? language === 'np'
                              ? 'सकियो (Completed)'
                              : 'Completed'
                            : language === 'np'
                            ? 'सकिएको चिन्ह लगाउनुहोस्'
                            : 'Mark Complete'}
                        </span>
                      </button>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-base mb-3">
                      {selectedLesson.title}
                    </h3>

                    {/* Media Mock Player */}
                    <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center text-white p-6 group">
                      {isPlayingVideo ? (
                        <div className="text-center space-y-3 p-4">
                          <div className="w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center mx-auto animate-pulse">
                            <PlayCircle className="w-6 h-6" />
                          </div>
                          <p className="text-sm font-semibold text-slate-200">
                            {language === 'np'
                              ? 'भिडियो लेक्चर चलिरहेको छ (HD 1080p Stream)'
                              : 'Playing Recorded Lecture (HD 1080p)'}
                          </p>
                          <p className="text-xs text-slate-400">
                            {course.instructor.name} • {course.code}
                          </p>
                          <button
                            onClick={() => setIsPlayingVideo(false)}
                            className="px-3 py-1 bg-white/20 hover:bg-white/30 text-white rounded-lg text-xs font-bold"
                          >
                            {language === 'np' ? 'रोक्नुहोस् (Pause)' : 'Pause'}
                          </button>
                        </div>
                      ) : (
                        <div className="text-center space-y-3">
                          <button
                            onClick={() => setIsPlayingVideo(true)}
                            className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg hover:scale-105 transition-all"
                          >
                            <PlayCircle className="w-8 h-8 ml-0.5" />
                          </button>
                          <p className="text-xs text-slate-300 font-medium">
                            {language === 'np'
                              ? 'भिडियो लेक्चर सुरु गर्न क्लिक गर्नुहोस्'
                              : 'Click to start video lecture'}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Lesson Objectives & Handout notes */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span>{language === 'np' ? 'अडियो/भिडियो तथा पीडीएफ समावेश' : 'Includes Audio, Video & PDF Notes'}</span>
                      <button
                        onClick={() => onToast(`Opening notes for: ${selectedLesson.title}`)}
                        className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? 'पाठ टिप्पणी हेर्नुहोस्' : 'View Lecture Notes'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Modules Accordion */}
                <div className="space-y-3">
                  <h4 className="text-sm font-extrabold text-slate-900 flex items-center justify-between">
                    <span>{language === 'np' ? 'पाठ्यक्रमका एकाइहरू (Modules)' : 'Course Modules'}</span>
                    <span className="text-xs text-slate-500 font-normal">
                      {course.modules.length} {language === 'np' ? 'एकाइ' : 'Modules'} • {totalLessonsCount} {language === 'np' ? 'पाठ' : 'Lessons'}
                    </span>
                  </h4>

                  {course.modules.map((mod, modIdx) => {
                    const isExpanded = expandedModules[mod.id] ?? false;
                    const modLessonsCompleted = mod.lessons.filter((l) => l.completed).length;

                    return (
                      <div
                        key={mod.id}
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs"
                      >
                        <button
                          onClick={() => toggleModule(mod.id)}
                          className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors"
                        >
                          <div className="space-y-0.5 pr-2">
                            <span className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider">
                              {language === 'np' ? `एकाइ ${modIdx + 1}` : `Unit ${modIdx + 1}`}
                            </span>
                            <h5 className="font-bold text-slate-900 text-sm">{mod.title}</h5>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs text-slate-500 font-medium">
                              {modLessonsCompleted}/{mod.lessons.length}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="border-t border-slate-100 divide-y divide-slate-100 bg-slate-50/40">
                            {mod.lessons.map((les) => {
                              const isSelected = selectedLesson?.id === les.id;

                              return (
                                <div
                                  key={les.id}
                                  onClick={() => setSelectedLesson(les)}
                                  className={`p-3 sm:px-4 flex items-center justify-between cursor-pointer transition-colors ${
                                    isSelected
                                      ? 'bg-emerald-50/80 border-l-4 border-emerald-600'
                                      : 'hover:bg-white'
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0 pr-2">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onLessonToggleComplete(course.id, les.id);
                                        onToast(
                                          les.completed
                                            ? 'Lesson marked incomplete'
                                            : 'Lesson marked completed!'
                                        );
                                      }}
                                      className="shrink-0 text-slate-400 hover:text-emerald-600 transition-colors"
                                    >
                                      {les.completed ? (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                                      ) : (
                                        <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                                      )}
                                    </button>

                                    <div className="min-w-0">
                                      <p
                                        className={`text-xs font-semibold truncate ${
                                          isSelected ? 'text-emerald-950 font-bold' : 'text-slate-800'
                                        }`}
                                      >
                                        {les.title}
                                      </p>
                                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                                        <span className="capitalize">{les.type}</span>
                                        <span>•</span>
                                        <span>{les.duration}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="shrink-0 flex items-center gap-1.5">
                                    {les.type === 'video' && <PlayCircle className="w-3.5 h-3.5 text-slate-400" />}
                                    {les.type === 'quiz' && <HelpCircle className="w-3.5 h-3.5 text-amber-500" />}
                                    {les.type === 'live' && <Video className="w-3.5 h-3.5 text-rose-500" />}
                                    {les.type === 'pdf' && <FileText className="w-3.5 h-3.5 text-blue-500" />}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column (4 cols): Course Highlights & Objectives */}
              <div className="lg:col-span-4 space-y-4">
                {/* Course Objectives */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
                  <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'np' ? 'यस कोर्सबाट के सिक्नुहुनेछ?' : 'What you will learn'}</span>
                  </h4>

                  <ul className="space-y-2 text-xs text-slate-600">
                    {course.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Batch Schedule Card */}
                <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-xl p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300">
                      LIVE BATCH
                    </span>
                    <span className="text-[11px] text-slate-400">२०८१ नयाँ समूह</span>
                  </div>

                  <h5 className="font-extrabold text-sm text-white">
                    {language === 'np' ? 'प्रत्यक्ष अन्तरक्रियात्मक सत्र' : 'Live Interactive Schedule'}
                  </h5>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {course.batchSchedule}
                  </p>

                  <div className="pt-2 border-t border-white/10 text-[11px] text-slate-400">
                    {language === 'np'
                      ? 'छुट्नु भएका सबै लाइभ कक्षाहरूको HD रेकर्डिङ तुरुन्त उपलब्ध हुन्छ।'
                      : 'All missed live sessions are recorded in full HD and stored in your library.'}
                  </div>
                </div>

                {/* Need Assistance Card */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs text-xs space-y-2">
                  <h5 className="font-bold text-slate-900">
                    {language === 'np' ? 'सहयोग वा सोधपुछ?' : 'Need Help or Inquiry?'}
                  </h5>
                  <p className="text-slate-500">
                    {language === 'np'
                      ? 'पाठ्यक्रम, लाइभ ब्याच वा प्राविधिक सहयोगका लागि SikshakHub सपोर्टमा सम्पर्क गर्नुहोस्।'
                      : 'Contact SikshakHub support for curriculum, batch changes, or technical assistance.'}
                  </p>
                  <p className="font-mono text-emerald-700 font-bold">
                    info@sikshakhub.com | ९८५१०२४८२०
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INSTRUCTOR */}
          {activeTab === 'instructor' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs max-w-2xl mx-auto space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-emerald-500 shadow-xs"
                />
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{course.instructor.name}</h3>
                  <p className="text-xs text-emerald-800 font-semibold mt-0.5">
                    {course.instructor.title}
                  </p>
                  <p className="text-xs text-slate-500">{course.instructor.institution}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">अनुभव</span>
                  <span className="font-bold text-slate-800">{course.instructor.experience}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">रेटिङ</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {course.instructor.rating} / ५.०
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">कुल विद्यार्थी</span>
                  <span className="font-bold text-slate-800">{course.studentCount.toLocaleString()}+</span>
                </div>
              </div>

              <div className="text-xs text-slate-600 leading-relaxed space-y-2">
                <p>
                  {language === 'np'
                    ? `${course.instructor.name} नेपालको शिक्षा क्षेत्र, शिक्षक सेवा आयोग र पाठ्यक्रम विकासमा लामो समयदेखि सक्रिय अनुभवी प्रशिक्षक हुनुहुन्छ। हजारौँ शिक्षक तथा विद्यार्थीहरू उहाँको मार्गदर्शनबाट लाभान्वित भइसकेका छन्।`
                    : `${course.instructor.name} is an experienced mentor and pedagogy specialist in Nepal, having trained thousands of teachers and students across government and private institutions.`}
                </p>
                <p>
                  {language === 'np'
                    ? 'उहाँले शिक्षण सिकाइलाई बालकेन्द्रित, प्रविधिमैत्री र परीक्षा-केन्द्रित बनाउन विशेष शैली अपनाउनुहुन्छ।'
                    : 'Specializes in competency-based learning, practical exam shortcuts, and smart classroom integrations.'}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                <button
                  onClick={() => onToast(`Message request sent to ${course.instructor.name}`)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg"
                >
                  {language === 'np' ? 'प्रशिक्षकलाई सन्देश पठाउनुहोस्' : 'Send Message to Instructor'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: MATERIALS */}
          {activeTab === 'materials' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">
                    {language === 'np' ? 'कोर्स सम्बन्धी डाउनलोड सामग्रीहरू' : 'Downloadable Study Handouts & Notes'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {language === 'np'
                      ? 'सबै पीडीएफ नोटहरू, प्रश्न बैंक र सूत्र चार्टहरू डाउनलोड गरी अफलाइन पढ्न सक्नुहुन्छ।'
                      : 'Download all lesson notes, question banks, and formula charts for offline revision.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {course.materials.map((mat, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {mat.type}
                        </span>
                        <span className="text-slate-400 font-mono text-[11px]">{mat.size}</span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-sm line-clamp-2">{mat.title}</h5>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">PDF Document</span>
                      <button
                        onClick={() => onToast(`Downloading "${mat.title}"...`)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg inline-flex items-center gap-1.5 shadow-2xs"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CERTIFICATE */}
          {activeTab === 'certificate' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs max-w-2xl mx-auto text-center space-y-5">
              <div className="w-14 h-14 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto shadow-xs">
                <Award className="w-8 h-8 text-amber-700" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {language === 'np' ? 'SikshakHub आधिकारिक सहभागिता प्रमाणपत्र' : 'SikshakHub Verified Certificate'}
                </h3>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  {language === 'np'
                    ? 'यस कोर्सका सबै एकाइहरू पूरा गरेपछि तपाईँलाई आधिकारिक डिजिटल प्रमाणपत्र प्रदान गरिन्छ।'
                    : 'Upon completing all lessons and quizzes in this course, you earn an official SikshakHub verified certificate.'}
                </p>
              </div>

              {/* Certificate Mockup Frame */}
              <div className="border-4 border-double border-amber-300/80 bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 p-6 rounded-xl shadow-inner text-center space-y-3">
                <p className="text-[11px] font-extrabold text-amber-800 uppercase tracking-widest">
                  SIKSHAKHUB CERTIFICATE OF COMPLETION
                </p>
                <h4 className="text-base font-extrabold text-slate-900 font-serif">
                  {course.title}
                </h4>
                <p className="text-xs text-slate-600">
                  प्रमाणित गरिन्छ कि शिक्षार्थीले यस कोर्सका सम्पूर्ण {totalLessonsCount} पाठ तथा अभ्यास सफलतापूर्वक सम्पन्न गर्नुभएको छ।
                </p>
                <div className="pt-3 flex items-center justify-between text-[11px] text-slate-500 border-t border-amber-200/80">
                  <span>Instructor: {course.instructor.name}</span>
                  <span className="font-mono font-bold text-emerald-800">ID: SKH-2081-{course.code}</span>
                </div>
              </div>

              <div className="pt-2">
                {calculatedProgress >= 100 ? (
                  <button
                    onClick={() => onToast(`Downloading Certificate for "${course.title}" (PDF)...`)}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs inline-flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>{language === 'np' ? 'प्रमाणपत्र डाउनलोड गर्नुहोस् (PDF)' : 'Download Certificate (PDF)'}</span>
                  </button>
                ) : (
                  <p className="text-xs font-bold text-slate-500">
                    {language === 'np'
                      ? `प्रमाणपत्र अनलक गर्न बाँकी पाठहरू पूरा गर्नुहोस् (हाल ${calculatedProgress}% पूरा भयो)`
                      : `Complete remaining lessons to unlock your certificate (Currently ${calculatedProgress}% complete)`}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
