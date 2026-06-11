import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { colors } from '../../constants/colors';
import { routes } from '../../constants/routes';
import DrawerHeader from './DrawerHeader';
import DrawerItem from './DrawerItem';

export default function DrawerPanel({ visible, onClose, onNavigate }) {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: colors.overlay,
        }}
      >
        <Pressable
          onPress={() => {}}
          style={{
            width: 295,
            height: '100%',
            backgroundColor: colors.surface,
          }}
        >
          <DrawerHeader />

          <View style={{ paddingVertical: 12 }}>
            <DrawerItem icon="home-outline" label="Inicio" onPress={() => onNavigate(routes.inicioTab)} />
            <DrawerItem icon="person-outline" label="Lenguaje" onPress={() => onNavigate(routes.perfilTab)} />
            <DrawerItem icon="settings-outline" label="Calculadora" onPress={() => onNavigate(routes.configuracionTab)} />
            <DrawerItem icon="list-outline" label="Scroll" onPress={() => onNavigate(routes.scrollTab)} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
