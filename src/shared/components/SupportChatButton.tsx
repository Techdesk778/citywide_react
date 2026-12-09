import React from 'react';
import { Modal, Pressable, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppColors } from '@/shared/theme/Colors';
import { styles } from '@/shared/styles/SupportChatButton.styles';
import { SupportChatWidget } from '@/features/supportChat/screens/SupportChatScreen';

export const SupportChatButton = (): React.JSX.Element => {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatSession, setChatSession] = React.useState(0);
  const [greeting, setGreeting] = React.useState('Good day');

  const panelWidth = Math.min(width - 32, 360);
  const panelHeight = Math.min(height * 0.58, 460);
  const openChat = (): void => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good night');
    setChatSession((session) => session + 1);
    setChatOpen(true);
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open live support chat"
        accessibilityState={{ expanded: chatOpen }}
        onPress={openChat}
        style={[styles.button, { bottom: insets.bottom + 24 }]}
      >
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={22}
          color={AppColors.text}
        />
        <View style={styles.onlineDot} />
      </Pressable>
      <Modal
        visible={chatOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setChatOpen(false)}
      >
        <View
          style={[
            styles.modalBackdrop,
            {
              alignItems: width < 600 ? 'center' : 'flex-end',
              paddingBottom: Math.min(insets.bottom + 80, height * 0.15),
            },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close support chat"
            onPress={() => setChatOpen(false)}
            style={styles.modalDismiss}
          />
          <View style={[styles.chatPanel, { width: panelWidth, height: panelHeight }]}>
            <SupportChatWidget
              key={chatSession}
              greeting={greeting}
              onClose={() => setChatOpen(false)}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};
