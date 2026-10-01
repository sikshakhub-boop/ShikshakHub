import React, { useState } from 'react';
import { X, BookOpen, Plus, Sparkles, GraduationCap } from 'lucide-react';
import { HubCourse, CourseCategory } from '../../types';
import { Language } from '../../data/translations';

interface NewCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onAddCourse: (course: HubCourse) => void;
  onToast: (msg: string) => void;
}

export const NewCourseModal: React.FC<NewCourseModalProps> = ({
  isOpen,
  onClose,
  language,
  onAddCourse,
  onToast,
}) => {
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState<CourseCategory>('tsc');
  const [level, setLevel] = useState('माध्यमिक तह (Secondary Level)');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [batchSchedule, setBatchSchedule] = useState('दैनिक बिहान ६:३० - ८:०० बजे');
  const [instructorName, setInstructorName] = useState('Narayan Prasad Sharma');
  const [totalHours, setTotalHours] = useState('३० घण्टा');
  const [accentColor, setAccentColor] = useState('emerald');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) {
      onToast('Please fill in course title and code.');
      return;
    }

    const newHubCourse: HubCourse = {
      id: `hub-crs-custom-${Date.now()}`,
      code: code.toUpperCase(),
      title: title.trim(),
      titleEn: title.trim(),
      category,
      level,
      subject: subject.trim() || 'General Pedagogy',
      instructor: {
        name: instructorName,
        title: 'वरिष्ठ प्रशिक्षक तथा शिक्षक',
        institution: 'SikshakHub Educator Network',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop',
        rating: 5.0,
        experience: '१०+ वर्ष अनुभव',
      },
      studentCount: 1,
      rating: 5.0,
      reviewCount: 1,
      totalHours,
      totalLessons: 12,
      batchSchedule,
      enrolled: true,
      progress: 0,
      accentColor,
      badge: 'नयाँ कोर्स',
      priceTag: 'निःशुल्क (Open Batch)',
      isCertified: true,
      description: description.trim() || 'SikshakHub मा शिक्षकहरूका लागि तयार पारिएको नयाँ अनलाइन कोर्स।',
      objectives: [
        'सम्बन्धित विषयवस्तुको स्पष्ट बुझाइ र सिकाइ सहजीकरण।',
        'नयाँ पाठ्यक्रम र परीक्षा प्रणाली अनुसार अभ्यास।',
        'शिक्षक तथा विद्यार्थीबीच प्रत्यक्ष अन्तरक्रिया।',
      ],
      modules: [
        {
          id: `mod-custom-1`,
          title: 'एकाइ १: पाठ्यक्रम परिचय तथा आधारभूत अवधारणाहरू',
          lessons: [
            { id: `les-c-1`, title: 'पाठ १: परिचयात्मक सत्र तथा पाठ्यक्रम रूपरेखा', duration: '४५ मिनेट', type: 'video' },
            { id: `les-c-2`, title: 'पाठ २: मुख्य सिकाइ उपलब्धि तथा उद्देश्यहरू', duration: '५० मिनेट', type: 'video' },
            { id: `les-c-3`, title: 'पाठ ३: नमुना प्रश्नोत्तर तथा छलफल सत्र', duration: '४० मिनेट', type: 'live' },
          ],
        },
      ],
      materials: [
        { title: 'पाठ्यक्रम रूपरेखा तथा अध्ययन नोट (PDF)', type: 'PDF Note', size: '२.५ MB' },
      ],
    };

    onAddCourse(newHubCourse);
    onToast(`Published new course "${newHubCourse.title}" successfully! 🎉`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-1 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>{language === 'np' ? 'नयाँ कोर्स सिर्जना' : 'Create Course'}</span>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            {language === 'np' ? 'नयाँ अनलाइन कोर्स / ब्याच थप्नुहोस्' : 'Add New Online Course or Batch'}
          </h2>
          <p className="text-xs text-emerald-100 mt-1">
            {language === 'np'
              ? 'तपाईँको विशेषज्ञता अनुसार शिक्षक वा विद्यार्थीहरूका लागि नयाँ अनलाइन कक्षा सुरु गर्नुहोस्।'
              : 'Launch a new online course or cohort for Nepali educators and learners.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'np' ? 'कोर्सको शीर्षक (Course Title) *' : 'Course Title *'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="उदा. शिक्षक सेवा आयोग प्रथम पत्र विशेष तयारी"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'np' ? 'कोर्स कोड (Code) *' : 'Course Code *'}
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="TSC-2081-NEW"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-mono font-bold uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'np' ? 'वर्ग (Category)' : 'Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CourseCategory)}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
              >
                <option value="tsc">शिक्षक सेवा आयोग (TSC Tayari)</option>
                <option value="license">अध्यापन अनुमतिपत्र (Teaching License)</option>
                <option value="ict">शिक्षक आईसीटी र प्रविधि (ICT in Education)</option>
                <option value="tpd">शिक्षक पेशागत विकास (TPD / CDC)</option>
                <option value="board">SEE तथा +2 बोर्ड परीक्षा (Board Exams)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'np' ? 'तह वा लक्षित वर्ग (Target Level)' : 'Target Level'}
              </label>
              <input
                type="text"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                placeholder="मा.वि. / नि.मा.वि. / कक्षा १०"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'np' ? 'विषय (Subject)' : 'Subject'}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="गणित / विज्ञान / सामान्य ज्ञान"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'np' ? 'समय तालिका (Batch Schedule)' : 'Batch Schedule'}
              </label>
              <input
                type="text"
                value={batchSchedule}
                onChange={(e) => setBatchSchedule(e.target.value)}
                placeholder="दैनिक बिहान ६:३० - ८:०० बजे"
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              {language === 'np' ? 'कोर्सको संक्षिप्त विवरण (Description)' : 'Course Description'}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="यस कोर्सको मुख्य उद्देश्य, पाठ्यक्रम ढाँचा र विद्यार्थीहरूले पाउने लाभहरू..."
              className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 font-medium"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {language === 'np' ? 'रद्द गर्नुहोस्' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'np' ? 'कोर्स प्रकाशित गर्नुहोस्' : 'Publish Course'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
