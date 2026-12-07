import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, GlassCard, HubHeader, TabBar } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DEMO_NOTE, DISCLAIMER } from '@/lib/types';

const QA = [
  { q: 'How does ListWise work?', a: 'Your household shares one shopping list. Items are grouped into aisle lanes (Produce, Dairy, Bakery, Pantry, Frozen, Household) in the order most stores lay them out, each with a quantity and an estimated price. Tick items off as you shop and watch the total still to go shrink.' },
  { q: 'What does Build a list do?', a: 'Describe a meal or a shop in plain words, like "taco night for 4" or "weekly basics for 2", pick how many people, and ListWise builds a complete grouped list you can add in one tap.' },
  { q: 'Are the prices exact?', a: DISCLAIMER },
  { q: 'What does DEMO mean?', a: DEMO_NOTE + ' Built lists are labelled DEMO when they come from the on-device demo builder, and LIVE AI when the hosted service answers.' },
  { q: 'Who can see our list?', a: 'Your list stays on your device in this build. When accounts are set up, your data lives under your own account only, and nobody else can read it.' },
  { q: 'Do my selections carry over?', a: 'No. The Add and Build forms start fresh every visit, while your history of added items and built lists is saved and shown in Settings, where you can reuse or clear it at any time.' },
];
export default function HelpScreen() {
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}><HubHeader title="Help" current="/settings" /><Text style={styles.body}>{DISCLAIMER}</Text><View style={{ height: 12 }} />{QA.map((item) => (<View key={item.q} style={{ marginBottom: 12 }}><GlassCard><Text style={type.subtitle}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>))}<GhostButton label="Back to Settings" onPress={() => router.replace('/settings')} /></ScrollView><TabBar /></SafeAreaView>);
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 24, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  body: { ...type.body, color: palette.body, marginTop: 6 },
});
