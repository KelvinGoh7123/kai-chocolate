"""Create only approved delivery copies; requires an explicitly supplied local FFmpeg directory."""
import argparse, hashlib, json, subprocess
from pathlib import Path
root = Path(__file__).resolve().parents[1]
p = argparse.ArgumentParser()
p.add_argument('--bin', required=True, type=Path)
a = p.parse_args()
ff = a.bin / 'ffmpeg.exe'
probe = a.bin / 'ffprobe.exe'
source = next(root.glob('dreamina*.mp4'))
assert hashlib.sha256(source.read_bytes()).hexdigest().upper() == '3F9C5835D22BA67724F8F1428EE3789CC42E663C4143335AD2AA19C2DF3FDDEC'
out = root / 'static/media/video'
out.mkdir(parents=True, exist_ok=True)
records = {}
for kind, width, height, crf in [('desktop', 1248, 704, 22), ('mobile', 936, 528, 23)]:
    name = f'kai-midnight-{kind}.mp4'
    settings = ['-map', '0:v:0', '-an', '-map_metadata', '-1', '-vf', f'fps=24,scale={width}:{height}:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-profile:v', 'main', '-level:v', '3.1', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
    subprocess.run([str(ff), '-hide_banner', '-loglevel', 'warning', '-y', '-i', str(source), *settings, str(out/name)], check=True)
    data = json.loads(subprocess.check_output([str(probe), '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(out/name)]))
    assert len(data['streams']) == 1 and data['streams'][0]['codec_type'] == 'video'
    records[kind] = dict(src=f'/media/video/{name}', width=width, height=height, bytes=(out/name).stat().st_size, sha256=hashlib.sha256((out/name).read_bytes()).hexdigest().upper(), duration=float(data['format']['duration']), encoding=settings)
for kind, seek in [('poster', []), ('final', ['-sseof', '-0.1'])]:
    name = f'kai-film-{kind}.webp'
    subprocess.run([str(ff), '-hide_banner', '-loglevel', 'error', '-y', *seek, '-i', str(source), '-frames:v', '1', '-c:v', 'libwebp', '-quality', '86', str(out/name)], check=True)
    records[kind] = dict(src=f'/media/video/{name}', width=1248, height=704, bytes=(out/name).stat().st_size, sha256=hashlib.sha256((out/name).read_bytes()).hexdigest().upper())
(root/'src/lib/media/video-derivatives.json').write_text(json.dumps(records, indent=2)+'\n', encoding='utf-8')
assert hashlib.sha256(source.read_bytes()).hexdigest().upper() == '3F9C5835D22BA67724F8F1428EE3789CC42E663C4143335AD2AA19C2DF3FDDEC'
print(json.dumps({k: {'bytes':v['bytes'], 'sha256':v['sha256']} for k,v in records.items()},indent=2))
