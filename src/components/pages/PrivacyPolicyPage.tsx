import React from 'react';
import {
  Lock,
  Eye,
  Cookie,
  Database,
  ShieldCheck,
  UserCheck,
  Mail,
  ArrowRight,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface PrivacyPolicyPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ language, onNavigate }) => {
  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Hero Header - Matching unified stylesheet */}
      <section className="bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {language === 'np' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed">
            {language === 'np'
              ? 'शिक्षक हब (sikshakhub.com) मा प्रयोगकर्ताहरूको व्यक्तिगत विवरण, कुकीज तथा डाटा सुरक्षा सम्बन्धी आधिकारिक नीति।'
              : 'Our commitment and official policy regarding user privacy, data collection, cookies, and data retention on sikshakhub.com.'}
          </p>
        </div>
      </section>

      {/* Main Content Body - EXACT SAME max-w-4xl container & start justification */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Who We Are Introduction */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {language === 'np' ? 'हाम्रो प्रतिबद्धता तथा परिचय' : 'Who We Are & Our Commitment'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'वेबसाइट: https://sikshakhub.com' : 'Website: https://sikshakhub.com'}
              </p>
            </div>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 pt-1">
            <p>
              {language === 'np' ? (
                <>
                  हाम्रो वेबसाइटको आधिकारिक ठेगाना <strong className="text-slate-900 dark:text-white font-bold">https://sikshakhub.com</strong> हो। शिक्षक हब (SikshakHub) मा हामी नेपालका सम्पूर्ण शिक्षक, विद्यार्थी तथा आयोग परीक्षार्थीहरूको व्यक्तिगत गोपनीयताको उच्च सम्मान गर्दछौं।
                </>
              ) : (
                <>
                  Our website address is: <strong className="text-slate-900 dark:text-white font-bold">https://sikshakhub.com</strong>. At SikshakHub, we respect the privacy of every teacher, student, and educator who uses our platform and services.
                </>
              )}
            </p>
            <p>
              {language === 'np'
                ? 'यस गोपनीयता नीतिले हामीले कुन-कुन व्यक्तिगत विवरणहरू संकलन गर्छौं, तिनको उपयोग कसरी गर्छौं र तपाईंको व्यक्तिगत जानकारीलाई कसरी सुरक्षित राखिन्छ भन्ने स्पष्ट पारेको छ।'
                : 'This Privacy Policy explains what personal data we collect, why we collect it, how it is handled, and how your privacy rights are safeguarded.'}
            </p>
          </div>
        </section>

        {/* 1. Comments & Forms */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '१. प्रतिक्रिया तथा सन्देश (Comments)' : '1. Comments & Feedback'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'जब प्रयोगकर्ताहरूले वेबसाइटमा कुनै लेख, पाठ योजना वा फाराममा प्रतिक्रिया (Comment) छोड्नुहुन्छ, हामी फाराममा देखिएका विवरणहरू, आगन्तुकको IP ठेगाना (IP Address), तथा स्पाम पहिचान (Spam Detection) का लागि ब्राउजर प्रयोगकर्ता एजेन्ट स्ट्रिङ (Browser User Agent) संकलन गर्दछौं।'
                : 'When visitors leave comments on the site we collect the data shown in the comments form, and also the visitor’s IP address and browser user agent string to help spam detection.'}
            </p>
            <p>
              {language === 'np'
                ? 'तपाईंको इमेल ठेगानाबाट सिर्जना गरिएको एनोनिमाइज्ड स्ट्रिङ (ह्यास) तपाईंले Gravatar सेवा प्रयोग गरिरहनुभएको छ कि छैन भनेर जाँच गर्न पठाइन सक्छ। प्रतिक्रिया स्वीकृत भएपछि तपाईंको प्रोफाइल तस्बिर सार्वजनिक रूपमा देखिन सक्छ।'
                : 'An anonymized string created from your email address (also called a hash) may be provided to the Gravatar service to see if you are using it. After approval of your comment, your profile picture is visible to the public in the context of your comment.'}
            </p>
          </div>
        </section>

        {/* 2. Media Uploads */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '२. मिडिया तथा अपलोडहरू (Media)' : '2. Media Uploads'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यदि तपाईंले वेबसाइटमा कुनै तस्बिर, कार्यमूलक अनुसन्धान वा शैक्षिक सामग्री अपलोड गर्नुहुन्छ भने, इम्बेडेड लोकेशन डाटा (EXIF GPS) भएका तस्बिरहरू अपलोड नगर्न सुझाव दिइन्छ। किनकि वेबसाइटका आगन्तुकहरूले त्यस्ता तस्बिरहरू डाउनलोड गरी स्थान सम्बन्धी डाटा निकाल्न सक्छन्।'
                : 'If you upload images to the website, you should avoid uploading images with embedded location data (EXIF GPS) included. Visitors to the website can download and extract any location data from images on the website.'}
            </p>
          </div>
        </section>

        {/* 3. Cookies */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Cookie className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '३. कुकीज नीति (Cookies)' : '3. Cookies'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यदि तपाईंले हाम्रो वेबसाइटमा प्रतिक्रिया छोड्नुभयो भने, तपाईंले आफ्नो नाम, इमेल र वेबसाइटलाई कुकीजमा सुरक्षित राख्न सहमति जनाउन सक्नुहुन्छ। यो तपाईंको सहजताका लागि हो ताकि अर्को पटक प्रतिक्रिया लेख्दा फेरि विवरण भर्न नपरोस्। यी कुकीज १ वर्षसम्म रहन्छन्।'
                : 'If you leave a comment on our site you may opt-in to saving your name, email address and website in cookies. These are for your convenience so that you do not have to fill in your details again when you leave another comment. These cookies will last for one year.'}
            </p>
            <p>
              {language === 'np'
                ? 'यदि तपाईंले हाम्रो लगइन पृष्ठ भ्रमण गर्नुभयो भने, तपाईंको ब्राउजरले कुकीज स्वीकार गर्छ कि गर्दैन भनी जाँच गर्न एउटा अस्थायी कुकी (Temporary Cookie) सेट गरिन्छ। यसमा कुनै व्यक्तिगत विवरण हुँदैन र ब्राउजर बन्द गरेपछि यो स्वतः मेटिन्छ।'
                : 'If you visit our login page, we will set a temporary cookie to determine if your browser accepts cookies. This cookie contains no personal data and is discarded when you close your browser.'}
            </p>
            <p>
              {language === 'np'
                ? 'जब तपाईं लगइन गर्नुहुन्छ, तपाईंको लगइन जानकारी र स्क्रिन डिस्प्ले विकल्पहरू सुरक्षित गर्न कुकीज सेट हुन्छन्। लगइन कुकीज २ दिन र स्क्रिन विकल्प कुकीज १ वर्षसम्म रहन्छन्। यदि तपाईंले "Remember Me" रोज्नुभयो भने लगइन २ हप्तासम्म कायम रहन्छ। लगआउट गरेपछि लगइन कुकीज स्वतः हट्छन्।'
                : 'When you log in, we will also set up several cookies to save your login information and your screen display choices. Login cookies last for two days, and screen options cookies last for a year. If you select "Remember Me", your login will persist for two weeks. If you log out of your account, the login cookies will be removed.'}
            </p>
          </div>
        </section>

        {/* 4. Embedded Content from Other Websites */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <ExternalLink className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '४. अन्य वेबसाइटबाट इम्बेडेड सामग्री (Embedded Content)' : '4. Embedded Content from Other Websites'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यस वेबसाइटका लेखहरूमा अन्य वेबसाइटबाट इम्बेडेड सामग्रीहरू (जस्तै: युट्युब भिडियो, तस्बिर, लेख आदि) समावेश हुन सक्छन्। अन्य वेबसाइटबाट इम्बेडेड गरिएका सामग्रीहरूले ठ्याक्कै त्यस्तै व्यवहार गर्छन् जस्तो कि आगन्तुकले सिधै उक्त अर्को वेबसाइट भ्रमण गरेको होस्।'
                : 'Articles on this site may include embedded content (e.g. videos, images, articles, etc.). Embedded content from other websites behaves in the exact same way as if the visitor has visited the other website.'}
            </p>
            <p>
              {language === 'np'
                ? 'ती बाह्य वेबसाइटहरूले तपाईंका बारेमा डाटा संकलन गर्न, कुकीज प्रयोग गर्न, थप तेस्रो-पक्ष ट्र्याकिङ इम्गेड गर्न, र यदि तपाईंसँग खाता छ र लगइन हुनुहुन्छ भने उक्त सामग्रीसँगको तपाईंको अन्तरक्रिया ट्र्याक गर्न सक्छन्।'
                : 'These websites may collect data about you, use cookies, embed additional third-party tracking, and monitor your interaction with that embedded content, including tracking your interaction with the embedded content if you have an account and are logged in to that website.'}
            </p>
          </div>
        </section>

        {/* 5. How Long We Retain Your Data */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '५. डाटा कहिलेसम्म सुरक्षित राखिन्छ (Data Retention)' : '5. How Long We Retain Your Data'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यदि तपाईंले प्रतिक्रिया लेख्नुभयो भने, उक्त प्रतिक्रिया र यसको मेटाडाटा अनिश्चितकालका लागि राखिन्छ ताकि कुनै पनि फलो-अप प्रतिक्रियाहरूलाई मध्यस्थता लाइनमा नरोकी स्वतः पहिचान र अनुमोदन गर्न सकियोस्।'
                : 'If you leave a comment, the comment and its metadata are retained indefinitely. This is so we can recognize and approve any follow-up comments automatically instead of holding them in a moderation queue.'}
            </p>
            <p>
              {language === 'np'
                ? 'हाम्रो वेबसाइटमा दर्ता हुने प्रयोगकर्ताहरूका लागि, उनीहरूले आफ्नो प्रयोगकर्ता प्रोफाइलमा उपलब्ध गराएको व्यक्तिगत जानकारी सुरक्षित रूपमा भण्डारण गरिन्छ। सबै प्रयोगकर्ताहरूले कुनै पनि समयमा आफ्नो व्यक्तिगत जानकारी हेर्न, सम्पादन गर्न वा मेटाउन सक्नुहुन्छ (प्रयोगकर्ता नाम परिवर्तन गर्न बाहेक)। वेबसाइट प्रशासकहरूले पनि उक्त जानकारी हेर्न र सम्पादन गर्न सक्छन्।'
                : 'For users that register on our website, we also store the personal information they provide in their user profile. All users can see, edit, or delete their personal information at any time (except they cannot change their username). Website administrators can also see and edit that information.'}
            </p>
          </div>
        </section>

        {/* 6. What Rights You Have Over Your Data */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '६. प्रयोगकर्ताको व्यक्तिगत अधिकार (Your Rights)' : '6. What Rights You Have Over Your Data'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'यदि यस वेबसाइटमा तपाईंको खाता छ वा तपाईंले प्रतिक्रियाहरू छोड्नुभएको छ भने, तपाईंले हामीसँग रहेको तपाईंको व्यक्तिगत डाटाको निर्यात गरिएको फाइल (Exported File) माग गर्न सक्नुहुन्छ। तपाईंले हामीसँग भएको तपाईंको व्यक्तिगत विवरण मेटाउन (Erase Data) अनुरोध पनि गर्न सक्नुहुन्छ।'
                : 'If you have an account on this site, or have left comments, you can request to receive an exported file of the personal data we hold about you, including any data you have provided to us. You can also request that we erase any personal data we hold about you.'}
            </p>
            <p>
              {language === 'np'
                ? 'यसमा प्रशासनिक, कानुनी वा सुरक्षा उद्देश्यका लागि सुरक्षित राख्न बाध्यकारी डाटा समावेश हुने छैन।'
                : 'This does not include any data we are obliged to keep for administrative, legal, or security purposes.'}
            </p>
          </div>
        </section>

        {/* 7. Where Your Data is Sent */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {language === 'np' ? '७. विवरण कहाँ पठाइन्छ (Spam Detection)' : '7. Where Your Data is Sent'}
            </h2>
          </div>
          <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              {language === 'np'
                ? 'आगन्तुकहरूको प्रतिक्रिया तथा सोधपुछहरू स्वचालित स्पाम पत्ता लगाउने सेवा (Automated Spam Detection Service) मार्फत परीक्षण गर्न सकिन्छ।'
                : 'Visitor comments may be checked through an automated spam detection service.'}
            </p>
          </div>
        </section>

        {/* 8. Contact for Privacy Inquiries */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {language === 'np' ? 'गोपनीयता सम्बन्धी सम्पर्क' : 'Privacy Inquiries & Data Requests'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'np' ? 'डाटा सुरक्षा अधिकारी' : 'Data Protection Desk'}
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {language === 'np'
              ? 'तपाईंको व्यक्तिगत डाटा, खाता विवरण वा गोपनीयता नीति सम्बन्धी कुनै पनि जिज्ञासा वा अनुरोधका लागि हामीलाई सिधै सम्पर्क गर्न सक्नुहुन्छ।'
              : 'For any inquiries, personal data export requests, or questions regarding this Privacy Policy, please contact our data desk.'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-xs"
            >
              <span>{language === 'np' ? 'सम्पर्क डेस्क खोल्नुहोस्' : 'Open Contact Desk'}</span>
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
            onClick={() => onNavigate('disclaimer')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-colors"
          >
            <span>{language === 'np' ? 'अस्वीकरण (Disclaimer)' : 'Disclaimer'}</span>
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition-colors"
          >
            <span>{language === 'np' ? 'हाम्रोबारे (About Us)' : 'About SikshakHub'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
