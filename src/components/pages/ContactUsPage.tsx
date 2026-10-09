import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  RotateCcw,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface ContactUsPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const ContactUsPage: React.FC<ContactUsPageProps> = ({ language, onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const socialHandles = [
    {
      name: 'Facebook',
      handle: '@shikshakhubofficial',
      url: 'https://www.facebook.com/shikshakhubofficial',
      descNp: 'फेसबुक पेज र शिक्षक समूह',
      descEn: 'Official Facebook Page & Group',
      hoverBorder: 'hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 text-blue-600',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      handle: '@shikshak_hub',
      url: 'https://www.youtube.com/@shikshak_hub',
      descNp: 'पाठ योजना र भिडियो कक्षा',
      descEn: 'Video tutorials & TSC guides',
      hoverBorder: 'hover:border-red-500 hover:bg-red-50/50 dark:hover:bg-red-950/30 text-red-600',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: '@shikshak_hub_official',
      url: 'https://www.instagram.com/shikshak_hub_official/',
      descNp: 'इन्स्टाग्राम अपडेट तथा जानकारी',
      descEn: 'Official Instagram updates',
      hoverBorder: 'hover:border-pink-500 hover:bg-pink-50/50 dark:hover:bg-pink-950/30 text-pink-600',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      handle: '@shikshakhub',
      url: 'https://www.tiktok.com/@shikshakhub',
      descNp: 'छोटा शैक्षिक टिप्स र जानकारी',
      descEn: 'Quick educational tips & updates',
      hoverBorder: 'hover:border-slate-800 dark:hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-900 dark:text-white',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.02 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.75 1.18-.04 2.25-.66 2.84-1.66.45-.73.57-1.62.56-2.48.01-4.48.01-8.96.01-13.44z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      handle: '+977 9851024820',
      url: 'https://wa.me/9779851024820',
      descNp: 'प्रत्यक्ष संवाद तथा शिक्षक समूह',
      descEn: 'Direct chat & educator group',
      hoverBorder: 'hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-emerald-600',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.277-.1-.478-.15-.679.15-.201.301-.78 1.078-.956 1.279-.176.2-.352.226-.653.075-1.528-.765-2.527-1.366-3.535-3.094-.265-.455.265-.422.759-1.411.083-.176.042-.328-.021-.478-.063-.15-.679-1.636-.93-2.242-.244-.59-.492-.51-.679-.52-.176-.008-.377-.01-.578-.01-.201 0-.528.075-.804.377-.276.301-1.055 1.03-1.055 2.513s1.08 2.914 1.231 3.115c.15.2 2.125 3.245 5.148 4.551 2.158.932 2.6.746 3.072.702.472-.044 1.528-.624 1.744-1.229.216-.605.216-1.123.151-1.229-.065-.106-.24-.169-.541-.32zM12.02 21.84a9.78 9.78 0 0 1-4.99-1.365l-.358-.213-3.71.973.99-3.615-.233-.371A9.79 9.79 0 0 1 2.2 12.04c0-5.414 4.406-9.82 9.82-9.82 2.624 0 5.09 1.022 6.945 2.879a9.77 9.77 0 0 1 2.875 6.941c0 5.415-4.406 9.8-9.82 9.8zm0-18.04c-4.532 0-8.22 3.688-8.22 8.22 0 1.448.377 2.86 1.094 4.102l.17.294-.65 2.373 2.43-.637.284.168a8.17 8.17 0 0 0 4.192 1.16c4.533 0 8.22-3.688 8.22-8.22 0-2.196-.855-4.26-2.408-5.813A8.175 8.175 0 0 0 12.02 3.8z" />
        </svg>
      ),
    },
    {
      name: 'Telegram',
      handle: 't.me/sikshakhub',
      url: 'https://t.me/sikshakhub',
      descNp: 'साझा सूचना र सामग्री च्यानल',
      descEn: 'Resource updates & notices channel',
      hoverBorder: 'hover:border-sky-500 hover:bg-sky-50/50 dark:hover:bg-sky-950/30 text-sky-500',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.458c.538-.196 1.006.128.832.941z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Header - Cohesive with site gradient theme */}
      <section className="bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900 text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {language === 'np' ? 'हामीलाई सम्पर्क गर्नुहोस्' : 'Contact Us'}
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
            {language === 'np'
              ? 'कुनै जिज्ञासा, सुझाव वा सहयोग चाहिएमा तलको फाराम भर्नुहोस् वा हाम्रा सामाजिक सञ्जालमा जोडिनुहोस्।'
              : 'Have a question, feedback, or need help? Fill out the form below or connect with us on our official social media channels.'}
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Simple Clean Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
            {isSubmitted ? (
              <div className="py-8 text-center animate-in fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {language === 'np' ? 'सन्देश प्राप्त भयो !' : 'Message Sent!'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto mb-6">
                  {language === 'np'
                    ? 'तपाईंको सन्देशका लागि धन्यवाद। हामी छिट्टै तपाईंको इमेलमा सम्पर्क गर्नेछौं।'
                    : 'Thank you for reaching out. We have received your message and will get back to you shortly.'}
                </p>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold text-xs hover:bg-slate-800 dark:hover:bg-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'अर्को सन्देश पठाउनुहोस्' : 'Send Another Message'}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'np' ? 'सन्देश फाराम' : 'Send a Message'}
                  </h2>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'पूरा नाम *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={language === 'np' ? 'तपाईंको नाम' : 'Your full name'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'इमेल ठेगाना *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Phone (Optional) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'फोन नम्बर (ऐच्छिक)' : 'Phone Number (Optional)'}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'np' ? 'सन्देश *' : 'Message *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      language === 'np'
                        ? 'तपाईंको जिज्ञासा वा सन्देश यहाँ लेख्नुहोस्...'
                        : 'Write your message or question here...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer shadow-sm shadow-emerald-600/20"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{language === 'np' ? 'सन्देश पठाउनुहोस्' : 'Send Message'}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Details & Social Media Handles */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Info */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {language === 'np' ? 'सम्पर्क विवरण' : 'Direct Contact'}
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      sikshakhub@gmail.com
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy('sikshakhub@gmail.com', 'email')}
                    title="Copy Email"
                    className="p-1 rounded-md text-slate-400 hover:text-emerald-600 transition-colors"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      +977 9851024820
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy('+9779851024820', 'phone')}
                    title="Copy Phone"
                    className="p-1 rounded-md text-slate-400 hover:text-emerald-600 transition-colors"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {language === 'np' ? 'काठमाडौँ, नेपाल' : 'Kathmandu, Nepal'}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Handles */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                {language === 'np' ? 'सामाजिक सञ्जाल' : 'Social Handles'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                {language === 'np'
                  ? 'हाम्रा आधिकारिक सामाजिक सञ्जालमा जोडिनुहोस्:'
                  : 'Follow and connect with us on our social platforms:'}
              </p>

              <div className="space-y-2">
                {socialHandles.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 transition-all ${item.hoverBorder}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="shrink-0">{item.icon}</div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {language === 'np' ? item.descNp : item.descEn}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {item.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
