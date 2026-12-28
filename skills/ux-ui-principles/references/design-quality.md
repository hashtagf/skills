# Design quality — avoiding the generic look

The checklist for distinctive, intentional work, especially public pages. The eight principles and
the build order are in [UI core](ui-core.md); this file owns the idea (§1), the template-device list
(§2), structural slop (§2b), the render critique (§5) and visual-feedback diagnosis (§7). Pictures:
[visual assets](visual-assets.md). Page content: [customer UI](customer-ui.md). These are project
recommendations, not research findings.

## 1. Plan before code, then review the plan

Write a short plan first, then compare it with what you would produce for any
similar brief. Change every part that would come out the same.

| Plan item | Write |
|---|---|
| Subject, audience, the one action | One line each |
| Subject inventory | 8–12 things that belong to this client and no competitor: name and its meaning, place, numbers, constraints, materials, rituals, printed artefacts of its world |
| The idea | "On this page, **[something from the inventory]** becomes **[the main visual device]**." |
| Competitor test | Put the nearest competitor's name in the sentence. If it still works, the idea is the category, not the client; strengthen it or record that the brief lacks the information |
| Subject shapes | Name 3–5 physical objects from the client's world (a coffee roaster: bean, cup, kraft bag, rubber roast stamp, cupping bowl) and their shapes. Buttons, cards, photo crops and the one signature element take their shape from these objects. A direction recipe's radius is a default: keep it only when the objects agree (print, poster, architecture and data subjects often are square). A user who says "เหลี่ยมอีกแล้ว" is telling you this step was skipped |
| Subject edges | One edge shape from the same objects for the hero's bottom edge, repeated once at the closing band: a café awning scallop, a receipt perforation, a torn ticket, a folded bag top. Straight edges everywhere else. It is the cheapest way to make flat colour bands look made for this client |
| One live thing | One thing the visitor can do with real content (pick their problem and operate a fragment, choose an option and see the result), works on a phone and without script |
| Tokens | Ground, ink, one accent (plus at most one field colour); one typeface, two at most (plus an optional mono for code/data); 3–5 type sizes used ([visual-system.md](visual-system.md)) with a decisive jump from body to headline |
| Section argument | One line per section: the claim and its proof. Delete sections with no claim; don't default to hero → logos → three features → testimonial → pricing → CTA |

