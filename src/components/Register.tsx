import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Building,
  School,
  BookOpen,
  MapPin,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { User, TeacherCategory } from '../types';
import { Language, TRANSLATIONS } from '../data/translations';
import {
  getReadableAuthError,
  saveUserOnboardingProfile,
  signInWithSocialProvider,
} from '../services/authService';
import { auth } from '../firebase';

interface RegisterProps {
  onRegisterSuccess: (user: User) => void;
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

export const Register: React.FC<RegisterProps> = ({
  onRegisterSuccess,
  onNavigate,
  language,
}) => {
  const t = TRANSLATIONS[language];

  // Stage: 1 = Quick Minimalist Sign Up, 2 = Low friction Onboarding (Role/School/Subject)
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1: Minimum Required Inputs
  const [fullName, setFullName] = useState('');
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'Google' | 'Facebook' | null>(null);
  const [isSavingOnboarding, setIsSavingOnboarding] = useState(false);

  // Intermediate User State
  const [createdUser, setCreatedUser] = useState<User | null>(null);
  const [isFirebaseSocialUser, setIsFirebaseSocialUser] = useState(false);

  // Step 2: Onboarding Fields
  const [category, setCategory] = useState<TeacherCategory>('tsc_aspirant');
  const [institution, setInstitution] = useState('');
  const [district, setDistrict] = useState('Kathmandu');
  const [mainSubject, setMainSubject] = useState('अनिवार्य गणित');

  const nepaliDistricts = [
    'Kathmandu',
    'Lalitpur',
    'Bhaktapur',
    'Kaski (Pokhara)',
    'Chitwan',
    'Morang (Biratnagar)',
    'Rupandehi (Butwal)',
    'Jhapa',
    'Kavrepalanchok',
    'Sunsari (Dharan)',
    'Makwanpur (Hetauda)',
    'Kailali (Dhangadhi)',
    'Banke (Nepalgunj)',
    'Dhanusha (Janakpur)',
    'Surkhet (Birendranagar)',
    'Other / ७७ जिल्ला',
  ];

  const handleQuickRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage(
        language === 'np' ? 'कृपया आफ्नो पूरा नाम प्रविष्ट गर्नुहोस्।' : 'Please enter your full name.'
      );
      return;
    }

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

