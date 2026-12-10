import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { HangingLamp } from './components/HangingLamp';
import { LoginCard } from './components/LoginCard';
import { Navbar, type InfoModalTopic } from './components/Navbar';
import { RoomLighting } from './components/RoomLighting';
import {
  LIGHT_THEME_LABELS,
  LIGHT_THEME_ORDER,
  type LampStage,
  type LightTheme,
} from './types/lamp';

const TOPIC_CONTENT: Record<
  Exclude<InfoModalTopic, null>,
  { title: string; summary: string; detail: string }
> = {
  overview: {
    title: 'Oriel Workspace',
    summary: 'Unified access for architectural, design, and engineering teams.',
    detail:
      'Manage projects, review studio deliverables, and collaborate across distributed workspaces from a single authenticated portal.',
  },
  security: {
    title: 'Security & Encryption',
    summary: 'Hardware-backed session protection and zero-trust verification.',
    detail:
      'All sign-in sessions use encrypted TLS transport, strict session isolation, and optional single sign-on via Google Workspace.',
  },
  pricing: {
    title: 'Enterprise Access',
    summary: 'Dedicated environments with custom directory synchronization.',
    detail:
      'Provision teams automatically with SAML 2.0, granular role permissions, and dedicated audit logging across regions.',
  },
  support: {
    title: 'Workspace Support',
    summary: 'Need help signing in or recovering an organizational account?',
    detail:
      'Use the Forgot Password option on the sign-in panel to send a recovery link, or contact your workspace administrator for SSO assistance.',
  },
};

