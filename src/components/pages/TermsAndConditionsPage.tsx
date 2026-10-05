import React from 'react';
import {
  FileText,
  CheckCircle2,
  Shield,
  BookOpen,
  Scale,
  ExternalLink,
  Globe,
  AlertTriangle,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface TermsAndConditionsPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const TermsAndConditionsPage: React.FC<TermsAndConditionsPageProps> = ({
  language,
  onNavigate,
}) => {
  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'अन्तिम अपडेट: अप्रिल २, २०२६' : 'Last Updated: April 2, 2026'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {language === 'np' ? 'नियम तथा सर्तहरू (Terms & Conditions)' : 'Terms and Conditions'}
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हब (sikshakhub.com) प्रयोग गर्नुअघि कृपया यी नियम तथा सर्तहरू ध्यानपूर्वक पढ्नुहोस्।'
              : 'Please read these Terms and Conditions carefully before using the Shikshak Hub website located at https://sikshakhub.com (the “Site”).'}
          </p>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Intro Box */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'प्रयोगकर्ता सहमति' : 'Agreement to Terms'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                sikshakhub.com
              </p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np' ? (
              <>
                शिक्षक हब (https://sikshakhub.com) प्रयोग गरेर तपाईं यी नियम तथा सर्तहरूसँग बाँधिन सहमत हुनुहुन्छ। यदि तपाईं यी सर्तहरूसँग सहमत हुनुहुन्न भने, कृपया हाम्रो साइट प्रयोग नगर्नुहोस्।
              </>
            ) : (
              <>
                By accessing or using our Site, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use our Site.
              </>
            )}
          </p>
        </section>

        {/* 1. Acceptance of Terms */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '१. सर्तहरूको स्वीकृति (Acceptance of Terms)' : '1. Acceptance of Terms'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हब पहुँच र प्रयोग गरेर, तपाईं यी नियम तथा सर्तहरू र हाम्रो गोपनीयता नीति स्वीकार गर्नुहुन्छ र पालना गर्न सहमत हुनुहुन्छ। यी सर्तहरू साइटमा पहुँच गर्ने वा प्रयोग गर्ने सबै आगन्तुकहरू, प्रयोगकर्ताहरू र अन्यमा लागू हुन्छन्।'
              : 'By accessing and using Shikshak Hub, you accept and agree to be bound by these Terms and Conditions and our Privacy Policy. These Terms apply to all visitors, users, and others who access or use the Site.'}
          </p>
        </section>

        {/* 2. Use of the Site */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '२. साइटको प्रयोग (Use of the Site)' : '2. Use of the Site'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हबले नेपाली सरकारी शिक्षकहरू र शिक्षक सेवा आयोग (TSC) का परीक्षार्थीहरूका लागि निःशुल्क शैक्षिक सामग्री, औजारहरू र स्रोतहरू प्रदान गर्दछ। तपाईं यो साइट केवल कानुनी उद्देश्यका लागि र अरूको अधिकारको उल्लङ्घन नगर्ने गरी प्रयोग गर्न सहमत हुनुहुन्छ।'
              : 'Shikshak Hub provides free educational content, tools, and resources for Nepali government teachers and Teacher Service Commission (TSC) aspirants. You agree to use this Site only for lawful purposes and in a way that does not infringe the rights of others or restrict or inhibit their use and enjoyment of the Site.'}
          </p>
          <div className="bg-slate-100 dark:bg-slate-900/80 p-4 rounded-xl space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p className="font-bold text-slate-900 dark:text-white">
              {language === 'np' ? 'तपाईंले देहायका कार्यहरू गर्नु हुँदैन:' : 'You must not:'}
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>
                {language === 'np'
                  ? 'स्थानीय, राष्ट्रिय वा अन्तर्राष्ट्रिय कानून वा नियमहरूको उल्लङ्घन हुने गरी साइटको प्रयोग गर्ने।'
                  : 'Use the Site in any way that violates applicable local, national, or international laws or regulations.'}
              </li>
              <li>
                {language === 'np'
                  ? 'पूर्व लिखित अनुमति बिना यस साइटको कुनै पनि सामग्री कपी, पुनः उत्पादन वा पुनः वितरण गर्ने।'
                  : 'Copy, reproduce, republish, or redistribute any content from this Site without prior written permission.'}
              </li>
              <li>
                {language === 'np'
                  ? 'अनधिकृत प्रचार वा विज्ञापन सामग्री पठाउन साइटको प्रयोग गर्ने।'
                  : 'Use the Site to transmit any unsolicited or unauthorized advertising or promotional material.'}
              </li>
              <li>
                {language === 'np'
                  ? 'साइट वा यससँग सम्बन्धित प्रणालीहरूमा अनधिकृत पहुँच प्राप्त गर्ने प्रयास गर्ने।'
                  : 'Attempt to gain unauthorized access to any part of the Site or its related systems.'}
              </li>
            </ul>
          </div>
        </section>

        {/* 3. Intellectual Property */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '३. बौद्धिक सम्पत्ति (Intellectual Property)' : '3. Intellectual Property'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हबमा प्रकाशित सम्पूर्ण सामग्रीहरू — लेख, ब्लग पोष्ट, औजार, क्याल्कुलेटर, ढाँचा र ग्राफिक्स — अन्यथा उल्लेख नभएसम्म शिक्षक हबको बौद्धिक सम्पत्ति हुन्। सरकारी प्रकाशन वा सार्वजनिक स्रोतबाट लिइएका सामग्रीहरूमा उपयुक्त श्रेय दिइएको छ।'
              : 'All content published on Shikshak Hub — including articles, blog posts, tools, calculators, templates, and graphics — is the intellectual property of Shikshak Hub unless otherwise stated. Content that is sourced from government publications or public domain sources is appropriately credited.'}
          </p>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'तपाईंले गैर-व्यावसायिक उद्देश्यका लागि मूल पृष्ठमा स्पष्ट लिङ्क र श्रेय दिएर हाम्रा सामग्रीका लिङ्कहरू वा संक्षिप्त अंशहरू सेयर गर्न सक्नुहुन्छ।'
              : 'You may share links to our content and quote brief excerpts for non-commercial purposes, provided you give clear credit to Shikshak Hub with a link back to the original page.'}
          </p>
        </section>

        {/* 4. Accuracy of Information */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '४. सूचनाको शुद्धता (Accuracy of Information)' : '4. Accuracy of Information'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हबमा प्रकाशित सूचना सही र अद्यावधिक रहेको सुनिश्चित गर्न हामी हरसम्भव प्रयास गर्दछौँ। यद्यपि, यस साइटको सामग्री केवल सामान्य जानकारीको लागि मात्र प्रदान गरिएको हो। आधिकारिक र कानुनी रूपमा बाध्यकारी सूचनाका लागि प्रयोगकर्ताहरूले सधैँ नेपालको शिक्षक सेवा आयोग (TSC), शिक्षा मन्त्रालय र सम्बन्धित सरकारी निकायहरूको आधिकारिक स्रोतहरू हेर्नुपर्छ।'
              : 'We make every effort to ensure that the information published on Shikshak Hub is accurate and up to date. However, the content on this Site is provided for general informational purposes only. We do not guarantee the completeness, accuracy, or timeliness of any information on this Site. For official and legally binding information, users should always refer to the official sources such as the Teacher Service Commission (TSC) of Nepal, the Ministry of Education, Science and Technology, and relevant government offices.'}
          </p>
        </section>

        {/* 5. Third-Party Links */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <ExternalLink className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '५. तेस्रो-पक्ष लिङ्कहरू (Third-Party Links)' : '5. Third-Party Links'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हबमा सरकारी पोर्टल, शैक्षिक स्रोतहरू र गुगल ड्राइभ कागजातहरू लगायत तेस्रो-पक्ष वेबसाइटहरूका लिङ्कहरू हुन सक्छन्। यी लिङ्कहरू केवल सुविधाको लागि प्रदान गरिएका हुन्। ती साइटहरूको सामग्रीमा हाम्रो कुनै नियन्त्रण छैन।'
              : 'Shikshak Hub may contain links to third-party websites, including government portals, educational resources, and Google Drive documents. These links are provided for convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.'}
          </p>
        </section>

        {/* 6. Advertising */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '६. विज्ञापन (Advertising)' : '6. Advertising'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हबले हामीले प्रदान गर्ने निःशुल्क स्रोतहरूलाई सहयोग गर्न Google AdSense र अन्य विज्ञापन कार्यक्रमहरूमा भाग लिन्छ। यी विज्ञापन साझेदारहरूले तपाईंको रुचिमा आधारित विज्ञापनहरू देखाउन कुकीहरू प्रयोग गर्न सक्छन्।'
              : 'Shikshak Hub participates in Google AdSense and other advertising programs to help support the free resources we provide. These advertising partners may use cookies and similar tracking technologies to serve ads based on your interests. You can opt out of personalized advertising by visiting Google’s Ad Settings.'}
          </p>
        </section>

        {/* 7. Disclaimer of Warranties */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '७. वारेन्टीको अस्वीकृति (Disclaimer of Warranties)' : '7. Disclaimer of Warranties'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'यो साइट "जस्तो छ" र "उपलब्ध भएसम्म" को आधारमा कुनै पनि प्रकारको व्यक्त वा निहित वारेन्टी बिना प्रदान गरिएको छ। शिक्षक हबले व्यापारिकता वा कुनै विशेष उद्देश्यका लागि उपयुक्तता लगायतका सबै वारेन्टीहरू अस्वीकार गर्दछ।'
              : 'This Site is provided on an “as is” and “as available” basis without any warranties of any kind, either express or implied. Shikshak Hub disclaims all warranties, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement.'}
          </p>
        </section>

        {/* 8. Limitation of Liability */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '८. दायित्वको सीमा (Limitation of Liability)' : '8. Limitation of Liability'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'कानूनद्वारा अनुमति दिइएको पूर्ण हदसम्म, शिक्षक हब र यसका मालिकहरू, योगदानकर्ताहरू र सम्बद्ध व्यक्तिहरू यस साइटको प्रयोग वा प्रयोग गर्न नसकेको कारण उत्पन्न हुने कुनै पनि अप्रत्यक्ष वा परिणामी क्षतिको लागि उत्तरदायी हुने छैनन्।'
              : 'To the fullest extent permitted by law, Shikshak Hub and its owners, contributors, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, this Site or its content.'}
          </p>
        </section>

        {/* 9. Changes to Terms */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '९. सर्तहरूमा परिवर्तन (Changes to Terms)' : '9. Changes to Terms'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'हामी कुनै पनि समयमा पूर्व सूचना बिना यी नियम तथा सर्तहरू अद्यावधिक वा संशोधन गर्ने अधिकार सुरक्षित राख्छौँ। कुनै पनि परिवर्तन पछि साइटको निरन्तर प्रयोगले नयाँ सर्तहरूको स्वीकृति जनाउँछ।'
              : 'We reserve the right to update or modify these Terms and Conditions at any time without prior notice. Your continued use of the Site after any changes constitutes your acceptance of the new Terms. We encourage you to review this page periodically.'}
          </p>
        </section>

        {/* 10. Governing Law */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '१०. लागू हुने कानून (Governing Law)' : '10. Governing Law'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'यी नियम तथा सर्तहरू नेपालको कानून अनुसार शासित र व्याख्या गरिएका छन्। यी सर्तहरूसँग सम्बन्धित कुनै पनि विवाद नेपालका अदालतहरूको क्षेत्राधिकार अन्तर्गत हुनेछ।'
              : 'These Terms and Conditions are governed by and construed in accordance with the laws of Nepal. Any disputes relating to these Terms shall be subject to the exclusive jurisdiction of the courts of Nepal.'}
          </p>
        </section>

        {/* 11. Contact Us */}
        <section className="bg-emerald-950/20 dark:bg-emerald-950/40 p-6 sm:p-8 rounded-3xl border border-emerald-800/40 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? '११. हामीलाई सम्पर्क गर्नुहोस् (Contact Us)' : '11. Contact Us'}
              </h2>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                sikshakhub@gmail.com
              </p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'np'
              ? 'यदि यी नियम तथा सर्तहरूसम्बन्धी तपाईंको कुनै प्रश्नहरू छन् भने, कृपया हामीलाई sikshakhub@gmail.com मा सम्पर्क गर्नुहोस्।'
              : 'If you have any questions about these Terms and Conditions, please contact us at sikshakhub@gmail.com.'}
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-xs cursor-pointer"
            >
              <span>{language === 'np' ? 'सम्पर्क फाराम खोल्नुहोस्' : 'Open Contact Desk'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
