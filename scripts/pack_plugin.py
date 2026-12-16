"""Build the downloadable DeepSeek Harness + MCP plugin archive into dist/."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
TEXT_EXTS = {".js", ".mjs", ".cjs", ".json", ".yml", ".yaml", ".md", ".svg", ".txt", ".css", ".html"}

MANIFEST = {
    "package.json": "integrations/deepseek-harness/package.json",
    "deepseek.mjs": "integrations/deepseek-harness/deepseek.mjs",
    "cordis.patch.yml": "integrations/deepseek-harness/cordis.patch.yml",
    "locale/en.json": "integrations/deepseek-harness/locale/en.json",
    "locale/zh.json": "integrations/deepseek-harness/locale/zh.json",
    "gamelex.js": "core/gamelex.js",
    "knowledge.js": "core/knowledge.js",
    "terms.js": "core/terms.js",
    "translate.js": "core/translate.js",
    "mcp.cjs": "integrations/mcp/mcp.cjs",
    "logo.svg": "web/assets/logo.svg",
    "CONNECT.md": "docs/CONNECT.md",
}


def build():
    root_pkg = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    dsh_pkg = json.loads((ROOT / MANIFEST["package.json"]).read_text(encoding="utf-8"))
    assert dsh_pkg["version"] == root_pkg["version"], "Plugin version out of sync with root package.json"

    DIST.mkdir(parents=True, exist_ok=True)
    target = DIST / "gamelex-dsh.zip"
    with ZipFile(target, "w") as bundle:
        for arcname, rel in MANIFEST.items():
            file = (ROOT / rel).resolve()
            assert file.is_file() and file.is_relative_to(ROOT), rel
            raw = file.read_bytes()
            data = raw.replace(b"\r\n", b"\n") if file.suffix.lower() in TEXT_EXTS else raw
            entry = ZipInfo(arcname, date_time=(2026, 12, 15, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, data, compress_type=ZIP_DEFLATED)

    with ZipFile(target) as bundle:
        assert bundle.testzip() is None
        print(target.relative_to(ROOT).as_posix(), bundle.namelist())
    return target


if __name__ == "__main__":
    build()
