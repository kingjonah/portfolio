# jonahking.com

Self-hosted portfolio for the artist Jonah King, replacing his Cargo site. Astro static site, content in Markdown.
The full brief is `SITE-BRIEF.md` (Version 3). Read the relevant section before any non-trivial work. Jonah is the client and has the final word; where he and the brief disagree, he wins.

Current state: LIVE. Jonah approved the site for publication on 3 December 2026; jonahking.com and www.jonahking.com serve the launch build (PUBLIC_LIVE=true), open to search engines, with Google Analytics. All content is published (`draft: false`) except the held projects. Jonah keeps editing: every push to main deploys to jonahking.com within minutes. Not built: press kit PDF, press quotes, lightbox, redirects. Open questions are in `docs/content-inventory.md` section 4. Update this line as things change.

## Never do without Jonah's explicit yes in chat

- Change DNS, cancel Cargo, or touch anything at GoDaddy, Squarespace or Google Workspace (he does registrar changes himself, from steps we write)
- Push to main without being asked: the site is live, so every push to main publishes to jonahking.com straight away
- Publish any fact that could not be verified against the CV or a primary source
- Publish anything about Detainment or gr00t (in development). HAG is not going ahead; leave it off
- Send email, post anywhere, or tick boxes in his Notion databases. Read from Notion; do not write to it
- Build past a checkpoint (brief section 15) without his sign-off

- Publish or show Bitter Oysters. Jonah is holding it back (27 November 2026): `hold: true` in its `index.md` keeps it out of the feed and the build until he says otherwise
- Publish or show Hybrid Drift. Held back (29 November 2026) until Jonah has more details and images; same `hold: true` switch

## Voice rules (brief section 9.1)

- British spelling: organise, colour, centre, programme, catalogue, aluminium, grey
- No em dashes (U+2014), ever. Avoid en dashes in prose. Year ranges in prose: "2017, ongoing" or "2017 to 2019" (project dates never use a range, see Design rules). Search content for U+2014 before every commit
- Plain, grounded, specific. Say what the work is and what the visitor does
- Banned: liminal, transformative, groundbreaking, cutting edge, at the intersection of art and technology, unprecedented, journey (unless literal), deeply resonant, the piece asks questions about, interrogate, intervention, robust, world-building of possibility, radical reimagining, paradigm shift, stakeholders. Go easy on embodied, situated, foregrounds
- No setup-tease phrases, no paired-fragment reversals, no "invites the viewer to consider"
- Project description order: name it plainly; what the audience does; what the work does; the stakes; current stage if relevant
- Keep Jonah's wording where it is good. Clean it, do not replace it
- New copy is a draft until Jonah approves it: `draft: true` (the schema default) keeps it off the live site. Since launch (3 December 2026) all approved content carries `draft: false`; set that on new parts and projects once Jonah approves them, or they will not appear
- Titles: "Leisure Sports | Jonah King"
- Pronouns: Jonah's are he/they. Use they/them in bios and all third-person copy (Jonah, 27 November 2026)
- Leisure Sports: name the two men by their actual names, Joseph Miller and Richard Milanesi (read from Clima and the film page; Wilson and Morgan appear only in the web timeline). It is Rockford Art Museum, never Rockford Museum of Art

When sources conflict (order of trust: Jonah, CV PDF, Notion Work Descriptions, current site, venue pages), do not pick silently. Add it to the questions for Jonah (brief section 13).

## Design rules (brief sections 4.5, 6.2, 7)

