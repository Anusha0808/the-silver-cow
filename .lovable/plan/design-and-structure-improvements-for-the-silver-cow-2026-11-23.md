# Design and structure improvements for The Silver Cow

## What feels off right now
- The home page is long: hero, stats, topic map, mentors, video, blog, reviews, price. Visitors who only want "what, when, how much" have to scroll a lot.
- The price and dates appear only at the very bottom.
- The visual style is mostly cream boxes of similar weight, so nothing stands out as "the main thing".
- The cow name isn't used visually yet — no mascot or personality.

## Suggested structure (home page, top to bottom)
1. **Hero** — "The Silver Cow", one line: "A 7-day USACO Silver camp by two olympiad medalists", plus a small fact strip: Dec 26 · 7 days · 28 hours · $200, and a "Register" button right there.
2. **Meet us** — the joint video next to two short mentor cards (medals as small pills). Trust comes early.
3. **What you'll learn** — the interactive topic map, with a link to the full syllabus.
4. **How a day works** — simple timeline: lecture → team problem solving → wrap-up. Explains "teams" clearly.
5. **What students say** — reviews (Nik's first).
6. **FAQ** — who it's for (Bronze passed / Silver aiming), time zone, recording, what's not included (no 1:1 code review), refunds.
7. **Price card + register** — kept at the end as you asked.
- Blog moves off the home page to its own page (link in menu and footer), keeping the home page focused.

## Visual ideas
- A small hand-drawn cow doodle used in the logo, the hero corner, and the footer — gives personality without looking AI-made.
- One accent color (silver-grey with a warm ink accent) used only on buttons and highlights.
- Bigger, bolder headline type; fewer boxed cards, more open space.
- Sticky slim top bar on scroll with "Dec 26 · $200 · Register".
- Mobile: fact strip wraps into 2×2, topic map becomes a swipeable list.

## Other pages
- **Who are we** — add photos and a "why we started this" paragraph.
- **Syllabus** — add sample problems per day.
- **Register** — show a summary box (dates, price, what's included) beside the form.

## Technical notes
- Add FAQ and "how a day works" data to `src/lib/camp.ts`; new sections in `src/routes/index.tsx`.
- Cow doodle as an inline SVG component; tokens in `src/styles.css`.
- Remove blog section from home only; `/blog` stays.
