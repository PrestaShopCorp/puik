---
"@prestashopcorp/puik-components": patch
---

fix: [NotificationBar] do not start the message rotation during server-side rendering

With several messages, rendering the component on the server (Nuxt, VitePress) left an interval running that crashed the process 5 seconds later (`Cannot read properties of undefined (reading 'classList')`). The rotation now only starts once the messages are rendered in the browser.
