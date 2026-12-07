import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { BasketRefresh, DemoBadge, GlassCard, PrimaryButton, TabBar } from '@/components/ui';
import { groupByAisle } from '@/lib/logic';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { money, type ShopItem } from '@/lib/types';

function ItemChip({ item, index }: { item: ShopItem; index: number }) {
  const { toggleItem } = useApp(); const router = useRouter();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[animated, { marginRight: 10 }]}>
      <Pressable
        onPress={() => router.push(`/item/${item.id}` as never)}
        onLongPress={() => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleItem(item.id); }}
        onPressIn={() => { scale.value = withSpring(0.95, { damping: 12, stiffness: 300 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 10, stiffness: 260 }); }}
        accessibilityRole="button"
        style={[styles.chipCard, item.done && styles.chipDone]}>
        <Text style={[styles.chipName, item.done && styles.strike]}>{item.name}</Text>
        <Text style={styles.chipMeta}>{item.qty} {item.unit} · {money(item.price)}</Text>
        <Text style={styles.chipState}>{item.done ? 'In the basket' : 'Tap for detail · Hold to tick off'}</Text>
      </Pressable>
    </Animated.View>
  );
}

export default function ListScreen() {
  const { items, totals, showDemoData } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth, twoPane } = useResponsive();
  const [refreshing, setRefreshing] = useState(false);
  const groups = groupByAisle(items);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.tang} />}
        contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <View style={styles.heroRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.kicker}>LISTWISE · THIS WEEK</Text>
            <Text style={styles.heroLabel}>Estimated total</Text>
            <Text style={styles.heroNumber}>{money(totals.total)}</Text>
            <Text style={styles.heroSub}>{totals.remaining} of {totals.count} items still to get · {money(totals.remainingTotal)} to go</Text>
            {showDemoData ? <View style={{ marginTop: 8 }}><DemoBadge /></View> : null}
          </View>
          <BasketRefresh active={refreshing} onPress={onRefresh} />
        </View>

        {items.length === 0 ? (
          <GlassCard>
            <Text style={type.subtitle}>Your list is empty</Text>
            <Text style={styles.body}>Add an item, or describe a shop like taco night for 4 and ListWise will build the whole list.</Text>
            <View style={{ height: 12 }} />
            <PrimaryButton label="Build my list" onPress={() => router.push('/build')} />
          </GlassCard>
        ) : groups.map((g) => (
          <View key={g.aisle} style={styles.lane}>
            <View style={styles.laneHead}>
              <Text style={styles.laneTitle}>{g.aisle}</Text>
              <Text style={styles.laneCount}>{g.items.filter((i) => !i.done).length} to get</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 4 }}>
              {g.items.map((item, idx) => (<ItemChip key={item.id} item={item} index={idx} />))}
            </ScrollView>
          </View>
        ))}

        <View style={{ height: 16 }} />
        <PrimaryButton label="Add an item" onPress={() => router.push('/add')} />
        {twoPane ? <Text style={styles.body}>Wide layout: lanes stretch across the screen so you can scan a whole shop at once.</Text> : null}
      </ScrollView>
      <TabBar />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 22, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  heroRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 8 },
  kicker: { ...type.label, color: palette.tangDeep },
  heroLabel: { ...type.caption, color: palette.inkLight, marginTop: 10, textTransform: 'uppercase' },
  heroNumber: { fontFamily: 'Manrope_800ExtraBold', fontSize: 56, lineHeight: 62, color: palette.navy },
  heroSub: { ...type.body, color: palette.body },
  lane: { marginTop: 18 },
  laneHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  laneTitle: { ...type.subtitle, color: palette.ink },
  laneCount: { ...type.caption, color: palette.tangDeep },
  chipCard: { width: 168, minHeight: 104, borderRadius: 24, backgroundColor: palette.surface, padding: 14, ...shadows.card },
  chipDone: { backgroundColor: palette.okSoft },
  chipName: { ...type.bodyStrong, color: palette.ink },
  strike: { textDecorationLine: 'line-through' },
  chipMeta: { ...type.caption, color: palette.inkSoft, marginTop: 5 },
  chipState: { fontSize: 11, lineHeight: 14, color: palette.inkLight, marginTop: 8 },
  body: { ...type.body, color: palette.body, marginTop: 8 },
});
