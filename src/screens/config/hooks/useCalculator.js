import { useState } from 'react';

function normalizeNumber(value) {
  const parsed = parseFloat(String(value).replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

export default function useCalculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('Escribe dos numeros y elige una operacion');

  const calculate = (operation) => {
    const a = normalizeNumber(num1);
    const b = normalizeNumber(num2);

    if (a === null || b === null) {
      setResult('Por favor ingresa numeros validos');
      return;
    }

    switch (operation) {
      case 'sum':
        setResult(`Resultado: ${a + b}`);
        break;
      case 'rest':
        setResult(`Resultado: ${a - b}`);
        break;
      case 'mul':
        setResult(`Resultado: ${a * b}`);
        break;
      case 'div':
        setResult(b === 0 ? 'Error: division por cero' : `Resultado: ${a / b}`);
        break;
      default:
        setResult('Operacion no valida');
    }
  };

  return {
    num1,
    num2,
    result,
    setNum1,
    setNum2,
    calculate,
  };
}
