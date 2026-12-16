// Shared concept relationships, acceptance checks and demo preset metadata for Web & LLM tools.
(function (factory) {
  const data = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else globalThis.GameLexKnowledge = data;
})(function () {
  const families = `bloom emission point gi rim outline
volume fog heightfog spot cookie
sun area shadow bias cascade
ambient probe bake gi ao
falloff point spot area
reflectionprobe rough metal pbr specular
temperature grade whitebalance tonemap exposure
sky parallax fog sun
bone skin retarget socket transform
ik fk pole limit lookat footlock
blend crossfade additive mask sync
root footlock ik sync event
morph key ease overlap
anticipation squash overlap ragdoll spring
dof fov dolly ortho
shake hitstop flash impact slow
motion trail afterimage chroma
vignette lens grain grade barrel
follow deadzone lead shake
clipplane cull ortho fov
albedo pbr shader metal
coat aniso rough specular sss
normal displace mesh uv
alpha clip dissolve refraction
lod mip aa mesh
toon outline rim shader
particle burst cone lifetime turbulence attractor
decal flipbook billboard uv
shockwave impact particle flash
rigid impulse bounce friction drag
hinge spring limit ragdoll
collider trigger layers ccd
ray sweep collider vision
coyote jump buffer step slope
prefab pool instance draw
fsm patrol vision nav steer
cull occlusion stream lod
budget tick draw overdraw
audio reverb echo doppler lowpass duck
anchor nine safe progress tooltip
gravity doublejump jump walljump wallslide aircontrol
oneway movingplatform checkpoint coyote buffer
dash accel brake aircontrol stamina cooldown
pickup magnet waypoint nav
camerabounds pan zoom ortho
pivot loop pingpong key
fade radial damagebar progress
panning audio doppler
tiling scrolluv uv
pulse bloom emission
daynight sun sky
crouch collider sweep step mantle
mantle walljump wallslide step coyote
knockback impulse hitstop iframes flash
apex gravity jump doublejump glide aircontrol
sprint dash accel brake stamina turnrate
springarm orbit lockon blendcam follow
dutch recoil headbob shake fov
splitframe zoom camerabounds pan deadzone
caustics refraction cookie scrolluv normal
contactshadow blobshadow shadow bias ao
threepoint rim ambient sun lightmask
lightshaft volume sun lens fog
emissivegi emission gi point bloom
smear motion trail afterimage impact
stepped key ease loop pingpong
ikblend ik fk footlock crossfade
turninplace aimoffset lookat turnrate root
lean overlap anticipation blend sprint
cancel event anticipation hitstop iframes
zfight bias clipplane decal
backface cull mesh normal
triplanar uv tiling normal
dither alpha clip fade
fresnel rim specular refraction
pixelate aa mip toon
parallaxoccl normal displace uv
texel mip uv tiling
hitbox collider trigger sweep iframes
telegraph anticipation hitstop shockwave
radialblur motion fov dash
heatwave refraction turbulence particle
fow occlusion vision minimap
floatingtext damagebar pool ease
ghostpreview collider trigger alpha
lerp ease key blend
procgen waypoint nav stream
grid transform anchor prefab
quadtree cull occlusion collider
netinterp lerp follow tick
clientpred netinterp buffer tick
rubberband accel sprint budget
diegetic progress damagebar anchor
minimap ortho zoom offscreen fow
offscreen waypoint minimap anchor
typewriter tooltip fade ease
subtitles safe anchor fade
pitchvar audio reverb event
audiopool pool duck audio
crossfadeaudio duck fade reverb`
    .split("\n")
    .map((s) => s.split(" "));

  const spotChecks = {
    bloom: "调低强度，亮部周围的光晕应缩小，主体的纹理仍然清楚。",
    emission: "降低环境照明后，物体自身仍然可见。",
    point: "让旁边的物体靠近光源，检查受光面是否变亮。",
    shadow: "观察物体接地处的接触阴影与远端投影，确认近实远柔不悬浮。",
    volume: "转动相机使遮挡物掠过光源，检查光束能否随遮挡实时切割。",
    dof: "把焦点从近处移到远处，检查两处清晰度的变化。",
    trail: "运动时轨迹连续，停止后轨迹在约定时间内淡出，瞬移时不拉长线。",
    afterimage: "移动时每隔固定间隔生成独立轮廓副本，并按寿命依次淡出。",
    particle: "观察单个亮点，检查生成、移动、淡出和消失的时机。",
    shake: "在触发点前后逐帧回放，确认震动只在指定时机出现，结束后没有偏移，UI 保持静止。",
    exposure: "在暗处与亮处往返，确认亮度平稳恢复且没有持续闪烁。",
    vignette: "横移镜头，暗边应固定在画面四周，中央亮度保持稳定。",
    grade: "切换调色前后，检查整体冷暖和关键物体的辨识度。",
    ik: "移动目标到不同高度和臂展之外，检查末端能否贴合、关节有无反折。",
    fk: "旋转父关节时，检查子关节是否保持局部角度同步跟随。",
    root: "播放走跑循环，对照支撑脚与地面纹理确认无明显滑步。",
    coyote: "分别在刚离开平台和超过宽限时间后按跳，检查能否起跳且不会产生额外二段跳。",
    buffer: "分别在落地前后按键，检查有效窗口内的输入是否只触发一次。",
    doublejump: "空中连按两次和长按一次分别测试，确认只消耗一次空中跳跃并在落地后重置。",
    fov: "在同一位置对照触发前后的可见范围，效果结束后检查是否平滑恢复。",
    hitstop: "慢放接触瞬间，检查战斗对象短暂停顿而界面计时和恢复时钟照常推进。",
    flash: "连续受击时检查闪白能否限频且迅速回落到原始材质颜色。",
    collider: "让角色贴墙斜向移动和高速冲刺，确认不会被卡死也不会穿透障碍。",
    ccd: "用高速投射物垂直射向薄墙，对比开启前后是否出现隧穿漏检。",
    duck: "对照说话前后音乐响度，检查人声清晰度和释放恢复是否自然无抽吸感。",
    lowpass: "在墙体前后或入水前后切换，确认高频明显衰减而非单纯拉低总音量。",
    magnet: "分别在吸附半径内外停留，确认物品进入范围后平滑飞向角色且只结算一次。",
    camerabounds: "角色走到关卡最左/最右端时，检查取景框先停在边界内，不露出地图外空白。",
    crouch: "在矮通道内尝试松开下蹲，确认头顶有遮挡时不会卡进天花板。",
    mantle: "在不同高度的平台边缘尝试起跳，确认翻越完成后落脚稳固且不穿模。",
    iframes: "在闪避或受击后的窗口内触发攻击判定，确认不扣血但墙体和地面碰撞仍生效。",
    springarm: "让角色贴近拐角和石墙并旋转镜头，确认画面不会穿墙且离开后平滑恢复臂长。",
    contactshadow: "拉近视角观察物体接触地面处，确认细阴影紧贴底座且随主光方向变化。",
    blobshadow: "让角色起跳到不同高度，确认正下方圆影随离地高度缩小变淡。",
    ikblend: "在跑动与站立或攀爬切换时慢放观察，确认 IK 启停没有关节瞬间抽搐。",
    cancel: "在攻击前摇、判定和后摇阶段分别输入闪避，确认只在指定可取消窗口内打断。",
    zfight: "旋转或拉远镜头观察重合面边缘，确认不会出现闪烁条纹。",
    backface: "绕模型转到背面并确认薄片或室内墙面朝向符合预期。",
    triplanar: "检查陡峭悬崖与水平地面的贴图接缝，确认竖面没有明显拉伸。",
    dither: "让遮挡柱子挡在镜头与角色之间，确认点阵镂空过渡平滑且无排序穿帮。",
    hitbox: "开启调试框逐帧回放攻击动画，核对红色攻击框仅在生效帧激活。",
    telegraph: "计时预警出现到伤害生效的间隔，确认留出足够躲避反应时间。",
    fow: "带角色走过再离开区域，确认三态（未探索黑、已探索灰、当前亮）切换正常。",
    grid: "拖动放置多个模块，确认坐标均落在整数格点且无微小缝隙。",
    clientpred: "在模拟 150ms 延迟下连续转向移动，确认按键响应即时且校正无剧烈抖动。",
    offscreen: "旋转视角让目标离开屏幕四边，确认边缘箭头准确贴边并指向目标。",
    pitchvar: "连续快速触发 10 次同一脚步声，确认无明显机械复读感。",
    crossfadeaudio: "在探索与战斗边界来回触发切换，确认两首音乐平稳过渡无音量凹陷。",
  };

  // Semantic presets and one-shot trigger metadata for interactive demos.
  const presets = {
    bloom: [
      ["关闭", 0],
      ["柔和", 32],
      ["霓虹", 72],
      ["过曝", 100],
    ],
    dof: [
      ["全清晰", 0],
      ["轻微", 28],
      ["电影感", 68],
      ["极浅焦", 100],
    ],
    fov: [
      ["长焦 45°", 8],
      ["标准 68°", 43],
      ["广角 92°", 74],
      ["冲刺 112°", 98],
    ],
    hitstop: [
      ["无顿帧", 0],
      ["轻击 2帧", 26],
      ["重击 5帧", 64],
      ["终结 9帧", 96],
    ],
    shake: [
      ["关闭", 0],
      ["轻震", 28],
      ["重击", 68],
      ["爆炸", 100],
    ],
    coyote: [
      ["0 ms", 0],
      ["80 ms", 32],
      ["140 ms", 64],
      ["220 ms", 96],
    ],
    buffer: [
      ["0 ms", 0],
      ["80 ms", 34],
      ["140 ms", 66],
      ["240 ms", 96],
    ],
    shadow: [
      ["硬阴影", 0],
      ["晴天", 28],
      ["柔光", 64],
      ["阴天", 98],
    ],
    volume: [
      ["关闭", 0],
      ["薄雾", 35],
      ["林间", 72],
      ["浓雾", 100],
    ],
    trail: [
      ["关闭", 0],
      ["短尾", 30],
      ["流光", 70],
      ["长拖尾", 96],
    ],
    rough: [
      ["镜面", 8],
      ["缎面", 36],
      ["磨砂", 70],
      ["粗糙", 96],
    ],
    metal: [
      ["非金属", 0],
      ["过渡", 40],
      ["金属", 88],
      ["纯金属", 100],
    ],
    doublejump: [
      ["早跳", 12],
      ["上升段", 42],
      ["顶点", 72],
      ["下落补救", 96],
    ],
    gravity: [
      ["低重力", 8],
      ["飘逸", 38],
      ["标准", 68],
      ["沉重", 98],
    ],
    zfight: [
      ["重面闪烁", 0],
      ["临界", 25],
      ["轻微偏移", 60],
      ["完全分离", 100],
    ],
    pixelate: [
      ["原画", 0],
      ["轻像素", 32],
      ["复古", 68],
      ["粗块", 100],
    ],
    dither: [
      ["实心", 0],
      ["轻网点", 36],
      ["半透视", 68],
      ["强镂空", 96],
    ],
    clientpred: [
      ["本地 0ms", 0],
      ["顺畅 60ms", 30],
      ["高延迟 150ms", 68],
      ["极端 250ms", 100],
    ],
  };

  const triggerable = new Set(
    "hitstop shake flash impact burst shockwave coyote buffer dash doublejump brake checkpoint damagebar knockback iframes cancel recoil mantle hitbox telegraph floatingtext typewriter".split(
      " ",
    ),
  );

  function relatedIds(id, limit = 5) {
    const ids = new Set(families.filter((g) => g.includes(id)).flat());
    ids.delete(id);
    return [...ids].slice(0, limit);
  }

  function checkOf(term, negative = false) {
    if (negative) return "回放对应片段，确认未出现该效果。";
    return (
      spotChecks[term.id] ||
      "对照调整「" + term.control + "」前后的画面，检查是否符合预期。"
    );
  }

  return {
    families,
    spotChecks,
    presets,
    triggerable,
    relatedIds,
    checkOf,
  };
});
