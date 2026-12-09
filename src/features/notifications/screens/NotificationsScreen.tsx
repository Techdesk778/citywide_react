import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { markNotificationRead } from '../redux/notificationsSlice';
import { styles } from '../styles/Notifications.styles';

export const NotificationsScreen = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector((state) => state.notifications.items);

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={18} color="#17233E" />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.subtitle}>Important updates about your Citywide account.</Text>
        {notifications.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-outline" size={28} color="#208AEF" />
            <Text style={styles.itemTitle}>You’re all caught up</Text>
            <Text style={styles.message}>New account updates will appear here.</Text>
          </View>
        ) : notifications.map((notification) => (
          <View key={notification.id} style={[styles.item, !notification.read && styles.unreadItem]}>
            <View style={styles.icon}>
              <Ionicons
                name={
                  notification.category === 'credit'
                    ? 'card-outline'
                    : notification.category === 'account'
                      ? 'wallet-outline'
                      : notification.category === 'escrow'
                        ? 'shield-checkmark-outline'
                        : 'notifications-outline'
                }
                size={20}
                color="#208AEF"
              />
            </View>
            <View style={styles.copy}>
              <Text style={styles.itemTitle}>{notification.title}</Text>
              <Text style={styles.message}>{notification.message}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  dispatch(markNotificationRead(notification.id));
                  router.push(notification.actionRoute);
                }}
                style={styles.action}
              >
                <Text style={styles.actionText}>{notification.actionLabel}</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
