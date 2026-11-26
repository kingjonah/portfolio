"""One-off export of the Cargo site at jonahking.com (SITE-BRIEF.md 11.1).

Reads the page data Cargo embeds in each page, and writes into content-sources/cargo-export/:
  pages/<purl>.md    text as Markdown, with frontmatter
  pages/<purl>.html  the raw Cargo markup, untouched
  images/<purl>/...  original files from freight.cargo.site
  map.json           every media file: pages, local path, source URL, size, caption, alt
  site.json          site-level settings and meta tags; site.css the stylesheet

Run:  python -I -X utf8 scripts/cargo-export.py [--no-download]
"""
import json, os, re, sys, time, urllib.request, urllib.error, urllib.parse
from html.parser import HTMLParser
from html import unescape

BASE = 'https://jonahking.com'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'content-sources', 'cargo-export')
UA = {'User-Agent': 'Mozilla/5.0 (site export)'}

# Unlisted pages named in the brief (section 12.2), plus old paths worth probing.
EXTRA_PATHS_ALL = [
    'amfaitc', 'All-My-Friends-Are-In-The-Cloud', 'All-My-Friends-Are-In-The-Cloud-Harvest-Gyre',
    'All-My-Friends-Are-In-The-Cloud-Uncrossed', 'Bitter-Oyster-001', 'Honey-Fungus-WP-SXSW',
    'Honey-Fungus-Exhibition-at-National-Taiwan-Museum-of-Fine-Arts',
    'How-The-West-Was-Won-Rockford-Art-Museum-1', 'tonguethesun', 'Confluence-I-1',
    'text/text', 'text/sculpture', 'text/Information', 'text/uppersea', 'text/performance',
    'text/tonguethesun', 'honeyfungus', 'leisuresports', 'historyofgolf', 'uppersea', 'profile',
    'contact', 'Tomorrow-s-Nature',
]


def fetch(url, binary=False, tries=3):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                data = r.read()
                return (r.status, data if binary else data.decode('utf-8', 'replace'), r.geturl())
        except urllib.error.HTTPError as e:
            return (e.code, b'' if binary else '', url)
        except Exception as e:
            if i == tries - 1:
                return (0, b'' if binary else '', url)
            time.sleep(2)


def state_of(html):
    key = 'window.__PRELOADED_STATE__='
    if key not in html:
        return None
    return json.JSONDecoder().raw_decode(html[html.index(key) + len(key):].lstrip())[0]


class ToMarkdown(HTMLParser):
    """Small HTML to Markdown converter, enough for Cargo page content."""
    BLOCK = {'div', 'column-set', 'column-unit', 'table', 'tr', 'gallery-columnized', 'gallery-grid',
             'gallery-slideshow', 'p'}

    def __init__(self, media, record):
        super().__init__(convert_charrefs=True)
        self.out, self.skip, self.href = [], 0, []
        self.media, self.record = media, record

    def w(self, s):
        self.out.append(s)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'select'):
            self.skip += 1
        elif self.skip:
            return
        elif tag == 'br':
            self.w('\n')
        elif tag in ('h1', 'h2'):
            self.w('\n\n' + '#' * (int(tag[1]) + 1) + ' ')
        elif tag == 'b':
            self.w('**')
        elif tag == 'i':
            self.w('*')
        elif tag == 'hr':
            self.w('\n\n---\n\n')
        elif tag == 'a':
            self.href.append(a.get('href', ''))
            self.w('[')
        elif tag == 'media-item':
            h = a.get('hash', '')
            m = self.media.get(h)
            extra = {k: v for k, v in a.items() if k != 'hash' and v}
            self.record(h, extra)
            name = m['name'] if m else h
            cap = extra.get('caption') or extra.get('alt') or ''
            self.w(f'\n\n![{cap}](media:{h} "{name}")\n\n')
        elif tag in ('img', 'video', 'iframe'):
            src = a.get('src') or a.get('data-src') or ''
            label = a.get('title') or a.get('alt') or tag
            self.w(f'\n\n[{tag}: {label}]({src})\n\n')
        elif tag == 'td':
            self.w(' ')
        elif tag in self.BLOCK:
            self.w('\n\n')

    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'select'):
            self.skip = max(0, self.skip - 1)
        elif self.skip:
            return
        elif tag in ('h1', 'h2'):
            self.w('\n\n')
        elif tag == 'b':
            self.w('**')
        elif tag == 'i':
            self.w('*')
        elif tag == 'a':
            href = self.href.pop() if self.href else ''
            self.w(f']({href})')
        elif tag in self.BLOCK:
            self.w('\n\n')

    def handle_data(self, d):
        if not self.skip:
            self.w(re.sub(r'\s+', ' ', d))

    def result(self):
        t = ''.join(self.out)
        t = re.sub(r'\*\*\s*\*\*', '', t)
        t = re.sub(r'[ \t]+\n', '\n', t)
        t = re.sub(r'\n[ \t]+', '\n', t)
        t = re.sub(r'\n{3,}', '\n\n', t)
        return t.strip() + '\n'


def safe(name):
    return re.sub(r'[^A-Za-z0-9._-]+', '_', name)


