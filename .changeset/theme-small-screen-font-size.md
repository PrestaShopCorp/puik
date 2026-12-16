---
"@prestashopcorp/puik-theme": patch
---

fix: [Theme] apply the small-screen body font size

The `body` font size meant for screens of 320px and less never applied: the media query read a CSS custom property, which browsers ignore, and the font size referenced a variable missing from the compiled CSS. Text now uses the `text-sm` size (14px) on those screens, as intended.
