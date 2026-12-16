<div align="center">

<img src="web/assets/logo.svg" width="76" height="76" alt="译游 GameLex Logo" />

# 译游 GameLex

中文游戏效果翻译器、210 条三引擎交互词典与本地 MCP 工具集。

[![CI](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Terms](https://img.shields.io/badge/Terms-210%20×%203%20Engines-5b6ef5)](#主要功能)
[![MCP](https://img.shields.io/badge/MCP-Tools%20%7C%20Resources%20%7C%20Prompts-10b981)](#接入大模型)

[在线使用](https://guaishu37.github.io/game-dev-translator/) · [黑话翻译器](https://guaishu37.github.io/game-dev-translator/#translate) · [三维实验室](https://guaishu37.github.io/game-dev-translator/lab.html) · [接入指南](docs/CONNECT.md) · [Releases](https://github.com/Guaishu37/game-dev-translator/releases)

</div>

---

输入一句中文画面描述，译游返回对应的专业术语、Unity / Unreal Engine / Godot 检索词、可调交互演示与结构化 JSON，支持网页打开使用与大模型 MCP / Function Calling 离线调用。

<p align="center">
  <img src="docs/preview.png" alt="译游 GameLex 首页截图" width="920" />
</p>

## 示例

输入：

> 冲刺时身后留下一道蓝光，视野变宽，上下楼梯脚别穿地，镜头不要穿墙，不要运动模糊。

输出：

| 原句片段 | 匹配术语 | 意图 | Unity | Unreal Engine | Godot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 身后留下一道蓝光 | 拖尾 `Trail` | 包含 | `Trail Renderer` | `Niagara · Ribbon Renderer` | `RibbonTrailMesh` |
| 视野变宽 | 视野角 `Field of View` | 包含 | `Camera · Field of View` | `Camera · Field of View` | `Camera3D · fov` |
| 上下楼梯脚别穿地 | 反向运动学 `IK` | 包含（防穿地） | `Animation Rigging · Two Bone IK` | `AnimGraph · Two Bone IK` | `SkeletonModifier3D / IK` |
| 镜头不要穿墙 | 相机防穿墙 `Camera Collision Arm` | 包含（防穿墙） | `Cinemachine Deoccluder` | `Spring Arm · Do Collision Test` | `SpringArm3D` |
| 不要运动模糊 | 运动模糊 `Motion Blur` | 排除 | 写入排除项 | 写入排除项 | 写入排除项 |

## 主要功能

### 黑话翻译器

- **口述识别与排除**：支持中文口语、英文缩写与否定语气，区分「避免症状」（如「脚别穿地」「镜头不要穿墙」「跑步不要滑步」）与「排除技术」（如「不要 IK」「不要运动模糊」）。
- **冲突告警与追问**：同一句子前后矛盾（如「脚不要穿地，不要 IK」）时标出 `conflicts`；遇到「打击感」「电影感」等宽泛词时列出候选供确认。
- **需求与提示词导出**：附带逐条验收检查点，支持切换目标引擎、下载 Markdown 或复制给编程助手。

### 交互式术语词典

- **210 条跨引擎词条**：覆盖光照与阴影、骨骼与动画、镜头与后期、材质与渲染、特效与反馈、物理与交互、场景与逻辑、界面与音频 8 个分类。
- **相关度检索**：支持中文、英文、缩写（`IK`、`FOV`、`CCD`、`PBR`）、口语别名和引擎组件名搜索。
- **交互演示与对比**：支持画布直接拖拽调参、预设档位、事件效果「触发一次 ↻」、A/B 左右分屏对比，以及弹窗内同屏概念对照（如 辉光 vs 自发光、拖尾 vs 姿态残像、IK vs FK）。
- **扩展页面**：[三维实验室](https://guaishu37.github.io/game-dev-translator/lab.html)（WebGL 2 光照 / PBR 材质 / 双骨骼 IK-FK）、本机[画面反查](https://guaishu37.github.io/game-dev-translator/#vision)与[星跃峡谷](https://guaishu37.github.io/game-dev-translator/#field)跳跃关卡。

## 接入大模型

核心词库与解析引擎在 `core/` 目录中独立封装，本地离线运行，零运行时依赖，自动识别常见引擎写法（`Unity`、`Unreal`、`UE5`、`虚幻`、`Godot 4`）。

### MCP 工具清单

| 工具 | 用途 | 示例参数 |
| :--- | :--- | :--- |
| `gamelex_translate` | 解析中文效果描述，返回 `include` / `exclude` / `conflicts` / `options` / `checklist` 与演示链接 | `{ "text": "冲刺留蓝光，镜头别穿墙", "engine": "UE5" }` |
| `gamelex_lookup` | 按名称、缩写、别名或 ID 查术语详情、引擎检索词、验收方法与相关概念 | `{ "query": "IK", "engine": "Unity" }` |
| `gamelex_compare` | 并排对照 2–4 个易混淆术语的原理、引擎入口与验证差异 | `{ "ids": ["bloom", "emission"], "engine": "Godot" }` |
| `gamelex_list` | 列出 8 个分类统计，或按分类返回全部术语目录 | `{ "category": "光照" }` |

MCP 服务同时提供 Resources（`gamelex://categories`、`gamelex://term/{id}`）与 Prompts（`translate-effect`、`compare-terms`）。

### 1. MCP 客户端（Cursor / Claude Desktop / Windsurf / VS Code）

从 [Releases](https://github.com/Guaishu37/game-dev-translator/releases) 下载并解压 `gamelex-dsh.zip`，在目录中运行：

```sh
# 支持 generic / cursor / claude / vscode
node mcp.cjs --config
```

将输出的 `gamelex` 条目合并进客户端配置（stdio 传输）：

```json
{
  "mcpServers": {
    "gamelex": {
      "command": "node",
      "args": ["/path/to/gamelex/mcp.cjs"]
    }
  }
}
```

### 2. Node.js SDK 与 Function Calling

```js
const gamelex = require("./core/gamelex.js");

const res = gamelex.describe("冲刺时留一道蓝光，镜头不要穿墙，不要运动模糊", "UE5");
const diff = gamelex.compare(["bloom", "emission"], "Unity");

// OpenAI / DeepSeek / 通义千问：tools: gamelex.openaiTools
// Anthropic Claude：tools: gamelex.anthropicTools
const out = gamelex.run("gamelex_lookup", { query: "土狼时间", engine: "Godot" });
```

TypeScript 类型声明见 [`core/gamelex.d.ts`](core/gamelex.d.ts)。

### 3. 豆包、DeepSeek Harness 与游戏编辑器

- **豆包**：[独立技能包](https://guaishu37.github.io/game-dev-translator/gamelex-skill.zip) · [个人插件包](https://guaishu37.github.io/game-dev-translator/gamelex-doubao.zip) · [安装说明](docs/CONNECT.md#doubao)
- **DeepSeek Harness**：[插件包](https://guaishu37.github.io/game-dev-translator/gamelex-dsh.zip) · [接入指南](docs/CONNECT.md)
- **Unity / Unreal 5 预览版**：[编辑器工具包](https://guaishu37.github.io/game-dev-translator/gamelex-editors.zip) · [使用说明](docs/EDITORS.md)

## 目录结构

```text
game-dev-translator/
├── .github/workflows/    # CI 测试、Pages 部署与 Release 打包
├── core/                 # 210 条词库、中文解析器、知识图谱、SDK 与 TS 类型
├── web/                  # 静态网页（index.html、lab.html、css/、js/、assets/）
├── integrations/         # MCP、DeepSeek Harness、豆包、Unity、Unreal 接入
├── scripts/              # 分发包与静态站点构建脚本（输出至 dist/）
├── tests/                # 单元测试、MCP 协议测试、包校验与浏览器测试
└── docs/                 # 接入指南、编辑器说明、调研记录与测试范围
```

## 本地开发

环境要求：Node.js 22+、Python 3.12+。下载仓库后直接双击 `web/index.html` 可离线打开网页；运行测试与构建命令如下：

```sh
npm test                                                       # 词库、口述匹配、SDK 与 MCP 测试
python scripts/build_site.py                                   # 构建 4 个 ZIP 与 dist/site/
python tests/test_packages.py                                  # 校验分发包与模拟引擎菜单
python -m http.server 8000 --bind 127.0.0.1 --directory dist/site
```

可选浏览器与 WebGL 自动化测试（需安装 Playwright）：

```sh
python -m pip install playwright && python -m playwright install chromium
python tests/test_browser.py
python tests/test_lab.py
python tests/test_explore.py
```

测试覆盖与已知边界见 [docs/VERIFICATION.md](docs/VERIFICATION.md)，同类资料见 [docs/RESEARCH.md](docs/RESEARCH.md)。

## 补充词条

1. 在 [`core/terms.js`](core/terms.js) 对应分类下添加一行：`id|中文|English|别名1/别名2|简释|原理|示例|参数名|Unity|Unreal|Godot`。
2. 在 [`web/js/diagrams.js`](web/js/diagrams.js) 或 [`web/js/platform.js`](web/js/platform.js) 添加演示分支，在 [`core/knowledge.js`](core/knowledge.js) 补充关联概念与验收项。
3. 在 [`core/translate.js`](core/translate.js) 补充匹配规则，在 [`tests/test.js`](tests/test.js) 添加样例，运行 `npm test` 与 `python scripts/build_site.py`。

## License

[MIT](LICENSE)
