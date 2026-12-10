export type LampStage = 0 | 1 | 2;

export type AuthView = 'signin' | 'signup' | 'forgot';

export type LightTheme = 'cool' | 'amber' | 'daylight' | 'emerald';

export const LIGHT_THEME_ORDER: LightTheme[] = [
  'cool',
  'amber',
  'daylight',
  'emerald',
];

export const LIGHT_THEME_LABELS: Record<LightTheme, string> = {
  cool: 'Cool Arctic',
  amber: 'Warm Amber',
  daylight: 'Studio Daylight',
  emerald: 'Botanical Emerald',
};
