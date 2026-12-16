const assert = require("node:assert/strict");
const terms = require("../core/terms");
const translate = require("../core/translate");
const ids = (text) =>
  translate(text, terms).results.map(
    ({ term, negative }) => (negative ? "!" : "") + term.id,
  );
assert.equal(new Set(terms.map((t) => t.id)).size, terms.length);
for (const t of terms) {
  assert.equal(t.engines.length, 3);
  for (const field of [
    t.zh,
    t.en,
    t.summary,
    t.detail,
    t.example,
    t.control,
    t.category,
    ...t.aliases,
    ...t.engines,
  ])
    assert.ok(field?.trim(), t.id);
  for (const key of [t.zh, t.en]) assert.deepEqual(ids(key), [t.id], key);
}
const cases = [
["角色在半空还能再跳一下",["doublejump"]],
["贴着墙慢慢滑下来，蹬着墙往上跳",["wallslide","walljump"]],
["金币从旁边飞向玩家",["magnet"]],
["镜头别露出地图外面",["camerabounds"]],
["按一下就向前冲，冲刺后等两秒才能再用",["dash","cooldown"]],
["从下面穿上去，空中改变方向",["oneway","aircontrol"]],
["呼吸灯，昼夜交替",["pulse","daynight"]],
["落下太慢，不要二段跳",["gravity","!doublejump"]],
  ["镜头不要抖，背景要虚一点", ["!shake", "dof"]],
  ["背景不要糊，镜头轻轻晃一下", ["!dof", "shake"]],
  ["给我电影感", []],
  ["冲刺时镜头不要震", ["!shake"]],
  ["走进教堂说话时有很长的尾音", ["reverb"]],
  ["隔着墙听起来很闷", ["lowpass"]],
  ["屏幕四个角慢慢暗下来", ["vignette"]],
  ["角色跳起来会拉长，落地压扁", ["squash"]],
  ["角色的眼珠一直盯着我", ["lookat"]],
  ["对话框怎么拉大都让四角不变", ["nine"]],
  ["鼠标放在装备上就显示详情", ["tooltip"]],
  ["灯光往外扩散但不要镜头震动", ["bloom", "!shake"]],
  ["选中的物品外面有一条白线", ["outline"]],
  ["画面想要偏暖", ["grade"]],
  ["角色开口的时候BGM自动压下去", ["duck"]],
  ["像老电影一样有沙粒", ["grain"]],
  ["转镜头的时候画面别变糊", ["!motion"]],
  ["小球撞墙之后弹回来", ["bounce"]],
  ["站在冰面上刹不住", ["friction"]],
  ["NPC在花园里来回走", ["patrol"]],
  ["想让屏幕边缘的颜色分成红蓝两层", ["chroma"]],
  ["背包要跟着身体动", ["socket"]],
  ["一切都慢下来", ["slow"]],
  ["角色软趴趴地倒下去", ["ragdoll"]],
  ["镜头要等到边缘才开始移动", ["deadzone"]],
  ["在山谷里喊一声能听到好几遍", ["echo"]],
  ["别让摄像头挡住按钮", ["safe"]],
  ["希望人群互相让一让", ["steer"]],
  ["手电筒固定到手上", ["socket"]],
  ["角色背后的树能不能看不真切", ["dof"]],
  [
    "从室内走到室外，画面先白一下再慢慢看清，阳光穿过树叶，空气中飘着灰尘。",
    ["exposure", "volume", "particle"],
  ],
  ["脚不要穿地，关节不要反折", ["ik", "limit"]],
  ["角色冲刺时身后留下多个分身残影，镜头要慢半拍", ["afterimage", "follow"]],
  ["说话时音乐变小，进入山洞要有混响", ["duck", "reverb"]],
  ["打击感更强一点", []],
  ["不要震屏只要拖尾", ["!shake", "trail"]],
  ["Cone Emission", ["cone"]],
  ["远处的山逐渐发白", ["fog"]],
  ["长按跳得高", ["jump"]],
  ["希望能看到车漆的拉丝金属效果", ["coat", "aniso"]],
  [
    "灯牌自己亮，周围有一圈光，还要照亮旁边的墙。",
    ["emission", "bloom", "point"],
  ],
  [
    "阳光穿过树叶，空气里有飘动的光点，远处的背景虚化。",
    ["volume", "particle", "dof"],
  ],
  ["上下楼梯时脚底贴着台阶，走路到跑步的动作过渡要自然。", ["ik", "blend"]],
  [
    "冲刺时身后留下一道蓝光，视野变宽，落地时镜头抖一下，不要运动模糊。",
    ["trail", "fov", "shake", "!motion"],
  ],
  ["给我一点卡肉感，击中时停半拍，别让屏幕晃", ["hitstop", "!shake"]],
  ["走出平台还能跳，落地前按跳也有效", ["coyote", "buffer"]],
  ["不是很懂，能让它再好看点吗", []],
  ["bike, priority, gift", []],
  ["IK，FK 和 AO，FOV", ["ik", "fk", "ao", "fov"]],
  ["不要辉光，只要自发光", ["!bloom", "emission"]],
  ["希望金属的反光模糊一点", ["rough"]],
  ["山洞里的水晶发出蓝光，周围有一圈淡淡的光晕", ["emission", "bloom"]],
  ["让手一直扶着墙，背景再虚一点", ["ik", "dof"]],
  ["让它可以自己绕过前面的箱子", ["nav"]],
  ["角色靠近门就自动打开", ["trigger"]],
  ["角色离开地面0.1秒还有机会跳起来", ["coyote"]],
  ["角色跳起来后还能再跳一次，靠近金币时它会飞过来，镜头不要晃", ["doublejump", "magnet", "!shake"]],
  ["冲刺时留下一道蓝光，别晃屏幕", ["trail", "!shake"]],
  ["人物冲刺时有一道蓝光", ["trail"]],
  ["人物不要穿墙，不要穿模", ["collider"]],
  ["不要碰撞体", ["!collider"]],
  ["画面淡入淡出", ["fade"]],
  ["冲刺时留拖尾但不要残影", ["trail", "!afterimage"]],
  ["脚不要穿地", ["ik"]],
  ["别让脚穿地", ["ik"]],
  ["不要 IK", ["!ik"]],
  ["关闭反向运动学", ["!ik"]],
  ["脚不要穿地，但不要震屏", ["ik", "!shake"]],
  ["不要 IK，只要脚底投影圆", ["!ik", "blobshadow"]],
  ["上下楼梯脚不要穿地，镜头不要穿墙，不要运动模糊", ["ik", "springarm", "!motion"]],
  ["角色蹲下钻过矮洞，跳到台边能扒住翻上去", ["crouch", "mantle"]],
  ["挨打往后飞一段，翻滚时短暂无敌不掉血", ["knockback", "iframes"]],
  ["不要无敌帧，只要受击击退", ["!iframes", "knockback"]],
  ["跳到最高点飘一下，空中滑翔慢慢飘落", ["apex", "glide"]],
  ["按住加速跑，角色掉头平滑转身，不要运动模糊", ["sprint", "turnrate", "!motion"]],
  ["镜头不要穿墙，鼠标绕着角色转", ["springarm", "orbit"]],
  ["不要相机防穿墙", ["!springarm"]],
  ["战斗时锁定敌人，过场镜头平滑切换", ["lockon", "blendcam"]],
  ["压弯时画面歪一点，开枪镜头往上抬，不要走路镜头一颠一颠", ["dutch", "recoil", "!headbob"]],
  ["走路镜头一颠一颠", ["headbob"]],
  ["双人同屏自动拉远，镜头别露出地图外面", ["splitframe", "camerabounds"]],
  ["水底要有流动的光斑，石块底部补上贴地阴影", ["caustics", "contactshadow"]],
  ["跳跃时脚下画一个黑圈，角色用三点布光", ["blobshadow", "threepoint"]],
  ["这盏灯只照角色不照背景，霓虹灯牌照亮墙", ["lightmask", "emissivegi"]],
  ["屏幕径向光柱，不要胶片颗粒", ["lightshaft", "!grain"]],
  ["挥剑拉长涂抹，卡通动作一拍二抽帧", ["smear", "stepped"]],
  ["不要抽帧动画", ["!stepped"]],
  ["IK平滑开关，站着转身不滑脚", ["ikblend", "turninplace"]],
  ["边走边上下瞄准，跑步转弯身体倾斜，闪避可以取消后摇", ["aimoffset", "lean", "cancel"]],
  ["不要后摇取消", ["!cancel"]],
  ["雨天地面湿漉漉反光很强", ["rough"]],
  ["墙上留下弹痕，谷底有一层雾", ["decal", "heightfog"]],
  ["水下画面扭曲，二次元卡通风格", ["refraction", "toon"]],
  ["高速子弹不要穿过薄墙", ["ccd"]],
  ["掉血后血条白条慢慢追上，冲刺消耗耐力", ["damagebar", "stamina"]],
  ["草地随风摆动，白天夜晚交替", ["displace", "daynight"]],
  ["砍中敌人闪白一下，掉下去从最近存档点继续", ["flash", "checkpoint"]],
  ["跑步不要滑步，去掉画面边缘锯齿", ["root", "aa"]],
  ["消除阴影痤疮", ["bias"]],
];
for (const [input, expected] of cases)
  assert.deepEqual(ids(input), expected, input);
const noBlur = translate("冲刺时身后留下一道蓝光，落地时镜头抖一下，不要运动模糊", terms);
assert.deepEqual(
  translate.followup("冲刺时身后留下一道蓝光，落地时镜头抖一下，不要运动模糊", noBlur.results, noBlur.unknown, terms).ids,
  [],
);
const vagueBlur = translate("画面模糊，镜头不要晃", terms);
assert.ok(
  translate.followup("画面模糊，镜头不要晃", vagueBlur.results, vagueBlur.unknown, terms).ids.includes("dof"),
);
console.log(
  terms.length +
    " entries, " +
    terms.length * 2 +
    " names and " +
    cases.length +
    " phrases passed.",
);
