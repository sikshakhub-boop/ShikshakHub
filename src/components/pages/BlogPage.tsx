import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BookOpen,
  Search,
  Clock,
  ArrowRight,
  Bookmark,
  Share2,
  Check,
  ArrowLeft,
  MessageSquare,
  Sparkles,
  Send,
  Tag,
  FileText,
  BookmarkCheck,
  Play,
  Video,
  Youtube,
  Mail,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Bell,
  ShieldCheck,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  ListOrdered,
  Copy,
  ChevronDown,
  ChevronUp,
  Printer,
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../../data/blogData';
import { CHANNEL_VIDEOS, ChannelVideo } from '../../data/videoData';
import { Language } from '../../data/translations';
import { WebsiteView } from '../../types';

interface BlogPageProps {
  language: Language;
  onNavigate: (view: WebsiteView) => void;
  initialPostId?: string | null;
}

interface Comment {
  id: string;
  postId: string;
  author: string;
  district: string;
  content: string;
  date: string;
  likes: number;
}

const DEFAULT_COMMENTS: Comment[] = [
  {
    id: 'c1',
    postId: 'kasamu-form-guidelines',
    author: 'हरिप्रसाद खतिवडा',
    district: 'झापा',
    content: 'धेरै उपयोगी जानकारी! गत वर्ष मेरो कासमूमा दर्ता नम्बर नहुँदा केही समस्या भएको थियो, यो लेखले सबै शिक्षक साथीहरूलाई सचेत गराएको छ।',
    date: '२०८१ फागुन १६',
    likes: 12,
  },
  {
    id: 'c2',
    postId: 'kasamu-form-guidelines',
    author: 'कल्पना श्रेष्ठ',
    district: 'कास्की',
    content: 'सुपरिवेक्षक र पुनरावलोकन समितिको अङ्क विभाजनबारे प्रस्ट पारिदिनुभएकोमा धेरै धन्यवाद।',
    date: '२०८१ फागुन १७',
    likes: 8,
  },
  {
    id: 'c3',
    postId: 'tsc-first-paper-strategy',
    author: 'सुरेश थापा',
    district: 'सुर्खेत',
    content: 'नेगेटिभ मार्किङबाट बच्ने रणनीति निकै व्यावहारिक लाग्यो। दैनिक मोडल सेट अभ्यास गर्न थालेको छु।',
    date: '२०८१ फागुन १२',
    likes: 15,
  }
];

