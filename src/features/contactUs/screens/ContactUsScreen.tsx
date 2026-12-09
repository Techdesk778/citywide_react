import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ContactMethodCard } from '../components/ContactMethodCard';
import { contactMethods } from '../data/contactUsData';
import { styles } from '../styles/ContactUsScreen.styles';

export const ContactUsScreen = (): React.JSX.Element => (
  <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={20} color={styles.backIcon.color} />
      </Pressable>
      <Text style={styles.headerTitle}>Contact us</Text>
      <View style={styles.headerSpacer} />
    </View>

    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>We’re here to help</Text>
      <Text style={styles.subtitle}>
        Choose the best way to get support from Citywide.
      </Text>

      <View style={styles.methods}>
        {contactMethods.map((method) => (
          <ContactMethodCard key={method.id} method={method} />
        ))}
      </View>

      <View style={styles.securityNote}>
        <Ionicons
          name="lock-closed-outline"
          size={18}
          color={styles.securityIcon.color}
        />
        <Text style={styles.securityText}>
          For your security, never share your password or one-time verification codes.
        </Text>
      </View>
    </ScrollView>
  </SafeAreaView>
);

export default ContactUsScreen;
