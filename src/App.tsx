import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Dashboard, DashboardTab } from './components/Dashboard';
import { PublicToolsPage } from './components/pages/PublicToolsPage';
import { PublicResourcesPage } from './components/pages/PublicResourcesPage';
import { ContactUsPage } from './components/pages/ContactUsPage';
import { AboutUsPage } from './components/pages/AboutUsPage';
import { BlogPage } from './components/pages/BlogPage';
import { DisclaimerPage } from './components/pages/DisclaimerPage';
import { PrivacyPolicyPage } from './components/pages/PrivacyPolicyPage';
import { TermsAndConditionsPage } from './components/pages/TermsAndConditionsPage';
import { TscOmrSheetPage } from './components/pages/TscOmrSheetPage';
import { TscAnnualCalendarPage } from './components/pages/TscAnnualCalendarPage';
import { AuthorPage } from './components/pages/AuthorPage';
import { SalaryInNepalHubPage } from './components/pages/SalaryInNepalHubPage';
import { TeacherTransferPortalPage } from './components/pages/TeacherTransferPortalPage';
import { User, WebsiteView } from './types';
import { DEMO_EDUCATOR } from './data/mockData';
import { Language } from './data/translations';
import { BLOG_POSTS } from './data/blogData';
import { useFirebaseAuth } from './context/AuthContext';
import { fetchUserProfile, signOutFirebase } from './services/authService';

