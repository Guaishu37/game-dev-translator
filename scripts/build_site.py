"""Assemble the static GitHub Pages site + downloadable plugin archives in dist/site/."""
import shutil
import sys
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS_DIR))

import pack_doubao
import pack_editors
import pack_plugin

ROOT = SCRIPTS_DIR.parent
DIST = ROOT / "dist"
SITE = DIST / "site"
ARCHIVES = (
    "gamelex-dsh.zip",
    "gamelex-doubao.zip",
    "gamelex-skill.zip",
    "gamelex-editors.zip",
)


def rewrite_text(path, replacements):
    text = path.read_text(encoding="utf-8")
    for old, new in replacements:
        text = text.replace(old, new)
    path.write_text(text, encoding="utf-8")


def build():
    pack_plugin.build()
    pack_doubao.build()
    pack_editors.build()

    if SITE.exists():
        shutil.rmtree(SITE)
    shutil.copytree(ROOT / "web", SITE)
    shutil.copytree(ROOT / "core", SITE / "core")
    shutil.copy2(ROOT / "docs/RESEARCH.md", SITE / "RESEARCH.md")
    (SITE / ".nojekyll").write_text("", encoding="utf-8")

    for name in ARCHIVES:
        shutil.copy2(DIST / name, SITE / name)

    rewrite_text(
        SITE / "index.html",
        [
            ("../core/", "core/"),
            ("../dist/gamelex-", "gamelex-"),
        ],
    )
    rewrite_text(SITE / "lab.html", [("../core/", "core/")])
    rewrite_text(SITE / "js/app.js", [("../docs/RESEARCH.md", "RESEARCH.md")])

    for page in ("index.html", "lab.html"):
        html = (SITE / page).read_text(encoding="utf-8")
        assert "../" not in html, f"Unexpected relative parent link in deployed {page}"

    print("Built static site:", SITE.relative_to(ROOT).as_posix())
    return SITE


if __name__ == "__main__":
    build()
