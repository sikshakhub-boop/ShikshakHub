import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Heart } from 'lucide-react';
import { Language } from '../data/translations';
import { WebsiteView } from '../types';

const TikTokIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 11-5.2-1.74 2.89 2.89 0 012.31-1.31v-3.5a6.34 6.34 0 00-5.18 6.22 6.34 6.34 0 1010.86-4.51v-7a8.16 8.16 0 004.77 1.52V6.69z"/>
  </svg>
);

interface FooterProps {
  onNavigate: (view: WebsiteView) => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, language }) => {
  return (
    <footer id="about" className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Sikshak<span className="text-emerald-500">Hub</span>
                </span>
                <p className="text-xs text-slate-500 font-medium">sikshakhub.com • Nepal</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {language === 'np'
                ? 'नेपालका सरकारी शिक्षक, निजी विद्यालयका शिक्षक, शिक्षक सेवा आयोग (TSC) का परीक्षार्थी र विद्यार्थीहरूका लागि समर्पित डिजिटल शैक्षिक मञ्च।'
                : "Nepal's premier educational platform dedicated to government educators, private academy teachers, Shikshak Sewa Aayog (TSC) candidates, and students."}
            </p>

            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="mailto:sikshakhub@gmail.com" className="hover:text-emerald-400 transition-colors">
                  sikshakhub@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>+977 9851024820 / 01-4XXXXXX</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>काठमाडौँ, बागमती प्रदेश, नेपाल (Kathmandu, Nepal)</span>
              </div>
              <div className="pt-3 flex items-center gap-2.5">
                <a
                  href="https://www.facebook.com/shikshakhubofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all duration-200 shadow-2xs hover:scale-105"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.tiktok.com/@shikshakhub"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all duration-200 shadow-2xs hover:scale-105"
                  title="TikTok"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/shikshak_hub_official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-pink-600 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all duration-200 shadow-2xs hover:scale-105"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@shikshak_hub"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-red-600 text-slate-300 hover:text-white border border-slate-800 flex items-center justify-center transition-all duration-200 shadow-2xs hover:scale-105"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Educational Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              {language === 'np' ? 'शिक्षण स्रोत सामग्रीहरू' : 'Teaching Resources'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'दैनिक पाठ योजना' : 'Daily Lesson Plans'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'कार्यमूलक अनुसन्धान' : 'Action Research Models'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('teacher-transfer')}
                  className="hover:text-emerald-400 transition-colors text-left text-emerald-400 font-semibold cursor-pointer"
                >
                  {language === 'np' ? 'शिक्षक सरुवा पोर्टल' : 'Teacher Transfer Portal'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'शिक्षक सरुवा तथा कासमू फाराम' : 'Transfer & CASMU Forms'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'CAS निरन्तर विद्यार्थी मूल्याङ्कन' : 'CAS Gradebook (1-8)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tsc-annual-calendar')}
                  className="hover:text-emerald-400 transition-colors text-left text-amber-400 font-semibold"
                >
                  {language === 'np' ? 'TSC वार्षिक कार्यतालिका २०८३/८४' : 'TSC Annual Calendar 2083/84'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tsc-omr-sheet')}
                  className="hover:text-emerald-400 transition-colors text-left text-emerald-400 font-semibold"
                >
                  {language === 'np' ? 'TSC OMR Sheet & डाउनलोड/प्रिन्ट' : 'TSC OMR Sheet & PDF Print'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'TSC शिक्षक सेवा आयोग सामग्री' : 'TSC Prep Materials'}
                </button>
              </li>
            </ul>
          </div>

          {/* Official Education Bodies in Nepal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              {language === 'np' ? 'शिक्षक डिजिटल औजारहरू' : 'Free Teacher Tools'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('salary-in-nepal')}
                  className="hover:text-emerald-400 transition-colors text-left text-emerald-400 font-bold cursor-pointer"
                >
                  {language === 'np' ? 'Salary in Nepal (तलबमान हब)' : 'Salary in Nepal (Hub)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tools')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 cursor-pointer"
                >
                  {language === 'np' ? 'शिक्षक तलब क्याल्कुलेटर' : 'Salary Calculator 2081'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tools')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 cursor-pointer"
                >
                  {language === 'np' ? 'EDCU ७७ जिल्ला निर्देशिका' : 'EDCU 77 Directory'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tools')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 cursor-pointer"
                >
                  {language === 'np' ? 'लाइसेन्स योग्यता परीक्षक' : 'License Eligibility'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tools')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 cursor-pointer"
                >
                  {language === 'np' ? 'शिक्षक पेन्सन हिसाब' : 'Pension Estimator'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('tools')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 cursor-pointer"
                >
                  {language === 'np' ? 'अक्षराङ्कन जीपीए क्याल्कुलेटर' : 'Letter Grading GPA Calculator'}
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Access */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              {language === 'np' ? 'द्रुत पहुँच' : 'Quick Access'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 font-medium"
                >
                  {language === 'np' ? 'हाम्रोबारे' : 'About Us'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 font-medium"
                >
                  {language === 'np' ? 'ब्लग तथा लेखहरू' : 'Blog & Articles'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-emerald-400 transition-colors text-left text-emerald-400 font-semibold flex items-center gap-1"
                >
                  <span>{language === 'np' ? 'सम्पर्क गर्नुहोस्' : 'Contact Us'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('disclaimer')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'अस्वीकरण' : 'Disclaimer'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('privacy-policy')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'गोपनीयता नीति' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terms')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300 font-medium"
                >
                  {language === 'np' ? 'नियम तथा सर्तहरू' : 'Terms & Conditions'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('login')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'शिक्षक लगइन' : 'Educator Sign In'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('register')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'निःशुल्क नयाँ खाता' : 'Register Free Account'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-emerald-400 transition-colors text-left text-slate-300"
                >
                  {language === 'np' ? 'डेमो ड्यासबोर्ड' : 'Live Dashboard Demo'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} sikshakhub.com. {language === 'np' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}</p>
          <div className="flex items-center gap-1">
            <span>Designed for Nepal Educators & Students</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
