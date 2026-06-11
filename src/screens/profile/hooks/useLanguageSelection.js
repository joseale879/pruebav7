import { useMemo, useState } from 'react';
import { languageOptions } from '../constants/languageOptions';

export default function useLanguageSelection() {
  const [selectedValue, setSelectedValue] = useState(languageOptions[0].value);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const selectedLabel = useMemo(
    () => languageOptions.find((option) => option.value === selectedValue)?.label || selectedValue,
    [selectedValue]
  );

  const selectOption = (value) => {
    setSelectedValue(value);
    setDropdownVisible(false);
  };

  return {
    selectedValue,
    selectedLabel,
    dropdownVisible,
    setDropdownVisible,
    setSelectedValue,
    selectOption,
  };
}
