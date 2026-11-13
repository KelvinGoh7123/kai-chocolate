"""Create only approved WebP derivatives; never write to an original source."""
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DESTINATION = (ROOT / 'static/media/images').resolve()
assert DESTINATION.is_relative_to(ROOT / 'static')
SOURCES = {
    'master': ('KAI-IMG-01 — Master Product Reference.png', 'D1C85E996709F3D939FF390D1825442CB5929590CF2AB4A2644682A5CE8FE6E9'),
    'packaging': ('KAI-IMG-02 — Packaging Hero.png', '9FDB52F4046ED741EBC3FC309AE38215E13318ED8504D32212C60A172C1AB247'),
    'whole': ('KAI-IMG-03 — Whole Chocolate.png', '6264CF87B32B761065C6771035F5C00323C8EDDAD3B0D2FAD5BF5F8C9295291E'),
    'break': ('KAI-IMG-04 — Chocolate Break.png', 'A339C576BB048FC3F8BEDAA56DF20C8CAC98D4F85DC16D58F6D1FF1DD0CA50E6'),
    'liquid': ('KAI-IMG-05 — Liquid Chocolate Transition.png', '6E85CFC0DA794CFEB2A90F523834CFDDFE01ECF2B7FED81A8898A7AF4C3480F7'),
}
# Validate every exact source before creating even the destination directory.
for filename, expected_hash in SOURCES.values():
    source = ROOT / filename
    if not source.is_file():
        raise RuntimeError('Missing audited source: ' + filename)
    if hashlib.sha256(source.read_bytes()).hexdigest().upper() != expected_hash:
        raise RuntimeError('Unaudited source: ' + filename)
if '--check' in sys.argv:
    print('All five exact image filenames and audited SHA-256 hashes verified; no files written.')
    sys.exit(0)

from PIL import Image
DESTINATION.mkdir(parents=True, exist_ok=True)
records = {}
for key, (filename, _) in SOURCES.items():
    source = ROOT / filename
    original_hash = hashlib.sha256(source.read_bytes()).hexdigest()
    records[key] = []
    with Image.open(source) as image:
        for width in (480, 800, 1200, 1672):
            if width > image.width:
                continue
            height = round(image.height * width / image.width)
            output = DESTINATION / f'kai-{key}-{width}.webp'
            assert output.resolve().is_relative_to(DESTINATION) and output != source
            resized = image.resize((width, height), Image.Resampling.LANCZOS)
            resized.save(output, 'WEBP', quality=88, method=6)
            data = output.read_bytes()
            records[key].append({'src': '/media/images/' + output.name, 'width': width, 'height': height, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest().upper()})
            print(output.name, f'{width}x{height}', len(data))
    assert hashlib.sha256(source.read_bytes()).hexdigest() == original_hash
metadata = ROOT / 'src/lib/media/image-derivatives.json'
metadata.write_text(json.dumps(records, indent=2) + '\n', encoding='utf-8')
print('Total WebP bytes:', sum(item['bytes'] for group in records.values() for item in group))
