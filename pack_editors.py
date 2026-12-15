"""Generate data-only indexes for the editor previews."""
import json
import subprocess
from pack_doubao import ROOT, archive, data

def build():
    terms = json.loads(subprocess.check_output(
        ["node", "-e", "process.stdout.write(JSON.stringify(require('./terms.js')))"], cwd=ROOT))
    files = {"README.md": data("EDITORS.md")}
    for i, (folder, script) in enumerate([
        ("Unity/Assets/Editor/GameLex/", "GameLexWindow.cs"),
        ("Unreal/", "gamelex_unreal.py")
    ]):
        entries = []
        for t in terms:
            row = {k:t[k] for k in ("id", "zh", "en", "category", "summary", "detail")}
            row["engine"] = t["engines"][i]
            row["search"] = " ".join([t["id"],t["zh"],t["en"],row["engine"],*t["aliases"]])
            entries.append(row)
        files[folder+"GameLex.json"] = json.dumps({"entries":entries},ensure_ascii=False)
        files[folder+script] = data(script)
    archive("gamelex-editors.zip",files)

if __name__ == "__main__":
    build()