If the brief lacks subject facts (as with a company whose site can't be read),
say so; a page built on category ideas will look like the category.

## 2. Template devices to avoid by default

This section owns the device list; other files link here. The devices are Reflex
rules ([gate-tiers.md](gate-tiers.md) §1): use one only when the brief asks for it
or you can defend it in one sentence, which is the waiver line. This list removes
defaults; it does not remove visuals. Every device you drop must be replaced by
a visual anchor from [visual-assets.md](visual-assets.md), not by empty space.
Tells date: every published "use X instead" becomes the next tell. Replace a device
with a procedure (derive it from the subject), never with a named font, colour or
component. A page with every tell removed and nothing added is a tell too.

| Device | Use instead |
|---|---|
| Small uppercase or monospace label above every heading ("eyebrow") | Put the information in the heading or first sentence; a single label that carries a true fact (date, version) is allowed ([recipes](direction-recipes.md)) |
| Monospace for captions, labels and numbers outside code | The text face with tabular figures; exception: micro labels that carry true facts in print-led directions |
| Index numbering (01 / 02 / 03) on content that is not a sequence | Position, size and words; a real ordered list only for real sequences |
| One word in the headline in a different color, italic or weight | Let the words carry emphasis; one face, one colour |
| Rows of identical rounded cards with an icon in a tinted square | Varied compositions: bento with one large fragment, icon-led lists, splits. Icons themselves are fine with labels in one family ([visual-assets.md](visual-assets.md) §3) |
| Hero-metric template (big number + label + supporting stat); sparkline or progress-ring filler | The one number that matters, in its sentence or a real chart |
| Icons from two sets on one page (Lucide beside Font Awesome or Phosphor), two stroke widths, outline beside filled | One family with one stroke ([iconography.md](iconography.md) "Icon libraries"); draw a missing glyph in its style. Brand logos are a separate role (`slop_check.py` mixed-icon-*) |
| Coloured `border-left/right` over 1px on cards or alerts; hard offset shadows (outside neobrutalism); gradient text; emoji or Unicode glyphs as icons | A tone step, a leading icon from one family, plain text |
| Hairline borders and grid lines everywhere | Space and tone steps between surfaces |
| Gradients as decoration; glows; soft grey shadows on resting elements | Flat colour; shadows only on things that float (menus, dialogs) |
| Dark navy or near-black with one neon accent, blueprint grids | A palette taken from the subject; a light or mid ground is fine |
| Warm cream background with serif display and terracotta accent | Same: choose from the subject |
| Middle-dot meta strings ("A · B · C") and "→" appended to links | Plain sentences and labels |
| Fake interfaces made of grey bars, browser/laptop frames | Real, working interface fragments with real labels and numbers, composed into a scene; a simple phone outline is fine on app pages ([visual-assets.md](visual-assets.md) §5) |
| The same photograph used twice on one page (hero and a later section), even recropped | One picture per job; with only one usable photo, use type, a fragment or a marked slot (`[รูปหน้าร้าน]`) for the second section (`slop_check.py` duplicate-image) |
| A badge, stamp or ornament overlapping a headline or button text | Move the decoration onto the picture or the panel edge; text stays clear at every width (`render_check.js` reports decoration-over-text) |
| Headlines of three or more lines | Cut words to fit two lines at every width (roughly 25–35 Thai/Latin characters at display size); Thai limits in [visual-system.md](visual-system.md) "Headline length" |
| `mix-blend-mode: difference` text over colour (random hues) | A solid ink chosen for the ground |
| A display line bleeding a few px off one edge (reads as a mistake) | Fit it, or bleed by a clear, deliberate amount |
| Agency micro-meta: local time, coordinates, weather, version stamps, "© — Scroll" | Remove, unless it is the subject's real data |
| Video with no poster frame (blank box while loading) | One honest muted loop with a poster |
| Structural hacks: negative margins undoing parent padding, escape-hatch `calc()`, absolute positioning to dodge flow | Fix the container |

## 2b. Structural slop — beyond surface devices

Surface devices (§2) are styling; structural slop is the *shape* of
the page coming out the same whatever the brief.

| Structural slop | Sign | Fix |
|---|---|---|
| Same skeleton for every brief | Hero → logo strip → 3 features → testimonial → pricing → CTA, regardless of subject | Section argument (§1): order sections by what this audience must believe, in what order |
| Every section the same composition | Centered heading + grid of N, repeated | Neighbouring sections use different compositions (§4) |
| Every heading decorated the same way | Eyebrow + heading + subline on all sections | Decorate none, or only the one that carries the idea |
| Forms with no behavior | Inputs and a button, no submit, validation, error, success | Specify the whole loop or show it as non-interactive |
| Components without states | Only default shown; no hover, focus, loading, empty | [component states](component-states.md) |
| Interchangeable dashboards | KPI tiles + one line chart + a table for every product | Start from the role's question — [design direction](design-direction.md) §2 |

**One strong idea.** One idea sentence per page (§1), not a collection of
trends. If two ideas compete, pick one and drop the other.

**Variety across products, consistency within one.** Two different products
should not share a skeleton. Pages inside one product must share tokens,
navigation, components and patterns; variety there is a defect.

**Respect an existing design.** If the product already has a recognizable
language, work inside it. Do not redesign unrequested pages or swap the style
to look "fresh"; propose it separately if you think it is warranted.

**Detect, then look.** `python3 scripts/slop_check.py page.html` flags §2 and
§2b patterns deterministically (eyebrow labels, accent-word headlines,
gradient text, identical icon-card rows, too many typefaces or radii, filler
copy, inert forms, removed focus, motion without reduced-motion). Each hit is
a prompt to inspect the render, not a verdict.

## 3. Substance — don't trade it for restraint

Removing ornaments leaves space. Fill it with **scale** (make the main thing
larger), **full content** (every section delivers its information), **real
pictures** of the subject's world or **working fragments** of the product, or
a **field of flat colour**. A clean but thin page loses to a richer page.

For software companies and apps, the strongest picture is the product doing its
job: small, believable, working fragments at real interface size (an approval
card you can approve, a table whose total updates, a booking slot you can pick),
not screenshots shrunk until unreadable.

## 4. Frame and rhythm

- Equal outer margins at every width; text blocks share two or three left edges.
- No section leaves half the width empty; close every void with its picture,
  list or figure.
- Neighbouring sections use different compositions.
- Carry the idea past the first screen: process, pricing, FAQ and footer too.
- The footer is a designed close (for example the name at full width), not a sitemap.
- Read each desktop screen as a poster: one dominant thing plus the content it carries.
  At most one deliberate rest per page, and it is a placed picture or colour field,
  never nothing.

## 5. Look at the render and critique it

Use screenshots at desktop and phone width, not the code. Make each pass on its own:

1. Blur, greyscale, logo and reference tests, then the eight principles ([UI core](ui-core.md) §5).
2. Five seconds: what is it, for whom, what to do?
3. Space: accidental holes, empty half-widths, neighbouring sections that look the same?
4. Type: no orphan word; no gap before punctuation ("address .") from letter-spacing or a fallback font?
5. Shape: do corners, buttons and crops come from the subject's objects (§1), or from the recipe by habit?
6. Pictures: real and doing a job? More than a third of content sections text-only fails
   ([visual-assets.md](visual-assets.md) §1).
7. Phone: its own composition? Primary action above the 390×844 fold (`scripts/fold_check.js`)?
8. Template devices from §2 still visible?

Score with the visual and UX scorecards in [review-loop.md](review-loop.md) (the final visual and UX scores); fix the top three
problems; look again. Three rounds at most. Report what still falls short.

## 6. Honest content

- Sample interface data and sample details are fine for showing density;
  list them for the client to confirm.
- Never invent proof: customers, logos, quotes, reviews, statistics or awards.
- Placeholders that must be replaced belong in a short note and the hand-off,
  not as decorative badges all over the page.

## Do / Don't

| Do | Don't |
|---|---|
| Write the idea sentence and run the competitor test before code. | Start from a hero-features-testimonial template. |
| Show the product working at real size. | Draw a dashboard of grey bars in a laptop frame. |
| Fill space with scale, content or real pictures. | Fill space with labels, rules, gradients or blobs. |
| Replace each removed device with a visual anchor. | Answer the avoid-list with a page of text. |

## 7. Craft — focal point, containers, signal budget, diagnosis

Start from the project's tokens, components and patterns. If none exist, define a compact set
(4–6 colour roles, 2 type roles, spacing, radius, elevation), build only from it and record it in
DESIGN.md ([design memory](design-memory.md)). [S58, S59]

### One focal point per screen

Decide the single most important thing (the decision, the amount, the next action) and give it the
strongest contrast; everything else steps down. [S23] Examples: the time on a booking ticket, the
amount and decision on an approval, the exception list for an operator.

### Containers by role, not by habit

| Problem | Fix |
|---|---|
| Every section wrapped in an identical bordered card | Whitespace and a heading separate sections; a container is for an object users act on or compare |
| Cards inside cards | One level of containment per region; dividers or spacing inside |
| Same radius, shadow and border on everything | Elevation marks what floats (menus, drawers, sticky bars); borders mark selectable or separate objects |
| Accent stripe on every card | Stripes only encode state (severity, selection), with text |

### Signal budget

Every visual property (fill, text colour, border, icon, badge, opacity, size, weight) is a signal.
Small elements — cells, chips, list rows — carry **one value and at most one status**. More goes to
the row or column header, a detail view or a separate column. Prefer text ("−1", "เกินกำหนด") over
abstract marks; never use opacity as a state on informative content. Selected, hover, focus,
disabled and error stay distinct without colour alone ([component states](component-states.md)).

### Diagnosing visual feedback

When people say a screen is hard to read or "not beautiful", diagnose before
repainting:

| Feedback | Likely causes | First fixes |
|---|---|---|
| "ดูยาก / อ่านยาก" (hard to read) | Too many signals per element; text color changes with background; low contrast; faded states; small type | Apply the signal budget; one text color per ramp; check pairs with `scripts/contrast.py`; remove opacity states |
| "สีดูยาก / สีแรง" (colors are hard) | Saturated or dark fills dominate; semantic colors used for decoration; ramp steps too similar or too extreme | Lighter ramp, darkest step reserved; semantic colors only for exceptions; test both themes |
| "รก" (cluttered) | Every section boxed; repeated metadata; equal emphasis everywhere | Containers by role; move repeated facts to headers; choose one focal point |
| "ไม่สวย / ดูเหมือน wireframe" (plain, unfinished) | No focal point; default fonts and greys; placeholder data; identical boxes; template devices (eyebrows, mono labels, card rows, hairlines, gradients) | Write the idea sentence and run the competitor test (§1); focal point, real content or working fragments, decisive type scale |
| "หาไม่เจอ" (can't find it) | Weak hierarchy, action far from context, unlabeled icons | Move action next to its object, label icons, strengthen heading hierarchy |

Change the cause, re-render, re-run contrast, and show before/after. When the
right direction is unclear, offer 2–3 complete variants side by side
([prototyping.md](prototyping.md)).

### Finish details

Concentric radius (outer = inner + padding); `tabular-nums` on dynamic numbers; hit areas extended
with a pseudo-element; `text-wrap: balance` on headings and `pretty` on body; image outlines at 10%
black/white; theme the surfaces you did not draw (`::selection`, `caret-color`, `scrollbar-color`,
`accent-color`, focus rings, `text-underline-offset`) from the palette. Inside one dense cluster,
build levels from weight and ink at one size; across the screen, use size.
