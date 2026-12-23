import React, { useState } from 'react';
import { X, FileText, Phone, User, CheckCircle2, ShieldCheck, ArrowRight, Download } from 'lucide-react';
import { leadService } from '../../services/leadService';
import { Language } from '../../data/translations';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  resourceTitle: string;
  resourceSlug: string;
  language: Language;
}

export const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  resourceTitle,
  resourceSlug,
  language,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanPhone = phone.replace(/[\s-]/g, '').trim();

    if (!trimmedName || trimmedName.length < 2) {
      setError(language === 'np' ? 'कृपया आफ्नो पूरा नाम लेख्नुहोस्।' : 'Please enter your full name.');
      return;
    }

    // Nepali mobile number validation (10 digits starting with 98 or 97)
    const phoneRegex = /^(98|97)\d{8}$/;
    if (!phoneRegex.test(cleanPhone)) {
      setError(
        language === 'np'
          ? 'कृपया १० अङ्कको सही मोबाइल नम्बर (98... वा 97...) लेख्नुहोस्।'
          : 'Please enter a valid 10-digit mobile number starting with 98 or 97.'
      );
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      leadService.captureLead(trimmedName, cleanPhone, resourceSlug, resourceTitle);
      setTimeout(() => {
        setIsSubmitting(false);
        onClose();
        onSuccess();
      }, 400);
    } catch {
      setIsSubmitting(false);
      onClose();
      onSuccess();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-800 dark:text-slate-100">
        {/* Top Decorative Banner */}
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white/90 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold mb-3">
            <Download className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'निःशुल्क डाउनलोड पहुँच' : 'Free Download Access'}</span>
          </div>

          <h3 className="text-xl font-black tracking-tight leading-snug">
            {language === 'np' ? 'फाराम डाउनलोड गर्नुअघि निवेदकको विवरण' : 'Enter Details to Download Form'}
          </h3>

          <p className="text-xs text-emerald-100/90 mt-1 line-clamp-1">
            {resourceTitle}
          </p>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="text-xs text-slate-600 dark:text-slate-300 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              {language === 'np'
                ? 'एक पटक नाम र फोन नम्बर प्रविष्ट गरेपछि सम्पूर्ण निःशुल्क फाराम, पाठ योजना र नमुनाहरू सिधै डाउनलोड गर्न सकिनेछ।'
                : 'Enter your details once to instantly download all free forms, lesson plans, and model templates without restrictions.'}
            </span>
          </div>

          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-xs text-red-600 dark:text-red-400 font-bold">
              {error}
            </div>
          )}

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {language === 'np' ? 'पूरा नाम (Full Name) *' : 'Full Name *'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={language === 'np' ? 'उदा: राम बहादुर श्रेष्ठ' : 'e.g. Ram Bahadur Shrestha'}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              {language === 'np' ? 'मोबाइल नम्बर (WhatsApp नम्बर) *' : 'Mobile / WhatsApp Number *'}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="98XXXXXXXX"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono font-bold tracking-wider"
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'np' ? 'नेपालको १० अङ्कको मोबाइल नम्बर' : '10-digit Nepal mobile number'}
            </p>
          </div>

          {/* Privacy Guarantee */}
          <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {language === 'np'
                ? 'तपाईंको गोपनीयता सुरक्षित छ। कुनै स्पाम सन्देश पठाइने छैन।'
                : 'Your contact is 100% safe. Zero spam policy.'}
            </span>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {language === 'np' ? 'रद्द गर्नुहोस्' : 'Cancel'}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer hover:scale-102"
            >
              {isSubmitting ? (
                <span>{language === 'np' ? 'प्रशोधन हुँदैछ...' : 'Processing...'}</span>
              ) : (
                <>
                  <span>{language === 'np' ? 'सुरक्षित गरी डाउनलोड गर्नुहोस्' : 'Continue & Download'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
