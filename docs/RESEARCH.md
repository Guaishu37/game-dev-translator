# 有人做过这样的词典吗？

调研日期为 2026 年 12 月 15 日。检索了中英文公开网页、GitHub 项目及三个引擎的文档，用“游戏开发术语 可视化 光照 骨骼”“game development visual glossary”“natural language description to game development terminology”等组合查找。以下比较基于可访问的产品页面与文档，未逐一验证所有动画或登录后功能。

## 最接近的项目

| 项目                                                                                                                                                                                                        | 页面上可以确认的功能                                                                                                | 给译游的启发                                                           |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [Game Dev Visual Glossary](https://topgamedevelopmentcompany.com/glossary/)                                                                                                                                 | 页面标注 457 个词均有循环动画，明确引导读者看演示、理解意义并复制给 AI 的提示。覆盖跳跃宽限、命中停顿、全局光照等。 | “动画词典加提示词”已有很接近的产品。应当把中文多效果反查放在核心位置。 |
| [Unity Term Book](https://unitytermbook.com/)                                                                                                                                                               | 按类别检索 Unity 概念并查看互动模拟，涵盖动画、碰撞和图形等。                                                       | 同一效果要让用户能比较不同参数，同时解释跨引擎实现差异。               |
| [Teleplay · AI game making glossary](https://www.teleplay.ai/glossary)                                                                                                                                      | 面向用 AI 做游戏的人，以简洁文字解释常用词，还可以分享单词链接。                                                    | 从使用情境讲起，让术语能直接附在需求里。                               |
| [Unity 中文术语表](https://docs.unity3d.com/cn/current/Manual/Glossary.html) 和 [Epic 的 Unity 转 Unreal 指南](https://dev.epicgames.com/documentation/en-us/unreal-engine/unity-to-unreal-engine-overview) | 有中文定义，也有编辑器与对象体系对照。                                                                              | 官方文档适合继续核对引擎实现。两个入口名称接近，也可能有不同语义。     |

这轮查到的公开页面没有明确展示同一条路径里同时支持中文整段口述、区分要求与排除项、调参对比、三引擎检索词和可编辑需求。公开搜索存在盲区，无法据此宣称首创。

## 从一句话反查的价值

“灯牌自己亮，周围有一圈光，还照亮了墙”涉及三个可以独立验证的现象。

1. 遮住外部灯光后仍能看到发亮的字，先查自发光。
2. 高亮边缘扩散到邻近像素，查辉光。关掉后期特效时，亮字本身应该还在。
3. 附近墙面受光，检查实际光源或发光表面参与的全局光照。点光源只是局部照明的一种近似，长条灯箱可能需要不同的布光。

很多愿望没有唯一解。“打击感不足”可以由停顿、声音、动画、震动共同解释。译游展示候选和原句，让人决定保留哪些，避免把一种常见做法变成硬性需求。

## 继续核对

- [Unity 自发光](https://docs.unity3d.com/6000.1/Documentation/Manual/StandardShaderMaterialParameterEmission.html)、[Godot 3D 灯光与阴影](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)。
- [Unreal 后期效果](https://dev.epicgames.com/documentation/unreal-engine/post-process-effects-in-unreal-engine?lang=en-US)、[Godot 环境与后期](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html)。
- [Unity 双骨骼 IK](https://docs.unity3d.com/ja/Packages/com.unity.animation.rigging%401.2/api/UnityEngine.Animations.Rigging.TwoBoneIKConstraint.html)、[Godot 动画树与根运动](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)。
- [Godot 物理入门](https://docs.godotengine.org/en/stable/tutorials/physics/physics_introduction.html)、[Unreal Niagara 带状特效](https://dev.epicgames.com/documentation/unreal-engine/create-a-ribbon-effect-in-niagara?application_version=4.27)。
- [MDN 语音识别接口](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition)说明了浏览器支持和远端识别的限制。

## v0.2 扩充资料

- [Unreal 自动曝光和视觉适应](https://dev.epicgames.com/documentation/en-us/unreal-engine/auto-exposure-eye-adaptation?application_version=4.27) 与 [Godot CameraAttributes](https://docs.godotengine.org/en/stable/classes/class_cameraattributes.html)。
- [Unreal 材质属性](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-material-properties) 和 [Godot StandardMaterial3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)。
- [Godot MultiMesh](https://docs.godotengine.org/en/stable/tutorials/performance/using_multimesh.html) 和 [Unity 音源属性](https://docs.unity3d.com/jp/current/Manual/AudioSource-reference.html)。

以上来源用于核对概念及寻找检索起点。本站的中文释义、示例、程序绘图和识别规则独立编写，未复制其他项目的动画或词库。
