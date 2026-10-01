import React from 'react';
import {
  ShieldAlert,
  Scale,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  ArrowRight,
  BookOpen,
  Calculator,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface DisclaimerPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const DisclaimerPage: React.FC<DisclaimerPageProps> = ({ language, onNavigate }) => {
  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Header - Unified with current stylesheet */}
      <section className="bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {language === 'np' ? 'अस्वीकरण (Disclaimer)' : 'Disclaimer'}
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हब (sikshakhub.com) मा प्रकाशित सामग्री, डिजिटल औजार तथा सूचना सम्बन्धी आधिकारिक कानुनी स्पष्टीकरण।'
              : 'Important legal disclaimer and terms regarding the educational resources, digital tools, and information provided on sikshakhub.com.'}
          </p>
        </div>
      </section>

      {/* Main Content Body - EXACT SAME max-w-4xl container & start justification */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Lead Introduction Box */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'सामान्य जानकारी तथा स्वीकृति' : 'General Informational Purpose'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'वेबसाइट प्रयोगका सर्तहरू' : 'Terms of Website Usage'}
              </p>
            </div>
          </div>

          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np' ? (
                <>
                  <strong className="text-slate-900 dark:text-white font-bold">शिक्षक हब (SikshakHub - sikshakhub.com)</strong> मा उपलब्ध गराइएका सम्पूर्ण सूचना, लेख, फाराम, पाठ योजना, तथा डिजिटल क्याल्कुलेटरहरू केवल सामान्य जानकारी र शैक्षिक सहजीकरणका लागि मात्र हुन्। यसको उद्देश्य नेपालका सामुदायिक तथा निजी विद्यालयका शिक्षक, शिक्षक सेवा आयोग (TSC) का परीक्षार्थी र विद्यार्थीहरूलाई उनीहरूको शैक्षिक अधिकार, कर्तव्य र परीक्षा तयारीमा सहयोग पुर्‍याउनु हो।
                </>
              ) : (
                <>
                  The information provided on <strong className="text-slate-900 dark:text-white font-bold">SikshakHub (sikshakhub.com)</strong> is for general informational and educational purposes only, intended to assist Nepalese community and private school teachers, Teachers Service Commission (TSC) aspirants, and students in understanding their professional rights, administrative processes, and exam preparation.
                </>
              )}
            </p>
            <p>
              {language === 'np'
                ? 'यस वेबसाइटको प्रयोग गरेर तपाईंले यस अस्वीकरणमा उल्लेख गरिएका सर्तहरू बुझेको र स्वीकार गरेको मानिनेछ।'
                : 'By browsing and using this website, you acknowledge and agree to the terms outlined in this disclaimer.'}
            </p>
          </div>
        </section>

        {/* Section 1: General Information Only */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '१. सामान्य जानकारी मात्र (Not Legal Advice)' : '1. General Information Only'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यस वेबसाइटमा प्रकाशित ब्लग, सूचना, तलब क्याल्कुलेटर, ग्रेड हिसाब, पेन्सन अनुमानक, र पाठ्यक्रम सम्बन्धी सामग्रीहरू कुनै पनि सरकारी आधिकारिक निर्देशन वा कानुनी सल्लाह (Legal Advice) होइनन्।'
                : 'All content, including articles, calculators, daily lesson plans, and exam sets, is intended strictly for informational and educational purposes and must not be regarded as official government guidance or legally binding legal counsel.'}
            </p>
            <p>
              {language === 'np'
                ? 'कानुनी, प्रशासनिक वा आधिकारिक निर्णयका लागि सम्बन्धित सरकारी निकायहरू जस्तै शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय (MoEST), शिक्षक सेवा आयोग (TSC), शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD), वा सम्बन्धित जिल्लाको शिक्षा विकास तथा समन्वय इकाई (EDCU) को आधिकारिक राजपत्र र परिपत्रलाई नै अन्तिम आधार मान्नुपर्नेछ।'
                : 'Users are strongly advised to consult official government bodies such as the Ministry of Education, Science and Technology (MoEST), Teachers Service Commission (TSC), CEHRD Sanothimi, or District EDCU offices for official, legally binding, and authoritative decisions.'}
            </p>
          </div>
        </section>

        {/* Section 2: No Affiliation with Government Bodies */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np'
                ? '२. सरकारी निकायसँग कुनै आबद्धता छैन (No Government Affiliation)'
                : '2. No Affiliation with Government Bodies'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'शिक्षक हब (SikshakHub) एक स्वतन्त्र, गैर-सरकारी तथा शिक्षक समूहद्वारा सञ्चालित शैक्षिक प्लेटफर्म हो। यो नेपाल सरकार, शिक्षक सेवा आयोग (TSC), शिक्षा मन्त्रालय वा कुनै पनि राजनीतिक दल, युनियन वा सरकारी संस्थासँग प्रत्यक्ष वा अप्रत्यक्ष रूपमा आबद्ध छैन।'
                : 'SikshakHub is an independent, non-governmental educational portal managed by educators. It is not affiliated with, endorsed by, sponsored by, or officially connected to the Government of Nepal, the Teachers Service Commission (TSC), the Ministry of Education, or any political organization.'}
            </p>
            <p>
              {language === 'np'
                ? 'यस मञ्चमा प्रयोग गरिएका सरकारी ऐन, नियमावली, पाठ्यक्रम र ढाँचाहरू केवल शिक्षक तथा परीक्षार्थीहरूको अध्ययन र सहजीकरणका लागि सार्वजनिक स्रोतहरूबाट साभार गरिएका हुन्।'
                : 'Any references to official laws, regulations, curriculum frameworks, and gazettes are strictly for educational citation and facilitation.'}
            </p>
          </div>
        </section>

        {/* Section 3: Accuracy of Content */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '३. सामग्रीको शुद्धता र अद्यावधिकता (Accuracy of Content)' : '3. Accuracy of Content'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'हामी मञ्चमा उपलब्ध सामग्री, तलबमान, कासमू फाराम, र ऐन-नियमहरूलाई सरकारी राजपत्र र पछिल्ला निर्णयहरूसँग दुरुस्त राख्न निरन्तर प्रयासरत रहन्छौं। यद्यपि, समय-समयमा सरकारी नीति, तलब स्केल वा परीक्षा कार्यतालिकामा हुने आकस्मिक परिवर्तनहरूका कारण कुनै त्रुटि वा ढिलाइ हुन सक्छ।'
                : 'While we make every diligent effort to ensure that content, salary scales, KaSaMu forms, and rules are accurate and updated, policies, allowances, and exam schedules change frequently. Therefore, no warranties or guarantees are made regarding absolute completeness or infallibility.'}
            </p>
            <p>
              {language === 'np'
                ? 'तसर्थ, कुनै पनि महत्त्वपूर्ण वित्तीय, कानुनी वा परीक्षा सम्बन्धी कदम चाल्नुअघि आधिकारिक सरकारी सूचना तथा राजपत्रबाट आवश्यक प्रमाणीकरण गर्न अनुरोध गरिन्छ।'
                : 'Users are strongly urged to verify critical exam dates, legal eligibility, and financial deductions directly with official government gazettes before making any binding decisions.'}
            </p>
          </div>
        </section>

        {/* Section 4: Limitation of Liability */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '४. दायित्वको सीमा (Limitation of Liability)' : '4. Limitation of Liability'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यस वेबसाइट वा यसका सामग्रीहरूको प्रयोग वा प्रयोग गर्न नसकिएको कारणले उत्पन्न हुन सक्ने कुनै पनि प्रत्यक्ष, अप्रत्यक्ष, आकस्मिक वा परिणामात्मक हानि, नोक्सानी, वा असुविधाका लागि शिक्षक हब (SikshakHub), यसका व्यवस्थापक, लेखक वा योगदानकर्ताहरू जिम्मेवार हुने छैनन्।'
                : 'SikshakHub, its developers, authors, and contributors shall not be liable for any direct, indirect, incidental, or consequential damages, losses, or inconveniences arising from the use or inability to use this website or its tools.'}
            </p>
            <p>
              {language === 'np'
                ? 'यसमा तलब क्याल्कुलेटरको नतिजा, परीक्षा मिति सम्बन्धी जानकारी वा डाउनलोड गरिएका फारामहरूको प्रयोगबाट हुने कुनै पनि परिस्थितिको जिम्मेवारी प्रयोगकर्ता स्वयम्‌मा रहनेछ।'
                : 'This includes, but is not limited to, salary calculation discrepancies, missed application deadlines, or reliance on third-party links.'}
            </p>
          </div>
        </section>

        {/* Section 5: External Links */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <ExternalLink className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '५. बाह्य लिङ्कहरू (External Links)' : '5. External Links'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'प्रयोगकर्ताको सहजताका लागि वेबसाइटमा सरकारी निकायहरू (MoEST, TSC, CEHRD, EDCU) वा अन्य बाह्य वेबसाइटहरूको लिङ्क समावेश गरिएको हुन सक्छ। ती बाह्य वेबसाइटहरूको सामग्री, गोपनीयता नीति वा विश्वसनीयतामा शिक्षक हबको कुनै नियन्त्रण वा जिम्मेवारी रहने छैन।'
                : 'This website may contain links to external official government portals (MoEST, TSC, CEHRD) or educational resources for user convenience. SikshakHub has no control over the privacy practices, content, or availability of these external websites and assumes no liability for them.'}
            </p>
          </div>
        </section>

        {/* Section 6: Contact for Queries */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {language === 'np' ? 'कुनै जिज्ञासा वा स्पष्टीकरण आवश्यक परेमा' : 'Questions Regarding This Disclaimer?'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'हाम्रो सम्पर्क डेस्क' : 'Support & Legal Desk'}
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {language === 'np'
              ? 'यस अस्वीकरण वा वेबसाइटमा प्रकाशित कुनै सामग्री सम्बन्धी सुझाव वा स्पष्टीकरणका लागि हामीलाई सिधै सम्पर्क गर्न सक्नुहुन्छ।'
              : 'If you have any questions or require further clarification regarding this disclaimer, please feel free to contact us.'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-xs"
            >
              <span>{language === 'np' ? 'सम्पर्क फाराम खोल्नुहोस्' : 'Contact Support Desk'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="mailto:sikshakhub@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
              <span>sikshakhub@gmail.com</span>
            </a>
          </div>
        </section>

        {/* Bottom Navigation Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-colors"
          >
            <span>{language === 'np' ? 'हाम्रोबारे थप जान्नुहोस्' : 'About SikshakHub'}</span>
          </button>
          <button
            onClick={() => onNavigate('privacy-policy')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition-colors"
          >
            <span>{language === 'np' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
