"""One-off export of older jonahking.com pages from the Wayback Machine (SITE-BRIEF.md 11.1).

The unlisted pages named in the brief (Harvest Gyre, Bitter Oyster 001, the Rockford and Clima
pages and others) no longer exist on Cargo, but the previous version of the site is archived.
Writes into content-sources/cargo-export/archive/:
  pages/<path>.md and .html   the main content block of each archived page
  images/<path>/...           originals (from freight.cargo.site, else from the archive)
  map.json                    every image: page, local path, source URL, size
  index.json                  every archived URL, the snapshot used, and what was found

Run:  python -I -X utf8 scripts/wayback-export.py
"""
import importlib.util, json, os, re, sys, time, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cargo_export', os.path.join(HERE, 'cargo-export.py'))
ce = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ce)

OUT = os.path.join(HERE, '..', 'content-sources', 'cargo-export', 'archive')
CDX = ('https://web.archive.org/cdx/search/cdx?url=jonahking.com/*&output=json'
       '&fl=original,timestamp&filter=statuscode:200&filter=mimetype:text/html&from=2023')


def main():
    os.makedirs(os.path.join(OUT, 'pages'), exist_ok=True)
    code, body, _ = ce.fetch(CDX)
    rows = json.loads(body)[1:]
    latest = {}
    for original, ts in rows:
        path = re.sub(r'^https?://(www\.)?jonahking\.com(:\d+)?/?', '', original).split('?')[0].strip('/')
        key = path.lower()
        if key not in latest or ts > latest[key][1]:
            latest[key] = (path, ts)
    index, images = [], {}
    cache = os.path.join(OUT, '.cache')
    os.makedirs(cache, exist_ok=True)
    fetched = []
    for key, (path, ts) in sorted(latest.items()):
        url = f'https://web.archive.org/web/{ts}id_/https://jonahking.com/{urllib.parse.quote(path)}'
        cfile = os.path.join(cache, ce.safe(path or 'home') + '.' + ts + '.html')
        if os.path.exists(cfile):
            code, html = 200, open(cfile, encoding='utf-8').read()
        else:
            code, html, _ = ce.fetch(url)
            if code == 200 and html:
                with open(cfile, 'w', encoding='utf-8', newline=chr(10)) as f:
                    f.write(html)
            time.sleep(1)
        fetched.append((path, ts, code, html))
        print(code, path)

    # Header, menu and footer blocks repeat across pages; a page's own content does not.
    seen = {}
    for path, ts, code, html in fetched:
        for b in set(re.findall(r'<projectcontent>(.*?)</projectcontent>', html or '', flags=re.S)):
            seen[b.strip()] = seen.get(b.strip(), 0) + 1

    for path, ts, code, html in fetched:
        entry = {'path': path, 'snapshot': ts, 'status': code,
                 'archive_url': f'https://web.archive.org/web/{ts}/https://jonahking.com/{path}'}
        index.append(entry)
        if code != 200 or not html:
            continue
        entry['format'] = 'cargo3' if '__PRELOADED_STATE__' in html else 'cargo2'
        blocks = re.findall(r'<projectcontent>(.*?)</projectcontent>', html, flags=re.S)
        if not blocks:
            entry['content_blocks'] = 0
            print(path, 'no content block (newer format; covered by the live export)')
            continue
        own = [b for b in blocks if seen.get(b.strip(), 0) <= 2 and b.strip()]
        content = '<hr>'.join(own) if own else max(blocks, key=len)
        entry['own_blocks'] = len(own)
        entry['content_blocks'] = len(blocks)
        m = re.search(r'<title>(.*?)</title>', html, flags=re.S)
        entry['title'] = m.group(1).strip() if m else ''
        fn = ce.safe(path or 'home')
        conv = ce.ToMarkdown({}, lambda h, extra: None)
        conv.feed(content)
        md = conv.result()
        for mm in re.finditer(r'https://freight\.cargo\.site/[^"\'\s)]*?/i/([A-Za-z0-9]+)/([^"\'\s)<>]+)', content):
            h, name = mm.group(1), urllib.parse.unquote(mm.group(2))
            e = images.setdefault(h, {
                'hash': h, 'name': name, 'pages': [],
                'source_url': f'https://freight.cargo.site/t/original/i/{h}/{urllib.parse.quote(name)}',
                'local': f'images/{fn}/{ce.safe(name)}'})
            if path not in e['pages']:
                e['pages'].append(path)
        wh = {}
        for tag in re.findall(r'<img[^>]+>', content):
            src = re.search(r'data-src="([^"]+)"', tag) or re.search(r'src="([^"]+)"', tag)
            hm = re.search(r'/i/([A-Za-z0-9]+)/', src.group(1)) if src else None
            if hm:
                w = re.search(r'width_o="(\d+)"', tag); hh = re.search(r'height_o="(\d+)"', tag)
                if w and hh and hm.group(1) in images:
                    images[hm.group(1)]['width'] = int(w.group(1)); images[hm.group(1)]['height'] = int(hh.group(1))
        md = re.sub(r'\((https://freight\.cargo\.site/[^)\s]*?/i/([A-Za-z0-9]+)/[^)\s]+)\)',
                    lambda mm: '(../' + images[mm.group(2)]['local'] + ')' if mm.group(2) in images else mm.group(0), md)
        entry['image_count'] = sum(1 for e in images.values() if path in e['pages'])
        entry['vimeo'] = sorted(set(re.findall(r'player\.vimeo\.com/video/(\d+)', content)))
        front = '---\n' + ''.join(f'{k}: {json.dumps(v)}\n' for k, v in entry.items()) + '---\n\n'
        with open(os.path.join(OUT, 'pages', fn + '.md'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(front + md)
        with open(os.path.join(OUT, 'pages', fn + '.html'), 'w', encoding='utf-8', newline='\n') as f:
            f.write(content)
        print(path, entry['image_count'], 'images')

    failed = []
    for h, e in images.items():
        dest = os.path.join(OUT, e['local'].replace('/', os.sep))
        if os.path.exists(dest) and os.path.getsize(dest) > 0:
            e['downloaded'] = True
            continue
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        code, data, _ = ce.fetch(e['source_url'], binary=True)
        e['from'] = 'cargo'
        if code != 200 or not data:
            code, data, _ = ce.fetch('https://web.archive.org/web/2026id_/' + e['source_url'], binary=True)
            e['from'] = 'wayback'
        if code == 200 and data:
            with open(dest, 'wb') as f:
                f.write(data)
            e['downloaded'] = True
            e['bytes'] = len(data)
        else:
            e['downloaded'] = False
            failed.append(e['source_url'])
        print(code, e['from'], e['local'])
    with open(os.path.join(OUT, 'map.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(sorted(images.values(), key=lambda e: e['local']), f, indent=1, ensure_ascii=False)
    with open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(index, f, indent=1, ensure_ascii=False)
    print(f'archived pages: {len(index)}  images: {len(images)}  failed: {len(failed)}')
    for x in failed:
        print('FAILED', x)


if __name__ == '__main__':
    main()
