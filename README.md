# danieldearrudadestro.github.io

Personal academic portfolio website in **English** for **Daniel De Arruda Destro**, built to present education, extracurricular programs, and multi-year knowledge olympiad medals (2024–2026) to international universities and employers.

## How to customize / Como personalizar

All placeholder content lives in a **single file**: [`js/data.js`](js/data.js). You do not need to edit HTML or CSS to update your information.

1. **Profile & Photo** — Edit `profile` in `js/data.js`. To add a portrait photo, put it at `assets/profile.jpg` and set `photoUrl: "assets/profile.jpg"`.
2. **Education (Elementary → High School)** — Fill in school names, cities, dates, GPA/standing, and highlights inside `education`.
3. **8 Extracurricular Courses** — Replace the 8 entries inside `courses` with real titles, providers, hours, years, outcomes, and optional certificate links.
4. **11 Knowledge Olympiads (2024–2026)** — Each olympiad has a `medals` array that supports **multiple medals across different years or even multiple medals in the same year**:
   ```js
   medals: [
     { year: 2024, tier: "bronze", award: "Bronze Medal", detail: "National Stage" },
     { year: 2025, tier: "silver", award: "Silver Medal", detail: "Regional Stage" },
     { year: 2025, tier: "gold", award: "Gold Medal", detail: "National Stage" },
     { year: 2026, tier: "gold", award: "Gold Medal", detail: "National Stage" },
   ]
   ```
   Supported `tier` values: `"gold"`, `"silver"`, `"bronze"`, `"honorable"`, `"placeholder"`.

## Structure

- `index.html` — Semantic page structure
- `css/styles.css` — Modern light/dark design system, responsive layout, print-to-PDF CV styles
- `js/data.js` — Editable portfolio data (profile, education, 8 courses, 11 olympiads)
- `js/app.js` — Dynamic rendering, olympiad filters, timeline/grid view toggle, course modal, contact helpers

## Included Olympiads

1. OBA — Brazilian Olympiad of Astronomy and Astronautics
2. MSF — International Mathematics Without Borders Olympiad
3. Kangaroo — Kangaroo Mathematics Olympiad
4. OBGP — Brazilian Olympiad of Geopolitics
5. OBMF — Brazilian Olympiad of Financial Mathematics
6. OBLI — Brazilian English Language Olympiad
7. OP — Portuguese Language Olympiad
8. O2 — Brazilian Ocean Olympiad
9. ONC — National Science Olympiad
10. ONEE — National Energy Efficiency Olympiad
11. OLITEF — National Treasury Financial Education Olympiad
