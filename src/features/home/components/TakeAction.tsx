import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { TakeActionProps } from '../data/types';
import { styles } from '../styles/TakeAction.styles';

export const TakeAction = ({ title = 'Take action', actions, onPressAction }: TakeActionProps): React.JSX.Element => (
  <>
    <Text style={styles.title}>{title}</Text>
    <View style={styles.list}>
      {actions.map((a) => (
        <Pressable
          key={a.id}
          onPress={() => onPressAction(a)}
          accessibilityRole="button"
          style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
        >
          <View style={styles.iconContainer}>{a.icon}</View>
          <View style={styles.itemContent}>
            <Text style={styles.itemTitle}>{a.title}</Text>
            <Text style={styles.itemSub}>{a.subtitle}</Text>
          </View>
        </Pressable>
      ))}
    </View>
  </>
);