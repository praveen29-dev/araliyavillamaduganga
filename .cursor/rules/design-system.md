---
description: YALA SAFARI BY DINETH complete design system — colors, typography, spacing, grid, components, patterns, principles. Reference this for ALL UI work.
alwaysApply: true
---

# Yala Safari by Dineth — Design System v1.0

Apple HIG-inspired luxury wildlife travel design system for Sri Lanka's most refined safari platform. Crafted for elegance, trust, and aspirational conversion — optimized for international luxury travelers, returning premium clients, and internal operations staff.

---

## Design Principles

1. **Elegance Through Restraint** — Every element must justify its presence against a standard of refinement, not completeness. Luxury is defined by what is removed, not added. If a UI decision does not serve the guest's imagination, booking confidence, or sense of exclusivity — remove it. White space is not empty; it is the silence between notes that makes the music. Decoration is always a cost. The design must feel like a five-star property: nothing is excessive, nothing is missing.

2. **Experience Before Transaction** — The traveler's imagination must be captured before their wallet is addressed. Lead with wildlife, wilderness, and wonder. Every page must first transport the guest to the edge of the jungle before presenting a price or form field. The sequence is non-negotiable: aspiration → narrative → social proof → logistics → price. A price that appears too early is a price that ends the conversation. Let emotional commitment precede financial commitment.

3. **Confidence Builds Conversion** — Anxiety kills bookings. Parents and travelers are placing extraordinary trust in Yala Safari by Dineth — entrusting their safety, their family's experience, and significant investment. Every visual decision — verified naturalist badges, guest review authenticity, transparent cancellation policy near every CTA, clear booking references — must communicate: this platform is safe, expert, and irreplaceable. Trust signals are not optional features; they are the product's core value expressed visually.

---

## Color System

### Primary Palette

| Token                      | Hex       | RGB                  | HSL               | Usage                                                          |
|----------------------------|-----------|----------------------|-------------------|----------------------------------------------------------------|
| `--color-forest-deep`      | `#1A2218` | rgb(26, 34, 24)      | hsl(108, 17%, 11%)| Global navigation, hero sections, high-authority text, sidebar |
| `--color-forest-mid`       | `#2D3E2A` | rgb(45, 62, 42)      | hsl(110, 19%, 20%)| Primary CTAs, active states, links, focus indicators           |
| `--color-forest-light`     | `#3D5438` | rgb(61, 84, 56)      | hsl(112, 20%, 27%)| Secondary elements, active nav, step indicators                |
| `--color-forest-hover`     | `#243320` | rgb(36, 51, 32)      | hsl(110, 23%, 16%)| Button hover state (darken ~15%)                               |
| `--color-forest-faint`     | `#EEF2EC` | rgb(238, 242, 236)   | hsl(108, 15%, 94%)| Highlight fills, hover fills, selected backgrounds             |
| `--color-earth-dark`       | `#3B2E1E` | rgb(59, 46, 30)      | hsl(32, 33%, 17%) | Deep earth, body text anchor, itinerary dark elements          |
| `--color-earth-mid`        | `#6B4E30` | rgb(107, 78, 48)     | hsl(30, 38%, 30%) | Secondary text, section subheadings, warm accents              |
| `--color-earth-light`      | `#9B7553` | rgb(155, 117, 83)    | hsl(30, 30%, 46%) | Tertiary accents, decorative borders, caption context          |
| `--color-stone-dark`       | `#4A4236` | rgb(74, 66, 54)      | hsl(33, 16%, 25%) | Body text default                                              |
| `--color-stone-mid`        | `#8A7E72` | rgb(138, 126, 114)   | hsl(30, 10%, 49%) | Secondary text, captions, muted labels                         |
| `--color-stone-light`      | `#C4B9AE` | rgb(196, 185, 174)   | hsl(30, 13%, 72%) | Borders, card edges, decorative rules                          |
| `--color-stone-pale`       | `#EDE7DF` | rgb(237, 231, 223)   | hsl(32, 23%, 90%) | Subtle borders, inactive states, dividers                      |
| `--color-ivory`            | `#F7F3EE` | rgb(247, 243, 238)   | hsl(35, 40%, 95%) | Primary page background (90% of surfaces). Warm white.         |
| `--color-gold`             | `#C9A84C` | rgb(201, 168, 76)    | hsl(40, 52%, 54%) | Luxury accent — section labels, featured CTAs, premium badges  |
| `--color-gold-hover`       | `#B8962E` | rgb(184, 150, 46)    | hsl(39, 60%, 45%) | Gold button hover state                                        |
| `--color-gold-warm`        | `#D4A853` | rgb(212, 168, 83)    | hsl(38, 56%, 58%) | Warm gold variant for hover fills, star ratings                |
| `--color-gold-pale`        | `#EDD99A` | rgb(237, 217, 154)   | hsl(43, 70%, 77%) | Gold faint fills, testimonial highlights, dark-mode text       |
| `--color-gold-faint`       | `#F8F0D8` | rgb(248, 240, 216)   | hsl(43, 75%, 91%) | Gold tinted backgrounds, callout fills                         |
| `--color-surface-base`     | `#FFFFFF` | rgb(255, 255, 255)   | hsl(0, 0%, 100%)  | Card backgrounds, modal surfaces, elevated areas               |
| `--color-copper`           | `#B5622A` | rgb(181, 98, 42)     | hsl(24, 62%, 44%) | Bestseller badge, warm CTA variant                             |
| `--color-sky-deep`         | `#1B3A5C` | rgb(27, 58, 92)      | hsl(212, 55%, 23%)| Info states, waterhole/coastal destination accents             |

### Semantic Colors

| Token        | Foreground | Background | Border     | WCAG      | Use Case                                             |
|--------------|------------|------------|------------|-----------|------------------------------------------------------|
| Success      | `#1A4A1A`  | `#EEF7EE`  | `#A8D4A8`  | AA        | Booking confirmed, session scheduled, verified badge |
| Warning      | `#5C3A08`  | `#FBF7EC`  | `#E8C96A`  | AA        | Limited slots, expiring offer, last spots remaining  |
| Error        | `#5E1A1A`  | `#FCF0F0`  | `#E8A8A8`  | AA        | Payment failed, form error, invalid input            |
| Info         | `#0E2E45`  | `#EEF4FB`  | `#A8C4E0`  | AA        | Travel updates, park notices, system announcements   |

### Dark Mode Surface Hierarchy

