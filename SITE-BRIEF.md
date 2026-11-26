# jonahking.com rebuild: brief for Claude Code

Source: Notion page "jonahking.com Rebuild" (https://app.notion.com/p/4235d5840c088190a7b3f7d261447538), copied 25 November 2026. If the Notion page changes, re-copy it here.

Version 3, 26 November 2026 (adds project page layouts that follow the content within one design system, section 6.2; version 2 added the design reference, section 4.5). Written for Claude Code, to be read in full before any code is written. Jonah King is the client and the final word on everything here. Where this brief and Jonah disagree, Jonah wins.

The same brief as a Markdown file ([SITE-BRIEF.md](http://SITE-BRIEF.md)) is what goes into the Claude Code project folder.

---

## 0. How to use this brief

1. Put this file in the root of the new project folder, with these alongside it in a `content-sources/` folder:
   - `Jonah King CV 2025.pdf` (the current CV, which already includes some 2026 entries)
   - `VISIBLE_v1.0.pdf` (optional: the book this brief draws its design rules from; everything you need from it is summarised in section 4)
2. Read the whole brief. Then create a short `CLAUDE.md` in the repo that captures, for every future session: the voice rules (section 9), the content model (section 10.3), the image rules (section 8), how to add a project, component or news item (section 16), and the "never do without asking" list below. Keep [CLAUDE.md](http://CLAUDE.md) under about 150 lines and point back to this file for detail.
3. Work in the phases in section 15. Each phase ends at a checkpoint where you stop and show Jonah what you have. Don't build past a checkpoint without his sign-off.
4. Ask Jonah the questions in section 14 at the start of the relevant phase, not all at once on day one.

Never do these without Jonah's explicit yes in the chat:

- change DNS, cancel Cargo, or touch anything at GoDaddy, Squarespace or Google Workspace (Jonah does registrar changes himself)
- publish the site to the live domain
- publish any fact you couldn't verify against the CV or a primary source
- publish anything about Detainment or gr00t (both in development)
- send email, post anywhere, or tick boxes in Jonah's Notion databases

---

## 1. The goal

Replace the current Cargo site at [jonahking.com](http://jonahking.com) with a self-hosted, professional portfolio that Jonah owns outright and that Claude Code can edit on request. The site is organised as a portfolio of projects. Each project is a body of work, and the individual works, exhibitions, texts, talks and editions that make it up are nested inside it. Leisure Sports is one project, with How The West Was Won, Ritual Weaponry, The History of Golf and the rest inside it. Honey Fungus is one project, with the VR work, the installation, the prints, the WebVR version, its exhibitions and festival run inside it. And so on.

Jonah wrote this himself in his Notion MAKING page: "The portfolio is exactly that: a portfolio of projects." Build to that.

The site should look calm, serious and well made, like infrastructure that gets out of the way of the work. It should load fast on a phone, be readable by a curator in 90 seconds, and need no weekly maintenance.

**The look is set.** Jonah has chosen a Cargo template, Wireframe N690 (dark version), as the visual reference. Recreate its layout and feel from scratch in the self-hosted build; don't copy Cargo's code, scripts, fonts or assets. Section 4.5 describes it in detail. In short: the home page is a single column of projects, each shown as one large clickable image or loop with simple text underneath, and each opens a detailed project page holding all of that project's parts, texts and links.

---

## 2. Who reads this site, and what they need

Design every page for someone with under 90 seconds and no prior knowledge of Jonah.

- Curators and festival programmers (XR festivals, museums): what the work is, what it looks like installed, technical format, where it has shown.
- Gallerists (Hesse Flatow in New York is a warm connection; Clima in Milan has shown him): finished objects with clean tombstones (title, year, medium, dimensions, edition), installation views, and a sense of a coherent body of work.
- Hiring committees: Jonah is applying for a tenure-track Visual Arts post at Columbia (see section 3). Their application needs a live link to a website page showing at least 15 still images, with no slideshows. Their programme areas are Moving Image, Sculpture and Expanded practice, so installation and sculpture should read clearly, with the immersive technology presented as method rather than headline.
- Journalists: a press kit page that lets them write a piece in ten minutes.
- Collaborators, students and lecture bookers: writing, talks and a clear contact route.

---

## 3. Deadlines and constraints

- **18 December 2026, Columbia application.** Jonah's internal deadline for the Columbia School of the Arts application (review begins 10 January 2027). It needs a live link to a page with 15 or more still images, no slideshows or carousels. Aim to have at least one flagship project page meeting that standard live by 15 December. If the new site isn't ready, make sure an equivalent page exists on the Cargo site instead, and tell Jonah early.
- **Travel, late December to mid January.** Jonah is in Europe from late December until before 18 January. Do the DNS switch before he leaves or after he's back, never while he's away.
- **Email is mid-migration.** [studio@jonahking.com](mailto:studio@jonahking.com) is being moved off Google Workspace to forwarding through ImprovMX (Notion action item linked in section 12). The website DNS switch and the email DNS change must happen on different days, and the website switch must never touch MX or TXT records.
- **Cargo images die with Cargo.** All current images are served from [freight.cargo.site](http://freight.cargo.site). Download everything you need before Cargo is cancelled, and keep Cargo running until the new site has been live and verified for about two weeks.
- **Domain.** [jonahking.com](http://jonahking.com) is registered at GoDaddy (renews each July). Jonah does the GoDaddy changes himself, following steps you write for him (section 11.3).

---

## 4. Design principles (from VISIBLE, adapted)

Jonah wants the site built on the guidance in VISIBLE: An Emerging Artist's Field Guide to Being Noticed (James Carter, 2026), especially Chapter VIII, "Your minimum viable website", plus Chapters V to VII and XII. Jonah also has a chapter-by-chapter summary in Notion ("VISIBLE: full techniques report", link in section 12). The rules below are a summary in our own words. The book governs structure, content and quality; the Cargo template in section 4.5 governs the look. Where the two differ, follow Jonah's decisions as recorded in section 4.5.

### 4.1 The rules

1. **The website is professional infrastructure, not a creative project.** It works when visitors notice the work and barely notice the site. Prefer a slightly plain, fast, well-typeset site to a clever one.
2. **No design that draws attention to itself.** No experimental display fonts, no custom cursor, no hidden or hamburger-only navigation on desktop, no animation for its own sake, no video or music that plays on its own, no carousels or slideshows. (Moving media in the feed plays on hover only; see section 4.5.)
3. **Home page does one job: get the visitor to the work.** In this build the home page is the project feed itself (section 4.5): name, a two-line statement, then the projects. No list of recent shows, no news, no pop-ups.
4. **Work comes first and is shown cleanly.** Consistent image treatment. Every work carries title, year, medium, and dimensions or duration. Current work leads; older work is available but doesn't crowd the front.
5. **The core content:** work, statement and bio, CV, press, contact. In this build they live in the home feed, the About section on the home page, and the Press page (section 4.5). Contact is a plain email address, not a form, plus the Instagram handle.
6. **CV:** reverse chronological, downloadable as a PDF, same typography as the site, filename `jonah-king-cv-2026.pdf` (update the year when it changes). Years on the left, details on the right, venues in bold or small caps, one column, plenty of white space. No home address, no phone number, no photo. A short, well-chosen CV reads as confident.
7. **Press page only because there is press.** Jonah has real press (Variety, Cineuropa, Voices of VR, Artforum, NPR, The Irish Times, Mousse, The Washington Post, artnet). Include a press kit: a 200-word and a 400-word third-person bio, the 150-word statement, two or three of the best quotes, a link to a folder of high-resolution press images (at least 2,000 px on the long edge, 3,000 if possible, each with caption, credit, date and usage rights), and contact details.
8. **Leave out anything that won't be maintained.** No blog. No shop unless Jonah commits to running one. Newsletter link only because a list exists (about 3,000 subscribers on Buttondown); a plain link, never a pop-up. No Substack link until there are posts. No testimonials from teachers, no guestbook, no wall of social icons.
9. **Speed and mobile are not optional.** Most visitors arrive from an Instagram bio link on a phone, often on a slow connection. If a page takes more than about three seconds, most leave. Test every page on a real phone.
10. **The site must not need Jonah.** Once built, it runs by itself. No plugins to update, no logins to babysit.
11. **Professional email on the domain.** [studio@jonahking.com](mailto:studio@jonahking.com) stays the public address.

### 4.2 Where Jonah's site departs from the book, and why

VISIBLE is written for emerging artists. Jonah is mid-career: museum collections (Walker Art Center, Irish State Collection, Arts Council of Ireland), a SXSW world premiere, solo shows in Milan, Seoul, New York and at a US museum, and a teaching career. So:

- **More than one body of work, by design.** The book says to show only the current series. Jonah's practice is a set of long-running projects, and showing them as distinct, named bodies of work is exactly what the book's "series consistency" principle asks for. The nesting does the editing: the home feed stays short (roughly eight to twelve projects), and the depth sits inside each project.
- **A Writing and Talks section.** The book warns against content you won't maintain. Jonah's practice runs in cycles that each produce an essay, a lecture and a film, and his goals include public speaking. Writing and talks are part of the work, so they get a proper index. They also appear inside the project they belong to.
- **Credits and support.** Immersive works are collaborative and publicly funded. Credits and funders belong on project pages (funders expect it), set quietly below the images.
- **A selected CV on the site.** Jonah's full academic CV runs to nine pages. The site version should be selected and trimmed (two to three pages). The full CV stays off-site for academic applications. Confirm with Jonah (section 14).
- **Moving media, on hover only.** The book says no autoplaying video. Jonah wants video loops and GIF-like movement in the feed. His decision: every project shows a still by default, and its loop plays only while the cursor is over it (or it has keyboard focus). Phones and tablets only ever see the still. Nothing moves on page load. This keeps the book's speed and calm while letting the work move when someone shows interest.
- **A dark site.** The template is dark (near-black background, off-white text). That suits VR and video stills. Check that sculpture and installation photographs still read well against it, and flag any that don't.

### 4.3 What the book's seven "seeable" properties mean for this site

The book gives seven properties of work that travels: thumbnail legibility, series consistency, a specific subject, an emotional or conceptual hook, a narrative hook, technical competence, and something slightly at odds with the moment. For the site:

- **Thumbnail legibility.** Every feed image must read at small sizes. Before signing off the feed, view it at phone width and as a grid of 50 px thumbnails and check each image can be told apart. Pick thumbnails for clarity, not for being the "best" image.
- **Series consistency.** Name each body of work, group its images, and write about it as a body of work. The project-and-component structure is the main tool for this.
- **Specific subject, visible fast.** Every project needs one plain sentence a stranger could repeat. Drafts are in section 9.2.
- **Narrative hook.** Each project page should make its story easy to retell (two retired Californian golfers playing an endless round in the Mojave; an embrace that dissolves as it rises up a column of screens; a body that comes apart into a fungal network). Put it in the opening lines, plainly.
- **Technical competence.** Only resolved work and well-photographed images go on the site. If an image is soft, colour-cast or skewed, flag it to Jonah rather than using it.

### 4.4 Words around the work

The statement and all project text follow the book's statement framework (section 9.3): say what is physically made, why these decisions, and what conversation it belongs to. Specific, not clever or misty. This lines up exactly with Jonah's own voice rules (section 9.1).

### 4.5 Design reference: Cargo template Wireframe N690 (dark)

- Template preview: [https://cargo.site/templates/preview/3396867](https://cargo.site/templates/preview/3396867)
- Jonah's untouched copy of it (easier to inspect): [https://jonahtester.cargo.site/](https://jonahtester.cargo.site/)
- Its light sibling, for comparison only: [https://cargo.site/templates/preview/3394546](https://cargo.site/templates/preview/3394546)

Open Jonah's copy in a browser before designing anything, and keep it open side by side with your build at checkpoint 2. Recreate the layout and proportions; don't copy Cargo's code, scripts, fonts or images.

**What the template does (as built in Cargo):**

- Background #191919, text white at about 85% opacity, a fainter grey (white at about 40%) for secondary text. Zero border radius, no shadows, no decoration.
- One small, plain sans typeface throughout, around 14 to 15 px, used at a single size for nearly everything.
- A fixed header pinned to the top: site name on the left, "About" on the right.
- A two-line statement at the top of the page, under the header.
- A single-column feed of projects. Each project is a full-width media block at 3:2, followed by a two-column text block (two equal columns, small gutter): title and year on the left; type, two short detail lines and a faded paragraph on the right. Several blank lines between projects.
- In Cargo, each media block is a two-slide slideshow advanced by clicking the left or right half. **This build replaces that** (see below).
- Further down the same page, an About section: information, email, Instagram, a short bio, then Education, Solo Shows and Group Shows set out as a simple multi-column CV.
- At the bottom: "Top ↑", Email, IG.

**Jonah's decisions for this build (25 November 2026):**

1. **Self-hosted recreation.** Build the look in the static site (section 10), owned by Jonah. Not on Cargo.
2. **One clickable media item per project in the feed.** No slideshows. The whole media block and the title both link to the project page.
3. **Motion on hover only.** Each item shows a still by default. If the project has a loop, it plays while the cursor is over the item (and on keyboard focus) and stops, returning to the still, when the cursor leaves. Touch devices only ever show the still. Nothing plays on page load. Respect `prefers-reduced-motion` by never playing. Load the loop file only on first hover, so phones and casual scrolls never download video. Loops are short silent MP4 and WebM files, not GIFs (section 8.6).
4. **Feed text: title, years, one line.** Left column: project title, then years (for example "2018, ongoing"). Right column: the medium (for example "Video, sculpture, web") and the one-line description from section 9.2. No paragraph.
5. **About on the home page, plus two pages.** The About section sits under the feed, as in the template, and the header's About link scrolls to it. It holds: the short bio, the statement, contact (email, Instagram, newsletter), current roles, and a selected CV laid out like the template's Education and Shows columns, with a link to the CV PDF. Writing and Talks, and Press (with the press kit), each get their own simple page in the same style.
6. **One page per project, with all its parts on it.** No separate pages for individual works. Each part (a work, exhibition, text, talk) is a section on the project page with its own anchor, images, tombstone, short text and links.
7. **Typeface: Libre Franklin.** Free and open source (SIL Open Font License), self-hosted from the official files, using the variable version if available. Match the template's small, single-size feel. Don't load Cargo Diatype or ABC Diatype.

**Design notes for Claude Code:**

- The feed frame is 3:2, as in the template. Feed images may be cropped to fit that frame, since the feed works as an index, but choose each crop deliberately and get Jonah's OK on every one. On project pages, never crop. How The West Was Won is ultra-wide; for its feed image, propose either a detail crop or a letterboxed frame and let Jonah choose.
- Keep the faded secondary text at 60% opacity or more so it passes contrast checks (40% on #191919 is too faint for small text).
- The header needs room for two more links (Writing, Press) besides About. Propose: name on the left; Writing, Press, About on the right, in the same small type.
- Hover state on stills (when there's no loop): keep it minimal, for example no change at all, or a slight brightness shift. No zooms, slides or fades longer than about 150 ms.
- The project page has no equivalent in this template. Design it in the same language (same type, colour and spacing) using the layout modules in section 6.2. The references there are inspiration only, and every page must feel like part of one design.

---

## 5. Information architecture

### 5.1 Navigation

A fixed header on every page, text links only, as in the template:

Jonah King (links home) on the left · Writing · Press · About on the right

"About" scrolls to the About section on the home page (from other pages it goes to `/#about`). The project feed is the home page, so no separate Work link is needed; on project pages, add a quiet "Index" or back link to the feed.

Footer on every page, in the template's style: Top ↑, Email ([studio@jonahking.com](mailto:studio@jonahking.com), mailto), IG (@kingjonahking). The About section and Press page also carry the newsletter (Buttondown), representation (The Hybrid Studio) and "Jonah King Studio LLC". `/contact`, `/profile` and `/about` should all redirect to `/#about`.

### 5.2 URL scheme

- `/` home: statement, project feed, About section (with `#about` and `#cv` anchors)
- `/work/<project>/` project page, for example `/work/leisure-sports/`
- Parts of a project are anchors on its page, for example `/work/leisure-sports/#how-the-west-was-won`
- `/work/` redirects to `/`
- `/writing-and-talks/` index; Jonah's own essays with full text get `/writing-and-talks/<slug>/`, linked from both the index and the relevant project page
- `/press/` (press list and press kit on one page)
- `/cv/` redirects to `/#cv`; `/jonah-king-cv-2026.pdf`

Lower-case, hyphenated slugs. Never change a published URL without adding a redirect.

### 5.3 The project and component model

- A **project** is a named body of work with one detailed page: title, years, one-line description, a 150 to 300 word text, a lead image or video, all of its parts as sections, a stack of still images, credits, support, exhibition and screening history, and selected press. In the feed it appears as one media item with title, years and one line.
- A **part** (called a component in the content files) is anything that belongs to a project: a work (video, VR, sculpture, print series, web project, performance, music video), an exhibition, a text, a talk, a commission or an edition. Each has a type and a tombstone. Every part is a section on its project's page, with its own anchor. Parts don't get pages of their own.
- Small parts (a single festival screening, a one-line press mention) don't need a section. They appear as lines in the project's history lists.
- A part has exactly one parent project but can list related projects. Texts and talks also appear in the Writing and Talks index.
- At the top of each project page, a short list of its parts that jumps to each section.

### 5.4 Proposed projects and their components

This is a draft built from the CV, the current site, and Jonah's Notion. Show it to Jonah as a checklist at checkpoint 1 and get his corrections before building content pages. Items marked (confirm) are judgement calls or conflicts listed again in section 13.

**Current projects (lead the feed, in an order Jonah chooses)**

**Honey Fungus** (2021, ongoing)

- Honey Fungus, VR experience and installation, 2025. World premiere, SXSW XR Competition 2025.
- Undersoil Terrarium, installation, 2025 (Notion Work Descriptions; confirm how it relates to the VR installation)
- Honey Fungus: WebVR, social VR version for Festival RealMix 0.2, Bogotá, 2022
- Honey Fungus: Specimens, nine digital C-prints, each a single edition, 16 x 16 in, 2022, shown at Guilty By Association, Brooklyn (curated by Karen Wong)
- Bitter Oyster 001, resin and Plexiglass, 2022, with Sue Huang (Notion tags it Honey Fungus; confirm whether it sits here or under Bitter Oysters)
- Exhibitions: National Taiwan Museum of Fine Arts, "Serendipitous Inspirations: Resonating Creative Frequency", 2025; HESSE FLATOW at EXPO Chicago, two-person booth with Kirsten Deirup, 11 to 14 April 2024; Governors Island, New York, May to October 2026; Plexus Projects, Bolivar Gallery, Urban Soil Institute at LMCC Arts Center, New Lab x New Museum, Moss Arts Center, William Benton Museum of Art (check each against the CV)
- Festivals: SXSW XR 2025 (world premiere), Ji.Hlava (international premiere), Maryland Film Festival, VR Fest MX, Miami Basel Art Tech Summit, Open World Animation Festival, Poppy Jasper International Film Festival, New Media Film Festival, SHAPESHIFT, InScience, FIVARS, Digital Arts Zurich (finalist), Sunrise, Bolton, Mansfield Town, MYCO Film Festival. Keep the festival laurels off the page as images (they clutter); list festivals as text, with the premiere first.
- Talks: Honey Fungus: Extended Ecological Bodies in VR (Virginia Tech, 2022); Honey Fungus: Undersoil (Festival RealMix, Bogotá, 2022); Tomorrow's Nature (VCUarts Qatar, 2022); Marymount College (2026)
- Texts: Unfathomable Intimacies (essay, 2020) and the Queer Flora, Fauna and Funga book chapter (Valiz, 2026); "Erotic Ecologies" text by Sue Huang
- Possibly related (confirm): Purple Jellydisc (performance, 2021) and Witches' Butter (workshop, VISUAL Carlow, 2021). Both are named after fungi and sit in the Honey Fungus development period. Ask Jonah whether they nest here or stand alone.
- Links: project site [honeyfungusvr.com](http://honeyfungusvr.com); festival deck (Google Drive link in section 12)
- Credits (from the current page): writer and director Jonah King; producer Alex Darby, The Hybrid Studio; VR production Pariah Interactive; reading Helga Hansen Logan; sound design Frank Sweeney; vocals Anna Roberts-Gevalt; mixing engineer Daniel Neumann. Supported by the Arts Council of Ireland, Stevens Institute School of Humanities, Arts and Social Sciences, Science Sandbox (Simons Foundation), NEW INC (New Museum), Lower Manhattan Cultural Council.

**All My Friends Are In The Cloud** (2017, ongoing)

- All My Friends Are In The Cloud, video sculptures, 2017, ongoing. Networked media, steel, LCD screens, 326 x 61 x 10 cm (Notion).
- Forecast, Meyohas Gallery, New York, 2017 (solo, curated by Sarah Meyohas; confirm this show presented AMFAITC)
- The Minefield Girl, Spotify commission, 2018, shown at Fotografiska Stockholm and Lightbox Gallery New York (curated by Sofie Ek and Blackdove; confirm it belongs here)
- Uncrossed, music video for Arto Lindsay, from the album Cuidado Madame (CV says 2017, current site says 2018; confirm)
- Harvest Gyre, interactive sculpture, 2019, University Galleries of Illinois State University (solo, curated by Zach Buckley). Depth and photogrammetry scanners, Python and three.js pipeline, networked media, steel, LCD screens, motor, wood, LEDs, 120 x 120 x 120 in. Creative producer Zach Buckley; fabrication Luke Lowers, Hananosuke Takimoto, Bret Williams, Jason Hoffman Studios. Supported by Alice and Fannie Fell Trust, Illinois Arts Council Agency, Meyohas Gallery, Wonsook Kim College of Fine Arts.
- Desire: A Revision from the 20th Century to the Digital Age, Irish Museum of Modern Art, 2019 (curated by Yuko Hasegawa and Rachel Thomas)
- Collection: Arts Council of Ireland, 70th anniversary acquisitions, 2022 (confirm this was AMFAITC)
- Talk: New Media Caucus Showcase, 2023
- In development: the participatory installation version, Onassis ONX Studio Fellowship, New York, 2026. Use only Jonah's approved short description: visitors step into a capture space and share an embrace, which becomes a dissolving 3D portrait added to a growing archive. No technical pipeline detail, no team list, until Jonah signs it off.
- Note: the current Cargo page at /amfaitc is half built (it still has "IMAGE GOES HERE" placeholders). Use its text and credits; don't copy its layout.

**Leisure Sports** (2018, ongoing)

- How The West Was Won, ultra-wide video, 2018. Clima lists it as 4K, 1:4 aspect ratio, 18 min 34 s, edition of 5. Notion lists it as three-channel HD video, 17 min 24 s. (Confirm format, duration and edition.)
- The Good News Is, He Thinks I'm God, two-channel video installation, 2018. 32-inch LCD screens, BrightSign media player, HD video loop, wood frames. Edition of 3. A later version appears in Notion as OK BOOMER (The Good News Is He Thinks I'm God), 2019, wood, steel, media players, screens, two HD videos 17 min 45 s, 50 x 61 x 14 in. (Confirm whether these are one work or two.)
- Untitled (relic), 2018. Plexiglass, wood, aluminium, resin, stone and sand. 91 x 20 x 15 cm.
- Joseph Miller, Richard Milanesi, 1851, 2018. Plexiglass, wood, digital print on faux velvet board. 76 x 64 x 6 cm. (See the name conflict in section 13.)
- Ritual Weaponry, 2021. Aluminium, steel, resin, sand, salt. Dimensions variable.
- Sandcastles, 2021. Sand. Dimensions variable.
- Other Fallen Empires, 2021. Inkjet print on cotton. Dimensions variable.
- The History of Golf, 2021. Site-specific vinyl wall timeline.
- [HistoryOf.Golf](http://HistoryOf.Golf), 2021. Web project, live at [kingjonah.com/historyofgolf/](http://kingjonah.com/historyofgolf/) and published in The New River (Virginia Tech journal of digital writing and art).
- MDFA Hat (Notion Work Descriptions, no year; confirm whether it belongs on the site)
- Exhibitions: Leisure Sports, Clima Gallery, Milan, 5 June to 28 July 2018 (solo, curated by Francesco Lecci); How The West Was Won, Rockford Art Museum, Illinois, 2021 (solo, presented by New Genres Art Space, sponsored by Lisa and Mark Lindman, materials supported in part by Rockford Area Arts Council); Ritual Weaponry, Young Collectors League, New York, 2022 (solo, curated by Hillary Jacobs)
- Press: Mousse Magazine (2018); Sixty Inches From Center, "Is There Golf in Heaven?" (2021); Northern Public Radio (2021); Chicago Gallery News (2021)
- Grant: Rockford Community Artist Access Grant, co-PI with New Genres Art Space, History of Golf (2021)
- In development: a new Leisure Sports film (Notion loop "Leisure Sports 2025"). Leave off until Jonah says otherwise.

**Bitter Oysters** (confirm start year: 2022 or 2024, ongoing)

- An ongoing sculptural system: figures drawn from images of people held in collections, grown into mycelial forms, printed and surfaced, on cast bases whose full ingredient list is shown with each piece. The objects give off no light; a single directed source throws their branching shadow, with figures caught inside it, across the room.
- Three Graces, 2024. Ceramic, resin and mirror. 24 x 20 x 17 in. (Notion; confirm it belongs here and whether it was in the EXPO Chicago booth.)
- New sculptures from the 2026 production run, as they're finished and photographed
- Possibly Bitter Oyster 001 (2022), see Honey Fungus above
- Note: there is no gallery show to announce yet. Present it as a body of work, not an event.

**Earlier projects (below the current ones in the feed)**

- **Upper\_Sea** (2016). Two-channel HD video installation, 10 min 52 s. Solo show, Weekend, Seoul, 2017 (curated by Jenny Chu).
- **Bodies of Water** (2019). Four-channel video exhibition and theatre work made under the name of Ira Dean, a fictional video artist. The Chocolate Factory, Dublin Fringe Festival. Dublin Fringe Best Audio Visual finalist; Dublin City Council Award, with Eoghan Carrick and Maeve Stone; reviewed in The Irish Times.
- **Tongue The Sun** (2020). Online project: interactive digital sculpture, live avatar essay reading and NFT set. NCAD Gallery, Dublin (curated by Anne Kelly). Irish Arts Council Covid-19 Response Award.
- **Hybrid Drift** (2023). Site-specific AR work made during the Sacatar Fellowship, Itaparica, Brazil. Irish Arts Council Agility Award. (The name appears as both Hybrid Drift and Hybrid Drifts; confirm.)
- **Confluence** (2014). Confluence I, dance film made with students at NIRMAN, Varanasi, HD video. Solo show Confluence, Die Zwitschermaschine, Berlin, 2014 (curated by Stephan Kruhl).
- **Avatars as Puppetry** (2025, ongoing). Essay "Motion Capture Avatars and Magical Puppetry" (Millennium Film Journal, 2025); lecture performance "Digital Puppetry and the Animistic Lineage of Motion Capture" (2026); New Media Caucus (2025); "Digital Avatars and Animism", Restoration/Regeneration Conference, Arizona State University (2026). This could equally live only in Writing and Talks; ask Jonah.

**Writing and Talks (index, cross-listing items above plus standalone ones)**

- Texts: 2 Birds 1 Stone (2016); ( Broken Image ) (2017 essay, published in Desire: A Revision, IMMA Press, 2019); Unfathomable Intimacies (2020); [HistoryOf.Golf](http://HistoryOf.Golf) (2021); Cyborg Ecologies (Visual Artists' News Sheet, 2024); Motion Capture Avatars and Magical Puppetry (Millennium Film Journal, 2025); Queer Flora, Fauna and Funga chapter "Unfathomable Intimacies" (Valiz, 2026)
- Talks and events: Synthetic Narratives: AI / XR and the Future of Storytelling (Stevens, 2025; Jonah directs or co-directs, see section 13; site [syntheticnarratives.com](http://syntheticnarratives.com)); Reimagining Images: From Early Photography to AI (Villa Albertine, 2026, panel moderator); Notes on Intimacy (Biodesign Challenge Summit, Parsons, 2024); Night of Ideas (Villa Albertine and Centre Pompidou, 2024, panel moderator); Tomorrow's Nature (VCUarts Qatar, 2022); selected visiting artist talks from the CV
- Possibly: the "Sim to Real" talk linked to gr00t (only if Jonah wants it public)
- Own essays already published on Cargo can carry their full text on the site. For texts published elsewhere, give a short description and link out.

**Commissions** (decide with Jonah whether these get their own section or nest in projects): Uncrossed for Arto Lindsay; Jack's Out for Mouse On Mars (2017); Cuidado Madame album art for Arto Lindsay with Rirkrit Tiravanija (2017); Minefield Girl for Spotify (2018); Digital Light Field for Lisel, with Ilana Harris-Babou (2019).

### 5.5 What stays off the site

- **HAG**: not going ahead.
- **Detainment** and **gr00t**: in development. No pages until Jonah approves a title, a public description and images. If Jonah wants an "In development" line in the About section, use his wording only.
- The Cargo category markers (the block characters before each title on the current index). Dropped; they don't fit the new template.
- The Honey Fungus teaser that currently sits at the top of every page. Show it on the Honey Fungus page only, as click-to-play video, and cut a short silent hover loop from it for the feed if Jonah agrees.
- Sales figures, edition sales, prices, budgets, funding asks, personal addresses, phone numbers.
- The "Good Bio" entry in Jonah's Notion Statement / Bios database. It is another artist's bio kept as a reference, not Jonah's.

---

## 6. Page specifications

### 6.1 Home (the project feed)

In this order, following the template (section 4.5):

1. Fixed header: "Jonah King" on the left; Writing, Press, About on the right.
2. Two-line statement. Drafts for Jonah: line 1, "Artist working in VR, installation, sculpture and film."; line 2, "Brooklyn and Dublin". He approves or rewrites.
3. The feed: one entry per project, current projects first in Jonah's order, then earlier ones. Each entry:
   - one full-width media item in a 3:2 frame: a still, with an optional hover loop (section 4.5, point 3). The whole item links to the project page.
   - under it, two equal columns: left, title (linked) and years; right, medium and the one-line description.
   - generous space before the next entry, as in the template.
4. About section (`#about`): short bio, statement, current roles, contact (email, Instagram, newsletter, representation), then a selected CV (`#cv`) laid out like the template's Education and Shows columns, with a link to the CV PDF and the press kit.
5. Footer: Top ↑, Email, IG.

No hero image separate from the feed, no news list, no pop-ups.

### 6.2 Project pages: the layout follows the content

Jonah's direction (26 November 2026): the arrangement of each project page follows what the project contains, but every page belongs to one design system with one aesthetic. Someone moving from the home feed to Leisure Sports to Upper\_Sea should feel they're on the same site the whole way; only the arrangement changes. Build a small set of layout modules (below) as reusable components that share the same grid, type, spacing and details, and put each project page together from them.

**Inspiration, not templates.** These three sites are for inspiration only. Don't copy their layouts, proportions or details directly, and no page should look like one of them. Take a few ideas from them and rework those ideas in the language of the home template (section 4.5), so the whole site reads as one aesthetic:

- [https://320088.cargo.site/](https://320088.cargo.site/) (a dark "deck" of numbered sets)
- [https://abc-diatype-condensed.cargo.site/](https://abc-diatype-condensed.cargo.site/) (text-led spreads, a large title, an image with notes beside it)
- [https://11463.cargo.site/](https://11463.cargo.site/) (a multi-column catalogue with tombstones and year dividers)

The ideas worth taking:

- **320088:** a project page can read as a sequence of numbered parts, each introduced by a quiet line of details, with text and images side by side. Image grids can change with the content and still feel calm, images keep their own proportions, and small numbered captions hold it together.
- **abc-diatype-condensed:** text can lead, with short notes in a side column instead of crowding the body. Contrast in scale (a larger title against small text) can give a page its structure, and one large image can sit beside its notes.
- **11463:** a series of separate works reads well as a catalogue, each work with the same small set of details under it, grouped by year.

**One design system across every page.** These rules matter more than any single layout:

- One 12-column grid, with the same margins and gutter as the home feed, on every page.
- One spacing scale (four or five steps), used the same way everywhere: the gap between any two modules is the same on every page, and so is the gap inside them.
- Type: Libre Franklin only, at the template's small size for almost everything, plus at most one larger size for titles if Jonah chooses one, used the same way on every project page. Regular weight and one heavier weight, nothing more.
- Colour: the home page's three tones (background, text, secondary) and nothing else. No colour themes per project.
- The small elements are designed once and reused everywhere: the line of details, the tombstone (same fields, same order, same key-value format), captions and figure numbers, links, the parts list and the section anchors.
- The two-column text block from the home feed is the base unit. The modules are variations on it (wider, narrower, with an image beside it), not new inventions.
- Images get the same treatment everywhere: no borders, shadows, rounded corners or filters, and captions always in the same place.
- Interaction behaves the same on every page: hover loops only in the feed, video always as a click-to-play facade, and the same click-to-enlarge.
- No module exists for just one project. If a project seems to need something new, propose it to Jonah as an addition to the system, which then becomes available to every page.
- The test: put any two project pages side by side with the titles hidden. They should obviously belong to the same site.

**The modules** (12-column grid, small gutter; every module collapses to one column on phones, in reading order). The column splits given here are starting points: settle the final proportions once, at checkpoint 2, and then use them on every page.

1. **Title block.** A label row (Jonah King · project title · years), then the title. Test two versions at checkpoint 2: the template's single small size, and a larger display title. Whichever Jonah picks applies to every project page.
2. **Lead.** A full-width still or click-to-play video, uncropped.
3. **Text spread (8/4).** Main text in 8 columns; in the 4 beside it, a tombstone summary, credits and support, or links. Use it for the project text and for essays.
4. **Section header.** A thin three-column metadata row (year · venue or format · type of part), then the part's title. It opens each part.
5. **Label and grid (4/8).** The part's title and short text on the left, an image grid on the right. Choose 1, 2 or 4 across from the number of images and their proportions. Numbered captions ("Fig. 3.2").
6. **Object with notes (8/2/2).** One large image, with two narrow columns beside it: the tombstone as a small key-value list (Year, Medium, Dimensions, Edition) and notes (materials list, credits, collection). Use it for single sculptures and objects.
7. **Catalogue grid (3 or 4 columns).** Each item has an image, a key-value tombstone, two or three lines of text and an optional link, with optional year dividers. Use it for series of separate works.
8. **Full-bleed.** An edge-to-edge image or video still, for ultra-wide works and big installation views.
9. **List.** A two-column text list, year on the left and entry on the right, for exhibitions, screenings, festivals and press. Add year dividers when it runs long.
10. **Link card.** A screenshot plus one clear link out, for web projects and outside publications.

**Which module for which content** (defaults; Jonah can override any part):

- VR, film or video work: Lead or Full-bleed video facade; Label and grid for the stills (2 or 4 across); technical tombstone in the notes column; festivals as a List.
- A single sculpture or object: Object with notes, then a 2-up grid of details.
- A series (prints, sculptures, a set of objects): Catalogue grid, numbered.
- An exhibition: Section header (dates, venue, curator), then Label and grid with the installation views and exhibition text on the left.
- An essay or text: Text spread with the publication details in the side column; the full text on its own reading page if Jonah holds the rights.
- A talk or event: Label and grid with one or two images, or a single line in a List.
- A web project: Link card.
- A participatory or interactive installation: Full-bleed installation view, then Label and grid mixing visitor and process images.
- History, press and credits: a List at the end of the page.

**Starting layout plans for the flagship pages** (show these to Jonah at checkpoint 1, alongside the content inventory):

- **Leisure Sports:** Title block. Full-bleed ultra-wide How The West Was Won still as the lead. Text spread with credits and support. How The West Was Won (Section header, video facade, stills 2-up). The Good News Is, He Thinks I'm God (Object with notes). Untitled (relic) and Joseph Miller, Richard Milanesi, 1851 (Object with notes each, or a two-item Catalogue grid). Ritual Weaponry (Object with notes, then details). Sandcastles and Other Fallen Empires (the two works as a two-item Catalogue grid). The History of Golf (Label and grid of installation views). [HistoryOf.Golf](http://HistoryOf.Golf) (Link card). The Clima, Rockford and Young Collectors League shows (Section header and installation grid each). Press and history (List).
- **Honey Fungus:** Lead with a VR still or the teaser (click to play). Text spread with credits. The VR work (Label and grid of stills, technical format in the tombstone). Undersoil Terrarium and installation views (Full-bleed, then a grid). Specimens (Catalogue grid of the nine prints, numbered). WebVR (Link card, or Label and grid). Bitter Oyster 001 if it stays here (Object with notes). Exhibitions at NTMoFA, EXPO Chicago and Governors Island (Section header and grid each). Festivals (List with year dividers, premiere first). Talks and texts (List, or a short Text spread).
- **All My Friends Are In The Cloud:** Lead with the video sculpture. Text spread. The video sculptures (Object with notes). Harvest Gyre (Full-bleed installation view, then Label and grid of visitor and process images). Uncrossed, and The Minefield Girl if it stays here (video facade each). Exhibitions (Section header and grid). A short in-development note for the ONX installation (Text spread, Jonah's wording only).
- **Bitter Oysters:** Lead with an installation view showing the shadows. Text spread with the statement. Each sculpture as Object with notes, materials list in the notes column. Once there are several, a Catalogue grid of the series.

**Rules that hold on every project page:**

- Running order: Title block, Lead, Text spread, a one-line list of parts that jumps to each section, the parts, history and press, credits and support, then back to the index and on to the next project.
- Flagship pages show at least 15 stills, all visible without clicking. No slideshows or carousels (Columbia needs this). A simple click-to-enlarge is fine.
- Never crop on project pages; grids keep each image's own proportions.
- Captions under or beside every image, in the secondary colour, numbered within the page.
- Colour, type and spacing stay as in sections 4.5 and 7. Don't import anything visual from the references: not their backgrounds, link colours, fonts or exact layouts.
- Earlier, smaller projects can be short: Title block, Lead, Text spread, one grid, List. Don't pad them with empty modules.

### 6.3 Writing and Talks

One simple page in the same style: reverse chronological list of title, type (essay, article, chapter, lecture, panel, symposium), venue or publication, year. Jonah's own essays get a full-text page at `/writing-and-talks/<slug>/` where he holds the rights; others link out. Items that belong to a project also appear as parts on that project's page.

### 6.4 Press

One page: selected press list (newest first, with links), then the press kit: 200-word bio, 400-word bio, 150-word statement, two or three quotes, a link to a press images folder (Jonah to supply; a shared Google Drive folder is fine), headshot with credit, and contact details. Offer the press kit as a one-page PDF too.

Quote candidates (verify and pick with Jonah): Kent Bye, Voices of VR, on Honey Fungus; The Irish Times on Bodies of Water; Laura Kennedy, WGLT/NPR, on All My Friends Are In The Cloud.

### 6.5 About section and CV

- Short bio, third person, under 100 words (section 9.4); statement, 150 words, first person (section 9.3)
- Current roles: Assistant Professor of Interactive Digital Media, Stevens Institute of Technology; Onassis ONX Fellow (2026); mentor, NEW INC, New Museum; director of Synthetic Narratives (confirm title, section 13); board member, New Media Caucus; represented by The Hybrid Studio (for XR)
- Contact: [studio@jonahking.com](mailto:studio@jonahking.com), Instagram, newsletter
- Selected CV, in the template's column style: Education; Solo and two-person exhibitions; Selected group exhibitions and screenings (10 to 15); Awards, grants and residencies; Collections. Then links to the full selected CV as a PDF and to the press kit.
- The CV PDF is generated from the same data (`cv.yaml`), in Libre Franklin, one column, years on the left, plus Selected press, Publications, Selected talks, Teaching, Commissions, Affiliations. No home address, phone or photo. Fix the typos listed in section 13.
- Memberships (W.A.G.E., Visual Artists Ireland) in small type, if Jonah wants them.
- Don't carry over the long list of quotes from the Cargo profile page.

### 6.6 404 page

Plain message in the same style, link home.

---

## 7. Visual design direction

The template sets the direction (section 4.5). Within it:

- **Restraint over novelty.** No effects beyond the hover loop. If a frontend design skill is available, use it for craft, not to change the look.
- **Typography:** Libre Franklin, self-hosted, one family. Work at the template's small, near single-size scale (around 14 to 15 px for the feed, header and tombstones). For long reading text on project pages and essays, check on a real phone and propose a slightly larger size if it reads too small; Jonah decides.
- **Colour:** background #191919, text white at about 85%, secondary text at 60% or more. No accent colour.
- **Images:** the feed uses a consistent 3:2 frame with approved crops; project pages never crop, and show every image at its true aspect ratio (How The West Was Won stays ultra-wide). Even spacing. Captions under images on project pages, in the secondary colour.
- **Layout:** full-width media with small page margins, as in the template; two-column text blocks under media; single column on phones with the two text columns kept side by side where they fit, stacked where they don't.
- **Checkpoint 2:** build the home feed, one large project page (Leisure Sports, since it has the most parts and the widest mix of content) and one small one (Upper\_Sea) with real content, next to Jonah's Cargo copy of the template, and let him adjust spacing, type size, crops and the title size before building the rest.
- **Project pages:** composed from the modules in section 6.2, borrowing structure from the three layout references there.

---

## 8. Images and video

### 8.1 Image types

For each finished work, aim for three kinds of image, consistently sized: a straight documentation shot, a detail, and an installation view showing scale. For VR and video work: high-quality stills, in-headset or in-engine captures, and installation views with visitors in them. Flag to Jonah any work that lacks one of these.

### 8.2 Quality bar

Straight, square to the frame, even light, accurate colour, no clutter, no visible compression. If an existing image is poor, don't quietly use it; list it for retaking or replacement.

### 8.3 Sources, in order of preference

1. High-resolution masters from Jonah (ask where they live: Google Drive, local drives).
2. Cargo originals. Cargo serves originals at URLs of the form `https://freight.cargo.site/t/original/i/<id>/<filename>`. Download every image on every current page (including hidden pages, listed in section 12) into `content-sources/cargo-export/` with a JSON file mapping image to page, caption and alt text. Do this in phase 1, before anything is cancelled.
3. Gallery and venue pages (Clima, Rockford Art Museum) only as a last resort and only with credit and Jonah's OK.

### 8.4 Processing

- Keep masters out of the public build. Generate responsive sizes (roughly 480, 800, 1200, 1600, 2400 px wide) in AVIF and WebP with a JPEG fallback.
- Lazy-load everything below the first screen; give the first feed image priority.
- Feed stills: one per project, cropped to 3:2 (crop approved by Jonah), with a separate uncropped version for the project page.
- Set width and height on every image to avoid layout shift.
- Strip location metadata; keep copyright and credit.

### 8.5 Captions and alt text

- Caption pattern: <i>Title</i>, year. Medium. Dimensions or duration. Edition. Installation view, Venue, City, year. Photo: Name.
- Alt text describes what's visible for someone who can't see it, in a sentence. It is not the caption repeated.

### 8.6 Video

**Hover loops (feed only)**

- Short silent loops, roughly 4 to 10 seconds, cut so the end meets the start cleanly. 3:2, matching the feed still, about 1600 px wide.
- Files: MP4 (H.264) plus WebM, no audio track, aim for under about 2 MB each. If Jonah supplies GIFs, convert them; never serve GIFs.
- Markup: `muted`, `playsinline`, `loop`, `preload="none"`, poster set to the feed still. Load the source on first hover, play on `mouseenter` and keyboard `focus`, pause and reset on leave and blur. No playback on touch devices (check for hover capability with `(hover: hover)`) or when `prefers-reduced-motion` is set.
- Sources: cut loops from Jonah's master video files with ffmpeg. Ask where the masters are; Vimeo downloads are second best. Not every project needs a loop: sculpture projects may stay still. Jonah decides which projects get one.

**Full videos (project pages)**

- Host on Vimeo (Jonah already uses it). Embed with a lightweight facade: poster still and play button; load the iframe only on click; use Vimeo's do-not-track option.
- Nothing plays on page load anywhere on the site.
- Excerpts only for long works (How The West Was Won excerpt: [vimeo.com/303605563](http://vimeo.com/303605563); The Good News Is, He Thinks I'm God excerpt: [vimeo.com/281353835](http://vimeo.com/281353835)).
- Jonah's Notion has a task to re-upload a Leisure Sports video on Vimeo to fix a 360-degree setting. Ask whether that's done before embedding it.

---

## 9. Copy and voice

### 9.1 Voice rules for every word you write

- British spelling (organise, colour, centre, programme, catalogue, aluminium, grey).
- **Never use em dashes.** Use commas, full stops, brackets or colons. Before every commit, search the content for the em dash character (Unicode U+2014) and remove any. En dashes (U+2013) in prose are best avoided too; write year ranges as "2017, ongoing" or "2017 to 2019".
- Plain, grounded, specific. Describe what the work is and what the visitor does. Lightly poetic is fine; inflated is not.
- Don't use: liminal, transformative, groundbreaking, cutting edge, at the intersection of art and technology, unprecedented, journey (unless literal), deeply resonant, the piece asks questions about, interrogate, intervention, robust, world-building of possibility, radical reimagining, paradigm shift, stakeholders. Go easy on "embodied", "situated", "foregrounds".
- No setup-tease phrases ("here's the kicker", "the best part?") and no paired-fragment reversals ("Doesn't have to be X. Has to be Y."). Write one natural sentence.
- No "invites the viewer to consider". Show what happens.
- Project description order: name the project plainly; say what the audience or participant does; say what the work or system does; name the stakes; then, if relevant, the current stage.
- Keep Jonah's existing wording where it's good. Clean it, don't replace it.
- Pronouns: the current site bio uses they/them; the current meta description uses "his". Ask Jonah which to use and apply it everywhere.
- Every draft you write is a draft until Jonah approves it. Mark unapproved copy in the content files (for example `draft: true`) and don't publish it.

### 9.2 Draft one-line descriptions (for Jonah to approve or rewrite)

These sit under each project in the feed, next to the medium. In the feed they should fit on one or two lines of the right-hand column, so aim for under about 20 words; the longer drafts below need trimming, and the full sentence can open the project page instead.

- **Honey Fungus:** A VR work that places the viewer underground inside a mycelial network, where the body comes apart and joins it.
- **All My Friends Are In The Cloud:** Video sculptures and a participatory installation built from 3D scans of people embracing, each embrace rising up a column of screens and dissolving as it goes.
- **Leisure Sports:** Films, sculptures and a timeline made with two retired Californian golfers, built around an endless round of golf in the Mojave Desert and the history of golf, land and empire.
- **Bitter Oysters:** Sculptures grown from images of people held in collections, lit so that their branching shadows, with the figures caught inside, fill the room.
- **Upper\_Sea:** A two-channel video installation imagining human consciousness transferred into digital technology, and the rare earth metals that technology is made from.
- **Bodies of Water:** A four-channel video exhibition and theatre work made under the name of Ira Dean, a fictional video artist who disappeared on a voyage to the North Atlantic Garbage Patch.
- **Tongue The Sun:** An online work, an interactive digital sculpture, a live avatar essay reading and an NFT set, about the materials the body is made of.
- **Hybrid Drift:** An AR work made on Itaparica, Brazil, in which 3D scans of plankton, salt-marsh soil, leaves and bark float across the landscape through a phone.
- **Confluence:** A dance film made with students in Varanasi, choreographed from a set of physical constraints the performers wrote themselves.
- **Avatars as Puppetry:** An essay and lecture performance tracing motion capture back to puppetry and animism.

### 9.3 Artist statement (150 words, first person)

Write it with the three-question framework: what Jonah physically makes (VR works, video installations, participatory installations, sculpture); why these decisions; what conversation it belongs to. Target 150 words, maximum 200. Then make a 50-word version (for Instagram and forms) and a 300-word version (for the press kit). Test: could a stranger picture the work from it?

Seed text: Jonah's statement opening in the Notion page "Bitter Oysters Project" (link in section 12) is already close. It begins with the idea of a body that doesn't stop at the skin and Daisy Hildyard's "second body". Build from that, keep the specifics, and name the conversation honestly (Hildyard, queer ecology, cyborg and feedback-systems thinking, the Irish and British Romantic tradition of encounters with nature) without turning it into a reading list. Present it to Jonah as a draft.

### 9.4 Draft short bio (under 100 words, third person; pronouns to confirm)

Jonah King is an Irish artist based between Brooklyn and Dublin. Their films, VR works, installations and sculptures treat the body as something that extends beyond the skin, into ecosystems and the technologies it depends on. Their VR work Honey Fungus premiered in competition at SXSW XR in 2025. King's work has been shown at the Irish Museum of Modern Art, the National Taiwan Museum of Fine Arts and the New Museum, and is held in the collections of the Walker Art Center, the Irish State Collection and the Arts Council of Ireland. King holds an MFA from Columbia University and is Assistant Professor of Interactive Digital Media at Stevens Institute of Technology.

The current, longer bio on the Cargo profile page is a good source for the 200 and 400 word press kit versions.

---

## 10. Technical specification

### 10.1 Stack

- A static site generator with typed content collections and built-in image optimisation. Default: **Astro**, with content in Markdown or MDX and frontmatter validated by schemas. Eleventy is an acceptable alternative if you have a good reason. No database, no CMS login, no client-side framework unless a component truly needs it.
- Git repository on GitHub (Jonah's account), private.
- Hosting: a static host that deploys from GitHub, supports a redirects file and a custom domain with HTTPS on a free plan. Cloudflare Pages or Netlify are both fine. Check current free-tier limits before choosing; with an image-heavy site, bandwidth is the thing to watch. Use a preview URL for staging.
- Use the latest stable versions at the time of building. Pin dependencies.
- Typeface: Libre Franklin, self-hosted (download the official files, for example from Google Fonts or the project's repository, and serve them from the site, not from a font CDN). Include the licence file in the repo.
- No dependency on Cargo in any form once launched.

### 10.2 Performance and quality budget

- Largest Contentful Paint under 2.5 s on a mid-range phone on 4G; total weight of the home page under about 1 MB.
- Lighthouse 90+ on performance, accessibility, best practices and SEO for the home page, one project page, Writing and Talks, and Press.
- Minimal JavaScript (ideally none beyond the hover loops, the video facade and an optional lightbox).
- The home feed must not download any loop video until a visitor hovers. Measure the home page weight with no interaction.
- Self-hosted fonts, two files at most, `font-display: swap`.

### 10.3 Content model

Suggested folder layout:

```
src/content/projects/<project-slug>/index.md
src/content/projects/<project-slug>/<component-slug>.md
src/content/writing/<slug>.md        (standalone texts and talks)
src/data/site.yaml                   (name, email, socials, newsletter, representation, roles)
src/data/cv.yaml                     (structured CV, feeds the About section and the PDF)
src/data/press.yaml                  (press list, feeds /press and project pages)
src/assets/projects/<project-slug>/  (processed source images)
```

Project frontmatter (suggested):

- `title`, `slug`, `yearStart`, `yearEnd` or `ongoing: true`, `status` (current, earlier), `order`
- `oneLine` (the sentence from section 9.2), `medium` label(s)
- `feedImage` (3:2 crop, with alt text), optional `feedLoop` (MP4 and WebM paths), and `lead` (the uncropped lead image or video for the project page)
- `images`: list of {src, alt, caption, credit, kind: documentation, detail, installation or still}
- `video`: {vimeoId, poster, title} (optional)
- `credits`, `support`, `links`
- `history`: list of {year, type: exhibition, screening, festival, award or collection; title, venue, city, curator, url}
- `quote` (optional, one)
- `related` (project slugs)
- `draft` (boolean)

Component frontmatter (suggested):

- `title`, `slug`, `year`, `type` (work, exhibition, text, talk, commission, edition), `medium`, `dimensions`, `duration`, `edition`, `collection`
- `venue`, `city`, `dates`, `curator` (for exhibitions)
- `publication` (for texts), `event` (for talks)
- `images`, `video`, `credits`, `links`, `related`, `featured`, `order`, `draft`
- `layout` (optional): which module to use for this part (film, object, catalogue, exhibition, text, talk, link, installation, list). If left out, choose the default for its `type` from section 6.2. `columns` (optional) sets the grid width (1, 2, 3 or 4).
- The parent project is implied by the folder. Component files are rendered as sections of their project's page, in `order`; they generate no routes of their own.

Writing and Talks index: built from every component with type text or talk, plus `src/content/writing/`.

### 10.4 Accessibility

Semantic headings in order, skip link, visible focus states (on the dark background too), keyboard-operable feed items (focus plays the loop as hover does), video facade and lightbox, alt text on every image and a text alternative for each loop (its still's alt text is enough), contrast of at least 4.5:1 for small text (check the secondary grey), respects reduced motion, `lang="en-GB"`.

### 10.5 SEO and metadata

- Title pattern: "Leisure Sports | Jonah King". Never use an em dash in titles.
- Meta description from each page's one-line description.
- Open Graph and Twitter card image per project (the feed still, cropped sensibly for 1200 x 630).
- JSON-LD: a Person record for Jonah (name, url, jobTitle, sameAs: Instagram, Vimeo, Stevens profile, The Hybrid Studio, NEW INC), and VisualArtwork or CreativeWork records for works.
- `sitemap.xml`, `robots.txt` allowing indexing.
- Note: a scrape of the current Cargo pages showed a `googlebot` meta tag set to "noindex,indexifembedded" on several pages. Make sure the new site has nothing like that, and suggest Jonah verifies the domain in Google Search Console after launch and submits the sitemap.

### 10.6 Analytics

Optional. If Jonah wants numbers, use a privacy-friendly, cookie-free option so no cookie banner is needed. Ask before adding anything.

---

## 11. Migration

### 11.1 Export the current site (phase 1)

- Scrape every page of jonahking.com, including hidden pages that aren't on the index, into `content-sources/cargo-export/` (text as Markdown, images as originals, plus a JSON map). Known URLs are listed in section 12.2.
- Also save: kingjonah.com/historyofgolf/ (the HistoryOf.Golf web project) and honeyfungusvr.com, as reference.

### 11.2 Redirects

Every old URL must land somewhere sensible with a 301. Old links live in past applications, press, Jonah's Notion, and inside the HistoryOf.Golf web project (its info icon links to jonahking.com/leisuresports, which already returns a 404 on Cargo). Cargo URLs have appeared in mixed case, so make redirect matching case-insensitive or list both forms. Starting map (adjust to the final slugs):

- /about, /profile, /contact → /#about
- Part pages no longer exist, so old Cargo pages for individual works redirect to the project page; the server can't pass an anchor reliably, so send them to the project page itself.
- /honey-fungus, /honeyfungus, /Honey-Fungus-WP-SXSW → /work/honey-fungus/
- /honey-fungus-webvr, /honey-fungus-specimens, /serendipitous-inspirations, /Honey-Fungus-Exhibition-at-National-Taiwan-Museum-of-Fine-Arts, /hesse-flatow-expo-chicago → /work/honey-fungus/
- /Bitter-Oyster-001 → the project page Bitter Oyster 001 ends up on
- /amfaitc, /All-My-Friends-Are-In-The-Cloud, /All-My-Friends-Are-In-The-Cloud-Harvest-Gyre, /uncrossed, /All-My-Friends-Are-In-The-Cloud-Uncrossed → /work/all-my-friends-are-in-the-cloud/
- /how-the-west-was-won, /How-The-West-Was-Won-Rockford-Art-Museum-1, /leisuresports, /historyofgolf → /work/leisure-sports/
- /upper-sea, /uppersea, /text/uppersea → /work/upper-sea/
- /bodies-of-water → /work/bodies-of-water/
- /tongue-the-sun, /tonguethesun, /text/tonguethesun → /work/tongue-the-sun/
- /hybrid-drift → /work/hybrid-drift/
- /confluence-i, /Confluence-I-1 → /work/confluence/
- /purple-jellydisc, /witches-butter → wherever they end up
- /digital-puppetry-and-the-animistic-lineage-of-motion-capture-1 → /work/avatars-as-puppetry/ or the Writing and Talks page, depending on where it ends up
- /queer-flora-fauna-and-funga, /unfathomable-intimacies, /cyborg-ecologies, /broken-image-essay, /2-birds-1-stone → their Writing and Talks pages
- /synthetic-narratives, /va-reimagining-images, /biodesign-challenge, /tomorrows-nature, /Tomorrow-s-Nature → their Writing and Talks pages
- /text/text, /text/sculpture, /text/Information, /text/performance → /

Test every redirect on staging with a script before launch.

### 11.3 Going live (write these steps for Jonah; he does the GoDaddy part)

1. Before anything: Jonah exports or screenshots the full DNS zone for jonahking.com at GoDaddy. Save a copy in the repo (not public).
2. Confirm the email change (ImprovMX) is either finished and stable, or not yet started. Don't do both on the same day.
3. A day ahead, lower the TTL on the website records (A for the apex, CNAME for www) if GoDaddy allows.
4. Change only the website records to the values the host gives. Leave all MX and TXT records (SPF, DKIM, any Google or ImprovMX verification) exactly as they are.
5. Check HTTPS works on both jonahking.com and www.jonahking.com, and that one redirects to the other.
6. Send a test email to studio@jonahking.com and reply from it, to confirm mail still works.
7. Run the redirect test and a link check against the live domain.
8. Keep Cargo running for about two weeks. Then Jonah cancels it.
9. Submit the sitemap in Google Search Console.

---

## 12. Where to find content

You'll need the Notion connector in Claude Code. If it isn't connected, ask Jonah to add it (Notion's hosted MCP server is at https://mcp.notion.com/mcp; for example `claude mcp add --transport http notion https://mcp.notion.com/mcp`). If that's not possible, ask him to export the listed pages as Markdown into `content-sources/notion/`. Read from Notion; don't write to it unless Jonah asks.

### 12.1 Source of truth, in order

1. Jonah's direct instructions
2. The CV PDF (dates, venues, curators, awards, press)
3. Notion Work Descriptions (titles, materials, sizes, descriptions)
4. The current jonahking.com pages (text, credits, images)
5. Venue and publication pages (for checking and links)

When sources conflict, don't pick one silently. Add it to the questions for Jonah.

### 12.2 The current site

- Index: https://jonahking.com (24 listed entries)
- Current profile page: https://jonahking.com/about (bio, quotes, roles, links to CV and bio Google Docs, headshot)
- Hidden or unlisted pages found by search, which need exporting too: /amfaitc, /All-My-Friends-Are-In-The-Cloud, /All-My-Friends-Are-In-The-Cloud-Harvest-Gyre, /All-My-Friends-Are-In-The-Cloud-Uncrossed, /Bitter-Oyster-001, /Honey-Fungus-WP-SXSW, /Honey-Fungus-Exhibition-at-National-Taiwan-Museum-of-Fine-Arts, /How-The-West-Was-Won-Rockford-Art-Museum-1, /tonguethesun, /Confluence-I-1, /text/text, /text/sculpture, /text/Information, /text/uppersea, /text/performance, /text/tonguethesun
- Headshot original: https://freight.cargo.site/t/original/i/5fab8957d009600d2060d052e86b1848b69a1f7127fe872f553b4dfc6a8a482a/JonahKing_Headshot_02.jpg
- Mailing list: https://buttondown.com/Jonahking
- Instagram: https://www.instagram.com/kingjonahking

### 12.3 Notion (Jonah's studio operating system)

- MAKING hub (all studio pillars and vaults link from here): https://app.notion.com/p/c322a227cccc4df483aa73fcb4037067
- Work Descriptions database, the main source for works (fields: Title, Project, Year, Materials, Size, Description, Image): https://app.notion.com/p/2af88c752a9f412e9605f74f5ef8efbe (data source collection://322f7509-7be8-469f-9fda-57a8170fc066). Current entries, by project:
  - Leisure Sports: How The West Was Won (2018); How The West Was Won (Project) (2018, the Rockford exhibition text); OK BOOMER (The Good News Is he Thinks I'm God) (2019); The History of Golf (2021); Sandcastles (2021); Ritual Weaponry (2021); Other Fallen Empires (2021); HistoryOf.Golf (2021)
  - All My Friends Are In The Cloud: All My Friends Are In The Cloud (2017); All My Friends Are In The Cloud: Harvest Gyre; All My Friends Are In The Cloud, Chicago Proposal (2024)
  - Honey Fungus: Honey Fungus (2025); Undersoil Terrarium (2025); Honey Fungus Specimens; Bitter Oyster 001
  - Bitter Oysters: Bitter Oysters Project (contains the current artist statement draft); Three Graces (2024)
  - Others: Upper_Sea (2016); Bodies of Water (2019); Tongue The Sun (2020); Purple Jellydisc (2021); Confluence (2014); MDFA Hat (no project set)
- Statement / Bios database: https://app.notion.com/p/16213444a7724ebea43e8d6e8e182334 (Long Bio, Bio 2025, Research Statement, CV list formatting, Quotes (me); ignore "Good Bio", which is another artist's)
- NUGGETS! database, every exhibition, screening, talk, press hit and award, each with a "Website" channel checkbox: https://app.notion.com/p/d245cbb589c64bd3927188e15de5d42b (data source collection://425c31ab-8c84-48a0-9317-258d31faf186)
- Nuggets Intake instructions, which define the "Website" voice for news items (two to five sentences, archival, self-contained): https://app.notion.com/p/4085d5840c0881e68592c7d9e0525411
- Exhibition / Screening List: https://app.notion.com/p/e92c6915829b4ccc8038811c100d5570
- Treatments / Pitches (older treatments, including All My Friends Are In The Cloud): https://app.notion.com/p/5c41c7f3343e482190041cebde836d3c
- Studio Dashboard (current lanes: shipping, production, gestation): https://app.notion.com/p/3505d5840c088196a263fe6c30c7a21e
- Notes on Studio Identity (what the studio produces, sculpture categories, goals): https://app.notion.com/p/17f5d5840c0880389874d55695f278d5
- VISIBLE: full techniques report: https://app.notion.com/p/41f5d5840c08812fa687c118f921f249
- The 2022 "New Website" loop, which already sketched this nesting (How The West Was Won film, exhibition, Other Fallen Empires, Ritual Weaponry, History of Golf, HistoryOf.Golf; AMFAITC sculptures, Uncrossed, light box; Tongue The Sun, Honey Fungus gems): https://app.notion.com/p/0ed3ae01660240f8a52d75f596d4df0e
- Project loops: All My Friends Are In The Cloud (2026) https://app.notion.com/p/b123207772184c11b942ae5b957a28e3 ; Bitter Oysters 2026 https://app.notion.com/p/71bfc38deb7d48728bd1318348ebe3df ; Leisure Sports 2025 https://app.notion.com/p/1725d5840c0880aa9cb9d723001aa4de ; Detainment (reference only, not for publication) https://app.notion.com/p/2cd5d5840c08802f8954cbc0833a48e5
- Columbia application requirements: https://app.notion.com/p/4145d5840c08816f9966edb3411d3a80
- studio@ email migration steps (for DNS caution): https://app.notion.com/p/41d5d5840c088185ae75fad6ed5b91e4
- Opportunities database (for context on what reviewers ask for): https://app.notion.com/p/c3dee68db390469194d8e1bc72de8776

### 12.4 Google Docs and Drive (need Jonah's sign-in; ask him to share or export)

- Full CV (Google Doc linked from the current profile): https://docs.google.com/document/d/1kmMw49Joe0nMJF4oJ90AmN2uthbEEDrCtHDVPB7Prxw/edit
- Bio (Google Doc): https://docs.google.com/document/d/1ZYLxYQBomv1c_EofF3I9eTpAZuhkjT0-K6T9ZAwFWYA/edit
- Honey Fungus festival deck: https://drive.google.com/file/d/17IGOFMeLVQRlGzYKicWfhq9xR0qYdVYD/view
- High-resolution image masters: location unknown, ask Jonah

### 12.5 Online sources for checking facts and finding links

- Honey Fungus project site: https://honeyfungusvr.com
- HistoryOf.Golf: https://kingjonah.com/historyofgolf/
- Clima, Leisure Sports (2018), with press release PDF, Vimeo excerpts, Mousse link, and full tombstones: https://www.climagallery.com/exhibition/leisure-sports/
- Rockford Art Museum, How The West Was Won: https://rockfordartmuseum.org/exhibitions/how-the-west-was-won/
- Sixty Inches From Center, "Is There Golf in Heaven?": https://sixtyinchesfromcenter.org/is-there-golf-in-heaven-sarah-aziz-and-adam-farcus-in-discussion-on-jonah-kings-exhibition-how-the-west-was-won/
- e-flux announcement for All My Friends Are In The Cloud at University Galleries ISU: https://www.e-flux.com/announcements/274606/aram-han-sifuentes-erin-hayden-and-jonah-king
- Talk, "The Big Project: Making work that won't fit in the studio" (2019): https://vimeo.com/361068635
- Stevens profile: https://www.stevens.edu/profile/jking8
- The Hybrid Studio: https://www.thehybrid.studio/jonah-king
- NEW INC profile: https://www.newmuseum.org/person/jonah-king/
- Synthetic Narratives: https://syntheticnarratives.com/
- Onassis ONX: https://www.onx.studio/
- Press items listed in the CV (Variety, Cineuropa, Voices of VR episode 1549, Associated Press, artnet, The Irish Times, Mousse, The Washington Post, Artforum): search for each and store the URL in `press.yaml`. Check every link resolves.

---

## 13. Facts to confirm with Jonah before publishing

These are conflicts or gaps found while preparing this brief. Don't publish any of them until resolved.

1. **Leisure Sports collaborators' names.** Clima's page and the Notion How The West Was Won entry name them as Joseph Miller and Richard Milanesi (and a work is titled with those names). The HistoryOf.Golf timeline and the Notion OK BOOMER entry name them as Joseph Wilson and Richard Morgan. Which names go on the site?
2. **How The West Was Won format and edition.** 4K 1:4 ultra-wide, 18 min 34 s, edition of 5 (Clima) versus three-channel HD, 17 min 24 s (Notion).
3. **The Good News Is, He Thinks I'm God (2018) versus OK BOOMER (2019).** One work or two?
4. **Collections.** Jonah's studio context notes say All My Friends Are In The Cloud was acquired by the Museum of Contemporary Art Tokyo and Fotografiska. The CV's collections section lists only the Arts Council of Ireland (2022), Walker Art Center (2018) and the Irish State Collection (2012). Go with the CV unless Jonah confirms the others.
5. **Uncrossed date.** 2017 (CV) or 2018 (current site).
6. **Hybrid Drift or Hybrid Drifts.**
7. **Synthetic Narratives role.** Director (CV) or co-director (current profile).
8. **Bitter Oyster 001 (2022).** Part of Honey Fungus or the start of Bitter Oysters? And so, does Bitter Oysters start in 2022 or 2024?
9. **Three Graces (2024).** Bitter Oysters? Shown at EXPO Chicago?
10. **Honey Fungus years.** 2021 (Arts Council project award) to present, or 2025 (VR release)? Suggest "2021, ongoing" for the project and 2025 for the VR work.
11. **Purple Jellydisc and Witches' Butter.** Inside Honey Fungus or standalone?
12. **The Minefield Girl (Spotify, 2018).** Part of All My Friends Are In The Cloud?
13. **Pronouns** for third-person copy.
14. **Typos to fix in migrated text:** "Ritual Weponary" (How The West Was Won page), "Exhibititions" and "Covernors Island" (Honey Fungus page), "Poppy Jaspar" (should be Poppy Jasper), "Chez Republic" (Czech Republic, in both CV and site), "Haas Flato" in some notes (the gallery is HESSE FLATOW).
15. **Adam Harper quote** on the current profile gives his affiliations as "Goldsmiths University, Oxford University". Check before reusing, or drop it.
16. **Confluence I duration.** 7 min 50 s (Notion) or 8 min 50 s (current site).
17. **Year-of-birth line** (1985) on the CV: optional; ask whether to include.

---

## 14. Decisions for Jonah (ask at the relevant phase)

Phase 1 (structure):

- Approve the project list and nesting in section 5.4. Which projects are "current" and in what order?
- Avatars as Puppetry: a project, or Writing and Talks only?
- Commissions: own section, or nested under projects?
- Anything else to leave off?
- Where are the high-resolution image masters?
- Which projects get a hover loop, and where the master video files are.

Already decided by Jonah (25 November 2026, see section 4.5): self-hosted recreation of the Cargo template Wireframe N690 (dark); one clickable media item per project; loops play on hover only, stills on phones; feed text is title, years and one line; About on the home page plus Writing and Talks, and Press pages; one page per project with all parts on it; Libre Franklin. Don't reopen these unless Jonah does.

Phase 2 (design):

- The two-line statement under the header.
- The feed still for each project, and its 3:2 crop (How The West Was Won: detail crop or letterbox?).
- Spacing and type size adjustments against his Cargo copy of the template.
- Project page title: the template's small size or a large display title (section 6.2, module 1).
- The layout plan for each flagship page (section 6.2), and any part he wants laid out differently.
- Header links: "Writing, Press, About" as proposed, or different labels?
- The block-character category markers from the old site: dropped (they don't fit the template).

Phase 3 to 4 (content):

- Approve the one-liners, the bio, and the statement (50, 150, 300 words).
- Site CV: selected (recommended) or full?
- Press quotes for the press kit.
- An "In development" line in the About section for Detainment or the AMFAITC installation, or nothing?
- A short "Current" list in the About section fed from NUGGETS!, or no news at all? (VISIBLE argues against a blog; three to five lines, kept up to date, is the most it should be. It must not go above the feed.)
- Analytics: none, or a cookie-free option?

Phase 6 (launch):

- Launch date, before the Europe trip or after.
- Host account (Cloudflare or Netlify) in Jonah's name.

---

## 15. Build phases and checkpoints

**Phase 0: setup (half a day).** Repo, framework, host with staging URL, CLAUDE.md, folder structure, empty templates.

**Phase 1: content audit and export (1 to 2 days).** Export the Cargo site and images. Pull Notion Work Descriptions and the CV into a content inventory: one table per project listing every component, its tombstone, available images (with quality notes) and sources. Mark every conflict. **Checkpoint 1:** Jonah approves the project list, nesting and inventory, and answers the phase 1 questions.

**Phase 2: design (1 to 2 days).** Recreate the template (section 4.5) with real content: the home feed (with at least three projects, one with a working hover loop). Build the ten project page modules (section 6.2) as components and use them for the full Leisure Sports page and one short earlier project (Upper_Sea), so Jonah can see the system hold on both a large page and a small one. Test on a phone and with a keyboard. **Checkpoint 2:** Jonah reviews the home feed, the Leisure Sports page and the Upper_Sea page next to his Cargo copy of the template (https://jonahtester.cargo.site/). He signs off spacing, type and crops, and checks that both project pages feel like one site.

**Phase 3: flagship projects (2 to 4 days).** Templates finished. Build Honey Fungus, All My Friends Are In The Cloud, Leisure Sports and Bitter Oysters in full, with all their parts, feed stills and any hover loops. At least one project page carries 15 or more stills (for Columbia). **Checkpoint 3:** Jonah reviews on staging. If the Columbia deadline is close, this is where you decide whether to launch early with the flagship projects and fill in the rest after.

**Phase 4: everything else (2 to 3 days).** Earlier projects, the About section and selected CV, the CV PDF, Writing and Talks, Press and press kit, footer, 404. **Checkpoint 4:** Jonah approves all copy (nothing marked draft remains).

**Phase 5: QA (1 day).** Run the checklist in section 17.

**Phase 6: launch.** Redirects, DNS steps with Jonah (section 11.3), Search Console. Keep Cargo for two weeks.

---

## 16. After launch: maintenance

Document these in CLAUDE.md so any future session can do them on request:

- **Add a part to a project page:** create `src/content/projects/<project>/<slug>.md` with frontmatter, add images to `src/assets/projects/<project>/`, set its `order`, preview, commit, push.
- **Add a new project:** new folder with `index.md`, set `status` and `order` for its place in the feed, add a feed still (3:2, crop approved by Jonah) and optionally a hover loop, add any redirects.
- **Add a news item (a nugget):** Jonah's NUGGETS! workflow already writes a "Website" version of each item. Add it as a line in the relevant project's `history` (or to Writing and Talks), and to the About section's "Current" list if that exists. Only tick the Website box in NUGGETS! if Jonah asks you to.
- **Update the CV:** edit `cv.yaml`, regenerate the PDF, update the year in the filename if it's a new year, and add a redirect from the old PDF filename.
- **Rhythms (from VISIBLE, to suggest to Jonah, not to automate):** rewrite the statement every 6 to 12 months; update the press kit every six months; check the CV at each quarterly or cycle review (if nothing has been added for two cycles, say so).

---

## 17. QA checklist before launch

- Every page checked on a real phone and on desktop
- Lighthouse scores meet section 10.2 on the key pages
- No image cropped wrongly; every image has alt text and a caption
- Every work has title, year, medium, and dimensions or duration
- At least one project page has 15+ stills with no slideshow
- Nothing plays on page load; hover loops play only on hover or focus, never on touch devices or with reduced motion set, and no loop downloads before a hover
- Every feed item and title links to the right project page; every part anchor works
- Every project page module collapses cleanly to one column on a phone, with notes and captions following their image
- Any two project pages, compared side by side, share the same grid, type sizes, spacing, captions and tombstone format
- Side-by-side check against https://jonahtester.cargo.site/ on desktop and phone
- Full videos load only on click
- All internal and external links resolve; press links work
- All redirects in section 11.2 tested
- The About section CV and the CV PDF match; PDF filename correct
- No em dashes anywhere in content (search the built output for U+2014)
- British spelling check; banned words check (section 9.1)
- Nothing marked `draft: true` is live
- No home address, phone number or private information
- Meta titles, descriptions, Open Graph images present; sitemap and robots.txt correct; no noindex tags
- Email to studio@jonahking.com still works after the switch
- Contact email, Instagram and newsletter links correct in the footer, the About section and the Press page
