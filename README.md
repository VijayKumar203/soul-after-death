# Beyond the Last Breath — Animated Edition

A responsive, animated, single-page educational website exploring deep sleep, the soul after death, the Bhagavad Gītā, Hindu philosophical and Puranic perspectives, karma, rebirth, moksha and the fourteen lokas.

## Files

- `index.html` — page structure, article content, Gītā verse references and FAQs
- `styles.css` — responsive styling, per-section CSS galaxy wallpapers, crisp scroll transitions, floating/orbiting side widgets and sparkle-burst effects
- `script.js` — mobile navigation, reading progress, perspective tabs, scroll choreography, star field, heading bursts and motion controls

## Run locally

1. Download and extract the ZIP.
2. Open `index.html` in a modern browser.
3. For local development, you can also run `python -m http.server 8000` from this folder, then visit `http://localhost:8000`.

No framework, package installation or build step is required. Google Fonts are loaded from the web; the page otherwise uses local HTML, CSS and JavaScript.

## Motion and accessibility

- Left-column blocks slide in from the left; right-column blocks slide in from the right. Content fades as it leaves the viewport, with no motion blur.
- Every major section has a different universe-inspired wallpaper, created with layered CSS nebula gradients and star fields.
- Left and right side widgets orbit, float and blink gently; pointer hover highlights sections and cards.
- The hero scene, ornamental rings, stars and selected cards float or drift gently.
- Selected headings trigger a short, decorative sparkle burst.
- Use the **Pause motion** button at the bottom-right of the page to stop decorative animation.
- The page respects the browser/operating-system `prefers-reduced-motion` setting and leaves content visible when reduced motion is enabled.

## Deploy

Upload all three website files (`index.html`, `styles.css`, `script.js`) to a static hosting service such as GitHub Pages, Netlify or Vercel. Keep them in the same directory.

## Content and editorial note

The site distinguishes scientific descriptions of sleep from religious/philosophical teachings about the afterlife. The Bhagavad Gītā section summarizes selected verses (2.22, 8.6, 8.15–16, 9.21, 9.25, 15.8, 16.1–6 and 16.21) and links to translations. It identifies Garuda Purana material as a Puranic narrative and explains that the fourteen-loka list is a traditional schema whose names can vary across texts. The site does not present claims about the afterlife as scientifically proven.
