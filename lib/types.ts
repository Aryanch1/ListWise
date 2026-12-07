/** ListWise types: shopping items grouped by aisle, build results, history. */
export type Aisle = 'Produce' | 'Dairy' | 'Bakery' | 'Pantry' | 'Frozen' | 'Household';
export const AISLES: Aisle[] = ['Produce', 'Dairy', 'Bakery', 'Pantry', 'Frozen', 'Household'];
export interface ShopItem {
  id: string; name: string; aisle: Aisle; qty: number; unit: string;
  price: number; done: boolean; isDemo: boolean;
}
export interface BuiltItem { name: string; aisle: Aisle; qty: number; unit: string; price: number; }
export interface BuildResult { items: BuiltItem[]; note: string; source: 'live' | 'demo'; total: number; }
export interface HistoryEntry { id: string; at: number; title: string; refId: string | null; }
export interface UserProfile { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export const DISCLAIMER = 'Prices in ListWise are friendly estimates to help you plan. Your store may charge a little more or less.';
export const DEMO_NOTE = 'A demo list is shown so you can see how ListWise works. It is labelled DEMO and can be cleared in Settings.';
export function money(n: number): string { return `$${n.toFixed(2)}`; }
