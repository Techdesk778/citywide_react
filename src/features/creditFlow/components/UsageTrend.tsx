import React, { useId, useMemo } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { AppColors } from '@/shared/theme/Colors';
import { makeStyles } from '../styles/UsageTrend.styles';
import { setUsageTrendWidth } from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';

interface Props {
  values: number[];
  height?: number;
}

export const UsageTrend = ({ values, height = 100 }: Props): React.JSX.Element => {
  const id = useId();
  const dispatch = useAppDispatch();
  const w = useAppSelector((state) => state.app.usageTrendWidths[id] ?? 0);
  const styles = useMemo(() => makeStyles(height), [height]);
  const onLayout = (e: LayoutChangeEvent) => {
    const width = e.nativeEvent.layout.width;
    if (width !== w) {
      dispatch(setUsageTrendWidth({ id, width }));
    }
  };

  const pad = 8;
  const max = Math.max(...values, 1);
  const pts = values.map((v, i) => ({
    x: pad + (i * (w - pad * 2)) / Math.max(values.length - 1, 1),
    y: height - pad - (v / max) * (height - pad * 2),
  }));
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  const last = pts[pts.length - 1];

  return (
    <View onLayout={onLayout} style={styles.container}>
      {w > 0 && last && (
        <Svg width={w} height={height}>
          <Defs>
            <LinearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={AppColors.primary} stopOpacity={0.25} />
              <Stop offset="1" stopColor={AppColors.primary} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Path d={`${line} L${last.x} ${height} L${pts[0].x} ${height} Z`} fill="url(#fill)" />
          <Path d={line} stroke={AppColors.primary} strokeWidth={2.5} fill="none" strokeLinejoin="round" />
          <Circle cx={last.x} cy={last.y} r={5} fill={AppColors.primary} />
        </Svg>
      )}
    </View>
  );
};
