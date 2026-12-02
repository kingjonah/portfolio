# Content inventory: checkpoint 1

Prepared 26 November 2026 for Jonah's review. Nothing here is published. It lists what exists for each proposed project, where it came from, and what needs a decision.

## 1. What was exported

| Source | Where it is now | What it holds |
| --- | --- | --- |
| Live Cargo site (jonahking.com) | `content-sources/cargo-export/pages`, `images`, `map.json` | 31 pages as Markdown plus raw markup; 114 original files, 107 MB |
| Older version of the site (Wayback Machine, snapshots 2024 to August 2026) | `content-sources/cargo-export/archive/` | 49 pages; 92 original images, about 87 MB, all still served by Cargo's image host |
| Cargo-hosted videos and PDFs | `content-sources/cargo-export/files/` | 4 MP4s (AMFAITC documentation clip, Upper_Sea excerpt, Honey Fungus WebVR capture, one Instagram clip) and 5 PDFs (Broken Image, Unfathomable Intimacies, VAN Cyborg Ecologies, NTMoFA catalogue, one untitled) |
| Notion Work Descriptions | `content-sources/notion/work-descriptions.md` | 23 entries, tombstones as they stand |
| Press kit masters on D: | `content-sources/masters-manifest.json` (a list only; nothing copied) | 452 files, 2.5 GB, 21 folders by year and project |
| CV | read from the Google Doc "Jonah King CV 2026" | not saved as a file yet; the PDF still needs to go in `content-sources/` |
| Venue pages | `content-sources/reference/` | Clima, Rockford Art Museum, honeyfungusvr.com |

Three things to know:

- **The unlisted pages in the brief no longer exist on Cargo.** All 16 return 404 (Harvest Gyre, Bitter Oyster 001, the Rockford and Clima pages, the `/text/...` pages). Their content was recovered from the Wayback Machine, including the Clima show, the How The West Was Won film page and the HistoryOf.Golf page, which the live site has no equivalent for.
- **The live site is thin on images for the flagships.** Leisure Sports has 9 (eight at 1200 x 800), All My Friends Are In The Cloud has none. The D: press kit folder fixes this: see section 3.
- **HistoryOf.Golf could not be saved as files** (kingjonah.com refuses scripted downloads). Its text was read and checked. A full copy needs the site's own files from wherever it is hosted. The page carries a `noindex, nofollow` tag, and its info icon links to jonahking.com/leisuresports, which is a 404.

The large binaries (images, videos, PDFs) are kept out of git and live in this OneDrive folder only.

## 2. Projects and parts

Tombstones are given as the sources state them. "Site" is the live Cargo page, "old site" the archived one, "CV" the 2026 Google Doc. Items marked **?** need Jonah.

### Honey Fungus (2021, ongoing)

