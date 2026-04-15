# Design Brief

## Direction

श्री राधा — A sacred japa counter embodying devotional spirituality through warm, traditional Sanatani aesthetic. Full-screen tap interface with Devanagari numerals for seamless meditative practice.

## Tone

Devotional minimalism with warm earth tones — peaceful, pure (सात्विक), and intentionally light to support meditative focus without digital harshness.

## Differentiation

Devanagari numeral display in Space Grotesk weight transforms the counter from generic to sacred ritual — every tap feels like holding a mala bead.

## Color Palette

| Token       | OKLCH           | Role                       |
| ----------- | --------------- | -------------------------- |
| background  | 0.96 0.02 70    | Warm cream base             |
| foreground  | 0.20 0 0        | Deep charcoal text          |
| card        | 0.98 0.01 70    | Bright warm surfaces        |
| primary     | 0.58 0.22 35    | Saffron-orange (active)     |
| secondary   | 0.72 0.15 65    | Warm gold (highlights)      |
| accent      | 0.65 0.16 15    | Lotus pink (devotional)     |
| muted       | 0.88 0.04 70    | Warm taupe (subtle)         |
| destructive | 0.55 0.18 20    | Warm red (warnings)         |

## Typography

- Display: Space Grotesk — Devanagari numerals, section headers, saffron-colored for emphasis
- Body: DM Sans — UI labels, team names, body text in warm charcoal
- Mono: Geist Mono — technical counters if needed
- Scale: hero `text-8xl font-bold`, h2 `text-5xl font-bold`, label `text-sm uppercase`, body `text-base`

## Elevation & Depth

Warm subtle shadows (saffron-tinted at 8–10% opacity) create elevation without harshness. Card backgrounds shift from cream to near-white. No dark mode — light warmth throughout.

## Structural Zones

| Zone        | Background  | Border           | Notes                                    |
| ----------- | ----------- | ---------------- | ---------------------------------------- |
| Header      | card        | border (bottom)  | App title "श्री राधा" in display font    |
| Counter     | background  | —                | Full-screen tap zone, large numerals     |
| Leaderboard | muted/40    | —                | Card rows for team members, alternating  |
| Navigation  | card        | border (top)     | Tab navigation, saffron active indicator |

## Spacing & Rhythm

24px section gaps, 16px card padding, 8px micro-spacing. Counter area dominates 60% viewport height. Team leaderboard uses compact 48px rows with consistent icon-label spacing.

## Component Patterns

- Buttons: soft rounded (8px), saffron background, hover lightens via opacity 0.9, active via primary-dark
- Cards: 8px radius, warm card background, subtle border, warm shadow
- Badges: 12px padding, secondary background, saffron text for highlighting
- Counter: Display-font numerals in primary, large scale, responsive scaling

## Motion

- Entrance: fade-in with 200ms ease-out, staggered for leaderboard rows
- Hover: opacity shift 0.85 → 1.0 on buttons and team rows
- Decorative: gentle float animation (2.5s cycle) on counter highlight, warm pulse on active counter

## Constraints

- Warm light mode only — no dark mode
- Devanagari numerals in display font for counter (not Latin numerals)
- Saffron-orange as primary action color throughout
- Maximum 3 core colors: saffron, gold, lotus pink
- Shadow tints align with saffron for warmth consistency

## Signature Detail

Devanagari numerals displayed at 8xl scale in Space Grotesk creates sacred minimalism — honoring traditional spirituality through modern typography weight and spacing.
