"""Export only this storefront's public HTML, modules, styles and fonts."""
from pathlib import Path
from urllib.request import urlopen
import re

origin = 'https://ienergy-greens-exploded.kingdei.chatgpt.site/'
root = Path('dist')
root.mkdir(exist_ok=True)
with urlopen(origin, timeout=45) as response:
    html = response.read().decode()
assert 'ProductExperience-' in html and 'iEnergy' in html, html[:120]
# Cloudflare's per-request browser challenge does not belong in a static build.
html = re.sub(r'<script\b[^>]*>(?:(?!</script>).)*?/cdn-cgi/(?:(?!</script>).)*?</script>', '', html, flags=re.S)
html = html.replace(origin+'assets/', '/assets/')
(root/'index.html').write_text(html)
assets = set(re.findall(r'/assets/([A-Za-z0-9_./-]+\.(?:js|css|woff2|webp|png|jpg|svg))', html))
done = set()
while assets - done:
    name = sorted(assets - done)[0]
    assert '..' not in name and not name.startswith('/') and len(done) < 100
    dest = root/'assets'/name
    dest.parent.mkdir(parents=True, exist_ok=True)
    print(name, flush=True)
    with urlopen(origin+'assets/'+name, timeout=45) as response:
        data = response.read()
        assert 'text/html' not in response.headers.get_content_type()
    dest.write_bytes(data)
    done.add(name)
    if name.endswith(('.js', '.css')):
        assets.update(re.findall(r'''(?:/assets/|["']\./)([a-zA-Z0-9_./-]+\.(?:js|css|woff2|webp|png|jpg|svg))''', data.decode()))
