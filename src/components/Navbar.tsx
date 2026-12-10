import React from 'react';
import type { LightTheme } from '../types/lamp';

export type InfoModalTopic = 'overview' | 'security' | 'pricing' | 'support' | null;

interface NavbarProps {
  visible: boolean;
  theme: LightTheme;
  onOpenTopic: (topic: Exclude<InfoModalTopic, null>) => void;
  onDimLights: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  visible,
  theme,
  onOpenTopic,
  onDimLights,
}) => {
  const isDaylight = theme === 'daylight';

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-20 transition-all duration-700 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 visible delay-200'
          : 'opacity-0 -translate-y-3 invisible pointer-events-none'
      }`}
    >
      <div className="mx-auto max-w-[1380px] flex items-center justify-between gap-8 px-6 sm:px-10 py-5">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          tabIndex={visible ? 0 : -1}
          onClick={(e) => {
            e.preventDefault();
            onOpenTopic('overview');
          }}
          className={`font-display text-lg font-semibold tracking-tight transition-colors whitespace-nowrap shrink-0 ml-auto md:ml-[28%] lg:ml-[26%] ${
            isDaylight
              ? 'text-slate-900 hover:text-slate-600'
              : 'text-slate-100 hover:text-white'
          }`}
        >
          Oriel
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-7 text-sm font-medium transition-colors ${
            isDaylight ? 'text-slate-600' : 'text-slate-300/85'
          }`}
        >
          {(['overview', 'security', 'pricing', 'support'] as const).map((topic) => {
            const label =
              topic === 'overview'
                ? 'Platform'
                : topic === 'security'
                  ? 'Security'
                  : topic === 'pricing'
                    ? 'Enterprise'
                    : 'Support';
            return (
              <button
                key={topic}
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => onOpenTopic(topic)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 rounded-sm ${
                  isDaylight
                    ? 'hover:text-slate-950 focus-visible:ring-slate-900'
                    : 'hover:text-white focus-visible:ring-sky-300'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={onDimLights}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 ${
              isDaylight
                ? 'text-slate-900 bg-slate-900/8 hover:bg-slate-900/14 border border-slate-900/15 focus-visible:ring-slate-900'
                : 'text-slate-100 bg-white/10 hover:bg-white/16 border border-white/15 focus-visible:ring-sky-300'
            }`}
          >
            Turn Off Light
          </button>
        </div>
      </div>
    </header>
  );
};
