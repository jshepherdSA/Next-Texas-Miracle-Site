# Design system — The Next Texas Miracle

Source of truth: `Docs&Brand/Brand/TNTM Design System/` (tokens.css, tokens.json, component
READMEs). This file transcribes it into the website-builder schema and records
the few places where the homepage brief overrides it. Values here are mapped
into Tailwind in `app/globals.css` — never use ad-hoc values in pages.

## Brand

- **Client:** The Next Texas Miracle — an advocacy initiative of the Texas
  Healthcare & Bioscience Institute (THBI).
- **Voice / feel:** Modern, plain-spoken, very digestible. People before
  institutions. Slab headlines, one bold green line, lots of white space.
- **The idea to hold on to:** the logo's green bar joins two round ends —
  a discovery on the left, the moment it reaches someone's day on the right.
  Lines, nodes and rings from the mark are the site's whole visual vocabulary.

## Color

| Token                     | Day               | Night (`data-theme="night"`) | Use                                                        |
| ------------------------- | ----------------- | ---------------------------- | ---------------------------------------------------------- |
| `navy`                    | #25317b           | #25317b                      | Brand navy; ground of every night band                     |
| `green`                   | #77be44           | #77be44                      | Horn line, nodes, the one main button. Never text on white |
| `sky`                     | #00b4e5           | #00b4e5                      | THBI blue. Second color in charts only                     |
| `navy-deep`               | #161e52           | #161e52                      | Text on green fills; footer ground                         |
| `navy-mist`               | #e9ecf7           | #e9ecf7                      | Quiet fill behind visuals and chips                        |
| `green-mist`              | #eaf5e2           | #eaf5e2                      | Highlighted fact fill                                      |
| `surface`                 | #ffffff           | #25317b                      | Page ground                                                |
| `surface-soft`            | #f3f5fb           | #1d2768                      | Alternate section ground                                   |
| `surface-raised`          | #ffffff           | #303d8e                      | Fields and panels on a section                             |
| `ink`                     | #25317b           | #ffffff                      | Headlines, labels                                          |
| `ink-body`                | #3a4166           | #e3e7f7                      | Running text                                               |
| `ink-muted`               | #5b6285           | #c6cdeb                      | Captions, hints                                            |
| `line`                    | #d5daec           | #4552a3                      | Decorative 1px rules                                       |
| `line-strong`             | #7279a3           | #a3addd                      | Field borders                                              |
| `action` / `action-hover` | #77be44 / #8ccb5e | same                         | Main button fill. Text is `on-action` (#161e52)            |
| `green-text`              | #3c7416           | #a5db7f                      | The only green allowed as text                             |
| `focus`                   | #0079a3           | #ffffff                      | Solid 3px ring, 2px outside the control                    |
| `error`                   | #b3261e           | #ffc2b8                      | Always with icon and words                                 |

Rules: build from white, navy and one touch of green. Flat fields, no shadows.
Green means the horn line or "do this".

**Site override:** the design system says no gradients. Photo sections use one
anyway: the section's own colour melting into the photo. Nowhere else.

## Typography

- **Heading font:** Arvo 700 (400 only for quotes from a real, named person).
  Sentence case. Never all caps, never below 18px.
- **Body font:** Open Sans variable (300–800).
- Fonts are self-hosted from `Docs&Brand/Brand/TNTM Design System/fonts/` via
  `next/font/local`.

| Style        | Desktop             | Phone | Use                             |
| ------------ | ------------------- | ----- | ------------------------------- |
| `display-xl` | 700 72/76, -0.015em | 44/48 | Once per page, the hero h1      |
| `display-lg` | 700 48/54, -0.01em  | 34/40 | Section headlines               |
| `ask`        | 700 48/58           | 28/34 | The Ask                         |
| `heading`    | 700 30/38           | 26/34 | Units beside figures, the menu  |
| `heading-sm` | 700 21/28           | same  | Dropdown triggers, card titles  |
| `figure`     | 700 80/75, -0.03em  | 56/53 | Big statistics                  |
| `lead`       | 400 21/34           | 19/30 | Paragraph under a headline      |
| `body`       | 400 17/28           | same  | Running text, max 68 characters |
| `body-sm`    | 400 15/24           | same  | Nav, footer, card text          |
| `label`      | 700 15/20           | same  | Buttons, field labels, eyebrows |
| `caption`    | 400 13/20           | same  | Hints, legal                    |

## Spacing & layout

- Everything is on one fixed pixel scale (`@theme` in `app/globals.css`), spacing
  and breakpoints included. Do not add `rem` sizes: with a browser set to large
  text they grow while the rest does not, and things collide. Check new layouts
  with the browser's text size at 16 and at 20.
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`space-1` … `space-10`).
- Content caps at 1200px (1296px including gutters). Gutters: 48px desktop,
  16px phone. Section padding: 96px desktop (128px around the hero), 64px phone.
- Left-aligned text. One large thing per view with room around it.
- Separate with space first, then a 1px rule in `line`. No boxed stories.

## Components

- **Button** (shadcn `Button`, restyled): pill (`radius-node`), min-height 48px,
  label type. `primary` = green fill + navy-deep text, one per view.
  `secondary` = 2px ink outline, fills ink on hover. `text` = underlined in
  green, 3px, thickens on hover. Arrow icon nudges 3px on hover.
