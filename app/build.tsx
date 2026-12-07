import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, BouncingDots, Chip, Field, GlassCard, PrimaryButton, TabBar } from '@/components/ui';
import { fetchBuild } from '@/lib/ai';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { money, type BuildResult } from '@/lib/types';

const EXAMPLES = ['taco night for 4', 'weekly basics for 2', 'pasta night for 3', 'big breakfast for 4', 'cleaning restock'];

export default function BuildScreen() {
  const { addBuiltItems } = useApp(); const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const [description, setDescription] = useState('');
  const [people, setPeople] = useState(2);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<BuildResult | null>(null);
  const [added, setAdded] = useState(false);
  const run = async (text: string, ppl: number) => {
    setBusy(true); setAdded(false);
    const r = await fetchBuild(text.trim(), ppl);
    setResult(r); setBusy(false);
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <Text style={styles.kicker}>DESCRIBE IT. WE LIST IT.</Text>
        <Text style={styles.title}>Build a list</Text>
        <Text style={styles.body}>Say the meal or the shop in plain words. ListWise groups everything by aisle, with quantities and estimated prices.</Text>
        <View style={{ height: 14 }} />
        <Field label="What are you shopping for?" placeholder="taco night for 4" value={description} onChangeText={setDescription} />
        <Text style={styles.fieldLabel}>HOW MANY PEOPLE?</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 }}>
          {[1, 2, 3, 4, 6].map((n) => (<Chip key={n} label={`${n}`} selected={people === n} onPress={() => setPeople(n)} />))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 }}>
          {EXAMPLES.map((e) => (<Chip key={e} label={e} selected={description === e} onPress={() => { setDescription(e); const m = e.match(/for (\d+)/); if (m) setPeople(Number(m[1])); }} />))}
        </View>
        {busy ? <BouncingDots /> : <PrimaryButton label="Build my list" disabled={!description.trim()} onPress={() => { void run(description, people); }} />}
        {result ? (
          <View style={{ marginTop: 18 }}>
            <GlassCard>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={type.subtitle}>{result.items.length} items · {money(result.total)}</Text>
                <Badge label={result.source === 'live' ? 'LIVE AI' : 'DEMO'} tone={result.source === 'live' ? 'live' : 'demo'} />
              </View>
              <Text style={styles.body}>{result.note}</Text>
              {result.items.map((i) => (
                <View key={i.name} style={styles.row}>
                  <Text style={styles.rowName}>{i.name}</Text>
                  <Text style={styles.rowMeta}>{i.aisle} · {i.qty} {i.unit} · {money(i.price)}</Text>
                </View>
              ))}
              <View style={{ height: 12 }} />
              {added ? <Text style={styles.added}>Added to your list. Find it under List, grouped by aisle.</Text> : (
                <PrimaryButton label="Add all to my list" onPress={() => { addBuiltItems(result.items, description.trim() || 'Built list'); setAdded(true); }} />
              )}
              {added ? <View style={{ marginTop: 10 }}><PrimaryButton label="See my list" onPress={() => router.push('/')} /></View> : null}
            </GlassCard>
          </View>
        ) : null}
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
  fieldLabel: { ...type.label, color: palette.inkSoft, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginTop: 10 },
  rowName: { ...type.bodyStrong, color: palette.ink, flex: 1 },
  rowMeta: { ...type.caption, color: palette.inkSoft },
  added: { ...type.bodyStrong, color: palette.ok },
});
