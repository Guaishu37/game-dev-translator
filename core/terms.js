// Each category starts with #. See README for the column order.
const catalog = `
# 光照与阴影
volume|体积光|Volumetric Lighting|丁达尔效应/耶稣光/上帝光/光柱/光束/看见光路/光线穿过/一束光/一缕缕光|雾气里的光也有了形状。|光被空气中的微粒散射到眼睛里，遮挡物把亮雾切成一束束。雾太浓会遮住远景，屏幕空间光束在光源出画时还可能消失。|让光穿过树林，增加雾的散射，保留树干的暗部。|散射强度|HDRP · Volumetric Fog|Volumetric Fog|WorldEnvironment · Volumetric Fog
sun|平行光|Directional Light|太阳光/日光/月光/斜阳/夕阳照/阳光照|像太阳一样从同一方向照遍场景。|把遥远光源近似成方向相同的光线。旋转光源会改变阴影朝向，平移通常没有作用，靠近光源也不会更亮。|从左上方打主光，转动方向让影子拉长。|太阳高度|Directional Light|Directional Light|DirectionalLight3D
point|点光源|Point Light|点光/火把/灯泡/照亮周围/照亮墙/照亮了墙/照亮地面/照亮旁边/周围也亮/照到墙|从一点向四周照，近亮远暗。|适合模拟灯泡。距离衰减决定亮度变化，范围决定参与计算的区域。发光材质的光晕未必会照亮旁边的物体。|在灯旁放一盏暖光，调范围直到附近的墙泛黄，远处仍暗。|照射范围|Light · Point|Point Light|OmniLight3D
spot|聚光灯|Spot Light|手电筒/探照灯/锥形光/舞台灯/扇形光|只照亮一个锥形区域。|由位置、方向、锥角和衰减限定照射区域。外锥角控制覆盖宽度，边缘能否柔和过渡取决于衰减设置。空气中看见光路还需要散射。|灯头位置不动，扩大锥角让地面亮斑变宽。|锥角|Light · Spot|Spot Light|SpotLight3D
shadow|软阴影|Soft Shadows|柔和阴影/影子边缘/阴影边缘/影子柔和/阴影柔和/软影|影子边缘从暗到亮逐渐过渡。|有面积的光源会在遮挡物后形成半影。实时渲染常用多次采样近似软边，模糊过大时接地处看起来会悬浮。|保持物体脚下的接触感，只让远端影子更柔和。|半影宽度|Light · Soft Shadows|Source Radius / Angle|Light3D · Shadow Blur
ao|环境光遮蔽|Ambient Occlusion|AO/SSAO/环境遮蔽/缝隙变暗/墙角暗/角落更暗/脚底发飘|让角落和接缝自然地压暗。|根据附近几何体遮住环境光的程度，估算局部应变暗多少。屏幕空间版本只能看见画面已有的信息，半径太大会出现黑边。|加强石块接触地面的暗部，别让整块石头变黑。|遮蔽强度|URP · SSAO|Post Process · Ambient Occlusion|Environment · SSAO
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
trail|拖尾|Trail|拖影/拖出/尾迹/光带/轨迹特效/划过的光/一道光痕/长长的尾巴/流光/身后一条/留下一道/带尾巴|沿物体走过的路线留下一条逐渐消失的带子。|把最近一段时间的位置连成带状网格，越旧越窄越透明。采样太稀时拐角会变成折线，瞬移时应重置历史。分身残像还需复制姿态。|给移动光点留蓝紫色尾迹，停止移动后尾迹逐渐收短。|保留时长|Trail Renderer|Niagara · Ribbon Renderer|RibbonTrailMesh / Particle Trails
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
# 光照与阴影
ambient|环境光|Ambient Light|环境亮度/整体补光/暗部太黑/阴面全黑|从四面八方给暗面留一点亮度。|简单环境光用一个底色近似周围来光。强度过高会冲淡明暗关系，也不能表现附近红墙的局部反弹。|抬高石球背光侧的亮度，保留主光方向。|环境亮度|Environment Lighting|Sky Light|Environment · Ambient Light
area|面光源|Area Light|矩形灯/柔光箱/柔光灯/长条灯箱|像一扇亮窗，有实际的发光面积。|光从表面上不同位置射出，遮挡边缘会产生半影。只改变亮度无法替代面积，实时阴影支持取决于管线。|扩大灯面，观察物体背后的影子如何变软。|灯面宽度|HDRP · Area Light|Rect Light|烘焙发光面 / 多灯近似
temperature|色温|Color Temperature|灯光偏黄/偏冷的光/暖黄灯光/冷白光/暖光灯|用开尔文值描述光的冷暖倾向。|较低色温偏橙，较高色温偏蓝。相机白平衡也会改变观感，比较灯具时先锁定白平衡和曝光。|让同一个白球从烛光下的暖黄变为天光下的冷蓝。|色温|Light · Color Temperature|Light · Temperature|Light3D · light_temperature
falloff|光照衰减|Light Attenuation|光衰/越远越暗/距离衰减/灯光范围|描述离开光源后，照度随距离如何变化。|理想点光源在相同入射角下遵循距离平方反比。引擎还会在作用距离附近淡出，避免形成突兀边界。|把白球移离灯泡，观察受光量和距离的关系。|光源距离|Light · Range|Attenuation Radius|OmniLight3D · Attenuation
cookie|灯光投影纹理|Light Cookie|光斑图案/树叶投影/百叶窗光影/斑驳光影|把一张图案投进光束里。|光照计算用投影纹理调制亮度，可以模拟窗格和树叶。图案本身不会形成真实遮挡几何，也不会自动跟随物体变形。|改变投影条纹的宽度，在地板上投出百叶窗光斑。|条纹间距|Light Cookie|Light Function|Light3D · Projector
probe|光照探针|Light Probe|动态物体补光/探针采样/移动角色忽明忽暗|在空间中采样光照，让移动物体也能获得间接光。|预先在多个位置记录入射光信息，运行时按物体所在位置插值。墙两边亮度差很大时，探针放置不当容易漏光。|移动白球，让它逐渐从冷色探针过渡到暖色探针。|采样位置|Light Probes / APV|Volumetric Lightmap|LightmapGI · Probes
reflectionprobe|反射探针|Reflection Probe|反射球/环境倒影/环境反射探针/反射捕获|从固定位置记录四周景色，供附近表面反射。|常把六个方向捕获为立方体贴图。离采样点太远时视差会错位，实时更新探针也可能很昂贵。|让金属球在两个房间之间移动，切换反射环境。|环境混合|Reflection Probe|Sphere Reflection Capture|ReflectionProbe
cascade|级联阴影|Cascaded Shadow Maps|CSM/阴影分级/远处阴影模糊/级联分割|给近景和远景分配不同精度的阴影。|沿相机深度把可见范围分段，每段单独生成阴影贴图。近端分得越细，远端能用的分辨率就越紧张。|移动第一道分界线，比较相同数量的阴影采样格如何分布。|第一段范围|URP · Cascade Splits|Directional Light · Cascades|DirectionalLight3D · Split
bias|阴影偏移|Shadow Bias|阴影痤疮/阴影漂浮/自阴影条纹/影子脱离|让阴影比较时留一点深度余量。|余量太小，表面可能把自己误判成遮挡物。太大时接触处又会漏光，看起来像物体离开了地面。|逐步去掉球面上的伪条纹，在球底出现亮缝前停下。|深度偏移|Light · Bias|Shadow Bias|Light3D · shadow_bias
fog|距离雾|Distance Fog|空气透视/大气透视/远山发白/远处发白/远景变淡/越远越朦胧|让远处景物逐渐融入空气的颜色。|根据到相机的距离计算透射率，把表面颜色混向雾色。它可以拉开空间层次，通常无法单独产生局部可见的光束。|近树保持深色，远山随雾浓度增加而淡去。|雾密度|Lighting · Fog|Exponential Height Fog|Environment · Fog
heightfog|高度雾|Height Fog|贴地雾/低空雾/山谷有雾/地面一层雾/山腰的雾|让雾的浓度随海拔变化。|按世界高度分布介质，低处可积聚更多雾。要使雾沿地形表面起伏，还需局部体积或采样地形高度。|逐渐抬升谷底的雾层，让山顶仍然露在外面。|雾层高度|HDRP · Fog Base Height|Exponential Height Fog|Environment · Fog Height
sky|天空盒|Skybox|天空球/天空背景/换天空/天空贴图|把远处的天空画成转头可见的背景。|用视线方向采样天空纹理或程序天空，通常忽略相机平移。要让背景影响物体亮度，还需要把天空纳入环境光照。|水平转动视角，观察星空相对地平线的变化。|天空旋转|Skybox Material|Sky Atmosphere / Sky Dome|Environment · Sky
# 材质与渲染
pbr|基于物理的渲染|Physically Based Rendering|PBR/物理材质渲染/真实感材质|用光和表面的物理规律约束材质外观。|根据粗糙度、金属度等参数分配漫反射和镜面反射能量。照明环境不同，同一份材质也会显得不同。|在同一束光下对比陶瓷、磨砂金属和抛光金属。|光源方位|Lit Shader|Default Lit|StandardMaterial3D
albedo|基础色|Base Color|Albedo/固有色/底色贴图/漫反射贴图|描述表面本来的颜色，不把场景光影画进去。|非金属常把基础色用于漫反射，金属工作流会用它给反射染色。如果贴图里已经画了阴影，换光时会出现双重阴影。|固定光源，把球的底色从紫色换到金色，观察白色高光。|底色色相|Base Map|Base Color|Albedo
specular|镜面高光|Specular Highlight|反光亮点/白色高光/镜面亮斑/高光跟着|光源在表面形成的方向性亮斑。|视线、入射方向和法线共同决定亮斑位置。粗糙度控制扩散程度，物体转动时画在底色上的白点不会像真实高光那样移动。|移动灯光，看亮点沿球面滑过。|入射方向|Lit · Specular Highlights|Specular|Material · Specular
sss|次表面散射|Subsurface Scattering|SSS/皮肤透光/耳朵透红/蜡的质感/玉石透光/树叶透光|光进入材料后，在附近另一个位置透出。|散射使皮肤、玉石或蜡的明暗交界变柔和。薄叶背光也可以用透射近似，透明度无法直接表现材料内部的扩散。|让逆光下的薄边透出一圈暖红，厚的中心仍然偏暗。|散射距离|HDRP · Subsurface Scattering|Subsurface Profile|Material · Subsurf Scatter
coat|清漆层|Clear Coat|车漆/清漆/亮漆/上釉|在底层材质外再加一层光滑反射。|表层与底层拥有各自的高光宽度，像车漆上覆盖的透明薄层。简单把底层变光滑会一起抹去底层的粗糙感。|保留宽而暗的底层高光，再叠一道锐利的亮斑。|涂层强度|URP · Complex Lit|Clear Coat|Material · Clearcoat
aniso|各向异性反射|Anisotropic Reflection|拉丝金属/头发高光/条状高光/各向异性高光|让高光沿某个表面方向拉长。|不同切线方向的粗糙度不同，产生丝绸、拉丝钢或发丝常见的长条亮斑。切线不连续时方向可能突然翻转。|让圆形高光沿水平方向拉伸，保持球形不变。|方向差异|HDRP · Anisotropy|Anisotropy|Material · Anisotropy
refraction|折射|Refraction|玻璃扭曲/水下扭曲/水面扭曲/透过玻璃/热浪扭曲|光穿过介质边界时改变传播方向。|折射率和入射角决定光线的弯折。游戏中常用法线偏移背景采样坐标来近似，屏幕边缘可能缺失背景信息。|让玻璃球内部的方格偏移，球外的线条保持不动。|折射偏移|HDRP · Refraction|Refraction|Material · Refraction
alpha|透明混合|Alpha Blending|半透明/透明度/渐隐渐现/半透明混合|把前景颜色按透明程度混到背景上。|最常见的混合用源透明度在前景与背景之间插值。多个透明层的绘制顺序会影响结果，大面积叠加还会重复着色。|把实心水晶逐渐变成能看见背景方格的玻璃。|不透明度|Surface Type · Transparent|Translucent|Transparency · Alpha
clip|透明度裁剪|Alpha Clipping|镂空贴图/透明裁剪/透明测试/树叶抠图/抠掉背景|低于阈值的像素直接不画。|保留下来的片元通常按不透明表面处理，适合叶片和铁丝网。边界只有保留和舍弃两种结果，远看容易出现闪烁。|提高裁剪阈值，让叶片边缘逐渐缩小，内部保持实色。|裁剪阈值|Alpha Clipping|Masked · Clip Value|Alpha Scissor
displace|顶点位移|Vertex Displacement|顶点偏移/真实凹凸/改变轮廓/顶点动画/地形起伏|在渲染前移动顶点，改变真实可见轮廓。|可用高度贴图或函数修改顶点位置。网格太稀会出现折线，渲染中的位移通常不会自动更新物理碰撞和剔除边界。|提高地形波峰，观察轮廓线随网格一起隆起。|高度倍率|Shader Graph · Vertex Position|World Position Offset|Spatial Shader · VERTEX
decal|贴花|Decal|地面印记/脚印/墙上涂鸦/弹痕贴图/贴纸投影|把局部图案投到已有表面上。|在指定投影区域修改颜色、法线等属性，无需重做整张贴图。投影过深时也可能误投到背后的物体。|让地上的脚印逐步延伸，保留石板原有的接缝。|足迹数量|Decal Projector|Decal Actor|Decal
toon|卡通着色|Cel Shading|赛璐璐/二次元渲染/色阶阴影/三渲二/Toon Shading|把连续明暗切分成清晰的色块。|对受光值分段，或查询一张色阶纹理。段数越少，明暗边界越突出。描边通常要另做一层处理。|把球面从两段明暗逐步过渡到多层色阶。|明暗层数|Shader Graph · Step|Material · Ramp|Diffuse Mode · Toon
outline|轮廓描边|Outline|黑色描边/高亮外框/物品描边/黑边线/选中边框|在物体外沿画出一条可辨识的线。|可以扩张背面几何，也可以检测屏幕深度或法线的变化。前者有世界尺度，后者更容易保持固定像素宽度。|把可拾取物的轮廓加粗，保持内部材质不变。|线条宽度|Renderer Feature / Shader|Custom Depth + Post Process|Next Pass / Inverted Hull
mip|多级渐远纹理|Mipmapping|MipMap/多级纹理/远处贴图闪烁/纹理层级|为同一纹理准备多张缩小版本。|根据一个屏幕像素覆盖的纹理面积选择合适级别，减轻远处的闪烁。预过滤会占用额外存储，选择过粗会模糊细节。|切换远处方格的预过滤等级，观察高频图案逐渐合并。|采样层级|Generate Mipmaps|Mip Gen Settings|Import · Mipmaps
# 镜头与后期
exposure|自动曝光|Auto Exposure|眼睛适应/视觉适应/暗适应/明适应/先白一下/慢慢看清/室内走到室外/忽明忽暗/eye adaptation|根据场景亮度逐渐调节画面曝光。|测量亮度后确定目标曝光，再随时间靠近目标。适应速度控制从刺眼到看清需要多久。范围太宽时，亮物进出画面会引起亮度抽动。|走出暗室后先过曝，随后逐渐恢复山谷的细节。|适应速度|HDRP · Exposure · Automatic|Auto Exposure · Speed Up / Down|CameraAttributes · Auto Exposure
tonemap|色调映射|Tone Mapping|tonemapping/过曝细节/高光压缩/保留亮部|把高动态范围的亮度压到显示器能表现的范围。|映射曲线决定高光是突然截白，还是逐渐变亮并保留层次。它与调整曝光配合使用，输入已经截断时无法恢复原始细节。|让亮云的边缘从整片纯白过渡到能看出多层亮度。|高光压缩|Volume · Tonemapping|Post Process · Film|Environment · Tonemap
whitebalance|白平衡|White Balance|白色偏黄/校正偏色/白色偏蓝/消除色偏|让带有环境色的白色物体看起来更接近中性。|通过调整颜色通道补偿光源偏色。改变它会影响整个画面，在混合光源下不一定能让所有区域同时中性。|逐渐抵消山谷的橘色偏色，让白云恢复中性。|偏色补偿|Volume · White Balance|Color Grading · White Balance|Adjustments / Shader
chroma|色差|Chromatic Aberration|色散/彩色重影/红蓝分离/边缘彩边/红绿蓝分离|让红绿蓝通道在边缘稍微错位。|模拟不同波长成像位置的差异。用不同偏移采样颜色，通常越到边缘越强，过度使用会使文字难读。|让画面两侧的白色线条出现红蓝彩边，中心保持重合。|通道偏移|Volume · Chromatic Aberration|Post Process · Chromatic Aberration|Screen Texture Shader
grain|胶片颗粒|Film Grain|噪点/胶片感/颗粒感/老电影颗粒|给画面加一层细小亮度变化。|在画面上叠加变化的噪声以模拟胶片质感。颗粒过大或变化过快容易闪烁，也会增加视频压缩难度。|在山谷的平坦天空添加轻微颗粒。|颗粒强度|Volume · Film Grain|Film Grain|CanvasItem Shader · Noise
lens|镜头光斑|Lens Flare|镜头眩光/镜头炫光/光斑串/对着太阳有光圈|让亮光在镜头里形成一串反射光斑。|真实镜片会产生内部反射，游戏常沿光源到屏幕中心的连线布置亮斑。应考虑遮挡，避免光源藏起来后仍穿墙可见。|移动太阳，让多个彩色光斑沿经过画面中心的直线移动。|鬼影亮度|Lens Flare (SRP)|Lens Flare|Screen Shader + Visibility
barrel|桶形畸变|Barrel Distortion|鱼眼/猫眼效果/画面鼓起/直线弯曲|让画面像隔着凸起的镜片。|根据离中心的距离重新映射采样坐标，边缘的直线会向外弯曲。普通透视广角仍会把直线投成直线。|从规整网格过渡到鱼眼般的弧形网格。|径向畸变|Lens Distortion|Post Process Material|Screen Texture UV
ortho|正交投影|Orthographic Projection|正交相机/等距视角/远近一样大/没有透视|让同样大小的物体不随距离缩小。|平行投影保留平行线，适合地图和建造视图。相机远近通常不决定画面缩放，需要调整正交范围。|逐渐去掉纵深缩放，使远处石柱和近处一样高。|正交混合示意|Camera · Orthographic|Projection Mode · Orthographic|Camera3D · Orthogonal
clipplane|裁剪面|Clipping Plane|近裁面/远裁面/镜头切掉/靠太近消失/远处突然消失|规定相机前方哪一段距离会被绘制。|近面以前和远面以后的几何会被裁去。过小的近面可能影响深度精度，具体与深度缓冲约定有关。|把近面往前推，让最近的石柱依次消失。|近裁剪距离|Camera · Clipping Planes|Near Clip Plane|Camera3D · near / far
follow|相机阻尼|Camera Damping|镜头跟随/镜头慢半拍/跟随延迟/镜头缓缓跟上/相机滞后/镜头跟着|让镜头平滑追上目标，过滤细小抖动。|每次更新只消除一部分误差，按时间步计算可减轻帧率差异。阻尼过强时角色急转会跑出画面。|让青色相机中心略晚于金色角色到达拐点。|跟随时间|Cinemachine · Damping|Spring Arm · Camera Lag|Camera2D · Position Smoothing
deadzone|镜头死区|Camera Dead Zone|画面中间不动/走到边缘才滚动/安全框跟随|角色在框内小幅移动时，镜头保持不动。|当目标越过框边，镜头才补足越界距离。死区决定何时开始跟随，阻尼决定开始之后跟得有多快。|扩大中央框，让角色走更远才带动镜头。|死区宽度|Cinemachine · Dead Zone|Camera Blueprint · Bounds|Camera2D · Drag Margins
lead|镜头前瞻|Camera Lookahead|镜头提前/前方多看一点/看得更远/镜头偏向前方|在运动方向上给角色预留更多视野。|根据速度或朝向偏移取景中心。速度变化最好先平滑，避免左右急转时相机猛跳。|给向右移动的小球留出更大的前方空间。|前瞻距离|Cinemachine · Lookahead|Spring Arm · Target Offset|Camera2D · offset + velocity
dolly|推拉变焦|Dolly Zoom|希区柯克变焦/滑动变焦/背景拉伸/主体大小不变|主体大小保持稳定，背景却像在拉伸。|让相机移动时反向调整焦距，保持主体投影大小。前后景与相机的距离比例改变，空间压缩感就会变化。|固定近处水晶在取景框中的高度，让后面的山逐渐变大。|机位与焦距联动|Camera Transform + Focal Length|Cine Camera + Sequencer|Camera3D + FOV
aa|抗锯齿|Anti-Aliasing|反锯齿/边缘锯齿/狗牙/锯齿感|减轻斜线和轮廓上的阶梯感。|可以多次采样像素覆盖率，也可以在后期或跨帧重建边缘。这里演示覆盖率，时间抗锯齿另有运动拖影风险。|逐步增加斜线的子像素采样，观察边缘如何变平滑。|子像素采样|MSAA / FXAA / TAA|Anti-Aliasing Method|Viewport · MSAA
# 骨骼与动画
retarget|动画重定向|Animation Retargeting|动作复用/动作迁移/共用动作/不同身高同一动作/动作重定向|让体型不同的角色复用同一段动作。|把源骨架的关节映射到目标骨架，再依据参考姿势和比例转移动作。只复制旋转时手脚落点容易偏移，需要额外校正。|把同样的抬手角度传给长臂模型，比较两只手的最终位置。|目标骨长|Humanoid Avatar|IK Retargeter|BoneMap + SkeletonProfile
pole|弯曲方向提示|Pole Vector|肘部翻转/膝盖朝向/膝盖反折/肘部朝向/极向量|指定 IK 的肘或膝往哪一侧弯。|固定肩膀和手腕仍能绕两者连线旋转手肘。提示点用于选择弯曲平面，接近共线时可能突然翻转。|保持两个端点固定，观察肘部绕肩腕轴转动的正面投影。|弯曲平面|Two Bone IK · Hint|Joint Target Location|SkeletonModifier3D · 自定义约束
limit|关节限位|Joint Limits|限制角度/关节不能反折/手臂扭过头/关节角度限制|限制一节骨头允许旋转的范围。|常在局部坐标中区分摆动和扭转角。达到极限后末端可能够不到目标，不能同时假设目标必达。|逐步放宽手肘角度上限，比较实际前臂与金色目标。|最大弯曲角|Configurable Joint · Limits|Control Rig · Limits|Generic6DOFJoint3D
additive|叠加动画|Additive Animation|叠加动作/呼吸起伏/边走边呼吸/叠加呼吸|在已有动作上再加一层姿势变化。|先计算相对参考姿势的增量，再按权重叠加到基础动作。参考姿势不一致可能引起关节偏转。|保留身体摆动，逐渐增加肩膀呼吸起伏。|增量权重|Animator Layer · Additive|Apply Additive|AnimationNodeAdd2
mask|骨骼遮罩|Bone Mask|上半身动画/上下半身分开/边跑边挥手/局部动作/骨骼蒙版|只让选中的骨骼受某层动作影响。|按骨骼选择或加权混合动画通道。上半身可以做招手动作，下半身继续走路。脊柱交界处要检查姿态是否断开。|让高亮范围从手臂扩大到躯干，腿继续迈步。|遮罩范围|Avatar Mask|Layered Blend per Bone|AnimationTree · Filter
event|动画事件|Animation Event|动画通知/脚落地响/脚步同步/动作触发音效/落脚播放|在动画播放到某一时刻时触发逻辑。|把标记放在脚底接地等关键时刻，由播放器发出回调。循环、跳帧和多层混合都可能影响触发次数，需要检查重复播放。|移动黄色事件点，让声音提示圈与脚落地的时刻重合。|触发时刻|Animation Event|Anim Notify|Call Method Track
crossfade|动作交叉淡化|Animation Crossfade|动作硬切/动作平滑切换/动画淡入/过渡时间|在一段时间内让旧动作退出，新动作接管。|两个片段同时采样，一个权重下降，另一个上升。时间过长时输入显得迟钝，过短时姿势会跳变。|让手臂从下垂过渡到抬起，观察混合时间带来的差别。|过渡时长|Animator.CrossFade|State Transition · Duration|AnimationPlayer · blend
sync|步态相位同步|Gait Phase Sync|脚步错位/步频同步/左右脚错乱/走跑同步|让走和跑在混合时用同一只脚着地。|把关键接触点标为相同相位，再对不同长度的循环重映射时间。相位对齐后仍需匹配移动速度和步幅。|让两条腿的脚尖从错开半拍变成同时落地。|相位校正|Animator · Cycle Offset|Sync Groups / Sync Markers|BlendSpace · Sync + 时序控制
anticipation|预备动作|Anticipation|起跳前下蹲/动作前摇/蓄力动作/起跳蓄力/动作预备|在主要动作之前先做一个准备姿势。|轻微反方向运动给观众时间预判，也让后续动作更有力量感。若准备阶段阻塞操作，需要与输入响应一起测试。|起跳前先压低重心，再伸展双腿。|下蹲深度|Animation Clip · Keys|Animation Sequence|AnimationPlayer
overlap|跟随动作|Follow Through|惯性摆动/头发跟着晃/尾巴摆动/衣摆惯性/动作余韵|主体停下后，柔软部位继续运动一小段。|末端具有惯性和阻尼，会滞后于根部，必要时再加约束。依次延迟的关键帧也能模拟这种层次。|让尾巴越靠近末端越晚改变方向。|末端延迟|Animation Rigging · Damped Transform|AnimDynamics|SpringBoneSimulator3D
ragdoll|布娃娃物理|Ragdoll|布娃娃系统/身体软倒/物理倒地/瘫倒|用关节相连的物理刚体接管骨架。|给主要骨段配置碰撞形状、质量和关节限制，受重力与接触影响。图中只示意动画姿势向松弛姿势过渡，实际需要物理解算。|让直立姿势逐渐交给松弛的关节，观察各段朝向。|物理混合权重|Ragdoll Wizard|Physics Asset · Simulate Physics|PhysicalBoneSimulator3D
socket|挂点|Socket|装备跟手/帽子跟头/挂在手上/手持道具/道具跟随|给骨骼附加一个随动作移动的局部坐标系。|道具绑定在挂点下，继承骨骼变换，再叠加相对偏移。道具原点或轴向不一致时，应校正局部变换。|让发光小灯跟着手腕移动，调整灯柄相对手的位置。|局部偏移|Bone Transform + Child|Skeletal Mesh Socket|BoneAttachment3D
lookat|注视约束|Look At Constraint|眼神跟随/头看向/转头看/视线跟着/看着玩家|让头部或眼睛朝向指定目标。|将骨骼的前向轴对准目标方向，再限制最大偏转并按权重混合。模型的局部正前方设置错误会让头看向侧面。|目标上下移动时，逐渐增加头部跟看的幅度。|注视权重|Multi-Aim Constraint|AnimGraph · Look At|LookAtModifier3D
footlock|锁脚|Foot Locking|脚钉住/脚底固定/支撑脚滑/脚掌滑动/锁足|在脚掌支撑身体时暂时固定它的世界位置。|接地时保存目标点，支撑期间用 IK 维持落点，抬脚前平滑释放。锁定太久会把腿拉到过伸。|让髋部横移，比较支撑脚在有无锁定时的位移。|锁定权重|Animation Rigging + 接地状态|Foot Placement / Control Rig|SkeletonModifier3D + 接地状态
# 特效与反馈
burst|粒子爆发|Particle Burst|瞬间喷出/一下炸开/一次喷出/爆发粒子|在指定时刻一次生成一批粒子。|与每秒持续发射不同，一次爆发会把开销集中到某一帧。大量粒子同帧出生时可随机化寿命，避免一起消失。|一次向四周放出光点，改变同一批的数量。|单次数量|Emission · Bursts|Spawn Burst Instantaneous|Particles · One Shot + Explosiveness
lifetime|粒子寿命|Particle Lifetime|粒子活多久/火星消失/存活时间/粒子存留|一颗粒子从出生到回收的时间。|速度固定时，寿命越长，粒子飞得越远。稳定发射下，存活量约为每秒生成量乘平均寿命，受容量上限限制。|固定喷射速度，延长寿命使火星能飞得更远。|寿命|Start Lifetime|Initialize Particle · Lifetime|GPUParticles3D · Lifetime
cone|锥形发射|Cone Emission|扇形喷射/喷泉角度/喷射范围/向上喷发|把初速度分布在一个方向锥内。|锥口越宽，粒子飞行方向越分散。方向分布和出生位置是两个参数，想从整个圆盘喷出还需要调整发射面。|从细直水柱逐渐展开成扇形喷泉。|发射角|Shape · Cone|Add Velocity in Cone|ParticleProcessMaterial · Spread
turbulence|湍流|Turbulence|烟雾翻滚/风吹乱/乱流/风中飘动|让附近粒子受到连续变化的局部扰动。|从随空间和时间变化的向量场采样速度或力。比每帧独立随机抖动更容易形成连贯的卷曲，也会增加采样开销。|让直线上升的烟点逐渐形成弯曲的涡。|扰动强度|Particle System · Noise|Curl Noise Force|ParticleProcessMaterial · Turbulence
attractor|粒子吸引器|Particle Attractor|吸入中心/吸向角色/汇聚光点/吸到一起/粒子聚拢|让粒子的运动趋向一个目标。|按到目标的方向施加作用力，或按进度直接收拢位置。力太强又缺乏阻尼时，粒子会越过目标来回振荡。|把散落的星点吸向中间的宝石。|聚拢程度|Particle System Force Field|Point Attraction Force|GPUParticlesAttractor3D
flipbook|序列帧贴图|Flipbook|序列帧动画/图集动画/逐格播放/精灵表|按时间在一张图集里依次显示不同小格。|用帧序号计算 UV 偏移来切换图案，常用于烟雾和水花。相邻格需要留边，避免过滤时串色。|改变播放速度，比较右边的图案与左侧高亮帧。|播放速度|Texture Sheet Animation|SubUV Animation|AnimatedSprite2D / Particles Anim
billboard|公告板|Billboard|永远面向镜头/总是朝向相机/纸片树/面向摄像机|让一张平面始终或部分朝向相机。|按相机方向重建平面朝向，可以锁定竖轴。适合小型特效和远景，多个角度观察时会缺少真实厚度。|旋转观察方向，比较固定平面和面向镜头的平面。|观察角度|Billboard Renderer / Shader|Billboard Component|Material · Billboard Mode
shockwave|冲击波|Shockwave|扩散波纹/圆环扩散/向外扩散/震荡波/水波扩散|从接触点向外传播一圈短暂变化。|按像素到中心的距离定义环带，让半径随时间增加，可叠加亮度或扭曲背景。视觉范围与逻辑判定需要分别设置。|让落点扩出一圈逐渐变淡的蓝光。|环带厚度|Shader Graph · Distance|Material · Radial Gradient|CanvasItem · distance
afterimage|姿态残像|Afterimage|残影/分身残影/多个分身/重重身影/人物残像/残像|在旧位置短暂保留物体的轮廓或姿势。|按间隔记录变换和姿态，逐个淡出。拖尾保留轨迹带，残像保留离散形状，带骨骼的网格快照更耗内存。|移动水晶，身后保留逐渐变淡的完整副本。|副本数量|SkinnedMeshRenderer.BakeMesh|Pose Snapshot / Mesh Copies|MeshInstance3D 快照
impact|冲击帧|Impact Frame|黑白闪帧/反色一帧/高对比闪帧|在动作关键瞬间插入风格化的短画面。|通过高反差、剪影或线条强调冲击，不一定需要暂停时间。高频闪烁会带来不适，示意图仅手动调节。|把接触瞬间的水晶轮廓逐渐变成高对比剪影。|剪影对比|Full Screen Pass|Post Process Material|CanvasLayer + Shader
# 物理与交互
impulse|瞬时冲量|Impulse|瞬间推力/弹飞出去/击退/被撞飞/推一下|一次性改变物体的动量。|忽略其他作用时，速度变化等于冲量除以质量。同一冲量作用在更重的物体上，速度改变量更小。|给轻球和重球相同冲量，比较它们在同一时刻走了多远。|冲量大小|ForceMode.Impulse|Add Impulse|apply_central_impulse
drag|线性阻尼|Linear Damping|空气阻力/水中阻力/速度衰减/空中减速|让物体在没有接触时也逐渐减速。|常按速度施加反向作用或直接衰减速度。阻尼影响自由运动，接触摩擦只在表面接触时出现。|让小球在空中滑行，提高阻尼缩短滑行距离。|阻尼系数|Rigidbody · Linear Damping|Linear Damping|RigidBody3D · linear_damp
spring|弹簧约束|Spring Constraint|弹簧/来回晃动/弹性连接/橡皮筋|把偏离目标位置的物体拉回去。|简化弹簧的恢复力与偏移量成比例，阻尼会消耗振动能量。刚度相对时间步过大时数值模拟可能不稳定。|固定左端，改变阻尼让小球从反复振荡变成平稳停下。|振动阻尼|Spring Joint|Physics Constraint · Drive|DampedSpringJoint2D
hinge|铰链关节|Hinge Joint|铰链/门轴/围绕轴转/摆锤|限制物体绕一条轴旋转。|关节锚点固定连接位置，角度限制规定活动范围，还可用马达驱动。轴放错会使门绕中心打转。|固定门的一侧，观察门板绕边缘能打开多大角度。|开启角|Hinge Joint|Physics Constraint · Angular Limits|HingeJoint3D
ccd|连续碰撞检测|Continuous Collision Detection|CCD/高速穿透/速度快穿墙/穿过薄墙/隧穿|检查物体在两帧之间扫过的路径。|离散检测可能只看到障碍两侧的位置。连续检测可估计首次接触时刻，成本更高且受形状和引擎模式限制。|放大每步位移，对比离散采样与连续扫掠能否发现薄墙。|每步位移|Collision Detection Mode|Use CCD|RigidBody3D · continuous_cd
layers|碰撞层|Collision Layers|碰撞过滤/互相穿过/只碰地面/碰撞通道|按对象所属的组筛选接触或查询。|对象先声明自己属于哪些层，再用矩阵、掩码或响应表决定检测谁。射线查询可能另有过滤设置。|切换允许检测的层，让路径只在同色障碍处停止。|选中层|Layer Collision Matrix|Collision Channels|Collision Layer / Mask
sweep|形状扫掠|Shape Cast|球形检测/球体投射/胶囊检测/有宽度的射线|沿一条路径移动有体积的形状来检测碰撞。|中心射线可以穿过窄缝，但角色有宽度。扫掠能找出首次接触位置，起点已经重叠时需检查具体接口的处理方式。|逐渐增大球半径，观察球什么时候绕不过狭窄的缺口。|检测半径|Physics.SphereCast|Sphere Trace|ShapeCast3D
slope|最大爬坡角|Slope Limit|爬坡限制/坡太陡/上不去坡/斜坡滑下|规定角色能把多陡的斜面当作地面。|比较地面法线与向上方向的夹角，超过阈值后按墙或滑坡处理。拒绝攀爬和主动下滑是两套行为。|固定斜坡，抬高允许角度直到斜面变成绿色。|允许坡角|CharacterController · Slope Limit|Walkable Floor Angle|CharacterBody3D · floor_max_angle
step|台阶高度|Step Offset|小台阶卡住/自动跨过/过门槛/迈过台阶|让角色跨过矮障碍而无需跳跃。|控制器检查向上、向前和落脚空间，限制能跨越的高差。数值过大会让角色突然爬上不该上的高台。|提高可跨高度，让角色从撞上门槛变为顺利通过。|最大跨高|CharacterController · Step Offset|Max Step Height|CharacterBody3D + 自定义检测
jump|可变跳高|Variable Jump Height|长按跳得高/短按小跳/大跳小跳/按多久跳多高|用按键持续时间控制跳跃高度。|松开时提前削减上升速度，或在按住期间降低上升重力。需要限制最长时间，保证关卡有明确的最大可达高度。|保持起跳初速不变，延迟松键让轨迹更高。|按住时长|Input Action + Velocity|Character · Jump Max Hold Time|CharacterBody2D · velocity
# 场景与逻辑
instance|GPU 实例化|GPU Instancing|批量渲染/几千棵树/大量相同模型/实例绘制|用较少的绘制命令画出许多相似物体。|共享网格和材质，把位置等差异作为每个实例的数据传入。过大的批次会影响精细剔除，减少命令也不会减少所有像素开销。|保持树木数量不变，把更多树并入同一次绘制。|每批数量|GPU Instancing|Instanced Static Mesh|MultiMeshInstance3D
draw|绘制调用|Draw Call|Drawcall/绘制批次/渲染批次/绘制次数|一条要求图形接口绘制一组几何的命令。|一个物体可能因多材质或多遍渲染产生多次调用。合批可以减少提交成本，实际瓶颈仍需结合 CPU 与 GPU 时间判断。|让每种颜色代表一次独立提交，增加材质分组看命令数。|分组数量|Frame Debugger|Stat RHI|Rendering · Draw Calls
overdraw|过度绘制|Overdraw|重复绘制/透明层太多/像素重复渲染/特效掉帧|同一个像素在一帧里被反复绘制。|多层透明特效容易让同一区域重复着色和混合。缩小空白区域或减少重叠层有时比减少物体数量更有效。|叠加半透明圆片，亮处表示覆盖次数多。|叠加层数|Scene View · Overdraw|Shader Complexity|Debug Draw · Overdraw
occlusion|遮挡剔除|Occlusion Culling|墙后不渲染/被挡住不画/遮挡裁剪|跳过视野内被前方物体完全挡住的对象。|根据深度或预计算可见性判断是否值得绘制。细小或移动的遮挡物效果有限，保守判断通常宁可多画一点。|改变墙的宽度，俯视图中暗区内的点被遮挡。|墙体宽度|Occlusion Culling|Occlusion Queries|OccluderInstance3D
stream|场景流送|Level Streaming|分块加载/无缝加载/地图流送/边走边加载/大地图加载|玩家接近时载入下一片区域，离开后卸载远处资源。|根据位置和预算决定哪些分块常驻，提前预取能减少等待。过小的范围会在快速移动时露出空白。|沿地图移动玩家，扩大周围常驻的分块范围。|加载半径|Additive Scenes / Addressables|World Partition|ResourceLoader · Threaded Loading
budget|帧时间预算|Frame Time Budget|帧耗时/每帧时间/帧预算/稳不住60帧/帧率不稳|每帧在目标刷新速度下可使用的时间。|目标为每秒六十帧时，每帧间隔约为十六点七毫秒。平均帧率可能掩盖慢帧，分析时要分开检查处理器和显卡。|以虚线为目标，逐渐增加单帧耗时，让超时的柱子变红。|模拟负载|Profiler · Timeline|Unreal Insights|Debugger · Profiler
tick|固定时间步|Fixed Timestep|物理步长/物理帧/固定更新/固定帧率更新|让模拟按固定的时间间隔前进。|一次画面刷新可能包含零个或多个模拟步。缩短间隔可提高时间分辨率，同时增加计算次数，渲染端还可插值。|固定一秒时长，把下排物理更新标记排得更密。|模拟频率|Time.fixedDeltaTime|Physics Sub-Stepping / Fixed Tick|Physics Ticks Per Second
patrol|路径点巡逻|Waypoint Patrol|来回巡逻/沿路线走/沿路径巡逻/按点走|让对象依次前往一组预设位置。|到达判定常用距离阈值，太小时可能在点附近来回调整。路径点指定目的地，绕开障碍仍需额外寻路。|移动中间路径点，让巡逻路线绕出更大的弧度。|路径偏移|Transform Waypoints|Target Point + AI Move To|Path2D + PathFollow2D
vision|视野检测|Field of View Check|视线范围/发现范围/警戒扇形/敌人看见/视野锥|按距离和夹角筛选角色能发现的目标。|先判断距离和方向，再测试中间是否有障碍。只做角度检测会穿墙发现目标，识别反应时间通常另设。|扩大观察扇形，比较哪些目标落在可见范围内。|观察夹角|Vector3.Dot + Raycast|AI Perception · Sight|Vector3.dot + RayCast3D
steer|局部避障|Steering Avoidance|人群绕开/互相避让/不要挤在一起/群体避障|在沿路径移动时临时调整方向或速度。|利用附近对象的位置和速度预测短时冲突。它能缓解拥挤，却不保证找到绕过整堵长墙的路线。|让两组相向的小球提前向两侧分开。|避让距离|NavMeshAgent · Avoidance|RVO / Detour Crowd|NavigationAgent3D · Avoidance
# 界面与音频
anchor|界面锚点|UI Anchors|屏幕右上角/固定在角落/分辨率适配|用父区域的相对位置确定控件参考点。|控件以参考点为基准加上边距。锚点可固定或拉伸，最终位置还会受轴心和布局容器影响。|改变窗口宽度，让右上角按钮保持固定边距。|窗口宽度|RectTransform · Anchors|UMG · Anchors|Control · Anchors
nine|九宫格缩放|Nine Slice|九切片/九宫格拉伸/圆角不变形/边框拉伸|缩放面板时保留四角的形状。|把图拆成四角、四边和中心。角不缩放，边只沿一个方向伸展，中心填充剩余区域。尺寸过小时仍可能挤压。|拉宽对话框，观察角上的装饰保持原来的大小。|面板宽度|Image · Sliced|Slate Brush · Box|NinePatchRect
safe|屏幕安全区|Safe Area|刘海屏/挖孔屏/安全边距/避开刘海|把重要按钮放在不会被缺口或系统栏挡住的区域。|读取设备报告的可用矩形并转换成界面坐标。旋转或分屏时要重新计算，背景仍可延伸到全屏。|增加顶部避让高度，让文字离开屏幕缺口。|顶部留白|Screen.safeArea|UMG · Safe Zone|DisplayServer.get_display_safe_area
progress|进度条|Progress Bar|血条/蓝条/加载条/能量条|把当前数值占范围的比例画成填充长度。|先根据最小和最大值归一化，再限制到有效区间。数值变化与视觉缓动应分开，范围为零时要单独处理。|改变当前能量，让填充宽度和百分比同时变化。|当前能量|UI Image · Fill Amount|UMG · Progress Bar|ProgressBar
tooltip|悬停提示|Tooltip|鼠标放上去/悬浮提示/悬停说明/长按提示|指向某个对象时显示一小段补充信息。|提示通常跟随目标或指针，并在靠近屏幕边缘时翻转。键盘焦点和触屏长按也应能访问重要内容。|把指针移向右边，让提示框自动换到左侧。|指针横坐标|UI Toolkit · tooltip / 自定义面板|UMG · Tool Tip|Control · tooltip_text
reverb|混响|Reverb|空旷回声/山洞里的声音/大厅回响/声音拖得长|许多密集反射让原声结束后仍有尾音。|衰减时间决定尾音持续多久，早期反射会影响空间尺度感。图示显示逐渐变弱的密集反射包络，不播放音频。|拉长房间尾音，看看声能衰减到接近零需要多久。|混响时长|Audio Reverb Zone|Submix Reverb|AudioEffectReverb
echo|回声|Echo|延迟重复/重复几遍/一声一声/山谷回音|原声之后出现能单独听清的重复声。|将声音延迟一段时间后重新混入，反馈控制后续重复的强度。与密集混响相比，可以数出重复次数。图中每一簇代表一次声音。|增加原声与重复声之间的间隔。|延迟时长|Audio Echo Filter|Submix Delay|AudioEffectDelay
doppler|多普勒效应|Doppler Effect|经过时音调/靠近音调变高/车辆呼啸而过/多普勒|接近时听到的音调升高，远离时降低。|声源与听者沿连线的相对运动会改变接收频率。波前在运动方向更密集，这与单纯改变音量有区别。|提高声源向右的速度，观察右侧波峰的间距。|声源速度|Audio Source · Doppler Level|Doppler Sound Node|AudioStreamPlayer3D · Doppler
duck|音量闪避|Audio Ducking|自动压低音乐/说话时音乐变小/对白压低/音乐让位|对白响起时暂时降低背景音乐。|以一个声道的电平或事件控制另一声道增益。起效和释放太快会产生抽吸感，太慢则可能盖住对白开头。|让上方对白出现时，下方背景声的音量包络下降。|压低幅度|Audio Mixer · Duck Volume|Submix Dynamics Processor|AudioEffectCompressor · Sidechain
lowpass|低通滤波|Low Pass Filter|隔墙的声音/水下声音/声音发闷/高频削弱/低通滤波器|让低频通过，把高频逐渐压低。|截止频率越低，保留的高频越少。常用于表现隔墙或潜水，距离音量衰减与频率变化应单独控制。图中从左到右频率升高。|降低截止频率，观察右侧高频柱逐步下降。|截止频率|Audio Low Pass Filter|Low Pass Filter Frequency|AudioEffectLowPassFilter
# 物理与交互
gravity|重力加速度|Gravity|下坠速度/下落快一点/往下掉得快/重力大小/下落太飘|持续向下改变速度，决定角色升到多高、多久落回地面。|起跳速度相同，重力越大，顶点越低，滞空越短。用固定步长累加速度后再更新位置；如果另设下落倍率，顶点后两段轨迹将不再对称。|保持起跳速度不变，增加重力，对照顶点和落地位置。|重力强度|Rigidbody2D · Gravity Scale|Character Movement · Gravity Scale|CharacterBody2D · gravity
doublejump|二段跳|Double Jump|再跳一次/空中再跳/空中还能跳/连跳两次/两段跳|角色离开地面后，还能在空中再次起跳。|第二次按键通常重新赋予上升速度并消耗剩余次数。落地后重置次数；长按一次不能每帧重新触发。触发过晚可能已经落地。|拖动第二次起跳的时机，比较高度和能到达的距离。|再次起跳时机|Input Action · Jump Count|Character · Jump Max Count|CharacterBody2D · jump counter
wallslide|滑墙|Wall Slide|贴墙慢慢滑/贴着墙滑/墙上缓慢下滑/贴墙下滑|角色在空中贴着墙时缓慢下落。|检测侧面接触和下落状态，限制向下的速度。离墙时撤销限制。只在下落时生效，可以避免在上升时突然减速。|逐步放开限速，让贴墙下落更快。|下滑限速|Physics2D · Raycast|Character Movement · Max Fall Speed / 自定义逻辑|is_on_wall() · velocity
walljump|蹬墙跳|Wall Jump|踩墙反跳/墙跳/蹬墙起跳/从墙上跳开/蹬着墙跳|贴墙时起跳，角色向上并远离墙壁。|用墙面法线确定弹离方向，再叠加向上的初速度。短时间内限制反向控制可以减少角色立刻重新贴回原墙的情况。|保持向上速度不变，改变离墙方向的水平速度。|弹离速度|RaycastHit2D.normal · velocity|Hit Normal · Launch Character|get_wall_normal() · velocity
dash|冲刺位移|Dash|瞬间冲出/向前冲一段/按一下往前窜/闪身冲出/突进一段/往前冲一小段|按下按钮后，角色在短时间内沿指定方向快速移动一段距离。|用持续时间与速度一起控制位移，结束后恢复正常操控。高速移动前还需检查路径碰撞。拖尾是可选的视觉反馈，无敌时间需要单独设计。|让角色短促前冲，再恢复原本的步速。|冲刺距离|CharacterController.Move|Character Movement · Root Motion Source|CharacterBody2D · move_and_slide
accel|移动加速|Acceleration|起步慢/慢慢加速/越跑越快/逐渐提速|从静止到最高速度需要一段时间。|每个时间步让速度向目标接近，变化量受加速度限制。加速度越大，越快达到上限；上限不变时，长距离匀速跑的速度相同。|用同样时间起跑，比较第一个半秒走了多远。|加速度|Mathf.MoveTowards|Character Movement · Max Acceleration|move_toward
brake|刹车减速|Braking Deceleration|松手滑行/松手还往前/松开还会滑/松开就停/跑步惯性|松开方向后，速度逐渐降到零。|没有移动输入时，按减速度抵消已有速度。固定减速度越大，停止距离越短。地面摩擦和空中控制可能另行影响结果。|在白线处松开方向，观察还能滑行多远。|制动强度|Mathf.MoveTowards · velocity|Braking Deceleration Walking|move_toward · velocity
aircontrol|空中控制|Air Control|空中改方向/空中转向/跳起来还能往回/空中调整方向|角色在空中也能受方向输入影响。|将横向输入转换为有限的空中加速度，保留独立的竖直速度。调整控制强度可以改变落点，却不必改变跳跃高度。|跳到一半再按向右，观察落点偏移。|空中加速度|CharacterController.Move|Character Movement · Air Control|CharacterBody2D · velocity.x
oneway|单向平台|One-Way Platform|从下面穿上去/单向碰撞/从下往上穿/穿过平台落在上面|从下面可以跳穿，落下时可以站住。|检查上一帧脚底与平台上表面的关系、接触法线和相对速度。只对自上而下的有效接触阻挡；主动下穿时可短暂忽略该平台。|移动平台的高度，观察能否先穿过再站稳。|平台高度|Platform Effector 2D|Collision Response · 自定义穿越判断|CollisionShape2D · one_way_collision
movingplatform|移动平台|Moving Platform|跟着平台走/跟着电梯走/站在移动的台子/来回移动的平台|承载角色的平台自身也在移动。|记录接触的平台和本帧位移，将其叠加到站立角色的移动中。离开平台时应明确是否继承平台速度，避免重复累加。|让平台左右往返，角色保持在平台中心。|往返范围|Rigidbody.MovePosition|Movement Base · Moving Platform|AnimatableBody2D
# 场景与逻辑
cooldown|冷却时间|Cooldown|技能冷却/隔几秒才能/用完要等/冷却好了/CD时间|执行动作后，要等一段时间才能再次使用。|记录下一次可用时刻，收到输入时先比较时间。界面显示的剩余量要和实际判定使用相同的时钟，否则暂停后可能不同步。|延长等待时间，观察圆环重新填满的速度。|等待时长|Time.time · Timer|Gameplay Ability · Cooldown|Timer · time_left
checkpoint|检查点|Checkpoint|存档点/复活点/从最近的旗子/掉下去从中间重来|记录最近激活的位置，失败后从那里继续。|进入区域后保存稳定标识和安全站位。是否跨会话保存需另设规则；重生时还要处理速度和临时状态。|改变旗子位置，比较跌落后回到哪里。|旗子位置|OnTriggerEnter · Spawn Point|Player Start · SaveGame|Area2D · Marker2D
pickup|拾取半径|Pickup Radius|自动捡/走近捡起/靠近自动收集/自动拾取|进入指定范围时收集附近的物品。|可比较距离平方与半径平方，或使用触发区域。每件物品只结算一次。角色隔着墙时是否允许拾取需额外判断。|扩大感应圈，观察哪些星点进入拾取范围。|感应半径|Physics.OverlapSphere|Sphere Collision · Overlap|Area2D · CircleShape2D
magnet|拾取吸附|Pickup Magnet|金币飞过来/金币吸过来/吸金币/自动吸到身上/道具飞向玩家|附近的物品会主动飞向角色。|进入吸附范围后不断更新目标方向，靠近后才结算。感应半径决定何时启动，飞行速度决定多久到达，二者可分开设置。|保持范围不变，观察金币飞到角色身边要多久。|吸附速度|Vector3.MoveTowards|VInterp To Constant|Vector2.move_toward
stamina|体力消耗|Stamina|耐力条/跑久了没力气/体力条/耐力耗尽|持续奔跑等动作消耗可恢复的资源。|按时间扣除体力并限制上下界。消耗到零时退出动作，恢复到启动阈值后再允许进入，可以避免状态在零点附近来回切换。|在同样的时间内跑动，比较剩余体力和耗尽位置。|每秒消耗|Time.deltaTime · Slider|Gameplay Attribute · Stamina|_physics_process · Range
waypoint|路径点|Waypoint|路线节点/依次经过几个点/沿指定路线走/路标点|用一串空间位置指定需要经过的地点。|把当前点作为目标，进入容差范围后换到下一点。路径点只规定途经地点，不会自动保证点之间没有障碍物。|抬高中途的路径点，观察行走路线如何改变。|中间点高度|Transform · MoveTowards|Target Point|Marker2D · Path2D
# 镜头与后期
camerabounds|镜头边界|Camera Bounds|镜头不出地图/镜头不要超出地图/相机限制范围/看不到地图外|相机跟到场景边缘就停止，防止露出地图外的空白。|用可视区域的一半尺寸收缩关卡边界，再限制相机中心。改变缩放或屏幕比例后要重新计算；地图过小时可将镜头居中。|把角色移向地图右端，观察取景框先停止而角色继续走。|角色位置|Cinemachine Confiner 2D|Camera Location · Clamp|Camera2D · limit_right
pan|镜头横移|Camera Truck|镜头平移/镜头左右移动/镜头向右移/水平运镜|相机沿自身的水平方向平移，保持朝向不变。|移动相机位置会让近物比远物产生更大的屏幕位移。与原地转动镜头不同，横移还能看到遮挡物后面原本不可见的区域。|向右移动相机，比较前后两排立柱的相对位置。|横移距离|Transform.Translate · Space.Self|Camera Rig Rail|Camera3D · translate_object_local
zoom|正交缩放|Orthographic Zoom|正交缩放镜头/2D放大地图/俯视图放大/正交相机拉近|改变正交相机看到的范围，让画面等比例放大或缩小。|正交投影下，同样大小的物体不会随距离变小。缩小可视范围会统一放大所有对象，视野边缘也会裁掉更多内容。|放大地图，检查近处和远处的标记是否同时变大。|放大倍数|Camera.orthographicSize|Camera · Ortho Width|Camera2D.zoom
# 骨骼与动画
pivot|旋转支点|Pivot Point|旋转中心/围绕一端转/轴心点/枢轴点|决定物体转动时固定不动的那个位置。|在局部坐标中先把支点移到原点，旋转后再移回。相同的角度变化，支点在中心和在端部会产生完全不同的运动轨迹。|把支点从木板一端移到中央，再观察两端画出的弧线。|支点位置|Sprite Editor · Pivot|Actor Pivot Offset / Scene Component|Node2D · pivot parent
loop|循环动画|Animation Loop|动作循环/无缝循环/动作反复播放/动画循环|一段动作播放到末尾后从头继续。|用周期内的时间采样姿态。若首尾姿态或速度对不上，接缝处会有明显跳变。重复边界帧还可能让接缝停一拍。|改变循环周期，检查小球回到起点是否连贯。|循环周期|Animation Clip · Loop Time|Animation Sequence · Loop Animation|Animation · loop_mode
pingpong|往返播放|Ping Pong|来回播放/播完倒放/正放倒放/往复动画|动作播放到末尾后沿原轨迹反向返回。|把时间映射成上升再下降的三角波即可往返。端点处直接翻转速度会显得突兀，需要柔和转向时可给进度加入缓动。|改变行程，观察到达端点后是否沿原路返回。|往返距离|Mathf.PingPong|Timeline · Reverse|Animation · LOOP_PINGPONG
# 界面与音频
fade|淡入淡出|Fade|渐隐渐显/画面慢慢变黑/黑屏过渡/画面逐渐变黑|逐渐遮住画面或让画面逐渐显露。|用全屏覆盖层调节透明度。换场景时可在完全遮住后切换内容，再让覆盖层变透明；遮挡本身不会暂停输入和游戏逻辑。|拖动滑杆，在清晰画面和全黑之间过渡。|遮罩不透明度|CanvasGroup.alpha|Start Camera Fade|ColorRect · modulate
radial|环形进度|Radial Progress|圆形倒计时/圆环进度/转圈读条/扇形倒计时|用扫过的角度来显示进度。|先把当前数值归一化到零至一，再映射到一整圈。扫过方向、起始角度、填充或清空需要与用户预期一致。|将进度从空调到满，观察起点与填充方向。|完成比例|Image · Radial 360|UI Material · Radial Gradient|TextureProgressBar · FILL_CLOCKWISE
damagebar|延迟扣血条|Delayed Health Bar|掉血慢慢追上/血条白条/血条缓慢减少/血条残影|数值立即减少，后面一条颜色较浅的进度稍后追上。|同时绘制真实值与展示值两层。真实值即时刷新，展示层先保持再追赶。连续变化时从当前展示值继续，避免回跳。|延长后层追赶前的等待，观察两层之间的间距。|追赶延迟|UI Image · fillAmount|UMG · Progress Bar Percent|ProgressBar · Tween
panning|立体声声像|Stereo Panning|左耳响/右耳响/声音从左到右/左右声道平衡|改变左右声道的相对音量，让声音偏向一侧。|常用等功率声像曲线，左右增益分别跟随余弦与正弦。它只能模拟横向位置，不能单独表达前后距离。图中显示增益，不播放声音。|把声源从左边移向右边，观察两列电平的变化。|左右位置|AudioSource.panStereo|Audio Component · Panning|AudioEffectPanner
# 材质与渲染
tiling|纹理平铺|Texture Tiling|贴图重复/纹理重复/地砖密度/缩小贴图花纹|让一张贴图在表面重复多次。|缩放纹理坐标并启用重复采样。相同面积内重复次数越多，单块纹样越小。贴图边缘不连续时会看到接缝。|提高重复次数，观察固定平面上的棋盘格变密。|重复次数|Material · Tiling|TextureCoordinate · UTiling|UV1 Scale · Repeat
scrolluv|纹理滚动|UV Scrolling|贴图流动/传送带纹理/水面向前流/纹理滚动速度|让表面图案沿一个方向移动，物体本身保持原位。|对纹理坐标加上随时间变化的偏移量，循环采样就能模拟传送带或水流。这个效果不会让碰撞体跟着移动。|改变带面滚动速度，观察两端的位置是否固定。|滚动速度|Shader Graph · Time + Tiling And Offset|Panner|CanvasItem shader · UV + TIME
# 特效与反馈
pulse|呼吸发光|Pulsing Glow|忽明忽暗地发光/呼吸灯/亮度有节奏地变化/一明一暗|让亮度有规律地增强和减弱。|把周期函数映射到指定的最暗和最亮值，驱动发光强度。它改变的是亮度随时间的曲线，向周围扩散的光晕可另调辉光。|减慢呼吸频率，观察发亮和回落所需时间。|呼吸周期|Shader Graph · Sine + Time|Material · Sine + Time|Shader · sin(TIME)
# 光照与阴影
daynight|昼夜循环|Day Night Cycle|日夜变化/白天变黑夜/昼夜交替/太阳东升西落|让太阳位置、光照与天空颜色随一天中的时间变化。|将一天的进度映射到太阳高度与方位，随之调整方向光与环境亮度。夜间可再加入月光。天体位置和颜色变化可以分开创作。|拖动时间从午夜经过正午再到夜晚，比较天空和受光面的亮度。|一天的时间|Directional Light · Rotation|Directional Light · Sky Atmosphere|DirectionalLight3D · WorldEnvironment
# 物理与交互
crouch|蹲伏高度|Crouch Collider|蹲下钻过去/矮洞钻过去/下蹲变矮/蹲着过/按住蹲下|角色下蹲时缩小头顶碰撞高度，钻过原本撞头的矮通道。|把胶囊体高度改矮并同步压低视角，起身前需用形状检测确认头顶无障碍，否则站起会卡进天花板。只播下蹲动画不改碰撞体，角色仍然会被矮梁挡住。|压低角色下蹲后的高度，观察他能否顺利穿过前方的低矮石梁。|下蹲高度|CharacterController.height|Character · Crouch|CollisionShape3D · height
mantle|攀爬翻越|Ledge Mantle|抓悬崖/扒住边缘/攀墙翻上去/翻越矮墙/抓边爬上去|跳得差一点够到台面时，双手抓住边缘顺势翻上平台。|检测到前方墙面和上方落脚空位后，接管移动轨迹把角色抬上边缘。它与台阶高度不同，攀爬翻越用于高于膝盖、需要攀登过渡的落差，而非自动跨过矮门槛。|提高允许抓取的边缘高度，让角色跳近高台时抓边并翻上平台。|可抓高度|Physics.CapsuleCast + Motion|Motion Warping / Mantle|RayCast3D + Tween / Animation
knockback|受击击退|Knockback|被打退/挨打往后飞/打中击退/击飞后退/打退一步|角色挨打时沿受击方向被推开一段，并短暂打断移动。|受击瞬间按离攻击源方向施加速度并按阻尼衰减，常配合短暂受控硬直。直接改坐标容易穿墙，仍要走碰撞移动；它与纯刚体冲量的区别在于受角色控制器和硬直规则约束。|加大受击时的击退力度，观察角色被推离的位移和停下位置。|击退力度|CharacterController.Move + velocity|Launch Character|CharacterBody2D · velocity
iframes|无敌帧|Invulnerability Frames|翻滚无敌/闪避无敌/受击后短暂无敌/无敌时间/i-frames/闪过攻击|翻滚或受伤后的极短时间内，攻击穿过角色但不会再次扣血。|用计时器在窗口内跳过伤害判定，常配闪烁或半透明提示状态。无敌帧只屏蔽伤害结算，通常不能关闭地面和墙体碰撞，以免角色直接穿出地图。|延长无敌窗口，观察角色在闪烁期间安全穿过飞来的光弹。|无敌时长|Hurtbox Timer / Layer|Gameplay Tag · Invulnerable|Area2D · monitoring + Timer
apex|跳顶滞空|Jump Apex Hang|跳到最高点飘一下/跳顶变轻/最高点停顿/跳跃顶点滞空/跳顶微调|角色接近跳跃最高点时重力短暂变轻，方便在空中微调落点。|当竖直速度绝对值小于阈值时，把重力乘以较小系数并略增横向机动。和整体调低重力不同，它只拉长最高点附近，不会让整段下落都变得发飘。|提高最高点减重比例，对比虚线常轨与加长滞空后的落点。|顶点滞空|Rigidbody2D · velocity.y threshold|Character Movement · Gravity Scale|CharacterBody2D · apex gravity
glide|滑翔下落|Gliding|滑翔伞/张开伞慢慢飘/空中飘着落/空中滑翔/慢速飘落|在空中展开滑翔翼，限制下坠速度同时继续向前滑行。|只在下落阶段把竖直速度钳制在较低上限，并保持水平推进与转向。与通用线性阻尼不同，滑翔通常设定明确的最大下落速度且只在按键展开时生效。|增大滑翔升力，比较角色从高台跃下后能滑行多远。|滑翔升力|velocity.y Clamp|Character Movement · Max Fall Speed|CharacterBody2D · min(vy, max_fall)
sprint|疾跑切换|Sprint Mode|按住加速跑/疾跑速度/跑步切换/快跑慢走/冲刺跑|按住疾跑键时提高角色移动速度上限，松开后平滑回落到常态步速。|切换目标最大速度并用平滑插值过渡，常联动视野角微扩或体力消耗。它与冲刺位移不同，疾跑是可持续的变速状态，而不是固定距离的爆发位移。|提高疾跑速度倍率，比较相同时间内常态跑与疾跑走过的距离。|疾跑倍率|CharacterController · Move Speed|Character Movement · Max Walk Speed|CharacterBody3D · max_speed
turnrate|转向速率|Turn Rate|平滑转身/转身太僵/转身速度/慢慢转过去/掉头弧度|限制角色改变朝向的角速度，让掉头有一个顺滑的转身过程。|每帧按最大角速度把当前朝向插值到输入方向。速率太小会让操作显得迟钝、画大弧线；瞬间赋值朝向虽跟手，却容易让转身动作生硬跳变。|调低转向速度，观察角色追向目标时画出的转弯弧线。|转向速度|Quaternion.RotateTowards|Character Movement · Rotation Rate|lerp_angle / rotate_toward
# 镜头与后期
springarm|相机防穿墙|Camera Collision Arm|镜头防穿墙/镜头穿墙/相机卡墙/镜头撞墙拉近/弹簧臂防遮挡|角色背靠墙时，镜头自动往前缩进，不让墙体挡住视线。|从角色支点向理想机位做球形扫掠，碰到障碍就把相机拉到碰撞点前，离开后再平滑退回。只用细射线容易让相机近裁面切进墙角，导致穿帮。|把后方石墙移近角色，观察相机沿弹簧臂自动缩短臂长。|墙体位置|Cinemachine Deoccluder|Spring Arm · Do Collision Test|SpringArm3D
orbit|环绕镜头|Orbit Camera|鼠标绕着角色转/镜头绕着转/360度转视角/自由旋转视角/公转镜头|相机以角色为中心在球面上左右旋转和上下俯仰。|用偏航角、俯仰角和臂长算出相机相对目标的球面坐标，通常限制俯仰上下限，防止越过头顶翻转。它与原地左右摇镜不同，机位本身在绕目标移动。|拖动环绕角度，让相机绕角色旋转并始终对准中心。|环绕角度|Cinemachine Orbital Follow|Spring Arm + Control Rotation|Node3D Pivot + Camera3D
lockon|锁定镜头|Target Lock-On Camera|锁定敌人/镜头锁住怪/一直对着Boss/魂系锁定/战斗锁定视角|锁定目标后，相机自动旋转让主角和敌人都留在画面里。|取角色与目标的连线偏移点作为朝向基准，并平滑过渡避免切目标时猛甩。目标绕到背后或被挡住太久时，通常要自动解除锁定。|提高锁定权重，观察移动中的敌人与主角如何被一起框在视野里。|锁定权重|Cinemachine Target Group|Find Look at Rotation|Camera3D.look_at + lerp
blendcam|镜头切换过渡|Camera Blend|切镜头平滑/切换机位/过场镜头过渡/镜头慢慢切过去/机位融合|从一台机位平滑滑向另一台机位，而不是瞬间硬切。|按权重在两个虚拟相机的位姿与视野角之间插值，常配缓入缓出曲线。两个机位朝向反差很大时，直接线性插值可能穿过障碍，需要中间点或改用硬切。|拖动切换进度，让取景框从全景机位平滑过渡到近景机位。|切换进度|Cinemachine Brain · Default Blend|Set View Target with Blend|Camera3D / Phantom Camera · Tween
dutch|镜头倾斜|Dutch Angle|画面歪一点/镜头斜着/转弯倾斜/压弯镜头/镜头滚转|让相机绕视线轴歪斜一个角度，强化压弯、蹬墙或紧张感。|给相机叠加滚转角并做平滑回正，通常只偏转几度到十几度。过度倾斜或频繁摆动容易引起晕动，界面元素应保持水平不跟着歪。|增大滚转角度，观察地平线倾斜而界面水平线保持不动。|倾斜角度|Cinemachine Lens · Dutch|Camera Roll / Rotation.Roll|Camera3D.rotation.z
recoil|视角后坐力|Camera Recoil|开枪镜头往上抬/后坐力上扬/枪口上跳/镜头上抬回正/压枪回弹|每次射击让准星定向往上抬，随后按回正速度慢慢落回。|在俯仰与偏航角上叠加带方向倾向的角冲量，停火后用阻尼回正。与镜头震动不同，后坐力会持续改变实际瞄准方向，可被玩家向下压枪抵消。|提高单发上扬幅度，观察连发时准星抬升与停火回落的过程。|上扬幅度|Camera Pitch Spring|Add Controller Pitch Input|Camera3D · recoil spring
headbob|视角步行晃动|Head Bob|走路镜头一颠一颠/第一人称走路晃动/脚步起伏/跑动镜头上下晃/走路视角起伏|走路或奔跑时给镜头叠加与步伐同步的轻微上下左右起伏。|把移动速度和步态相位映射成正弦或 8 字曲线偏移，站立时平滑归零。与突发镜头震动不同，它随脚步周期持续出现，通常需提供强度开关或单独关闭。|增大步伐起伏幅度，观察视框随脚步画出的轻微 8 字运动。|起伏幅度|Cinemachine Basic Multi Channel Perlin|Legacy Camera Shake · Walk Bob|Camera3D · sin(phase) offset
splitframe|多目标构图|Multi-Target Framing|双人同屏自动拉远/所有人都在画面里/人散开镜头变远/多人同屏镜头/自动包裹镜头|根据多个角色的距离自动移动中心并拉远或拉近镜头，让所有人都在屏内。|计算所有目标的包围框中心与跨度，再把跨度映射成相机距离或正交尺寸，并设缩放上下限。若角色离得过远，通常限制最大拉远并约束移动边界。|拉大两名角色之间的距离，观察取景框自动居中并扩大。|角色间距|Cinemachine Target Group + Group Framer|Camera Bounds + Spring Arm|Camera2D · AABB zoom
# 光照与阴影
caustics|水底焦散|Caustics|水底光斑/水底光纹/水面折射波纹光/池底流动光纹/水波光影|光线穿过起伏水面汇聚后，在水底投下流动的亮网纹。|实时游戏常用两层错位滚动的贴图或程序噪声叠加模拟焦散，再按水深和法线衰减。它与普通静态投影纹理不同，需要随水面波动持续变形并仅作用于水下受光面。|调高焦散亮度，观察水底石面上交织流动的亮色光网。|焦散强度|Decal / Light Cookie + UV Scroll|Water Caustics Light Function|Light3D Projector + Shader
contactshadow|接触阴影|Contact Shadows|脚底小黑影/细小接触影/贴地阴影/草根小阴影/补足阴影缝隙|在物体贴近地面的极小缝隙里补出一道清晰的短阴影，消除漂浮感。|在屏幕空间沿主光方向做短距离深度步进，补足阴影贴图因深度偏移或分辨率丢掉的细节。它与环境光遮蔽不同，接触阴影随光源方向拉长，而非四周均匀压暗。|增加屏幕空间步进长度，补齐石块底部因阴影偏移留下的亮缝。|步进长度|HDRP · Contact Shadows|Light · Contact Shadow Length|Screen-Space Contact Shadow Shader
blobshadow|脚底投影圆|Blob Shadow|脚下黑圈/脚底圆影子/跳跃落点影子/纸片影子/圆形落点影|在角色正下方地面投一个柔和圆影，帮玩家一眼看清空中落点。|从角色向下做射线检测，把半透明暗斑贴在命中的地面上，并随离地高度缩小变淡。它通常垂直向下投影，不依赖太阳角度，比真实阴影更省开销且更利于判断落点。|抬高角色离地高度，观察脚下圆形落点影随之缩小并变淡。|角色高度|Decal Projector + Raycast|Decal Component + Line Trace|Decal + RayCast3D
threepoint|三点布光|Three-Point Lighting|主光辅光轮廓光/角色打光/三盏灯打光/补光加轮廓光/人物立体打光|用主光定明暗、辅光提暗部、背光勾轮廓，让角色立刻立体起来。|主光提供主要方向与投影，辅光从另一侧低强度补亮阴影，背光从后上方分离背景。辅光太亮会把立体感拉平，通常保持主光明显强于辅光。|逐步叠加主光、辅光和背光，比较球体明暗层次与背景分离度。|布光阶段|Directional + Fill + Rim Lights|Key / Fill / Back Light Rig|DirectionalLight3D + SpotLight3D
lightshaft|屏幕空间光束|Screen-Space God Rays|屏幕径向光柱/径向光束/2D耶稣光/太阳光射线/屏幕光柱|从太阳在屏幕上的位置向外做径向拉伸，低成本做出放射光束。|先提取未被遮挡的亮天空像素，再沿像素指向光源中心的射线多次采样叠加。和真实体积光不同，一旦太阳转出镜头视野，屏幕空间光束就会减弱甚至中断。|拉长径向采样长度，观察穿过剪影缝隙的放射光束变化。|径向长度|URP Renderer Feature · Radial Blur|Directional Light · Light Shaft Occlusion|CanvasItem / Post-Process Radial Blur
lightmask|光照通道|Lighting Channels|灯光只照角色/只照人物不照背景/单独给主角打光/灯光分层/光照层遮罩|指定某盏灯只照亮特定分组的物体，避免把背景一起打爆。|为光源和渲染物体分配位掩码，着色时只累加掩码有交集的灯光。过度拆分通道会破坏场景自然统一感，通常只用于主角面部补光或过场特写。|提高专属补光强度，观察前景角色变亮而背景墙保持原样。|专属补光|URP / HDRP · Rendering Layer Mask|Lighting Channels|VisualInstance3D · layers + Light3D cull_mask
emissivegi|自发光照明|Emissive GI|发光材质照亮周围/霓虹灯照亮墙/发光体当灯用/自发光照亮环境/面发光照明|让自发光的表面不仅自己亮，还能像灯具一样照亮附近物体。|把高亮度自发光表面作为光源输入给光照烘焙或实时全局光照，让光沿附近表面扩散。普通自发光默认只改变自身像素，细小亮条在实时全局光照里还容易闪烁噪点。|提高灯牌的间接照明贡献，观察附近石柱和地面被染上青蓝光。|间接照亮|Material · Global Illumination Emissive|Lumen · Emissive Light / Static Emissive|VoxelGI / SDFGI · Emission
# 骨骼与动画
smear|动作残抹帧|Smear Frame|挥剑拉长/高速挥砍涂抹/刀光拉丝/动画夸张拉伸/动作涂抹帧|在极快挥动的一两帧里故意拉长手脚或武器，让高速动作看得更清晰。|通过顶点拉伸或替换夸张网格，把一帧前后的姿态连成弧形扇面。它不像后期运动模糊那样把整个画面糊成一片，而是可控的风格化速度表达。|加大挥斩瞬间的拉伸弧度，观察武器高速经过时连成亮色扇面。|涂抹弧度|Vertex Shader · Velocity Stretch|Material · World Position Offset Smear|Shader / Smear Mesh Visibility
stepped|抽帧动画|Stepped Animation|一拍二/一拍三/定格动画感/抽帧风格/不要补间插值/低帧率卡通动作|故意去掉中间平滑插值，让动作按较低帧率一格一格跳着播。|把关键帧曲线设为阶梯插值，或在采样时按每秒 12 帧量化动画时间，而相机和物理仍以 60 帧运行。如果直接锁低整个游戏帧率，操作和镜头都会一起卡顿。|增大抽帧间隔，对比上方平滑移动与下方阶梯定格的节奏差异。|抽帧间隔|Animation Curve · Constant / Quantized Time|Anim Curve · Constant / Update Rate|Animation · INTERPOLATION_NEAREST
ikblend|IK 权重过渡|IK Weight Blending|IK平滑开关/脚贴地慢慢开启/IK混合权重/从动画切到IK不跳/IK渐变权重|在原始动画和 IK 目标之间平滑调节权重，避免开关瞬间手脚猛跳。|用 0 到 1 的权重在原始骨骼姿态与 IK 求解姿态之间插值，常由动画曲线驱动。直接把 IK 开关从 0 跳到 1 会造成明显抽搐，即使落点计算完全正确。|拖动 IK 权重从 0 到 100%，观察手臂从原动画姿势平滑贴向金色目标。|IK 权重|Two Bone IK · Weight|Two Bone IK · Alpha|SkeletonModifier3D · influence
turninplace|原地转身|Turn In Place|站着转身不滑脚/镜头转大原地转脚/原地踏步转身/角色原地转过来|站着转动视角超过一定角度时，角色先迈脚原地转正身体。|记录相机朝向与角色根朝向的夹角，未超阈值时只转头和上身，超过阈值后播放左转或右转动画并配合根旋转追平。缺少它时，站立角色要么像陀螺打滑，要么脖子扭过头。|增大视角偏角，超过触发阈值后观察角色脚底迈步转正身体。|视角偏角|Animator · Turn Angle + Root Motion|AnimGraph · Rotate Root Bone|AnimationTree · Turn State + Root Motion
aimoffset|瞄准偏移|Aim Offset|边走边上下瞄准/枪口跟着准星/上半身随视角仰俯/角色瞄准姿势|根据准星的上下左右角度，叠加对应的上身持枪或瞄准姿态。|准备多方向增量姿态，用俯仰和偏航角在二维混合空间里插值，再叠加到站立或行走动作上。单靠头部注视约束无法让肩膀、手臂和武器一起自然举起。|拖动准星仰角，观察角色双腿保持站姿而上身与武器平滑随准星抬起。|瞄准仰角|Animator · Additive 2D Blend Tree|Aim Offset|AnimationTree · BlendSpace2D + Add2
lean|运动倾身|Locomotion Leaning|跑步转弯倾斜/拐弯压弯/跑动侧倾/起步前倾/身体倾斜转弯|加速或急转弯时让角色身体向运动方向轻微倾斜，增强重心与惯性感。|把横向加速度或角速度平滑映射到脊柱骨骼的叠加滚转与俯仰角。倾角过大会让脚底与坡面错位，通常只在跑动速度超过阈值后按比例介入。|加大转弯倾身幅度，观察奔跑中的角色在变向时向内侧压弯。|倾身幅度|Additive Lean Blend / Spine Rotation|AnimGraph · Lean Blend Space|Skeleton3D · Spine Additive Lean
cancel|后摇取消|Animation Cancel Window|取消后摇/闪避取消硬直/翻滚打断收招/攻击收招打断/动作取消窗口|在攻击收招的特定时间段里，允许玩家用翻滚或连击提前打断后摇。|把动作时间轴划成前摇、生效和可取消后摇区间，用动画通知或曲线开放打断标记。过早开放取消会破坏招式节奏和风险，完全不可取消则会让手感发粘。|拉宽绿色可取消区间，观察输入指令如何提前打断后摇切入闪避。|取消窗口|Animation Event / State Transition Window|Anim Notify State · Cancel Window|AnimationPlayer · Method / Call Track
# 材质与渲染
zfight|深度冲突|Z-Fighting|贴片打架/重面闪烁/面片穿插闪烁/模型重面闪/Z冲突|两个表面贴得几乎重合，画面来回闪烁花屏。|深度缓冲精度有限，两张距离过近的面在像素级深度比较里交替胜出，形成抖动条纹。拉大面间距、移近远裁面或改用贴花都能缓解。|拉开两块重叠面板的间距，观察闪烁条纹如何消失。|面板间距|Camera Clip Planes / Polygon Offset|Decal / Depth Bias|Material · Depth Draw / Offset
backface|背面剔除|Backface Culling|单面材质/背面透明/反面看不见/穿进模型看穿/双面渲染|跳过背对镜头的面片，减少绘制开销。|显卡按顶点绕序判断面片朝向，默认只画正面。树叶、布料等薄片通常需要关闭剔除开启双面，视角穿进封闭模型内部时也会直接看穿墙体。|切换背面渲染透明度，观察圆弧背面从消失到可见。|背面显示|Shader · Cull Off / Both|Material · Two Sided|StandardMaterial3D · Cull Mode
triplanar|三平面映射|Triplanar Mapping|免展UV/悬崖贴图拉伸/陡坡拉丝修复/三向投影/山体贴图拉伸|按世界坐标 XYZ 三个方向投影贴图并融合，陡坡不展 UV 也能避免纹路拉丝。|采样三组正交平面的纹理，再用表面法线权重平滑混合。适合地形悬崖与洞穴石壁，采样次数会比普通 UV 贴图多出两倍。|提高三平面混合权重，把陡峭岩壁上竖向拉丝的纹理修正为方正石纹。|三平面权重|Shader Graph · Triplanar|WorldAlignedTexture|StandardMaterial3D · UV1 Triplanar
dither|抖动半透明|Dithered Transparency|网点透明/点阵淡出/马赛克渐隐/遮挡网点/抖动镂空|用细密点阵裁掉部分像素来模拟半透明，避免透明排序错乱。|按屏幕像素坐标查抖动矩阵并与透明度阈值比较，保留下来的像素仍按不透明深度写入，常用于遮挡角色的柱子或距离淡出。|提高透视淡出程度，观察挡在角色前方的石柱逐渐化成细密网点。|淡出程度|Shader Graph · Dither + Alpha Clip|DitherTemporalAA + Masked|Transparency · Alpha Hash
fresnel|菲涅尔效应|Fresnel Effect|掠射反光/斜看更亮/水面斜角反光/视角边缘反射|正对表面看容易透过去，斜着擦边看时反光明显变强。|光线在介质界面的反射率随视线与法线的夹角增大而上升，常见于湖面、玻璃和车漆边缘。|压低观察倾角，对比俯视见底与低角掠视镜面反光的差异。|观察倾角|Shader Graph · Fresnel Effect|Material · Fresnel|StandardMaterial3D · Rim / Fresnel
pixelate|像素化后处理|Pixelation|像素滤镜/马赛克画风/低分辨率渲染/3D转像素/降采样像素|把画面按更大的像素块重新采样，做出复古像素观感。|将屏幕 UV 量化到离散网格或先渲染到低分辨率缓冲再用邻近过滤放大。配合固定步进相机可以减轻像素边缘闪烁。|增大像素块尺寸，观察平滑画面逐步变成像素色块。|像素块尺寸|URP Render Feature · Downsample|Post Process · Quantized UV|SubViewport · Stretch Shrink
parallaxoccl|视差遮挡贴图|Parallax Occlusion Mapping|POM/假立体砖墙/深度凹凸/视差贴图/平面做出凹槽|根据视角沿高度图步进偏移采样点，让平面贴图呈现纵深凹槽。|从表面沿视线反方向在高度场里多次采样找到交点，比法线贴图多了自遮挡立体感，轮廓边缘仍保持直线，步数过高会增加片元开销。|增大高度倍率，观察斜视时石砖表面与凹缝的立体错位。|凹凸深度|HDRP · Pixel Displacement / POM|ParallaxOcclusionMapping Node|StandardMaterial3D · Height Deep Parallax
texel|纹素密度|Texel Density|贴图精度不均/清晰度不统一/材质一边糊一边清/像素密度|单位面积模型表面分到的贴图像素数量。|相邻物体的纹素密度差距过大时，场景会出现一块高清一块马赛克的割裂感。美术制作常约定统一密度，关键道具可适当提高。|调整右侧箱子的纹素密度，使其格子清晰度与左侧对齐。|右侧密度|UV Scale / Mipmap Streaming View|Lit · Required Texture Resolution|UV1 Scale / Debug Texel Density
# 特效与反馈
hitbox|攻击判定框|Hitbox and Hurtbox|判定盒/受击框/攻击框/打人框/挨打框/空气刀/判定范围|攻击框碰到受击框才结算命中，决定招式实际打到哪里。|将动作视觉模型与规则几何框分离，按动画帧窗口开关攻击框，并允许对受击框做适当宽容缩放以改善手感。|扩大红色攻击框范围，观察挥砍时与绿色受击框的重叠命中瞬间。|判定范围|Collider / OverlapBox + Anim Event|Box Collision + Anim Notify State|Area2D / Area3D Hitbox + Hurtbox
telegraph|攻击前摇提示|Attack Telegraph|红圈预警/出招提示/地毯预警/闪光预告/起手预警|伤害落地前用红圈、闪光或音效提前预告范围与时机。|把危险区域和蓄力进度直观画在地面或目标身上，留出人类可反应的躲避窗口，读条满格瞬间再触发实际判定。|拉长蓄力预警时长，观察红圈从中心填满到爆发的节奏。|预警时长|Decal Projector + Shader Fill|Decal + Timeline / Niagara|Decal / Polygon2D + Tween
radialblur|径向模糊|Radial Blur|速度线模糊/四周拉丝/冲刺发散模糊/放射模糊|以画面中心为圆心向四周做放射状模糊，把视线收拢到中心。|从像素指向屏幕中心的方向多次采样叠加，离中心越远偏移越大。适合冲刺加速、重击特写与空间跃迁。|提高放射模糊强度，观察中心主体清晰而四周景物向外拉丝。|放射强度|URP Renderer Feature · Radial Blur|Post Process Material · RadialBlur|Screen CanvasItem Shader · Radial
heatwave|热浪扭曲|Heat Haze|火焰折射/热空气抖动/爆炸空间扭曲/空气波纹/热气扭曲|用滚动噪声偏移背景采样坐标，模拟火焰或喷气口上方的晃动热流。|渲染一块带法线噪声的透明面片去扰动已绘制的屏幕颜色缓冲，扭曲范围由遮罩限定，避免波及整个画面。|加大热流扰动幅度，观察火焰上方的背景线条如何扭曲起伏。|扰动幅度|Shader Graph · Scene Color + Normal|Translucent Material · Refraction|BackBufferCopy + Screen UV Offset
fow|战争迷雾|Fog of War|未探索黑雾/视野迷雾/探图开雾/迷雾驱散|未踏足的区域全黑，离开后变灰，只有当前视野圈内实时可见。|维护一张低分辨率可见性纹理记录「未探索、已探索、当前可见」三种状态，每帧按单位视野圆更新并平滑叠到地图上。|扩大视野半径，观察角色移动时如何驱散黑雾并保留已探索灰区。|视野半径|RenderTexture Mask + Projector|Render Target + Post Process|ImageTexture Mask + CanvasItem Shader
floatingtext|飘字反馈|Floating Combat Text|伤害数字/暴击飘字/跳字/扣血数字/弹跳伤害字|命中时在目标头顶弹出数值并上浮淡出，暴击时放大变色强调。|把世界坐标投影到屏幕或使用世界空间文字组件，叠加初速度与重力抛物线，高频触发时配合对象池复用避免卡顿。|调高暴击放大倍率，比较普通伤害与金色暴击数字的弹跳效果。|暴击倍率|TextMeshPro + Object Pool|Widget Component / Niagara Text|Label + Tween / Pool
ghostpreview|建造虚影|Placement Ghost|放置预览/绿红半透明模型/建筑虚影/摆放提示/落位预览|放置物体前先显示半透明预览，空地亮绿可放，碰到障碍变红禁止。|用目标模型的轻量复制体关闭实体碰撞，每帧做空间重叠检测，按是否合法切换绿色或红色材质。|横向移动虚影经过石块，观察合法绿态与重叠红态的切换。|放置位置|OverlapBox + Preview Material|Box Overlap + Dynamic Material|Area3D / ShapeCast3D + Material Override
# 场景与逻辑
lerp|线性插值|Linear Interpolation|Lerp/按比例混合/数值渐变/两点插值|按 0 到 1 的进度在起点与终点之间算出中间值。|公式为 a + (b - a) * t，用于平滑移动、颜色混合与镜头过渡。帧更新里反复用当前值向目标插值时需结合指数衰减来消除帧率差异。|拖动进度 t，观察小球位置与颜色在两端之间按比例变化。|插值进度|Mathf.Lerp / Vector3.Lerp|FMath::Lerp / VInterp|lerp() / Vector2.lerp()
procgen|程序化生成|Procedural Generation|肉鸽随机地图/种子生成/随机地牢/算法造图/PCG/地图种子|用规则配合随机种子自动拼出地图、地牢或地形。|固定算法读取同一个种子会复现完全相同的布局，便于分享关卡与调试；生成后通常要做连通性校验，防止出现死路。|切换随机种子，观察地牢房间分布与连线重新生成。|随机种子|System.Random(seed) + Tilemap|PCG Framework / Random Stream|RandomNumberGenerator.seed + TileMap
grid|网格吸附|Grid Snapping|对齐格子/步进吸附/格子建造/方块对齐|把连续拖动的位置对齐到最近格点，让模块严丝合缝拼接。|将坐标除以网格尺寸取整再乘回网格尺寸。自由光标与吸附结果分开显示，能让玩家同时看清指针位置和实际落位。|改变网格步长，观察方块如何按格点跳步对齐到目标位置。|网格尺寸|Mathf.Round(x / size) * size|Vector Snapped to Grid|Vector2.snapped()
quadtree|空间分区|Spatial Partitioning|四叉树/八叉树/九宫格AOI/碰撞粗筛/空间哈希/空间划分|把地图按密度切分小块，查找附近目标时只扫相邻格子。|物体密集的区域继续细分，查询范围时先跳过不相交的大块，把全图两两检测从平方级降到局部扫描。|调低单格容量上限，观察高密度区域如何自动继续细分四叉树。|细分灵敏度|Quadtree / Spatial Hash Grid|Spatial Hash / Broadphase|Spatial Grid / Physics Broadphase
netinterp|网络插值|Entity Interpolation|联机平滑/远程角色插值/网络补间/防联机瞬移/快照插值|客户端略微延迟一小段，在服务器发来的离散位置快照之间平滑补帧。|网络包通常每秒只到十几次，直接赋值坐标会让其他玩家像瞬移。保留几十毫秒快照缓冲做插值可以换来流畅移动。|增大插值缓冲时长，对比上方原始跳变包与下方平滑轨迹。|缓冲平滑|NetworkTransform Interpolation|Character Movement · Simulated Proxy|MultiplayerSynchronizer + Lerp Buffer
clientpred|客户端预测|Client-Side Prediction|本地先动/防操作延迟/拉回校正/网络回滚校正/Reconciliation|联机按键时本地立刻先移动，收到服务器权威状态偏差时再校正。|不等往返延迟就能响应手感；客户端需缓存带序号的输入记录，收到服务器旧时刻位置后重演后续输入，避免明显回弹。|增大网络延迟，对比等待回包与本地预测加校正的响应差距。|模拟延迟|Netcode / Prediction Tick + Reconcile|Character Movement · ServerMove|Input Buffer + State Reconcile
rubberband|橡皮筋机制|Rubber Banding|动态难度/赛车追赶/落后加速/领先减速/动态平衡|悄悄给落后方补一点速度、给遥遥领先方限速，让比赛保持紧张。|按与第一名的距离差计算隐性速度修正系数。修正过猛会被玩家明显察觉破坏公平感，通常设温和上下限。|提高平衡力度，观察落后的青车如何逐步缩短与领跑金车的距离。|平衡力度|Distance Delta -> Speed Multiplier|Spline Distance -> Max Speed Curve|Distance Ratio -> Speed Clamp
# 界面与音频
diegetic|叙事性界面|Diegetic UI|世界内UI/装备血条/融入场景的UI/背包电量条/无HUD血条|把血量、弹药直接做在角色装备或武器屏幕上，融入游戏世界。|界面元素存在于场景三维空间里，主角和玩家都能看到。它提升沉浸感，远距离或高速混战时需保证足够字号与亮度对比。|调整当前生命值，对比传统顶角血条与角色背甲上的实景光条。|当前生命|World Space Canvas / Emissive Bar|Widget Component / Material Param|SubViewport / Sprite3D Material
minimap|小地图投影|Minimap Projection|雷达图/右上角小地图/世界转小地图坐标/小地图朝向|把大地图里的角色与目标按比例缩放并旋转，映射到角落雷达框。|计算目标相对主角的偏移并按缩放倍率裁剪到圆框内，再决定采用「北朝上」还是「镜头朝上」旋转方式。|调节小地图缩放，观察雷达圆框内可见目标范围的变化。|地图缩放|RenderTexture Camera / UI Matrix|SceneCapture2D / UMG Material|SubViewport / Coordinate Transform
offscreen|屏外指示器|Off-Screen Indicator|边缘箭头/任务方向标/屏幕外提示/贴边图标/目标方向箭头|目标离开屏幕视野时，把方向箭头贴在屏幕边缘指向它的方位。|把目标世界坐标转到屏幕坐标并裁剪到安全内框边界，用方向角旋转箭头；目标回到屏内时切换回正常头顶标记。|改变目标绕行角度，观察金色指示箭头如何沿取景框四边滑动追踪。|目标角度|WorldToViewportPoint + Clamp|ProjectWorldLocationToScreen + Clamp|Camera.unproject_position + Clamp
typewriter|逐字打字机|Typewriter Text|对白逐字显示/文字一个个蹦出来/剧情打字机/说话字幕节奏|对白按节奏逐字显现，方便控制叙事停顿并配合按键跳过。|按可见字符数递增截断显示，注意先按完整文本排版换行，防止单个词在蹦字过程中突然跳到下一行。|加快打字速度，观察对话框内的字符逐格亮起。|出字速度|TextMeshPro.maxVisibleCharacters|RichTextBlock + Char Timer|Label.visible_characters
subtitles|字幕衬底|Subtitles and Backing|字幕黑底/字幕可读性/语音字幕/辅助字幕/文字背景板|给字幕加半透明暗底板，保证在亮雪地或暗夜景上都能看清。|高反差背景容易吞掉纯白文字，暗色半透明衬底与轻描边能稳定对比度，并方便玩家在设置里调节字号和背景浓度。|提高衬底不透明度，对比亮暗交界背景上字幕的易读性变化。|衬底浓度|TextMeshPro + Panel Image Alpha|UMG Border + Background Opacity|Label + StyleBoxFlat Background
pitchvar|随机音高变化|Pitch Variation|脚步声防机械/随机变调/音效去重复/枪声微调/音高抖动|每次播放高频音效时随机微调音高，消除机械重复感。|在 0.92 到 1.08 倍等小范围内随机采样播放速率，搭配少量音量波动即可让同一份脚步声素材听起来自然很多。|增大音高随机幅度，观察连续脚步声的音调柱从整齐划一变成错落自然。|随机幅度|AudioSource.pitch = Random.Range|MetaSound / Sound Cue Modulator|AudioStreamPlayer.pitch_scale
audiopool|声道上限|Voice Limiting|声音爆音控制/最大同时发声数/音效限流/抢占旧声音/Voice Stealing|限制同一音效同时发声的数量上限，超限时裁掉最老或最轻的声道。|短时间内叠加几十次相同爆炸会导致削波失真和内存暴涨。设置并发上限与冷却间隔能保持混音干净。|调低允许同时发声的上限，观察超限的旧声道如何被静音淘汰。|声道上限|Audio Mixer / Cooldown & Voice Cap|Sound Concurrency · Max Count|AudioStreamPolyphonic · Max Polyphony
crossfadeaudio|音频交叉淡化|Audio Crossfade|BGM无缝切歌/探索切战斗音乐/背景音乐过渡/音乐渐变切换|切换背景音乐时让旧曲渐弱、新曲渐强，过渡平滑不生硬。|同时播放两条音轨并用等功率曲线交叉调节增益，避免线性淡出在中点出现音量凹陷。|拖动切换进度，观察探索曲与战斗曲的音量包络如何平滑交错。|切换进度|AudioMixer Snapshot / Coroutine|MetaSound / AudioComponent Fade|AudioStreamPlayer + Tween db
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
