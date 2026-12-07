# ListWise — Design

## Identity (distinct, written before coding)

**"Aisle lanes."** Home is a vertical stack of aisle lanes — Produce, Dairy, Bakery, Pantry, Frozen, Household — each lane a horizontal scroll of item chips, in the order a store lays them out. Shopping the list feels like walking the store.

- **Layout structure:** lane stack home; aisle grid for the Aisles tab; a single form column for Build and Add; full card detail for an item.
- **Navigation:** flat bottom tab bar in solid ink navy with labelled tabs (List, Aisles, Build, Settings) and a tangerine active pill. NOT a floating glass pill, NOT a hub grid.
- **Hero:** typographic data hero — the words "Estimated total" in quiet caps over a huge Manrope 800 total number, with a still-to-go line. No photo hero, no card stack.
- **Card shapes:** 24px radius white cards and item chips on cool paper; lanes separated by whitespace, not boxes.
- **Display font:** Manrope 700/800 via @expo-google-fonts/manrope.
- **Palette:** ink navy #1B2A4A (primary, tab bar, headings), vivid tangerine #FF7A1A (accent, primary CTA gradient to #E05E00, active tab pill), cool paper ground #F4F6FA, ink soft #44506B, line rgba(27,42,74,0.12). One accent used with discipline.
- **Refresh motif:** a shopping basket filling with items — the basket mark in the header fills and gently scales while refreshing; native pull-to-refresh uses the same screen, web uses the header basket button.

## Distinctness vs the previous app (CareBridge)

| | CareBridge (#23) | ListWise (#24) |
|---|---|---|
| Palette | deep plum #5B2A86 + peach on lavender mist | ink navy #1B2A4A + tangerine on cool paper |
| Display font | Montserrat | Manrope |
| Home | hub grid, card-stack hero | aisle lane stack, data hero |
| Navigation | NO bottom tab bar (hub grid + chip row) | flat solid navy bottom tab bar, labelled, tangerine pill |
| Refresh | care circle ring closing | basket filling with items |

Two consecutive apps share no home structure, no navigation chrome, and no display font. Pass.

## Tokens

- Colors, type scale, spacing (8pt), radii (cards 24, sheets 36, pills full round, inputs 22) and shadows live in `lib/theme.ts` only.
- Buttons: primary = tangerine gradient pill with glow shadow and glass edge; secondary = soft navy frosted pill. Every tappable element springs to about 0.95 on press with a light haptic on primary actions; chips pop when selected; loading shows bouncing dots, never a frozen button.
- Glass: two-layer frosted cards (outer view carries background and shadow, inner overflow-hidden view clips the blur layer) so Android never paints a hard white plate.

## Screen inventory (full flow)

1. **Welcome** — basket mark, headline, Continue with Google / Create account (name, email, password, confirm with match check) / Log in + Forgot password / Continue without an account (per visit guest).
2. **List (home)** — data hero (estimated total, still to go, DEMO badge), basket refresh, aisle lanes with item chips (tap = detail, long press = tick off), empty state, Add an item CTA.
3. **Aisles** — one card per aisle with count, subtotal and first items; grid widens on tablets and desktop.
4. **Build** — description field, people chips, example chips, bouncing dots while building, result card grouped list with DEMO or LIVE AI badge, Add all to my list with in-place confirmation.
5. **Add item** — name, aisle chips (auto-guessed from the name), quantity, estimated price; confirmation shown in place and the form resets fresh.
6. **Item detail** (`/item/[id]`) — big line price, aisle, quantity, status, tick off / put back, remove; friendly missing-item state.
7. **Settings** — profile (picture, display name, email and sign-in method, password reset, sign out) or guest account card; demo data clear; history with one tap reuse and clear history; help and about.
8. **Help** — how it works, prices disclaimer, DEMO meaning, privacy, fresh selections vs saved history.

## Transition and animation plan

- Stack screens slide from the right; tab switches are instant with the tangerine pill moving to the active tab.
- Item chips and cards spring-press to 0.95 with overshoot settle; chips pop to 1.12 when selected.
- Build results arrive in one card that settles with a spring; the Add all confirmation appears in place (never a silent off-screen change).
- Refresh: basket fills (items appear, basket scales) while the list reloads, then content settles.
- Splash: basket mark on cool paper.

## Responsive plan

Breakpoints from `useResponsive` in `lib/theme.ts`: under 600 single column lanes; 600 to 840 wider content cap; 840 to 1280 two-pane capable with the aisle grid at 2 to 3 columns; 1280 and up a centred 1120 shell. Tap targets are at least 44px, no horizontal page scrolling (lanes scroll inside themselves), no fixed phone-only layouts. Widths to check on the live build: 360, 390, 430, 600, 840, 1024, 1440.

## Per-screen quality + distinctness scores (honest self-check)

| Screen | Quality | Distinctness vs CareBridge | Notes |
|---|---|---|---|
| Welcome | 88% | 90% | Same standard accounts pattern (shared by rule), new mark, palette and headline |
| List (home) | 90% | 95% | Lane stack + data hero share nothing with the hub grid + card stack |
| Aisles | 88% | 92% | Store-order grid with big counts |
| Build | 90% | 92% | Description-first builder, people chips, grouped result |
| Add item | 86% | 88% | Form pattern is standard; aisle guessing is ListWise-specific |
| Item detail | 86% | 88% | Big price typography carries it |
| Settings | 85% | 85% | Standard accounts pattern by rule; history reuse is app-specific |
| Help | 85% | 85% | Plain Q and A cards in the app palette |

Premium check against the shared rules: bold display type as an element (hero total, screen titles) ✓; one strong theme color with discipline (tangerine) on a clean light surface (cool paper) ✓; everything rounded (24px cards, full pill buttons and chips) ✓; generous whitespace, few elements per screen ✓; recurring pill micro-components (people chips, aisle chips, price in item chips) ✓; big bold key numbers with small quiet labels (hero total, aisle counts) ✓; layered cards with soft shadows ✓; glass used as a surface treatment, not identical chrome ✓.
