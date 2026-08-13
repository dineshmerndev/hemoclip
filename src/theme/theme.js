export const COLORS = {
  primary: '#1E6091',         // Clinical Healthcare Blue
  primaryDark: '#1A4971',     // Deep Blue accent
  primaryLight: '#E0F2FE',    // Light Sky Blue container fill
  primaryBorder: '#BAE6FD',   // Border blue highlight
  secondary: '#0077B6',       // Vibrant Blue
  accentRed: '#D90429',       // Healthcare Red Accent
  
  background: '#FFFFFF',      // Clean white background
  cardBg: '#F8FAFC',          // Soft card fill
  cardBorder: '#E2E8F0',      // Soft border
  
  textPrimary: '#0F172A',     // Dark slate text (high contrast for rural users)
  textSecondary: '#334155',   // Subtitle text
  textMuted: '#64748B',       // Muted text
  
  // Risk Cards
  riskNormal: '#16A34A',      // Healthy Green
  riskNormalBg: '#F0FDF4',    // Green Card Fill
  riskHigh: '#D90429',        // High Anemia Risk Red
  riskHighBg: '#FEF2F2',      // Red Card Fill
  
  white: '#FFFFFF',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray300: '#CBD5E1',
  shadowColor: '#0F172A',
};

export const FONTS = {
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textSecondary,
    lineHeight: 26,
  },
  body: {
    fontSize: 18,
    color: COLORS.textPrimary,
    lineHeight: 24,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.white,
  },
};
