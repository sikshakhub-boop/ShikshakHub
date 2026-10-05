export interface TscCalendarItem {
  sn: number;
  level: string;
  levelEn: string;
  type: string;
  typeEn: string;
  quotaPercent?: string;
  noticeMonth?: string;
  examGeneralMonth?: string;
  examSubjectiveMonth?: string;
  resultGeneralMonth?: string;
  resultSubjectiveMonth?: string;
  interviewMonth?: string;
  recommendationMonth?: string;
  remarks?: string;
  remarksEn?: string;
  category: 'promotion' | 'license' | 'open' | 'contract';
  isPastYearPending?: boolean;
}

export const TSC_CALENDAR_APPROVED_DATE = '२०८३/६/१';
export const TSC_CALENDAR_LAST_UPDATED = '२०८३/०६/०५ (October 5, 2026)';
export const TSC_CALENDAR_FISCAL_YEAR = '२०८३/०८४';

export const TSC_CALENDAR_DATA: TscCalendarItem[] = [
  {
    sn: 1,
    level: 'प्राथमिक, निम्नमाध्यमिक र माध्यमिक तहको द्वितीय र प्रथम श्रेणीमा बढुवा',
    levelEn: 'Promotion to 1st & 2nd Class (Primary, Lower Sec & Secondary)',
    type: '२५% आन्तरिक प्रतियोगितात्मक',
    typeEn: '25% Internal Competitive Exam',
    quotaPercent: 'कात्तिक',
    noticeMonth: 'पुष',
    examSubjectiveMonth: 'माघ',
    resultSubjectiveMonth: 'फागुन',
    interviewMonth: 'चैत्र',
    recommendationMonth: 'चैत्र',
    category: 'promotion',
  },
  {
    sn: 1.2,
    level: 'प्राथमिक, निम्नमाध्यमिक र माध्यमिक तहको द्वितीय र प्रथम श्रेणीमा बढुवा',
    levelEn: 'Promotion to 1st & 2nd Class (Primary, Lower Sec & Secondary)',
    type: '७५% कार्य सम्पादन मूल्याङ्कन',
    typeEn: '75% Work Performance Appraisal (CASMU)',
    noticeMonth: 'पुष',
    resultSubjectiveMonth: 'माघ - चैत्र',
    category: 'promotion',
  },
  {
    sn: 2,
    level: 'अध्यापन अनुमतिपत्र (माध्यमिक तह)',
    levelEn: 'Teaching License (Secondary Level)',
    type: 'लाइसेन्स परीक्षा',
    typeEn: 'License Exam',
    noticeMonth: 'कात्तिक',
    examGeneralMonth: 'माघ',
    resultGeneralMonth: 'माघ',
    remarks: 'नतिजा प्रकाशित भएको १ महिनापछि अध्यापन अनुमतिपत्र वितरण गरिनेछ।',
    remarksEn: 'Teaching License certificates distributed 1 month after result publication.',
    category: 'license',
  },
  {
    sn: 3,
    level: 'अध्यापन अनुमतिपत्र (निम्नमाध्यमिक तह)',
    levelEn: 'Teaching License (Lower Secondary Level)',
    type: 'लाइसेन्स परीक्षा',
    typeEn: 'License Exam',
    noticeMonth: 'मंसिर',
    examGeneralMonth: 'माघ',
    resultGeneralMonth: 'फागुन',
    remarks: 'नतिजा प्रकाशित भएको १ महिनापछि अध्यापन अनुमतिपत्र वितरण गरिनेछ।',
    remarksEn: 'Teaching License certificates distributed 1 month after result publication.',
    category: 'license',
  },
  {
    sn: 4,
    level: 'माध्यमिक, तृतीय श्रेणी',
    levelEn: 'Secondary Level (3rd Class Open)',
    type: 'खुला पदपूर्ति',
    typeEn: 'Open Competition',
    quotaPercent: 'माघ',
    noticeMonth: 'फागुन',
    examGeneralMonth: 'वैशाख',
    examSubjectiveMonth: 'असार',
    resultGeneralMonth: 'वैशाख',
    category: 'open',
  },
  {
    sn: 5,
    level: 'निम्नमाध्यमिक, तृतीय श्रेणी',
    levelEn: 'Lower Secondary Level (3rd Class Open)',
    type: 'खुला पदपूर्ति',
    typeEn: 'Open Competition',
    quotaPercent: 'फागुन',
    noticeMonth: 'चैत्र',
    examGeneralMonth: 'जेठ',
    examSubjectiveMonth: 'असार',
    resultGeneralMonth: 'जेठ',
    category: 'open',
  },
  {
    sn: 6,
    level: 'प्राथमिक, तृतीय श्रेणी',
    levelEn: 'Primary Level (3rd Class Open)',
    type: 'खुला पदपूर्ति',
    typeEn: 'Open Competition',
    category: 'open',
  },
  {
    sn: 7,
    level: 'माध्यमिक, तृतीय श्रेणी (गत आ.व.को बाँकी)',
    levelEn: 'Secondary Level 3rd Class (Last Fiscal Year Pending)',
    type: 'खुला पदपूर्ति',
    typeEn: 'Open Competition',
    examSubjectiveMonth: 'मंसिर',
    resultSubjectiveMonth: 'फागुन',
    interviewMonth: 'चैत्र',
    recommendationMonth: 'चैत्र',
    remarks: 'गत आ.व.को बाँकी',
    remarksEn: 'Pending from Previous Fiscal Year',
    category: 'open',
    isPastYearPending: true,
  },
  {
    sn: 8,
    level: 'निम्नमाध्यमिक, तृतीय श्रेणी (गत आ.व.को बाँकी)',
    levelEn: 'Lower Secondary Level 3rd Class (Last Fiscal Year Pending)',
    type: 'खुला पदपूर्ति',
    typeEn: 'Open Competition',
    examGeneralMonth: 'मंसिर',
    examSubjectiveMonth: 'माघ',
    resultGeneralMonth: 'मंसिर',
    resultSubjectiveMonth: 'फागुन',
    interviewMonth: 'चैत्र',
    recommendationMonth: 'चैत्र',
    remarks: 'गत आ.व.को बाँकी',
    remarksEn: 'Pending from Previous Fiscal Year',
    category: 'open',
    isPastYearPending: true,
  },
  {
    sn: 9,
    level: 'करार सूची प्रकाशन (तीन वटै तह)',
    levelEn: 'Contract Teacher Roster Publication (Primary, Lower Sec & Sec)',
    type: 'करार सूची',
    typeEn: 'Contract List',
    remarks: 'खुला प्रतियोगितात्मक परीक्षाको नतिजा सिफारिस भएको १ महिनाभित्र',
    remarksEn: 'Published within 1 month of Open Competition recommendation.',
    category: 'contract',
  },
  {
    sn: 10,
    level: 'माध्यमिक, निम्नमाध्यमिक र प्राथमिक तह बढुवा (गत आ.व.को बाँकी)',
    levelEn: 'Promotion 1st & 2nd Class (Last Fiscal Year Pending)',
    type: '२५% आन्तरिक र ७५% कार्यसम्पादन',
    typeEn: '25% Internal & 75% Appraisal',
    interviewMonth: 'आश्विन',
    recommendationMonth: 'आश्विन - मंसिर',
    remarks: 'गत आ.व.को बाँकी',
    remarksEn: 'Pending from Previous Fiscal Year',
    category: 'promotion',
    isPastYearPending: true,
  },
];
