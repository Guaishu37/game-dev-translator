// Match visible passages and keep negative instructions out of the positive brief.
function translate(input, dictionary) {
  const rules = {
    emission:
      /(?:灯牌|招牌|水晶|晶体|物体|纹路|字|石头).{0,5}(?:发出.{0,4}光|亮起来|发亮|亮着)|(?:自己|本身|自身).{0,4}(?:亮|发光)/,
    particle: /(?:飘|飞|溅|炸|散|喷).{0,6}(?:尘|屑|火星|雪花|亮点|碎片|星星)/,
    shadow: /(?:影子|阴影).{0,8}(?:软|柔|糊|羽化)/,
    rim: /(?:人物|角色|身体|轮廓|边缘).{0,5}(?:一圈|一道|一层).{0,4}(?:亮边|亮线|边光|光边)/,
    root: /(?:跑|走|脚).{0,6}(?:在滑|打滑|滑动|滑行)/,
    fov: /(?:冲刺|加速|疾跑).{0,7}(?:拉远|拉开|变广|变宽)/,
    volume:
      /[光阳日].{0,8}(?:穿|透|射|照|洒).{0,6}(?:林|窗|雾|云|缝|树)|(?:雾|窗|林|树|云).{0,9}(?:光束|光线|阳光|一束|光斑)/,
    point: /(?:照亮|映亮|照到).{0,6}(?:墙|周围|地|旁边|附近|房间)/,
    bloom:
      /(?:亮|光|灯).{0,6}(?:晕开|溢出|散开|一圈|朦胧)|(?:边缘|周围).{0,6}(?:晕|柔光)/,
    ik: /(?:脚|腿|手).{0,8}(?:贴|踩|扶|够|抓|吸附|对齐|落在|悬空|嵌进).{0,6}(?:坡|地|台阶|楼梯|地面|把手|桌|墙|扶手|门|石头)|(?:坡|台阶|楼梯).{0,7}(?:脚|腿)/,
    dof: /(?:背景|后面|远景|前景|远处).{0,7}(?:糊|虚|模糊|不清)|(?:虚化|模糊).{0,6}(?:背景|前景|远处)/,
    shake: /(?:镜头|相机|屏幕|画面).{0,5}(?:抖|震|振|颤|晃)/,
    hitstop:
      /(?:打中|打到|击中|命中|碰到|接触|撞到|砸中).{0,8}(?:停|顿|卡住|冻住)/,
    trail: /(?:留下|身后|后面|拖着|带着).{0,8}(?:光|影|尾|痕|线|带)/,
    coyote: /(?:离开|走出|踏空|掉下).{0,15}(?:跳|起跃)/,
    buffer: /(?:落地|着地).{0,5}(?:前|之前).{0,5}(?:按|跳)/,
    parallax: /远.{0,6}慢.{0,8}近|近.{0,6}快.{0,8}远/,
    trigger: /(?:靠近|走到|走进).{0,9}(?:开|亮|触发|出现)/,
    blend: /走.{0,7}(?:切换|过渡|变).{0,5}跑/,
    nav: /(?:绕开|绕过|避开).{0,6}(?:树|墙|石|障碍|箱)/,
  };
  const results = [],
    unknown = [];
  for (const chunk of input
    .normalize("NFKC")
    .split(
      /[，。！？,!?；;\n]|\.(?!\d)|(?:但是|然后|同时|而且|但是要|还要|改成|只要|并且|但要|而是|再让)|(?=不要|别让|不想|不需要|不希望|不用)/,
    )) {
    const part = chunk.trim();
    if (!part) continue;
    const hits = [];
    for (const term of dictionary) {
      const matches = [term.zh, term.en, ...term.aliases].map((key) => {
        if (/^[a-z0-9 ]+$/i.test(key))
          return part.match(new RegExp("\\b" + key + "\\b", "i"))?.[0];
        return part.toLowerCase().includes(key.toLowerCase()) ? key : "";
      });
      const phrase = [...matches, rules[term.id]?.exec(part)?.[0]]
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)[0];
      if (!phrase) continue;
      const index = part.toLowerCase().indexOf(phrase.toLowerCase());
      const negative =
        /(?:别|不要|不能|不想|无需|不希望|不用|不需要|去掉|避免|禁止|关闭|取消|不要有|没有|不让|不再|不应|不准|不)$/u.test(
          part.slice(0, index),
        ) ||
        /(?:别|不要|不能|不想|不希望|不用|不需要|去掉|避免|禁止|关闭|取消|没有)/.test(
          part.slice(0, index + phrase.length),
        ) ||
        /^(?:关掉|去掉|关闭|取消)/.test(part.slice(index + phrase.length));
      hits.push({ term, part, phrase, negative, index });
    }
    if (!hits.length) unknown.push(part);
    for (const hit of hits.sort((a, b) => a.index - b.index)) {
      if (
        hits.some(
          (h) =>
            h.phrase !== hit.phrase &&
            h.phrase.includes(hit.phrase) &&
            !["emission", "sun"].includes(hit.term.id),
        )
      )
        continue;
      if (
        !results.some(
          (r) => r.term.id === hit.term.id && r.negative === hit.negative,
        )
      )
        results.push(hit);
    }
  }
  return { results, unknown };
}
if (typeof module !== "undefined") module.exports = translate;
