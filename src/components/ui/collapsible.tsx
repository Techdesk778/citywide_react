import { ChevronRight } from 'lucide-react-native';
import { PropsWithChildren, useId } from 'react';
import { Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@/hooks/use-theme';
import { toggleCollapsible } from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { styles } from './collapsible.styles';

export function Collapsible({ children, title }: PropsWithChildren & { title: string }) {
  const id = useId();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.app.collapsibleOpen[id] ?? false);
  const theme = useTheme();

  return (
    <ThemedView>
      <Pressable
        style={({ pressed }) => [styles.heading, pressed && styles.pressedHeading]}
        onPress={() => dispatch(toggleCollapsible(id))}>
        <ThemedView type="backgroundElement" style={styles.button}>
          <ChevronRight
            size={14}
            color={theme.text}
            style={isOpen ? styles.chevronOpen : styles.chevronClosed}
          />
        </ThemedView>

        <ThemedText type="small">{title}</ThemedText>
      </Pressable>
      {isOpen && (
        <Animated.View entering={FadeIn.duration(200)}>
          <ThemedView type="backgroundElement" style={styles.content}>
            {children}
          </ThemedView>
        </Animated.View>
      )}
    </ThemedView>
  );
}