| Part | Type | Tombstone | Sources | Images available |
| --- | --- | --- | --- | --- |
| Honey Fungus | work | VR experience and installation, 2025. Minimum footprint 5 x 5 ft, installation scale variable (Notion). Duration not stated anywhere **?** | site, Notion, honeyfungusvr.com | Masters: 9 in-engine stills (four at 3840 x 2160, five at 1920 x 1080). Cargo: 4 more stills up to 4674 px |
| Undersoil Terrarium | work | 2025, "VR Film / Installation", variable (Notion). Description is identical to Honey Fungus's **?** | Notion only | none identified |
| Honey Fungus: WebVR | work | Social VR, browser based, 2022. Festival RealMix 0.2, Idartes, Bogotá | site | 1 screen capture video (18 MB), 1 still |
| Honey Fungus: Specimens | edition | Nine digital C-prints, each a single edition, 2022, with Sue Huang. 12 x 12 in (site) or 16 x 16 in (Notion) **?** | site, Notion, CV (listed as a solo show, Guilty By Association, curated by Karen Wong) | 9 prints at 1000 x 1000 only (GBA web images). Too small for a press kit; fine for a catalogue grid |
| Bitter Oyster 001 | work | Resin and Plexiglass, 2022, with Sue Huang. Supported by the Arts Council of Ireland. Exhibited at VISUAL Carlow (old site) | old site, Notion | 1 image, 3000 x 2250 |
| Purple Jellydisc **?** | work | Live motion capture avatar performance, 2021, with Sue Huang. Supported by NEW INC, Science Sandbox, Simons Foundation | site, Notion (as its own project), CV (two 2021 presentations) | 18 masters, 10 over 2000 px |
| Witches' Butter **?** | talk | Digital human workshop, VISUAL Carlow, 9 September 2021, first event of Speech Sounds | site, CV | 1 image |
| Serendipitous Inspirations | exhibition | National Taiwan Museum of Fine Arts, Taichung, 17 October to 31 December 2025, curated by Ellen Kuo, three-person | site, CV | 2 installation views (1477 and 1360 px), catalogue PDF |
| HESSE FLATOW at EXPO Chicago | exhibition | Booth 157, Navy Pier, 11 to 14 April 2024, with Kirsten Deirup. Photo: Mikhail Mishin | site, CV | Masters: 5 at about 8000 px. Excellent |
| We Are Nature: Transformation Stories | exhibition | Noo Arts, Governors Island, New York, May to October 2026 | CV | none identified |
| Earlier showings | history lines | GUI/GOOEY, Plexus Projects 2024; All Power On Earth Comes From The Sun, Bolivar Art Gallery 2024; Metabolism of Cities, LMCC 2022; DMD, William Benton Museum 2022; Future Bodies, Moss Arts Center 2022; Under, Over, Through, New Lab and New Museum 2022; Speech Sounds, VISUAL Carlow 2022; Neuromantics 2025; DEMO STORE, New Museum 2025; Miami Art Tech Summit 2025 | CV | Masters: installation views from VISUAL Carlow (two over 2000 px), New Lab (one at 4032 px), LMCC, Moss, Benton (most only 1000 x 750) |
| Festivals | history lines | 2025: SXSW XR (world premiere, in competition), Ji.hlava (international premiere), Maryland, VR FEST MX, Open World Animation. 2026: MixBrasil, Centre Film Festival, Mansfield Town, FIVARS, AVANCA, Bolton, Sunrise (nominee, Best Immersive Project), New Media Film Festival, SHAPESHIFT, Poppy Jasper. 2023: MYCO. Also Digital Arts Zurich finalist | CV | laurels exist as images; kept off the page per the brief |
| Talks and texts | text, talk | Unfathomable Intimacies (essay 2020; chapter in Queer Flora, Fauna, and Funga, Valiz, 2026); talks at Virginia Tech, RealMix, VCUarts Qatar, New Museum Embodied Ecologies (2022), Marymount Manhattan College (2026) | CV, site | essay PDF saved |

Stills count for the Columbia test: about 13 in-engine stills plus about 10 usable installation views. Enough for 15, though half the installation views are small.
Video: teaser on Vimeo (768305381); a second Vimeo ID on the old site (1015085937) to identify; teaser master on D: (1080p, 21 MB) for a hover loop.
Credits and support: as listed in the brief, confirmed against the live page.

### All My Friends Are In The Cloud (2017, ongoing)