- Recreates Cargo template Wireframe N690 dark (https://jonahtester.cargo.site/). Never copy Cargo code, fonts or assets
- Background #191919, text white at 85%, secondary text white at 60% or more. No accent colour, no radius, no shadows
- Libre Franklin only, self-hosted, two font files at most, small near-single size (14 to 15 px)
- Home: fixed header (Jonah King left; Projects, Writing, About right, each a section of the home page, the current one underlined as you scroll), single-column project feed, Writing and Talks (`#writing`, his own texts and the presentations he designed, no panels or invited talks), About section (`#about`, `#cv`), footer (Top, Email, IG). Jonah, 29 November 2026: no statement lines; no Press page (deleted at Jonah's request; the selected press list stays in `src/data/press.ts`, unused, until he decides where it goes); About links are Full CV / Bio / Headshot as on the live site; headshot credit "Photo by Camila Galaz"; image captions 12px everywhere
- Feed order (Jonah, 27 November 2026): chronological, newest first, by project date. A project shows one year, never a range: its year of completion (`yearEnd`) if set, otherwise `yearStart`; "2017, ongoing" only where ongoing. `status` no longer affects order. Only All My Friends Are In The Cloud is ongoing. Honey Fungus is dated 2025 and every showing before SXSW (March 2025) is marked work in progress; Leisure Sports is dated 2022
- Feed entry: one 3:2 media item linking to the project page, then two columns: title and years; medium and one line
- One page per project with all its parts as anchored sections. Parts never get their own pages
- Project pages use shared modules on one 12-column grid and one spacing scale. No module exists for one project only
- Jonah, checkpoint 2 (overrides brief 6.2): everything on a project page sits in the same middle eight columns as the home feed; only an ultra-wide lead image runs edge to edge. Every part runs in one order: header, media, then text left with details right. Titles (Jonah, 29 November 2026, replacing the large titles of checkpoint 2): project, part and feed titles follow the live site, in capitals at regular weight, 14pt with 0.03em letter-spacing. The favicon is the live site's own `.ico`
- About (home, `#about`): follows the live Profile page, links then bio with headshot, inside the feed column. No CV list, no press excerpts
- No carousels, slideshows, autoplay, custom cursors, pop-ups, or decorative animation
- Links (Jonah, 29 November 2026): no hover animation. Main titles (feed titles, header) show a 1px underline on hover; underlined links keep their line and change colour; small links and incidentals change colour. External links open in a new tab. No "Fig." numbers under images; captions only. Project-level links (Project website, Festival deck) are plain outlined buttons: 1px border, no radius, hover a colour change only, a clear white outline on keyboard focus. The About link lands with the divider just behind the header and the first line about 7.5% down the screen (`#about` scroll-margin-top)

## Images and video (brief section 8)

- Feed stills: 3:2 crop, each crop approved by Jonah. Project pages: never crop, true aspect ratio
- Only sharp, straight, colour-accurate images. Flag poor ones to Jonah instead of using them
- Responsive sizes (about 480, 800, 1200, 1600, 2400) in AVIF and WebP with JPEG fallback; width and height always set; lazy-load below the first screen
- Every image has alt text (what is visible, one sentence) and a caption: Title, year. Medium. Dimensions or duration. Edition. Installation view, Venue, City, year. Photo: Name
- Strip location metadata. Masters stay out of git and out of the build. They live at `D:\PILLARS\[02] Studio\Jonah-King_Press_Kit_Images` (listed in `content-sources/masters-manifest.json`); read from there, never write. Stay out of the other Studio folders (contracts, IDs, finances). Other read-only sources: the project archive at `E:\🔴 PROJECT ARCHIVE` (by year), exhibition photos at `D:\VAULTS\[01] Exhibition Documentation`, press clippings at `D:\VAULTS\[02] Press Documentation`. Jonah's own descriptions of pre-2016 work are on the Wayback copy of kingjonah.com
- Hover loops, feed only: silent MP4 plus WebM, 4 to 10 s, under about 2 MB, `preload="none"`, source loaded on first hover, play on hover or focus only, never on touch devices or with reduced motion. Never GIFs
- Full videos: Vimeo behind a click-to-play facade with do-not-track. Nothing plays on page load, with one exception (Jonah, 29 November 2026): the Honey Fungus teaser at the top of its page autoplays muted and looping (`autoplay: true` on the project's `video`), except with reduced motion

## Content model (brief section 10.3)

```
src/content/projects/<project>/index.md     project (kind: project)
src/content/projects/<project>/<part>.md    part of it (kind: part), rendered as a section
src/content/writing/<slug>.md               standalone texts and talks
src/data/site.ts | press.ts                 bio and contact; selected press list
public/texts/                               Jonah's own essays as PDFs
src/assets/projects/<project>/              processed source images
src/assets/fonts/                           Libre Franklin plus its licence
content-sources/                            raw material, never published (Cargo and Wayback exports, Notion snapshot)
docs/content-inventory.md                   per-project inventory, image counts, open conflicts
scripts/                                    cargo-export.py, wayback-export.py, masters-manifest.mjs, contact-sheets.mjs
```

Schemas are in `src/content.config.ts`. Part `type`: work, exhibition, text, talk, commission, edition. Optional `layout` picks the module; otherwise the default for its type (brief 6.2).

URLs: `/` (with `#writing` and `#about`), `/work/<project>/`, part anchors `/work/<project>/#<part>`. Writing and Talks lives on the home page, not its own page. Lower-case hyphenated slugs. Never change a published URL without adding a redirect (brief 11.2).

## How to

- Add a part: create `src/content/projects/<project>/<slug>.md`, add images to `src/assets/projects/<project>/`, set `order`, preview, commit, push
- Add a project: new folder with `index.md`, set `status` and `order`, add a 3:2 feed still (crop approved) and optionally a hover loop, add redirects
- Add a news item: add a line to the relevant project's `history` (or to Writing and Talks). Tick the Website box in Notion NUGGETS! only if Jonah asks
- Update the CV: Jonah edits his Google Doc; the site only links to it (About and Press)

## Working here

- `npm run dev` (use `astro dev --background`; manage with `astro dev stop|status|logs`), `npm run build`, `npm run preview`
- Images: add the source to `scripts/image-sources.json`, run `node scripts/prepare-images.mjs`; it writes uncropped 2400 px JPEGs to `src/assets/projects/<project>/`. Hover loops go in `public/loops/` (ffmpeg, silent, 1200 x 800)
- Drafts are visible in dev (`npm run dev`). The deploy build sets `PUBLIC_LIVE=true` (in `.github/workflows/deploy.yml`), which leaves out everything marked `draft: true`
- Modules are in `src/components/modules/`; `Part.astro` picks them from a part's `layout`. Tokens (grid, spacing scale, type) are at the top of `src/styles/global.css`
- Astro 7, dependencies pinned to exact versions. Docs: https://docs.astro.build
- Search: the site is live and open to search engines. `Base.astro` adds `noindex` only to builds without `PUBLIC_LIVE=true` (local builds). The pages.dev copy carries `X-Robots-Tag: noindex` (`public/_headers`), so only jonahking.com is listed. Every page has a canonical link to jonahking.com, a description, sharing tags (Open Graph, a 1200 x 630 image: the project feed still, or a Honey Fungus still on the home page) and schema.org data (Person, plus CreativeWork on project pages). `/sitemap.xml` and `/robots.txt` are generated from the visible projects; held projects stay out
- Analytics (Jonah, 3 December 2026): Google Analytics 4, ID `G-1YQY2L8V62`, in `Base.astro`, on built pages only (staging and live, never `npm run dev`). No cookie banner yet: GA sets cookies, so EU visitors may need one before launch; ask Jonah
- Budget: home page under about 1 MB with no interaction, LCP under 2.5 s, Lighthouse 90+ (brief 10.2). Minimal JavaScript
- The email DNS change and the website DNS switch happen on different days. The website switch never touches MX or TXT records
- Key dates: Columbia page (15+ stills, no slideshow) live by 15 December 2026; no DNS switch while Jonah is travelling (late December to about 18 January)
