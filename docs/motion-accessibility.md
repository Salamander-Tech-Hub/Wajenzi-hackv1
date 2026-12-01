# Motion accessibility update

## Recommendation

I recommend shipping all three proposed changes together. The most important fix is to stop the continuous background ripples for people who prefer reduced motion; the explicit control is useful for visitors whose discomfort is not represented by an operating-system setting. The visual treatment should remain subtle even when motion is enabled, so the background supports the content instead of competing with it.

## Implemented

| Before | After | Why |
| --- | --- | --- |
| The Three.js grid always generated cursor and idle ripples. | The grid accepts a `motionEnabled` prop and clears/stops new ripple activity when motion is off. | Removes the most persistent source of visual movement while leaving a static background in place. |
| No system preference handling. | `App` reads `prefers-reduced-motion: reduce` and listens for changes. | Users who have already requested less motion get the safer experience automatically. |
| No visitor-facing control. | A header button displays `Motion: On` or `Motion: Off` and persists the manual choice in `localStorage`. | Gives visitors a discoverable opt-out without requiring browser or OS changes. |
| Reduced motion only affected individual effects inconsistently. | A global reduced-motion rule shortens CSS animation and transition durations, pauses the marquee, and disables scanlines. | Covers CSS and third-party UI effects that do not use the Three.js background. |
| Loading-screen ambient glow and scanlines ran continuously. | Ambient animation and scanlines are disabled when motion is unavailable. | Avoids introducing motion before visitors can reach the main page. |

## Behavior notes

- Operating-system reduced motion always wins. The toggle is disabled while `prefers-reduced-motion: reduce` is active.
- The manual setting is stored as `motionDisabled` in `localStorage`.
- The static background still renders its WebGL scene; it no longer adds cursor or automatic ripple movement. If device performance becomes a concern, the next improvement would be pausing the renderer completely while motion is off and resuming it only when the preference changes.

## Visual recommendations

1. Keep the background opacity low enough that headings and body copy remain the strongest visual layer. The current `opacity-70` treatment is worth reviewing on small screens.
2. Avoid increasing the yellow highlight intensity or wave amplitude. Bright, high-contrast movement is more likely to cause eye strain than a slow, low-contrast texture.
3. Test with keyboard navigation, browser zoom, a simulated reduced-motion preference, and a real mobile device. Confirm that the toggle has a visible focus ring and that content remains readable with the background disabled.
4. Prefer short, purposeful interaction feedback for controls. Decorative continuous motion should remain opt-in through the motion setting.

## Files changed

- `src/App.tsx` — system preference detection, persistence, and motion state.
- `src/components/Navbar.tsx` — accessible motion toggle.
- `src/components/ui/wave-grid-background.tsx` — controllable ripple and camera motion.
- `src/pages/LoadingScreen.tsx` — reduced-motion loading treatment.
- `src/index.css` — reduced-motion fallbacks and easing tokens.
- `src/pages/home.tsx`, `src/pages/About.tsx`, `src/pages/Contact.tsx` — pass the shared motion controls to each header.
