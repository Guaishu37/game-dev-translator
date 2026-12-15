# 译游 GameLex

[![CI](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/Guaishu37/game-dev-translator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[豆包技能](https://guaishu37.github.io/game-dev-translator/gamelex-skill.zip) · [豆包个人插件](https://guaishu37.github.io/game-dev-translator/gamelex-doubao.zip) · [编辑器工具](docs/EDITORS.md) · [DeepSeek Harness 插件](https://guaishu37.github.io/game-dev-translator/gamelex-dsh.zip) · [插件在线试用](https://guaishu37.github.io/game-dev-translator/#connect) · [MCP 与 JavaScript 接入指南](docs/CONNECT.md)

[在线图鉴](https://guaishu37.github.io/game-dev-translator/) · [黑话翻译器](https://guaishu37.github.io/game-dev-translator/#translate) · [画面反查](https://guaishu37.github.io/game-dev-translator/#vision) · [三维实验室](https://guaishu37.github.io/game-dev-translator/lab.html) · [Releases 下载](https://github.com/Guaishu37/game-dev-translator/releases)

**用中文描述你想要的游戏效果，找到它的专业叫法。**

做游戏时，脑子里可能已经有了画面，却不知道该搜什么。译游把一段话拆成候选术语，用可调的交互图解释每个效果，再给出 Unity、Unreal Engine 和 Godot 里的检索词。

![译游图鉴首页，展示辉光、骨骼、体积光与粒子系统](docs/preview.png)

## v0.4 从口述到可玩的效果

- **[豆包接入](docs/CONNECT.md#doubao)**　个人插件和独立技能共用 8 份分类资料，涵盖 180 个术语。不便安装时也可直接复制网页里的示例。
- **[提示词生成](https://guaishu37.github.io/game-dev-translator/#translate)**　输入“空中再跳一次，金币飞过来，镜头不要晃”，选中希望保留的效果和排除项。选择目标引擎，调整草稿，生成一段带验收条件和示意链接的编程提示词。确认后复制到自己使用的助手，网页不会自动发送。
- **[星跃峡谷](https://guaishu37.github.io/game-dev-translator/#field)**　按空格或点画面起跳，再按一次抢到星币。关掉二段跳，把重力从 400 调至 260，看看一次能跳多远。关卡为原创浏览器小游戏。
- **[编辑器预览版](docs/EDITORS.md)**　Unity 窗口支持查词和复制检索词。虚幻编辑器提供分类菜单与 Python 查询。单击词条可打开演示。

## 探索、反查与开发接口

- **首页探索**　试试悬停或点选流星和精灵旁的星标。桌面端悬停可播放动态卡片。点「看图猜词」可从 18 个效果中随机挑战 5 题，结束后打开错题复习。开启减少动态后默认显示静帧。首页场景插画由 OpenAI 图像生成工具生成，界面像素图标、术语图解与交互代码在仓库中提供。
- **本机画面反查**　试用内置样片，也可以选择或拖入图片（PNG、JPEG、WebP，最大 20 MB）或浏览器能解码的视频（最大 200 MB）。勾选候选项后可以补充到翻译器。文件仅在本机处理，切换页面时保留本次预览，清除或关闭页面后释放。
- **判断边界**　程序在缩小的画面上测量亮区扩散、小亮点、四角明暗、清晰度差异与色偏，提示辉光、粒子、暗角、景深和颜色分级。视频可手动选帧，在附近约半秒内对照 7 帧的位移反转和明暗变化，补充镜头震动和自动曝光。太短或时长未知时只看单帧。背景纹理、星空、画面切换和 UI 都可能误导判断，无法据此还原真实引擎参数。
- **跨平台**　DeepSeek Harness 原生插件和本地 MCP 服务提供 `gamelex_lookup` 与 `gamelex_translate`。两者与 JavaScript 接口复用同一词库，内含识别、排除、追问和演示链接。插件不需要 API 密钥或网络访问，使用宿主的模型可能另计费。反查、听写和三维渲染在网页端提供。
- **维护插件包与自动发布**　修改词库、匹配逻辑或插件文件后运行 `python scripts/build_site.py` 即可在 `dist/` 生成 4 个 ZIP 与可部署静态站点。推送到 `main` 会触发 GitHub Actions 自动测试与 Pages 部署；打 `v*` 标签会自动创建 GitHub Release 并附带 4 个 ZIP 包。

## 试一句话

下载并解压本仓库，双击 `web/index.html`，打开「黑话翻译器」，输入下面这句话。

> 冲刺时身后留下一道蓝光，视野变宽，落地时镜头抖一下，不要运动模糊。

| 描述             | 候选术语              | Unity               | Unreal Engine     | Godot               |
| ---------------- | --------------------- | ------------------- | ----------------- | ------------------- |
| 身后留下一道蓝光 | 拖尾 Trail            | Trail Renderer      | Niagara Ribbon    | RibbonTrailMesh     |
| 视野变宽         | 视野角 Field of View  | Camera              | Camera            | Camera3D            |
| 落地时镜头抖一下 | 镜头震动 Camera Shake | Cinemachine Impulse | Camera Shake Base | Camera2D 偏移与噪声 |
| 不要运动模糊     | 排除 Motion Blur      | 保留原句里的限制    | 同左              | 同左                |

点术语看图，拖动参数，取消不符合原意的候选项。选择目标引擎后可以编辑、复制整段需求。图鉴支持中英文和缩写搜索、分类、收藏、列表视图与单词链接。按 `/` 搜索，按 `Esc` 关闭详情。

## 三维实验与对照指南

- [光照](https://guaishu37.github.io/game-dev-translator/lab.html#light)　拖动改变太阳方向。先降低太阳高度，再增加半影宽度，分辨影长和边缘软硬。
- [材质](https://guaishu37.github.io/game-dev-translator/lab.html#material)　先固定粗糙度，改变金属度。再保持金属度不变，看看高光如何随粗糙度变化。
- [骨骼](https://guaishu37.github.io/game-dev-translator/lab.html#rig)　把手腕目标拖到臂展之外，切换 FK 看肩肘旋转怎样决定末端位置。
- [辉光](https://guaishu37.github.io/game-dev-translator/#term/bloom)　打开左右对比，拖动分界线。可把任意参数值固定为 A，再调 B。动画支持慢放和按 1/30 秒步进。每个词条可跳转到相关概念。
- 翻译器会为部分模糊描述列出追问。试试“打击感更强”，选择效果后生成草稿，切换目标引擎或下载 Markdown。

## 当前范围

- 8 类 180 个词条。每条包含释义、机制或易错点、示例需求、三引擎检索词、静态预览和可调参数。其中 100 条支持动画播放与暂停，80 条适合手动对比。
- 原生 HTML、CSS、JavaScript、Canvas 2D 与 WebGL 2。直接打开文件就能使用文字功能，无需构建、账号或 API 密钥。网页静态托管时从根目录发布即可。离线文件链接仅在相同路径可用。
- 文字匹配在浏览器内完成，使用别名、语义线索组合与否定规则。对未命中的片段，还会按相邻汉字组合的稀有程度推荐相关候选，等待用户确认。不能可靠理解任意口语、双重否定和上下文指代。仅收藏 ID 写入本地存储。
- 语音按钮使用浏览器的中文语音识别服务，可能联网并发送音频。依赖浏览器、麦克风权限及服务可用性，建议通过 HTTPS 或 localhost 打开。也可使用系统听写。
- 演示侧重可观察的差异，滑杆是相对值。图形经过简化，与引擎实机渲染存在差异。音频概念使用图形示意，不播放音频。引擎检索词可能涉及插件、特定渲染管线或自行编写的逻辑。

- 三维实验使用自编写的 WebGL 2 着色器，计算射线与球体、平面和关节连接段的交点，用 GGX 高光及简化的环境反射和软阴影近似表现材质。骨骼实验是两段等长的关节链，IK 目标位于固定平面。无 WebGL 2 时显示关联的可调二维图。无新增运行时依赖。

[同类项目和技术资料](docs/RESEARCH.md)

## 项目结构

```text
├── .github/workflows/    # CI 自动测试、GitHub Pages 部署与 Release 打包发布
├── core/                 # 180 条术语词库、中文口述解析与通用 SDK
├── web/                  # 网页端（index.html、lab.html、css/、js/、assets/）
├── integrations/         # MCP、DeepSeek Harness、豆包、Unity、Unreal 接入
├── scripts/              # 分发包与静态站点组装脚本（输出至 dist/）
├── tests/                # Node 单元测试、包校验与 Playwright 浏览器测试
└── docs/                 # 接入指南、编辑器说明、调研记录与首页截图
```

## 本地预览与测试

可选的本地服务使用 Python。命令在仓库根目录运行：

```sh
python scripts/build_site.py
python -m http.server 8000 --bind 127.0.0.1 --directory dist/site
```

打开 [图鉴](http://127.0.0.1:8000/) 或 [翻译器](http://127.0.0.1:8000/#translate)（也可直接双击 `web/index.html` 离线使用文字和图鉴功能）。开发检查使用 Node.js 和可选的 Python Playwright：

```sh
npm test
python scripts/build_site.py
python tests/test_packages.py
python -m pip install playwright
python -m playwright install chromium
python tests/test_browser.py
python tests/test_lab.py
python tests/test_explore.py
```

也可通过环境变量 `CHROME_PATH` 指定已安装的 Chrome 可执行文件。浏览器测试会把临时截图输出到 `dist/screenshots/`，不会污染源码目录。

本地验收覆盖 360 个中英文名称、71 组句子、全部词条打开与调参、不同时间点画面比对、动画暂停、收藏回访、翻译与复制、浏览器返回和 320 至 1280 像素间的六种页面宽度。实验室验证使用桌面 Chrome 软件渲染，检查三种拖动与重置、912 组 IK 计算、FK 控制和禁用 WebGL 后的回退。另有 540 次 SDK 检索、MCP 标准输入输出子进程、插件注册、首页星标、猜词重开、三种样片、无效文件、WebM 采样、反查转入翻译器和网页工具试用检查。新增检查覆盖二段跳拿币、低重力单跳、草稿及排除项转提示词、四个下载包和模拟虚幻菜单。豆包个人插件已通过官方 CLI 上传与回拉，回拉的词库通过本地查询。v0.3 期间 Windows 版 DeepSeek Harness 0.3.0-rc.2 已验证本地安装、启用、重启后显示和原生工具注册器调用。对话模型的实际调度依赖使用者账号状态。尚未在实体手机、真实麦克风或三种引擎中逐项验收。

## 如何补词

1. 在 `core/terms.js` 分类下新增一行。以竖线依次分隔稳定 ID、中文、英文、斜线分隔的别名、简释、原理、例句、参数名、Unity、Unreal、Godot。
2. 在 `web/js/diagrams.js` 或 `web/js/platform.js` 增加绘图分支和 `extraIds` 标记，动画需加入 `moving`。在 `web/js/compare.js` 中把新词放到至少一组关联概念中。同步更新测试中的条目数。
3. 给 `core/translate.js` 补口述规则，在 `tests/test.js` 放入会命中和容易混淆的样例。运行以上检查。

下一阶段目标为 300 条带可调演示的词条。后续优先积累经许可的匿名口述测试样本，记录误识别与漏识别。对含糊的描述提供追问，再拓展渲染、动画和交互的词条深度。
