import React, { useState } from 'react';
import { ArrowLeft, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import type { AuthView, LightTheme } from '../types/lamp';

interface LoginCardProps {
  visible: boolean;
  theme: LightTheme;
}

const CARD_THEME: Record<
  LightTheme,
  {
    surface: string;
    topEdge: string;
    logoBox: string;
    brandText: string;
    heading: string;
    subtitle: string;
    label: string;
    input: string;
    eyeButton: string;
    link: string;
    checkboxChecked: string;
    checkboxUnchecked: string;
    checkboxText: string;
    primaryBtn: string;
    dividerLine: string;
    dividerText: string;
    googleBtn: string;
    footerText: string;
    successBadge: string;
    successHighlight: string;
    secondaryBtn: string;
    resetBanner: string;
    errorBanner: string;
  }
> = {
  cool: {
    surface:
      'bg-slate-900/60 border-sky-100/15 shadow-[0_24px_70px_rgba(2,6,23,0.72),inset_0_1px_0_rgba(248,250,252,0.12)]',
    topEdge: 'via-sky-200/45',
    logoBox: 'bg-sky-100/10 border-sky-200/20 text-sky-100',
    brandText: 'text-white',
    heading: 'text-white',
    subtitle: 'text-slate-300/85',
    label: 'text-slate-200',
    input:
      'bg-slate-950/55 border-slate-700/70 text-white placeholder:text-slate-500 focus:border-sky-300/70 focus:ring-sky-300/25',
    eyeButton: 'text-slate-400 hover:text-slate-100 focus-visible:ring-sky-300',
    link: 'text-sky-300 hover:text-sky-200 focus-visible:ring-sky-300',
    checkboxChecked: 'bg-sky-400 border-sky-300 text-slate-950',
    checkboxUnchecked: 'bg-slate-950/60 border-slate-600 group-hover:border-slate-400',
    checkboxText: 'text-slate-300 group-hover:text-white',
    primaryBtn:
      'bg-sky-100 hover:bg-white text-slate-950 shadow-[0_8px_24px_rgba(186,230,253,0.2)] focus-visible:ring-sky-300 focus-visible:ring-offset-slate-900',
    dividerLine: 'border-slate-700/60',
    dividerText: 'text-slate-400',
    googleBtn:
      'bg-white/5 hover:bg-white/10 border-slate-600/60 text-slate-100 focus-visible:ring-sky-300',
    footerText: 'text-slate-400',
    successBadge: 'bg-sky-400/15 border-sky-300/30 text-sky-200',
    successHighlight: 'text-sky-200',
    secondaryBtn:
      'bg-white/10 hover:bg-white/16 border-sky-100/15 text-white focus-visible:ring-sky-300',
    resetBanner: 'bg-sky-400/12 border-sky-300/25 text-sky-100',
    errorBanner: 'bg-rose-500/12 border-rose-400/25 text-rose-200',
  },
  amber: {
    surface:
      'bg-stone-950/65 border-amber-200/20 shadow-[0_24px_70px_rgba(12,6,2,0.75),inset_0_1px_0_rgba(254,243,199,0.14)]',
    topEdge: 'via-amber-200/50',
    logoBox: 'bg-amber-200/12 border-amber-200/25 text-amber-100',
    brandText: 'text-amber-50',
    heading: 'text-amber-50',
    subtitle: 'text-stone-300/85',
    label: 'text-stone-200',
    input:
      'bg-stone-950/60 border-stone-700/75 text-amber-50 placeholder:text-stone-500 focus:border-amber-300/70 focus:ring-amber-300/25',
    eyeButton: 'text-stone-400 hover:text-amber-100 focus-visible:ring-amber-300',
    link: 'text-amber-300 hover:text-amber-200 focus-visible:ring-amber-300',
    checkboxChecked: 'bg-amber-400 border-amber-300 text-stone-950',
    checkboxUnchecked: 'bg-stone-950/60 border-stone-600 group-hover:border-stone-400',
    checkboxText: 'text-stone-300 group-hover:text-amber-50',
    primaryBtn:
      'bg-amber-200 hover:bg-amber-100 text-stone-950 shadow-[0_8px_24px_rgba(251,191,36,0.2)] focus-visible:ring-amber-300 focus-visible:ring-offset-stone-950',
    dividerLine: 'border-stone-700/65',
    dividerText: 'text-stone-400',
    googleBtn:
      'bg-white/5 hover:bg-white/10 border-stone-600/65 text-stone-100 focus-visible:ring-amber-300',
    footerText: 'text-stone-400',
    successBadge: 'bg-amber-400/15 border-amber-300/30 text-amber-200',
    successHighlight: 'text-amber-200',
    secondaryBtn:
      'bg-white/10 hover:bg-white/16 border-amber-200/20 text-amber-50 focus-visible:ring-amber-300',
    resetBanner: 'bg-amber-400/12 border-amber-300/25 text-amber-100',
    errorBanner: 'bg-rose-500/12 border-rose-400/25 text-rose-200',
  },
  daylight: {
    surface:
      'bg-white/78 border-slate-900/10 shadow-[0_24px_70px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]',
    topEdge: 'via-white/95',
    logoBox: 'bg-slate-900/6 border-slate-900/12 text-slate-900',
    brandText: 'text-slate-900',
    heading: 'text-slate-900',
    subtitle: 'text-slate-600',
    label: 'text-slate-700',
    input:
      'bg-white/90 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:ring-slate-900/15',
    eyeButton: 'text-slate-500 hover:text-slate-900 focus-visible:ring-slate-900',
    link: 'text-slate-900 underline decoration-slate-400/60 underline-offset-2 hover:decoration-slate-900 focus-visible:ring-slate-900',
    checkboxChecked: 'bg-slate-900 border-slate-900 text-white',
    checkboxUnchecked: 'bg-white border-slate-300 group-hover:border-slate-500',
    checkboxText: 'text-slate-700 group-hover:text-slate-950',
    primaryBtn:
      'bg-slate-900 hover:bg-slate-800 text-white shadow-[0_10px_24px_rgba(15,23,42,0.18)] focus-visible:ring-slate-900 focus-visible:ring-offset-white',
    dividerLine: 'border-slate-200',
    dividerText: 'text-slate-500',
    googleBtn:
      'bg-white hover:bg-slate-50 border-slate-300 text-slate-800 focus-visible:ring-slate-900',
    footerText: 'text-slate-600',
    successBadge: 'bg-slate-900/8 border-slate-900/15 text-slate-900',
    successHighlight: 'text-slate-950',
    secondaryBtn:
      'bg-slate-900/8 hover:bg-slate-900/14 border-slate-900/15 text-slate-900 focus-visible:ring-slate-900',
    resetBanner: 'bg-slate-900/6 border-slate-900/15 text-slate-800',
    errorBanner: 'bg-rose-50 border-rose-200 text-rose-800',
  },
  emerald: {
    surface:
      'bg-emerald-950/60 border-emerald-200/16 shadow-[0_24px_70px_rgba(2,14,10,0.75),inset_0_1px_0_rgba(209,250,229,0.12)]',
    topEdge: 'via-emerald-200/45',
    logoBox: 'bg-emerald-200/10 border-emerald-200/20 text-emerald-100',
    brandText: 'text-emerald-50',
    heading: 'text-white',
    subtitle: 'text-emerald-100/75',
    label: 'text-emerald-50/90',
    input:
      'bg-emerald-950/60 border-emerald-800/75 text-white placeholder:text-emerald-400/45 focus:border-emerald-300/70 focus:ring-emerald-300/25',
    eyeButton: 'text-emerald-300/70 hover:text-white focus-visible:ring-emerald-300',
    link: 'text-emerald-300 hover:text-emerald-200 focus-visible:ring-emerald-300',
    checkboxChecked: 'bg-emerald-400 border-emerald-300 text-emerald-950',
    checkboxUnchecked: 'bg-emerald-950/60 border-emerald-700 group-hover:border-emerald-500',
    checkboxText: 'text-emerald-100/85 group-hover:text-white',
    primaryBtn:
      'bg-emerald-200 hover:bg-emerald-100 text-emerald-950 shadow-[0_8px_24px_rgba(52,211,153,0.2)] focus-visible:ring-emerald-300 focus-visible:ring-offset-emerald-950',
    dividerLine: 'border-emerald-800/70',
    dividerText: 'text-emerald-200/65',
    googleBtn:
      'bg-white/5 hover:bg-white/10 border-emerald-700/60 text-emerald-50 focus-visible:ring-emerald-300',
    footerText: 'text-emerald-200/70',
    successBadge: 'bg-emerald-400/15 border-emerald-300/30 text-emerald-200',
    successHighlight: 'text-emerald-200',
    secondaryBtn:
      'bg-white/10 hover:bg-white/16 border-emerald-200/20 text-white focus-visible:ring-emerald-300',
    resetBanner: 'bg-emerald-400/12 border-emerald-300/25 text-emerald-100',
    errorBanner: 'bg-rose-500/12 border-rose-400/25 text-rose-200',
  },
};

export const LoginCard: React.FC<LoginCardProps> = ({ visible, theme }) => {
  const [view, setView] = useState<AuthView>('signin');
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [resetSentEmail, setResetSentEmail] = useState<string | null>(null);

  const t = CARD_THEME[theme];

  const resetFormErrors = () => {
    setErrorMessage(null);
    setResetSentEmail(null);
  };

  const switchView = (nextView: AuthView) => {
    resetFormErrors();
    setView(nextView);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!visible) return;
    resetFormErrors();

    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier) {
      setErrorMessage(
        view === 'forgot'
          ? 'Please enter the email address associated with your account.'
          : 'Please enter your email or username.'
      );
      return;
    }

    if (view === 'signup' && !fullName.trim()) {
      setErrorMessage('Please enter your full name to create an account.');
      return;
    }

    if (view !== 'forgot' && password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      if (view === 'forgot') {
        setResetSentEmail(trimmedIdentifier);
      } else {
        const displayName =
          view === 'signup' && fullName.trim()
            ? fullName.trim()
            : trimmedIdentifier;
        setSignedInUser(displayName);
      }
    }, 650);
  };

  const handleGoogleAuth = () => {
    if (!visible || isSubmitting) return;
    resetFormErrors();
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSignedInUser('Google Workspace Account');
    }, 550);
  };

  const handleSignOut = () => {
    setSignedInUser(null);
    setPassword('');
    setView('signin');
  };

  return (
    <section
      aria-hidden={!visible}
      aria-label="Account authentication"
      className={`w-full max-w-[432px] transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? 'opacity-100 translate-y-0 scale-100 blur-0 visible delay-200'
          : 'opacity-0 translate-y-6 scale-[0.97] blur-sm invisible pointer-events-none'
      }`}
    >
      <div
        className={`relative rounded-2xl backdrop-blur-xl border p-7 sm:p-9 transition-all duration-700 ${t.surface}`}
      >
        {/* Subtle top light edge reflection */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent to-transparent transition-colors duration-700 ${t.topEdge}`}
        />

        {/* Brand Mark & Application Name */}
        <div className="flex items-center gap-3 mb-7">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-700 ${t.logoBox}`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="M12 3v3M6.5 11.5h11L15.8 7H8.2L6.5 11.5Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M9.5 11.5a2.5 2.5 0 0 0 5 0" strokeLinecap="round" />
              <path
                d="M7.5 16.5c1.3 1.4 2.9 2 4.5 2s3.2-.6 4.5-2"
                strokeLinecap="round"
                strokeOpacity="0.6"
              />
            </svg>
          </div>
          <span
            className={`font-display text-lg font-semibold tracking-tight transition-colors duration-700 ${t.brandText}`}
          >
            Oriel
          </span>
        </div>

        {/* Authenticated State */}
        {signedInUser ? (
          <div className="space-y-6 py-2">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-700 ${t.successBadge}`}
            >
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h1
                className={`font-display text-2xl font-semibold tracking-tight text-balance transition-colors duration-700 ${t.heading}`}
              >
                You are signed in
              </h1>
              <p className={`text-sm leading-relaxed transition-colors duration-700 ${t.subtitle}`}>
                Signed in as{' '}
                <span className={`font-medium ${t.successHighlight}`}>
                  {signedInUser}
                </span>
                . Your workspace session is active.
              </p>
            </div>
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={handleSignOut}
              className={`w-full py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 ${t.secondaryBtn}`}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            {/* Heading & Subtitle */}
            <div className="mb-6">
              {view === 'forgot' && (
                <button
                  type="button"
                  tabIndex={visible ? 0 : -1}
                  onClick={() => switchView('signin')}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium mb-4 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 rounded ${t.subtitle}`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Sign In
                </button>
              )}
              <h1
                className={`font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-balance transition-colors duration-700 ${t.heading}`}
              >
                {view === 'signin'
                  ? 'Welcome Back'
                  : view === 'signup'
                    ? 'Create Account'
                    : 'Reset Password'}
              </h1>
              <p
                className={`mt-1.5 text-sm leading-relaxed transition-colors duration-700 ${t.subtitle}`}
              >
                {view === 'signin'
                  ? 'Enter your credentials to access your studio workspace.'
                  : view === 'signup'
                    ? 'Set up your Oriel account to get started.'
                    : 'Enter your email and we will send a recovery link.'}
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className={`mb-5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${t.errorBanner}`}
              >
                {errorMessage}
              </div>
            )}

            {resetSentEmail && (
              <div
                role="status"
                className={`mb-5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${t.resetBanner}`}
              >
                If an account exists for <span className="font-medium">{resetSentEmail}</span>, a reset link is on its way.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {view === 'signup' && (
                <div>
                  <label
                    htmlFor="full-name"
                    className={`block text-xs font-medium mb-1.5 transition-colors duration-700 ${t.label}`}
                  >
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    autoComplete="name"
                    disabled={!visible}
                    tabIndex={visible ? 0 : -1}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mercer"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-300 focus:outline-none focus:ring-2 ${t.input}`}
                  />
                </div>
              )}

              {/* Email / Username */}
              <div>
                <label
                  htmlFor="login-identifier"
                  className={`block text-xs font-medium mb-1.5 transition-colors duration-700 ${t.label}`}
                >
                  {view === 'forgot' ? 'Email Address' : 'Email or Username'}
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  disabled={!visible}
                  tabIndex={visible ? 0 : -1}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="name@company.com"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-300 focus:outline-none focus:ring-2 ${t.input}`}
                />
              </div>

              {/* Password with Show/Hide Toggle */}
              {view !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className={`block text-xs font-medium transition-colors duration-700 ${t.label}`}
                    >
                      Password
                    </label>
                    {view === 'signin' && (
                      <button
                        type="button"
                        disabled={!visible}
                        tabIndex={visible ? 0 : -1}
                        onClick={() => switchView('forgot')}
                        className={`text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 rounded ${t.link}`}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={view === 'signup' ? 'new-password' : 'current-password'}
                      disabled={!visible}
                      tabIndex={visible ? 0 : -1}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className={`w-full rounded-xl border pl-3.5 pr-11 py-2.5 text-sm transition-colors duration-300 focus:outline-none focus:ring-2 ${t.input}`}
                    />
                    <button
                      type="button"
                      disabled={!visible}
                      tabIndex={visible ? 0 : -1}
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className={`absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 ${t.eyeButton}`}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Remember Me Checkbox */}
              {view === 'signin' && (
                <div className="flex items-center pt-0.5">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none group">
                    <input
                      type="checkbox"
                      disabled={!visible}
                      tabIndex={visible ? 0 : -1}
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                        rememberMe ? t.checkboxChecked : t.checkboxUnchecked
                      }`}
                    >
                      {rememberMe && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span className={`text-xs sm:text-sm transition-colors ${t.checkboxText}`}>
                      Remember me
                    </span>
                  </label>
                </div>
              )}

              {/* Primary Submit Button */}
              <button
                type="submit"
                disabled={!visible || isSubmitting}
                tabIndex={visible ? 0 : -1}
                className={`w-full mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl active:scale-[0.99] font-semibold text-sm transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${t.primaryBtn}`}
              >
                {isSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                )}
                <span>
                  {view === 'signin'
                    ? 'Sign In'
                    : view === 'signup'
                      ? 'Create Account'
                      : 'Send Reset Link'}
                </span>
              </button>
            </form>

            {view !== 'forgot' && (
              <>
                {/* Divider */}
                <div className="relative my-6 flex items-center">
                  <div className={`flex-grow border-t transition-colors duration-700 ${t.dividerLine}`} />
                  <span className={`mx-3 text-xs transition-colors duration-700 ${t.dividerText}`}>
                    or
                  </span>
                  <div className={`flex-grow border-t transition-colors duration-700 ${t.dividerLine}`} />
                </div>

                {/* Google Sign-In Button */}
                <button
                  type="button"
                  disabled={!visible || isSubmitting}
                  tabIndex={visible ? 0 : -1}
                  onClick={handleGoogleAuth}
                  className={`w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors duration-300 cursor-pointer disabled:opacity-60 focus:outline-none focus-visible:ring-2 ${t.googleBtn}`}
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                    />
                    <path
                      fill="#34A853"
                      d="M3.5 7.4l3.2 2.3C7.6 7.8 9.6 6.4 12 6.4c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.3 14.6 2.4 12 2.4 8.3 2.4 5.1 4.5 3.5 7.4z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M12 21.6c2.6 0 4.8-.9 6.4-2.3l-3-2.5c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1l-3.2 2.5c1.6 3.2 4.9 5.4 8.8 5.4z"
                    />
                    <path
                      fill="#4285F4"
                      d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.1 2.5-2.1 3.2l3 2.5c1.8-1.6 2.8-4.1 2.8-8z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </>
            )}

            {/* Sign-up / Sign-in Footer Toggle */}
            <p
              className={`mt-6 text-center text-xs sm:text-sm transition-colors duration-700 ${t.footerText}`}
            >
              {view === 'signin' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    disabled={!visible}
                    tabIndex={visible ? 0 : -1}
                    onClick={() => switchView('signup')}
                    className={`font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 rounded ${t.link}`}
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    disabled={!visible}
                    tabIndex={visible ? 0 : -1}
                    onClick={() => switchView('signin')}
                    className={`font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 rounded ${t.link}`}
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </section>
  );
};