    if (password.length < 6) {
      setErrorMessage(
        language === 'np'
          ? 'पासवर्ड कम्तीमा ६ अक्षरको हुनुपर्छ।'
          : 'Password must be at least 6 characters.'
      );
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      const isEmail = authMethod === 'email';
      const baseUser: User = {
        id: `usr_${Date.now()}`,
        name: fullName.trim(),
        email: isEmail ? emailInput.trim().toLowerCase() : `${phoneInput.replace(/\D/g, '')}@sikshakhub.com`,
        phone: !isEmail ? phoneInput.trim() : undefined,
        role: 'educator',
        category: 'tsc_aspirant',
        title: 'SikshakHub Educator & Scholar',
        institution: 'सामुदायिक / संस्थागत विद्यालय (Nepal)',
        district: 'Kathmandu',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
        subjects: ['सामान्य परीक्षा (TSC)', 'गणित / विज्ञान'],
        joinedDate: 'असोज २०८१',
        onboardingCompleted: false,
      };

      setCreatedUser(baseUser);
      setStep(2);
    }, 450);
  };

  const handleSocialRegister = async (provider: 'Google' | 'Facebook') => {
    setErrorMessage(null);
    setSocialLoading(provider);
    try {
      const { user, isNewUser } = await signInWithSocialProvider(provider);
      if (!isNewUser && user.onboardingCompleted) {
        onRegisterSuccess(user);
        return;
      }
      setCreatedUser(user);
      setIsFirebaseSocialUser(true);
      setStep(2);
    } catch (error) {
      setErrorMessage(getReadableAuthError(error, language, provider));
    } finally {
      setSocialLoading(null);
    }
  };

  const handleFinishOnboarding = async (skip = false) => {
    if (!createdUser) return;

    let categoryTitle = 'नेपालका शिक्षक';
    if (category === 'gov_teacher') categoryTitle = 'सरकारी/सामुदायिक शिक्षक';
    if (category === 'private_teacher') categoryTitle = 'निजी विद्यालय शिक्षक';
    if (category === 'tsc_aspirant') categoryTitle = 'सेवा आयोग (TSC) परीक्षार्थी';
    if (category === 'student') categoryTitle = 'SEE / +२ विद्यार्थी';

    const resolvedInstitution = skip
      ? 'सामुदायिक / संस्थागत विद्यालय'
      : institution.trim() || 'विद्यालय / कलेज (नेपाल)';
    const resolvedDistrict = skip ? 'Kathmandu' : district;
    const resolvedSubjects = skip ? ['सामान्य परीक्षा'] : [mainSubject];

    const finalUser: User = {
      ...createdUser,
      category,
      title: categoryTitle,
      institution: resolvedInstitution,
      district: resolvedDistrict,
      subjects: resolvedSubjects,
      onboardingCompleted: true,
    };

    if (isFirebaseSocialUser && auth.currentUser?.uid === createdUser.id) {
      setIsSavingOnboarding(true);
      setErrorMessage(null);
      try {
        await saveUserOnboardingProfile(createdUser.id, {
          category,
          title: categoryTitle,
          institution: resolvedInstitution,
          district: resolvedDistrict,
          subjects: resolvedSubjects,
        });
      } catch (error) {
        console.error('Failed to save onboarding profile:', error);
        setErrorMessage(
          language === 'np'
            ? 'प्रोफाइल सुरक्षित गर्न सकिएन। कृपया पुनः प्रयास गर्नुहोस्।'
            : 'Could not save your profile details. Please try again.'
        );
        setIsSavingOnboarding(false);
        return;
      }
      setIsSavingOnboarding(false);
    }

    onRegisterSuccess(finalUser);
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-md w-full space-y-5">
        {/* Back link */}
        <div>
          <button
            id="register-back-to-home-btn"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {language === 'np' ? 'गृहपृष्ठमा फर्कनुहोस्' : 'Back to homepage'}
            </span>
          </button>
        </div>

        {/* STEP 1: QUICK MINIMALIST SIGN UP (SaaS Layout) */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200/80 p-7 sm:p-9 animate-in fade-in">
            {/* Header */}
            <div className="text-center space-y-1.5 mb-6">
              <div className="inline-flex w-11 h-11 rounded-xl bg-emerald-600 text-white items-center justify-center shadow-md shadow-emerald-600/20 mb-1">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {t.auth.regTitle}
              </h2>
              <p className="text-xs text-slate-500">
                {t.auth.regSub}
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* FORM: Full Name, Email / Phone, Password, and Create Account Button FIRST */}
            <form onSubmit={handleQuickRegisterSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="reg-fullname"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  {t.auth.fullName} *
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={language === 'np' ? 'रामप्रसाद शर्मा' : 'Ram Sharma'}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                  />
                </div>
              </div>

              {/* Email vs Mobile Switcher */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {authMethod === 'email'
                      ? (language === 'np' ? 'इमेल ठेगाना *' : 'Email Address *')
                      : (language === 'np' ? 'मोबाइल नम्बर *' : 'Mobile Number *')}
                  </label>

                  {/* Segmented Switch */}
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

                {/* Email Input */}
                {authMethod === 'email' && (
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="sikshakhub@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                    />
                  </div>
                )}

                {/* Mobile Phone Input with +977 Badge */}
                {authMethod === 'phone' && (
                  <div className="relative flex rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
                    <div className="flex items-center gap-1.5 px-3 bg-slate-100/90 border-r border-slate-200 text-xs font-bold text-slate-700 select-none shrink-0">
                      <span>🇳🇵</span>
                      <span>+977</span>
                    </div>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-transparent focus:outline-hidden"
                    />
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  {t.auth.password} *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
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
                <p className="text-[11px] text-slate-400 mt-1">
                  {language === 'np' ? 'कम्तीमा ६ वटा अक्षर वा अंक' : 'Minimum 6 characters or digits'}
                </p>
              </div>

              {/* PRIMARY ACTION BUTTON: Create Account & Continue */}
              <div className="pt-2">
                <button
                  id="reg-submit-step1-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 transition-all disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>
                        {language === 'np' ? 'खाता तयार हुँदैछ...' : 'Creating account...'}
                      </span>
                    </span>
                  ) : (
                    <>
                      <span>{language === 'np' ? 'खाता खोल्नुहोस् र अगाडि बढ्नुहोस्' : 'Create Account & Continue'}</span>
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
                {language === 'np' ? 'वा अरु माध्यमबाट' : 'OR REGISTER WITH'}
              </span>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            {/* SECONDARY SOCIAL REGISTRATION BUTTONS: Placed BELOW the primary button */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                id="register-google-btn"
                type="button"
                disabled={isSubmitting || socialLoading !== null}
                onClick={() => handleSocialRegister('Google')}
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
                id="register-facebook-btn"
                type="button"
                disabled={isSubmitting || socialLoading !== null}
                onClick={() => handleSocialRegister('Facebook')}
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

            {/* Switch to login */}
            <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-600">
              <span>{t.auth.haveAccount} </span>
              <button
                id="reg-to-login-btn"
                type="button"
                onClick={() => onNavigate('login')}
                className="font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                {t.auth.signInHere}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: ONBOARDING PHASE (POST-SIGNUP / SETUP ROLE & SCHOOL) */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-200/80 p-7 sm:p-9 animate-in fade-in zoom-in-95">
            <div className="text-center space-y-1.5 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>{language === 'np' ? 'स्वागत छ (Welcome)!' : 'Welcome!'}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {language === 'np' ? 'तपाईंको भूमिका छनोट गर्नुहोस्' : 'Select Your Education Role'}
              </h2>
              <p className="text-xs text-slate-500">
                {language === 'np'
                  ? 'नेपालको शिक्षा प्रणालीमा तपाईंको संलग्नता अनुसार सामग्री मिलाउन मद्दत गर्नुहोस्।'
                  : 'Help us tailor relevant CDC lesson plans and TSC materials for you.'}
              </p>
            </div>

            {/* Role Cards Grid */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {language === 'np' ? '१. मुख्य भूमिका (Role)' : '1. Primary Role in Nepal'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    {
                      id: 'tsc_aspirant',
                      label: language === 'np' ? 'शिक्षक सेवा आयोग (TSC)' : 'TSC Aspirant',
                      sub: language === 'np' ? 'लाईसेन्स वा खुला परीक्षा तयारी' : 'Teaching License & Exams',
                      icon: GraduationCap,
                    },
                    {
                      id: 'gov_teacher',
                      label: language === 'np' ? 'सरकारी शिक्षक' : 'Govt School Teacher',
                      sub: language === 'np' ? 'सामुदायिक विद्यालय (CDC Plan)' : 'Community School / CDC',
                      icon: School,
                    },
                    {
                      id: 'private_teacher',
                      label: language === 'np' ? 'निजी विद्यालय शिक्षक' : 'Private School Educator',
                      sub: language === 'np' ? 'संस्थागत विद्यालय तथा कलेज' : 'Institutional Academies',
                      icon: Building,
                    },
                    {
                      id: 'student',
                      label: language === 'np' ? 'विद्यार्थी (SEE / +2)' : 'Student (SEE / Grade 11-12)',
                      sub: language === 'np' ? 'नमुना प्रश्न तथा अनलाइन कक्षा' : 'Model Papers & Tests',
                      icon: BookOpen,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = category === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setCategory(item.id as TeacherCategory)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50/70 shadow-2xs ring-1 ring-emerald-500'
                            : 'border-slate-200 hover:border-slate-300 bg-slate-50/40'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`p-2 rounded-lg ${
                              isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{item.label}</p>
                            <p className="text-[11px] text-slate-500">{item.sub}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Institution / School name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {language === 'np'
                    ? '२. विद्यालय, कलेज वा संस्था (ऐच्छिक)'
                    : '2. School, College or Academy (Optional)'}
                </label>
                <div className="relative">
                  <School className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder={
                      language === 'np'
                        ? 'उदा. श्री ज्ञानोदय माध्यमिक विद्यालय'
                        : 'e.g., Gyanodaya Secondary School'
                    }
                    className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* District & Subject Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* District */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {language === 'np' ? 'जिल्ला (District)' : 'District'}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500"
                    >
                      {nepaliDistricts.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Main Subject */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {language === 'np' ? 'मुख्य विषय (Subject)' : 'Main Subject'}
                  </label>
                  <select
                    value={mainSubject}
                    onChange={(e) => setMainSubject(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-500"
                  >
                    <option value="अनिवार्य गणित">अनिवार्य गणित (Maths)</option>
                    <option value="विज्ञान तथा प्रविधि">विज्ञान (Science & Tech)</option>
                    <option value="अंग्रेजी">अंग्रेजी (English)</option>
                    <option value="नेपाली">नेपाली (Nepali)</option>
                    <option value="सामाजिक अध्ययन">सामाजिक अध्ययन (Social)</option>
                    <option value="सामान्य परीक्षा (TSC)">सामान्य परीक्षा (TSC Pedagogy)</option>
                  </select>
                </div>
              </div>

              {/* Error Message on Step 2 */}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="pt-3 space-y-2">
                <button
                  id="reg-finish-onboarding-btn"
                  type="button"
                  disabled={isSavingOnboarding}
                  onClick={() => handleFinishOnboarding(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 transition-all disabled:opacity-70 cursor-pointer"
                >
                  <span>
                    {isSavingOnboarding
                      ? (language === 'np' ? 'सुरक्षित हुँदैछ...' : 'Saving...')
                      : (language === 'np' ? 'प्रोफाइल तयार गरी ड्यासबोर्ड जानुहोस्' : 'Save & Launch Dashboard')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="reg-skip-onboarding-btn"
                  type="button"
                  disabled={isSavingOnboarding}
                  onClick={() => handleFinishOnboarding(true)}
                  className="w-full text-center py-2 text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {language === 'np' ? 'पछि भर्नेछु (अहिलेलाई छोड्नुहोस्)' : 'Skip for now, take me to dashboard'}
                </button>
              </div>
            </div>
          </div>
        )}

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
    </div>
  );
};
