import type { ShopItem } from './types';
/** Seeded demo shopping list, clearly labelled DEMO in the app and clearable in Settings. */
export function seedItems(): ShopItem[] {
  return [
    { id: 'demo-1', name: 'Bananas', aisle: 'Produce', qty: 1, unit: 'bunch', price: 1.89, done: false, isDemo: true },
    { id: 'demo-2', name: 'Tomatoes', aisle: 'Produce', qty: 1, unit: 'lb', price: 2.49, done: false, isDemo: true },
    { id: 'demo-3', name: 'Milk', aisle: 'Dairy', qty: 1, unit: 'gallon', price: 3.89, done: false, isDemo: true },
    { id: 'demo-4', name: 'Eggs (dozen)', aisle: 'Dairy', qty: 1, unit: 'box', price: 3.19, done: true, isDemo: true },
    { id: 'demo-5', name: 'Sandwich bread', aisle: 'Bakery', qty: 1, unit: 'loaf', price: 2.49, done: false, isDemo: true },
    { id: 'demo-6', name: 'Rice', aisle: 'Pantry', qty: 1, unit: 'bag', price: 3.59, done: false, isDemo: true },
    { id: 'demo-7', name: 'Vanilla ice cream', aisle: 'Frozen', qty: 1, unit: 'tub', price: 4.49, done: false, isDemo: true },
    { id: 'demo-8', name: 'Paper towels', aisle: 'Household', qty: 1, unit: 'pack', price: 5.49, done: false, isDemo: true },
  ];
}
