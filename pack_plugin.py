"""Build the downloadable plugin without a package manager or install hooks."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parent
pkg = json.loads((root / 'package.json').read_text(encoding='utf8'))
files = [root / 'package.json']
for pattern in pkg['files']:
    matched = sorted(root.glob(pattern))
    assert matched, pattern
    files.extend(matched)

TEXT_EXTS = {".js", ".mjs", ".cjs", ".json", ".yml", ".yaml", ".md", ".svg", ".txt", ".css", ".html"}
target = root / "gamelex-dsh.zip"
with ZipFile(target, 'w') as bundle:
    for file in files:
        assert file.is_file() and file.resolve().is_relative_to(root)
        raw = file.read_bytes()
        data = raw.replace(b'\r\n', b'\n') if file.suffix.lower() in TEXT_EXTS else raw
        entry = ZipInfo(file.relative_to(root).as_posix(), date_time=(2026, 12, 15, 0, 0, 0))
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry, data, compress_type=ZIP_DEFLATED)

with ZipFile(target) as bundle:
    assert bundle.testzip() is None
    print(target.name, bundle.namelist())
