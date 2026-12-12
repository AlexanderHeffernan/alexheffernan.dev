# Freezes a running version of the site into a static, script-free snapshot.
# Usage: python3 -I scripts/snapshot-site.py <base-url> <year> <path> [<path> ...]
#   e.g. python3 -I scripts/snapshot-site.py http://localhost:4310 2027 / /projects /writing /writing/some-post
# Writes static/archive/<year>/, rewriting links under /archive/<year>/ and adding a "back" pill.
import os, re, sys, urllib.request

BASE = sys.argv[1].rstrip('/')
YEAR = sys.argv[2]
pages = sys.argv[3:]
OUT = os.path.join('static', 'archive', YEAR)
PREFIX = f'/archive/{YEAR}'

def get(path):
    req = urllib.request.Request(BASE + path, headers={'User-Agent': 'Mozilla/5.0 snapshot'})
    return urllib.request.urlopen(req, timeout=30).read()

assets = set()

def fix(html):
    html = re.sub(r'<script\b[^>]*>.*?</script>', '', html, flags=re.S)
    html = re.sub(r'<link[^>]*rel="modulepreload"[^>]*>', '', html)
    html = re.sub(r'<link[^>]*rel="(?:prefetch|preload)"[^>]*>', '', html)
    # Elements hidden for GSAP entrances would stay invisible without JS.
    html = re.sub(r'\sstyle="opacity:\s*0;?"', '', html)
    for m in re.findall(r'(?:href|src)="(/[^"#?]+\.(?:css|jpe?g|png|webp|gif|ico|pdf|svg|woff2?))"', html):
        assets.add(m)
    def link(m):
        attr, path = m.group(1), m.group(2)
        if path.startswith('/archive/'):
            return m.group(0)
        path, hash_, frag = path.partition('#')
        if path.startswith(('/_', '/api/')) or re.search(r'\.\w+$', path):
            return f'{attr}="{PREFIX}{path}{hash_}{frag}"'
        return f'{attr}="{PREFIX}{path.rstrip("/")}/{hash_}{frag}"'
    html = re.sub(r'(href|src)="(/[^"]*)"', link, html)
    banner = ('<div style="position:fixed;z-index:9999;bottom:16px;left:50%;transform:translateX(-50%);'
              'padding:10px 16px;border-radius:999px;background:#151311;border:1px solid #ff7a4566;color:#f5f1ec;'
              f'font:14px system-ui;box-shadow:0 10px 30px #0008">Archived snapshot from {YEAR} · '
              '<a href="/" style="color:#ff7a45">Back to the current site</a></div>')
    html = html.replace('</body>', banner + '</body>')
    html = html.replace('<head>', '<head><meta name="robots" content="noindex">', 1)
    return html

for p in pages:
    html = fix(get(p).decode())
    d = os.path.join(OUT, p.strip('/'))
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(html)
    print('page', p)

for a in sorted(assets):
    dest = os.path.join(OUT, a.lstrip('/'))
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    try:
        data = get(a)
        if a.endswith('.css'):
            css = data.decode()
            css = re.sub(r'url\(["\']?(/[^)"\']+)["\']?\)', lambda m: f'url({PREFIX}{m.group(1)})', css)
            for u in re.findall(r'url\(["\']?(/[^)"\']+)["\']?\)', data.decode()):
                f = os.path.join(OUT, u.lstrip('/'))
                os.makedirs(os.path.dirname(f), exist_ok=True)
                open(f, 'wb').write(get(u))
            data = css.encode()
        open(dest, 'wb').write(data)
        print('asset', a, len(data))
    except Exception as e:
        print('FAILED', a, e)