export default function App() {
  const VIEW_TO_PATH: Record<WebsiteView, string> = {
    home: '',
    tools: 'free-tools/',
    resources: 'resources',
    'salary-in-nepal': 'salary-in-nepal',
    'teacher-transfer': 'teacher-transfer/',
    about: 'about-us',
    blog: 'blog',
    author: 'author/sarswati/',
    contact: 'contact',
    disclaimer: 'disclaimer',
    'privacy-policy': 'privacy-policy',
    terms: 'terms-and-conditions/',
    'tsc-omr-sheet': 'tsc-omr-sheet/',
    'tsc-annual-calendar': 'teacher-service-commision-annual-calendar/',
    login: 'login',
    register: 'register',
    dashboard: 'dashboard',
  };

  // Helper to extract view from pathname or hash
  const getViewFromUrl = (): WebsiteView => {
    if (typeof window === 'undefined') return 'home';
    const path = window.location.pathname;
    const cleanPath = path.startsWith('/en') ? path.replace(/^\/en/, '') : path;
    const pathSegment = cleanPath.replace(/^\//, '').replace(/\/$/, '');

    // Check if path is salary hub or spoke or dynamic civil service position route
    if (
      pathSegment === 'salary-in-nepal' ||
      pathSegment.startsWith('salary-in-nepal/') ||
      cleanPath.startsWith('/salary-in-nepal') ||
      pathSegment === 'nijamati-salary-in-nepal' ||
      pathSegment.includes('nijamati-salary') ||
      pathSegment.includes('civil-service-salary') ||
      pathSegment.startsWith('civil-services') ||
      pathSegment.startsWith('civil-service') ||
      cleanPath.startsWith('/civil-services') ||
      cleanPath.startsWith('/civil-service') ||
      pathSegment === 'nepal-army' ||
      pathSegment.startsWith('nepal-army') ||
      pathSegment.startsWith('army') ||
      cleanPath.startsWith('/nepal-army') ||
      cleanPath.startsWith('/army') ||
      pathSegment === 'nepal-police' ||
      pathSegment.startsWith('nepal-police') ||
      pathSegment.startsWith('police') ||
      cleanPath.startsWith('/nepal-police') ||
      cleanPath.startsWith('/police') ||
      pathSegment === 'nepal-teacher' ||
      pathSegment.startsWith('nepal-teacher') ||
      pathSegment === 'teacher' ||
      pathSegment.startsWith('teacher/') ||
      cleanPath.startsWith('/nepal-teacher') ||
      cleanPath.startsWith('/teacher') ||
      pathSegment === 'nepal-health' ||
      pathSegment.startsWith('nepal-health') ||
      pathSegment === 'health' ||
      pathSegment.startsWith('health/') ||
      cleanPath.startsWith('/nepal-health') ||
      cleanPath.startsWith('/health') ||
      pathSegment === 'nepal-judiciary' ||
      pathSegment.startsWith('nepal-judiciary') ||
      pathSegment === 'judiciary' ||
      pathSegment.startsWith('judiciary/') ||
      cleanPath.startsWith('/nepal-judiciary') ||
      cleanPath.startsWith('/judiciary')
    ) return 'salary-in-nepal';

    // Check if path is Teacher Transfer Portal or future subroutes (/teacher-transfer/* or /mutual-transfer/*)
    if (
      pathSegment === 'teacher-transfer' ||
      pathSegment.startsWith('teacher-transfer/') ||
      cleanPath.startsWith('/teacher-transfer') ||
      pathSegment === 'mutual-transfer' ||
      pathSegment.startsWith('mutual-transfer/') ||
      cleanPath.startsWith('/mutual-transfer')
    ) return 'teacher-transfer';

    // Check if path is author page
    if (pathSegment === 'author' || pathSegment.startsWith('author') || cleanPath.startsWith('/author/')) return 'author';

    // Check if path matches any published blog article slug directly
    if (BLOG_POSTS.some((p) => p.slug === pathSegment || p.id === pathSegment)) return 'blog';
    if (cleanPath.startsWith('/blog/') || cleanPath === '/blog') return 'blog';

    if (pathSegment === 'about-us' || pathSegment === 'about') return 'about';
    if (
      pathSegment === 'teacher-salary-in-nepal' ||
      pathSegment === 'teacher-salary-calculator' ||
      pathSegment.includes('teacher-salary')
    ) return 'tools';
    if (
      pathSegment === 'age-calculator-nepal' ||
      pathSegment === 'nepali-age-calculator' ||
      pathSegment.includes('age-calculator')
    ) return 'tools';
    if (
      pathSegment === 'edcu-77-district-directory' ||
      pathSegment === 'edcu-directory' ||
      pathSegment.includes('edcu')
    ) return 'tools';
    if (pathSegment.startsWith('free-tools') || pathSegment.startsWith('tools')) return 'tools';
    if (pathSegment.startsWith('resources')) return 'resources';
    if (pathSegment === 'blog') return 'blog';
    if (pathSegment === 'contact') return 'contact';
    if (pathSegment === 'disclaimer') return 'disclaimer';
    if (pathSegment === 'privacy-policy' || pathSegment === 'privacy') return 'privacy-policy';
    if (pathSegment === 'terms-and-conditions' || pathSegment === 'terms') return 'terms';
    if (pathSegment === 'tsc-omr-sheet' || pathSegment === 'omr-sheet' || pathSegment === 'omr') return 'tsc-omr-sheet';
    if (
      pathSegment === 'teacher-service-commision-annual-calendar' ||
      pathSegment === 'teacher-service-commission-annual-calendar' ||
      pathSegment === 'tsc-calendar' ||
      pathSegment === 'annual-calendar'
    ) return 'tsc-annual-calendar';
    if (pathSegment === 'login') return 'login';
    if (pathSegment === 'register') return 'register';
    if (pathSegment === 'dashboard') return 'dashboard';

    const hash = window.location.hash.replace('#', '');
    if (hash === 'salary-in-nepal' || hash.startsWith('salary-in-nepal')) return 'salary-in-nepal';
    if (
      hash === 'teacher-transfer' ||
      hash.startsWith('teacher-transfer') ||
      hash === 'mutual-transfer' ||
      hash.startsWith('mutual-transfer')
    ) return 'teacher-transfer';
    if (hash === 'author' || hash.startsWith('author')) return 'author';
    if (BLOG_POSTS.some((p) => p.slug === hash || p.id === hash)) return 'blog';
    if (hash === 'about-us' || hash === 'about') return 'about';
    if (hash.startsWith('free-tools') || hash.startsWith('tools') || hash.includes('nepal-government-teacher-license-eligibility-checker') || hash.includes('age-calculator') || hash.includes('edcu')) return 'tools';
    if (hash.startsWith('resources')) return 'resources';
    if (hash.startsWith('blog')) return 'blog';
    if (hash === 'contact') return 'contact';
    if (hash === 'disclaimer') return 'disclaimer';
    if (hash === 'privacy-policy' || hash === 'privacy') return 'privacy-policy';
    if (hash === 'terms-and-conditions' || hash === 'terms') return 'terms';
    if (hash === 'tsc-omr-sheet' || hash === 'omr-sheet' || hash === 'omr') return 'tsc-omr-sheet';
    if (
      hash === 'teacher-service-commision-annual-calendar' ||
      hash === 'teacher-service-commission-annual-calendar' ||
      hash === 'tsc-calendar' ||
      hash === 'annual-calendar'
    ) return 'tsc-annual-calendar';

    return 'home';
  };

  // Helper to extract specific blog post slug from URL
  const getInitialBlogSlug = (): string | null => {
    if (typeof window === 'undefined') return null;
    const path = window.location.pathname;
    const cleanPath = path.startsWith('/en') ? path.replace(/^\/en/, '') : path;
    const pathSegment = cleanPath.replace(/^\//, '').replace(/\/$/, '');
    const matched = BLOG_POSTS.find((p) => p.slug === pathSegment || p.id === pathSegment);
    if (matched) return matched.slug;
    if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace(/^\/blog\//, '').replace(/\/$/, '');
      if (slug) return slug;
    }
    const hash = window.location.hash.replace('#', '');
    if (hash.includes('post=')) {
      const parts = hash.split('post=');
      if (parts[1]) return decodeURIComponent(parts[1].split('&')[0]);
    }
    const params = new URLSearchParams(window.location.search);
    const postParam = params.get('post') || params.get('slug');
    if (postParam) return postParam;
    return null;
  };

  const [currentView, setCurrentView] = useState<WebsiteView>(getViewFromUrl);
  const [initialDashboardTab, setInitialDashboardTab] = useState<DashboardTab>(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('mutual-transfer')) {
      return 'mutual-transfer';
    }
    return 'overview';
  });
  const [initialBlogSlug, setInitialBlogSlug] = useState<string | null>(getInitialBlogSlug);
  const [language, setLanguage] = useState<Language>(() => {
    try {
      if (typeof window !== 'undefined') {
        const path = window.location.pathname;
        if (path.startsWith('/en') || path === '/en') {
          return 'en';
        }
      }
      const saved = localStorage.getItem('sikshakhub_lang');
      return (saved === 'en' || saved === 'np') ? saved : 'np';
    } catch {
      return 'np';
    }
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('sikshakhub_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('sikshakhub_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('sikshakhub_theme', 'light');
      }
    } catch {
      // ignore
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const { firebaseUser, authReady } = useFirebaseAuth();
  const [pendingDashboardTab, setPendingDashboardTab] = useState<DashboardTab | null>(null);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('sikshakhub_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Restore real Firebase user profile on page reload when auth session persists
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    if (currentUser && currentUser.id === firebaseUser.uid) return;

    let cancelled = false;
    fetchUserProfile(firebaseUser.uid)
      .then((profile) => {
        if (cancelled || !profile) return;
        setCurrentUser(profile);
        try {
          localStorage.setItem('sikshakhub_user', JSON.stringify(profile));
        } catch {
          // ignore
        }
      })
      .catch((err) => {
        console.error('Failed to restore Firebase profile:', err);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, firebaseUser, currentUser]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('sikshakhub_lang', lang);
      const prefix = lang === 'en' ? '/en' : '';
      const slug = VIEW_TO_PATH[currentView] || '';
      const pagePath = slug ? `/${slug}` : '';
      const targetPath = (prefix + pagePath) || '/';
      window.history.pushState({}, '', targetPath);
    } catch {
      // ignore
    }
  };

  // Sync URL path and state on mount / popstate
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/en') || path === '/en') {
        setLanguage('en');
      } else {
        setLanguage('np');
      }
      setCurrentView(getViewFromUrl());
      setInitialBlogSlug(getInitialBlogSlug());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep state synchronized with URL hash if provided
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(getViewFromUrl());
      setInitialBlogSlug(getInitialBlogSlug());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: WebsiteView) => {
    if (view === 'dashboard') {
      setInitialDashboardTab('overview');
      if (!currentUser) {
        setCurrentUser(DEMO_EDUCATOR);
        localStorage.setItem('sikshakhub_user', JSON.stringify(DEMO_EDUCATOR));
      }
    }
    setCurrentView(view);
    const prefix = language === 'en' ? '/en' : '';
    const slug = VIEW_TO_PATH[view] || '';
    const pagePath = slug ? `/${slug}` : '';
    const targetPath = (prefix + pagePath) || '/';
    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      window.history.replaceState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMutualTransferPortal = () => {
    if (!currentUser) {
      setPendingDashboardTab('mutual-transfer');
      setCurrentView('login');
      try {
        window.history.pushState({}, '', '/login');
      } catch {
        window.history.replaceState({}, '', '/login');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setInitialDashboardTab('mutual-transfer');
    setCurrentView('dashboard');
    try {
      window.history.pushState({}, '', '/dashboard#mutual-transfer');
    } catch {
      window.history.replaceState({}, '', '/dashboard#mutual-transfer');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateAfterAuth = (user: User) => {
    const targetTab = pendingDashboardTab || 'overview';
    setPendingDashboardTab(null);
    setInitialDashboardTab(targetTab);
    setCurrentUser(user);
    try {
      localStorage.setItem('sikshakhub_user', JSON.stringify(user));
    } catch {
      // ignore
    }
    setCurrentView('dashboard');
    try {
      window.history.pushState({}, '', targetTab === 'mutual-transfer' ? '/dashboard#mutual-transfer' : '/dashboard');
    } catch {
      window.location.hash = targetTab === 'mutual-transfer' ? 'mutual-transfer' : 'dashboard';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (user: User) => {
    navigateAfterAuth(user);
  };

  const handleRegisterSuccess = (user: User) => {
    navigateAfterAuth(user);
  };

  const handleLogout = () => {
    if (firebaseUser) {
      void signOutFirebase().catch((err) => {
        console.error('Firebase signOut error:', err);
      });
    }
    setPendingDashboardTab(null);
    setCurrentUser(null);
    localStorage.removeItem('sikshakhub_user');
    setCurrentView('home');
    window.location.hash = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickDemoLogin = () => {
    handleLoginSuccess(DEMO_EDUCATOR);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-150 ${currentView === 'dashboard' ? 'h-screen overflow-hidden' : ''}`}>
      {/* If we are on the dashboard view, render the dashboard */}
      {currentView === 'dashboard' && currentUser ? (
        <Dashboard
          currentUser={currentUser}
          onLogout={handleLogout}
          onNavigateHome={() => handleNavigate('home')}
          onNavigateTransferPortal={() => handleNavigate('teacher-transfer')}
          onNavigateLogin={() => {
            setPendingDashboardTab('mutual-transfer');
            handleNavigate('login');
          }}
          initialTab={initialDashboardTab}
          language={language}
          setLanguage={handleLanguageChange}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
      ) : (
        <>
          <Navbar
            currentView={currentView}
            setCurrentView={handleNavigate}
            currentUser={currentUser}
            onLogout={handleLogout}
            language={language}
            setLanguage={handleLanguageChange}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />

          <div className="flex-1">
            {currentView === 'home' && (
              <Home
                onNavigate={handleNavigate}
                currentUser={currentUser}
                onQuickDemoLogin={handleQuickDemoLogin}
                language={language}
              />
            )}

            {currentView === 'tools' && (
              <PublicToolsPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'resources' && (
              <PublicResourcesPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'salary-in-nepal' && (
              <SalaryInNepalHubPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'teacher-transfer' && (
              <TeacherTransferPortalPage
                language={language}
                onNavigate={handleNavigate}
                onOpenMutualTransferPortal={handleOpenMutualTransferPortal}
              />
            )}

            {currentView === 'contact' && (
              <ContactUsPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'about' && (
              <AboutUsPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'blog' && (
              <BlogPage
                language={language}
                onNavigate={handleNavigate}
                initialPostId={initialBlogSlug}
              />
            )}

            {currentView === 'author' && (
              <AuthorPage
                language={language}
                onNavigate={handleNavigate}
                onSelectPost={(slug) => {
                  setInitialBlogSlug(slug);
                  handleNavigate('blog');
                  window.location.hash = `blog?post=${slug}`;
                }}
              />
            )}

            {currentView === 'disclaimer' && (
              <DisclaimerPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'privacy-policy' && (
              <PrivacyPolicyPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'terms' && (
              <TermsAndConditionsPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'tsc-omr-sheet' && (
              <TscOmrSheetPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'tsc-annual-calendar' && (
              <TscAnnualCalendarPage
                language={language}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'login' && (
              <Login
                onLoginSuccess={handleLoginSuccess}
                onNavigate={handleNavigate}
                language={language}
              />
            )}

            {currentView === 'register' && (
              <Register
                onRegisterSuccess={handleRegisterSuccess}
                onNavigate={handleNavigate}
                language={language}
              />
            )}
          </div>

          <Footer onNavigate={handleNavigate} language={language} />
        </>
      )}
    </div>
  );
}
