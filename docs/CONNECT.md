# 译游 GameLex · 接入指南

把“脚底应该贴住台阶”“人物冲刺时有一道蓝光”这样的描述转成专业术语，附交互演示与 Unity、Unreal、Godot 检索词。词库与匹配规则随包提供，无需构建或单独配置 API 密钥。

[下载 DeepSeek 插件包](https://guaishu37.github.io/game-dev-translator/gamelex-dsh.zip) · [直接试用](https://guaishu37.github.io/game-dev-translator/#connect) · [浏览图鉴](https://guaishu37.github.io/game-dev-translator/)

<a id="doubao"></a>
## 豆包

**先试一句**　打开[黑话翻译器](https://guaishu37.github.io/game-dev-translator/#translate)，输入自己的话，核对排除项，生成并复制 AI 编程提示词，粘贴到[豆包](https://www.doubao.com/)。复制提示词无需安装。网页不会把输入发给豆包。

**需要随时查阅全部词条时，选一种安装方式。**

1. [下载独立技能包](https://guaishu37.github.io/game-dev-translator/gamelex-skill.zip)。在支持 ZIP 技能导入的客户端选择这个文件，根目录含 SKILL.md。若客户端没有该入口，可走下面的个人插件路径。
2. [下载完整个人插件包](https://guaishu37.github.io/game-dev-translator/gamelex-doubao.zip)。使用 Node.js 22.13 或更高版本和[豆包官方 CLI](https://open.doubao.com/document/plugin-docs-center/build/prepare-dev-env-dbx-cli.md)。以下以 Windows PowerShell 为例，在下载目录操作，首次创建请使用空闲的文件夹名称。

```powershell
npm install -g @doubao-dev/cli
dbx auth login
dbx init gamelex-doubao --source personal
Expand-Archive -LiteralPath .\gamelex-doubao.zip -DestinationPath .\gamelex-doubao -Force
dbx upload --source personal --cwd .\gamelex-doubao
dbx status --cwd .\gamelex-doubao --json
```

个人上传会把插件保存到当前登录账号生效。检查 bound 为 true、本地与远端版本一致、localDirty 为 false。平台版本独立于本仓库版本。保留本地工程用于后续更新，不要分享 project.json、登录信息或授权码。更新已有工程前检查本地修改及云端版本，避免覆盖自己的改动。本项目未上架豆包商店。

新建对话时可以这样试用。

> 请用译游查“空中再跳一次，金币飞过来，镜头不要晃”，列出 Unity 对应词、排除项和每个效果的译游演示链接。

预期包含[二段跳](https://guaishu37.github.io/game-dev-translator/#term/doublejump)、[拾取吸附](https://guaishu37.github.io/game-dev-translator/#term/magnet)，并排除镜头震动。没有看到译游的链接时，确认当前账号和对话是否可用此插件。个人区同步与模型实际选用技能需要分别验证。

两种包都附分类资料与本地脚本。宿主允许时可从技能根目录运行 `node scripts/query.cjs`，用标准输入传入 `{"query":"IK"}` 或 `{"text":"镜头不要晃","engine":"Unity"}`。不能执行脚本时由模型查阅附件，答案可能有差异。格式参考[插件结构](https://open.doubao.com/document/plugin-docs-center/build/mcp-server-development/plugin-development-spec/plugin-structure-and-configuration.md)和[独立技能规范](https://open.doubao.com/document/doubao-developer-guide/skill-development-specification.md)。

## 游戏编辑器

[下载 Unity 和虚幻编辑器工具](https://guaishu37.github.io/game-dev-translator/gamelex-editors.zip) · [查看预览版说明](https://github.com/Guaishu37/game-dev-translator/blob/main/docs/EDITORS.md)

## DeepSeek Harness 桌面端

1. 解压到长期保留的目录。打开「插件」，点击「添加插件」旁的箭头，选择「安装第三方插件」，输入含有 `package.json` 和 `cordis.patch.yml` 的文件夹绝对路径，安装后点击「立即启用」。
2. 查看「译游 · 游戏开发术语图鉴」是否已启用。新建一个可调用工具的对话，试着发送下面的提示词。

> 请用 gamelex_translate 把“冲刺时身后留下一道蓝光，镜头不要抖”翻译成虚幻引擎术语。用 gamelex_lookup 解释拖尾，附上演示链接。

预期能看到拖尾、Niagara 的 Ribbon Renderer 和镜头震动排除项。若未看到工具，检查所选对话模式、插件启用状态与客户端提示。卸载时先在插件管理中移除，再处理本地目录。为避免同名工具冲突，同一个客户端选择原生插件或 MCP 其中一种。

这个包面向 [DeepSeek Harness](https://www.deepseek.com/zh/harness/) 的工具接口。普通网页版对话框不能直接运行本地插件包。宿主的模型调用、联网、权限与费用取决于自己的配置。

## MCP 客户端

解压同一份包，安装 Node.js 22 或更高版本。进入目录运行下面的命令。它只打印当前机器的配置，不会修改客户端。

```sh
node mcp.cjs --config
```

将输出的 `gamelex` 条目合并进客户端的 `mcpServers`，保留已有服务器。VS Code 用户可运行 `node mcp.cjs --config vscode`。如果客户端按表单添加，传输方式选择 `stdio`，命令使用 Node 可执行文件的完整路径，参数填写 `mcp.cjs` 的完整路径。重新加载后应列出 **4 个工具**（`gamelex_translate`、`gamelex_lookup`、`gamelex_compare`、`gamelex_list`）、**2 组资源**（`gamelex://categories`、`gamelex://term/{id}`）及 **2 个提示模板**（`translate-effect`、`compare-terms`）。服务只使用标准输入输出，不开网络端口。支持 MCP `2025-11-25`、`2025-06-18`、`2025-03-26` 和 `2024-11-05`。

## 网站与应用

浏览器按顺序用普通 script 加载 `core/terms.js`、`core/translate.js`、`core/gamelex.js`（或在解压后的插件目录加载同目录对应文件），调用全局 GameLex。Node.js 可直接引入 CommonJS 接口。

```js
const api = require("./core/gamelex.js");
const result = api.describe("背景虚一点，镜头不要抖", "Unity");
console.log(result.include, result.exclude);
console.log(api.lookup("IK").matches[0].demo);
```

| 工具              | 参数                                                       | 返回值                                                                                                                        |
| ----------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| gamelex_translate | text（1–2500 字），可选 engine（支持 Unity / Unreal / UE5 / 虚幻 / Godot） | include 与 exclude 各最多 8 条（含验收要点），conflicts 冲突项，unmatched，question / options 追问，related 相关概念，checklist 验收清单 |
| gamelex_lookup    | query（1–100 字），可选 engine                             | matches 最多 5 条，含释义、原理、别名、例句、引擎检索词、验收方法、相关概念与演示链接                                         |
| gamelex_compare   | ids（2–4 个术语 ID 或名称数组），可选 engine               | 并排对照各术语释义、原理、引擎检索词与验收要点，并标出是否属于同一易混淆概念组                                               |
| gamelex_list      | 可选 category（支持简称如「光照」）、engine、limit         | 不传 category 返回 8 大分类统计；传入 category 返回该分类全部词条目录                                                         |

SDK 同时内置 `api.openaiTools` 与 `api.anthropicTools`（可直接传入 OpenAI / DeepSeek / Claude 的 `tools` 参数），以及 `api.run(name, args)` 本地执行器和 TypeScript 声明 [`core/gamelex.d.ts`](../core/gamelex.d.ts)。捕获参数错误后向用户提示。用户输入和输出按纯文本显示，不作为 HTML 或后续指令执行。

## 范围与验证

- 词库包含 210 个词条。匹配基于别名、短语、否定规则和相似片段。指代、双重否定、连续口述可能被误判。冲突项先确认，候选项由人选定。检索词随引擎版本与管线变化。
- 插件本身不读取工作区、联网或写入数据。宿主和模型服务可能传输对话和工具结果。打开演示链接会访问图鉴网站。图片和视频反查仅在网页中本地运行。
- 在完整源码目录运行 `npm test` 可验证词库、SDK、插件导出与 MCP 子进程通信。原生工具按 [Harness 工具文档](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/develop/basic/tool.md) 和本机 0.3.0-rc.2 接口实现。MCP 参考 [初始化](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) 与 [工具规范](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)。
