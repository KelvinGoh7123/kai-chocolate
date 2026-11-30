"""Site delivery copies of a commercial master, with the site's encoding settings at the master's own 30 fps.

  python -I scripts/commercial/deliver.py <master.mp4> <out dir> [--anchors]

Writes kai-midnight-desktop.mp4 (1248 x 704), kai-midnight-mobile.mp4 (936 x 528), kai-film-poster.webp
(frame 0) and kai-film-final.webp (0.1 s before the end) under the site's own names, plus report.json
(bytes, SHA-256, ffprobe facts). The 1920 x 1080 master is 1.7778:1 and the site frame 1.7727:1, so each
copy is scaled to the site height and 0.15% is trimmed from the sides (no black borders)."""
import hashlib
import json
import os
import subprocess
import sys

ROOT = os.environ.get('KAI_ROOT', os.getcwd())
BIN = os.path.join(ROOT, 'artifacts', 'phase2-tools', 'ffmpeg-9.0.2-essentials_build', 'bin')
FF, FP = os.path.join(BIN, 'ffmpeg.exe'), os.path.join(BIN, 'ffprobe.exe')
master, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
spec = json.load(open(os.path.join(ROOT, 'src', 'lib', 'media', 'video-derivatives.json'), encoding='utf-8'))

report = {'master': master, 'files': {}}
for kind, (w, h) in (('desktop', (1248, 704)), ('mobile', (936, 528))):
    args = list(spec[kind]['encoding'])
    vf = args.index('-vf') + 1
    sw = round(h * 16 / 9 / 2) * 2  # 1252 or 938
    args[vf] = f'scale={sw}:{h}:flags=lanczos,crop={w}:{h}'  # keep the master's 30 fps
    name = f'kai-midnight-{kind}.mp4'
    subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', master, *args, os.path.join(out, name)], check=True)
for kind, seek in (('poster', []), ('final', ['-sseof', '-0.1'])):
    name = f'kai-film-{kind}.webp'
    subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', *seek, '-i', os.path.join(out, 'kai-midnight-desktop.mp4'),
                    '-frames:v', '1', '-c:v', 'libwebp', '-quality', '86', os.path.join(out, name)], check=True)
for name in sorted(os.listdir(out)):
    p = os.path.join(out, name)
    if not name.startswith('kai-'):
        continue
    entry = {'bytes': os.path.getsize(p), 'sha256': hashlib.sha256(open(p, 'rb').read()).hexdigest().upper()}
    probe = subprocess.run([FP, '-v', 'error', '-count_frames', '-show_entries',
                            'stream=codec_type,codec_name,profile,width,height,pix_fmt,r_frame_rate,nb_read_frames:format=duration',
                            '-of', 'json', p], capture_output=True, text=True, check=True)
    entry['probe'] = json.loads(probe.stdout)
    report['files'][name] = entry
json.dump(report, open(os.path.join(out, 'report.json'), 'w', encoding='utf-8', newline=''), indent=2)
for k, v in report['files'].items():
    s = [x for x in v['probe']['streams'] if x.get('codec_type') == 'video'][0]
    print(k, v['bytes'], s.get('width'), s.get('height'), s.get('r_frame_rate'), s.get('nb_read_frames'),
          v['probe'].get('format', {}).get('duration'), 'streams:', len(v['probe']['streams']))
