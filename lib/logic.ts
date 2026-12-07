import type { Aisle, BuildResult, BuiltItem, ShopItem } from './types';
/**
 * ListWise on-device demo list builder. Mirrors the Java backend rules in
 * backend/ (ListBuilder) so the app works fully offline and demo output is
 * honest, labelled DEMO, and built from a fixed catalogue — nothing invented
 * beyond the description the person typed.
 */
interface Cat { name: string; aisle: Aisle; unit: string; price: number; per: number; }
const C = (name: string, aisle: Aisle, unit: string, price: number, per: number): Cat => ({ name, aisle, unit, price, per });
const TACO: Cat[] = [
  C('Tortillas (pack of 12)', 'Bakery', 'pack', 3.49, 1),
  C('Ground beef', 'Produce', 'lb', 6.99, 0.5),
  C('Shredded cheese', 'Dairy', 'bag', 3.29, 0.5),
  C('Lettuce', 'Produce', 'head', 1.79, 0.5),
  C('Tomatoes', 'Produce', 'lb', 2.49, 0.5),
  C('Red onion', 'Produce', 'each', 0.99, 0.5),
  C('Avocados', 'Produce', 'each', 1.5, 0.5),
  C('Sour cream', 'Dairy', 'tub', 2.19, 0.5),
  C('Salsa', 'Pantry', 'jar', 3.79, 0.5),
  C('Taco seasoning', 'Pantry', 'packet', 1.29, 0.5),
  C('Limes', 'Produce', 'bag', 2.99, 0.5),
];
const WEEKLY: Cat[] = [
  C('Milk', 'Dairy', 'gallon', 3.89, 0.5),
  C('Eggs (dozen)', 'Dairy', 'box', 3.19, 0.5),
  C('Sandwich bread', 'Bakery', 'loaf', 2.49, 0.5),
  C('Butter', 'Dairy', 'pack', 4.29, 0.5),
  C('Cheddar slices', 'Dairy', 'pack', 2.79, 0.5),
  C('Bananas', 'Produce', 'bunch', 1.89, 0.5),
  C('Apples', 'Produce', 'bag', 4.49, 0.5),
  C('Chicken breast', 'Produce', 'lb', 5.99, 1),
  C('Rice', 'Pantry', 'bag', 3.59, 0.5),
  C('Pasta', 'Pantry', 'box', 1.49, 0.5),
  C('Coffee', 'Pantry', 'bag', 8.99, 0.5),
  C('Paper towels', 'Household', 'pack', 5.49, 0.5),
];
const PASTA: Cat[] = [
  C('Spaghetti', 'Pantry', 'box', 1.49, 0.5),
  C('Crushed tomatoes', 'Pantry', 'can', 1.89, 0.5),
  C('Garlic', 'Produce', 'bulb', 0.79, 0.5),
  C('Yellow onion', 'Produce', 'each', 0.89, 0.5),
  C('Ground beef', 'Produce', 'lb', 6.99, 0.5),
  C('Parmesan', 'Dairy', 'wedge', 4.99, 0.5),
  C('Basil', 'Produce', 'bunch', 1.99, 0.5),
  C('Olive oil', 'Pantry', 'bottle', 6.49, 0.25),
];
const BREAKFAST: Cat[] = [
  C('Eggs (dozen)', 'Dairy', 'box', 3.19, 0.5),
  C('Bacon', 'Dairy', 'pack', 5.49, 0.5),
  C('Orange juice', 'Dairy', 'carton', 3.99, 0.5),
  C('Pancake mix', 'Pantry', 'box', 3.29, 0.5),
  C('Maple syrup', 'Pantry', 'bottle', 5.99, 0.25),
  C('Strawberries', 'Produce', 'box', 3.49, 0.5),
  C('Coffee', 'Pantry', 'bag', 8.99, 0.5),
];
const SALAD: Cat[] = [
  C('Mixed greens', 'Produce', 'bag', 3.99, 0.5),
  C('Cucumber', 'Produce', 'each', 0.99, 0.5),
  C('Tomatoes', 'Produce', 'lb', 2.49, 0.5),
  C('Feta cheese', 'Dairy', 'block', 3.89, 0.5),
  C('Salad dressing', 'Pantry', 'bottle', 3.49, 0.5),
  C('Croutons', 'Bakery', 'bag', 2.29, 0.5),
];
const CLEANING: Cat[] = [
  C('Dish soap', 'Household', 'bottle', 3.49, 0.5),
  C('All purpose spray', 'Household', 'bottle', 3.99, 0.5),
  C('Sponges (pack of 4)', 'Household', 'pack', 2.99, 0.5),
  C('Trash bags', 'Household', 'box', 6.99, 0.5),
  C('Laundry detergent', 'Household', 'bottle', 9.99, 0.25),
  C('Paper towels', 'Household', 'pack', 5.49, 0.5),
];
function scale(cat: Cat[], people: number): BuiltItem[] {
  const p = Math.max(1, Math.min(12, people || 1));
  return cat.map((c) => {
    const qty = Math.max(1, Math.ceil(c.per * p));
    return { name: c.name, aisle: c.aisle, qty, unit: c.unit, price: Math.round(c.price * qty * 100) / 100 };
  });
}
export function buildDemoList(description: string, people: number): BuildResult {
  const text = (description ?? '').toLowerCase();
  let items: BuiltItem[]; let note: string;
  if (text.includes('taco')) { items = scale(TACO, people); note = 'Taco night, sorted by aisle. Add drinks or a dessert from the Frozen lane if you like.'; }
  else if (text.includes('weekly') || text.includes('basics') || text.includes('groceries') || text.includes('usual')) { items = scale(WEEKLY, people); note = 'Your weekly basics, grouped so one walk down each aisle covers everything.'; }
  else if (text.includes('pasta') || text.includes('spaghetti')) { items = scale(PASTA, people); note = 'Pasta night covered, from produce to pantry.'; }
  else if (text.includes('breakfast') || text.includes('brunch') || text.includes('pancake')) { items = scale(BREAKFAST, people); note = 'Breakfast sorted. The coffee lives in Pantry, the eggs in Dairy.'; }
  else if (text.includes('salad')) { items = scale(SALAD, people); note = 'A fresh salad list, mostly Produce with a couple of stops after.'; }
  else if (text.includes('clean')) { items = scale(CLEANING, people); note = 'Cleaning supplies, all in the Household lane.'; }
  else { items = scale(WEEKLY.slice(0, 8), people); note = 'We could not spot a specific meal, so here are everyday basics to start from. Try "taco night for 4" or "weekly basics for 2".'; }
  const total = Math.round(items.reduce((s, i) => s + i.price, 0) * 100) / 100;
  return { items, note, source: 'demo', total };
}
export function listTotals(items: ShopItem[]): { count: number; remaining: number; total: number; remainingTotal: number } {
  const total = items.reduce((s, i) => s + i.price * 1, 0);
  const open = items.filter((i) => !i.done);
  return { count: items.length, remaining: open.length, total: Math.round(total * 100) / 100, remainingTotal: Math.round(open.reduce((s, i) => s + i.price, 0) * 100) / 100 };
}
export function groupByAisle(items: ShopItem[]): { aisle: Aisle; items: ShopItem[] }[] {
  const order: Aisle[] = ['Produce', 'Dairy', 'Bakery', 'Pantry', 'Frozen', 'Household'];
  return order.map((aisle) => ({ aisle, items: items.filter((i) => i.aisle === aisle) })).filter((g) => g.items.length > 0);
}
export function aisleForName(name: string): Aisle {
  const n = name.toLowerCase();
  if (/(milk|egg|cheese|butter|yogurt|cream|bacon)/.test(n)) return 'Dairy';
  if (/(bread|tortilla|bun|bagel|crouton|muffin)/.test(n)) return 'Bakery';
  if (/(ice cream|frozen|pizza|peas)/.test(n)) return 'Frozen';
  if (/(soap|detergent|towel|trash|sponge|spray|cleaner|tissue)/.test(n)) return 'Household';
  if (/(rice|pasta|oil|salsa|seasoning|coffee|syrup|mix|flour|sugar|can)/.test(n)) return 'Pantry';
  return 'Produce';
}
export function priceForName(name: string): number {
  const known: Record<string, number> = { milk: 3.89, eggs: 3.19, bread: 2.49, cheese: 3.29, coffee: 8.99, rice: 3.59, pasta: 1.49 };
  const n = name.toLowerCase();
  for (const k of Object.keys(known)) if (n.includes(k)) return known[k];
  return 2.99;
}
