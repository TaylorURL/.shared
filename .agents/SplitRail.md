# Split Rail

The "Built by TaylorURL" footer bar, in `src/components/footers/SplitRail.js`, imported from `@taylorurl/shared/split-rail`.

- Render it inside the footer element, not after it. It takes its colors from its parent, and outside the footer that parent is the page background.
- Props: `version` is the build version to show (the bar shows none without it); `year` overrides the year and is rarely needed. The `--tu-accent` CSS variable sets the link hover color.
- Set no background and no text color. Mix every tone from the parent's `currentColor` with `color-mix()`, so the same bar works under a white footer and a near-black one.
- Its stylesheet is scoped to `[data-taylorurl-bar]`.
- Under `pointer: coarse`, each link grows to a 44 px square with padding, given back as negative margin, so only the tappable area changes. The bar goes from 40 to 45 px.
- Read the year in `America/Chicago`, not the machine's zone. A build running in UTC would print next year in the last hours of December.
- Never drop or rename `[data-taylorurl-bar]` or `[data-tu-right]`. Site stylesheets restyle the bar through them, and a site's prerender fails without the first. Keep exactly one link to the taylorurl.com home page, which is the credit. `npm test` asserts all three.
