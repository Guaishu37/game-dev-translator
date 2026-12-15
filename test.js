const assert = require("node:assert/strict");
const terms = require("./terms");
const translate = require("./translate");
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
];
for (const [input, expected] of cases)
  assert.deepEqual(ids(input), expected, input);
console.log(
  terms.length +
    " entries, " +
    terms.length * 2 +
    " names and " +
    cases.length +
    " phrases passed.",
);
