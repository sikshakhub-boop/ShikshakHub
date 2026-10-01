import React, { useState } from 'react';
import { X, UploadCloud, FileText, CheckCircle2 } from 'lucide-react';
import { ResourceItem, User } from '../types';

interface UploadResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddResource: (resource: ResourceItem) => void;
  currentUser: User | null;
}

export const UploadResourceModal: React.FC<UploadResourceModalProps> = ({
  isOpen,
  onClose,
  onAddResource,
  currentUser,
}) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [grade, setGrade] = useState('Grade 12');
  const [format, setFormat] = useState<'PDF' | 'DOCX' | 'SLIDES'>('PDF');
  const [curriculum, setCurriculum] = useState<'CDC' | 'NEB' | 'TSC' | 'SEE'>('CDC');
  const [tag, setTag] = useState('Lesson Notes');
  const [fileName, setFileName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newRes: ResourceItem = {
      id: `res-${Date.now()}`,
      title: title.trim(),
      subject: subject,
      grade: grade,
      curriculum: curriculum,
      format: format,
      fileSize: '3.2 MB',
      downloads: 1,
      rating: 5.0,
      uploaderName: currentUser?.name || 'नारायण प्रसाद शर्मा (शिक्षक)',
      dateAdded: 'Today',
      tag: tag,
    };

    onAddResource(newRes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <UploadCloud className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Upload Teaching Resource</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Resource Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chapter 5: Integral Calculus Solved Problems & Formulae"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 bg-white"
              >
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Computer Science</option>
                <option>Chemistry</option>
                <option>Biology</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Target Grade
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 bg-white"
              >
                <option>Grade 9</option>
                <option>Grade 10</option>
                <option>Grade 11</option>
                <option>Grade 12</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 bg-white"
              >
                <option value="PDF">PDF Document</option>
                <option value="DOCX">Word Document (DOCX)</option>
                <option value="SLIDES">Slide Deck (PPTX)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Resource Category
              </label>
              <select
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500 bg-white"
              >
                <option>Formula Guide</option>
                <option>Lesson Notes</option>
                <option>Worksheet</option>
                <option>Model Assessment</option>
                <option>Lab Manual</option>
              </select>
            </div>
          </div>

          {/* File drag-and-drop placeholder */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Attach Document
            </label>
            <div
              onClick={() => setFileName('SikshakHub_Calculus_Practice_Set.pdf')}
              className="border-2 border-dashed border-slate-200 hover:border-emerald-400 rounded-lg p-6 text-center cursor-pointer bg-slate-50/50 hover:bg-emerald-50/20 transition-all"
            >
              <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              {fileName ? (
                <div className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Attached: {fileName} (3.2 MB)</span>
                </div>
              ) : (
                <>
                  <p className="text-xs font-semibold text-slate-700">
                    Click to select file or drag and drop
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    PDF, DOCX, PPTX up to 25MB
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs"
            >
              Publish to Study Hub
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
