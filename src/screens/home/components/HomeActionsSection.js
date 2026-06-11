import React from 'react';
import { Text } from 'react-native';
import ActionButton from '../../../components/ActionButton';
import ScreenSection from '../../../components/ScreenSection';

export default function HomeActionsSection({ styles, actions, message }) {
  return (
    <ScreenSection title="Uso de botones" styles={styles}>
      {actions.map((action) => (
        <ActionButton
          key={action.label}
          label={action.label}
          description={action.description}
          onPress={action.onPress}
          styles={styles}
        />
      ))}
      <Text style={styles.message}>{message}</Text>
    </ScreenSection>
  );
}
