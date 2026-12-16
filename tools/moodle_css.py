import re, base64, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
css = (root/'docs/live.css').read_text(encoding='utf-8-sig')
# @import de Google Fonts: va en additionalhtmlhead (un @import a mitad del CSS se ignora)
imp = r'@import\s*(?:url\()?"[^"]*"\)?;'
imports = re.findall(imp, css)
css = re.sub(imp, '', css)
mime = {'jpg':'image/jpeg','png':'image/png','webp':'image/webp','svg':'image/svg+xml'}
def brand(m):
    p = root/'docs'/m.group(1)
    return 'url("data:%s;base64,%s")' % (mime[p.suffix[1:]], base64.b64encode(p.read_bytes()).decode())
css = re.sub(r'url\("(brand/[^"]+)"\)', brand, css)
css = re.sub(r'url\("(fonts/[^"]+)"\)', r'url("https://nmorbach.github.io/moodle/\1")', css)
(root/'docs/moodle.css').write_text(css)
print(len(css), imports)
