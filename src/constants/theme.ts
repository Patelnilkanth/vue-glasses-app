export const theme = {
  colors: {
    // Backgrounds
    background: '#090A0F',
    backgroundSecondary: '#12141C',
    surface: 'rgba(26, 29, 41, 0.75)',
    surfaceBorder: 'rgba(255, 255, 255, 0.08)',
    surfaceHighlight: 'rgba(255, 255, 255, 0.04)',
    
    // Brand & Accents
    primary: '#4E75FF',
    primaryLight: '#7B9BFF',
    primaryGlow: 'rgba(78, 117, 255, 0.25)',
    accentCyan: '#00D2FF',
    accentGreen: '#10B981',
    accentYellow: '#F59E0B',
    accentRed: '#EF4444',
    accentPurple: '#A855F7',
    
    // Text colors
    textPrimary: '#FFFFFF',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    textMuted: '#475569',
    
    // Status
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    connected: '#10B981',
    disconnected: '#64748B',
    
    // Card gradients
    cardGradStart: '#181C2A',
    cardGradEnd: '#0F121C',
  },
  typography: {
    fontSystem: 'System',
    display: {
      fontSize: 32,
      fontWeight: '700' as const,
      letterSpacing: -0.8,
    },
    title1: {
      fontSize: 24,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    title2: {
      fontSize: 19,
      fontWeight: '600' as const,
      letterSpacing: -0.3,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    caption: {
      fontSize: 13,
      fontWeight: '500' as const,
      letterSpacing: 0.1,
    },
    subtext: {
      fontSize: 11,
      fontWeight: '600' as const,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
  },
  radius: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 22,
    xl: 30,
    full: 9999,
  },
  spring: {
    // Emil Kowalski & Apple fluid motion configs
    settle: { damping: 20, stiffness: 180 },
    bouncy: { damping: 14, stiffness: 150 },
    snappy: { damping: 24, stiffness: 260 },
  },
};
