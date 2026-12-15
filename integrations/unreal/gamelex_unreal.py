"""Run once with Unreal Editor's Execute Python Script. No project mutations."""
import json
import re
import sys
from pathlib import Path
from types import ModuleType
import unreal

ROOT = "https://guaishu37.github.io/game-dev-translator/"
OWNER = "GameLexTools"

def install():
    rows = json.loads(Path(__file__).with_name("GameLex.json").read_text("utf-8"))["entries"]
    if not all(re.fullmatch("[a-z0-9]+", row["id"]) for row in rows):
        raise ValueError("Invalid GameLex ID")
    menus = unreal.ToolMenus.get()
    main = menus.extend_menu("LevelEditor.MainMenu")
    if not main:
        raise RuntimeError("Open the Level Editor before running GameLex.")
    menus.unregister_owner_by_name(OWNER)
    entry_owner = unreal.ToolMenuOwner(name=OWNER)
    menu = main.add_sub_menu(OWNER, "GameLex", "GameLex", "译游")
    groups = {}
    for row in rows:
        category = row["category"]
        if category not in groups:
            sub = menu.add_sub_menu(OWNER, "Topics", "Topic" + str(len(groups)), category)
            sub.add_section("Terms", "")
            groups[category] = sub
        item = unreal.ToolMenuEntry(
            name="GameLex_" + row["id"],
            owner=entry_owner,
            type=unreal.MultiBlockType.MENU_ENTRY,
        )
        item.set_label(row["zh"] + " · " + row["en"])
        item.set_tool_tip(row["summary"] + "\nUnreal Engine · " + row["engine"])
        url = ROOT + "#term/" + row["id"]
        item.set_string_command(unreal.ToolMenuStringCommandType.PYTHON, "", "import webbrowser; webbrowser.open(" + repr(url) + ")")
        groups[category].add_menu_entry("Terms", item)
    menus.refresh_all_widgets()

    def search(query, log=unreal.log, home=ROOT):
        matches = [row for row in rows if query.strip().casefold() in row["search"].casefold()]
        for row in matches[:12]:
            log(row["zh"] + " · " + row["en"] + "　" + row["summary"] + "　" + row["engine"] + "　" + home + "#term/" + row["id"])
        return len(matches)

    module = ModuleType("gamelex_tools")
    module.search = search
    sys.modules[module.__name__] = module
    unreal.log("GameLex · " + str(len(rows)) + " terms. Python: import gamelex_tools; gamelex_tools.search('IK')")

install()
