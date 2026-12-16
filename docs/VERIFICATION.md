# 验证范围与已知边界

本文档记录译游 GameLex 的自动化测试覆盖范围与当前已知限制，便于评估使用边界。

## 自动化测试覆盖

- **词库与口述解析（`tests/test.js`）**：覆盖全部 210 个词条完整性、420 个中英文精确名检索、107 组真实中文口述样例（含正向组合、排除项、防症状白名单、别名消歧及否定后无多余追问回归）。
- **SDK、插件与 MCP 协议（`tests/test-tools.cjs`）**：覆盖 630 次 SDK 查询、4 个标准工具（`gamelex_translate`、`gamelex_lookup`、`gamelex_compare`、`gamelex_list`）、引擎别名归一化、冲突检测、DeepSeek Harness 原生注册，以及 MCP stdio 子进程通信（`initialize`、`tools/*`、`resources/*`、`prompts/*`、空行容错、`2024-11-05` 兼容）。
- **离线分发包校验（`tests/test_packages.py`）**：在临时目录解压验证 4 个分发 ZIP（`gamelex-dsh.zip`、`gamelex-doubao.zip`、`gamelex-skill.zip`、`gamelex-editors.zip`），检查版本一致性、无敏感文件、豆包脚本标准输入查询、三引擎 JSON 索引及模拟 Unreal ToolMenus 注册。
- **浏览器与 WebGL 验收（`tests/test_browser.py`、`tests/test_lab.py`、`tests/test_explore.py`）**：
  - 全部 210 个词条弹窗打开、调参变化验证、动静帧标记一致性、快捷预设、概念同屏辨析、A/B 左右对比、收藏持久化、冲突提示、Markdown 导出及 320–1280px 多宽度防溢出检查。
  - WebGL 2 软件渲染（SwiftShader）验证光照/材质/骨骼三套场景拖拽与重置、912 组 2-Bone IK 解析校验、FK 关节控制、大视角防射线翻转及禁用 WebGL 后的 2D 回退。
  - 首页星标、猜词、星跃峡谷双跳/低重力单跳、画面反查三种样片/损坏图/WebM 采样、4 工具在线调试及零外网请求验证。

## 当前已知边界

1. **口述解析**：基于本地规则、别名、语义线索组合与汉字双字共现推荐，无法可靠理解任意复杂长句、多重否定或跨句上下文指代；高风险需求请人工核对后再发给编程助手。
2. **交互演示**：Canvas 2D 与自写 WebGL 2 着色器侧重原理直观对比，滑杆为相对值，与实机引擎管线和参数量纲存在差异；音频类词条使用图形示意，不播放真实音频。
3. **画面反查**：全部像素分析在浏览器本机完成，受星空纹理、画面剪辑和 UI 覆盖干扰，仅作为对照线索，不能据此反推真实引擎参数。
4. **语音输入**：调用浏览器内置中文语音识别接口，可能依赖联网服务与 HTTPS/localhost 环境。
5. **实机验证状态**：豆包个人插件已通过官方 `dbx` CLI 上传与回拉测试；DeepSeek Harness 已在 Windows `0.3.0-rc.2` 验证本地安装与工具注册。Unity、Unreal Engine 5、Godot 实机编辑器及实体手机/真实麦克风尚未逐项完成端到端验收。
