import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { palette } from './theme';
/**
 * ListWise mark: a shopping basket filling with items — three rounded
 * item shapes dropping into a basket outline. Also the pull-to-refresh
 * motif: the basket fills as you pull.
 */
export function BasketMark({ size = 44, fill = 0 }: { size?: number; fill?: number }) {
  const items = fill >= 1 ? 3 : fill >= 0.66 ? 3 : fill >= 0.33 ? 2 : 1;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path d="M14 18 L24 6 L34 18" stroke={palette.navy} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        {items >= 1 && <Circle cx={19} cy={15} r={3.4} fill={palette.tang} />}
        {items >= 2 && <Circle cx={29} cy={15} r={3.4} fill={palette.navy} />}
        {items >= 3 && <Rect x={21.6} y={9} width={4.8} height={4.8} rx={2.4} fill={palette.tang} />}
        <Path d="M8 20 H40 L36.5 38 a3 3 0 0 1 -3 2.4 H14.5 a3 3 0 0 1 -3 -2.4 Z" fill={palette.navy} />
        <Path d="M17 26 v7 M24 26 v7 M31 26 v7" stroke="#F4F6FA" strokeWidth={2.6} strokeLinecap="round" />
      </Svg>
    </View>
  );
}
export const CareCircleMark = BasketMark;
