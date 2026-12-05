import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { ArrowUpRight, Compass, Home } from 'lucide-react-native';
import { Pressable, useColorScheme, View } from 'react-native';

import { Colors } from '@/constants/theme';

import { ExternalLink } from './external-link';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { tabStyles } from './app-tabs.styles';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={tabStyles.slot} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/onboardingRoute" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({
  children,
  isFocused,
  ...props
}: Omit<TabTriggerSlotProps, 'ref'>) {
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
        <ThemedText type="small" themeColor={isFocused ? 'text' : 'textSecondary'}>
          {children}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <View {...props} style={tabStyles.tabListContainer}>
      <ThemedView type="backgroundElement" style={tabStyles.innerContainer}>
        <ThemedText type="smallBold" style={tabStyles.brandText}>
          Citywide
        </ThemedText>

        {props.children}

        <ExternalLink href="https://docs.expo.dev" asChild>
          <Pressable style={tabStyles.externalPressable}>
            <ThemedText type="link">Docs</ThemedText>
            <ArrowUpRight size={12} color={colors.text} />
          </Pressable>
        </ExternalLink>
      </ThemedView>
    </View>
  );
}
