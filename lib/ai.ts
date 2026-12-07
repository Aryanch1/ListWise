import { Platform } from 'react-native';
import { API_BASE, API_BASE_DEFAULT, backendUrl } from './config';
import { buildDemoList } from './logic';
import type { BuildResult } from './types';
/**
 * ListWise AI client. The Java backend serves POST /api/build-list and
 * returns a `source` of "live" or "demo". When it does not answer, the call
 * falls back to the on-device demo builder in lib/logic.ts and is labelled
 * DEMO, so the helper always works and demo output is never shown as live.
 */
function baseUrl(): string { if (API_BASE) return API_BASE; if (Platform.OS === 'web') return ''; return API_BASE_DEFAULT; }
export function backendConfigured(): boolean { return backendUrl.trim().length > 0 || Platform.OS !== 'web'; }
async function postJson(path: string, body: unknown, timeoutMs = 12000): Promise<unknown | null> {
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl()}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: controller.signal });
    if (!res.ok) return null; return (await res.json()) as unknown;
  } catch { return null; } finally { clearTimeout(timer); }
}
export async function fetchBuild(description: string, people: number): Promise<BuildResult> {
  const data = (await postJson('/api/build-list', { description, people })) as { items?: BuildResult['items']; note?: string; source?: string; total?: number } | null;
  if (data && Array.isArray(data.items) && data.items.length > 0) {
    const total = typeof data.total === 'number' ? data.total : data.items.reduce((s, i) => s + i.price, 0);
    return { items: data.items, note: data.note ?? '', source: data.source === 'live' ? 'live' : 'demo', total: Math.round(total * 100) / 100 };
  }
  return buildDemoList(description, people);
}
