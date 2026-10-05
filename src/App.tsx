import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Dashboard } from './components/Dashboard';
import { PublicToolsPage } from './components/pages/PublicToolsPage';
import { PublicResourcesPage } from './components/pages/PublicResourcesPage';
import { ContactUsPage } from './components/pages/ContactUsPage';
import { AboutUsPage } from './components/pages/AboutUsPage';
import { BlogPage } from './components/pages/BlogPage';
import { DisclaimerPage } from './components/pages/DisclaimerPage';
import { PrivacyPolicyPage } from './components/pages/PrivacyPolicyPage';
import { User, WebsiteView } from './types';
import { DEMO_EDUCATOR } from './data/mockData';
import { Language } from './data/translations';

export default function App() {
  // Helper to extract view from pathname or hash
  const getViewFromUrl = (): WebsiteView => {
    if (typeof window === 'undefined') return 'home';
    const path = window.location.pathname.replace(/\/$/, '');
    const cleanPath = path.startsWith('/en') ? path.replace(/^\/en/, '') : path;
    const pathSegment = cleanPath.replace(/^\//, '');

    const validViews: WebsiteView[] = ['home', 'tools', 'resources', 'about', 'blog', 'contact', 'disclaimer', 'privacy-policy', 'login', 'register', 'dashboard'];
    
    if (validViews.includes(pathSegment as WebsiteView)) {
      return pathSegment as WebsiteView;
    }

    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('blog')) return 'blog';
    if (hash.startsWith('resources')) return 'resources';
    if (hash.startsWith('tools') || hash.startsWith('free-tools') || hash.includes('nepal-government-teacher-license-eligibility-checker')) return 'tools';
    if (hash === 'privacy') return 'privacy-policy';
    if (validViews.includes(hash as WebsiteView)) {
      return hash as WebsiteView;
    }

    return 'home';
  };

  const [currentView, setCurrentView] = useState<WebsiteView>(getViewFromUrl);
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

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('sikshakhub_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('sikshakhub_lang', lang);
      const prefix = lang === 'en' ? '/en' : '';
      const pagePath = currentView === 'home' ? '' : `/${currentView}`;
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
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep state synchronized with URL hash if provided
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(getViewFromUrl());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: WebsiteView) => {
    if (view === 'dashboard' && !currentUser) {
      setCurrentUser(DEMO_EDUCATOR);
      localStorage.setItem('sikshakhub_user', JSON.stringify(DEMO_EDUCATOR));
    }
    setCurrentView(view);
    const prefix = language === 'en' ? '/en' : '';
    const pagePath = view === 'home' ? '' : `/${view}`;
    const targetPath = (prefix + pagePath) || '/';
    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      window.location.hash = view;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('sikshakhub_user', JSON.stringify(user));
    setCurrentView('dashboard');
    window.location.hash = 'dashboard';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('sikshakhub_user', JSON.stringify(user));
    setCurrentView('dashboard');
    window.location.hash = 'dashboard';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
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
