/**
 * Mirrors CSS tokens in app/globals.css for Three.js, Canvas2D, and SVG
 * APIs that cannot consume Tailwind class names.
 * Keep in sync with :root in globals.css.
 */
export const THEME = {
  bg: "#FAF7F2",
  bgAlt: "#F3EDE4",
  surface: "#FFFFFF",
  text: "#1F1B16",
  textMuted: "#4A433B",
  accent: "#B4452F",
  accentHover: "#973823",
  accent2: "#1F6F6B",
  highlight: "#D9A441",
  orbBlush: "#F9D5D3",
  orbPeach: "#FBE3C8",
  orbMint: "#D7EBDD",
  orbLavender: "#E4DDF5",
} as const;

export type ThemeColorKey = keyof typeof THEME;
