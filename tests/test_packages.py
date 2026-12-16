"""Check the artifacts a user actually downloads, offline, in temporary folders."""
import json
import runpy
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest.mock import Mock, patch
from zipfile import ZipFile

root = Path(__file__).resolve().parent.parent
dist = root / "dist"
terms = json.loads(subprocess.check_output(
    ["node", "-e", "process.stdout.write(JSON.stringify(require('./core/terms.js')))"], cwd=root))
ids = [t["id"] for t in terms]
assert len(ids) == 240

with TemporaryDirectory() as temp:
    def unpack(key):
        dest = Path(temp) / key
        with ZipFile(dist / ("gamelex-" + key + ".zip")) as z:
            assert z.testzip() is None
            for f in z.namelist():
                assert not any(p.startswith(".") or p == "project.json" for p in Path(f).parts)
                assert (dest / f).resolve().is_relative_to(dest.resolve())
            z.extractall(dest)
        return dest

    plugin = unpack("doubao")
    skill = unpack("skill")
    editors = unpack("editors")
    harness = unpack("dsh")
    assert json.loads((plugin/"plugin.json").read_text("utf-8"))["version"] == json.loads((harness/"package.json").read_text("utf-8"))["version"]
    assert (harness/"terms.js").read_bytes() == (skill/"scripts/terms.js").read_bytes()
    for f in skill.rglob("*"):
        if f.is_file():
            assert (plugin/"skills/gamelex-effects"/f.relative_to(skill)).read_bytes() == f.read_bytes()
    refs = "".join(f.read_text("utf-8") for f in (skill/"references").glob("*.md"))
    assert all("#term/"+k+")" in refs for k in ids)

    def ask(request):
        return json.loads(subprocess.check_output(["node","scripts/query.cjs"],cwd=skill,input=json.dumps(request).encode()))

    assert ask({"query":"IK"})["matches"][0]["id"] == "ik"
    reply = ask({"text":"空中再跳一次，金币飞过来，镜头不要晃", "engine":"Unity"})
    assert [v["id"] for v in reply["include"]] == ["doublejump","magnet"]
    assert [v["id"] for v in reply["exclude"]] == ["shake"]
    for i, folder in enumerate(["Unity/Assets/Editor/GameLex", "Unreal"]):
        rows = json.loads((editors/folder/"GameLex.json").read_text("utf-8"))["entries"]
        assert [r["id"] for r in rows] == ids
        assert all(t["engines"][i] == r["engine"] for t,r in zip(terms,rows))

    menus = Mock()
    api = SimpleNamespace(ToolMenus=Mock(get=lambda:menus), ToolMenuEntry=Mock(),
        ToolMenuOwner=Mock(side_effect=lambda name: ("owner", name)),
        MultiBlockType=SimpleNamespace(MENU_ENTRY=1), ToolMenuStringCommandType=SimpleNamespace(PYTHON=1), log=Mock())
    with patch.dict(sys.modules, {"unreal":api}):
        runpy.run_path(str(editors/"Unreal/gamelex_unreal.py"))
        assert api.ToolMenuEntry.call_count == len(ids)
        assert api.ToolMenuOwner.call_args.kwargs == {"name": "GameLexTools"}
        assert all(c.kwargs.get("owner") == ("owner", "GameLexTools") for c in api.ToolMenuEntry.call_args_list)
        assert sys.modules["gamelex_tools"].search("二段跳") == 1
        assert "#term/doublejump" in api.log.call_args.args[0]
    print("All four archives, skill queries, links, engine indexes and mock Unreal menu passed.")
