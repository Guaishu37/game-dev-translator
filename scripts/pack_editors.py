"""Generate data-only indexes and editor preview archive into dist/."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from pack_doubao import archive, data, load_terms


def build():
    terms = load_terms()
    files = {"README.md": data("docs/EDITORS.md")}
    for i, (folder, src_rel) in enumerate(
        [
            ("Unity/Assets/Editor/GameLex/", "integrations/unity/GameLexWindow.cs"),
            ("Unreal/", "integrations/unreal/gamelex_unreal.py"),
        ]
    ):
        entries = []
        for t in terms:
            row = {k: t[k] for k in ("id", "zh", "en", "category", "summary", "detail")}
            row["engine"] = t["engines"][i]
            row["search"] = " ".join([t["id"], t["zh"], t["en"], row["engine"], *t["aliases"]])
            entries.append(row)
        files[folder + "GameLex.json"] = json.dumps({"entries": entries}, ensure_ascii=False)
        files[folder + Path(src_rel).name] = data(src_rel)
    archive("gamelex-editors.zip", files)


if __name__ == "__main__":
    build()
