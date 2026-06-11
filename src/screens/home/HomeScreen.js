import React, { useState } from 'react';
import { SafeAreaView, Text } from 'react-native';
import styles from '../../styles/HomeScreenStyles';
import { routes } from '../../constants/routes';
import ScreenSection from '../../components/ScreenSection';
import HomeHero from './components/HomeHero';
import HomeActionsSection from './components/HomeActionsSection';
import HomeModal from './components/HomeModal';

export default function HomeScreen({ navigation }) {
  const [message, setMessage] = useState('Presiona un boton para empezar');
  const [modalVisible, setModalVisible] = useState(false);

  const actions = [
    {
      label: 'Mostrar mensaje',
      description: 'Actualiza el texto superior',
      onPress: () => setMessage('Has presionado Mostrar mensaje'),
    },
    {
      label: 'Abrir modal',
      description: 'Muestra un cuadro de dialogo',
      onPress: () => {
        setMessage('Se abrio el modal');
        setModalVisible(true);
      },
    },
    {
      label: 'Ir a detalle',
      description: 'Navega a la pantalla Detalle',
      onPress: () => {
        setMessage('Navegando a Detalle...');
        navigation.navigate(routes.detail);
      },
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <HomeHero styles={styles} />

      <HomeActionsSection styles={styles} actions={actions} message={message} />

      <ScreenSection title="Dialog / Modal" styles={styles}>
        <Text style={styles.helperText}>
          Usa el boton de acciones para abrir el modal informativo.
        </Text>
      </ScreenSection>

      <HomeModal styles={styles} visible={modalVisible} onClose={() => setModalVisible(false)} />
    </SafeAreaView>
  );
}
