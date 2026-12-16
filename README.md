<div align="center">

<img src="web/assets/logo.svg" width="76" height="76" alt="译游 GameLex Logo" />

# 译游 GameLex

游戏制作中「黑话」的白话解释与可视化术语词典。

[![CI](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Terms](https://img.shields.io/badge/Terms-240%20×%203%20Engines-5b6ef5)](#可视化术语词典)
[![MCP](https://img.shields.io/badge/MCP-Tools%20%7C%20Resources%20%7C%20Prompts-10b981)](#接入大模型)

[在线词典](https://guaishu37.github.io/game-dev-translator/) · [三维实验室](https://guaishu37.github.io/game-dev-translator/lab.html) · [黑话翻译器](https://guaishu37.github.io/game-dev-translator/#translate) · [接入指南](docs/CONNECT.md) · [Releases](https://github.com/Guaishu37/game-dev-translator/releases)

</div>

---

译游收录 **240** 条游戏开发中常见的专业名词与行业「黑话」（如卡肉、土狼时间、深度冲突、三平面映射、客户端预测、战争迷雾、叙事性界面等）。每个词条包含一句话白话解释、底层原理、常见易错点、可调交互演示，以及 Unity、Unreal Engine、Godot 三引擎检索词。

<p align="center">
  <img src="docs/preview.png" alt="译游 GameLex 术语词典首页" width="920" />
</p>

## 可视化术语词典

### 8 大分类 · 240 条黑话与术语

| 分类 | 数量 | 词条示例 |
| :--- | :---: | :--- |
| 光照与阴影 | 28 | 体积光、软阴影、环境光遮蔽（AO）、全局光照（GI）、级联阴影、水底焦散、接触阴影 |
| 骨骼与动画 | 32 | 反向运动学（IK）、正向运动学（FK）、根运动、蒙皮权重、形态键、动作残抹帧、抽帧动画、后摇取消 |
| 镜头与后期 | 33 | 辉光（Bloom）、景深（DOF）、镜头震动、视野角（FOV）、自动曝光、相机防穿墙、多目标构图 |
| 材质与渲染 | 32 | PBR、法线贴图、深度冲突（Z-Fighting）、背面剔除、三平面映射、抖动半透明、菲涅尔效应、视差遮挡贴图（POM）、纹素密度 |
| 特效与反馈 | 26 | 粒子系统、拖尾、溶解、命中停顿（卡肉）、姿态残像、攻击判定框（Hitbox）、红圈预警、战争迷雾、热浪扭曲 |
| 物理与交互 | 36 | 土狼时间、输入缓冲、连续碰撞检测（CCD）、滑墙、蹬墙跳、无敌帧、跳顶滞空、受击击退 |
| 场景与逻辑 | 31 | 对象池、有限状态机、导航网格、视锥剔除、线性插值（Lerp）、程序化生成、网格吸附、空间分区（四叉树）、网络插值、客户端预测 |
| 界面与音频 | 22 | 九宫格缩放、屏幕安全区、叙事性界面（Diegetic UI）、小地图投影、屏外指示器、音量闪避、随机音高变化、声道上限、音频交叉淡化 |

### 查阅与交互方式

- **白话检索**：支持按中文名、英文名、缩写（`IK`、`FOV`、`CCD`、`POM`、`Lerp`）、口语黑话（如「卡肉」「贴片打架」「红圈预警」）与三引擎组件名搜索，精确命中排在最前。
- **可调可视化演示**：打开任意词条可直接拖动画面或滑杆调节参数，一键切换预设档位；动作与手感类词条支持「触发一次 ↻」重放完整节奏。
- **左右分屏 & 同屏概念对照**：支持固定 A/B 参数值拖动分界线对比；弹窗内支持一键对比易混淆概念（如 辉光 vs 自发光、拖尾 vs 姿态残像、IK vs FK、深度冲突 vs 阴影偏移）。
- **三维实验室**：内置自写 WebGL 2 着色器演示，可实时拖拽体验[光照与软阴影](https://guaishu37.github.io/game-dev-translator/lab.html#light)、[PBR 金属与粗糙度](https://guaishu37.github.io/game-dev-translator/lab.html#material)和[双骨骼 IK / FK](https://guaishu37.github.io/game-dev-translator/lab.html#rig)。

---

## 接入大模型

词库与检索逻辑独立封装在 `core/` 目录，本地离线运行、零运行时依赖，支持 MCP、Function Calling 与技能包调用，自动兼容常见引擎写法（`Unity`、`Unreal`、`UE5`、`虚幻`、`Godot 4`）。

### MCP 工具清单

| 工具 | 用途 | 示例参数 |
| :--- | :--- | :--- |
| `gamelex_lookup` | 按术语名、缩写、黑话别名或 ID 查询白话解释、原理、引擎检索词、验收方法与相关概念 | `{ "query": "Z-Fighting", "engine": "Unity" }` |
| `gamelex_compare` | 并排对照 2–4 个易混淆概念的原理、引擎入口与验证差异 | `{ "ids": ["bloom", "emission"], "engine": "Godot" }` |
| `gamelex_list` | 列出 8 个分类统计，或按分类返回全部术语目录 | `{ "category": "材质" }` |
| `gamelex_translate` | 解析中文效果口述，输出 `include` / `exclude` / `conflicts` / `options` / `checklist` 与演示链接 | `{ "text": "冲刺留蓝光，镜头别穿墙", "engine": "UE5" }` |

MCP 服务同时暴露 Resources（`gamelex://categories`、`gamelex://term/{id}`）与 Prompts（`compare-terms`、`translate-effect`）。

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

const card = gamelex.lookup("深度冲突", "Unity");
const diff = gamelex.compare(["bloom", "emission"], "UE5");
const list = gamelex.list("材质");

// OpenAI / DeepSeek / 通义千问：tools: gamelex.openaiTools
// Anthropic Claude：tools: gamelex.anthropicTools
const out = gamelex.run("gamelex_lookup", { query: "土狼时间", engine: "Godot" });
```

TypeScript 类型声明见 [`core/gamelex.d.ts`](core/gamelex.d.ts)。

### 3. 豆包、DeepSeek Harness 与游戏编辑器

- **豆包**：[独立技能包](https://guaishu37.github.io/game-dev-translator/gamelex-skill.zip) · [个人插件包](https://guaishu37.github.io/game-dev-translator/gamelex-doubao.zip) · [安装说明](docs/CONNECT.md#doubao)
- **DeepSeek Harness**：[插件包](https://guaishu37.github.io/game-dev-translator/gamelex-dsh.zip) · [接入指南](docs/CONNECT.md)
- **Unity / Unreal 5 预览版**：[编辑器工具包](https://guaishu37.github.io/game-dev-translator/gamelex-editors.zip) · [使用说明](docs/EDITORS.md)

---

## 附加功能

除主词典外，网页端提供三项辅助工具：

- **[黑话翻译器](https://guaishu37.github.io/game-dev-translator/#translate)**：输入一句中文画面描述（如「冲刺时身后留下一道蓝光，脚别穿地，镜头不要穿墙，不要运动模糊」），返回候选术语、排除项、冲突提示、验收清单与三引擎检索词，支持导出 Markdown 或复制给编程助手。
- **[本机画面反查](https://guaishu37.github.io/game-dev-translator/#vision)**：拖入截图或短视频，在浏览器本地检测亮区光晕、小亮点、四角暗边、清晰度差、色调与往返位移，提示可对照的术语。
- **[星跃峡谷](https://guaishu37.github.io/game-dev-translator/#field)**：原创跳跃小关卡，可实时调节重力加速度与二段跳开关体验手感变化。

---

## 目录结构

```text
game-dev-translator/
├── .github/workflows/    # CI 测试、Pages 部署与 Release 打包
├── core/                 # 240 条词库、知识图谱、解析器、SDK 与 TS 类型
├── web/                  # 静态网页（index.html、lab.html、css/、js/、assets/）
├── integrations/         # MCP、DeepSeek Harness、豆包、Unity、Unreal 接入
├── scripts/              # 分发包与静态站点构建脚本（输出至 dist/）
├── tests/                # 单元测试、MCP 协议测试、包校验与浏览器测试
└── docs/                 # 接入指南、编辑器说明、调研记录与测试范围
```

## 本地开发

环境要求：Node.js 22+、Python 3.12+。下载仓库后直接双击 `web/index.html` 可离线打开词典；运行测试与构建命令如下：

```sh
npm test                                                       # 词库、检索、解析、SDK 与 MCP 测试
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
2. 在 [`web/js/jargon.js`](web/js/jargon.js)（或 `diagrams.js` / `platform.js`）添加演示分支，在 [`core/knowledge.js`](core/knowledge.js) 补充关联概念与验收项。
3. 在 [`core/translate.js`](core/translate.js) 补充匹配规则，在 [`tests/test.js`](tests/test.js) 添加样例，运行 `npm test` 与 `python scripts/build_site.py`。

## License

[MIT](LICENSE)
