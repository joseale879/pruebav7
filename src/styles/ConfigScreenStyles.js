import { Platform, StyleSheet } from 'react-native';
import { screenColors, sharedScreenStyles } from './sharedScreenStyles';

export default StyleSheet.create({
  ...sharedScreenStyles,
  screen: {
    flex: 1,
    backgroundColor: screenColors.background,
  },
  avoidingView: {
    flex: 1,
  },
  container: {
    ...sharedScreenStyles.container,
    paddingHorizontal: 16,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },
  card: {
    ...sharedScreenStyles.card,
    borderRadius: 24,
    padding: 18,
  },
  kicker: {
    ...sharedScreenStyles.kicker,
    marginBottom: 8,
  },
  title: {
    ...sharedScreenStyles.title,
    fontSize: 26,
    lineHeight: 32,
    marginBottom: 10,
  },
  subtitle: {
    ...sharedScreenStyles.subtitle,
    marginBottom: 18,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: screenColors.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 14 : 12,
    color: screenColors.title,
    fontSize: 16,
    marginBottom: 12,
  },
  buttonsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  opButton: {
    width: '48%',
    minHeight: 84,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    paddingVertical: 10,
  },
  opButtonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  sumButton: {
    backgroundColor: '#edf7e2',
  },
  restButton: {
    backgroundColor: '#f2f6e8',
  },
  mulButton: {
    backgroundColor: '#e7f3d7',
  },
  divButton: {
    backgroundColor: '#fdf0d7',
  },
  opSymbol: {
    color: screenColors.title,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 28,
  },
  opLabel: {
    color: '#374151',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },
  resultBox: {
    marginTop: 8,
    backgroundColor: screenColors.primary,
    borderRadius: 18,
    padding: 16,
  },
  resultLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  result: {
    color: screenColors.primaryText,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
});
