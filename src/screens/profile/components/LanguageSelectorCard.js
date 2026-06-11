import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import LanguageDropdownModal from './LanguageDropdownModal';
import { languageOptions } from '../constants/languageOptions';
import ScreenBanner from '../../../components/ScreenBanner';

export default function LanguageSelectorCard({
  styles,
  selectedValue,
  selectedLabel,
  dropdownVisible,
  setDropdownVisible,
  setSelectedValue,
  selectOption,
}) {
  return (
    <View style={styles.card}>
      <ScreenBanner
        styles={styles}
        eyebrow="Dropdown"
        title="Elige tus preferencias"
        subtitle="Selecciona una opcion compatible con Android e iOS."
      />

      <Text style={styles.label}>Selecciona una opcion</Text>

      {Platform.OS === 'ios' ? (
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={selectedValue}
            onValueChange={(itemValue) => setSelectedValue(itemValue)}
            style={styles.picker}
          >
            {languageOptions.map((option) => (
              <Picker.Item key={option.value} label={option.label} value={option.value} />
            ))}
          </Picker>
        </View>
      ) : (
        <>
          <Pressable
            onPress={() => setDropdownVisible(true)}
            style={({ pressed }) => [styles.dropdownTrigger, pressed && styles.dropdownTriggerPressed]}
          >
            <Text style={styles.dropdownTriggerText}>{selectedLabel}</Text>
            <Text style={styles.dropdownChevron}>v</Text>
          </Pressable>

          <LanguageDropdownModal
            styles={styles}
            visible={dropdownVisible}
            selectedValue={selectedValue}
            onClose={() => setDropdownVisible(false)}
            onSelectOption={selectOption}
          />
        </>
      )}

      <View style={styles.selectionBox}>
        <Text style={styles.selectionLabel}>Valor seleccionado</Text>
        <Text style={styles.selectionValue}>{selectedLabel}</Text>
      </View>
    </View>
  );
}