| Part | Type | Tombstone | Sources | Images available |
| --- | --- | --- | --- | --- |
| All My Friends Are In The Cloud | work | Video sculptures, 2017, ongoing. Networked media, steel, LCD screens. 326 x 61 x 10 cm | site, old site, Notion | Masters: 20 images, but only 4 over 2000 px. One strong portrait of the column (5200 x 7800, filed in the 2018 folder), IMMA view only 750 x 1125 |
| Harvest Gyre | work | Interactive sculpture, 2019 (Notion says 2017 **?**). Depth and photogrammetry scanners, Python and three.js pipeline, networked media, steel, LCD screens, motor, wood, LEDs. 120 x 120 x 120 in | old site, site | 5 views of the scanner, largest 2428 x 2035; ISU installation views about 1850 px |
| Uncrossed | commission | Music video for Arto Lindsay, 4 min 6 s. 2017 (CV, Vimeo title) or 2018 (site) **?**. MuVi Award selection, Oberhausen, 2018 | site, old site, CV | 2 stills (3357 and 1920 px); Vimeo 221495011 |
| All My Friends Are In The Cloud, University Galleries | exhibition | Solo, 2019, Wonsook Kim University Galleries, Illinois State University, curated by Zach Buckley | CV, e-flux | as Harvest Gyre |
| Forecast **?** | exhibition | Solo, Meyohas, New York, 2017, curated by Sarah Meyohas | CV | 3 phone photos of a projection ("lightbox"), weak |
| Desire: A Revision from the 20th Century to the Digital Age | exhibition | Irish Museum of Modern Art, 2019, curated by Yuko Hasegawa and Rachel Thomas | CV | 1 small view |
| The Minefield Girl **?** | commission | Video commission for Spotify, 2018; Fotografiska Stockholm and Lightbox Gallery New York | CV | none identified |
| Collection | history line | Arts Council of Ireland, 70th Anniversary Acquisitions, 2022: "All My Friends Are In The Cloud, 2019" | CV (this settles the brief's question) | |
| ONX installation | in development | Jonah's approved short description only | brief | none |

Stills count: about 12 distinct usable images, several small. The weakest flagship for images. A reshoot or frame grabs from the 465 MB detail video master on D: would help.
Video: documentation clip (MP4 saved, also on D:), Harvest Gyre on Vimeo (385868122), detail master on D: for a hover loop.
The live Cargo page is still half built ("IMAGE GOES HERE"), as the brief says. Its text and credits are captured.

### Leisure Sports (2018, ongoing)

| Part | Type | Tombstone | Sources | Images available |
| --- | --- | --- | --- | --- |
| How The West Was Won | work | Ultra-wide video, 2018. Format, duration and edition conflict: see section 4 | Clima, old site, Notion, CV | Masters: 4 ultra-wide stills (1500 x 380, small) plus larger 16:9 and wide stills up to 3840 px; installation composites up to 16000 px |
| The Good News Is, He Thinks I'm God / OK BOOMER | work | Two-channel video installation, 2018 (Clima), or 2019 with a mantelpiece (Notion, 50 x 61 x 14 in). One work or two **?** | Clima, Notion | Clima view of the two framed screens (1536 px); "OK Boomer" mantelpiece view (1000 x 1250, small) |
| Untitled (relic) | work | 2018. Plexiglass, wood, aluminium, resin, stone and sand. 91 x 20 x 15 cm | Clima | 2 views, 1536 and 1200 px |
| Joseph Miller, Richard Milanesi, 1851 | work | 2018. Plexiglass, wood, digital print on faux velvet board. 76 x 64 x 6 cm | Clima | 1 view, 1536 px |
| Ritual Weaponry | work | 2021. Aluminium, steel, resin, sand, salt. Dimensions variable | Notion | Masters: 5, three at 6000 x 4000. Strong |
| Sandcastles | work | 2021. Sand. Dimensions variable | Notion | 2 Rockford views, 1200 x 800 only |
| Other Fallen Empires | work | 2021. Inkjet print on cotton. Dimensions variable | Notion | 2 Rockford views, 1200 x 800 only |
| The History of Golf | work | 2021. Site-specific vinyl wall timeline | Notion | 1 at 6000 x 4000, 3 at 1200 x 800 |
| HistoryOf.Golf | work (web) | 2021 (old site says 2020 **?**). Live at kingjonah.com/historyofgolf; published in The New River | old site, Notion, CV | 1 screenshot; 3 small images |
| M.D.F.A. Hat **?** | edition | Wearable sold through HistoryOf.Golf; profits to Mojave Desert Land Trust and Native American Rights Fund. No year, no image | Notion | none |
| Leisure Sports, Clima | exhibition | Solo, Clima, Milan, 5 June to 28 July 2018, curated by Francesco Lecci. Photo: Marco Davolio | Clima, old site, CV | 5 installation views at 1536 x 1024 (Clima's web sizes; ask Clima or Marco Davolio for full size) |
| How The West Was Won, Rockford | exhibition | Solo, Rockford Art Museum, 2021, presented by New Genres Art Space | site, old site, CV | 12 views at 1200 x 800; photographer not credited anywhere **?** |
| Ritual Weaponry, Young Collectors League | exhibition | Solo, New York, 2022, curated by Hillary Jacobs | CV | none identified |
| Collection | history line | Walker Art Center, 2018: "How The West Was Won, three-channel video installation" | CV | |

Stills count: over 25 distinct images. This page comfortably meets the Columbia requirement and is the right one to build first. The Rockford views need larger files if they exist.
Video: excerpts on Vimeo (303605563 and 281353835, from Clima); the brief's question about the 360-degree setting still stands. No video master found in the press kit folder, so no hover loop source yet.
Press: Mousse (2018), Sixty Inches From Center (2021), Northern Public Radio (2021), Chicago Gallery News (2021).

### Bitter Oysters (start year to confirm)

| Part | Type | Tombstone | Sources | Images available |
| --- | --- | --- | --- | --- |
| Three Graces | work | 2024. Ceramic, resin and mirror. 24 x 20 x 17 in | Notion | folder `2024_Three Graces` on D: (not yet reviewed); 1 image in Notion |
| Bitter Oyster 001 | work | see Honey Fungus | | |
| 2026 sculptures | work | none documented yet | | none |

There is not enough here for a flagship page yet: one or two sculptures and a statement. It may be better to hold it back from the feed until the 2026 pieces are photographed. **?**

### Earlier projects

| Project | Tombstone | Images available | Notes |
| --- | --- | --- | --- |
| Upper_Sea (2016) | Two-channel HD video installation, 10 min 52 s. Solo, Weekend, Seoul, 2017, curated by Jenny Chu | Masters: 16, 14 over 2000 px. Strong | Excerpt MP4 saved (31 MB): source for a hover loop. Good choice for the small test page |
| Bodies of Water (2019) | Four-channel video installation with nightly live performance. Dublin Fringe, The Chocolate Factory. With Eoghan Carrick, Maeve Stone, Úna Kavanagh; sound Frank Sweeney | Masters: 11, 3 over 2000 px | Vimeo 387175179. Full credits on the live page |
| Tongue The Sun (2020) | Interactive digital sculpture, avatar essay reading, NFT set. NCAD Gallery, curated by Anne Kelly | Masters: 7, all over 2000 px | Project site tonguethesun.xyz: check it still resolves |
| Hybrid Drift (2023) | Site-specific geolocated AR, Itaparica. Sacatar Fellowship | 1 image only | Site and CV both say "Hybrid Drift" (singular) |
| Confluence (2014) | Confluence I, dance film, HD video. Duration 7:50 (Notion) or 8:50 (site) **?** | 4 stills at 2000 x 1125 | Vimeo 184172227. Live page says the students were from Vidyashram, The Southpoint School; Notion says NIRMAN High School |
| Avatars as Puppetry (2025, ongoing) **?** | Essay in Millennium Film Journal 82; lecture performance 2026 | 1 image | Project, or Writing and Talks only |

Also in the press kit folder, not in the brief: The Dowsers (2012), Nothing Happens (2014), The Reserve (2015), and,and,and (2017), The Way You Need To Be Held (2017), Exchange Dublin and No Signal (2009). Leave off unless Jonah wants any of them. **?**

### Writing and Talks

Texts with files in hand: ( Broken Image ) PDF, Unfathomable Intimacies PDF, Cyborg Ecologies (VAN PDF). 2 Birds 1 Stone has a live page. Talks with live pages: Reimagining Images (Villa Albertine, 24 April 2026), Digital Puppetry lecture, Synthetic Narratives (7 good images at 2500 px), Notes on Intimacy (13 June 2024), Tomorrow's Nature (Vimeo 685293015).

## 3. Image position in one view

| Project | Distinct usable images | At 2000 px or more | Meets 15 stills | Hover loop source |
| --- | --- | --- | --- | --- |
| Leisure Sports | 25+ | about 14 | yes | none yet (need the film master) |
| Honey Fungus | about 23 | about 12 | yes | teaser master on D: |
| All My Friends Are In The Cloud | about 12 | 4 | no | detail video master on D: |
| Bitter Oysters | 2 to 3 | to check | no | none |
| Upper_Sea | 16 | 14 | yes | excerpt MP4 |

Quality flags so far: the Rockford installation views are well shot but only 1200 x 800; the Honey Fungus venue views from LMCC, Moss, New Lab (PNG) and Carlow 001 and 002 are 1000 x 750; the AMFAITC "lightbox" photos are phone shots of a screening with audience heads in frame; Specimens exist only at 1000 x 1000; the IMMA view is 750 x 1125. None of these is used without Jonah's say.

## 4. Conflicts and questions

Resolved by the 2026 CV (no action unless Jonah disagrees):

- Synthetic Narratives: **co-director**, with Christopher Manzione.
- Collections: Arts Council of Ireland (All My Friends Are In The Cloud, 2019), Walker Art Center (How The West Was Won), Irish State Collection (Immersion As Unity), Associated Press. No mention of MOT Tokyo or Fotografiska.
- "Chez Republic" is already corrected in the CV. "Poppy Jaspar" survives once, in the 2026 talks list.
- Hybrid Drift is singular.

Answered by Jonah, 27 November 2026:

- Question 1: the men's actual names are Joseph Miller and Richard Milanesi. Use them.
- Question 18: pronouns are he/they; use they/them in bios and third-person copy.
- It is Rockford Art Museum.

Still open:

1. **The golfers' names.** Clima, the old site and one Notion entry say Joseph Miller and Richard Milanesi. HistoryOf.Golf's timeline and the OK BOOMER entry say Joseph Wilson and Richard Morgan (the timeline also has "Joseph Wison"). One work's title carries the first pair. Are Wilson and Morgan pseudonyms used in the web project?
2. **How The West Was Won format.** Clima: single-channel 4K, 1:4, 18 min 34 s, edition of 5. Notion and the old site: three-channel HD, 17 min 24 s. The Walker's holding is described as three-channel. Are there two versions?
3. **The Good News Is, He Thinks I'm God (2018) and OK BOOMER (2019):** one work or two?
4. **Uncrossed:** 2017 or 2018?
5. **Harvest Gyre:** 2019 (old site, CV) or 2017 (Notion)?
6. **Specimens:** 12 x 12 in or 16 x 16 in?
7. **HistoryOf.Golf:** 2020 or 2021?
8. **Confluence I:** 7 min 50 s or 8 min 50 s, and which school name?
9. **Millennium Film Journal essay title.** The CV says "Digital Puppetry and the Animistic Lineage of Motion Capture", issue 82; the brief says "Motion Capture Avatars and Magical Puppetry". Which is the published title?
10. **Bitter Oyster 001:** under Honey Fungus (where the old site and Notion put it) or Bitter Oysters? That also sets Bitter Oysters' start year.
11. **Three Graces:** part of Bitter Oysters, and was it in the EXPO Chicago booth?
12. **Undersoil Terrarium:** a separate work, or the name of the Honey Fungus installation?
13. **Purple Jellydisc and Witches' Butter:** inside Honey Fungus or standalone?
14. **The Minefield Girl and Forecast:** part of All My Friends Are In The Cloud?
15. **Honey Fungus duration**, and what Vimeo video 1015085937 is.
16. **Location line.** The CV header says New York City; the brief's drafts say Brooklyn and Dublin.
17. **Rockford photographs:** who took them, and are larger files available?
18. **Pronouns** for third-person copy (the live meta description says "his"; the old bio says "they").
19. **Immersion Is Unity duration:** 8 min 11 s (shown on the site) or 3 min 16 s (an older note)?
20. **Honey Fungus installation photos:** are the two installation views captioned "SXSW XR Competition, Austin, Texas, 2025" from SXSW?
21. **The Way You Need To Be Held:** duration of the looping video.

The "to confirm" notes for these, and for questions 4 and 8, were taken out of the site copy on 2 December 2026 (Jonah asked); the site shows the first value until he answers.

## 5. Proposed structure for sign-off

Feed, current: Leisure Sports, Honey Fungus, All My Friends Are In The Cloud, then Bitter Oysters when it has images (order is Jonah's).
Feed, earlier: Upper_Sea, Bodies of Water, Tongue The Sun, Hybrid Drift, Confluence.
Writing and Talks only: Avatars as Puppetry, unless Jonah wants it as a project.
Commissions: Uncrossed inside All My Friends Are In The Cloud; the rest (Jack's Out, Cuidado Madame, Minefield Girl, Digital Light Field, Instrument of Creativity) as lines in the CV rather than a section, since none has images in hand.

Layout plans for the flagship pages are as written in brief section 6.2; the image counts above support them, except that All My Friends Are In The Cloud cannot yet carry a full-bleed lead at good resolution.
