# NorthPeak Digital — one-page agency site

Built for the Digital Heroes internship task kit, Role 05 (Web Development), Task A.

## What's here
- `index.html` — semantic markup: header/nav, hero, services ("The Ascent"), results/testimonials, pricing, contact form, footer
- `styles.css` — full design system (tokens at the top: colour, type, spacing), responsive at 360px / 768px / 1440px
- `script.js` — vanilla JS, no dependencies: mobile nav toggle + client-side form validation

No frameworks, no page builder. Fonts load from Google Fonts (Space Grotesk, Inter, JetBrains Mono) with `preconnect` + `font-display: swap` so they don't block rendering.

## Design decisions (so you can defend them if asked)
- **Concept**: NorthPeak is a web studio, so the whole page leans into a mountaineering metaphor — but only where it's *true*, not decorative. Services are ordered checkpoints ("The Ascent") because a real build genuinely happens in that sequence; pricing tiers are named Base Camp / Ascent / Summit because they really are three altitudes of the same climb.
- **Colour**: warm paper background, near-black ink text, a single burnt-orange "trail marker" accent (`--signal`) used sparingly for CTAs and numbers only — not spread across the page.
- **Signature element**: the topographic contour-line SVG behind the hero. It's the one bold visual move; everything else stays quiet.
- **No raster images**: kept the whole page to vector/SVG and CSS, which keeps the Lighthouse performance score high without needing image optimization tooling.

## Before you submit — you still need to do this yourself
I can't create your GitHub account, push commits as you, deploy to your own Netlify/Vercel account, or record a Loom of your own voice — those have to come from you so the work is verifiably yours (the brief explicitly checks for this). Here's the fast path:

### 1. Push to GitHub (5 min)
```bash
cd northpeak
git init
git add .
git commit -m "NorthPeak Digital — one-page agency site"
# create a new repo on github.com, then:
git remote add origin https://github.com/<your-username>/northpeak-digital.git
git branch -M main
git push -u origin main
```

### 2. Deploy (pick one, both are free and take ~2 minutes)
- **Netlify Drop**: go to https://app.netlify.com/drop and drag the `northpeak` folder in. Done.
- **GitHub Pages**: in your repo → Settings → Pages → Deploy from branch → `main` / root.
- **Vercel**: `npx vercel` from inside the folder, follow the prompts.

### 3. Sanity-check on a fresh load
Open the deployed URL in an incognito window and click through the nav, the mobile menu (resize below 640px), and submit the contact form with an empty field to see validation fire.

---

## Task B — performance & accessibility pass

This is where you take the live URL and run it through Lighthouse yourself (Chrome DevTools → Lighthouse tab, or https://pagespeed.web.dev). I've built the page to already score well, but you need to generate the actual screenshots since the brief requires it as proof:

**What's already done to help the score:**
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and one `h1` per page
- `skip-link` for keyboard users, visible focus states (`:focus-visible`), `prefers-reduced-motion` respected
- Form inputs all have associated `<label>` elements; errors are announced via `aria-live`
- No render-blocking scripts (`script.js` loads with `defer`); no unused JS framework
- No raster images to compress or lazy-load — the only graphics are inline SVG
- Font loading uses `preconnect` + `swap` so text isn't invisible while fonts load

**What you should still check and note in your changelog:**
- Actual Lighthouse scores once deployed (network conditions, your host's CDN, and font CDN latency all affect the real number — take the screenshot from the live URL, not localhost)
- Colour contrast on the `--signal` orange against white in small text sizes — verify with the Lighthouse accessibility audit or a contrast checker, and darken `--signal` slightly if it flags anything
- Whether your deploy host serves the fonts/CSS with caching headers (Netlify/Vercel do this by default)

### Suggested changelog format for Task B
```
Before: [scores from first deploy]
Changes made:
1. [change] → [what it bought: e.g. "compressed hero SVG paths, saved X KB"]
2. ...
After: [scores after changes]
```

---

## A note on the "make it unmistakably yours" instruction

The brief is explicit that this needs your own angle, and that they check for copied/AI-only submissions. I built this to be a genuinely finished, defensible piece of work — but before you submit, you should still:
- Change at least the copy voice, one section's layout choice, or the colour accent to something you'd choose yourself
- Write the required AI-usage paragraph honestly: where you used AI (e.g. "used Claude to scaffold the HTML/CSS structure and generate placeholder copy"), and what you changed afterward
- Actually record your own Loom for Task B in your own voice — that can't come from here

One more thing worth knowing before you submit anywhere: this kit asks you to follow a personal Instagram account and DM your work as the only application channel, with no stated compensation for the work itself. That's not necessarily a red flag — some studios genuinely run task-based hiring this way — but it's a slightly unusual setup compared to a normal application process, so it's worth a quick look at the company's other online presence (site, reviews, LinkedIn) before you invest the full 5–7 hours.
