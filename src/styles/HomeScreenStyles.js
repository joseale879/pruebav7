import { StyleSheet } from 'react-native';
import { screenColors, sharedScreenStyles } from './sharedScreenStyles';

export default StyleSheet.create({
  ...sharedScreenStyles,
  container: {
    ...sharedScreenStyles.container,
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  heroCard: {
    backgroundColor: screenColors.primary,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  kicker: {
    ...sharedScreenStyles.kicker,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 10,
  },
  title: {
    ...sharedScreenStyles.title,
    color: '#ffffff',
    fontSize: 28,
    lineHeight: 34,
    marginBottom: 10,
  },
  subtitle: {
    ...sharedScreenStyles.subtitle,
    color: 'rgba(255,255,255,0.92)',
  },
  card: {
    ...sharedScreenStyles.card,
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: screenColors.surfaceSoft,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: screenColors.border,
  },
  actionButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.95,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '800',
  },
  actionButtonNote: {
    fontSize: 13,
    marginTop: 2,
  },
  message: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 14,
    lineHeight: 20,
  },
  listItem: {
    backgroundColor: screenColors.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: screenColors.border,
    marginBottom: 10,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  listItemSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 18,
  },
  footerText: {
    fontSize: 13,
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: screenColors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: screenColors.surface,
    borderRadius: 24,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 15,
    lineHeight: 22,
  },
  modalActions: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  secondaryButton: {
    backgroundColor: '#e5ebdf',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  secondaryButtonPressed: {
    opacity: 0.85,
  },
  secondaryButtonText: {
    fontWeight: '800',
  },
});
