from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

root = Path(__file__).resolve().parents[1] / 'dist'

class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.anchors = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, f'Doppelte ID: {attrs["id"]}'
            self.ids.add(attrs['id'])
        if tag == 'img':
            assert attrs.get('alt'), 'Bildbeschreibung fehlt'
        for key in ('src', 'href'):
            value = attrs.get(key, '')
            if value.startswith('#'):
                self.anchors.append(value[1:])
            elif value.startswith('./'):
                file = root / unquote(urlsplit(value).path)
                assert file.is_file() and file.stat().st_size, f'Datei fehlt: {file}'

check = Check()
check.feed((root / 'index.html').read_text())
for anchor in check.anchors:
    assert anchor in check.ids, f'Abschnitt fehlt: {anchor}'
print('Lokale Medien, Sprungziele, Bildbeschreibungen und eindeutige IDs geprüft.')
