# Vasu Sadariya — Portfolio

I'm Vasu Sadariya, an AI & backend engineer and final-year ECE student at NIT Surat.

This is my interactive 3D portfolio. Scroll through the hero, open the paintings for my
work timeline and projects, or hit **Quick view** for a plain, fast version of everything.

🔗 Live at [vasusadariya.dev](https://www.vasusadariya.dev/)

## Tech stack

- Next.js 15 (App Router)
- React Three Fiber + drei, Three.js
- GSAP, Zustand, Tailwind CSS

## Editing content

All text lives in `app/constants/`:

- `work.ts`: timeline points in the 3D "Work and Education" painting
- `projects.ts`: project and skill cards (keep about 8 projects in `PROJECTS`; older ones go in `ARCHIVED_PROJECTS`)
- `profile.ts`: Quick View content (summary, experience details, leadership, awards, links)
- `footer.ts`: footer links

## Local development

```bash
npm install
npm run dev
```

## Credits

3D models from Sketchfab, used under Creative Commons:

- [Dalí, The Persistence of Memory](https://sketchfab.com/3d-models/dalithe-persistence-of-memory-ab3e99facbdb4d9d8661d3f07815638e) by arloopa (CC BY 4.0)
- [Wanderer above the sea of fog](https://sketchfab.com/3d-models/wanderer-above-the-sea-of-fog-518e605e9b734c86aab5bc22f9797f77) by betocarrillo (CC BY-SA 4.0)
- [Residential Window](https://sketchfab.com/3d-models/residential-window-ae11104237314463a61251fd46ded4b4) by AleixoAlonso (CC BY 4.0)
