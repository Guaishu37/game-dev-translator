"""Build two account-free, reproducible Doubao archives into dist/. Never include project.json or CLI state."""
import json
import re
import struct
import subprocess
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
NAME = "gamelex-effects"
HOME = "https://guaishu37.github.io/game-dev-translator/"


def data(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def load_terms():
    return json.loads(
        subprocess.check_output(
            ["node", "-e", "process.stdout.write(JSON.stringify(require('./core/terms.js')))"],
            cwd=ROOT,
        )
    )


def archive(name, entries):
    DIST.mkdir(parents=True, exist_ok=True)
    target = DIST / name
    with ZipFile(target, "w") as bundle:
        for file, content in sorted(entries.items()):
            assert re.fullmatch(r"[A-Za-z0-9./_-]+", file) and ".." not in file
            assert not file.startswith("/") and not file.startswith(".")
            raw = content if isinstance(content, bytes) else content.encode("utf-8")
            assert 0 < len(raw) < 2 * 1024**2
            part = ZipInfo(file, date_time=(2026, 12, 15, 0, 0, 0))
            part.create_system, part.external_attr = 3, 0o100644 << 16
            bundle.writestr(part, raw, compress_type=ZIP_DEFLATED)
    with ZipFile(target) as bundle:
        assert bundle.testzip() is None and set(bundle.namelist()) == set(entries)
        assert target.stat().st_size < 16 * 1024**2
    print(target.relative_to(ROOT).as_posix(), len(entries), "files")
    return target


def build():
    terms = load_terms()
    icon = (ROOT / "web/assets/book.png").read_bytes()
    assert icon.startswith(b"\x89PNG\r\n\x1a\n") and struct.unpack(">II", icon[16:24]) == (512, 512)
    assert len(icon) < 500 * 1024
    skill = {"assets/book.png": icon}
    categories = list(dict.fromkeys(t["category"] for t in terms))
    refs = []
    for i, category in enumerate(categories, 1):
        file = f"references/topic-{i}.md"
        rows = [t for t in terms if t["category"] == category]
        refs.append(f"- [{category}]({file})　" + "、".join(r["zh"] for r in rows))
        lines = [f"# {category}"]
        for t in rows:
            lines += [
                f"## [{t['zh']} · {t['en']}]({HOME}#term/{t['id']})",
                "常见说法　" + "、".join(t["aliases"]),
                t["summary"] + t["detail"],
                "试试看　" + t["example"],
                "　/　".join(k + "　" + v for k, v in zip(("Unity", "Unreal", "Godot"), t["engines"])),
            ]
        skill[file] = "\n\n".join(lines) + "\n"
    skill["SKILL.md"] = data("integrations/doubao/gamelex-skill.md").replace("{{references}}", "\n".join(refs))
    for f in ("gamelex.js", "knowledge.js", "translate.js", "terms.js"):
        skill["scripts/" + f] = data("core/" + f)
    skill["scripts/query.cjs"] = data("integrations/doubao/query.cjs")
    meta = {
        "name": "gamelex-doubao",
        "version": json.loads(data("package.json"))["version"],
        "description": "从游戏效果描述查找专业术语与交互演示。",
        "extensions": {
            "com.doubao": {
                "displayName": {"zh": "译游 · 游戏开发术语图鉴", "en": "GameLex"},
                "displayDescription": {
                    "zh": f"查询 {len(terms)} 个中英文术语，把口述效果转成 Unity、虚幻和 Godot 开发需求。"
                },
                "icon": "./com.doubao/assets/icon.png",
            }
        },
    }
    plugin = {
        "plugin.json": json.dumps(meta, ensure_ascii=False, indent=2) + "\n",
        "com.doubao/assets/icon.png": icon,
    }
    plugin.update({f"skills/{NAME}/{k}": v for k, v in skill.items()})
    archive("gamelex-skill.zip", skill)
    archive("gamelex-doubao.zip", plugin)


if __name__ == "__main__":
    build()
