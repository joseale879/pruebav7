import { StyleSheet } from 'react-native';
import { screenColors, sharedScreenStyles } from './sharedScreenStyles';

export default StyleSheet.create({
  ...sharedScreenStyles,
  container: {
    ...sharedScreenStyles.container,
    padding: 16,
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
  label: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: screenColors.border,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: screenColors.surfaceSoft,
  },
  picker: {
    width: '100%',
    color: screenColors.title,
  },
  dropdownTrigger: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: screenColors.border,
    borderRadius: 18,
    backgroundColor: screenColors.surfaceSoft,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownTriggerPressed: {
    opacity: 0.85,
  },
  dropdownTriggerText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    paddingRight: 12,
  },
  dropdownChevron: {
    color: screenColors.primary,
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 12,
  },
  dropdownModalOverlay: {
    flex: 1,
    backgroundColor: screenColors.overlaySoft,
    justifyContent: 'center',
    padding: 18,
  },
  dropdownModalCard: {
    backgroundColor: screenColors.surface,
    borderRadius: 22,
    padding: 12,
    borderWidth: 1,
    borderColor: screenColors.borderSoft,
  },
  dropdownOption: {
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginVertical: 3,
    backgroundColor: '#f8fafc',
  },
  dropdownOptionPressed: {
    opacity: 0.85,
  },
  dropdownOptionSelected: {
    backgroundColor: '#e7f3d7',
  },
  dropdownOptionText: {
    fontSize: 15,
    fontWeight: '600',
  },
  dropdownOptionTextSelected: {
    color: screenColors.primaryDark,
  },
  dropdownDoneButton: {
    marginTop: 8,
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: screenColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdownDoneButtonPressed: {
    opacity: 0.9,
  },
  dropdownDoneButtonText: {
    color: screenColors.primaryText,
    fontSize: 15,
    fontWeight: '700',
  },
  selectionBox: {
    marginTop: 18,
    padding: 16,
    borderRadius: 18,
    backgroundColor: screenColors.primary,
  },
  selectionLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  selectionValue: {
    color: screenColors.primaryText,
    fontSize: 20,
    fontWeight: '800',
  },
});