| Level | Token                    | Hex       | Usage                         |
|-------|--------------------------|-----------|-------------------------------|
| 0     | `--dark-bg`              | `#080E08` | Base background               |
| 1     | `--dark-surface-1`       | `#111A10` | Primary surface               |
| 2     | `--dark-surface-2`       | `#1A2218` | Card surface (Forest Deep)    |
| 3     | `--dark-surface-3`       | `#2D3E2A` | Modal / Dropdown (Forest Mid) |
| 4     | `--dark-surface-4`       | `#3D5438` | Tooltip / Overlay             |
| Text  | `--dark-text-primary`    | `#F7F3EE` | Primary text (Ivory)          |
| Text  | `--dark-text-secondary`  | `#C4B9AE` | Secondary text (Stone Light)  |
| Text  | `--dark-text-gold`       | `#EDD99A` | Gold accent text (Gold Pale)  |

### WCAG Accessibility Ratings

| Combination                           | Ratio  | Rating |
|---------------------------------------|--------|--------|
| Forest Deep (#1A2218) on Ivory        | 16.2:1 | AAA    |
| Forest Mid (#2D3E2A) on Ivory         | 10.8:1 | AAA    |
| Forest Mid (#2D3E2A) on White         | 12.1:1 | AAA    |
| Stone Dark (#4A4236) on Ivory         | 8.4:1  | AAA    |
| Stone Mid (#8A7E72) on White          | 4.6:1  | AA     |
| Gold (#C9A84C) on Forest Deep         | 7.2:1  | AAA    |
| Gold (#C9A84C) on Obsidian            | 8.9:1  | AAA    |
| Gold (#C9A84C) on White               | 2.4:1  | — (large text / decorative only) |
| Ivory (#F7F3EE) on Forest Deep        | 16.2:1 | AAA    |
| Stone Light (#C4B9AE) on Forest Deep  | 5.1:1  | AA     |

### Color Rules

- **Ivory (`#F7F3EE`) is the dominant surface.** Never use pure `#FFFFFF` as a page background. White is reserved for elevated card and modal surfaces only. The warm ivory base communicates warmth, heritage, and refinement — qualities central to the Yala Safari brand.
- **Gold (`#C9A84C`) — maximum one featured use per viewport section.** Reserved for: the single highest-luxury-priority accent per screen section, section eyebrow labels, featured CTA buttons, premium badges. Never use gold as a background color or for body text.
- **Forest Mid (`#2D3E2A`) is the primary CTA color.** One per section. Never render two Forest Mid buttons at equal weight in the same section. Supporting actions must use Secondary (outlined) or Ghost variants.
- **Forest Deep (`#1A2218`) is for authority contexts only.** Navigation, hero sections, footer, sidebar. Never apply to secondary UI elements or card interiors.
- **Always pair color with icon + text label.** Never convey meaning through color alone (WCAG 1.4.1). Success = forest green + ✓ icon + text. Warning = amber + ! icon + text. Error = warm red + ✕ icon + text.
- **Warm ivory backgrounds dominate content pages.** Destination pages, booking forms, itinerary views, package detail — always Ivory or White to create the refined editorial atmosphere of a luxury safari journal.
- **No loud tourism colors.** Never use saturated coral, electric teal, or neon accent colors. The palette is drawn entirely from the natural landscape of Yala — no artificial hues.

---

## Typography

### Font Families

| Token            | Stack                                                        | Usage                                                  |
|------------------|--------------------------------------------------------------|--------------------------------------------------------|
| `--font-display` | `'Cormorant Garamond', 'Playfair Display', Georgia, serif`   | Hero headlines, destination names, editorial moments   |
| `--font-body`    | `'DM Sans', system-ui, -apple-system, sans-serif`            | Body copy, UI labels, forms, navigation, all functional text |
| `--font-mono`    | `'DM Mono', 'Courier New', monospace`                        | Booking references, price codes, technical metadata    |

### Type Scale (Desktop → Tablet → Mobile)

| Style        | Desktop | Tablet | Mobile | Font             | Weight | Tracking  | Leading |
|--------------|---------|--------|--------|------------------|--------|-----------|---------|
| Display      | 72px    | 52px   | 40px   | Cormorant Gar.   | 300    | -0.02em   | 1.1     |
| H1 Headline  | 48px    | 36px   | 28px   | Cormorant Gar.   | 500    | -0.015em  | 1.15    |
| H2 Title     | 32px    | 26px   | 22px   | DM Sans          | 600    | -0.01em   | 1.25    |
| H3 Section   | 24px    | 20px   | 18px   | DM Sans          | 600    | -0.005em  | 1.35    |
| H4           | 20px    | 17px   | 16px   | DM Sans          | 500    | 0         | 1.4     |
| Body Large   | 18px    | 17px   | 16px   | DM Sans          | 400    | 0         | 1.75    |
| Body         | 15px    | 15px   | 14px   | DM Sans          | 400    | 0         | 1.7     |
| Callout      | 18px    | 17px   | 16px   | Cormorant Gar. Italic | 400 | 0.01em  | 1.55    |
| Footnote     | 13px    | 12px   | 12px   | DM Sans          | 400    | 0         | 1.55    |
| Caption      | 12px    | 11px   | 11px   | DM Sans          | 400    | 0.02em    | 1.5     |
| UI Micro     | 11px    | 10px   | 10px   | DM Sans          | 500    | 0.08em    | — (uppercase) |

### Typography Rules

- **Cormorant Garamond is exclusively for display text (22px+).** At smaller sizes its elegance collapses into illegibility. Use DM Sans for all body copy, UI labels, form fields, navigation, captions, and functional text regardless of the emotional context.
- **Eyebrow/label text:** DM Sans 500, 11px, `letter-spacing: 0.08em`, `text-transform: uppercase`. Color: `--color-gold` for luxury brand contexts, `--color-stone-mid` for neutral contexts.
- **Callout text (guest quotes, editorial pull-quotes):** Cormorant Garamond Italic at 18–22px. Color: `--color-earth-mid`. Used exclusively for testimonials and section callout blocks.
- **Secondary/muted text color:** `--color-stone-mid` (#8A7E72) or `--color-stone-light` (#C4B9AE).
- **Italic Cormorant Garamond** is reserved for hero titles where the emphasized word (`em` tag) carries the emotional payload — e.g., *"Where the leopard meets the horizon."*
- **Never introduce a third font family.** Cormorant Garamond (editorial aspiration) + DM Sans (operational clarity) is a complete, intentional pairing that covers every typographic scenario on the platform.
- **Price typography:** DM Sans 300, large size (36–44px), `letter-spacing: -0.03em`. Refined understatement communicates that price is a detail, not the headline.

---

## Spacing System (8px base)

| Token        | Value  | Usage                                                              |
|--------------|--------|--------------------------------------------------------------------|
| `--space-1`  | 4px    | Icon gaps, indicator dots, badge internal padding, divider gaps    |
| `--space-2`  | 8px    | Label margins, tag padding, tight component pairs                  |
| `--space-3`  | 12px   | Input padding (vertical), list items, form field gaps              |
| `--space-4`  | 16px   | Component padding (default), card gaps, grid gutters               |
| `--space-6`  | 24px   | Card body padding, section sub-elements, nav link spacing          |
| `--space-8`  | 32px   | Card body padding (large), modal internal padding                  |
| `--space-12` | 48px   | Section internal spacing, form group gaps                          |
| `--space-16` | 64px   | Page section padding, major content transitions                    |
| `--space-24` | 96px   | Hero sections, above-fold breathing room, editorial section gaps   |
| `--space-32` | 128px  | Full-page section gaps, immersive hero margins, luxury whitespace  |

**Rule:** Use `--space-16` (64px) minimum between major page sections. Luxury breathes — generous vertical rhythm communicates premium quality and separates the Yala Safari experience from mass-market booking platforms. Never compress sections to pack more above the fold. The white space *is* the brand.

---

## Layout Grid

| Breakpoint | Viewport   | Columns | Gutter | Margin | Max Width |
|------------|------------|---------|--------|--------|-----------|
| xs         | ≤ 375px    | 4       | 16px   | 20px   | 100%      |
| sm         | ≤ 640px    | 4       | 16px   | 24px   | 100%      |
| md         | ≤ 768px    | 8       | 16px   | 32px   | 100%      |
| lg         | ≤ 1024px   | 12      | 24px   | 48px   | 100%      |
| xl         | ≤ 1280px   | 12      | 24px   | 64px   | 1280px    |
| 2xl        | ≥ 1440px   | 12      | 32px   | 80px   | 1440px    |

Content max-width: `1200px`. Page max-width: `1440px`.

**Safe areas (mobile):** Apply `padding-bottom: env(safe-area-inset-bottom)` on sticky booking bars and bottom inquiry strips. Respect `env(safe-area-inset-top)` on full-bleed hero sections. Critical for iOS guests accessing the platform on notched devices.

---

## Border Radius

| Token           | Value   | Usage                                                      |
|-----------------|---------|------------------------------------------------------------|
| `--radius-xs`   | 2px     | Subtle rounding, loading bar fills, progress fills         |
| `--radius-sm`   | 4px     | Tags, small badges, calendar day cells                     |
| `--radius-md`   | 6px     | Buttons, form inputs, select fields                        |
| `--radius-lg`   | 10px    | Alerts, step circles, availability chips                   |
| `--radius-xl`   | 12px    | Cards, package cards, destination cards, modals            |
| `--radius-2xl`  | 20px    | Large hero booking bar, pricing cards, featured containers |
| `--radius-full` | 9999px  | Badges, pills, avatar circles, language toggles, stat pills|

---

## Elevation (Box Shadows)

| Token               | Value                                                                         | Usage                               |
|---------------------|-------------------------------------------------------------------------------|-------------------------------------|
| `--shadow-sm`       | `0 1px 3px rgba(26,34,24,.10), 0 1px 2px rgba(26,34,24,.06)`                 | Cards at rest                       |
| `--shadow-md`       | `0 4px 12px rgba(26,34,24,.12), 0 2px 4px rgba(26,34,24,.07)`                | Hover cards, date picker, dropdowns |
| `--shadow-lg`       | `0 12px 32px rgba(26,34,24,.14), 0 4px 8px rgba(26,34,24,.08)`               | Elevated cards, toast notifications |
| `--shadow-xl`       | `0 24px 64px rgba(26,34,24,.16), 0 8px 16px rgba(26,34,24,.09)`              | Modals, booking bar, hero overlay   |
| `--shadow-gold`     | `0 4px 20px rgba(201,168,76,.30)`                                             | Gold CTA hover glow, featured badge |
| `--shadow-forest`   | `0 4px 16px rgba(45,62,42,.35)`                                               | Primary CTA hover glow              |

---

## Motion

| Token           | Value  | Usage                                           |
|-----------------|--------|-------------------------------------------------|
| `--dur-instant` | 80ms   | Micro-interactions, badge state, dot pulses     |
| `--dur-fast`    | 150ms  | Hover, focus states, button active              |
| `--dur-normal`  | 250ms  | Card transitions, nav toggles, input focus      |
| `--dur-slow`    | 400ms  | Accordion expand/collapse, mega menu            |
| `--dur-enter`   | 600ms  | Toast entrance, booking confirmation reveal     |
| `--dur-hero`    | 900ms  | Hero image transition, page-level reveals       |

**Easing curves:**
- `--ease-out`: `cubic-bezier(0.16, 1, 0.3, 1)` — standard exit, all card/hover transitions
- `--ease-in-out`: `cubic-bezier(0.4, 0, 0.2, 1)` — standard bidirectional transition
- `--ease-spring`: `cubic-bezier(0.34, 1.56, 0.64, 1)` — booking success bounce, toggle spring, confirmation pop
- `--ease-editorial`: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — hero text reveal, editorial section entrances

**Rule:** Always respect `prefers-reduced-motion: reduce` — disable all non-essential transitions and animations. Critical for accessibility. Retain only opacity fades (≤ 200ms) for users with vestibular disorders.

---

## Components

### Buttons

**Base:** `display: inline-flex`, `align-items: center`, `gap: 8px`, `justify-content: center`, `border-radius: --radius-md`, `font-family: DM Sans`, `font-size: 14px`, `font-weight: 500`, `letter-spacing: 0.01em`. Active state: `transform: scale(0.97)`. Focus: `outline: 3px solid rgba(45,62,42,0.35); outline-offset: 2px`.

| Variant       | Background             | Color                  | Border                           | Usage                                           |
|---------------|------------------------|------------------------|----------------------------------|-------------------------------------------------|
| Primary       | `--color-forest-mid`   | `#F7F3EE` (Ivory)      | none                             | Single highest-priority CTA per section         |
| Gold          | `--color-gold`         | `--color-earth-dark`   | none                             | Exclusive / featured / luxury-tier actions      |
| Secondary     | `transparent`          | `--color-forest-mid`   | `1.5px solid --color-forest-mid` | Supporting actions — View Itinerary, Browse     |
| Ghost         | `transparent`          | `--color-stone-dark`   | `1.5px solid --color-stone-pale` | Tertiary — Cancel, Skip, Back                   |
| Destructive   | `#FCF0F0`              | `#5E1A1A`              | none                             | Irreversible — Cancel Booking, Remove Guest     |
| Deep          | `--color-forest-deep`  | `#F7F3EE` (Ivory)      | none                             | Hero dark context, footer, sidebar              |

**Sizes:** `btn-sm` (12px, 8px 16px), default (14px, 12px 24px), `btn-lg` (16px, 14px 28px), `btn-xl` (17px, 16px 36px, radius-lg), `btn-icon` (40×40px, radius-md).

**States:** Disabled → `opacity: 0.4; cursor: not-allowed; pointer-events: none`. Loading → spinning border pseudo-element (forest-mid color), `pointer-events: none`. Primary hover → `--color-forest-hover` + `box-shadow: --shadow-forest`. Gold hover → `--color-gold-hover` + `box-shadow: --shadow-gold`.

**CTA Hierarchy Rule:** Maximum ONE Primary or Gold button per screen section. Supporting actions must use Secondary or Ghost. Never render two Primary buttons side by side. The Gold button supersedes Primary in luxury-tier contexts — do not use both simultaneously in the same content block.

### Cards

#### Destination Card
- `border-radius: --radius-xl`, `background: --color-surface-base`, `border: 0.5px solid --color-stone-pale`, `box-shadow: --shadow-sm`.
- Hover: `box-shadow: --shadow-lg; transform: translateY(-4px); border-color: --color-stone-light`. Transition: 300ms ease-out.
- Image container: 200px height, `overflow: hidden`, `border-radius: --radius-xl --radius-xl 0 0`. Uses CSS gradient overlay for text legibility.
- Destination name: Cormorant Garamond 20px/500, `--color-forest-deep`.
- Sub-label (duration, park name): DM Sans 12px/400, `--color-stone-mid`, `letter-spacing: 0.03em`.
- Star rating row: gold stars (`--color-gold-warm`) + numeric value + review count in `--color-stone-mid`.
- Badges: pill shape, 10px/600, `letter-spacing: 0.06em`, uppercase — Luxury (gold-faint bg, gold text), Exclusive (forest-deep bg, ivory text), Bestseller (copper bg, white text), Limited (error bg, error text + pulsing dot).
- Footer: price left (11px stone-mid label + Cormorant 22px/300 forest-mid value), primary or gold CTA right (btn-sm).
- Limited slots badge: pulsing dot (1.5s pulse animation) + warning amber badge — displayed when ≤ 3 spots remain.

#### Package Card
- Same structural base as Destination Card.
- Header: full-width gradient-overlay image. Overlay: `linear-gradient(to bottom, transparent 40%, rgba(26,34,24,0.85) 100%)`.
- Package title sits over image in Cormorant Garamond 22px, Ivory.
- Body: includes duration row, highlights list (3 key inclusions, gold dot separators), and pricing block.
- Comparison badge: `transform: scale(1.03)` on featured card, `box-shadow: --shadow-xl`, gold border `1.5px solid --color-gold`.

#### Review Card
- White bg, stone-pale border, radius-xl, `padding: --space-8`.
- Reviewer row: 44×44px avatar circle (gold-faint bg, earth-mid Cormorant initials, 20px/500) + name (14px/600, stone-dark) + origin + date (12px, stone-mid) + gold stars right-aligned.
- Opening quotation mark: Cormorant Garamond 48px, gold-pale color, float left, negative line-height.
- Quote body: 14px/400, stone-dark, italic, line-height 1.7.

#### Booking Summary Card
- White bg, stone-pale border, radius-xl. Used in confirmation and guest dashboard.
- Package name: Cormorant Garamond 24px/500, forest-deep.
- Tutor equivalent (Naturalist Guide): 14px/500, stone-dark.
- Date, duration, guests: 14px, stone-mid. Status badge: top-right position.
- Booking reference: DM Mono 12px, stone-mid, `letter-spacing: 0.04em`.

#### Naturalist/Guide Card
- `border-radius: --radius-xl`, white bg, stone-pale border, shadow-sm.
- Hover: shadow-lg + translateY(-3px) + border-color stone-light. 250ms ease-out.
- Avatar: 72×72px circle, gold-faint bg, Cormorant 28px forest-mid initials, `border: 2px solid --color-gold-pale`.
- Guide name: DM Sans 16px/600, forest-deep.
- Specialization: 13px/500, gold, `letter-spacing: 0.04em`.
- Credential badges: Verified Expert, Senior Naturalist, Photography Specialist — same badge system as Destination Card.
- Rating row + experience years.
- Footer: experience label + Inquire CTA (btn-secondary btn-sm).

### Forms

**Input:** `padding: 12px 16px`, `font-family: DM Sans`, `font-size: 14px`, `background: --color-surface-base`, `border: 0.5px solid --color-stone-light`, `border-radius: --radius-md`.
- Placeholder color: `--color-stone-mid`.
- Hover: border `--color-stone-mid`.
- Focus: border `--color-forest-mid` + `box-shadow: 0 0 0 3px rgba(45,62,42,0.10)`.
- Error: border `#8B2A2A` + `box-shadow: 0 0 0 3px rgba(139,42,42,0.10)`.
- Success: border `#3A6B3A`.
- Label: DM Sans 11px/500, `letter-spacing: 0.08em`, `text-transform: uppercase`, `color: --color-stone-dark`.
- Hint text: 12px `--color-stone-mid`. Error message: 12px error-color with ✕ icon.

**Select:** Same base as input + custom chevron SVG `background-image` at `right 14px center`, `color: --color-stone-mid`. `appearance: none`.

**Inquiry / Search Bar (hero-attached):** White bg, radius-xl, `padding: 16px 24px`, 3+1 column grid, `box-shadow: --shadow-xl`, stone-pale border.
- Fields divided by 0.5px stone-pale vertical rules. Field hover: ivory bg, radius-lg.
- First field (Destination / Park): borderless, transparent container. Label: 10px/500 uppercase, gold. Value: 15px/500, forest-deep when filled; stone-mid placeholder.
- Remaining fields: Date, Duration, Guests — same label/value pattern.
- Search / Inquire button: btn-gold appended full height. `padding: 0 28px`.
- Container receives `box-shadow: --shadow-xl` on focus-within for grouped focus state.

**Date Picker:** Ivory bg header with month/year nav arrows → 7-column day grid.
- Selected date: forest-deep bg, ivory text, border-radius 50%.
- In-range: `rgba(201,168,76,0.10)` fill.
- Check-in cell: left-rounded fill, forest-mid.
- Check-out cell: right-rounded fill, forest-mid.
- Disabled dates: `opacity: 0.3; cursor: not-allowed`.
- Today: gold underline or dot indicator.
- Day header: 10px/500 uppercase, stone-mid.

**Traveler / Guest Selector:** Bordered container with rows (Adults / Children / Infants label + age sublabel | −/count/+ controls). Counter buttons: 32×32px circle, stone-pale border, white bg, stone-dark icon. Count: 15px/600. Container border: 0.5px stone-light, radius-xl, padding 16px.

**Duration Selector (Days/Nights):** Pill button group — 2 Days / 3 Days / 4 Days / 5+ Days. Selected: btn-primary. Unselected: btn-ghost. Group shares an ivory-border container, radius-full.

**Language / Currency Selector:** Pill toggle group — inline flex, stone-pale bg container, radius-full. Active option: white bg, forest-mid text, shadow-sm. Inactive: stone-mid text. Transition: 150ms.

**Toggle Switch:** 48×28px track (stone-pale bg off → forest-mid bg on, 250ms spring). Thumb: 22×22px white circle, 2px inset. Focus: `outline: 3px solid rgba(45,62,42,0.35)` on track. Label: 13px DM Sans, stone-dark.

### Feedback & Alerts

**Alert:** `border-radius: --radius-lg`, `padding: 16px 20px`, flex row with icon (20px, stroke only) + content (title 14px/600 + description 13px/400, line-height 1.55).
- Left accent border: 3px solid (semantic color foreground value), `border-radius: 0`.
- Background and border from semantic color table above.
- Success: forest-green icon + `#1A4A1A` title. Booking confirmed, availability secured.
- Warning: amber icon + `#5C3A08` title. Limited spots, closing date approaching.
- Error: warm-red icon + `#5E1A1A` title. Payment failed, date unavailable.
- Info: sky-deep icon + `#0E2E45` title. Park schedule updates, travel advisories.

**Toast:** `border-radius: 9999px` (pill) for single-line. `border-radius: --radius-xl` for multi-line. Background: forest-deep (`#1A2218`), text `#F7F3EE` (ivory), gold left-border accent strip, `box-shadow: --shadow-xl`, 13px/500 DM Sans. Entrance animation: `translateY(12px) scale(0.96)` → `translateY(0) scale(1)` over 600ms `--ease-out`. Max width 380px, top-right or bottom-right positioned.

**Badges:**
- `badge-luxury`: gold-faint bg, gold text — top-tier packages
- `badge-exclusive`: forest-deep bg, ivory text — private / fully bespoke
- `badge-bestseller`: copper bg, white text — high-booking volume
- `badge-verified`: success-light bg, success text — verified naturalist, verified review
- `badge-limited`: warning bg, warning text + 6px pulsing dot — last spots

**Limited Slot Badge:** Warning amber background + 6px pulsing dot animation + bold count text ("Only 2 Left"). Pulse: 1.5s infinite `opacity 1 → 0.5 → 1`, `scale 1 → 0.8 → 1`. Never suppress — visibility is a trust and urgency signal.

### Progress Steps (Booking Flow)

5 steps: Choose Package → Select Dates → Guest Details → Special Requests → Confirm & Pay.
- Circle: 28×28px, stone-pale border, white bg, 11px/600, stone-mid number.
- Active: gold-faint bg, gold border `1.5px`, forest-mid number, `box-shadow: 0 0 0 4px rgba(201,168,76,0.20)`.
- Done: forest-mid bg, ivory checkmark ✓.
- Connecting line: 0.5px stone-light (done segments → forest-mid). Transition: background 400ms.
- Labels: 10px/500 uppercase, stone-mid. Active label: forest-mid. Done label: stone-dark.

### Skeleton Loading

Shimmer animation: linear gradient sweep (`--color-stone-pale → --color-stone-light → --color-stone-pale`) over 200% background-size, 1.6s infinite. Lines: 12–14px height, radius-sm. Widths: `short` (40%), `medium` (65%), `long` (88%). Avatar skeleton: circle. Card image block: 200px height, radius-xl top corners. Animate only `background-position`. Always visible immediately on page load for async-fetched package cards, guide cards, and dashboard data.

### Navigation

**Global Header:** 72px height, white bg with `backdrop-filter: blur(20px)`, 0.5px stone-pale bottom border, sticky top-0. Transitions to ivory on scroll.
- Logo: Cormorant Garamond 18px/600, forest-mid + body weight `/by Dineth` in stone-mid/300. Leaf/paw mark icon: 36×36px forest-mid square, radius-md, optional.
- Nav links: 13px/500, stone-mid → forest-mid on hover. Active: forest-mid, 600 weight, gold bottom border 2px.
- Actions: Language/Currency pill (11px/500 uppercase, stone-pale border, radius-full) + Sign In (btn-ghost btn-sm) + Inquire Now (btn-primary btn-sm).
- Mega menu: triggered by "Destinations" link. White bg, radius-xl, shadow-xl. 3-column grid of destination entries (image + name + sub). Forest-deep divider at top. Closes on outside click or Escape.

**Breadcrumb:** Inline flex, 12px stone-mid links → stone-dark on hover, `›` separators stone-light. Active/current: stone-dark, 500 weight. `aria-label="Breadcrumb"` on nav element.

**Admin Dashboard Sidebar:** 260px fixed, forest-deep (`#1A2218`) background.
- Logo area: padding 24px, 0.5px rgba(white, 0.08) bottom border.
- Section headers: 10px/500 uppercase, rgba(247,243,238,0.3), `letter-spacing: 0.12em`.
- Nav items: 13px rgba(247,243,238,0.6) → ivory on hover. Hover bg: rgba(247,243,238,0.06). Active bg: rgba(201,168,76,0.20), ivory text, gold 2px left accent bar.
- Footer: 11px rgba(247,243,238,0.3), version number.

**Sticky Booking Bar (mobile):** Fixed bottom, white bg, safe-area padding, shadow-xl. Displays: price + Book Now (btn-primary full-width). Appears after hero section exits viewport.

### Footer

Forest-deep (`#1A2218`) background, radius-2xl (top corners only), padding `--space-16`.
- Top grid: `2fr 1fr 1fr 1fr`. Brand column: Cormorant Garamond 20px/400 name, italic, body 14px rgba(247,243,238,0.55) tagline + description.
- Column titles: 10px/500 uppercase, `--color-gold`, `letter-spacing: 0.10em`.
- Links: 13px rgba(247,243,238,0.6) → ivory on hover.
- Bottom divider: 0.5px rgba(white, 0.08).
- Bottom row: copyright 12px rgba(247,243,238,0.35) + language/currency selector + Trustpilot widget or trust badge.

### Stats Widget

4-column grid (2-column tablet, 1-column mobile). Stat card: white bg, stone-pale border, radius-xl, padding `--space-6`, centered text.
- Value: Cormorant Garamond 40px/300, forest-deep, `letter-spacing: -0.02em`.
- Change indicator: 12px/500, success or earth-mid.
- Label: 11px/500, stone-mid, `letter-spacing: 0.06em`, uppercase.

### Availability / Date Picker Tile

Day slot tile: min-width 140px, stone-pale border, radius-lg, padding 12px 16px, centered.
- Available default: white bg, stone-dark date label (11px/500 uppercase), forest-deep time (15px/600).
- Available hover: gold-faint bg, gold border.
- Selected: gold-faint bg, gold border 1.5px, gold date label, forest-deep time.
- Booked / Unavailable: ivory bg, stone-pale border, `opacity: 0.45; cursor: not-allowed`.
- Last slot: white bg + warning amber border + 11px/600 warning text below time ("Last Spot").

### Itinerary Timeline

Vertical timeline, 0.5px stone-light left line at `left: 20px`.
- Day circle: 40×40px, forest-light bg, ivory text 11px/600.
- Completed day: success bg, white checkmark.
- Content card: white bg, stone-pale border, radius-xl, padding `--space-6`.
- Day title: Cormorant Garamond 20px/500, forest-deep. Location: 11px uppercase, gold, `letter-spacing: 0.06em`. Description: 14px/400, stone-dark, line-height 1.65.

### Pricing Table

3-column grid (1-column mobile). Cards: white bg, 0.5px stone-pale border, radius-2xl, padding `--space-8`.
- Featured card: forest-deep bg, ivory text, gold badge at top ("Most Popular"), `transform: scale(1.03)`, `box-shadow: --shadow-xl`, 1.5px gold border.
- Tier label: 11px/500 uppercase, gold. Package name: Cormorant Garamond 28px/300, forest-deep. Price: DM Sans 44px/300, `letter-spacing: -0.03em`. Period: 13px, stone-mid (white 50% on featured).
- Feature list: 14px/400 with gold dot indicators, stone-pale row dividers.
- CTA: full-width (btn-secondary for entry / intensive tier; btn-gold for featured).

### FAQ / Accordion

`border: 0.5px solid --color-stone-pale`, `border-radius: --radius-xl`, overflow hidden.
- Trigger: Cormorant Garamond 18px/500, forest-deep, white bg, `padding: 20px 24px`. Hover: ivory bg.
- Chevron icon: 20×20px circle, stone-pale border, `›` → rotates 90° when open. 300ms ease-spring.
- Content: `max-height: 0` → auto transition at 400ms ease-out. Body: 14px/400, stone-dark, line-height 1.7. `padding: 0 24px 20px`.
- Multiple FAQs stacked: 8px gap, each item self-contained with own border.

### Hero Section

Forest-deep (`#1A2218`) or multi-layer gradient bg, radius-2xl, padding `96px 64px` (desktop), min-height 520px.
- Background: `linear-gradient(135deg, #1A2218 0%, #3B2E1E 45%, #4A4236 100%)` + radial gold glow overlay for atmosphere.
- Eyebrow: 11px/500 uppercase, `--color-gold`, `letter-spacing: 0.12em`.
- Title: `clamp(40px, 5.5vw, 60px)` Cormorant Garamond 300, ivory, with `em` in gold-pale italic.
- Subtitle: 16–18px DM Sans 400, rgba(247,243,238,0.65), max-width 560px.
- Actions: btn-xl gold (Reserve Your Safari) + btn-xl ghost ivory border (Browse Experiences).
- Inquiry bar: overlapping bottom edge of hero, elevated on white bg, shadow-xl.

---

## Homepage Structure

1. **Hero** — Full-bleed atmospheric image overlay, headline with italic gold emphasis, dual CTAs, inquiry bar overlapping footer
2. **Featured Destinations** — 3-column destination card grid with hover elevation + limited badge on select cards
3. **Stats Bar** — 4-column stats (500+ Curated Tours, 98% Guest Satisfaction, 14 Years Experience, 6 Wildlife Parks)
4. **Package Grid** — 3-column package cards with Luxury / Exclusive / Bestseller badges
5. **Itinerary Preview** — Single full-width itinerary timeline sample (abbreviated, 3-day preview)
6. **Testimonials** — 3-column review cards with verified guest origin and date
7. **Naturalist Team** — 3-column guide cards with credentials and specializations
8. **Pricing Section** — 3-column pricing table with featured center (Luxury Retreat)
9. **CTA Banner** — Forest-deep bg, italic Cormorant Garamond headline, gold Book Now CTA, cancellation policy micro-text

---

## Dashboard Structure (Admin / Guest)

Left sidebar (260px, forest-deep) + main content area (ivory bg).
- Header: Cormorant Garamond 28px page title + DM Sans action buttons.
- Stats: 4-column white cards (stone-pale border, radius-xl). Label 11px uppercase. Value Cormorant 40px/300. Change 12px semantic color.
- Bookings table: white bg, ivory header row (11px uppercase gold column labels), 13px/400 body, ivory hover row. Status badges in cells.
- Session / itinerary timeline: vertical, left-anchored, in scrollable panel.
- Package management: paginated data table with sortable columns, inline status toggles, action menu (Edit / Archive / Duplicate).

---

## Page Templates

### Destination Overview Page
- Full-bleed hero (park name, zone, best season badge)
- At-a-glance stats row: Wildlife count, Area (km²), Best months, Difficulty
- Rich description (body large, max-width 720px, centered)
- Available Packages (filtered card grid)
- Wildlife gallery (masonry or 3-col grid)
- Guest reviews (filtered to this destination)
- Sticky booking bar (mobile)

### Tour Package Detail Page
- Hero: package name + editorial tag + featured image
- Itinerary timeline (full, day-by-day)
- Inclusions / Exclusions two-column list
- Accommodation spotlight (card with image)
- Guide assigned (naturalist card, verified)
- Pricing + availability calendar
- Guest reviews (package-specific)
- Inquiry form (floating right sidebar on desktop, full-width on mobile)

### Booking Confirmation Page
- Confirmation icon (forest-mid circle, ivory ✓, 72px)
- Cormorant headline: "Your safari is confirmed"
- Booking reference in DM Mono
- Summary card (all details)
- "What happens next" 3-step mini-timeline
- Download voucher + View Itinerary CTAs
- Share journey prompt (optional)

### Multilingual Content Layout Pattern
- `lang` attribute on `<html>` element, updated on locale switch
- `hreflang` on all alternate locale URLs
- Language selector in header + footer, pill toggle, EN / AR / ZH / FR / DE / JA / SI
- Text containers: never fixed-width. Use `min-width` with `max-content` flex. Allow wrapping on all buttons.
- RTL (Arabic, Hebrew): `dir="rtl"` on `<html>`. All layout uses CSS logical properties.

---

## User Flows

### Homepage → Destination → Package → Inquiry
1. Hero inquiry bar (Park + Dates + Guests) → submit
2. Destination Overview page (matching park, filtered packages)
3. Package Detail page → Inquire / Reserve CTA
4. Multi-step booking: Package → Dates → Guest Details → Special Requests → Confirm & Pay
5. Booking Confirmation page → email confirmation auto-sent

### Returning Guest Flow
1. Sign in → Guest Dashboard
2. My Bookings tab → Upcoming / Past / Saved tabs
3. Rebook past package (one-click pre-fill)
4. Review submission (star rating + written review, linked to verified booking)

### Admin Package Management Flow
1. Admin Dashboard → Packages section
2. Package list (sortable table, status badges, availability toggle)
3. Edit Package → tabbed form (Details / Itinerary / Pricing / Media / Availability)
4. Publish / Archive / Duplicate actions
5. Notification sent to affected bookings on change

### Multilingual Switching
- Language pill toggle in header (visible always)
- On switch: `lang` attribute updated, content re-rendered in new locale, currency formatted via `Intl.NumberFormat`
- Preference stored in `localStorage`. On next visit, locale auto-applied.

---

## Feedback Patterns

| Pattern                  | Trigger                         | Visual                                        |
|--------------------------|---------------------------------|-----------------------------------------------|
| Booking Confirmed        | Successful payment              | Forest-mid ✓ icon + Cormorant headline + confetti (reduced-motion: skip confetti) |
| Payment Failed           | Declined card / timeout         | Error alert + warm-red icon + specific reason + retry + support link |
| Limited Availability     | ≤ 3 slots remaining             | Pulsing amber badge + warning alert in booking form |
| Form Validation Error    | Submit with invalid fields      | Inline field-level error (red border + ✕ icon + message), `aria-live="polite"` |
| No Tours Found           | Search returns empty            | Empty state illustration + "No packages for these dates" + Reset Filters btn |
| Seasonal Promotion       | Admin-flagged promotion active  | Gold promo banner across top of results, dismissible, `role="alert"` |
| Session / Page Loading   | Async data fetch                | Skeleton shimmer on all card placeholders |
| Booking Cancelled        | Guest cancels confirmed booking | Warning alert + refund timeline + confirmation email notice |

---

## Design Tokens — JSON Structure

```json
{
  "color": {
    "forest": {
      "deep":    { "value": "#1A2218", "type": "color" },
      "mid":     { "value": "#2D3E2A", "type": "color" },
      "light":   { "value": "#3D5438", "type": "color" },
      "hover":   { "value": "#243320", "type": "color" },
      "faint":   { "value": "#EEF2EC", "type": "color" }
    },
    "earth": {
      "dark":    { "value": "#3B2E1E", "type": "color" },
      "mid":     { "value": "#6B4E30", "type": "color" },
      "light":   { "value": "#9B7553", "type": "color" }
    },
    "stone": {
      "dark":    { "value": "#4A4236", "type": "color" },
      "mid":     { "value": "#8A7E72", "type": "color" },
      "light":   { "value": "#C4B9AE", "type": "color" },
      "pale":    { "value": "#EDE7DF", "type": "color" }
    },
    "gold": {
      "default": { "value": "#C9A84C", "type": "color" },
      "hover":   { "value": "#B8962E", "type": "color" },
      "warm":    { "value": "#D4A853", "type": "color" },
      "pale":    { "value": "#EDD99A", "type": "color" },
      "faint":   { "value": "#F8F0D8", "type": "color" }
    },
    "surface": {
      "ivory":   { "value": "#F7F3EE", "type": "color" },
      "base":    { "value": "#FFFFFF", "type": "color" }
    },
    "feedback": {
      "success-fg": { "value": "#1A4A1A", "type": "color" },
      "success-bg": { "value": "#EEF7EE", "type": "color" },
      "warning-fg": { "value": "#5C3A08", "type": "color" },
      "warning-bg": { "value": "#FBF7EC", "type": "color" },
      "error-fg":   { "value": "#5E1A1A", "type": "color" },
      "error-bg":   { "value": "#FCF0F0", "type": "color" },
      "info-fg":    { "value": "#0E2E45", "type": "color" },
      "info-bg":    { "value": "#EEF4FB", "type": "color" }
    }
  },
  "typography": {
    "fontDisplay": { "value": "'Cormorant Garamond', 'Playfair Display', Georgia, serif", "type": "fontFamily" },
    "fontBody":    { "value": "'DM Sans', system-ui, -apple-system, sans-serif", "type": "fontFamily" },
    "fontMono":    { "value": "'DM Mono', 'Courier New', monospace", "type": "fontFamily" },
    "sizeDisplay": { "value": "72px", "type": "fontSize" },
    "sizeH1":      { "value": "48px", "type": "fontSize" },
    "sizeH2":      { "value": "32px", "type": "fontSize" },
    "sizeH3":      { "value": "24px", "type": "fontSize" },
    "sizeBody":    { "value": "15px", "type": "fontSize" },
    "sizeMicro":   { "value": "11px", "type": "fontSize" }
  },
  "spacing": {
    "1":  { "value": "4px",   "type": "spacing" },
    "2":  { "value": "8px",   "type": "spacing" },
    "3":  { "value": "12px",  "type": "spacing" },
    "4":  { "value": "16px",  "type": "spacing" },
    "6":  { "value": "24px",  "type": "spacing" },
    "8":  { "value": "32px",  "type": "spacing" },
    "12": { "value": "48px",  "type": "spacing" },
    "16": { "value": "64px",  "type": "spacing" },
    "24": { "value": "96px",  "type": "spacing" },
    "32": { "value": "128px", "type": "spacing" }
  },
  "borderRadius": {
    "xs":   { "value": "2px",    "type": "borderRadius" },
    "sm":   { "value": "4px",    "type": "borderRadius" },
    "md":   { "value": "6px",    "type": "borderRadius" },
    "lg":   { "value": "10px",   "type": "borderRadius" },
    "xl":   { "value": "12px",   "type": "borderRadius" },
    "2xl":  { "value": "20px",   "type": "borderRadius" },
    "full": { "value": "9999px", "type": "borderRadius" }
  },
  "shadow": {
    "sm":      { "value": "0 1px 3px rgba(26,34,24,.10), 0 1px 2px rgba(26,34,24,.06)",   "type": "boxShadow" },
    "md":      { "value": "0 4px 12px rgba(26,34,24,.12), 0 2px 4px rgba(26,34,24,.07)",  "type": "boxShadow" },
    "lg":      { "value": "0 12px 32px rgba(26,34,24,.14), 0 4px 8px rgba(26,34,24,.08)", "type": "boxShadow" },
    "xl":      { "value": "0 24px 64px rgba(26,34,24,.16), 0 8px 16px rgba(26,34,24,.09)","type": "boxShadow" },
    "gold":    { "value": "0 4px 20px rgba(201,168,76,.30)",                               "type": "boxShadow" },
    "forest":  { "value": "0 4px 16px rgba(45,62,42,.35)",                                 "type": "boxShadow" }
  },
  "motion": {
    "durInstant": { "value": "80ms",  "type": "duration" },
    "durFast":    { "value": "150ms", "type": "duration" },
    "durNormal":  { "value": "250ms", "type": "duration" },
    "durSlow":    { "value": "400ms", "type": "duration" },
    "durEnter":   { "value": "600ms", "type": "duration" },
    "durHero":    { "value": "900ms", "type": "duration" },
    "easeOut":    { "value": "cubic-bezier(0.16, 1, 0.3, 1)",     "type": "cubicBezier" },
    "easeInOut":  { "value": "cubic-bezier(0.4, 0, 0.2, 1)",      "type": "cubicBezier" },
    "easeSpring": { "value": "cubic-bezier(0.34, 1.56, 0.64, 1)", "type": "cubicBezier" }
  }
}
```

---

## Do's and Don'ts

| Do                                                                          | Don't                                                                    |
|-----------------------------------------------------------------------------|--------------------------------------------------------------------------|
| Use Ivory (`#F7F3EE`) as the page background                                | Use pure white (`#FFFFFF`) as the page background                        |
| Use Cormorant Garamond for display headings (22px+)                         | Use Cormorant Garamond at body sizes (<22px)                             |
| Reserve Gold CTA for exactly ONE luxury-tier action per section             | Render Gold and Primary (forest-mid) buttons at equal weight together    |
| Use `--space-16` (64px) minimum between major page sections                 | Compress sections to fit more content above the fold                     |
| Always pair color-coded alerts with text + icon                             | Use red borders as the only error indicator                              |
| Show progress indicator on all multi-step booking flows                     | Present a multi-step flow without step count or position context         |
| Provide specific, actionable error messages ("Card declined by issuing bank")| Use generic errors ("Something went wrong. Please try again.")          |
| Show booking confirmation with full session details + reference number       | Show generic "Success!" without package, date, and booking reference     |
| Allow containers to grow with text on multilingual pages                    | Use fixed-width text containers that clip translated strings             |
| Use skeleton loaders on all async data fetches                              | Show empty ivory regions while content loads                             |
| Place cancellation policy copy directly adjacent to the primary CTA         | Hide cancellation policy in footer or a separate "Terms" page            |
| Use Cormorant Garamond italic em for the emotional keyword in hero titles    | Use bold or all-caps for hero emphasis — these feel aggressive, not refined |
| Show naturalist guide credentials (years, certifications) on package pages  | Display only a name and photo — credentials build the trust that converts |
| Display prices in guest's local currency alongside USD                      | Show USD only for all international visitors                             |

---

## Developer Implementation

### Naming Conventions
- **CSS tokens:** kebab-case with semantic intent: `--color-[category]-[name]`, `--space-[n]`, `--radius-[size]`, `--shadow-[size]`, `--dur-[speed]`
- **Component classes:** BEM-inspired: `.destination-card__title`, `.btn--primary`, `.booking-step--active`
- **JS/data state:** data attributes for stateful hooks: `data-state="open"`, `data-step="3"`, never class-only state
- **Booking references:** Prefix format `YSD-[YEAR]-[4-digit-sequential]` e.g. `YSD-2025-1847`. Displayed in DM Mono.

### Dark Mode Strategy

Use CSS custom property overrides within `@media (prefers-color-scheme: dark)` and `[data-theme="dark"]` for manual toggle. All color tokens reference semantic names. Swap token values at the root level — never duplicate component CSS for dark mode. Dark mode surfaces follow the forest elevation hierarchy: `--dark-bg` → `--dark-surface-1` → `--dark-surface-2` → `--dark-surface-3`.

### Accessibility Checklist

- All interactive elements: visible focus rings (`outline: 3px solid rgba(45,62,42,0.35); outline-offset: 2px`)
- Minimum touch target: 44×44px (Apple HIG standard)
- Color contrast: 4.5:1 AA minimum for body text; 3:1 for large text and UI components
- Forest Deep on Ivory: 16.2:1 (AAA). Forest Mid on White: 12.1:1 (AAA). Gold on Forest Deep: 7.2:1 (AAA).
- Gold (#C9A84C) on White: 2.4:1 — **do not use for body text**. Large decorative only.
- All images: descriptive `alt` attributes; decorative images: `alt=""`
- Semantic HTML: `<nav>`, `<main>`, `<article>`, `<section>`, landmark roles throughout
- Form fields: labels linked via `for`/`id`; error messages via `aria-describedby`
- Error messages: `aria-live="polite"` regions
- Booking step indicator: `aria-current="step"` on active step, `aria-label="Step N of 5"`
- Accordion/FAQ: `aria-expanded`, `aria-controls` pairs on trigger elements
- Modals: focus trap, `Escape` key dismissal, `aria-modal="true"`, scroll-lock on body
- Date picker: arrow key navigation, Enter to select, `role="grid"` on calendar
- Language selector: `lang` attribute updated on `<html>`, `hreflang` on alternate locale URLs
- Limited slot badge: `aria-label="Only 2 spots remaining"` — never color-only urgency signal
- All CTA buttons: descriptive labels — "Reserve Yala Safari Retreat" not just "Book Now"

### Performance & Images

- Hero images: AVIF → WebP → JPEG fallback via `<picture>`
- Lazy load all below-fold images: `loading="lazy"` native
- Art direction: `<picture>` with mobile portrait crops vs desktop landscape
- LCP target: hero image ≤ 2.5s on 4G mobile
- CLS target: < 0.1 — always set explicit `width` / `height` on images
- Fonts: `font-display: swap`, preload DM Sans 400 + 500 + Cormorant Garamond 300 + 500
- Subset fonts to Latin + Latin-Extended for international EN/FR/DE/ES coverage
- Skeleton loaders: visible immediately on page load for all async package cards, guide cards, and dashboard stats
- Wildlife photography: minimum 2000px wide source for retina hero displays. Always use art-directed mobile crop (portrait, subject centered).

### Multilingual Considerations

- **Text expansion:** Arabic, German, French can expand English copy by 30–50%. All buttons must use `min-width` with `flex-wrap: wrap`. Never fixed-width truncating text.
- **RTL (Arabic, Sinhala):** Use CSS logical properties throughout (`margin-inline-start` not `margin-left`). Set `dir="rtl"` on `<html>` for Arabic locale. Chevrons, arrows, and itinerary timeline must mirror.
- **Sinhala script:** DM Sans has no Sinhala glyphs. Apply `'Noto Sans Sinhala', sans-serif` via `[lang="si"]` selector. Increase `line-height` to 1.85 for script complexity. Minimum font-size 15px.
- **Font fallbacks by locale:** Japanese → `'Noto Serif JP', serif`. Mandarin → `'Noto Serif SC', serif`. Arabic → `'Noto Sans Arabic', sans-serif`. Korean → `'Noto Serif KR', serif`. Apply via `[lang="ja"]`, `[lang="zh"]`, `[lang="ar"]` selectors on the `<html>` element.
- **Supported languages Phase 1:** EN, SI (Sinhala), ZH, AR, FR, DE, JA. Always EN-first, SI second (local market), then international.
- **Number & currency formatting:** Use `Intl.NumberFormat` for all prices and statistics. Display local currency alongside USD. Never hardcode `$` symbol or comma separators.
- **Date & time formatting:** Use `Intl.DateTimeFormat` for all displayed dates. Booking times must show guest's local timezone with offset, e.g. "14 June 2025, 06:00 AM BST (UTC+1)".
- **Park & destination names:** Always display in English primary + Sinhala secondary in parentheses for SI locale. e.g. "Yala National Park (යාල ජාතික වනෝද්‍යානය)".