export function App() {
  const [stage, setStage] = useState<LampStage>(0);
  const [lightTheme, setLightTheme] = useState<LightTheme>('cool');
  const [activeTopic, setActiveTopic] = useState<InfoModalTopic>(null);

  const handlePullRope = useCallback(() => {
    if (stage === 0) {
      setStage(1);
    } else if (stage === 1) {
      setLightTheme('cool');
      setStage(2);
    } else {
      // Already illuminating the login page -> cycle light color & UI theme
      setLightTheme((prev) => {
        const currentIndex = LIGHT_THEME_ORDER.indexOf(prev);
        const nextIndex = (currentIndex + 1) % LIGHT_THEME_ORDER.length;
        return LIGHT_THEME_ORDER[nextIndex];
      });
    }
  }, [stage]);

  const handleDimLights = useCallback(() => {
    setActiveTopic(null);
    setStage(0);
    setLightTheme('cool');
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeTopic) {
        setActiveTopic(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTopic]);

  const isRevealed = stage === 2;
  const isDaylight = isRevealed && lightTheme === 'daylight';

  const kickerColor =
    lightTheme === 'amber'
      ? 'text-amber-200/85'
      : lightTheme === 'daylight'
        ? 'text-slate-600'
        : lightTheme === 'emerald'
          ? 'text-emerald-200/85'
          : 'text-sky-200/80';

  return (
    <div
      className={`relative w-full bg-[#050608] transition-colors duration-700 ${
        isDaylight ? 'text-slate-900' : 'text-slate-100'
      } ${isRevealed ? 'min-h-screen overflow-x-hidden' : 'h-screen overflow-hidden'}`}
    >
      {/* Multi-stage room atmospheric lighting */}
      <RoomLighting stage={stage} theme={lightTheme} />

      {/* Screen reader status announcement for lighting & theme transitions */}
      <div className="sr-only" aria-live="polite">
        {stage === 0 && 'Room is dark. Pull the hanging lamp cord to turn on the light.'}
        {stage === 1 &&
          'Warm light is on. Pull the cord once more to illuminate the room and reveal sign in.'}
        {stage === 2 &&
          `Room is illuminated with ${LIGHT_THEME_LABELS[lightTheme]} lighting. Sign in form is available. Pull the cord again to change light color and theme.`}
      </div>

      {/* Top Navigation (only visible in Stage 3) */}
      <Navbar
        visible={isRevealed}
        theme={lightTheme}
        onOpenTopic={(topic) => setActiveTopic(topic)}
        onDimLights={handleDimLights}
      />

      {/* Interactive Hanging Lamp anchored on the left side */}
      <HangingLamp stage={stage} theme={lightTheme} onPull={handlePullRope} />

      {/* Main Content Stage */}
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1380px] flex-col justify-center px-5 sm:px-10 pt-[305px] pb-14 md:py-24">
        <div className="flex w-full flex-col md:flex-row items-center md:items-end justify-between gap-12">
          {/* Illuminated Editorial Copy under the lamp beam (Desktop Stage 3) */}
          <div
            aria-hidden={!isRevealed}
            className={`hidden md:block max-w-sm lg:max-w-md md:ml-[6%] lg:ml-[10%] md:mt-72 lg:mt-64 md:pb-6 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isRevealed
                ? 'opacity-100 translate-y-0 visible delay-300'
                : 'opacity-0 translate-y-5 invisible pointer-events-none'
            }`}
          >
            <p
              className={`text-xs font-medium tracking-wide mb-3 transition-colors duration-700 ${kickerColor}`}
            >
              Studio Portal · {LIGHT_THEME_LABELS[lightTheme]}
            </p>
            <h2
              className={`font-display text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.15] text-balance transition-colors duration-700 ${
                isDaylight ? 'text-slate-900' : 'text-white'
              }`}
            >
              Step out of the dark and into your workspace.
            </h2>
            <p
              className={`mt-4 text-sm lg:text-[15px] leading-relaxed max-w-[38ch] transition-colors duration-700 ${
                isDaylight ? 'text-slate-600' : 'text-slate-300/85'
              }`}
            >
              Sign in to review active briefs, collaborate with your studio team, and manage shared deliverables.
            </p>
          </div>

          <div className="flex w-full md:w-auto items-center justify-center md:justify-end md:mr-[2%] lg:mr-[6%] xl:mr-[9%]">
            <LoginCard visible={isRevealed} theme={lightTheme} />
          </div>
        </div>
      </main>

      {/* Subtle Footer (only visible in Stage 3) */}
      <footer
        aria-hidden={!isRevealed}
        className={`relative z-10 md:fixed md:bottom-0 md:inset-x-0 transition-all duration-700 ease-out ${
          isRevealed
            ? 'opacity-100 visible delay-300'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div
          className={`mx-auto max-w-[1380px] flex flex-col sm:flex-row items-center justify-between gap-2 px-6 sm:px-10 py-4 text-xs transition-colors duration-700 ${
            isDaylight ? 'text-slate-600' : 'text-slate-400/80'
          }`}
        >
          <span className="md:ml-[28%] lg:ml-[26%]">
            © {new Date().getFullYear()} Oriel Studio
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              tabIndex={isRevealed ? 0 : -1}
              onClick={() => setActiveTopic('security')}
              className={`transition-colors cursor-pointer ${
                isDaylight ? 'hover:text-slate-950' : 'hover:text-slate-200'
              }`}
            >
              Privacy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              tabIndex={isRevealed ? 0 : -1}
              onClick={() => setActiveTopic('support')}
              className={`transition-colors cursor-pointer ${
                isDaylight ? 'hover:text-slate-950' : 'hover:text-slate-200'
              }`}
            >
              Help
            </button>
          </div>
        </div>
      </footer>

      {/* Lightweight Info Modal for Navbar & Footer Links */}
      {isRevealed && activeTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl transition-colors ${
              isDaylight
                ? 'bg-white border-slate-200 text-slate-900'
                : 'bg-slate-900/95 border-white/15 text-slate-100'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="topic-modal-title"
                  className={`font-display text-lg font-semibold ${
                    isDaylight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {TOPIC_CONTENT[activeTopic].title}
                </h2>
                <p
                  className={`mt-1 text-sm ${
                    isDaylight ? 'text-slate-600' : 'text-sky-200/90'
                  }`}
                >
                  {TOPIC_CONTENT[activeTopic].summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close dialog"
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 ${
                  isDaylight
                    ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus-visible:ring-slate-900'
                    : 'text-slate-400 hover:text-white hover:bg-white/10 focus-visible:ring-sky-300'
                }`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p
              className={`mt-4 text-sm leading-relaxed ${
                isDaylight ? 'text-slate-700' : 'text-slate-300'
              }`}
            >
              {TOPIC_CONTENT[activeTopic].detail}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isDaylight
                    ? 'bg-slate-900 hover:bg-slate-800 text-white'
                    : 'bg-sky-100 hover:bg-white text-slate-950'
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
