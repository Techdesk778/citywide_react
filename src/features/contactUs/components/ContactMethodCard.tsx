import React from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ContactMethod } from '../data/contactUsData';
import { styles } from '../styles/ContactMethodCard.styles';

interface ContactMethodCardProps {
  method: ContactMethod;
}

export const ContactMethodCard = ({
  method,
}: ContactMethodCardProps): React.JSX.Element => (
  <Pressable
    accessibilityRole="link"
    onPress={() => {
      void Linking.openURL(method.href);
    }}
    style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
  >
    <View style={styles.iconContainer}>
      <Ionicons name={method.icon} size={20} color={styles.icon.color} />
    </View>
    <View style={styles.copy}>
      <Text style={styles.title}>{method.title}</Text>
      <Text style={styles.description}>{method.description}</Text>
    </View>
    <Ionicons name="arrow-forward" size={18} color={styles.arrow.color} />
  </Pressable>
);
