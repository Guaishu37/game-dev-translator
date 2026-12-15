// Each category starts with #. See README for the column order.
const catalog = `
# 光照与阴影
volume|体积光|Volumetric Lighting|丁达尔效应/耶稣光/上帝光/光柱/光束/看见光路/光线穿过/一束光/一缕缕光|雾气里的光也有了形状。|光被空气中的微粒散射到眼睛里，遮挡物把亮雾切成一束束。雾太浓会遮住远景，屏幕空间光束在光源出画时还可能消失。|让光穿过树林，增加雾的散射，保留树干的暗部。|散射强度|HDRP · Volumetric Fog|Volumetric Fog|WorldEnvironment · Volumetric Fog
sun|平行光|Directional Light|太阳光/日光/月光/斜阳/夕阳照/阳光照|像太阳一样从同一方向照遍场景。|把遥远光源近似成方向相同的光线。旋转光源会改变阴影朝向，平移通常没有作用，靠近光源也不会更亮。|从左上方打主光，转动方向让影子拉长。|太阳高度|Directional Light|Directional Light|DirectionalLight3D
point|点光源|Point Light|点光/火把/灯泡/照亮周围/照亮墙/照亮了墙/照亮地面/照亮旁边/周围也亮/照到墙|从一点向四周照，近亮远暗。|适合模拟灯泡。距离衰减决定亮度变化，范围决定参与计算的区域。发光材质的光晕未必会照亮旁边的物体。|在灯旁放一盏暖光，调范围直到附近的墙泛黄，远处仍暗。|照射范围|Light · Point|Point Light|OmniLight3D
spot|聚光灯|Spot Light|手电筒/探照灯/锥形光/舞台灯/扇形光|只照亮一个锥形区域。|由位置、方向、锥角和衰减限定照射区域。外锥角控制覆盖宽度，边缘能否柔和过渡取决于衰减设置。空气中看见光路还需要散射。|灯头位置不动，扩大锥角让地面亮斑变宽。|锥角|Light · Spot|Spot Light|SpotLight3D
shadow|软阴影|Soft Shadows|柔和阴影/影子边缘/阴影边缘/影子柔和/阴影柔和/软影|影子边缘从暗到亮逐渐过渡。|有面积的光源会在遮挡物后形成半影。实时渲染常用多次采样近似软边，模糊过大时接地处看起来会悬浮。|保持物体脚下的接触感，只让远端影子更柔和。|半影宽度|Light · Soft Shadows|Source Radius / Angle|Light3D · Shadow Blur
ao|环境光遮蔽|Ambient Occlusion|AO/SSAO/环境遮蔽/缝隙变暗/墙角暗/接触阴影/角落更暗/脚底发飘|让角落和接缝自然地压暗。|根据附近几何体遮住环境光的程度，估算局部应变暗多少。屏幕空间版本只能看见画面已有的信息，半径太大会出现黑边。|加强石块接触地面的暗部，别让整块石头变黑。|遮蔽强度|URP · SSAO|Post Process · Ambient Occlusion|Environment · SSAO
gi|全局光照|Global Illumination|GI/反弹光/漫反射反弹/间接光/间接照明/颜色溢出/反射到墙上/光线反弹|光照过一面墙，还会反弹到别处。|计算直接光以外的间接照明。橙墙会把偏橙的光反射给旁边的物体。可预计算或实时求解，简单抬高环境亮度无法保留这种局部染色。|让橙墙给背光面补一点暖色，主光亮度保持不动。|反弹贡献|Global Illumination|Lumen GI / Lightmass|SDFGI / VoxelGI
bake|光照烘焙|Light Baking|烘焙光照/烘焙灯光/光照贴图/lightmap/预计算光照/把光烤|把固定的光影提前算好存起来。|静态表面可以从光照贴图读取预计算结果，省去部分实时计算。移动灯具后旧光斑可能留下，需要重烘焙或混合实时照明。|把左侧灯光烘在地面上，移动灯具观察旧光斑为何不跟随。|灯具位移|Lighting · Baked GI|Lightmass|LightmapGI
# 骨骼与动画
bone|骨骼|Skeleton|骨架/骨头/关节层级/骨骼动画/骨骼绑定/rigging/绑骨/角色骨头|用一串相连的关节带动角色。|骨骼以父子层级保存局部位移和旋转。肩膀转动时，肘和手腕会跟着走。骨架提供运动结构，模型表面怎么弯曲还要看蒙皮。|转动肩关节，让整条手臂跟随，肘部保留自己的弯曲角度。|肩部旋转|Transform hierarchy / Avatar|Skeleton / Skeletal Mesh|Skeleton3D
ik|反向运动学|Inverse Kinematics|IK/逆向运动学/逆运动学/脚贴地/脚踩实/脚底贴/脚踩在/脚掌贴/踩台阶/上下楼梯/脚穿地/脚悬空/手扶/手抓住/手够到/脚贴着/手贴着/脚能贴|先定手脚落点，再反推关节角度。|给出手腕目标和肘部弯曲方向，求解器根据两段骨长算出肩肘角度。超过臂展时只能到达最近点，脚贴坡还需要地面检测和法线。|移动金色目标，让手腕追上它，肘部保持朝下弯曲。|目标距离|Animation Rigging · Two Bone IK|AnimGraph · Two Bone IK|SkeletonModifier3D / IK
fk|正向运动学|Forward Kinematics|FK/前向运动学/顺向运动学/甩手/从肩膀/摆动手臂|从肩膀到手腕逐节旋转。|从根向末端累积局部变换，每一节的转角都会改变手的位置。适合挥手等弧线动作，若手必须固定在桌上就很难逐帧对齐。|固定肩膀，在肘部加旋转，让手沿弧线挥动。|肘部转角|Transform.localRotation|Control Rig · FK|Skeleton3D · bone pose
skin|蒙皮权重|Skin Weights|蒙皮/刷权重/关节塌陷/手肘变形/皮肤跟着骨头/骨骼权重/skinning|决定皮肤上的点跟哪根骨头走。|同一个顶点可以受多根骨骼影响，常把各自贡献归一化后混合。权重突变容易产生硬折痕，线性混合在大角度时可能损失体积。|把肘部的权重从硬切换改成渐变，观察网格弯折。|混合宽度|Skinned Mesh Renderer|Skin Weight Paint|Skin / MeshInstance3D
blend|动画混合|Animation Blending|blend tree/混合树/走到跑/走路到跑步/走路变跑/走跑/动作衔接/动作过渡/动作切换/跑起来很僵/走路和跑步|把两段动作按比例揉在一起。|用速度等参数控制多个姿势的权重。走跑混合时左右脚的接触相位需要对齐，否则中间速度会滑步。|速度慢时小幅摆臂，加速后逐渐过渡到大步跑。|跑步权重|Animator · Blend Tree|Blend Space|AnimationTree · BlendSpace1D
root|根运动|Root Motion|根骨骼移动/根位移/滑步/脚打滑/动画带着/脚在滑/脚底打滑/滑脚|用动画本身的位移推动角色。|从根节点提取每帧平移或旋转并交给角色控制器。脚滑也可能来自步频不匹配，若脚本又移动一次就会重复位移。|按步幅应用根位移，检查支撑脚与地面的相对滑动。|位移倍率|Animator · Apply Root Motion|Animation Sequence · Root Motion|AnimationTree · Root Motion
morph|形态键|Blend Shape|morph target/表情变化/眨眼/嘴型/口型/捏脸/表情变/微笑/面部表情|让同一张网格逐渐变成另一种形状。|预存每个顶点相对基础形状的偏移，再用权重插值。适合笑容、口型和局部修形，基础形状与目标需要一致的顶点对应关系。|从放松的嘴角过渡到微笑，同时轻抬脸颊。|微笑权重|Skinned Mesh · BlendShapes|Morph Targets|MeshInstance3D · blend shapes
key|关键帧|Keyframe|打关键帧/关键姿势/插值动画/补间/中间帧|只记录几个重要时刻，让系统补出中间变化。|关键帧存储某时刻的属性值，插值曲线决定中间怎么走。两点相同也能通过改变切线呈现不同的加速和减速。|固定起点与终点，让小球在中间关键帧抬高。|中点高度|Animation Window|Sequencer · Keys|AnimationPlayer
# 镜头与后期
bloom|辉光|Bloom|泛光/光晕/光圈扩散/亮光散开/光溢出/发光的边/一圈光/光晕开/晕染/朦胧的光/亮部扩散/柔光/晕光/发光效果|让高亮部分向周围晕开一圈柔光。|把画面中明亮的部分扩散后叠回原图，模拟强光在成像时的散射。它改变画面里的像素，墙面是否真的被照亮取决于场景照明。|让水晶边缘泛出柔光，同时保留中心的切面细节。|辉光强度|Volume · Bloom|Post Process Volume · Bloom|Environment · Glow
dof|景深|Depth of Field|DOF/背景虚化/背景模糊/背景变糊/背景糊/虚焦/对焦/远处模糊/背景虚掉/背景模模糊糊/前景虚化/焦外/背景是虚的/背景虚一点|让对焦距离附近清晰，前后逐渐模糊。|按像素深度与焦平面的距离改变模糊半径。对焦距离决定哪里清楚，光圈影响虚化量。半透明边缘可能出现光晕。|把焦点固定在前景水晶上，让后方的山和灯光虚掉。|虚化程度|Volume · Depth Of Field|Cine Camera · Focus|CameraAttributes · DOF
shake|镜头震动|Camera Shake|镜头抖/屏幕抖/画面抖/震屏/镜头晃/屏幕晃/屏幕震/画面震/镜头震/屏震/抖一下/晃一下/震一下/震动一下/振屏/屏幕振动|给视角一段快速衰减的偏移。|在正常相机运动之上叠加短暂位移或旋转。振幅控制力度，频率控制快慢。只移动世界视图，界面保持稳定，并允许玩家关闭。|落地瞬间短促震一下，随后迅速回到原位。|震动幅度|Cinemachine Impulse|Camera Shake Base|Camera2D · offset / Noise
fov|视野角|Field of View|FOV/视场角/广角/视角拉远/视野变宽/视野拉大/拉大视野/镜头拉远/冲刺时镜头/视野扩大/视角变大|相机不动，改变画面能装下的范围。|透视相机的视锥角变大时，画面包含更多环境，目标变小。移动机位会改变前后物体的相对大小，单纯调视野角不会。|冲刺时稍微扩大视野，结束后平滑恢复。|视野角|Camera · Field of View|Camera · Field of View|Camera3D · fov
motion|运动模糊|Motion Blur|动态模糊/动作模糊/移动模糊/转头模糊/速度模糊/转动镜头变糊/高速模糊/移动时变糊/一动就糊|沿运动方向拖出短暂的模糊。|用曝光时间内的运动或屏幕速度近似积分颜色。快速移动的物体边缘被拉开，和沿轨迹保留几秒的彩带不同。|给快速横移的水晶增加少量方向模糊，背景保持清楚。|快门时长|Volume · Motion Blur|Post Process · Motion Blur|CompositorEffect + velocity
vignette|暗角|Vignette|四周变暗/周围变黑/屏幕边缘发黑/边缘变暗/四角发黑/四周发黑/四角变暗|压暗画面四周，把注意力引向中心。|按屏幕坐标到中心的距离降低亮度。范围与羽化决定过渡，过强会盖住边缘线索，界面最好在效果之后绘制。|让画面边缘轻微变暗，保留中心水晶的亮度。|暗角浓度|Volume · Vignette|Post Process · Vignette Intensity|CanvasItem shader
grade|颜色分级|Color Grading|调色/色调偏/冷色调/暖色调/电影感/滤镜/整体偏蓝/LUT/色彩分级|统一画面的色彩和明暗风格。|在输出前重新映射颜色，可以单独调整阴影、中间调和亮部，也能用查找表保存映射。已经丢失的高光细节很难靠调色找回。|让山谷从冷蓝过渡到黄昏暖色，保持主体清晰。|冷暖偏移|Volume · Color Adjustments|Post Process · Color Grading|Environment · Adjustments
parallax|视差滚动|Parallax Scrolling|多层背景/远处慢/近处快/背景分层/远景移动/远景慢/背景跟着动/远处的山|近景掠过，远景只挪一点。|把二维景物分层，让每层按不同比例跟随相机移动，模拟深度。循环背景要留出边界并对齐接缝，否则滚动时会露白。|让近处树木移动得快，远山几乎静止。|层间速差|Layered Sprites + Camera|Paper 2D + Blueprint|Parallax2D
# 材质与渲染
emission|自发光|Emission|自己发光/自身发光/自己亮/自身亮/发亮/发光材质/发光的字/霓虹灯/灯牌发光/发光/Emissive|让物体在黑暗中也能亮起来。|材质把一部分颜色直接加入渲染结果，不必等外部灯光照到它。是否贡献间接光要看渲染管线和全局光照设置，光晕通常还要加辉光。|关闭主光后水晶仍然明亮，地面保持原来的亮度。|发光强度|Material · Emission|Emissive Color|StandardMaterial3D · Emission
rough|粗糙度|Roughness|磨砂/光滑度/表面粗糙/高光散开/不够光滑/反光模糊/反光很亮/镜面反光|控制反光是锐利的亮点还是一大片柔光。|微小表面朝向越分散，镜面反射就越宽、峰值越低。很多 Unity 材质使用方向相反的光滑度，数值不能直接照抄。|同一盏灯下，把抛光球调成磨砂球，观察高光面积。|粗糙度|Lit · Smoothness（反向）|Roughness|StandardMaterial3D · Roughness
metal|金属度|Metallic|金属质感/金属感/金属光泽/像金属/像铁/金属反光|决定表面按金属还是非金属响应光。|金属工作流中，金属用基础色给镜面反射染色，漫反射贡献很低。纯材质通常取两端，混合区域可用中间值。没有环境反射时金属可能发黑。|保持粗糙度不变，把橙色塑料切换成铜色金属。|金属度|Lit · Metallic|Metallic|StandardMaterial3D · Metallic
normal|法线贴图|Normal Map|法线图/凹凸纹理/凹凸感/凹凸不平/表面有纹路/凹凸贴图|不加几何细节，也能让表面有凹凸光影。|纹理保存每个位置的着色法线，受光计算随之变化。它不会改变模型轮廓或碰撞形状，绿通道约定不一致还会让凹凸看反。|转动光源看小凹坑改变明暗，球体外轮廓保持圆形。|法线强度|Lit · Normal Map|Normal input|StandardMaterial3D · Normal Map
rim|边缘光|Rim Lighting|轮廓光/边沿发亮/边缘发亮/描边发光/边缘有光/边上发亮/菲涅尔/Fresnel/发光轮廓|沿着物体轮廓勾出一道亮边。|可在主体背后布光，也可按视线与法线的夹角用菲涅尔近似做掠射角增亮。后者会随视角变化，与固定像素宽度的描边有区别。|给背光处的球体加一圈青蓝亮边，从暗背景里分离出来。|边光宽度|Shader Graph · Fresnel Effect|Fresnel expression|StandardMaterial3D · Rim
uv|纹理坐标|UV Mapping|UV/贴图拉伸/贴图错位/纹理拉长/展UV/贴图坐标|告诉模型表面每个点去图片哪里取颜色。|顶点带有二维坐标，三角形内部插值后采样纹理。展开比例失衡会拉伸图案，接缝两侧坐标也可能不连续。|用棋盘格检查贴图，把横向重复次数调到方格接近正方形。|水平重复|Mesh.uv / Tiling|TextureCoordinate|UV1 · Scale
shader|着色器|Shader|shader graph/材质节点/着色程序/像素着色/程序纹理/着色器图|一段决定顶点或像素如何处理的程序。|顶点阶段可改变位置，片元阶段常计算颜色。材质向程序提供纹理和数值，同一个程序可以用不同参数产生许多外观。|用位置和时间生成流动条纹，调密度时不换贴图。|条纹频率|Shader Graph / HLSL|Material Editor|ShaderMaterial
lod|细节层次|Level of Detail|LOD/远处简化/远处低模/远处模型/远处减面/模型跳变/多级细节|让远处的小物件使用更简单的模型。|通常按投影大小切换网格或简化细节，减少无意义的三角形。切换阈值过近会看到轮廓突然跳变，可以用渐变或滞后来缓和。|把物体推远，看轮廓从多边细分降为少量边。|相机距离|LOD Group|Static Mesh LOD|Mesh LOD
# 特效与反馈
particle|粒子系统|Particle System|粒子/火花/火星/星星点点/飘雪/下雪/尘埃/灰尘/光点/碎屑/萤火虫/烟花/星光/飘散/花瓣|让许多小元素各自出生、移动、消失。|发射器控制生成速率和初速度，每个粒子按寿命改变大小、颜色和透明度。粒子数量和覆盖屏幕的面积都会影响开销。|从水晶上方喷出金色火星，升起后减速、散开并淡出。|发射数量|Particle System / VFX Graph|Niagara System|GPUParticles3D
trail|拖尾|Trail|拖影/残影/拖出/尾迹/光带/轨迹特效/划过的光/一道光痕/长长的尾巴/流光/身后一条/留下一道/带尾巴|沿物体走过的路线留下一条逐渐消失的带子。|把最近一段时间的位置连成带状网格，越旧越窄越透明。采样太稀时拐角会变成折线，瞬移时应重置历史。分身残像还需复制姿态。|给移动光点留蓝紫色尾迹，停止移动后尾迹逐渐收短。|保留时长|Trail Renderer|Niagara · Ribbon Renderer|RibbonTrailMesh / Particle Trails
dissolve|溶解|Dissolve|消融/消散/化成灰/化为灰/烧掉/烧蚀/碎成光点/融化消失/一点点消失/灰飞烟灭|让物体从不规则的孔洞开始消失。|用噪声值和变化的阈值比较，低于阈值的像素被裁掉，边界可以加一圈亮色。若还要飞散碎片，需另配粒子。|从水晶底部开始侵蚀，在消失边缘留下金色细线。|溶解进度|Shader Graph · Alpha Clip|Masked · Opacity Mask|Spatial shader · discard
hitstop|命中停顿|Hit Stop|卡肉/顿帧/打击停顿/停帧/停一帧/顿一下/停一下/卡一下/定格/停顿一下/短暂停顿/停半拍/顿一顿/打击感/hitstop|在接触的瞬间停几帧，强调力度。|短暂停住相关对象的动作和位移，再继续播放。时长要用未暂停的时钟计算，避免连恢复逻辑也被冻结。打击感也可能来自音效或震动。|球碰到挡板时停住一小会儿再反弹，界面计时照常。|停顿时长|Animator.speed + unscaled time|Custom Time Dilation / Anim Rate|AnimationPlayer.speed_scale
slow|时间缩放|Time Scale|子弹时间/慢动作/慢镜头/时间变慢/慢放/慢下来/全场减速/放慢时间|把一段游戏时间拉长或缩短。|把真实经过时间乘上系数送给模拟系统。0.5 倍速下，一秒现实时间只推进半秒。界面、音频和物理步长需要单独确认。|让彩球慢速穿过画面，参照小点保持原速。|减速幅度|Time.timeScale|Global Time Dilation|Engine.time_scale
flash|受击闪白|Hit Flash|闪白/闪一下白/变白一下/闪红/受击闪/挨打变白/亮白一下/白一下|让目标短暂变亮，提示发生了接触。|接触事件触发材质颜色混合，迅速达到亮色再回落。通常仅改变目标本身，频繁触发时需要限频并支持降低闪光。|小球碰壁时局部变亮一次，再缓慢恢复原色。|混合强度|MaterialPropertyBlock|Dynamic Material Instance|ShaderMaterial · uniform
squash|挤压与拉伸|Squash and Stretch|果冻感/弹性形变/压扁/拉长变形/挤压拉伸/软弹/弹一下/弹性动画/Q弹|用落地压扁和起跳拉长表现弹性。|沿运动方向缩放，再用垂直方向的反向缩放维持视觉体积。通常只动渲染模型，避免碰撞体跟着伸缩而改变落点。|小球落地先变扁，离地后拉长，最高点恢复圆形。|形变幅度|Transform.localScale|Relative Scale 3D|Node2D · scale
ease|缓动|Easing|缓入缓出/先慢后快/先快后慢/丝滑/平滑过渡/慢慢停/匀速变/加速减速/停得自然|让同样的路程有加速和减速的节奏。|用曲线把时间进度映射成运动进度，曲线斜率就是相对速度。它可以改变启动和刹车的感觉，起点、终点和总时长仍然相同。|上方小球匀速，下方小球缓入缓出，两者同时抵达。|缓动量|AnimationCurve|Timeline · Float Curve|Tween · set_ease
# 物理与交互
rigid|刚体|Rigid Body|物理模拟/重力下落/自由落体/掉到地上/掉下来/受重力/被推开/物理掉落|让物体作为不变形的整体参与物理模拟。|引擎根据质量、外力和速度更新位置与朝向。刚体描述运动，碰撞形状描述接触边界。相同重力且无阻力时，重物不会掉得更快。|从同一高度放开小球，增大重力观察落地时间。|重力加速度|Rigidbody|Simulate Physics|RigidBody3D
collider|碰撞体|Collider|碰撞盒/碰撞箱/空气墙/撞墙/穿墙/碰撞检测/穿过去/穿模/挡住玩家/碰不到/碰撞边界|用一个看不见的形状决定哪里会相撞。|引擎按碰撞体计算重叠和接触，画出来的网格可以更精细。边界过大时会隔空撞墙，高速穿透还要检查物理步长和连续检测。|扩大挡板左侧的碰撞边界，观察小球在哪里停下。|边界外扩|Box Collider|Box Collision · Block|StaticBody3D + CollisionShape3D
trigger|触发器|Trigger|触发区/靠近自动/靠近就/走近/走进去/进入区域/踩到机关/进门触发/经过时/靠近门/走到门口/走进范围|物体进入指定区域时发出事件。|只检测重叠，不需要挡住物体。常区分进入、停留和离开，过滤层级后还应防止多部件重复触发。|让小球进入门前区域时点亮门框，离开后熄灭。|感应范围|Collider · Is Trigger|Trigger Box / Overlap|Area3D
ray|射线检测|Raycast|射线/检测地面/地面检测/检测前方/鼠标点选/视线遮挡/检测脚下/看向哪里/准星指向/点击选中|沿一个方向查询最先碰到什么。|从起点沿方向测试一段有限距离，通常返回碰撞点、距离和法线。它没有宽度，想知道整个角色能否通过应改用形状扫掠。|旋转探测方向，遇到第一块障碍时标出交点。|探测角度|Physics.Raycast|Line Trace By Channel|RayCast3D
bounce|恢复系数|Restitution|反弹/弹力/弹性系数/弹起来/弹跳高度/弹得高/弹几下|控制碰撞后能弹回来多少。|理想情况下它是分离与接近的法向相对速率之比。系数为一半时，竖直反弹高度约为原来的四分之一。实际还受双方材质组合和阈值影响。|相同高度落球，只改变恢复系数，比较第一次反弹的高度。|恢复系数|Physics Material · Bounciness|Physical Material · Restitution|PhysicsMaterial · bounce
friction|摩擦力|Friction|摩擦系数/冰面/打滑/滑很远/滑行距离/刹不住/滑溜/惯性滑行|让沿表面滑动的物体逐渐慢下来。|接触面上的摩擦会阻碍相对滑动，简化模型里大小与法向力和摩擦系数有关。空中速度衰减一般要看阻尼。|用相同初速度推出方块，比较冰面和粗糙地面的停止距离。|动摩擦系数|Physics Material · Dynamic Friction|Physical Material · Friction|PhysicsMaterial · friction
coyote|土狼时间|Coyote Time|郊狼时间/离开平台/踩空/掉下去还能跳/走出平台/晚按跳/悬崖边/边缘还能跳/跳跃宽限|刚走出平台的一小段时间里仍然允许起跳。|记录最后接地时刻，跳跃请求在宽限期内仍可消费这次起跳机会。起跳后立即清除，避免变成额外的空中跳跃。|让小球离开边缘稍后才按跳，扩大宽限时间直到起跳成功。|离地宽限|isGrounded + timestamp|On Walking Off Ledge + Timer|is_on_floor() + Timer
buffer|输入缓冲|Input Buffer|预输入/提前按/按早了/输入缓存/落地前按/按键缓存/提前跳/预先按|把早了一点的操作留到能够执行时。|保存按键意图和过期时间，在下一个合法时刻消费一次。窗口太长会让已经放弃的操作意外触发。土狼时间延长的是离地后的资格。|落地前提前按跳，比较短窗口和长窗口下能否自动起跳。|保留时长|Input Action + timestamp|Enhanced Input + Timer|Input + Timer
# 场景与逻辑
mesh|网格|Mesh|三角面/线框/顶点/多边形/三角形面/模型面数/网格模型/结构线|用顶点、边和面拼出三维表面。|顶点记录位置等信息，索引把它们组成三角形。增加细分可以使轮廓更圆，但贴图不会自动变精细，也不代表碰撞体同步变化。|逐步细分球体线框，比较同一半径下的轮廓。|细分级别|Mesh Filter + Mesh Renderer|Static Mesh|MeshInstance3D
transform|变换|Transform|位移旋转缩放/坐标变换/旋转缩放/本地坐标/局部坐标/世界坐标/绕着转/跟着父物体|用位置、旋转和缩放描述物体放在哪里。|子物体的局部变换与父物体的变换组合得到世界变换。父物体旋转时，带偏移的子物体会绕父原点画弧。|旋转父节点，让金色小块保持固定局部距离绕行。|父级转角|Transform|Scene Component · Transform|Node3D · Transform3D
prefab|预制体|Prefab|预制件/预制物/批量修改/重复使用/一次改全部/一改全改/实例化模板|把一组搭好的物件保存成可复用模板。|场景可以放置多个实例，共享模板的默认设置，个别实例也可覆盖属性。各引擎的继承、覆盖和更新规则不同。|改一次模板的屋顶高度，观察三间小屋同步变化。|模板屋顶高度|Prefab Asset|Blueprint Class（近似）|PackedScene
pool|对象池|Object Pooling|对象复用/反复生成/频繁创建/反复创建/生成销毁/重复利用/复用对象/频繁销毁|把暂时不用的对象收好，下次再取出来。|预建有限对象，用完重置并归还，减少反复分配。需要决定池满时跳过、回收还是扩容，并清掉上次的计时和事件。|循环借用有编号的小球，池空时跳过本次生成。|可用数量|UnityEngine.Pool|Actor Pool（自建）|Node Pool（自建）
fsm|有限状态机|Finite State Machine|状态机/FSM/巡逻追击/巡逻和追/待机切换/切换状态/看到玩家就追/发现玩家|让对象根据条件在有限的行为之间切换。|每个状态有自己的进入、更新和退出逻辑。转换条件决定下一步，在边界用不同的进入与退出阈值可减少来回切换。|目标进入警戒范围后从巡逻切换到追踪，远离再返回。|警戒半径|C# State Pattern / Animator|StateTree / Anim State Machine|Script / AnimationNodeStateMachine
nav|导航网格|Navigation Mesh|navmesh/寻路/绕开障碍/绕过障碍/绕路/自动走/自动找路/自动导航/绕开墙/自己走过去|给角色一张能走的地面地图。|从可通行表面生成相邻多边形，寻路先找连通走廊，再求路径。角色半径会影响窄门通行，移动物体通常还要配合局部避障。|扩大障碍周围的安全距离，让路径拐点向外移动。|通行余量|AI Navigation · NavMeshSurface|Navigation System · Nav Mesh Bounds|NavigationRegion3D
cull|视锥剔除|Frustum Culling|视野外/屏幕外不渲染/相机外/看不到不画/视锥体/视野剔除|跳过完全落在相机视野外的物体。|用包围体测试物体是否在视锥外，减少不必要的绘制。镜头内被墙挡住的对象还需遮挡剔除，停止渲染也不代表逻辑停更。|改变俯视图中的相机朝向，只有视锥内的标记保持高亮。|相机朝向|Camera · Frustum Culling|View Frustum Culling|Camera3D · frustum
audio|空间音频|Spatial Audio|3D音效/立体声定位/声音远近/脚步声方向/左右耳/越远越小/听声辨位/声音方向/声音变小|用方向和距离线索表现声源的位置。|把声源变换到听者坐标，按距离衰减并进行左右声道分配。精确上下定位还需要更多线索。图中声道表仅示意，不播放声音。|让声源从左移到右，观察左右声道和距离衰减。|声源位置|Audio Source · Spatial Blend|Sound Attenuation|AudioStreamPlayer3D
`.trim();
let category;
const terms = [];
for (const row of catalog.split("\n")) {
  if (row.startsWith("# ")) {
    category = row.slice(2);
    continue;
  }
  const [id, zh, en, aliases, summary, detail, example, control, ...engines] =
    row.split("|");
  terms.push({
    id,
    zh,
    en,
    aliases: aliases.split("/"),
    summary,
    detail,
    example,
    control,
    engines,
    category,
  });
}
if (typeof module !== "undefined") module.exports = terms;
