import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import type { NavMenuProps } from '@/features/home/data/types';
import { styles } from '@/shared/styles/NavMenu.styles';

export const NavMenu = ({
  items,
  activeKey,
  onSelect,
  variant = 'sidebar',
  header,
  footerItem,
}: NavMenuProps): React.JSX.Element => {
  const isBottom = variant === 'bottom';
  const isDropdown = variant === 'dropdown';

  const renderItems = items.map((item) => {
    const active = item.key === activeKey;
    return (
      <Pressable
        key={item.key}
        onPress={() => onSelect(item.key)}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        style={({ pressed }) => [
          styles.item,
          isBottom && styles.itemBottom,
          active && styles.itemActive,
          pressed && styles.itemPressed,
        ]}
      >
        {item.icon}
        <Text style={[styles.label, isBottom && styles.labelBottom, active && styles.labelActive]}>
          {item.label}
        </Text>
      </Pressable>
    );
  });

  const footer = footerItem ? (
    <Pressable onPress={footerItem.onPress} style={styles.item} accessibilityRole="button">
      {footerItem.icon}
      <Text style={styles.label}>{footerItem.label}</Text>
    </Pressable>
  ) : null;

  if (isDropdown) {
    return (
      <View style={styles.dropdown}>
        {renderItems}
        {footer}
      </View>
    );
  }

  if (isBottom) {
    return (
      <View style={styles.bottom}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.bottomRow}>
          {renderItems}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.side}>
      {header}
      <View style={styles.list}>{renderItems}</View>
      {footer}
    </View>
  );
};