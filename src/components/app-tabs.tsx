import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
} from 'expo-router/ui';
import { Compass, Home } from 'lucide-react-native';
import { Pressable, useColorScheme, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { tabStyles } from './app-tabs.styles';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={tabStyles.slot} />
      <TabList asChild>
        <View style={tabStyles.tabListContainer}>
          <ThemedView type="backgroundElement" style={tabStyles.innerContainer}>
            <ThemedText type="smallBold" style={tabStyles.brandText}>
              Citywide
            </ThemedText>
            <TabTrigger name="home" href="/" asChild>
              <TabButton>Home</TabButton>
            </TabTrigger>
            <TabTrigger name="explore" href="/onboardingRoute" asChild>
              <TabButton>Explore</TabButton>
            </TabTrigger>
          </ThemedView>
        </View>
      </TabList>
    </Tabs>
  );
}

function TabButton({
  children,
  isFocused,
  ...props
}: Omit<TabTriggerSlotProps, 'ref'>): React.JSX.Element {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];
  const Icon = children === 'Home' ? Home : Compass;

  return (
    <Pressable
      {...props}
      style={({ pressed }) => [pressed && tabStyles.pressed]}>
      <ThemedView
        type={isFocused ? 'backgroundSelected' : 'backgroundElement'}
        style={tabStyles.tabButtonView}>
        <Icon size={18} color={isFocused ? colors.text : colors.textSecondary} />
        <ThemedText
          type="small"
          themeColor={isFocused ? 'text' : 'textSecondary'}>
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}
