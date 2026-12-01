# Contribution page

Planned site page. This document describes the page only. It is not implemented yet.

The page is titled **Contribution**. It recognizes people who show up often for Salamander Tech Hub, and it shows the tech stacks the community actually works in. It sits beside About: About names the founders and core team; Contribution names the people shipping in the repos, workshops, and events.

## Why this page exists

Home already reports community scale (members, contributions, events). About already names the people who hold roles. Neither answers two questions a visitor actually has:

- Who has been contributing lately?
- Which stacks can I join with?

The page answers both without turning contribution into a contest. People are listed because they contributed, grouped by how recently they showed up. There is no 1st, 2nd, or 3rd place, and no score sorted by commit count. Reviews, docs, design, events, and mentoring count the same as code.

## Route and navigation

| Item | Value |
| --- | --- |
| Title | Contribution |
| Path | `/contribution` |
| Nav label | Contribution |
| Placement | After About, before Contact |

When this is built, add the route in `src/App.tsx` and the nav item in `src/data/Menu.ts`. The page uses the same chrome as About and Contact: navbar, footer, and the existing dark theme (yellow on black).

## Page structure

1. **Intro.** Short heading and one paragraph: this is a record of people who contribute often, and of the stacks they work in. Invite a first-time contributor to start from an issue, not from comparing themselves to the list.
2. **Stack map.** A row of stack tags (for example React, TypeScript, Flutter, design, docs). Selecting a tag filters the people below to that stack. The tags are a way to find a lane, not a ranking of stacks.
3. **Contributor sheet.** Cards or rows, grouped into two bands:
   - **This month** — people with a recent, nameable contribution.
   - **Regulars** — people who keep showing up across months.
4. **How to appear here.** A short close: open an issue or pull request, help at a workshop, or write docs. Link to the GitHub org and to [CONTRIBUTING.md](../CONTRIBUTING.md).

Each person on the sheet shows:

- Name
- One line on what they did (a merged pull request, a workshop, a doc, a review)
- Stack tags
- Optional link (GitHub, or another public profile they want listed)

Avatars are optional. Skip them until there is a photo or GitHub avatar the person is fine publishing.

## Data

Start with a hand-curated list in `src/data/contributors.ts`. A maintainer updates it when someone ships something worth naming. That keeps the page accurate and keeps the community in control of who is featured.

Each entry:

```ts
type Contributor = {
  name: string;
  note: string;
  stacks: string[];
  band: "this-month" | "regular";
  url?: string;
};
```

Live GitHub statistics can replace hand updates later, once the sheet is worth automating. Until then, do not pull contribution counts into the page. Counts drift toward a ranking, and they miss events, docs, and mentoring.

## Out of scope for the first version

- Ordinal ranks, points, or a sorted “top contributors” table
- Automatic scoring from the GitHub API
- A separate profile page per person
- Editing the list from the website (the list lives in the repo)

## When implementing

- Page component: `src/pages/Contribution.tsx`
- Data: `src/data/contributors.ts`
- Reuse existing cards and badges (`src/components/ui/card.tsx`, `src/components/ui/badge.tsx`) so the sheet matches the Community section on Home.
- Keep copy consistent with the mission: learn in public, land a real pull request, leave notes where the next person can find them.
- Add the route to the Explore list in [README.md](../README.md) once the page is live.
