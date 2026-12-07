import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard, TabBar } from '@/components/ui';
import { groupByAisle } from '@/lib/logic';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { AISLES, money } from '@/lib/types';

export default function AislesScreen() {
  const { items } = useApp(); const router = useRouter();
  const { pad, contentMaxWidth, columns } = useResponsive();
  const groups = groupByAisle(items);
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <Text style={styles.kicker}>WALK THE STORE IN ORDER</Text>
        <Text style={styles.title}>Aisles</Text>
        <Text style={styles.body}>One card per aisle, in the order most stores lay them out. Tap an item to see its detail.</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
          {AISLES.map((aisle) => {
            const g = groups.find((x) => x.aisle === aisle);
            const list = g?.items ?? [];
            const subtotal = list.reduce((s, i) => s + i.price, 0);
            return (
              <View key={aisle} style={{ width: columns >= 3 ? '31%' : '47%', flexGrow: 1 }}>
                <GlassCard>
                  <Text style={type.subtitle}>{aisle}</Text>
                  <Text style={styles.big}>{list.length}</Text>
                  <Text style={styles.body}>{list.length === 1 ? 'item' : 'items'} · {money(subtotal)}</Text>
                  {list.slice(0, 3).map((i) => (
                    <Pressable key={i.id} onPress={() => router.push(`/item/${i.id}` as never)} accessibilityRole="button">
                      <Text style={[styles.itemLine, i.done && styles.strike]}>{i.name} × {i.qty}</Text>
                    </Pressable>
                  ))}
                  {list.length > 3 ? <Text style={styles.body}>and {list.length - 3} more…</Text> : null}
                  {list.length === 0 ? <Text style={styles.body}>Nothing here yet.</Text> : null}
                </GlassCard>
              </View>
            );
          })}
        </View>
      </ScrollView>
      <TabBar />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 22, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  kicker: { ...type.label, color: palette.tangDeep },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 38, lineHeight: 44, color: palette.navy, marginTop: 6 },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  big: { fontFamily: 'Manrope_800ExtraBold', fontSize: 34, lineHeight: 40, color: palette.tangDeep, marginTop: 8 },
  itemLine: { ...type.body, color: palette.ink, marginTop: 8 },
  strike: { textDecorationLine: 'line-through', color: palette.inkLight },
});
