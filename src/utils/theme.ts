// src/utils/theme.ts

export const Colors = {
  // Primary Palette
  primary: '#1A6BFF',        // Deep Intelligent Blue
  primaryLight: '#4D8EFF',
  primaryDark: '#0A47C7',

  // Accent
  green: '#22C97A',          // Vibrant Growth Green
  greenLight: '#4DDEA0',
  greenDark: '#15915A',

  orange: '#FF7C2A',         // Warm Orange Accent
  orangeLight: '#FFB067',
  orangeDark: '#CC5500',

  // Backgrounds
  bgDark: '#0A0E1A',
  bgCard: '#111827',
  bgCardLight: '#1C2333',
  bgSurface: '#162032',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AABF',
  textMuted: '#5A6580',

  // UI States
  success: '#22C97A',
  warning: '#FFB800',
  error: '#FF4D6A',
  info: '#1A6BFF',

  // Glassmorphism
  glass: 'rgba(255,255,255,0.07)',
  glassBorder: 'rgba(255,255,255,0.12)',

  // Gradients (used as arrays for LinearGradient)
  gradientPrimary: ['#1A6BFF', '#0A47C7'],
  gradientGreen: ['#22C97A', '#15915A'],
  gradientOrange: ['#FF7C2A', '#CC5500'],
  gradientDark: ['#0A0E1A', '#111827'],
  gradientCard: ['#1C2333', '#111827'],
  gradientHero: ['#0D1F3C', '#0A0E1A'],
};

export const Typography = {
  // Font families (loaded via expo-google-fonts)
  fontDisplay: 'Poppins_700Bold',
  fontBold: 'Poppins_600SemiBold',
  fontMedium: 'Poppins_500Medium',
  fontRegular: 'Poppins_400Regular',
  fontBody: 'Nunito_400Regular',
  fontBodyBold: 'Nunito_700Bold',

  // Sizes
  size3XL: 36,
  size2XL: 28,
  sizeXL: 24,
  sizeLG: 20,
  sizeMD: 17,
  sizeBase: 15,
  sizeSM: 13,
  sizeXS: 11,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  lg: {
    shadowColor: '#1A6BFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  glow: {
    shadowColor: '#1A6BFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
  },
  glowGreen: {
    shadowColor: '#22C97A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  glowOrange: {
    shadowColor: '#FF7C2A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
};
