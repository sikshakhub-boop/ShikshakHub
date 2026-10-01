export interface ChannelVideo {
  id: string;
  youtubeId: string; // YouTube embed ID or video code
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  category: 'tsc' | 'kasamu' | 'lesson_plan' | 'grading';
  categoryNp: string;
  categoryEn: string;
  duration: string;
  viewsNp: string;
  viewsEn: string;
  publishedDateNp: string;
  publishedDateEn: string;
  thumbnailUrl: string;
  videoUrl: string;
  featured?: boolean;
}

export const CHANNEL_VIDEOS: ChannelVideo[] = [
  {
    id: 'vid-kasamu-step-by-step',
    youtubeId: 'dQw4w9WgXcQ', // Clean placeholder / standard embed format
    title: 'शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू) फाराम लाइन-बाई-लाइन भर्ने तरिका',
    titleEn: 'Step-by-Step Tutorial on Filling Teacher Performance Evaluation (KASAMU) Form',
    description: 'कासमू फारामको खण्ड १ र खण्ड २ भर्दा ख्याल गर्नुपर्ने कुराहरू, नतिजा प्रमाणित गर्ने ढाँचा र इकाईमा दर्ता गराउने प्रक्रियाको भिडियो निर्देशिका।',
    descriptionEn: 'Full video walkthrough showing how to accurately complete each section of the KASAMU evaluation form.',
    category: 'kasamu',
    categoryNp: 'कासमू निर्देशिका',
    categoryEn: 'KASAMU Guide',
    duration: '१६:४२',
    viewsNp: '२४.५ हजार पटक हेरिएको',
    viewsEn: '24.5K views',
    publishedDateNp: '२०८१ फागुन १८',
    publishedDateEn: 'Mar 2, 2025',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    featured: true,
  },
  {
    id: 'vid-tsc-mcq-tricks',
    youtubeId: 'kJQP7kiw5Fk',
    title: 'शिक्षक सेवा आयोग (TSC) प्रथम पत्र: वस्तुगत प्रश्न ५०/५० हल गर्ने सर्टकट ट्रिकहरू',
    titleEn: 'TSC Paper 1: Shortcuts & Logical Tips to Solve 50 Objective Questions',
    description: 'सामान्य ज्ञान, शिक्षा ऐन तथा कम्प्युटर सम्बन्धी प्रश्नहरू छोटो समयमा सही उत्तर पत्ता लगाउने र नेगेटिभ मार्किङबाट बच्ने तरिका।',
    descriptionEn: 'Time management and elimination techniques for TSC first paper objective examination.',
    category: 'tsc',
    categoryNp: 'शिक्षक सेवा आयोग',
    categoryEn: 'TSC Prep',
    duration: '२४:१५',
    viewsNp: '३८.२ हजार पटक हेरिएको',
    viewsEn: '38.2K views',
    publishedDateNp: '२०८१ फागुन १०',
    publishedDateEn: 'Feb 22, 2025',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    featured: true,
  },
  {
    id: 'vid-cdc-lesson-plan',
    youtubeId: 'fJ9rUzIMcZQ',
    title: 'CDC राष्ट्रिय पाठ्यक्रम अनुसार दैनिक पाठ योजना (Daily Lesson Plan) बनाउने विधि',
    titleEn: 'How to Prepare Standard Competency-Based Daily Lesson Plans as per CDC Format',
    description: 'विशिष्ट उद्देश्य, शिक्षण सिकाइ क्रियाकलाप, शैक्षिक सामग्री र मूल्याङ्कन साधन निर्माण गर्ने व्यावहारिक कक्षाकोठा नमुना।',
    descriptionEn: 'Live demonstration of writing CDC-aligned lesson plans for primary and secondary classes.',
    category: 'lesson_plan',
    categoryNp: 'दैनिक पाठ योजना',
    categoryEn: 'Lesson Planning',
    duration: '१२:५०',
    viewsNp: '१५.८ हजार पटक हेरिएको',
    viewsEn: '15.8K views',
    publishedDateNp: '२०८१ माघ २८',
    publishedDateEn: 'Feb 10, 2025',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
  },
  {
    id: 'vid-letter-grading-2078',
    youtubeId: '9bZkp7q19f0',
    title: 'लेटर ग्रेडिङ निर्देशिका २०७८: ३५% सैद्धान्तिक र NG सम्बन्धी सम्पूर्ण भ्रमको निवारण',
    titleEn: 'Letter Grading 2078 Explained: 35% Cutoff, NG Rules & GPA Calculations',
    description: 'कक्षा ८ (BLE) र कक्षा १० (SEE) मा लागू गरिएको नयाँ अक्षराङ्कन प्रणाली र पूरक (ग्रेडवृद्धि) परीक्षा दिने नियमको स्पष्ट व्याख्या।',
    descriptionEn: 'In-depth breakdown of practical vs theoretical mark breakdown and non-graded criteria.',
    category: 'grading',
    categoryNp: 'लेटर ग्रेडिङ',
    categoryEn: 'Grading System',
    duration: '१८:३०',
    viewsNp: '२९.१ हजार पटक हेरिएको',
    viewsEn: '29.1K views',
    publishedDateNp: '२०८१ माघ १२',
    publishedDateEn: 'Jan 25, 2025',
    thumbnailUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=9bZkp7q19f0',
  },
  {
    id: 'vid-license-model-set',
    youtubeId: 'L_LUpnjgPso',
    title: 'शिक्षक लाइसेन्स परीक्षा (Teaching License): ५० वटा नमुना प्रश्नोत्तर संगालो',
    titleEn: 'Teaching License Exam 2081: 50 High-Yield Model Questions & Explanations',
    description: 'विगतमा सोधिएका र यस वर्ष सोध्न सकिने सम्भावित शिक्षाशास्त्र, ऐन नियम र मनोविज्ञानका प्रश्नहरूको विश्लेषण।',
    descriptionEn: 'Comprehensive solution video of 50 model questions for secondary and basic teaching licenses.',
    category: 'tsc',
    categoryNp: 'शिक्षक सेवा आयोग',
    categoryEn: 'TSC Prep',
    duration: '३१:०५',
    viewsNp: '४२.७ हजार पटक हेरिएको',
    viewsEn: '42.7K views',
    publishedDateNp: '२०८१ पुस २२',
    publishedDateEn: 'Jan 6, 2025',
    thumbnailUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=L_LUpnjgPso',
  },
  {
    id: 'vid-pension-formula',
    youtubeId: '3JZ_D3ELwOQ',
    title: 'शिक्षक पेन्सन, उपदान र औषधोपचार रकम कसरी हिसाब गर्ने? सजिलो क्याल्कुलेटर गाइड',
    titleEn: 'How Teacher Pension, Gratuity & Medical Allowances are Calculated in Nepal',
    description: '२० वर्ष स्थायी सेवा पूरा गरेका शिक्षकहरूको मासिक पेन्सन हिसाब गर्ने सूत्र र राष्ट्रिय किताबखानाबाट पेन्सन पट्टा बनाउने प्रक्रिया।',
    descriptionEn: 'Tutorial on using the pension calculation formula according to Nepal Education Regulation 2059.',
    category: 'kasamu',
    categoryNp: 'वृत्ति विकास',
    categoryEn: 'Pension Guide',
    duration: '१४:२०',
    viewsNp: '१८.९ हजार पटक हेरिएको',
    viewsEn: '18.9K views',
    publishedDateNp: '२०८१ पुस १०',
    publishedDateEn: 'Dec 25, 2024',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=3JZ_D3ELwOQ',
  }
];
