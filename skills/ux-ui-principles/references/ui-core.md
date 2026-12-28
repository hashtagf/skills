# UI core — the eight principles that make a correct screen look good

Open this for **every** task that produces or changes something visible, before any other
visual file. It is the single owner of the eight numbers below; when another file seems to
disagree, use this one (§4). Correct UX with weak UI nearly always fails here, not in taste.

The eight give **order**. They do not give **character**: that comes from §3. A page needs both.

## 1. The eight principles

Public = landing, marketing, brand. Product = dashboard, admin, app screens.

| # | Principle | Do this | Fails when |
|---|---|---|---|
| 1 | **Contrast** | Make different things clearly different: size ×1.5 or more, or two weight steps, or ink vs muted. Body text in full ink (aim 7:1, floor 4.5:1); control edges 3:1 | Neighbouring levels differ by 1–2px; everything mid-grey |
| 2 | **Hierarchy** | Three levels per screen: one focal thing, its support, the rest. Largest type ÷ body: public 3.5–6, product 1.7–2.5. One filled primary button per view | Nothing leads: every panel has the same size and tone; two filled buttons compete |
| 3 | **Whitespace** | Three gap bands, each 2–3× the last. Public: 8–12 inside · 24–48 between groups · 96–160 between sections (48–72 on phones). Product: 4–12 · 16–24 · 32–48 | 16px everywhere; a stretched box holding two lines |
| 4 | **Proximity** | Space outside a group ≥ 2× the space inside it. A heading sits closer to its own content than to what is above (e.g. 48 above, 16 below) | Label floats midway between two fields; boxes drawn to repair weak spacing |
| 5 | **Alignment** | Two or three left edges per screen. Numbers right-aligned, tabular. Cards in a row share top, bottom and inner baselines | Centred text over left-aligned lists; ragged card bottoms |
| 6 | **Line length** | Latin prose 60–75 characters (`65ch`); Thai `max-width: 40em` (~70 graphemes). Headlines ≤ 2 lines (Thai ≤ 3 at 1440, ≤ 4 at 390) | Paragraph across the full container |
| 7 | **Consistency** | One choice each: type family (two at most), radius camp, icon family and stroke, separator (space, tone **or** line), control height per size. 3–5 type sizes on public pages, 4–6 on product screens | Every block has its own radius, shadow or size |
| 8 | **60-30-10** | Area by role: ~60 ground and surfaces · ~30 second tone (panel, dark band, brand field, photograph) · ≤ 10 accent, only for action and the one thing to notice. Product screens: accent on controls 3–5; chart and status colour is data, counted separately | No 30 at all (white on white looks unfinished); accent on icons, headings and borders |

Numbers are project defaults, tuned for reliable results, not research findings. 4.5:1 and 3:1
come from WCAG.

**Thai weight.** Latin display looks composed at 400–600. Thai display needs 600–700 to hold the
same mass; that is not the "bold everywhere" fault. Never track or uppercase Thai.

**60-30-10 with a strong brand colour.** The brand field may take the 60 or the 30 (a red
hero, a dark band). The accent is then a *different* tone, still ≤ 10. Status colours are not the
accent and appear only on exceptions.

## 2. Build in this order

Each step must work before the next; later steps cannot rescue earlier ones.

1. **Rank.** List what is on the screen; mark one item A, two or three B, the rest C. Rank to order,
   not to empty: on product screens keep the context an expert needs (trend, owner, history) as C.
2. **Greyscale layout.** Type, space and alignment only (1–6). No colour, borders or shadows.
   If the focal point is not obvious in grey, go back to 1.
3. **Separate** with space first, then a tone step, then a line. A box is for an object people
   act on or compare; product panels may use a hairline plus one faint shadow (§3b).
4. **Colour by area** (8): the 60, then the 30, then the accent on the primary action. Every
   coloured thing must be an action, a state or data.
5. **Character** (§3).
6. **Finish:** states, `text-wrap: balance`, concentric radius, tabular numbers, 390px as its own
   composition.

Starting skeleton (structure only; take hues and faces from the subject or DESIGN.md):

```css
:root{
  --gap-in:12px; --gap-group:32px; --gap-section:clamp(56px,9vw,128px);   /* product: 8 / 20 / 40 */
  --t-meta:13px; --t-body:17px; --t-lead:21px; --t-h2:clamp(28px,3.2vw,44px); --t-h1:clamp(38px,5.6vw,80px);
  /* product: 13 / 14 / 16 / 20 / 28 */
  /* define: --ground --surface (60) · --band (30) · --accent --on-accent (10) · --ink --ink-2 */
}
.stack > * + *{margin-top:var(--gap-in)}  h2{margin:0 0 16px}  section{padding-block:var(--gap-section)}
p{max-width:65ch}  :lang(th) p{max-width:40em;line-height:1.65}  h1,h2{text-wrap:balance}  h1{line-height:1.05}
:lang(th) :is(h1,h2,h3){line-height:1.25;letter-spacing:0;font-weight:600}
```

## 3. Character — what the eight cannot give

A page that passes all eight and stops there looks tidy and forgettable. Add all three:

1. **A real picture or a working fragment** at a confident size (public hero: 40–55% of the width,
   or full bleed). No photograph available → a working piece of the product or type at poster
   scale. Never a small card with a chart standing in for the hero ([visual assets](visual-assets.md)).
