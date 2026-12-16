<div align="center">

<img src="web/assets/logo.svg" width="76" height="76" alt="译游 GameLex Logo" />

# 译游 GameLex

**把你脑子里的游戏画面，翻译成专业开发术语、三引擎检索词与大模型可直接调用的结构化上下文。**

[![CI](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Terms](https://img.shields.io/badge/Terms-210%20×%203%20Engines-5b6ef5)](#核心能力)
[![MCP Ready](https://img.shields.io/badge/MCP-Tools%20%7C%20Resources%20%7C%20Prompts-10b981)](#接入大模型与-ai-编程助手)
[![Zero Deps](https://img.shields.io/badge/Runtime-Zero%20Dependencies-2ea043)](#本地开发)

[在线图鉴](https://guaishu37.github.io/game-dev-translator/) · [黑话翻译器](https://guaishu37.github.io/game-dev-translator/#translate) · [三维实验室](https://guaishu37.github.io/game-dev-translator/lab.html) · [大模型接入指南](docs/CONNECT.md) · [Releases 下载](https://github.com/Guaishu37/game-dev-translator/releases)

</div>

---

做游戏时，最常卡住的往往不是写不出代码，而是**脑子里已经有画面了，却不知道它叫什么**：

> 「冲刺时身后留下一道蓝光，视野变宽，上下楼梯脚别穿地，镜头不要穿墙，不要运动模糊。」

直接把大白话丢给搜索引擎或 AI，很容易把**想要的效果**、**要避免的 Bug** 和**明确排除的技术**混在一起。**译游 GameLex** 提供一套**零依赖、全离线**的中文游戏效果解析引擎、**210 条跨引擎交互词典**与标准 **MCP / Function Calling 工具集**——既能打开网页直接查、直接调演示，也能直接挂进 Cursor、Claude、DeepSeek Harness 和豆包里，让大模型少猜、少跑偏。

<p align="center">
  <img src="docs/preview.png" alt="译游 GameLex 首页：游戏开发术语图鉴与交互演示" width="920" />
</p>

---

## 核心能力

### 1. 黑话翻译器：中文口述 → 结构化工程需求

输入一句自然语言描述，本地规则引擎自动完成拆句、意图识别、否定隔离与冲突检查，并输出可直接发给编程助手的提示词与验收清单。

| 你的口述 | 解析结果 | Unity | Unreal Engine | Godot |
| :--- | :--- | :--- | :--- | :--- |
| 身后留下一道蓝光 | **拖尾** `Trail` | `Trail Renderer` | `Niagara · Ribbon Renderer` | `RibbonTrailMesh` |
| 视野变宽 | **视野角** `Field of View` | `Camera · Field of View` | `Camera · Field of View` | `Camera3D · fov` |
| 上下楼梯脚别穿地 | **反向运动学** `IK`（识别为防症状，不误判排除） | `Animation Rigging · Two Bone IK` | `AnimGraph · Two Bone IK` | `SkeletonModifier3D / IK` |
| 镜头不要穿墙 | **相机防穿墙** `Camera Collision Arm` | `Cinemachine Deoccluder` | `Spring Arm · Do Collision Test` | `SpringArm3D` |
| 不要运动模糊 | **排除** `Motion Blur` | 明确写入禁止项 | 明确写入禁止项 | 明确写入禁止项 |

- **区分「避免症状」与「排除技术」**：例如「脚不要穿地」「不要穿墙」「跑步不要滑步」会映射到对应的解决方案（`IK` / `Collider` / `Root Motion`），而「不要 IK」「不要运动模糊」才会进入 `exclude`。
- **冲突检测与歧义追问**：同一需求前后矛盾（如「脚不要穿地，不要 IK」）时自动标出 `conflicts`；遇到「打击感」「电影感」等宽泛描述时给出可点击追问项。
- **一键导出**：自动附带逐项验收检查点，支持切换目标引擎、下载 Markdown 或生成 AI 编程提示词。

### 2. 交互式术语词典：210 条跨引擎词条 × 可调演示

覆盖 **光照与阴影、骨骼与动画、镜头与后期、材质与渲染、特效与反馈、物理与交互、场景与逻辑、界面与音频** 8 大类共 **210** 条开发术语：

- **相关度搜索**：支持中英文、缩写（`IK`、`FOV`、`CCD`、`PBR`）、口语别名与三引擎组件名检索，按精确匹配优先排序。
- **直接上手调参**：打开任意词条可直接**拖动画面或滑杆调参**、一键切换语义预设档位（如 `关闭 / 柔和 / 霓虹 / 过曝`）；事件手感类词条（顿帧、震屏、闪白、土狼时间、输入缓冲等）支持**「触发一次 ↻」**反复感受节奏。
- **左右分屏对比 & 同屏概念辨析**：支持固定 A/B 两个参数值拉分界线对比，也可在弹窗内一键打开**同屏概念对照**（如 辉光 vs 自发光、拖尾 vs 姿态残像、IK vs FK），直接看清原理和三引擎入口差异。
- **内置扩展实验**：包含自写 WebGL 2 着色器的[三维实验室](https://guaishu37.github.io/game-dev-translator/lab.html)（光照软阴影 / PBR 金属粗糙度 / 双骨骼 IK-FK）、本机[画面反查](https://guaishu37.github.io/game-dev-translator/#vision)与[星跃峡谷](https://guaishu37.github.io/game-dev-translator/#field)手感小关卡。

### 3. 接入大模型与 AI 编程助手

译游的核心词库与解析逻辑独立封装在 `core/`，天然面向 Agent 与大模型工具调用设计：**无需 API Key、无需联网、容忍常见引擎简称（如 `UE5` / `虚幻` / `unity` / `Godot 4`）**，提供统一的 4 个只读工具：

| 工具名 | 作用 | 典型调用参数 |
| :--- | :--- | :--- |
| `gamelex_translate` | 拆解中文效果口述，输出 `include` / `exclude` / `conflicts` / `options` / `checklist` 与演示链接 | `{ "text": "冲刺留蓝光，镜头别穿墙", "engine": "UE5" }` |
| `gamelex_lookup` | 按中英文、缩写、别名或 ID 查术语详情、引擎检索词、验收方法与相关概念 | `{ "query": "IK", "engine": "Unity" }` |
| `gamelex_compare` | 并排对照 2–4 个易混淆概念的原理、引擎入口与验证差异 | `{ "ids": ["bloom", "emission"], "engine": "Godot" }` |
| `gamelex_list` | 列出 8 大分类统计，或按分类浏览全部术语目录 | `{ "category": "光照" }` |

除此之外，MCP 服务同时暴露 **Resources**（`gamelex://categories`、`gamelex://term/{id}`）与 **Prompts**（`translate-effect`、`compare-terms`）。

---

## 快速开始

### 方式 A：直接在线或离线使用网页

- **在线打开**：访问 [https://guaishu37.github.io/game-dev-translator/](https://guaishu37.github.io/game-dev-translator/)
- **离线打开**：克隆或下载仓库后直接双击 `web/index.html` 即可使用词典与翻译器，无需任何构建步骤。

### 方式 B：作为 MCP Server 接入 Cursor / Claude Desktop / Windsurf / VS Code

下载最新的 [gamelex-dsh.zip](https://guaishu37.github.io/game-dev-translator/gamelex-dsh.zip)（或从 [Releases](https://github.com/Guaishu37/game-dev-translator/releases) 获取）解压，在解压目录运行：

```sh
# 打印当前机器的 MCP 配置（支持 generic / cursor / claude / vscode）
node mcp.cjs --config
```

将输出的 `gamelex` 条目合并进客户端的 MCP 配置即可（stdio 传输，零网络端口）：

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

### 方式 C：Node.js SDK 与 Function Calling（OpenAI / Claude / DeepSeek）

```js
const gamelex = require("./core/gamelex.js");

// 1. 直接解析中文口述（自动兼容 UE5 / 虚幻 / unity / Godot 4 等写法）
const res = gamelex.describe("冲刺时留一道蓝光，镜头不要穿墙，不要运动模糊", "UE5");
console.log(res.include, res.exclude, res.checklist);

// 2. 并排辨析易混淆概念
console.log(gamelex.compare(["bloom", "emission"], "Unity"));

// 3. 一键接入大模型 Function Calling
// OpenAI / DeepSeek / 通义千问等：tools: gamelex.openaiTools
// Anthropic Claude：tools: gamelex.anthropicTools
const toolOutput = gamelex.run("gamelex_lookup", { query: "土狼时间", engine: "Godot" });
```

TypeScript 类型声明见 [`core/gamelex.d.ts`](core/gamelex.d.ts)。

### 方式 D：豆包、DeepSeek Harness 与游戏编辑器

- **豆包技能 / 个人插件**：[独立技能包](https://guaishu37.github.io/game-dev-translator/gamelex-skill.zip) · [个人插件包](https://guaishu37.github.io/game-dev-translator/gamelex-doubao.zip) · [安装与试用步骤](docs/CONNECT.md#doubao)
- **DeepSeek Harness 桌面端**：[下载插件包](https://guaishu37.github.io/game-dev-translator/gamelex-dsh.zip) · [接入说明](docs/CONNECT.md)
- **Unity / Unreal Engine 5 预览版**：[下载编辑器工具](https://guaishu37.github.io/game-dev-translator/gamelex-editors.zip) · [使用说明](docs/EDITORS.md)

---

## 项目结构

```text
game-dev-translator/
├── .github/workflows/    # CI 自动测试、GitHub Pages 自动部署、Tag 自动发 Release
├── core/                 # 核心词库（210 条）、中文解析引擎、知识关系图谱、SDK 与 TS 类型
├── web/                  # 纯原生静态网页（index.html、lab.html、css/、js/、assets/）
├── integrations/         # MCP Server、DeepSeek Harness、豆包技能、Unity C#、Unreal Python
├── scripts/              # 插件打包与静态站点构建脚本（产物输出至 dist/）
├── tests/                # Node 单测、MCP/SDK 协议测试、分发包校验与 Playwright 浏览器测试
└── docs/                 # 接入指南、编辑器说明、调研记录与测试验收详情
```

---

## 本地开发

需要 Node.js 22+ 与 Python 3.12+（无第三方运行时依赖）：

```sh
# 运行词库、口述匹配、SDK 与 MCP 协议测试
npm test

# 构建 4 个分发 ZIP 与静态部署站点（输出至 dist/）
python scripts/build_site.py

# 校验所有分发包与模拟引擎菜单
python tests/test_packages.py

# 本地预览站点
python -m http.server 8000 --bind 127.0.0.1 --directory dist/site
```

可选浏览器与 WebGL 自动化验收（需要 Playwright）：

```sh
python -m pip install playwright && python -m playwright install chromium
python tests/test_browser.py
python tests/test_lab.py
python tests/test_explore.py
```

详细的自动化测试范围、实现边界与同类项目调研见 [测试与已知边界](docs/VERIFICATION.md) 和 [同类项目调研](docs/RESEARCH.md)。

---

## 贡献新词条

欢迎提交 PR 补充更多游戏开发术语或难以识别的中文口述案例：

1. 在 [`core/terms.js`](core/terms.js) 对应分类下新增一行（格式：`id|中文|English|别名1/别名2|简释|原理|示例|参数名|Unity|Unreal|Godot`）。
2. 在 [`web/js/diagrams.js`](web/js/diagrams.js) 或 [`web/js/platform.js`](web/js/platform.js) 补充对应交互图解，并在 [`core/knowledge.js`](core/knowledge.js) 中加入相关概念组与验收要点。
3. 在 [`core/translate.js`](core/translate.js) 补充口述匹配规则，在 [`tests/test.js`](tests/test.js) 添加正向/否定测试句，运行 `npm test` 与 `python scripts/build_site.py` 确认全部通过。

---

## Roadmap

- [x] **v0.4 – v0.5**：210 条跨引擎词条、中文口述否定/防症状识别、画布直拖调参、概念同屏辨析、4 工具 MCP Server（Tools + Resources + Prompts）与 CI/CD 自动化
- [ ] **v0.6**：扩充至 300 条术语（重点补齐 Shader 视觉效果、多人联机同步与性能分析）；新增交互式「打击感组合台」与「相机手感实验室」
- [ ] **持续演进**：积累真实开发者的中文口述语料，完善 Unity / Unreal / Godot 实机验证与引擎版本对照

---

## License

本项目基于 [MIT License](LICENSE) 开源。首页背景插画由 AI 图像工具生成，其余词库文本、规则引擎、交互演示与插件代码均独立编写并在本仓库开源。
