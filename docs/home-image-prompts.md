# Home page image prompts

The home page works without these images: each slot shows a coded illustration
until you add a file. To use one, generate it, export it as a **transparent
PNG or WebP**, save it in `public/images/home/` and set its path in
`app/data/homeArt.js`.

Shared style for every prompt (keep it so the set looks like one family):

> Soft 3D render, frosted matte glass and white ceramic materials, thin glowing
> green (#00C214) circuit traces, studio lighting from the top left, gentle
> soft shadow, clean minimal composition, isolated on a transparent background,
> no text, no logos, no people, high detail, 4k.

## 1. `studio` — "Hire the studio to build it" card

File: `public/images/home/studio.webp` · square, about 1200×1200 · sits on a dark card

> A single square microchip made of frosted glass and dark graphite, floating
> at a slight isometric angle, with thin glowing green circuit traces running
> out from all four sides and fading into the dark, tiny green light pulses on
> the traces, a soft green glow under the chip. [shared style]

## 2. `lab` — Neuctra Lab panel

File: `public/images/home/lab.webp` · wide, about 1400×1000 · sits on a dark panel

> An isometric 3D scene of a floating frosted-glass video screen with a large
> rounded green play button in front of it, small floating glass cards around
> it showing simple abstract shapes for code brackets, a database cylinder and
> a lock, all connected by thin glowing green lines. [shared style]

## 3. `globe` — "A software company in Pakistan, working with clients worldwide"

File: `public/images/home/globe.webp` · square, about 1200×1200 · sits on white

> A 3D globe made of tiny white ceramic dots with a soft frosted-glass shell,
> South Asia facing the viewer, one glowing green pin on Pakistan, thin
> glowing green arcs travelling from that pin to Europe, the Middle East,
> North America and Australia, small green dots where each arc lands.
> [shared style]

## Tips

- Generate 3–4 versions of each and pick the one with the cleanest edges.
- Keep files under 300 KB: export WebP at about 80% quality.
- If a tool cannot make transparent backgrounds, ask for a pure white
  background for `globe` and a near-black (#0F1411) background for `studio`
  and `lab`, so the image blends into its card.
