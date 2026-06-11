import React from 'react';
import { Modal, Pressable, Text } from 'react-native';
import { languageOptions } from '../constants/languageOptions';

export default function LanguageDropdownModal({
  styles,
  visible,
  selectedValue,
  onClose,
  onSelectOption,
}) {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.dropdownModalOverlay} onPress={onClose}>
        <Pressable style={styles.dropdownModalCard} onPress={() => {}}>
          {languageOptions.map((option) => {
            const isSelected = option.value === selectedValue;

            return (
              <Pressable
                key={option.value}
                onPress={() => onSelectOption(option.value)}
                style={({ pressed }) => [
                  styles.dropdownOption,
                  isSelected && styles.dropdownOptionSelected,
                  pressed && styles.dropdownOptionPressed,
                ]}
              >
                <Text style={[styles.dropdownOptionText, isSelected && styles.dropdownOptionTextSelected]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [styles.dropdownDoneButton, pressed && styles.dropdownDoneButtonPressed]}
          >
            <Text style={styles.dropdownDoneButtonText}>Cerrar</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
