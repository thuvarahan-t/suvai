import type { TextStyle } from 'react-native';
import { colors, typography } from '../../theme';

export const authSize = {
  touch: 44,
  demoHeight: 40,
  ruleIcon: 14,
  collageHeight: 560,
  photoHeight: 170,
  shortDisplay: 720,
} as const;

export const authTypography = {
  link: { ...typography.callout, fontWeight: '600' },
  formCopy: { ...typography.callout, fontWeight: '400' },
  demo: { fontSize: 14, fontWeight: '600' },
  rule: { ...typography.footnote, fontWeight: '400' },
  brand: { ...typography.body, fontWeight: '700' },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 39,
    letterSpacing: -1.08,
  },
  welcomeDescription: { ...typography.body, lineHeight: 25 },
} as const satisfies Record<string, TextStyle>;

const collageFog = 'rgba(255,255,255,0.92)';

export const collageFade = {
  regular: `linear-gradient(to bottom, ${colors.transparent} 30%, ${collageFog} 58%, ${colors.white} 66%)`,
  short: `linear-gradient(to bottom, ${colors.transparent} 22%, ${collageFog} 43%, ${colors.white} 52%)`,
};