export const BlogPage: React.FC<BlogPageProps> = ({
  language,
  onNavigate,
  initialPostId = null,
}) => {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(initialPostId);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'articles' | 'videos'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Synchronize initialPostId if passed or updated from URL
  useEffect(() => {
    if (initialPostId) {
      setSelectedPostId(initialPostId);
    }
  }, [initialPostId]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const POSTS_PER_PAGE = 6;
  const articlesSectionRef = useRef<HTMLDivElement>(null);

  // Video modal player
  const [activeVideo, setActiveVideo] = useState<ChannelVideo | null>(null);

  // Single post UX enhancements:
  const [aiSummaryOpen, setAiSummaryOpen] = useState<boolean>(false); // by default hidden for clean above-the-fold presence
  const [aiSummaryCopied, setAiSummaryCopied] = useState<boolean>(false);
  const [tocOpen, setTocOpen] = useState<boolean>(false); // by default hidden
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [helpfulFeedback, setHelpfulFeedback] = useState<'yes' | 'no' | null>(null);
  const [helpfulCount, setHelpfulCount] = useState<number>(47);

  // Subscribe / Email collection state
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribeRole, setSubscribeRole] = useState('gov_teacher');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'already'>('idle');
  const [subscribeError, setSubscribeError] = useState('');

  // Bookmarking
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sikshakhub_bookmarked_blogs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Comments
  const [comments, setComments] = useState<Comment[]>(() => {
    try {
      const saved = localStorage.getItem('sikshakhub_blog_comments');
      return saved ? JSON.parse(saved) : DEFAULT_COMMENTS;
    } catch {
      return DEFAULT_COMMENTS;
    }
  });

  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentDistrict, setNewCommentDistrict] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);

  // Reset page when category or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, activeTab]);

  // Reading progress tracker for single post
  useEffect(() => {
    if (!selectedPostId) {
      setScrollProgress(0);
      return;
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedPostId]);

  // Toggle bookmark
  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter((item) => item !== id)
      : [...bookmarkedIds, id];
    setBookmarkedIds(updated);
    try {
      localStorage.setItem('sikshakhub_bookmarked_blogs', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  // Copy article link (uses exact live URL or deep link)
  const handleCopyLink = (post: BlogPost, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const liveUrl = post.url || `https://sikshakhub.com/${post.slug}/`;
    navigator.clipboard.writeText(liveUrl).then(() => {
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  // Social share launcher
  const handleSocialShare = (platform: 'facebook' | 'whatsapp' | 'twitter' | 'linkedin' | 'telegram', post: BlogPost) => {
    const liveUrl = post.url || `https://sikshakhub.com/${post.slug}/`;
    const title = language === 'np' ? post.title : post.titleEn;
    const text = `${title} - SikshakHub`;

    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(liveUrl)}`;
        break;
      case 'whatsapp':
        shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + '\n' + liveUrl)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(liveUrl)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(liveUrl)}`;
        break;
      case 'telegram':
        shareUrl = `https://t.me/share/url?url=${encodeURIComponent(liveUrl)}&text=${encodeURIComponent(title)}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'noopener,noreferrer,width=600,height=500');
    }
  };

  // Copy AI summary
  const handleCopyAiSummary = (post: BlogPost) => {
    const title = language === 'np' ? post.title : post.titleEn;
    const summary = post.aiSummary
      ? language === 'np' ? post.aiSummary.summaryNp : post.aiSummary.summaryEn
      : post.summary;
    const bullets = post.aiSummary
      ? (language === 'np' ? post.aiSummary.takeawaysNp : post.aiSummary.takeawaysEn).map((t) => `• ${t}`).join('\n')
      : post.content.sections.map((s) => `• ${s.heading}`).join('\n');

    const textToCopy = `🤖 AI सारांश: ${title}\n\n${summary}\n\nमुख्य बुँदाहरू:\n${bullets}\n\nपढ्नुहोस्: ${window.location.origin}/#blog?post=${post.id}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setAiSummaryCopied(true);
      setTimeout(() => setAiSummaryCopied(false), 2500);
    });
  };

  // Scroll to section smoothly
  const scrollToSection = (secId: string) => {
    setActiveSectionId(secId);
    const el = document.getElementById(secId);
    if (el) {
      const yOffset = -90; // offset for sticky navbar
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Email subscribe handler
  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribeError('');

    const email = subscribeEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setSubscribeError(
        language === 'np'
          ? 'कृपया मान्य इमेल ठेगाना लेख्नुहोस्।'
          : 'Please enter a valid email address.'
      );
      return;
    }

    try {
      const saved = localStorage.getItem('sikshakhub_subscribers');
      const subscribers: Array<{ email: string; role: string; date: string }> = saved ? JSON.parse(saved) : [];

      const exists = subscribers.some((sub) => sub.email === email);
      if (exists) {
        setSubscribeStatus('already');
        return;
      }

      subscribers.push({
        email,
        role: subscribeRole,
        date: new Date().toISOString(),
      });
      localStorage.setItem('sikshakhub_subscribers', JSON.stringify(subscribers));
      setSubscribeStatus('success');
      setSubscribeEmail('');
    } catch {
      setSubscribeStatus('success');
      setSubscribeEmail('');
    }
  };

  // Handle new comment submit
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPostId || !newCommentText.trim() || !newCommentName.trim()) return;

    const newComment: Comment = {
      id: `comm_${Date.now()}`,
      postId: selectedPostId,
      author: newCommentName.trim(),
      district: newCommentDistrict.trim() || (language === 'np' ? 'नेपाल' : 'Nepal'),
      content: newCommentText.trim(),
      date: language === 'np' ? 'अहिले भर्खरै' : 'Just now',
      likes: 1,
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    try {
      localStorage.setItem('sikshakhub_blog_comments', JSON.stringify(updated));
    } catch {
      // ignore
    }

    setNewCommentName('');
    setNewCommentDistrict('');
    setNewCommentText('');
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 4000);
  };

  // Filtered posts
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'all'
          ? true
          : selectedCategory === 'bookmarked'
          ? bookmarkedIds.includes(post.id)
          : post.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.titleEn.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, bookmarkedIds]);

  // Paginated posts
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage, POSTS_PER_PAGE]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    if (articlesSectionRef.current) {
      articlesSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activePost = useMemo(() => {
    return selectedPostId
      ? BLOG_POSTS.find((p) => p.id === selectedPostId || p.slug === selectedPostId)
      : null;
  }, [selectedPostId]);

  const activePostComments = useMemo(() => {
    return selectedPostId
      ? comments.filter((c) => c.postId === selectedPostId || (activePost && c.postId === activePost.id))
      : [];
  }, [selectedPostId, comments, activePost]);

  // Previous & Next articles navigation
  const { prevPost, nextPost } = useMemo(() => {
    if (!activePost) return { prevPost: null, nextPost: null };
    const currentIndex = BLOG_POSTS.findIndex((p) => p.id === activePost.id || p.slug === activePost.slug);
    const prev = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
    const next = currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;
    return { prevPost: prev, nextPost: next };
  }, [activePost]);

  // Related articles recommendation (by category, max 3)
  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    const sameCat = BLOG_POSTS.filter(
      (p) => p.slug !== activePost.slug && p.category === activePost.category
    );
    const others = BLOG_POSTS.filter(
      (p) => p.slug !== activePost.slug && p.category !== activePost.category
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [activePost]);

  const handleSelectPost = (postId: string) => {
    const post = BLOG_POSTS.find((p) => p.id === postId || p.slug === postId);
    const targetSlug = post ? post.slug : postId;
    setSelectedPostId(targetSlug);
    window.location.hash = `blog?post=${targetSlug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  const categories = [
    { id: 'all', labelNp: 'सबै लेखहरू', labelEn: 'All Articles' },
    { id: 'tools', labelNp: 'टिप्स तथा टुल्स', labelEn: 'Tips & Tools' },
    { id: 'salary', labelNp: 'तलब तथा सुविधा', labelEn: 'Salary & Allowances' },
    { id: 'rules', labelNp: 'कासमू र नियमावली', labelEn: 'Evaluation & Rules' },
    { id: 'tsc', labelNp: 'शिक्षक सेवा आयोग', labelEn: 'TSC Notices' },
    { id: 'license', labelNp: 'शिक्षक लाइसेन्स', labelEn: 'Teacher License' },
    { id: 'results', labelNp: 'नतिजा तथा प्रवेशपत्र', labelEn: 'Results & Admit Cards' },
    { id: 'interview', labelNp: 'अन्तर्वार्ता तयारी', labelEn: 'Interview Preparation' },
    { id: 'roadmap', labelNp: 'मार्गचित्र तथा योजना', labelEn: 'Career Roadmap' },
    {
      id: 'bookmarked',
      labelNp: `सुरक्षित (${bookmarkedIds.length})`,
      labelEn: `Saved (${bookmarkedIds.length})`,
    },
  ];

  // Helper for last updated date display
  const getLastUpdatedDate = (post: BlogPost) => {
    if (language === 'np') {
      return post.lastUpdatedNp || `${post.publishedDateNp} (अद्यावधिक)`;
    }
    return post.lastUpdatedEn || `${post.publishedDateEn} (Updated)`;
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 min-h-screen pb-24 text-slate-800 dark:text-slate-100 transition-colors relative">
      {/* Top Reading Progress Bar (Single Post View) */}
      {activePost && (
        <div className="fixed top-16 md:top-20 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 z-50">
          <div
            className="h-full bg-emerald-600 transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* Hero Header - ONLY RENDERED ON LIST VIEW (HIDDEN ON SINGLE POST AS REQUESTED) */}
      {!activePost && (
        <section className="bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-center">
              {language === 'np' ? 'शिक्षा र शिक्षक ब्लग' : 'Educator Insights & Blog'}
            </h1>
            <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed text-center max-w-3xl mx-auto">
              {language === 'np'
                ? 'सामुदायिक विद्यालयका शिक्षक, शिक्षक सेवा आयोगका परीक्षार्थी र शिक्षाकर्मीहरूका लागि आधिकारिक नियम, कार्यसम्पादन मूल्याङ्कन, पेन्सन, भिडियो कक्षा र शिक्षण विधिका उपयोगी सामग्रीहरू।'
                : "Practical guides, video classes, policy updates, TSC preparation blueprints, and classroom teaching methods for educators across Nepal's 77 districts."}
            </p>

            {/* Quick Search & Main Tabs */}
            <div className="mt-8 max-w-2xl mx-auto space-y-4">
              <div className="relative">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    language === 'np'
                      ? 'शीर्षक, विषय, लेखक वा ट्यागबाट खोज्नुहोस् (उदा: कासमू, पेन्सन, TSC)...'
                      : 'Search articles by topic, author, or keyword (e.g., KASAMU, Pension, TSC)...'
                  }
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/90 text-white placeholder-slate-400 text-sm rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-700"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* View Switcher: Articles vs Videos */}
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'all'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'सबै सामग्री' : 'All Content'}</span>
                </button>
                <button
                  onClick={() => setActiveTab('articles')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'articles'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'लेखहरू' : 'Articles'}</span>
                </button>
                <button
                  onClick={() => setActiveTab('videos')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'videos'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Youtube className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'च्यानल भिडियोहरू' : 'Channel Videos'}</span>
                  <span className="text-[10px] px-1.5 py-0.2 bg-white/20 rounded-full font-bold">
                    {CHANNEL_VIDEOS.length}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* SINGLE ARTICLE DETAIL VIEW */}
        {activePost ? (
          <article className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            {/* Top Navigation & Breadcrumb */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <button
                  onClick={() => {
                    setSelectedPostId(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'ब्लग सूची' : 'Blog'}</span>
                </button>
                <span>/</span>
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {language === 'np' ? activePost.categoryNp : activePost.categoryEn}
                </span>
              </div>

              {/* Reader tools: Font Size, Print, Bookmark, Copy Link */}
              <div className="flex items-center gap-2 flex-wrap self-end sm:self-auto">
                {/* Font Size Adjuster */}
                <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100/80 dark:bg-slate-800 text-xs">
                  <button
                    onClick={() => setFontSize('normal')}
                    title="सामान्य फन्ट (Normal font)"
                    className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                      fontSize === 'normal'
                        ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    A
                  </button>
                  <button
                    onClick={() => setFontSize('large')}
                    title="ठूलो फन्ट (Large font)"
                    className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                      fontSize === 'large'
                        ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    A+
                  </button>
                  <button
                    onClick={() => setFontSize('xlarge')}
                    title="अझ ठूलो फन्ट (Extra large font)"
                    className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                      fontSize === 'xlarge'
                        ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    A++
                  </button>
                </div>

                {/* Print button */}
                <button
                  onClick={handlePrint}
                  title={language === 'np' ? 'प्रिन्ट गर्नुहोस् वा PDF सुरक्षित गर्नुहोस्' : 'Print or Save as PDF'}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">{language === 'np' ? 'प्रिन्ट' : 'Print'}</span>
                </button>

                {/* Bookmark */}
                <button
                  onClick={() => toggleBookmark(activePost.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    bookmarkedIds.includes(activePost.id)
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {bookmarkedIds.includes(activePost.id) ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="hidden sm:inline">{language === 'np' ? 'सुरक्षित' : 'Saved'}</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{language === 'np' ? 'सुरक्षित' : 'Save'}</span>
                    </>
                  )}
                </button>

                {/* Copy Link */}
                <button
                  onClick={() => handleCopyLink(activePost)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {copiedId === activePost.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-bold text-xs">{language === 'np' ? 'कपी भयो' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{language === 'np' ? 'लिङ्क' : 'Link'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Article Header Metadata (Sleek, Single-Row Layout) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap text-xs">
                {/* Last updated date */}
                <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50/70 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-md border border-emerald-200/80 dark:border-emerald-800/60">
                  <RefreshCw className="w-3 h-3 text-emerald-600" />
                  <span>{getLastUpdatedDate(activePost)}</span>
                </div>

                <span className="text-slate-400">•</span>

                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 inline" />
                  {language === 'np' ? activePost.readTimeNp : activePost.readTimeEn}
                </span>

                <span className="text-slate-400 hidden sm:inline">•</span>

                {/* Direct Live URL Link */}
                <a
                  href={activePost.url || `https://sikshakhub.com/${activePost.slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors"
                  title={activePost.url || `https://sikshakhub.com/${activePost.slug}/`}
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{language === 'np' ? 'मूल लेख (Live URL)' : 'Live Article'}</span>
                </a>

                <span className="text-slate-400 hidden sm:inline">•</span>

                <span className="text-emerald-600 dark:text-emerald-400 hidden sm:flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'प्रमाणीकृत निर्देशिका' : 'Verified Guide'}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
                {language === 'np' ? activePost.title : activePost.titleEn}
              </h1>

              {/* Author Row (Linked to Author Profile) */}
              <div
                onClick={() => onNavigate('author')}
                className="pt-1 pb-1 flex items-center gap-3 cursor-pointer group w-fit"
                title={language === 'np' ? 'लेखकको प्रोफाइल हेर्नुहोस्' : 'View author profile'}
              >
                <img
                  src={activePost.author.avatar}
                  alt={activePost.author.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/20 group-hover:ring-emerald-500 transition-all shadow-xs"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors flex items-center gap-1.5">
                    <span>{activePost.author.name}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200/50 dark:border-emerald-800/50">
                      {language === 'np' ? 'लेखक प्रोफाइल' : 'Author Profile'}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activePost.author.role}
                  </p>
                </div>
              </div>
            </div>

            {/* UNIFIED READING HUB: AI SUMMARY & TABLE OF CONTENTS (SIMULTANEOUSLY ALIGNED) */}
            <div id="table-of-contents" className="bg-slate-100/90 dark:bg-slate-900/90 rounded-2xl p-1.5 sm:p-2 border border-slate-200/90 dark:border-slate-800 shadow-xs transition-all scroll-mt-24">
              {/* Simultaneous 2-Column Action Bar */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {/* 1. AI Summary Button */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !aiSummaryOpen;
                    setAiSummaryOpen(next);
                    if (next) setTocOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 sm:px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer select-none ${
                    aiSummaryOpen
                      ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-500/20'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:bg-emerald-50/50 dark:hover:bg-slate-750 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Sparkles className={`w-4 h-4 shrink-0 ${aiSummaryOpen ? 'text-white' : 'text-emerald-600'}`} />
                    <span className="truncate">{language === 'np' ? 'AI सारांश' : 'AI Summary'}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold shrink-0 ${
                      aiSummaryOpen ? 'bg-white/20 text-white' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                    }`}>
                      30s
                    </span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform shrink-0 ml-1 ${aiSummaryOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* 2. Table of Contents Button */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !tocOpen;
                    setTocOpen(next);
                    if (next) setAiSummaryOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 sm:px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer select-none ${
                    tocOpen
                      ? 'bg-slate-800 dark:bg-slate-700 text-white shadow-sm ring-2 ring-slate-600/20'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-750 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ListOrdered className={`w-4 h-4 shrink-0 ${tocOpen ? 'text-white' : 'text-emerald-600'}`} />
                    <span className="truncate">{language === 'np' ? 'विषय सूची' : 'Contents'}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-normal shrink-0 ${
                      tocOpen ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                    }`}>
                      {activePost.content.sections.length} {language === 'np' ? 'खण्ड' : 'secs'}
                    </span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform shrink-0 ml-1 ${tocOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* EXPANDED DRAWER: AI SUMMARY */}
              {aiSummaryOpen && (
                <div className="mt-2 p-4 sm:p-5 bg-white dark:bg-slate-800/95 rounded-xl border border-emerald-500/20 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {language === 'np' ? 'AI सारांश र मुख्य निष्कर्ष' : 'AI Summary & Key Takeaways'}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {language === 'np' ? 'नेपाल शिक्षा नियम अनुसार विश्लेषित मुख्य बुँदाहरू' : 'AI-extracted takeaways based on Nepal Education Rules'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyAiSummary(activePost)}
                        title="AI सारांश प्रतिलिपि गर्नुहोस्"
                        className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors text-xs flex items-center gap-1 cursor-pointer"
                      >
                        {aiSummaryCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold text-[11px]">{language === 'np' ? 'कपी भयो' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="text-[11px]">{language === 'np' ? 'कपी' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAiSummaryOpen(false)}
                        className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-emerald-50/50 dark:bg-emerald-950/20 p-3 rounded-xl border border-emerald-500/15">
                    {language === 'np'
                      ? activePost.aiSummary?.summaryNp || activePost.summary
                      : activePost.aiSummary?.summaryEn || activePost.summaryEn}
                  </p>

                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{language === 'np' ? 'महत्त्वपूर्ण बुँदाहरू (Key Takeaways):' : 'Key Takeaways:'}</span>
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                      {(activePost.aiSummary
                        ? language === 'np' ? activePost.aiSummary.takeawaysNp : activePost.aiSummary.takeawaysEn
                        : activePost.content.sections.map((s) => s.heading)
                      ).slice(0, 4).map((bullet, bIdx) => (
                        <li key={bIdx} className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-700/60 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                          <span className="leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* EXPANDED DRAWER: TABLE OF CONTENTS */}
              {tocOpen && (
                <div className="mt-2 p-3.5 sm:p-4 bg-white dark:bg-slate-800/95 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2.5 mb-1">
                    <div className="flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {language === 'np' ? 'शीर्षक अनुसार सोझै जानुहोस्' : 'Jump to Section'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTocOpen(false)}
                      className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {activePost.content.sections.map((sec, sIdx) => {
                      const secId = `section-${sIdx}`;
                      const isCurrent = activeSectionId === secId;
                      return (
                        <button
                          key={sIdx}
                          onClick={() => scrollToSection(secId)}
                          className={`text-left px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center justify-between group cursor-pointer ${
                            isCurrent
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/80 hover:text-emerald-600'
                          }`}
                        >
                          <span className="truncate pr-2">{sec.heading}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </nav>
                </div>
              )}
            </div>

            {/* Article Body */}
            <div className={`prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 leading-relaxed space-y-8 ${
              fontSize === 'large' ? 'text-lg sm:text-xl' : fontSize === 'xlarge' ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}>
              <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 sm:p-6 rounded-2xl border-l-4 border-emerald-500">
                {language === 'en' ? (activePost.content.introEn || activePost.content.intro) : activePost.content.intro}
              </p>

              {activePost.content.sections.map((sec, idx) => {
                const heading = language === 'en' ? (sec.headingEn || sec.heading) : sec.heading;
                const paragraphs = language === 'en' ? (sec.paragraphsEn || sec.paragraphs) : sec.paragraphs;
                const keyPoints = language === 'en' ? (sec.keyPointsEn || sec.keyPoints) : sec.keyPoints;
                const note = language === 'en' ? (sec.noteEn || sec.note) : sec.note;

                return (
                  <div key={idx} id={`section-${idx}`} className="space-y-4 pt-4 scroll-mt-24">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {heading}
                    </h2>

                    {paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {para}
                      </p>
                    ))}

                    {keyPoints && keyPoints.length > 0 && (
                      <ul className="space-y-2.5 my-4 pl-0 list-none">
                        {keyPoints.map((point, kIdx) => (
                          <li key={kIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                            <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {note && (
                      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-sm">
                        <p className="font-semibold">{note}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-8 p-6 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {language === 'np' ? 'निष्कर्ष' : 'Conclusion'}
                </h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                  {language === 'en' ? (activePost.content.conclusionEn || activePost.content.conclusion) : activePost.content.conclusion}
                </p>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 flex-wrap pt-4">
                <Tag className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-semibold text-slate-500">{language === 'np' ? 'सम्बन्धित ट्यागहरू:' : 'Tags:'}</span>
                {(language === 'en' ? (activePost.tagsEn || activePost.tags) : activePost.tags).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* AUTHOR SHOWCASE BIO BOX (LINKED DIRECTLY TO AUTHOR PAGE) */}
            <div className="mt-8 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-white to-emerald-50/30 dark:from-slate-900 dark:to-emerald-950/20 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <img
                  src={activePost.author.avatar}
                  alt={activePost.author.name}
                  onClick={() => onNavigate('author')}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-500/20 shadow-xs cursor-pointer hover:ring-emerald-500 transition-all shrink-0"
                />
                <div className="space-y-1.5 text-center sm:text-left flex-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span
                      onClick={() => onNavigate('author')}
                      className="font-bold text-base sm:text-lg text-slate-900 dark:text-white hover:text-emerald-600 transition-colors cursor-pointer"
                    >
                      {activePost.author.name}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200/60 dark:border-emerald-800/60 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{language === 'np' ? 'प्रमाणीकृत लेखक' : 'Verified Author'}</span>
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {activePost.author.role}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                    {language === 'np'
                      ? 'सरस्वती चौधरी अनुभवी सरकारी शिक्षिका हुन् । उनलाई शिक्षण टिप्स, नयाँ शैक्षिक उपकरण र सिर्जनशील विधिहरूबारे कुरा गर्न निकै मन पर्छ।'
                      : 'Sarswati Chaudhary is an experienced government school teacher passionate about educational pedagogy, innovative instructional tools, and inspiring classroom practices.'}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.linkedin.com/in/sarswati-chaudhary/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 font-semibold transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://www.facebook.com/shikshakhubofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 font-semibold transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.youtube.com/@shikshak_hub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 font-semibold transition-colors"
                  >
                    YouTube
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('author')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  <span>{language === 'np' ? 'लेखकको पूर्ण प्रोफाइल र अन्य लेखहरू' : 'Full Author Profile & Articles'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* NEXT & PREVIOUS ARTICLE NAVIGATION */}
            {(prevPost || nextPost) && (
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prevPost ? (
                  <button
                    onClick={() => handleSelectPost(prevPost.id)}
                    className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all group cursor-pointer"
                  >
                    <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 mb-1">
                      <ArrowLeft className="w-3.5 h-3.5 text-emerald-600 group-hover:-translate-x-1 transition-transform" />
                      <span>{language === 'np' ? 'अघिल्लो लेख' : 'Previous Article'}</span>
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-emerald-600 transition-colors">
                      {language === 'np' ? prevPost.title : prevPost.titleEn}
                    </h4>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextPost ? (
                  <button
                    onClick={() => handleSelectPost(nextPost.id)}
                    className="text-left sm:text-right p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all group cursor-pointer"
                  >
                    <span className="text-[11px] font-bold text-slate-400 flex items-center sm:justify-end gap-1 mb-1">
                      <span>{language === 'np' ? 'पछिल्लो लेख' : 'Next Article'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-emerald-600 transition-colors">
                      {language === 'np' ? nextPost.title : nextPost.titleEn}
                    </h4>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}
              </div>
            )}

            {/* Dedicated Social Share & Helpfulness Bar (End of Article) */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {language === 'np' ? 'यो जानकारी शिक्षक साथीहरूलाई सेयर गर्नुहोस्' : 'Share this guide with fellow educators'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {language === 'np' ? 'नेपालका शिक्षक समूह र सामाजिक सञ्जालमा साझा गर्नुहोस्।' : 'Broadcast to educator groups and teachers.'}
                  </p>
                </div>

                {/* Social Share Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleSocialShare('whatsapp', activePost)}
                    className="px-3.5 py-2 rounded-xl bg-[#25D366] text-white hover:opacity-90 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.587 1.761.859 2.796.859 3.179 0 5.767-2.587 5.767-5.766.001-3.187-2.575-5.77-5.767-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.053-1.077-.089-.413-.133-.951-.318-1.637-.616-1.542-.669-2.544-2.228-2.621-2.33-.077-.103-.624-.83-.624-1.583 0-.754.394-1.126.534-1.282.141-.157.308-.196.411-.196.103 0 .205.001.296.006.096.005.225-.036.352.27.13.313.444 1.082.483 1.161.039.078.065.17.013.273-.052.103-.078.167-.156.257-.078.09-.164.2-.234.269-.078.077-.16.16-.069.317.091.156.404.667.868 1.08.597.532 1.101.697 1.258.775.156.078.248.068.34-.038.092-.105.394-.458.499-.615.105-.157.21-.131.352-.078.143.052.909.428 1.066.507.157.078.261.117.299.183.039.065.039.379-.105.784z"/>
                    </svg>
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={() => handleSocialShare('facebook', activePost)}
                    className="px-3.5 py-2 rounded-xl bg-[#1877F2] text-white hover:opacity-90 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span>Facebook</span>
                  </button>

                  <button
                    onClick={() => handleCopyLink(activePost)}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copiedId === activePost.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedId === activePost.id ? (language === 'np' ? 'कपी भयो' : 'Copied') : (language === 'np' ? 'लिङ्क' : 'Link')}</span>
                  </button>
                </div>
              </div>

              {/* Helpful Rating Feedback Widget */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {language === 'np' ? 'के यो लेख तपाईँका लागि उपयोगी रह्यो?' : 'Was this article helpful?'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (!helpfulFeedback) {
                        setHelpfulFeedback('yes');
                        setHelpfulCount(helpfulCount + 1);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                      helpfulFeedback === 'yes'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'हो, उपयोगी थियो' : 'Yes, helpful'} ({helpfulCount})</span>
                  </button>
                  <button
                    onClick={() => {
                      if (!helpfulFeedback) setHelpfulFeedback('no');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                      helpfulFeedback === 'no'
                        ? 'bg-slate-700 text-white border-slate-700'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'सुधार आवश्यक' : 'Needs info'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* RELATED ARTICLES RECOMMENDATION */}
            {relatedPosts.length > 0 && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    <span>{language === 'np' ? 'सम्बन्धित उपयोगी लेखहरू' : 'Related Articles & Guides'}</span>
                  </h3>
                  <button
                    onClick={() => {
                      setSelectedPostId(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{language === 'np' ? 'सबै लेखहरू हेर्नुहोस्' : 'View all articles'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedPosts.map((rPost) => (
                    <div
                      key={rPost.id}
                      onClick={() => handleSelectPost(rPost.id)}
                      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:shadow-md hover:border-emerald-400 dark:hover:border-emerald-500 transition-all cursor-pointer flex flex-col justify-between group"
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 inline-block">
                          {language === 'np' ? rPost.categoryNp : rPost.categoryEn}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-emerald-600 transition-colors">
                          {language === 'np' ? rPost.title : rPost.titleEn}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                          {language === 'np' ? rPost.summary : rPost.summaryEn}
                        </p>
                      </div>
                      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                        <span>{language === 'np' ? rPost.readTimeNp : rPost.readTimeEn}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>{language === 'np' ? 'पढ्नुहोस्' : 'Read'}</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Newsletter Subscription Inside Article View */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'np' ? 'नयाँ परिपत्र र शिक्षा ऐन नियम इनबक्समै पाउनुहोस्' : 'Get Education Updates Directly in Your Inbox'}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {language === 'np'
                      ? 'कासमू, शिक्षक सेवा आयोग र पेन्सन सम्बन्धी नयाँ लेख प्रकाशित हुनासाथ निःशुल्क इमेल पाउनुहोस्।'
                      : 'Subscribe to get newly published guides and TSC exam updates directly in your inbox.'}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubscribeSubmit} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  value={subscribeEmail}
                  onChange={(e) => setSubscribeEmail(e.target.value)}
                  placeholder={language === 'np' ? 'तपाईँको इमेल ठेगाना लेख्नुहोस्...' : 'Enter your email address...'}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  <span>{language === 'np' ? 'सदस्यता लिनुहोस्' : 'Subscribe'}</span>
                </button>
              </form>
              {subscribeStatus === 'success' && (
                <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'np' ? 'धन्यवाद! तपाईँको इमेल दर्ता भएको छ।' : 'Subscribed successfully!'}</span>
                </p>
              )}
            </div>

            {/* Discussion & Comments Section */}
            <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {language === 'np' ? `शिक्षक प्रतिक्रिया तथा छलफल (${activePostComments.length})` : `Discussion & Comments (${activePostComments.length})`}
                  </h3>
                </div>
              </div>

              {/* Add Comment Form */}
              <form onSubmit={handleCommentSubmit} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'np' ? 'आफ्नो विचार वा प्रश्न राख्नुहोस्' : 'Leave your thoughts or ask a question'}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'np' ? 'तपाईँको नाम *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={newCommentName}
                      onChange={(e) => setNewCommentName(e.target.value)}
                      placeholder={language === 'np' ? 'उदा: राम शर्मा' : 'e.g. Ram Sharma'}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'np' ? 'जिल्ला वा विद्यालय' : 'District / School'}
                    </label>
                    <input
                      type="text"
                      value={newCommentDistrict}
                      onChange={(e) => setNewCommentDistrict(e.target.value)}
                      placeholder={language === 'np' ? 'उदा: पोखरा, कास्की' : 'e.g. Pokhara, Kaski'}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    {language === 'np' ? 'प्रतिक्रिया वा जिज्ञासा *' : 'Comment *'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder={
                      language === 'np'
                        ? 'यस विषयमा तपाईँको अनुभव, प्रश्न वा सुझाव लेख्नुहोस्...'
                        : 'Share your perspective, question or classroom experience...'
                    }
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400">
                    {language === 'np' ? 'नेपालभरका शिक्षकहरूसँग शिष्ट र रचनात्मक छलफल गरौँ।' : 'Participate respectfully in educator discussions.'}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{language === 'np' ? 'प्रतिक्रिया पठाउनुहोस्' : 'Post Comment'}</span>
                  </button>
                </div>

                {commentSuccess && (
                  <p className="text-xs text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
                    {language === 'np' ? 'धन्यवाद! तपाईँको प्रतिक्रिया सफलतापूर्वक थपियो।' : 'Thank you! Your comment has been posted.'}
                  </p>
                )}
              </form>

              {/* Comments List */}
              <div className="space-y-3">
                {activePostComments.map((comm) => (
                  <div
                    key={comm.id}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">{comm.author}</span>
                        <span className="text-slate-400">({comm.district})</span>
                      </div>
                      <span className="text-slate-400 text-[11px]">{comm.date}</span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {comm.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Related Articles */}
            <div className="pt-12 border-t border-slate-200 dark:border-slate-800 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {language === 'np' ? 'थप सिफारिस गरिएका लेखहरू' : 'Other Recommended Articles'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BLOG_POSTS.filter((p) => p.id !== activePost.id)
                  .slice(0, 2)
                  .map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedPostId(p.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group flex items-start gap-4"
                    >
                      <img
                        src={p.coverImage}
                        alt={p.title}
                        className="w-20 h-20 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          {language === 'np' ? p.categoryNp : p.categoryEn}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 mt-0.5">
                          {language === 'np' ? p.title : p.titleEn}
                        </h4>
                        <span className="text-[11px] text-slate-400 mt-1 block">
                          {language === 'np' ? p.readTimeNp : p.readTimeEn}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </article>
        ) : (
          /* BLOG LIST VIEW WITH PAGINATION, VIDEOS & SUBSCRIBE */
          <div className="space-y-12">
            {/* Category Filter Tabs */}
            {activeTab !== 'videos' && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {language === 'np' ? cat.labelNp : cat.labelEn}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Featured Post Card (When on Page 1 & All category) */}
            {activeTab !== 'videos' && selectedCategory === 'all' && currentPage === 1 && !searchQuery && BLOG_POSTS.find((p) => p.featured) && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{language === 'np' ? 'विशेष लेख' : 'Featured Story'}</span>
                </div>

                {(() => {
                  const feat = BLOG_POSTS.find((p) => p.featured)!;
                  return (
                    <div
                      onClick={() => {
                        setSelectedPostId(feat.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer grid grid-cols-1 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-7 h-64 sm:h-80 lg:h-auto relative overflow-hidden">
                        <img
                          src={feat.coverImage}
                          alt={feat.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            <span>{language === 'np' ? feat.categoryNp : feat.categoryEn}</span>
                            <span className="text-slate-300 dark:text-slate-700">•</span>
                            <span className="text-slate-500 dark:text-slate-400">{language === 'np' ? feat.readTimeNp : feat.readTimeEn}</span>
                          </div>

                          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors leading-tight">
                            {language === 'np' ? feat.title : feat.titleEn}
                          </h2>

                          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3">
                            {language === 'np' ? feat.summary : feat.summaryEn}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={feat.author.avatar}
                              alt={feat.author.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-xs font-bold text-slate-900 dark:text-white">{feat.author.name}</p>
                              <p className="text-[11px] text-slate-400">
                                {getLastUpdatedDate(feat)}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                            <span>{language === 'np' ? 'पढ्नुहोस्' : 'Read'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ARTICLES GRID & PAGINATION SECTION */}
            {activeTab !== 'videos' && (
              <div ref={articlesSectionRef} className="space-y-6 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-600" />
                    <span>{language === 'np' ? 'शैक्षिक लेख तथा निर्देशिकाहरू' : 'Educational Articles & Guides'}</span>
                  </h2>

                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {language === 'np'
                      ? `लेख ${(currentPage - 1) * POSTS_PER_PAGE + 1} – ${Math.min(currentPage * POSTS_PER_PAGE, filteredPosts.length)} (जम्मा ${filteredPosts.length} लेखहरू)`
                      : `Articles ${(currentPage - 1) * POSTS_PER_PAGE + 1} – ${Math.min(currentPage * POSTS_PER_PAGE, filteredPosts.length)} of ${filteredPosts.length}`}
                  </span>
                </div>

                {filteredPosts.length === 0 ? (
                  <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
                    <FileText className="w-12 h-12 text-slate-400 mx-auto" />
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                      {language === 'np' ? 'कुनै लेख भेटिएन' : 'No articles found'}
                    </h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      {language === 'np'
                        ? 'तपाईँले खोज्नुभएको विषय वा वर्गमा हाल कुनै सामग्री उपलब्ध छैन। कृपया अन्य शब्दबाट खोज्नुहोस्।'
                        : 'No articles match your current category or search query. Try searching with different terms.'}
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                    >
                      {language === 'np' ? 'सबै लेखहरू हेर्नुहोस्' : 'View All Articles'}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {paginatedPosts.map((post) => {
                        const isBookmarked = bookmarkedIds.includes(post.id);
                        return (
                          <div
                            key={post.id}
                            onClick={() => {
                              setSelectedPostId(post.id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden cursor-pointer"
                          >
                            <div>
                              {/* Image */}
                              <div className="h-52 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                                <img
                                  src={post.coverImage}
                                  alt={post.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                                  <button
                                    onClick={(e) => toggleBookmark(post.id, e)}
                                    title={isBookmarked ? 'हटाउनुहोस्' : 'सुरक्षित राख्नुहोस्'}
                                    className={`p-1.5 rounded-lg backdrop-blur-md transition-colors ${
                                      isBookmarked
                                        ? 'bg-emerald-600 text-white shadow-sm'
                                        : 'bg-black/40 text-white hover:bg-black/60'
                                    }`}
                                  >
                                    <Bookmark className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={(e) => handleCopyLink(post, e)}
                                    title="लिङ्क कपी गर्नुहोस्"
                                    className="p-1.5 rounded-lg bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-colors"
                                  >
                                    {copiedId === post.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                                  </button>
                                </div>
                              </div>

                              {/* Body */}
                              <div className="p-5 space-y-2.5">
                                <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                  <span>{language === 'np' ? post.categoryNp : post.categoryEn}</span>
                                  <span className="text-slate-300 dark:text-slate-700">•</span>
                                  <span className="text-slate-500 dark:text-slate-400">{language === 'np' ? post.readTimeNp : post.readTimeEn}</span>
                                </div>

                                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                                  {language === 'np' ? post.title : post.titleEn}
                                </h3>

                                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                                  {language === 'np' ? post.summary : post.summaryEn}
                                </p>
                              </div>
                            </div>

                            {/* Footer info */}
                            <div className="p-5 pt-0">
                              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                                <div
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onNavigate('author');
                                  }}
                                  className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer group/author"
                                  title={language === 'np' ? 'लेखकको प्रोफाइल हेर्नुहोस्' : 'View author profile'}
                                >
                                  <img
                                    src={post.author.avatar}
                                    alt={post.author.name}
                                    className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700 group-hover/author:ring-emerald-500"
                                  />
                                  <div className="text-left">
                                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover/author:text-emerald-600 transition-colors truncate max-w-[120px] block">
                                      {post.author.name}
                                    </span>
                                    <span className="text-[10px] text-slate-400 block">
                                      {getLastUpdatedDate(post)}
                                    </span>
                                  </div>
                                </div>

                                <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                  <span>{language === 'np' ? 'पढ्नुहोस्' : 'Read'}</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* PAGINATION CONTROLS */}
                    {totalPages > 1 && (
                      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {language === 'np'
                            ? `पृष्ठ ${currentPage} को ${totalPages}`
                            : `Page ${currentPage} of ${totalPages}`}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>{language === 'np' ? 'अघिल्लो' : 'Previous'}</span>
                          </button>

                          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                            <button
                              key={pageNum}
                              onClick={() => handlePageChange(pageNum)}
                              className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                currentPage === pageNum
                                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              {pageNum}
                            </button>
                          ))}

                          <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <span>{language === 'np' ? 'पछिल्लो' : 'Next'}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* CHANNEL VIDEOS SECTION */}
            {(activeTab === 'all' || activeTab === 'videos') && (
              <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-red-600 uppercase tracking-wider flex items-center gap-1.5">
                      <Youtube className="w-4 h-4" />
                      <span>{language === 'np' ? 'SikshakHub आधिकारिक च्यानल' : 'Official Channel Videos'}</span>
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                      {language === 'np' ? 'भिडियो कक्षाहरू तथा प्रयोगात्मक निर्देशिका' : 'Video Masterclasses & Guides'}
                    </h2>
                  </div>

                  <a
                    href="https://www.youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    <Youtube className="w-4 h-4" />
                    <span>{language === 'np' ? 'युट्युब च्यानलमा जानुहोस्' : 'Visit Channel'}</span>
                    <ExternalLink className="w-3 h-3 ml-0.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CHANNEL_VIDEOS.map((video) => (
                    <div
                      key={video.id}
                      onClick={() => setActiveVideo(video)}
                      className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-red-500/50 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        {/* Video Thumbnail with Play Button Overlay */}
                        <div className="h-44 relative overflow-hidden bg-slate-900">
                          <img
                            src={video.thumbnailUrl}
                            alt={video.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <Play className="w-5 h-5 fill-white ml-0.5" />
                            </div>
                          </div>
                          {/* Duration Badge */}
                          <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-mono font-bold">
                            {video.duration}
                          </span>
                        </div>

                        {/* Video Info */}
                        <div className="p-5 space-y-2">
                          <div className="flex items-center gap-2 text-[11px] font-semibold text-red-600">
                            <span>{language === 'np' ? video.categoryNp : video.categoryEn}</span>
                            <span className="text-slate-300 dark:text-slate-700">•</span>
                            <span className="text-slate-500 dark:text-slate-400">{language === 'np' ? video.viewsNp : video.viewsEn}</span>
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                            {language === 'np' ? video.title : video.titleEn}
                          </h3>

                          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                            {language === 'np' ? video.description : video.descriptionEn}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                          <span>{language === 'np' ? video.publishedDateNp : video.publishedDateEn}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-red-600 group-hover:translate-x-1 transition-transform">
                            <span>{language === 'np' ? 'भिडियो हेर्नुहोस्' : 'Watch Video'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EMAIL SUBSCRIPTION LEAD CAPTURE SECTION */}
            <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    <Mail className="w-4 h-4" />
                    <span>{language === 'np' ? 'निःशुल्क शिक्षक सूचना पत्र' : 'Free Educator Newsletter'}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {language === 'np'
                      ? 'नयाँ परिपत्र, कासमू फाराम र TSC परीक्षा अपडेट नछुटाउनुहोस्'
                      : 'Never miss government circulars, KASAMU forms & TSC updates'}
                  </h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {language === 'np'
                      ? 'नेपाल सरकार, शिक्षा तथा मानव स्रोत विकास केन्द्र (CEHRD) र शिक्षक सेवा आयोगका नयाँ सूचनाहरू प्रकाशित हुनासाथ सोझै आफ्नो इमेलमा पाउनुहोस्। कुनै स्प्याम पठाइने छैन।'
                      : 'Get immediate email notifications when new circulars, curricula, and preparation sets are released. Free forever, unsubscribe anytime.'}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-emerald-300/90 pt-1">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{language === 'np' ? '२४,०००+ शिक्षक आबद्ध' : '24,000+ Educators'}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{language === 'np' ? 'हप्ताको १ मुख्य सूचना' : 'Weekly Digest'}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{language === 'np' ? 'कुनै पनि बेला रद्द गर्न मिल्ने' : 'Unsubscribe Anytime'}</span>
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 space-y-4">
                  <form onSubmit={handleSubscribeSubmit} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-1">
                        {language === 'np' ? 'तपाईँको भूमिका छान्नुहोस्' : 'Select your role'}
                      </label>
                      <select
                        value={subscribeRole}
                        onChange={(e) => setSubscribeRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="gov_teacher">{language === 'np' ? 'सरकारी वा सामुदायिक विद्यालय शिक्षक' : 'Government / Community School Teacher'}</option>
                        <option value="tsc_aspirant">{language === 'np' ? 'शिक्षक सेवा आयोग तयारीकर्ता' : 'TSC Exam Candidate'}</option>
                        <option value="private_teacher">{language === 'np' ? 'निजी विद्यालय शिक्षक' : 'Private School Teacher'}</option>
                        <option value="school_admin">{language === 'np' ? 'प्रधानाध्यापक वा विद्यालय प्रशासन' : 'Principal / Administration'}</option>
                        <option value="student">{language === 'np' ? 'विद्यार्थी' : 'Student'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-1">
                        {language === 'np' ? 'तपाईँको इमेल ठेगाना *' : 'Your Email Address *'}
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={subscribeEmail}
                          onChange={(e) => setSubscribeEmail(e.target.value)}
                          placeholder="example@gmail.com"
                          className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-inner"
                        />
                      </div>
                      {subscribeError && (
                        <p className="text-xs text-rose-400 mt-1">{subscribeError}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Bell className="w-4 h-4" />
                      <span>{language === 'np' ? 'निःशुल्क सदस्यता लिनुहोस्' : 'Subscribe for Free Updates'}</span>
                    </button>
                  </form>

                  {subscribeStatus === 'success' && (
                    <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-xs font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {language === 'np'
                          ? 'धन्यवाद! तपाईँको इमेल सफलतापूर्वक दर्ता भएको छ। हामी तपाईँलाई नियमित अपडेट पठाउनेछौँ।'
                          : 'Thank you! You are now subscribed to SikshakHub updates.'}
                      </span>
                    </div>
                  )}

                  {subscribeStatus === 'already' && (
                    <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-200 text-xs font-semibold flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        {language === 'np'
                          ? 'यो इमेल ठेगाना पहिल्यै हाम्रो सूचीमा आबद्ध छ। धन्यवाद!'
                          : 'This email is already subscribed. Thank you!'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* VIDEO EMBED MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl space-y-4">
            {/* Modal Header */}
            <div className="p-4 bg-slate-800 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <Youtube className="w-5 h-5 text-red-500" />
                <h3 className="text-sm sm:text-base font-bold text-white truncate max-w-md sm:max-w-xl">
                  {language === 'np' ? activeVideo.title : activeVideo.titleEn}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Responsive 16:9 Video Container */}
            <div className="relative aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Footer Description */}
            <div className="p-5 space-y-3 bg-slate-900">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="text-emerald-400 font-semibold">
                  {language === 'np' ? activeVideo.categoryNp : activeVideo.categoryEn}
                </span>
                <span>{language === 'np' ? activeVideo.viewsNp : activeVideo.viewsEn} • {language === 'np' ? activeVideo.publishedDateNp : activeVideo.publishedDateEn}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {language === 'np' ? activeVideo.description : activeVideo.descriptionEn}
              </p>
              <div className="pt-2 flex items-center justify-between">
                <a
                  href={activeVideo.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{language === 'np' ? 'YouTube मा खोल्नुहोस्' : 'Open in YouTube'}</span>
                </a>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                >
                  {language === 'np' ? 'बन्द गर्नुहोस्' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
