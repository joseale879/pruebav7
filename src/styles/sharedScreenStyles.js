import { Platform } from 'react-native';

export const screenColors = {
  background: '#f7faf4',
  surface: '#ffffff',
  surfaceSoft: '#f3f8ed',
  border: '#d9e4cf',
  borderSoft: '#e5e7eb',
  title: '#111827',
  body: '#4b5563',
  muted: '#6b7280',
  primary: '#7cb342',
  primaryDark: '#5f8f2f',
  primaryText: '#ffffff',
  overlay: 'rgba(17, 24, 39, 0.58)',
  overlaySoft: 'rgba(17, 24, 39, 0.45)',
};

export const sharedCardShadow = Platform.select({
  ios: {
    shadowColor: '#111827',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
  },
  android: {
    elevation: 2,
  },
  web: {
    boxShadow: '0 12px 30px rgba(17, 24, 39, 0.08)',
  },
});

export const sharedScreenStyles = {
  container: {
    flex: 1,
    backgroundColor: screenColors.background,
  },
  bannerCard: {
    backgroundColor: screenColors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: screenColors.border,
    padding: 18,
    ...sharedCardShadow,
  },
  bannerEyebrow: {
    color: screenColors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  bannerTitle: {
    color: screenColors.title,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  bannerSubtitle: {
    color: screenColors.body,
    fontSize: 15,
    lineHeight: 22,
  },
  bannerStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  bannerStat: {
    width: '31%',
    backgroundColor: screenColors.surfaceSoft,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: screenColors.border,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  bannerStatValue: {
    color: screenColors.title,
    fontSize: 18,
    fontWeight: '800',
  },
  bannerStatLabel: {
    color: screenColors.body,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
  },
  tag: {
    backgroundColor: screenColors.surfaceSoft,
    borderWidth: 1,
    borderColor: screenColors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    color: screenColors.title,
    fontSize: 12,
    fontWeight: '700',
  },
  helperBlock: {
    marginTop: 16,
    backgroundColor: screenColors.surfaceSoft,
    borderWidth: 1,
    borderColor: screenColors.border,
    borderRadius: 18,
    padding: 14,
  },
  helperTitle: {
    color: screenColors.title,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  helperItem: {
    color: screenColors.body,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 4,
  },
  card: {
    backgroundColor: screenColors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: screenColors.border,
    ...sharedCardShadow,
  },
  kicker: {
    color: '#7cb342',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    color: screenColors.title,
    fontWeight: '800',
  },
  subtitle: {
    color: screenColors.body,
    fontSize: 15,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: screenColors.primary,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  primaryButtonText: {
    color: screenColors.primaryText,
    fontSize: 15,
    fontWeight: '800',
  },
};
