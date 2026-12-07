import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemoBadge, GhostButton, GlassCard, HubHeader, PrimaryButton, TabBar } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { money } from '@/lib/types';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { items, toggleItem, removeItem } = useApp(); const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const item = items.find((i) => i.id === id);
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <HubHeader title="Item" current="/" />
        {!item ? (
          <GlassCard>
            <Text style={type.subtitle}>This item is no longer on your list</Text>
            <Text style={styles.body}>It may have been removed, or the list was cleared.</Text>
            <View style={{ height: 12 }} />
            <PrimaryButton label="Back to my list" onPress={() => router.push('/')} />
          </GlassCard>
        ) : (
          <GlassCard>
            <Text style={styles.name}>{item.name}</Text>
            {item.isDemo ? <View style={{ marginTop: 8 }}><DemoBadge /></View> : null}
            <Text style={styles.meta}>{item.aisle} aisle</Text>
            <Text style={styles.big}>{money(item.price)}</Text>
            <Text style={styles.body}>Quantity: {item.qty} {item.unit} · Estimated price for this line.</Text>
            <Text style={styles.body}>Status: {item.done ? 'In the basket' : 'Still to get'}</Text>
            <View style={{ height: 14 }} />
            <PrimaryButton label={item.done ? 'Put it back on the list' : 'Tick it off'} onPress={() => toggleItem(item.id)} />
            <View style={{ height: 10 }} />
            <GhostButton label="Remove from list" onPress={() => { removeItem(item.id); router.push('/'); }} />
          </GlassCard>
        )}
      </ScrollView>
      <TabBar />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 22, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  name: { fontFamily: 'Manrope_800ExtraBold', fontSize: 30, lineHeight: 36, color: palette.navy },
  meta: { ...type.caption, color: palette.tangDeep, marginTop: 8, textTransform: 'uppercase' },
  big: { fontFamily: 'Manrope_800ExtraBold', fontSize: 44, lineHeight: 50, color: palette.navy, marginTop: 10 },
  body: { ...type.body, color: palette.body, marginTop: 8 },
});
