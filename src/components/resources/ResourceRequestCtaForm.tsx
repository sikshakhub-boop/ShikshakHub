import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  FileText,
  MessageSquare,
  Sparkles,
  Phone,
  Mail,
  ShieldCheck
} from 'lucide-react';
import { Language } from '../../data/translations';

interface ResourceRequestCtaFormProps {
  language: Language;
  onToast?: (msg: string) => void;
  defaultCategory?: string;
}

export const ResourceRequestCtaForm: React.FC<ResourceRequestCtaFormProps> = ({
  language,
  onToast,
}) => {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [neededResource, setNeededResource] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim() || !neededResource.trim()) {
      alert(
        language === 'np'
          ? 'कृपया नाम, फोन/ह्वाट्सएप र आवश्यक सामग्रीको नाम लेख्नुहोस्।'
          : 'Please enter your name, contact number, and required resource.'
      );
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onToast) {
        onToast(
          language === 'np'
            ? 'तपाईंको अनुरोध प्राप्त भयो! हामी छिट्टै सम्पर्क गर्नेछौं।'
            : 'Your request has been received!'
        );
      }
      setFullName('');
      setContact('');
      setNeededResource('');
    }, 450);
  };

  return (
    <section
      id="resource-request-desk"
      className="mt-14 rounded-3xl overflow-hidden border border-emerald-900/30 bg-gradient-to-b from-slate-900 to-slate-950 text-white shadow-xl"
    >
      <div className="max-w-4xl mx-auto p-6 sm:p-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'नभेटिएको सामग्री तुरुन्त माग्नुहोस्' : 'Quick Resource Request'}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            {language === 'np'
              ? 'कुनै पाठ योजना, सरकारी फाराम वा प्रश्नपत्र चाहिएको छ?'
              : 'Need a Specific Lesson Plan, Form, or Paper?'}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300">
            {language === 'np'
              ? 'तल नाम र आवश्यक सामग्री लेख्नुहोस्, हाम्रो समूहले निःशुल्क तयार पारी ह्वाट्सएप वा इमेलमा पठाउनेछ।'
              : 'Tell us what you need. Our educator team will prepare and send it to you for free.'}
          </p>
        </div>

        {/* Success Card */}
        {isSuccess ? (
          <div className="mt-6 p-6 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 text-center space-y-3 animate-in fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-600 mx-auto flex items-center justify-center text-white">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white">
              {language === 'np' ? 'तपाईंको अनुरोध दर्ता भयो!' : 'Request Received Successfully!'}
            </h4>
            <p className="text-xs text-emerald-200 max-w-md mx-auto">
              {language === 'np'
                ? 'हाम्रो स्रोत समूहले सामग्री तयार गरी तपाईंको नम्बरमा उपलब्ध गराउनेछ। धन्यवाद!'
                : 'Our education desk will prepare your material and contact you shortly.'}
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer"
            >
              {language === 'np' ? 'अर्को सामग्री माग्नुहोस्' : 'Request Another'}
            </button>
          </div>
        ) : (
          /* Minimized 3-Field Form */
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Field 1: Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  {language === 'np' ? 'शिक्षकको नाम *' : 'Your Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={language === 'np' ? 'उदा: राम श्रेष्ठ' : 'e.g., Ram Shrestha'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Field 2: Contact */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">
                  {language === 'np' ? 'फोन वा ह्वाट्सएप नम्बर *' : 'WhatsApp / Phone *'}
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="98510XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Field 3: What do you need? */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                {language === 'np' ? 'कुन सामग्री आवश्यक छ? *' : 'What resource do you need? *'}
              </label>
              <input
                type="text"
                required
                value={neededResource}
                onChange={(e) => setNeededResource(e.target.value)}
                placeholder={
                  language === 'np'
                    ? 'उदा: कक्षा १० गणित - पाठ योजना वा कासमू फाराम'
                    : 'e.g., Grade 10 Math Lesson Plan or Kasamu Form'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href="https://wa.me/9779851024820?text=नमस्ते%20SikshakHub%2C%20मलाई%20यो%20शैक्षिक%20सामग्री%20आवश्यक%20थियो..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-bold"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{language === 'np' ? 'वा ह्वाट्सएप मार्फत सिधै माग्नुहोस्' : 'Or message directly on WhatsApp'}</span>
              </a>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 text-white font-bold text-xs transition-all shadow-md cursor-pointer"
              >
                {isSubmitting ? (
                  <span>पठाउँदै...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'अनुरोध पठाउनुहोस्' : 'Send Request'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
