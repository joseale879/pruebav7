import React from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import OperationButton from './OperationButton';
import ScreenBanner from '../../../components/ScreenBanner';

export default function CalculatorCard({
  styles,
  num1,
  num2,
  result,
  setNum1,
  setNum2,
  calculate,
}) {
  const operations = [
    { symbol: '+', label: 'Sumar', key: 'sum', color: styles.sumButton },
    { symbol: '-', label: 'Restar', key: 'rest', color: styles.restButton },
    { symbol: 'x', label: 'Multiplicar', key: 'mul', color: styles.mulButton },
    { symbol: '/', label: 'Dividir', key: 'div', color: styles.divButton },
  ];

  return (
    <Pressable style={styles.screen} onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.avoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.card}>
              <ScreenBanner
                styles={styles}
                title="Calculadora"
              />

              <TextInput
                style={styles.input}
                placeholder="Numero 1"
                placeholderTextColor="#94a3b8"
                keyboardType="decimal-pad"
                value={num1}
                onChangeText={setNum1}
              />
              <TextInput
                style={styles.input}
                placeholder="Numero 2"
                placeholderTextColor="#94a3b8"
                keyboardType="decimal-pad"
                value={num2}
                onChangeText={setNum2}
              />

              <View style={styles.buttonsGrid}>
                {operations.map((operation) => (
                  <OperationButton
                    key={operation.key}
                    operation={operation}
                    onPress={() => calculate(operation.key)}
                    styles={styles}
                  />
                ))}
              </View>

              <View style={styles.resultBox}>
                <Text style={styles.resultLabel}>Resultado</Text>
                <Text style={styles.result}>{result}</Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Pressable>
  );
}
