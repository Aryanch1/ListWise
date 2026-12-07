import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip, Field, GlassCard, PrimaryButton, TabBar } from '@/components/ui';
import { aisleForName, priceForName } from '@/lib/logic';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { AISLES, type Aisle } from '@/lib/types';

export default function AddScreen() {
  const { addItem } = useApp(); const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  // Selections start fresh every visit: local state only, never restored.
  const [name, setName] = useState('');
  const [aisle, setAisle] = useState<Aisle | null>(null);
  const [qty, setQty] = useState('1');
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const guessAisle = aisle ?? aisleForName(name || '');
  const guessPrice = price ? Number(price) || 0 : priceForName(name || '');
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
        <Text style={styles.kicker}>ONE THING AT A TIME</Text>
        <Text style={styles.title}>Add an item</Text>
        <View style={{ height: 14 }} />
        <GlassCard>
          <Field label="Item name" placeholder="Oat milk" value={name} onChangeText={(t) => { setName(t); setMessage(null); }} />
          <Text style={styles.fieldLabel}>AISLE</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 }}>
            {AISLES.map((a) => (<Chip key={a} label={a} selected={guessAisle === a} onPress={() => setAisle(a)} />))}
          </View>
          <Field label="Quantity" placeholder="1" value={qty} onChangeText={setQty} keyboardType="numeric" />
          <Field label="Estimated price ($)" placeholder={guessPrice.toFixed(2)} value={price} onChangeText={setPrice} keyboardType="numeric" />
          <PrimaryButton label="Add to my list" disabled={!name.trim()} onPress={() => {
            addItem(name, guessAisle, Number(qty) || 1, guessPrice);
            setMessage(`${name.trim()} is on your list, in the ${guessAisle} lane.`);
            setName(''); setAisle(null); setQty('1'); setPrice('');
          }} />
          {message ? <><Text style={styles.message}>{message}</Text><View style={{ height: 10 }} /><PrimaryButton label="See my list" onPress={() => router.push('/')} /></> : null}
        </GlassCard>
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
  fieldLabel: { ...type.label, color: palette.inkSoft, marginBottom: 8 },
  message: { ...type.bodyStrong, color: palette.ok, marginTop: 12 },
});