- **Issue section** (`components/issue-section.tsx`): every issue runs the same
  way. Words on the left with a photo dissolving into the section beside them,
  the green animation, three figures in a row, two dropdowns side by side, then
  the ask. Grounds alternate grey, navy, grey, white, and the colour never
  changes inside a section. A section without a photo shows its animation in the
  photo's place, with no gradient.
- **Dropdown** (shadcn `Accordion`, restyled): a solid bar that looks like the
  button it is. Navy on light grounds, white on navy, 84–96px tall, 14px corners,
  Arvo 20–26px title, and a large green plus that turns to a close mark. No
  caption. Opens in a quarter second.
- **Stat**: Arvo `figure` numeral, `body` caption, 1px rule between items.
- **The Ask** (`components/ask-box.tsx`): the loudest thing in every section. It
  sits on the section's own colour, never a panel of another colour, inside a 5px
  green outline with 28px corners that draws itself as it arrives. The green "Our
  Ask:" pill breaks the outline at the top left. Text is Arvo `ask`, 28–48px.
- **First screen:** the hero fills whatever the next section's title leaves, so
  the title shows and nothing after it, at any window size. A green "Continue"
  with a down arrow sits in the bottom right corner.
- **Intro:** words only. No image, line or scroll effect, so it reads fast.
- **Nav:** fixed header, links dead centre. The icon and the wordmark are always
  both on screen. Over the hero: the white icon alone on the left, white links,
  and a 1px white rule at 40% between the nav and the hero. No bar or pill. After
  48px of scroll the bar turns white. As the hero's wordmark slides half under
  it, the name slides out from behind the icon to complete the logo, and the
  button appears on the right. Pages without a hero wordmark show the full logo
  from the start. Links are 600 13–15px with
  a 3px green underline on hover. Menu button below 1024px.
- **Progress strand** (`components/nav-strand.tsx`): reading progress in the
  header, drawn as DNA. One green line starts at the top edge of the bar and one
  at the bottom. They cross after the logo and in every gap between section
  names, so each name sits in its own loop, and run on around the button. Phones
  and tablets get a small ladder between the logo and Menu. It must never touch a
  name: it measures the words and adapts. Hidden over the hero and when the
  visitor reduces motion. Mark header items with `data-strand` (`start`, `label`,
  `end`).
- **Footer:** `navy-deep`, full white logo with the white THBI logo beside it,
  split by a thin rule and linked to thbi.com, then link groups and the legal line
  in caption. The design system advises against pairing the two logos; they are
  paired here by request. Keep them apart everywhere else.
- **Form field** (shadcn `Input` + `Label`): 48px tall, 2px `line-strong`
  border, `radius-sm`, label always visible, hint beneath.

## Imagery

- **Photos are never cards.** No floating boxes either. A photo bleeds off the page edges and dissolves into the
  section's own colour. Build it with `components/backdrop.tsx`.
- Words sit on the solid side of the fade, never in a box on the photo. Fades
  are positioned from the text column (`--edge`), so they hold at every width.
- Text over a fade must measure 4.5:1 against the actual pixels behind it.
- Photos are in the hero (family at a checkup), issues 01 to 03 and Take Action
  (researchers at microscopes). Never use a gradient
  where there is no photo. Do not swap or drop a green animation without being
  asked.
- The green animations sit straight on the page, with no box behind them: a line
  climbing 61% above an average (01), flask to storefront (03), pill to hand (04).
  No bar charts for the wage figure.
- Green lines are drawn along their own length so the tip is always round, never
  cut by a clip. The circle they reach stays solid while it waits, so the line
  passes behind it and never shows through.
- Source files are in `Docs&Brand/images/`, resized into `public/images/`.
- Icons: Phosphor Bold, beside words. No emoji.
- Corners: `radius-sm` 4px (fields, images), `radius-md` 8px (panels),
  `radius-node` 999px (buttons, tags, nodes). No shadows.
- Logo: full logo at 360px+, name-only below, icon below 140px. Navy files on
  white, white files on navy. Over a photo, only on the solid part of the fade.
  Never on green.
- Favicon: the navy icon on a white circle (`app/icon.svg`, `app/favicon.ico`).
  The phone icon (`app/apple-icon.png`) is a white square, because iOS rounds it.

## Motion — homepage override

The design system asks for a single self-moving element. The homepage brief
asks for "impressive but not disorienting scroll/parallax animations", so the
brief wins, inside these limits:

- Everything is transform/opacity only, eased with `cubic-bezier(.22,1,.36,1)`.
- Reveals: 24px rise + fade, 0.7s, once. Nothing re-animates on scroll back.
- Parallax applies only to photos and decorative visuals, never to text people
  are reading.
- With Reduce Motion on, nothing moves: all content is simply there.

## Copy sources

- Visible copy: `Docs&Brand/NextTexasMiracle Campaign Website Guide.pdf`.
- Everything behind a dropdown: `Docs&Brand/26-12-21_THBI_Website Content &
Guide.docx`, word for word. Never write or trim dropdown copy; if something is
  missing, ask.
- Use only the website copy in that document. The rest is background and never
  goes on the site.

## Content-over-system notes

- The content guide specifies six nav links (the system suggests five) and
  three statistics per section (the system suggests one Figure at a time).
  The content guide wins; each figure has its own ruled column.
