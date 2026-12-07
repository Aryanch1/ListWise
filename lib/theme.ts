import { useWindowDimensions } from 'react-native';
/**
 * ListWise design tokens.
 * Identity: "aisle lanes" — cool paper ground #F4F6FA, ink navy primary
 * #1B2A4A, vivid tangerine accent #FF7A1A. Display face Manrope (700/800)
 * via @expo-google-fonts/manrope — a NEW family, different from CareBridge
 * (Montserrat, deep plum + peach, hub-grid home, card-stack hero, no tab bar).
 * ListWise instead uses a flat solid-navy bottom tab bar with a tangerine
 * active pill, a typographic data hero (big estimated total), and home as a
 * vertical stack of horizontal aisle lanes. Refresh motif: a shopping
 * basket filling with items.
 */
export const palette = {
  ground: '#F4F6FA', groundDeep: '#E6EBF4',
  navy: '#1B2A4A', navyDeep: '#121E36', navySoft: '#E3E9F5',
  tang: '#FF7A1A', tangDeep: '#E05E00', tangSoft: '#FFE9D6',
  ink: '#1B2A4A', inkSoft: '#44506B', inkLight: '#8A94AC',
  ok: '#1F7A4D', okSoft: '#DFF3E6', warn: '#B45309', warnSoft: '#FDEECB',
  error: '#B42318', errorSoft: '#FDECEA', success: '#1F7A4D', successSoft: '#DFF3E6',
  body: '#44506B', muted: '#C3CBDC', line: 'rgba(27, 42, 74, 0.12)',
  surface: '#FFFFFF', glass: 'rgba(255, 255, 255, 0.72)', glassStrong: 'rgba(255, 255, 255, 0.92)',
  sheet: 'rgba(255, 255, 255, 0.96)', aurora: ['#F4F6FA', '#E6EBF4', '#FFE9D6'] as const,
  plum: '#1B2A4A', plumDeep: '#121E36', plumSoft: '#E3E9F5',
  peach: '#FF7A1A', peachDeep: '#E05E00', peachSoft: '#FFE9D6',
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 24, sheet: 36, pill: 999, input: 22 } as const;
export const font = { display: 'Manrope_700Bold', displayHeavy: 'Manrope_800ExtraBold', bold: 'Manrope_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 36, lineHeight: 42, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 56, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#1B2A4A', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.09, shadowRadius: 24, elevation: 6 },
  glow: { shadowColor: '#FF7A1A', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.32, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#1B2A4A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 20, columns: 2, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 640, pad: 28, columns: 2, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 1024, pad: 32, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1120, pad: 40, columns: 3, twoPane: true, display: type.displayWide };
}
