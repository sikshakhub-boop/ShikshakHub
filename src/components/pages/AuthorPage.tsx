import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  ExternalLink,
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Share2,
  Check,
  Sparkles,
  GraduationCap,
  Layers,
  Award,
  Search,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../../data/blogData';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface AuthorPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
  onSelectPost?: (slug: string) => void;
  authorId?: string;
}

export const AuthorPage: React.FC<AuthorPageProps> = ({
  language,
  onNavigate,
  onSelectPost,
  authorId = 'sarswati',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Author profile data
  const authorProfile = {
    id: 'sarswati',
    slug: 'sarswati',
    nameNp: 'सरस्वती चौधरी',
    nameEn: 'Sarswati Chaudhary',
    roleNp: 'अनुभवी सरकारी शिक्षिका तथा शिक्षा सामग्री लेखक',
    roleEn: 'Experienced Government Teacher & Educational Content Lead',
    liveUrl: 'https://sikshakhub.com/author/sarswati/',
    avatar: 'https://secure.gravatar.com/avatar/3439c9351a33283168e8605dd38276adb9585dd429c2ec105b9bf8555f144ee2?s=410',
    bioNp: 'सरस्वती चौधरी अनुभवी सरकारी शिक्षिका हुन् । उनलाई शिक्षण टिप्स, नयाँ शैक्षिक उपकरण र सिर्जनशील विधिहरूबारे कुरा गर्न निकै मन पर्छ। उनी सिकाइलाई रमाइलो, सहज र जीवनसँग जोडिएको बनाउन खेल आधारित सिकाइ, डिजिटल टुल्स, र प्रेरणादायी तरिकाहरू अपनाउँछिन्। सरस्वतीको लक्ष्य हरेक विद्यार्थीको क्षमता उजागर गर्दै उज्वल भविष्यको बाटो तयार गर्नु हो।',
    bioEn: 'Sarswati Chaudhary is an experienced government school teacher passionate about educational pedagogy, innovative instructional tools, and student-centered methodology. She specializes in play-based learning, digital classroom tools, and inspiring classroom practices aimed at unlocking every student\'s potential.',
    socials: [
      {
        platform: 'LinkedIn',
        url: 'https://www.linkedin.com/in/sarswati-chaudhary/',
        color: 'hover:text-[#0A66C2]',
        bg: 'hover:bg-[#0A66C2]/10 dark:hover:bg-[#0A66C2]/20',
      },
      {
        platform: 'Facebook',
        url: 'https://www.facebook.com/shikshakhubofficial',
        color: 'hover:text-[#1877F2]',
        bg: 'hover:bg-[#1877F2]/10 dark:hover:bg-[#1877F2]/20',
      },
      {
        platform: 'YouTube',
        url: 'https://www.youtube.com/@shikshak_hub',
        color: 'hover:text-[#FF0000]',
        bg: 'hover:bg-[#FF0000]/10 dark:hover:bg-[#FF0000]/20',
      },
      {
        platform: 'TikTok',
        url: 'https://www.tiktok.com/@shikshakhub',
        color: 'hover:text-black dark:hover:text-white',
        bg: 'hover:bg-slate-200 dark:hover:bg-slate-800',
      },
    ],
    expertiseNp: [
      {
        title: 'बालकेन्द्रित सिकाइ तथा विधि',
        description: 'खेलमा आधारित सिकाइ, प्रयोगात्मक परियोजना र विद्यार्थीको सक्रिय सहभागिता सुनिश्चित गर्ने आधुनिक शिक्षण शैली।',
      },
      {
        title: 'शिक्षक सेवा आयोग तथा लाइसेन्स तयारी',
        description: 'निमावि र मावि तहका वस्तुगत प्रश्न, पाठ्यक्रम विश्लेषण, र परीक्षा उत्तीर्ण गर्ने व्यावहारिक रणनीति।',
      },
      {
        title: 'कक्षाकोठामा डिजिटल प्रविधि',
        description: 'शिक्षकका लागि उपयोगी शैक्षिक मोबाइल एपहरू, डिजिटल प्रेजेन्टेसन र आधुनिक सिकाइ टुल्सको प्रयोग।',
      },
      {
        title: 'कक्षाकोठा व्यवस्थापन र परामर्श',
        description: 'समावेशी वातावरण, बाल मनोविज्ञानको सम्बोधन र सिकाइ उत्प्रेरणा जगाउने कला।',
      },
    ],
    expertiseEn: [
      {
        title: 'Child-Centered Pedagogy',
        description: 'Play-based learning, active student engagement, and practical instructional methods tailored for community classrooms.',
      },
      {
        title: 'TSC & Teacher Licensing',
        description: 'Lower secondary and secondary exam syllabus breakdown, model question analysis, and proven study techniques.',
      },
      {
        title: 'Educational Technology & Tools',
        description: 'Practical integration of mobile teaching apps, interactive media, and digital resources for teachers.',
      },
      {
        title: 'Classroom Leadership & Guidance',
        description: 'Inclusive classroom atmosphere, positive psychological reinforcement, and learner motivation techniques.',
      },
    ],
  };

  // Filter posts written by this author
  const authorPosts = useMemo(() => {
    return BLOG_POSTS.filter(
      (p) =>
        p.author.name.includes('सरस्वती') ||
        p.author.name.toLowerCase().includes('sarswati')
    );
  }, []);

  // Filtered by search and category
  const filteredPosts = useMemo(() => {
    return authorPosts.filter((post) => {
      const matchesCat =
        selectedCategory === 'all' ? true : post.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.titleEn.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.summaryEn.toLowerCase().includes(q);

      return matchesCat && matchesQuery;
    });
  }, [authorPosts, selectedCategory, searchQuery]);

  // Unique categories of author's posts
  const categories = useMemo(() => {
    const set = new Set(authorPosts.map((p) => p.category));
    return Array.from(set);
  }, [authorPosts]);

  const handleCopyAuthorLink = () => {
    navigator.clipboard.writeText(authorProfile.liveUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  const handleCopyPostLink = (post: BlogPost, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = post.url || `https://sikshakhub.com/${post.slug}/`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedPostId(post.id);
      setTimeout(() => setCopiedPostId(null), 2500);
    });
  };

  const handleOpenPost = (post: BlogPost) => {
    if (onSelectPost) {
      onSelectPost(post.slug);
    } else {
      onNavigate('blog');
      window.location.hash = `blog?post=${post.slug}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Top Banner / Breadcrumb */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              {language === 'np' ? 'गृहपृष्ठ' : 'Home'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button
              onClick={() => onNavigate('blog')}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              {language === 'np' ? 'ब्लग' : 'Blog'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 dark:text-white font-semibold">
              {language === 'np' ? authorProfile.nameNp : authorProfile.nameEn}
            </span>
          </div>

          <button
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'सबै लेखहरूमा फर्कनुहोस्' : 'Back to Blog'}</span>
          </button>
        </div>
      </div>

      {/* Main Author Container Aligned with Layout Standard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10">
        {/* AUTHOR PROFILE HERO CARD */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
          {/* Subtle Decorative Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 lg:gap-10">
            {/* Avatar with Verified Status */}
            <div className="relative shrink-0">
              <img
                src={authorProfile.avatar}
                alt={language === 'np' ? authorProfile.nameNp : authorProfile.nameEn}
                className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-3xl object-cover ring-4 ring-emerald-500/20 shadow-md bg-slate-100 dark:bg-slate-800"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80';
                }}
              />
              <div
                title={language === 'np' ? 'प्रमाणीकृत शिक्षक लेखक' : 'Verified Educator Author'}
                className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-xl shadow-md border-2 border-white dark:border-slate-900 flex items-center justify-center"
              >
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>

            {/* Author Information */}
            <div className="flex-1 text-center md:text-left space-y-3.5">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'आधिकारिक स्तम्भकार' : 'Official Columnist'}</span>
                </span>

                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {language === 'np' ? 'सरकारी विद्यालय शिक्षक' : 'Government Teacher'}
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {language === 'np' ? authorProfile.nameNp : authorProfile.nameEn}
                </h1>
                <p className="text-sm sm:text-base font-medium text-emerald-600 dark:text-emerald-400 mt-1">
                  {language === 'np' ? authorProfile.roleNp : authorProfile.roleEn}
                </p>
              </div>

              {/* Bio Paragraph */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                {language === 'np' ? authorProfile.bioNp : authorProfile.bioEn}
              </p>

              {/* Social Media Handles & Live URL Link */}
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                {authorProfile.socials.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors ${s.color} ${s.bg}`}
                  >
                    <span>{s.platform}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                ))}

                {/* Direct Live URL link */}
                <a
                  href={authorProfile.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'मूल लेखक प्रोफाइल (Live URL)' : 'Live Author Profile'}</span>
                </a>

                {/* Copy profile link */}
                <button
                  onClick={handleCopyAuthorLink}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                  title={language === 'np' ? 'लिङ्क प्रतिलिपि गर्नुहोस्' : 'Copy link'}
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600">{language === 'np' ? 'कपी गरियो' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{language === 'np' ? 'लिङ्क सेयर' : 'Share'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-2xl font-black text-slate-900 dark:text-white block">
                {authorPosts.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {language === 'np' ? 'प्रकाशित अनुसन्धानात्मक लेखहरू' : 'Published Articles'}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 block">
                ८+
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {language === 'np' ? 'वर्षको अध्यापन अनुभव' : 'Years Experience'}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-2xl font-black text-slate-900 dark:text-white block">
                निमावि / मावि
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {language === 'np' ? 'विषयगत दक्षता तह' : 'Specialization Level'}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 block">
                १००%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {language === 'np' ? 'प्रमाणीकृत सामग्री' : 'Verified Content'}
              </span>
            </div>
          </div>
        </div>

        {/* EXPERTISE SHOWCASE SECTION */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <Award className="w-4 h-4 text-emerald-500" />
            <span>{language === 'np' ? 'लेखकको विज्ञता तथा मुख्य क्षेत्रहरू' : 'Core Teaching Expertise'}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {(language === 'np' ? authorProfile.expertiseNp : authorProfile.expertiseEn).map((exp, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {exp.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-9">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* AUTHOR ARTICLES SECTION */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <span>
                  {language === 'np'
                    ? `${authorProfile.nameNp}द्वारा लिखित लेखहरू (${filteredPosts.length})`
                    : `Articles by ${authorProfile.nameEn} (${filteredPosts.length})`}
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {language === 'np'
                  ? 'शिक्षक सेवा आयोग, लाइसेन्स परीक्षा तयारी तथा शिक्षण विधिका व्यावहारिक गाइडहरू'
                  : 'Practical guides on TSC recruitment, license preparation, and pedagogical strategies'}
              </p>
            </div>

            {/* In-author search */}
            <div className="w-full sm:w-72 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'np' ? 'लेखहरू खोज्नुहोस्...' : 'Search articles...'}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Category filter pills if multiple categories */}
          {categories.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                }`}
              >
                {language === 'np' ? 'सबै लेखहरू' : 'All Articles'}
              </button>
              {categories.map((catKey) => {
                const sample = authorPosts.find((p) => p.category === catKey);
                const label = language === 'np' ? sample?.categoryNp || catKey : sample?.categoryEn || catKey;
                const isSelected = selectedCategory === catKey;
                return (
                  <button
                    key={catKey}
                    onClick={() => setSelectedCategory(catKey)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Empty state */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
              <BookOpen className="w-10 h-10 text-slate-400 mx-auto opacity-50" />
              <p className="text-base font-bold text-slate-700 dark:text-slate-300">
                {language === 'np' ? 'कुनै लेख फेला परेन' : 'No articles found'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs text-emerald-600 font-bold hover:underline cursor-pointer"
              >
                {language === 'np' ? 'सबै फिल्टर हटाउनुहोस्' : 'Clear filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => handleOpenPost(post)}
                  className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden cursor-pointer"
                >
                  <div>
                    {/* Cover image */}
                    <div className="h-44 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <button
                          onClick={(e) => handleCopyPostLink(post, e)}
                          title={language === 'np' ? 'लिङ्क कपी गर्नुहोस्' : 'Copy link'}
                          className="p-1.5 rounded-lg bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-colors"
                        >
                          {copiedPostId === post.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Share2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <span>{language === 'np' ? post.categoryNp : post.categoryEn}</span>
                        <span className="text-slate-300 dark:text-slate-700">•</span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {language === 'np' ? post.readTimeNp : post.readTimeEn}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                        {language === 'np' ? post.title : post.titleEn}
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {language === 'np' ? post.summary : post.summaryEn}
                      </p>
                    </div>
                  </div>

                  {/* Card bottom */}
                  <div className="p-5 pt-0">
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{language === 'np' ? post.publishedDateNp : post.publishedDateEn}</span>
                      </div>

                      <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>{language === 'np' ? 'पढ्नुहोस्' : 'Read'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
