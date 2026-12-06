# leona.health/en, finished in English (concept)
Unsolicited concept by Dhruv Paleja, not affiliated with Leona.

Live: https://leona-by-dhruv.chindhru.workers.dev

Checked 6 Dec 2026: leona.health/en has an English page body, but its title, meta description, Open Graph title/description and share image are all still Spanish, and the section heading "Nunca dejes un paciente sin respuesta" is untranslated. /pt-br already has Portuguese title and description, but shares the same Spanish image. The share image is an .avif file (worth checking in Meta's Sharing Debugger; a JPG is the safe choice). The sitemap lists 120 URLs, and 51 of them are funnel, thank-you, error and test pages in three languages (/abc, /forms-copy, /calendar-fail, /home-vps...).

What's here, in Leona's own design (Neue Montreal and Inter from their CDN, #160055 / #25008e on #f6f4f0, their film, screens and logos):
- A WhatsApp-style share preview: pick ES / EN / PT and flip between today's link card and the finished one.
- Finished Webflow page fields for all three locales with copy buttons, and three 1200x630 JPG share cards (site/public/og/).
- A sitemap cleaner built from their real sitemap: 69 to keep, 51 to noindex, with a copyable cleaned sitemap.xml.

Built with Vite, React, Tailwind 4, framer-motion and lenis.

```
cd site && npm install && npm run build
```

The logo, fonts, film, app screens, illustrations and logos belong to Leona and their owners.
