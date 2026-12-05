/**
 * Single-source-of-truth Obsidian Platinum token references.
 * All concrete color values live at :root in src/index.css so the entire
 * theme can be changed from one place.
 */
export const THEME_VARS = {
  bg: 'var(--bg)',
  card: 'var(--card)',
  card2: 'var(--card2)',
  ink: 'var(--ink)',
  inkDark: 'var(--ink-dark)',
  inkEm: 'var(--ink-em)',
  mute: 'var(--mute)',
  plat: 'var(--plat)',
  plat2: 'var(--plat2)',
  em: 'var(--em)',
  em2: 'var(--em2)',
  line: 'var(--line)',
  glass: 'var(--glass)',
  grad: 'var(--grad)',
  hot: 'var(--hot)',
  shadow: 'var(--shadow)',
  photoPlaceholder: 'var(--photo-placeholder)',
} as const;

/** Reads a computed CSS custom property from :root for <canvas> rendering. */
export function readCssToken(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}
