import React from 'react';
import { SafeAreaView } from 'react-native';
import styles from '../../styles/ProfileScreenStyles';
import useLanguageSelection from './hooks/useLanguageSelection';
import LanguageSelectorCard from './components/LanguageSelectorCard';

export default function ProfileScreen() {
  const {
    selectedValue,
    selectedLabel,
    dropdownVisible,
    setDropdownVisible,
    setSelectedValue,
    selectOption,
  } = useLanguageSelection();

  return (
    <SafeAreaView style={styles.container}>
      <LanguageSelectorCard
        styles={styles}
        selectedValue={selectedValue}
        selectedLabel={selectedLabel}
        dropdownVisible={dropdownVisible}
        setDropdownVisible={setDropdownVisible}
        setSelectedValue={setSelectedValue}
        selectOption={selectOption}
      />
    </SafeAreaView>
  );
}
