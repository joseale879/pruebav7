import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

export default function HomeModal({ styles, visible, onClose }) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Modal informativo</Text>
          <Text style={styles.modalText}>
            Este modal cumple la parte de Dialog / Modal y puede abrirse y cerrarse correctamente en Android, iOS y web.
          </Text>

          <View style={styles.modalActions}>
            <Pressable
              onPress={onClose}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryButtonPressed]}
            >
              <Text style={styles.secondaryButtonText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
