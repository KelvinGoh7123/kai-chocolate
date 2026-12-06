"""Create only approved WebP derivatives; never write to an original source."""
import argparse
import hashlib
import json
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
CANONICAL_SOURCES = {
    'canonical-wrapper': ('kai-candidate-01-canonical-wrapper.png', '149A338C79852E096B16C2CB2CC73BA8573EFFAB0A54243EB57AEDBDA15D13A2'),
    'canonical-bar': ('kai-candidate-02-canonical-bar.png', 'ED30433D08B696CD5D45186E4748D588D1E2E8F417C76B854D72A013EC31D394'),
}
# KAI V2.10: the five campaign photographs supplied and approved by the user (2026-11-27).
SUPPLIED_SOURCES = {
    'signature-break': ('KAI-IMG-06 — The Signature Break.png', '66FA55DE6E4AF71E4911A4F8774693309F74B53EC5E6C05BB2B65E057C585A7B'),
    'surface-macro': ('KAI-IMG-07 — The Art of Detail.png', '944144F5E31D538B01318BF3B53314FD23D443AA9D58EE5E50168A938EAB70D9'),
    'interior': ('KAI-IMG-08 — Beneath the Surface.png', 'BA6A689A7513F9F7EF920F630D1CED9776EBCE37103D647B0C16B9662EB90CE3'),
    'ritual': ('KAI-IMG-09 — The Midnight Ritual.png', '7C7F3A3E76A19F564722CD40218B70CAED91B79096197C7C3C87C436209E8F11'),
    'elements': ('KAI-IMG-10 — Three Elements.png', '79CA177729B2BC5C9B044CC310F6C9D97285D940A4E2E526AA7A4E30A750FFD0'),
}
# Phase 4E: KAI-IMG-02, 03 and 04 are no longer shown on the site. Their originals stay audited
# (--check verifies them), but no derivative is written for them.
RETIRED = {'packaging', 'whole', 'break'}
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true')
parser.add_argument('--canonical-dir', type=Path, help='External folder holding both Phase 3.9A candidate masters')
parser.add_argument('--supplied', action='store_true', help='The five KAI V2.10 photographs (KAI-IMG-06 to 10)')
args = parser.parse_args()
source_dir = ROOT
metadata_name = 'image-derivatives.json'
if args.supplied:
    SOURCES = SUPPLIED_SOURCES
    metadata_name = 'supplied-image-derivatives.json'
elif args.canonical_dir is not None:
    source_dir = args.canonical_dir.resolve()
    if source_dir.is_relative_to(ROOT):
        parser.error('Keep the canonical masters outside the repository.')
    SOURCES = CANONICAL_SOURCES
    metadata_name = 'canonical-image-derivatives.json'

# Validate every exact source before creating even the destination directory.
for filename, expected_hash in SOURCES.values():
    source = source_dir / filename
    if not source.is_file():
        raise RuntimeError('Missing audited source: ' + filename)
    if hashlib.sha256(source.read_bytes()).hexdigest().upper() != expected_hash:
        raise RuntimeError('Unaudited source: ' + filename)
if args.check:
    print(f'All {len(SOURCES)} exact image filenames and audited SHA-256 hashes verified; no files written.')
    raise SystemExit(0)

from PIL import Image
DESTINATION.mkdir(parents=True, exist_ok=True)
records = {}
for key, (filename, _) in SOURCES.items():
    if key in RETIRED:
        continue
    source = source_dir / filename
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
metadata = ROOT / 'src/lib/media' / metadata_name
metadata.write_text(json.dumps(records, indent=2) + '\n', encoding='utf-8')
print('Total WebP bytes:', sum(item['bytes'] for group in records.values() for item in group))
