import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector } from '@/core/reduxHooks';
import { WHATSAPP_SUPPORT_URL } from '@/features/contactUs/data/contactUsData';
import { getSupportReply, supportFaqs } from '../data/supportFaq';
import { styles } from '../styles/SupportChat.styles';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

interface SupportChatWidgetProps {
  onClose: () => void;
  greeting: string;
}

export const SupportChatWidget = ({
  onClose,
  greeting,
}: SupportChatWidgetProps): React.JSX.Element => {
  const firstName = useAppSelector((state) => state.auth.currentUser.firstName);
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: 'welcome',
    sender: 'assistant',
    text: `${greeting}! I’m Citywide’s virtual assistant. Ask me a question or choose a topic below.`,
  }]);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const messageSequence = useRef(0);

  useEffect(() => {
    if (messages.length < 2) return;
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const sendMessage = (rawMessage: string): void => {
    const text = rawMessage.trim();
    if (!text) return;

    const id = `${++messageSequence.current}`;
    // API INTEGRATION: POST /support/chat/messages with the message and conversation ID.
    // Example: const reply = await sendSupportMessage({ conversationId, message: text }, accessToken);
    // Replace getSupportReply with the server response for connected live support/AI service.
    const reply = getSupportReply(text, firstName, greeting);
    setMessages((current) => [
      ...current,
      { id: `user-${id}`, sender: 'user', text },
      { id: `assistant-${id}`, sender: 'assistant', text: reply },
    ]);
    setDraft('');
  };

  const openWhatsAppSupport = async (): Promise<void> => {
    try {
      await Linking.openURL(WHATSAPP_SUPPORT_URL);
    } catch (error) {
      const detail = error instanceof Error ? ` ${error.message}` : '';
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${++messageSequence.current}`,
          sender: 'assistant',
          text: `Unable to open WhatsApp.${detail} You can open Contact us from the app menu instead.`,
        },
      ]);
    }
  };

  const renderMessage = (message: ChatMessage): React.JSX.Element => (
    <View
      key={message.id}
      style={[
        styles.messageBubble,
        message.sender === 'user' ? styles.userBubble : styles.assistantBubble,
      ]}
    >
      <Text style={message.sender === 'user' ? styles.userMessage : styles.assistantMessage}>
        {message.text}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.keyboardView}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close support chat"
            onPress={onClose}
            style={styles.backButton}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={20} color="#17233E" />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>Citywide support</Text>
            <Text style={styles.status}>Automated replies · available now</Text>
          </View>
          <View style={styles.onlineDot} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close support chat"
            onPress={onClose}
            style={styles.closeButton}
          >
            <Ionicons name="close" size={20} color="#17233E" />
          </Pressable>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.messages}
          contentContainerStyle={styles.messageList}
          keyboardShouldPersistTaps="handled"
        >
          {messages[0] ? renderMessage(messages[0]) : null}
          <Text style={styles.faqHeading}>Frequently asked questions</Text>
          <View style={styles.faqList}>
            {supportFaqs.map((faq) => (
              <Pressable
                key={faq.label}
                accessibilityRole="button"
                onPress={() => sendMessage(faq.question)}
                style={styles.faqChip}
              >
                <Text style={styles.faqText}>{faq.label}</Text>
              </Pressable>
            ))}
          </View>
          {messages.slice(1).map(renderMessage)}
          <View style={styles.contactPrompt}>
            <Text style={styles.contactPromptText}>To chat with someone, </Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel="Chat with Citywide support on WhatsApp"
              onPress={() => void openWhatsAppSupport()}
              style={styles.contactLink}
            >
              <Text style={styles.contactText}>click here</Text>
            </Pressable>
            <Text style={styles.contactPromptText}> on WhatsApp.</Text>
          </View>
        </ScrollView>

        <View style={styles.composer}>
          <TextInput
            accessibilityLabel="Message Citywide support"
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={() => sendMessage(draft)}
            placeholder="Type your question..."
            placeholderTextColor="#7A8294"
            returnKeyType="send"
            style={styles.input}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !draft.trim() }}
            disabled={!draft.trim()}
            onPress={() => sendMessage(draft)}
            style={[styles.sendButton, !draft.trim() && styles.sendButtonDisabled]}
          >
            <Ionicons name="send" size={18} color="#FFFFFF" />
          </Pressable>
        </View>
    </KeyboardAvoidingView>
  );
};
