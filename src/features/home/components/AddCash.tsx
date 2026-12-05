import React, { useId } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { AddCashProps } from '../data/types';
import { formatNaira } from '../data/format';
import { styles } from '../styles/AddCash.styles';
import { setSelectedCash } from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';

export const AddCash = ({
  presets,
  title = 'Add cash',
  comingSoon = false,
  onSubmit,
}: AddCashProps): React.JSX.Element => {
  const id = useId();
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => state.app.selectedCashById[id] ?? null);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.presets}>
        {presets.map((p) => {
          const on = selected === p.amount;
          return (
            <Pressable
              key={p.id}
              disabled={comingSoon}
              onPress={() => dispatch(setSelectedCash({ id, amount: p.amount }))}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={[styles.preset, on && styles.presetOn, comingSoon && styles.disabled]}
            >
              <Text style={[styles.presetText, on && styles.presetTextOn]}>{p.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        disabled={comingSoon || selected === null}
        onPress={() => selected !== null && onSubmit(selected)}
        accessibilityRole="button"
        style={[styles.cta, selected === null && styles.ctaDisabled]}
      >
        <Text style={styles.ctaText}>
          {comingSoon ? 'Coming soon' : selected === null ? 'Pick an amount' : `Add ${formatNaira(selected)}`}
        </Text>
      </Pressable>
    </View>
  );
};