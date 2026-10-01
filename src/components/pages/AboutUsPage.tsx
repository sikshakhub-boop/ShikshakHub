import React from 'react';
import {
  GraduationCap,
  Users,
  Building2,
  FileText,
  Calculator,
  ShieldCheck,
  Award,
  Wifi,
  Scale,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface AboutUsPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ language, onNavigate }) => {
  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Header - Center aligned heading and description */}
      <section className="bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-center">
            {language === 'np' ? 'हाम्रोबारे (About Us)' : 'About SikshakHub'}
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed text-center max-w-3xl mx-auto">
            {language === 'np'
              ? 'नेपालका सामुदायिक तथा निजी विद्यालयका शिक्षक, शिक्षक सेवा आयोग (TSC) का परीक्षार्थी र विद्यार्थीहरूका लागि समर्पित स्वतन्त्र, गैर-सरकारी तथा पूर्ण रूपमा निःशुल्क डिजिटल शैक्षिक मञ्च।'
              : "Nepal's independent, non-governmental, and 100% free digital educational portal dedicated to community school educators, Teachers Service Commission (TSC) candidates, and students."}
          </p>
        </div>
      </section>

      {/* Main Content Body - EXACT SAME max-w-4xl container & start justification */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* 1. Who We Are (हामी को हौं?) */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'हामी को हौं? (Who We Are)' : 'Who We Are'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'नेपालका शिक्षकहरूको साझा डिजिटल थलो' : 'A Unified Digital Space for Educators in Nepal'}
              </p>
            </div>
          </div>

          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
            <p>
              {language === 'np' ? (
                <>
                  <strong className="text-slate-900 dark:text-white font-bold">शिक्षक हब (SikshakHub - sikshakhub.com)</strong> नेपालका सामुदायिक विद्यालयका शिक्षकहरू र शिक्षक सेवा आयोग (TSC) को परीक्षा तयारी गरिरहेका परीक्षार्थीहरूका लागि शिक्षकहरूद्वारा नै निर्माण गरिएको एउटा स्वतन्त्र, गैर-सरकारी तथा पूर्ण रूपमा निःशुल्क डिजिटल शैक्षिक मञ्च हो।
                </>
              ) : (
                <>
                  <strong className="text-slate-900 dark:text-white font-bold">SikshakHub (sikshakhub.com)</strong> is an independent, non-governmental, and 100% free digital educational portal created by teachers for community school educators and Teachers Service Commission (TSC) examinees across Nepal.
                </>
              )}
            </p>
            <p>
              {language === 'np'
                ? 'विद्यालय प्रशासन, स्थानीय तहको शिक्षा शाखा, शिक्षा विकास तथा समन्वय इकाई (EDCU) र शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD) बाट जारी भएका विभिन्न परिपत्र, कासमू फाराम, पाठयोजना, तलबमान र ऐन-नियमावलीहरू खोज्न शिक्षकहरूले भोग्नुपरेको समस्यालाई समाधान गर्न एउटै साझा डिजिटल थलोको आवश्यकता महसुस गरी यो मञ्च सुरु गरिएको हो।'
                : 'This platform was established to solve the persistent difficulties educators face in finding official circulars, performance evaluation (KaSaMu) forms, lesson plans, salary scale updates, and education regulations issued by municipal education branches, district EDCU units, and CEHRD Sanothimi.'}
            </p>
          </div>

          {/* 4 Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">५०,०००+</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {language === 'np' ? 'सक्रिय शिक्षक तथा परीक्षार्थी' : 'Active Teachers & Aspirants'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400">७७ जिल्ला</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {language === 'np' ? 'देशव्यापी शिक्षक सञ्जाल' : 'Nationwide 77 Districts'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">१,५००+</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {language === 'np' ? 'निःशुल्क फाराम तथा सामग्री' : 'Free Forms & Materials'}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400">१००%</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                {language === 'np' ? 'निःशुल्क र पारदर्शी डिजिटल सेवा' : 'Free & Transparent'}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Our Mission (हाम्रो मुख्य संकल्प र मिसन) */}
        <section className="bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-emerald-700/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-emerald-300 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {language === 'np' ? 'हाम्रो मुख्य संकल्प (Our Mission)' : 'Our Core Mission'}
            </h2>
          </div>
          <blockquote className="text-base sm:text-lg text-emerald-100 font-medium leading-relaxed italic border-l-4 border-emerald-400 pl-4 my-2">
            {language === 'np'
              ? '“नेपालका हिमाल, पहाड र तराईका सबै ७७ जिल्लाका शिक्षक तथा आयोगका परीक्षार्थीहरूलाई प्रविधिमैत्री, भरपर्दो र १००% निःशुल्क शैक्षिक सामग्री प्रदान गरी नेपाली सार्वजनिक शिक्षा प्रणालीको जगलाई बलियो बनाउनु हाम्रो मुख्य संकल्प हो।”'
              : '"Our core mission is to strengthen the foundation of the Nepalese public education system by delivering technology-friendly, legally verified, and 100% free educational resources to teachers and TSC aspirants across all 77 districts of the Terai, Hills, and Himalayas."'}
          </blockquote>
        </section>

        {/* 3. What We Offer (हामी के-के सेवा उपलब्ध गराउँछौँ?) */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? 'हामी के-के सेवा उपलब्ध गराउँछौँ?' : 'What We Provide'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {language === 'np'
                ? 'नेपालका शिक्षक, आयोग परीक्षार्थी र विद्यालयहरूको सहजताका लागि निर्माण गरिएका निःशुल्क सुविधाहरू:'
                : 'Comprehensive digital utilities designed to empower teachers and candidates daily:'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Feature 1 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                {language === 'np' ? 'शिक्षक डिजिटल क्याल्कुलेटर' : 'Teacher Digital Calculators'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'नेपाल सरकारको आधिकारिक तलबमान २०८१/८२, ग्रेड रकम, कर्मचारी सञ्चय कोष (EPF), नागरिक लगानी कोष (CIT), सामाजिक सुरक्षा कर, तथा निवृत्तिभरण (पेन्सन/उपदान) को शतप्रतिशत सही गणना।'
                  : 'Official salary scale 2081/82, grade increments, EPF, CIT deductions, social security tax, and retirement pension/gratuity calculators as per Education Regulation 2059.'}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                {language === 'np' ? 'प्रशासनिक तथा शैक्षिक फाराम' : 'Administrative & Classroom Forms'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'कार्यसम्पादन मूल्याङ्कन (कासमू फाराम), आपसी सरुवा निवेदन, बिदा निवेदन, दैनिक पाठ योजना (CDC Plans), र निरन्तर विद्यार्थी मूल्याङ्कन (CAS) का आधिकारिक ढाँचाहरू।'
                  : 'Performance evaluation (KaSaMu) forms, mutual transfer applications, CDC competency-based daily lesson plans, and continuous assessment system (CAS) templates.'}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                {language === 'np' ? 'TSC तयारी र ७७ जिल्ला निर्देशिका' : 'TSC Prep & EDCU Directory'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'प्रावि, निमावि र माविका नयाँ पाठ्यक्रम, नमुना सेट, विगतका प्रश्नोत्तर र नेपालका सबै ७७ जिल्लाका शिक्षा विकास तथा समन्वय इकाई (EDCU) को सम्पर्क निर्देशिका।'
                  : 'Primary, Lower Secondary & Secondary TSC syllabus, model question sets, past papers, and official contact directory for all 77 district EDCU offices.'}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Our Core Values (हाम्रा आधारभूत मूल्य र मान्यताहरू) */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? 'हाम्रा आधारभूत मूल्य र मान्यताहरू' : 'Our Guiding Values'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {language === 'np'
                ? 'यी चार स्तम्भमा आधारित रहेर हामी शिक्षक समुदायको सेवा गर्दछौं:'
                : 'The four core pillars that guide our work for the education community:'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Value 1 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                  {language === 'np' ? '१. सत्यता र कानुनी शुद्धता' : '1. Truth & Legal Accuracy'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'सरकारी राजपत्र, शिक्षा नियमावली र आधिकारिक परिपत्रहरूबाट शतप्रतिशत प्रमाणीकरण गरेपछि मात्र सामग्री तथा हिसाबहरू प्रकाशित गर्दछौं।'
                  : 'We publish salary calculations, legal summaries, and forms only after rigorous verification against official government gazettes and ministry circulars.'}
              </p>
            </div>

            {/* Value 2 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <Wifi className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                  {language === 'np' ? '२. सहज डिजिटल पहुँच' : '2. Seamless Digital Access'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'दुर्गम गाउँपालिका र हिमाली भेगका विद्यालयहरूमा कमजोर इन्टरनेट (2G/3G) मा पनि सहजै खुल्ने र मोबाइलमै छिटो चल्ने गरी निर्माण गरिएको।'
                  : 'Engineered to load instantaneously even on low-bandwidth (2G/3G) mobile networks in remote Himalayan and rural municipal schools.'}
              </p>
            </div>

            {/* Value 3 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                  {language === 'np' ? '३. शिक्षक-केन्द्रित सोच' : '3. Teacher-Centric Approach'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'भर्खरै आयोग तयारी थालेका नयाँ परीक्षार्थीदेखि अवकाशको तयारीमा रहेका ज्येष्ठ शिक्षकसम्म - सबैको हित र सुविधा हाम्रो सर्वोच्च प्राथमिकता हो।'
                  : 'From fresh TSC candidates to veteran educators preparing for pension retirement, the interests of educators are our paramount priority.'}
              </p>
            </div>

            {/* Value 4 */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                  {language === 'np' ? '४. पूर्ण तटस्थता र गोपनीयता' : '4. Impartiality & Independence'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'np'
                  ? 'कुनै पनि राजनीतिक दल वा संस्थाको प्रभावबाट मुक्त, पूर्ण रूपमा निष्पक्ष र शिक्षकहरूको व्यक्तिगत विवरण सुरक्षित राख्ने प्रतिबद्धता।'
                  : 'Independent of any political party or external interest group, maintaining complete transparency, data confidentiality, and free access.'}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Official Disclaimer (आधिकारिक स्पष्टीकरण / अस्वीकरण) */}
        <section className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 rounded-3xl p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1.5 text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
              <h4 className="font-bold text-sm text-amber-900 dark:text-amber-100">
                {language === 'np' ? 'आधिकारिक स्पष्टीकरण (Official Disclaimer)' : 'Official Disclaimer'}
              </h4>
              <p>
                {language === 'np'
                  ? 'शिक्षक हब (SikshakHub - sikshakhub.com) नेपाल सरकार, शिक्षक सेवा आयोग (TSC), शिक्षा मन्त्रालय (MoEST) वा कुनै पनि सरकारी निकायसँग प्रत्यक्ष आबद्ध नरहेको पूर्ण रूपमा स्वतन्त्र, गैर-सरकारी शैक्षिक मञ्च हो। यहाँ प्रस्तुत सबै सामग्री तथा क्याल्कुलेटरहरू केवल सूचना, सिकाइ तथा शिक्षकहरूको सहजीकरणका लागि हुन्।'
                  : 'SikshakHub (sikshakhub.com) is an independent, non-governmental educational portal and is not officially affiliated with the Government of Nepal, the Teachers Service Commission (TSC), or the Ministry of Education, Science and Technology. All content is provided for informational and pedagogical purposes.'}
              </p>
            </div>
          </div>
        </section>

        {/* 6. Quick Action Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onNavigate('resources')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm shadow-emerald-600/20"
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'np' ? 'शिक्षण स्रोत सामग्री हेर्नुहोस्' : 'Browse Teaching Resources'}</span>
          </button>
          <button
            onClick={() => onNavigate('tools')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>{language === 'np' ? 'शिक्षक डिजिटल औजारहरू' : 'Explore Teacher Tools'}</span>
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition-colors"
          >
            <span>{language === 'np' ? 'हामीलाई सम्पर्क गर्नुहोस्' : 'Contact Us'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