def main():
    download = '--no-download' not in sys.argv
    os.makedirs(os.path.join(OUT, 'pages'), exist_ok=True)
    status, html, _ = fetch(BASE + '/')
    st = state_of(html)
    site = st['site']
    pages = dict(st['pages']['byId'])
    listed = set(pages)
    by_parent = st['structure']['byParent']
    fetch_log = {}

    # Every known page URL, then the unlisted ones. Each response carries its own page data.
    # The home page already carries every live page. Unlisted paths are probed only with --probe
    # (on 26 Nov 2026 all of them returned 404: those pages no longer exist on Cargo).
    paths = EXTRA_PATHS_ALL if '--probe' in sys.argv else []
    for path in paths:
        url = BASE + '/' + urllib.parse.quote(path)
        code, body, final = fetch(url)
        s = state_of(body) if body else None
        new = []
        if s:
            for pid, p in s['pages']['byId'].items():
                if pid not in pages:
                    pages[pid] = p
                    new.append(p['purl'])
        fetch_log[path] = {'status': code, 'final_url': final, 'new_pages': new,
                           'has_noindex': 'noindex' in body.lower() if body else None}
        print(code, path, new or '')
        time.sleep(0.3)

    media_map = {}

    def page_md(p):
        media = {m['hash']: m for m in p.get('media') or []}
        used = {}
        conv = ToMarkdown(media, lambda h, extra: used.setdefault(h, extra))
        conv.feed(p.get('content') or '')
        md = conv.result()
        purl = p['purl']
        for m in (p.get('media') or []):
            h = m['hash']
            entry = media_map.setdefault(h, {
                'hash': h, 'name': m['name'], 'width': m.get('width'), 'height': m.get('height'),
                'bytes': m.get('file_size'), 'mime': m.get('mime_type'), 'is_video': m.get('is_video'),
                'is_url': m.get('is_url'),
                'source_url': f"https://freight.cargo.site/t/original/i/{h}/{urllib.parse.quote(m['name'])}",
                'local': f"images/{safe(purl)}/{safe(m['name'])}", 'pages': [], 'caption': None, 'alt': None,
                'in_page_content': False,
            })
            entry['pages'].append(purl)
            if h in used:
                entry['in_page_content'] = True
                entry['caption'] = entry['caption'] or used[h].get('caption')
                entry['alt'] = entry['alt'] or used[h].get('alt')
                extra = {k: v for k, v in used[h].items() if k not in ('caption', 'alt')}
                if extra:
                    entry.setdefault('attrs', extra)
        md = re.sub(r'\(media:([A-Z0-9]+) ', lambda mm: '(../' + media_map[mm.group(1)]['local'] + ' '
                    if mm.group(1) in media_map else mm.group(0), md)
        return md

    index = []
    for pid, p in pages.items():
        purl = p['purl']
        md = page_md(p)
        fm = {
            'title': p['title'], 'purl': purl, 'url': f'{BASE}/{purl}', 'cargo_id': pid,
            'in_home_data': pid in listed, 'display': p.get('display'), 'pin': p.get('pin'),
            'media_count': len(p.get('media') or []),
        }
        front = '---\n' + ''.join(f'{k}: {json.dumps(v)}\n' for k, v in fm.items()) + '---\n\n'
        fn = safe(purl)
        with open(os.path.join(OUT, 'pages', fn + '.md'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(front + md)
        with open(os.path.join(OUT, 'pages', fn + '.html'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(p.get('content') or '')
        index.append(fm)
        # Files referenced by direct freight URL (thumbnails, inline images) that are not in the media list.
        for mm in re.finditer(r'https://freight\.cargo\.site/[^"\'\s)]*?/i/([A-Za-z0-9]+)/([^"\'\s)<>]+)', p.get('content') or ''):
            h, name = mm.group(1), urllib.parse.unquote(mm.group(2))
            e = media_map.setdefault(h, {
                'hash': h, 'name': name, 'width': None, 'height': None, 'bytes': None, 'mime': None,
                'is_video': name.lower().endswith(('.mp4', '.mov', '.webm')), 'is_url': False,
                'source_url': f"https://freight.cargo.site/t/original/i/{h}/{urllib.parse.quote(name)}",
                'local': f"images/{safe(purl)}/{safe(name)}", 'pages': [], 'caption': None, 'alt': None,
                'in_page_content': True,
            })
            if purl not in e['pages']:
                e['pages'].append(purl)
            e['in_page_content'] = True

    with open(os.path.join(OUT, 'site.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump({'site': site, 'structure': by_parent, 'pages': index, 'fetch_log': fetch_log,
                   'sets': st.get('sets')}, f, indent=1, ensure_ascii=False)
    with open(os.path.join(OUT, 'site.css'), 'w', encoding='utf-8', newline='\n') as f:
        f.write((st.get('css') or {}).get('stylesheet') or '')

    failed = []
    if download:
        for h, e in media_map.items():
            if e.get('is_url'):
                continue
            dest = os.path.join(OUT, e['local'].replace('/', os.sep))
            if os.path.exists(dest) and os.path.getsize(dest) > 0:
                e['downloaded'] = True
                continue
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            code, data, _ = fetch(e['source_url'], binary=True)
            if code == 200 and data:
                with open(dest, 'wb') as f:
                    f.write(data)
                e['downloaded'] = True
                e['downloaded_bytes'] = len(data)
            else:
                e['downloaded'] = False
                failed.append((code, e['source_url']))
            print(code, e['local'])
    with open(os.path.join(OUT, 'map.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(sorted(media_map.values(), key=lambda e: e['local']), f, indent=1, ensure_ascii=False)
    print(f'pages: {len(pages)}  media: {len(media_map)}  failed downloads: {len(failed)}')
    for x in failed:
        print('FAILED', x)


if __name__ == '__main__':
    main()