2. **A face with a voice**, actually loaded, with a deliberate Thai pair
   ([visual system](visual-system.md) "Thai with Latin display faces"). `system-ui` alone is the generic look.
3. **One signature** from the subject's world: a shape, edge, material or data object nobody else
   would have. One, not three ([design quality](design-quality.md) §1). In product UI it is the domain
   object itself (§3b B).

### 3b. Product screens: professional and alive

Restraint is not the goal in a back office; **organised richness** is. A tidy but sparse screen reads
as a demo. For overview, monitoring and work-queue screens, meet A–E:

- **A. A shell that shows scale.** Grouped navigation with icons and counts, organisation or branch
  switcher, global search, notifications, the signed-in person and role. Page header: title, live
  freshness, view switch or range, export, one primary action.
- **B. The domain object, live.** Show the thing the business runs, not a card about it: a fleet map, a
  floor plan, a production line, a schedule, a pipeline. It is the largest block and holds real states.
- **C. Evidence in at least four forms** on an overview, three on a queue: figure with trend, chart
  against a base, table, progress, map or timeline, activity feed. 4–6 blocks of different sizes at
  1440×900. Every KPI has a base, a delta and a trend line ending in a marked point.
- **D. People and time.** Avatars or initials for owners and customers, who did what and when, who
  is waiting on whom (approval steps), what is due next.
- **E. Colour and depth with a system.** One brand hue as a ramp of 3–4 steps, one second data hue,
  semantic colours; a tinted ground, white panels with a hairline and one faint shadow
  (`0 1px 2px` at 4–6 %), a dark or brand tone for the shell or the leading panel.

**Alive** means data moves for a reason: a position advances, a changed number tweens, a new event
slides in, a chart draws once (≤ 600 ms). No looping ornament; reduced motion shows the final state.
**Professional** means the details hold: one icon family, tabular numbers, aligned columns, hover and
selected rows, totals that reconcile, controls that all work.

A single-decision screen (one approval, one form) may be quieter, but still shows D and the steps.

**Vary the answer, not only the hue.** The object, shell and leading block come from this business: a
bed board, a loan pipeline and a kitchen queue should not share one silhouette. A navy sidebar with
a map is one solution, not the house style.

### 3c. Customer app screens: warm and alive

For the home, account, wallet, order and tracking screens of an app people choose to open (phone first):

- **A. Lead with their thing.** The parcel, booking, balance or plan as an object at 35–50 % of the
  first screen: picture, ticket, map, ring or progress, with its real state. Not a greeting over a list.
- **B. One next step** in the thumb zone, named by outcome; everything else is quieter.
- **C. Two or three forms of evidence** in the first screen (picture, progress, figure, person, map),
  not a stack of equal white cards. Alternate one full-bleed or tinted region with plain rows.
- **D. A human detail that is true:** the driver, the clinic, the shop's photo, the time that matters to them.
- **E. One rewarding moment** when the state really changes (delivered, paid, booked): ≤ 600 ms,
  reduced motion shows the result.

Checkout, sign-in, payment and forms stay plain: one question, clear totals, no richness quota. The same
goes for email and print.

### Plain → designed

| You see | Change |
|---|---|
| A row of equal, bare KPI cards | Give each a base, a delta and a trend; let one carry the brand tone and lead |
| A large sentence on a flat dark slab, then empty space (a poster, not a product) | Domain object + trends + people + activity (§3b) |
| Tinted tags on every row | Colour only the exceptions; normal states in plain muted text |
| Label, value and heading all bold | Value strong, label muted 13px, one bold heading per panel |
| White cards on near-white, all alike | One region takes a real second tone (the 30); vary panel sizes and forms |
| Hero: small headline, grey line, two buttons, chart in a card | Bigger headline, one action, picture or fragment bleeding past the grid |
| Section after section at one width and one tone | Alternate: full-bleed band, split, list; at least one large tone change |
| Tiny text in wide empty space | Raise body to 17–18, tighten the group, widen the gap between groups |
| Everything restrained | Pick the A item and make it twice as large |

## 4. When rules disagree

First match wins:

1. **Floor:** accessibility, honest content, working states ([gate tiers](gate-tiers.md) §1).
2. The user's words, then an approved DESIGN.md or existing design system.
3. The chosen direction recipe or back-office look (it may set radius, weight, shadow, row height).
4. **This file.**
5. Values in [visual system](visual-system.md), then examples and observed measurements.

A recipe may change *how* a principle is met, never drop it: a loud direction still has one focal
point and an accent that stays a signal.

## 5. Check on the render

`python3 scripts/check.py <page> --render` prints one `principles` line per viewport: each of the
eight, plus `9 alive` on product screens at desktop width (four forms of evidence on an overview,
three on a queue, n/a on a form), as `ok`, `LOOK` or `n/a`, with what was measured. `LOOK` is a prompt to inspect, not a
failure, and all `ok` do not prove beauty. Then use your eyes, in this order:

1. **Blur** (squint or shrink to 25%): one mass leads, two or three support it.
2. **Grey:** the order survives without colour.
3. **Cover the logo:** still recognisably this client?
4. **Beside a reference** from `look.py`: name the largest visible difference and fix that first.

Fix the three worst, render again, three rounds at most. Report which principles were weak, what
changed and what still falls short. Without a browser say *not rendered*.
