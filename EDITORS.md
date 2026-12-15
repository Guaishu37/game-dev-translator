# 译游编辑器工具 · 预览版

下载 [编辑器压缩包](https://guaishu37.github.io/game-dev-translator/gamelex-editors.zip) 后解压。两个子目录各有一份为对应引擎生成的 GameLex.json，不能混用。本地检索支持名称、ID、别名和引擎检索词。在线演示在浏览器中打开。脚本不操作场景、资产或项目设置，首次试用建议先用空项目。

## Unity

合并 Unity 下的 Assets 到项目，保留 Assets/Editor/GameLex 目录和其中两个文件。等脚本编译后打开 Tools → GameLex，输入“二段跳”或 IK。可复制检索词或打开图鉴。卸载时关闭窗口并在编辑器中移除这次导入的 GameLex 目录。如果已有同名目录，先核对文件再操作。

## Unreal Engine 5

启用 Python Editor Script Plugin 并按编辑器提示重启。在关卡编辑器里用 Execute Python Script 运行 Unreal/gamelex_unreal.py，旁边的 GameLex.json 需一并保留。主菜单“译游”按类别列词，悬停看解释，点击查看演示。也可在 Python 控制台输入下面的命令，输出前 12 个匹配和总数。

```python
import gamelex_tools
gamelex_tools.search("二段跳")
```

每次编辑器启动后按需运行一次脚本，重启后菜单不保留。Python 和菜单接口会随引擎版本变化。此预览版已做包内容和模拟菜单测试，尚未用真实引擎验收。

接口参考 [Unity EditorWindow](https://docs.unity3d.com/cn/current/ScriptReference/EditorWindow.html) 和 [Unreal ToolMenus](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/ToolMenus?application_version=5.6)。
