import React from 'react';
import styles from '../../styles/ConfigScreenStyles';
import useCalculator from './hooks/useCalculator';
import CalculatorCard from './components/CalculatorCard';

export default function ConfigScreen() {
  const { num1, num2, result, setNum1, setNum2, calculate } = useCalculator();

  return (
    <CalculatorCard
      styles={styles}
      num1={num1}
      num2={num2}
      result={result}
      setNum1={setNum1}
      setNum2={setNum2}
      calculate={calculate}
    />
  );
}
