import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  ShieldCheck,
  Phone,
  Sparkles,
} from 'lucide-react';
import { User } from '../types';
import { DEMO_EDUCATOR } from '../data/mockData';
import { Language, TRANSLATIONS } from '../data/translations';
import {
  getReadableAuthError,
  signInWithSocialProvider,
} from '../services/authService';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  onNavigate: (view: 'home' | 'login' | 'register' | 'dashboard') => void;
  language: Language;
}

const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 shrink-0 fill-[#1877F2]" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export const Login: React.FC<LoginProps> = ({
  onLoginSuccess,
  onNavigate,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'Google' | 'Facebook' | null>(null);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const identifier = authMethod === 'email' ? emailInput.trim() : phoneInput.trim();

    if (!identifier) {
      setErrorMessage(
        authMethod === 'email'
          ? (language === 'np' ? 'कृपया आफ्नो इमेल ठेगाना प्रविष्ट गर्नुहोस्।' : 'Please enter your email address.')
          : (language === 'np' ? 'कृपया आफ्नो मोबाइल नम्बर प्रविष्ट गर्नुहोस्।' : 'Please enter your mobile number.')
      );
      return;
    }

    if (authMethod === 'phone' && identifier.replace(/\D/g, '').length < 9) {
      setErrorMessage(
        language === 'np'
          ? 'कृपया मान्य १० अंकको नेपाली मोबाइल नम्बर राख्नुहोस्।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    if (!password) {
      setErrorMessage(
        language === 'np' ? 'कृपया पासवर्ड प्रविष्ट गर्नुहोस्।' : 'Please enter your password.'
      );
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      const cleaned = identifier.toLowerCase().trim();
      if (
        cleaned.includes('sikshak') ||
        cleaned.includes('sharma') ||
        cleaned === DEMO_EDUCATOR.email ||
        cleaned === DEMO_EDUCATOR.phone
      ) {
        onLoginSuccess(DEMO_EDUCATOR);
      } else {
        const isEmail = authMethod === 'email' || identifier.includes('@');
        const customUser: User = {
          id: `usr_${Date.now()}`,
          name: isEmail
            ? identifier.split('@')[0].replace('.', ' ').replace(/\b\w/g, (c) => c.toUpperCase())
            : 'शिक्षक (Sikshak Educator)',
          email: isEmail ? identifier : `${identifier.replace(/\D/g, '')}@sikshakhub.com`,
          phone: !isEmail ? identifier : undefined,
          role: 'educator',
          category: 'gov_teacher',
          title: 'नेपालका शिक्षक तथा सहजकर्ता',
          institution: 'सामुदायिक / संस्थागत विद्यालय (Nepal)',
          district: 'Kathmandu',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
          subjects: ['अनिवार्य गणित', 'विज्ञान'],
          joinedDate: 'असोज २०८१',
          onboardingCompleted: true,
        };
        onLoginSuccess(customUser);
      }
    }, 450);
  };

  const handleQuickDemoLogin = () => {
    setEmailInput('sikshakhub@gmail.com');
    setPassword('123456');
    setAuthMethod('email');
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(DEMO_EDUCATOR);
    }, 250);
  };

  const handleSocialLogin = async (provider: 'Google' | 'Facebook') => {
    setErrorMessage(null);
    setSocialLoading(provider);
    try {
      const { user } = await signInWithSocialProvider(provider);
      onLoginSuccess(user);
    } catch (error) {
      setErrorMessage(getReadableAuthError(error, language, provider));
    } finally {
      setSocialLoading(null);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-md w-full space-y-5">
        {/* Back to home link */}
        <div>
          <button
            id="login-back-to-home-btn"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {language === 'np' ? 'गृहपृष्ठमा फर्कनुहोस्' : 'Back to homepage'}
            </span>
          </button>
        </div>

        {/* Card Box - Clean SaaS Layout */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200/80 p-7 sm:p-9">
          {/* Header */}
          <div className="text-center space-y-1.5 mb-5">
            <div className="inline-flex w-11 h-11 rounded-xl bg-emerald-600 text-white items-center justify-center shadow-md shadow-emerald-600/20 mb-1">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {t.auth.loginTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.auth.loginSub}
            </p>
          </div>

          {/* Quick Demo Test Account Helper */}
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50/90 border border-emerald-200/90 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-bold text-emerald-950">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'np' ? 'परीक्षण खाता (Test Credentials)' : 'Test / Demo Account'}</span>
              </div>
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="px-2.5 py-1 text-[11px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-2xs transition-colors shrink-0 whitespace-nowrap"
              >
                {language === 'np' ? '⚡ १-क्लिक डेमो लगइन' : '⚡ 1-Click Demo Login'}
              </button>
            </div>
            <div className="mt-2 text-[11px] text-slate-600 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span><strong className="text-slate-800">{language === 'np' ? 'इमेल:' : 'Email:'}</strong> sikshakhub@gmail.com</span>
              <span><strong className="text-slate-800">{language === 'np' ? 'मोबाइल:' : 'Mobile:'}</strong> 9851024820</span>
              <span><strong className="text-slate-800">{language === 'np' ? 'पासवर्ड:' : 'Password:'}</strong> 123456</span>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* PRIMARY LOGIN FORM: Email / Phone + Password + Submit Button FIRST */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* SaaS Method Selector: Email vs Mobile Phone */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {authMethod === 'email'
                    ? (language === 'np' ? 'इमेल ठेगाना' : 'Email Address')
                    : (language === 'np' ? 'मोबाइल नम्बर' : 'Mobile Number')}
                </label>

                {/* Sleek Segmented Switch */}
                <div className="flex rounded-lg bg-slate-100 p-0.5 border border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMethod('email');
                      setErrorMessage(null);
                    }}
                    className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md transition-all ${
                      authMethod === 'email'
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {language === 'np' ? 'इमेल' : 'Email'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMethod('phone');
                      setErrorMessage(null);
                    }}
                    className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md transition-all ${
                      authMethod === 'phone'
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {language === 'np' ? 'मोबाइल' : 'Mobile'}
                  </button>
                </div>
              </div>

              {/* Email Input Field */}
              {authMethod === 'email' && (
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email-input"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="sikshakhub@gmail.com"
                    autoComplete="email"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                  />
                </div>
              )}

              {/* Mobile Phone Input Field with Nepal +977 Prefix */}
              {authMethod === 'phone' && (
                <div className="relative flex rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
                  <div className="flex items-center gap-1.5 px-3 bg-slate-100/90 border-r border-slate-200 text-xs font-bold text-slate-700 select-none shrink-0">
                    <span>🇳🇵</span>
                    <span>+977</span>
                  </div>
                  <input
                    id="login-phone-input"
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="98XXXXXXXX"
                    autoComplete="tel"
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent focus:outline-hidden"
                  />
                </div>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  {t.auth.password}
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
                >
                  {language === 'np' ? 'पासवर्ड बिर्सनुभयो?' : 'Forgot password?'}
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 absolute right-2.5 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                />
                <span className="text-xs text-slate-600 font-medium">{t.auth.rememberMe}</span>
              </label>
            </div>

            {/* Primary Submit Button */}
            <div className="pt-1.5">
              <button
                id="login-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 transition-all disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span>{language === 'np' ? 'प्रमाणीकरण हुँदैछ...' : 'Authenticating...'}</span>
                  </span>
                ) : (
                  <>
                    <span>{t.auth.loginBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* SaaS Divider: Guaranteed single line with flex-1 and whitespace-nowrap */}
          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-slate-200 flex-1"></div>
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap select-none shrink-0">
              {language === 'np' ? 'वा अरु माध्यमबाट' : 'OR CONTINUE WITH'}
            </span>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>

          {/* Secondary Social Buttons: Placed BELOW the Primary Action Button */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              id="login-google-btn"
              type="button"
              disabled={isSubmitting || socialLoading !== null}
              onClick={() => handleSocialLogin('Google')}
              className="flex items-center justify-center gap-2 px-3 py-2.5 border border-slate-200 hover:border-slate-300 rounded-xl bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors shadow-2xs disabled:opacity-60 cursor-pointer"
            >
              {socialLoading === 'Google' ? (
                <span className="w-4 h-4 border-2 border-slate-300 border-t-emerald-600 rounded-full animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              <span>Google</span>
            </button>

            <button
              id="login-facebook-btn"
              type="button"
              disabled={isSubmitting || socialLoading !== null}
              onClick={() => handleSocialLogin('Facebook')}
              className="flex items-center justify-center gap-2 px-3 py-2.5 border border-slate-200 hover:border-slate-300 rounded-xl bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors shadow-2xs disabled:opacity-60 cursor-pointer"
            >
              {socialLoading === 'Facebook' ? (
                <span className="w-4 h-4 border-2 border-slate-300 border-t-[#1877F2] rounded-full animate-spin" />
              ) : (
                <FacebookIcon />
              )}
              <span>Facebook</span>
            </button>
          </div>

          {/* Footer Register Link */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-600">
            <span>{t.auth.noAccount} </span>
            <button
              id="login-to-register-link"
              type="button"
              onClick={() => onNavigate('register')}
              className="font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              {t.auth.registerNow}
            </button>
          </div>
        </div>

        {/* Security badge */}
        <div className="text-center flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>
            {language === 'np'
              ? 'सुरक्षित २FA र SSL ईन्क्रिप्शन सहितको शैक्षिक प्लेटफर्म'
              : 'Enterprise SSL encryption & secure authentication'}
          </span>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              {language === 'np' ? 'पासवर्ड रिसेट गर्नुहोस्' : 'Reset your password'}
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              {language === 'np'
                ? 'तपाईंको दर्ता गरिएको इमेल वा मोबाइल नम्बरमा ६ अंकको OTP कोड पठाइनेछ।'
                : 'Enter your registered email or mobile to receive a 6-digit verification OTP code.'}
            </p>

            {forgotSubmitted ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 space-y-2 mb-4">
                <p className="font-bold">
                  {language === 'np' ? 'OTP कोड पठाइयो!' : 'OTP Sent successfully!'}
                </p>
                <p className="text-[11px] text-emerald-700">
                  {language === 'np'
                    ? 'कृपया आफ्नो इनबक्स वा एसएमएस जाँच गर्नुहोस्।'
                    : 'Please check your email inbox or mobile SMS.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3 mb-4">
                <input
                  type="text"
                  placeholder={language === 'np' ? 'इमेल वा मोबाइल नम्बर' : 'Email or mobile number'}
                  defaultValue={authMethod === 'email' ? emailInput : phoneInput}
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setForgotSubmitted(true)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors"
                >
                  {language === 'np' ? 'OTP कोड पठाउनुहोस्' : 'Send OTP Code'}
                </button>
              </div>
            )}

            <div className="text-right">
              <button
                type="button"
                onClick={() => {
                  setForgotModalOpen(false);
                  setForgotSubmitted(false);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                {language === 'np' ? 'बन्द गर्नुहोस्' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
