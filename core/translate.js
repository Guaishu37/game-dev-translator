// Match pairs of cues even if the speaker changes their order.
function paired(subject, change) {
  return new RegExp(
    "(?:" +
      subject +
      ").{0,12}(?:" +
      change +
      ")|(?:" +
      change +
      ").{0,12}(?:" +
      subject +
      ")",
    "i",
  );
}
const conceptRules = {
  motion: paired(
    "快速移动|转视角|甩头|转镜头|飞驰|转动|跑得快",
    "糊|看不清|拉丝",
  ),
  vignette: paired("四周|四个角|四角|屏幕边上|画面边缘", "黑|变暗|压暗|暗下"),
  grade: paired(
    "整个画面|整体|全屏|色彩|画面",
    "偏暖|偏冷|复古|泛黄|偏黄|偏青|偏蓝|去色",
  ),
  grain: paired("胶片|画面|屏幕|老电影", "颗粒|噪点|沙粒"),
  chroma: paired("边缘|轮廓|画面", "红蓝|彩色重影|分色|彩边"),
  deadzone: paired(
    "镜头|视角|相机|画面",
    "走几步都不动|到边上才|到边缘才|出框才|走出范围才",
  ),
  lead: paired("镜头|屏幕|视角|画面", "前面多留|多看到前|多看点前|前方多留"),
  lookat: paired("脑袋|头部|眼睛|目光|眼珠", "盯|跟着|追着|看向|望向"),
  socket: paired("帽子|道具|手电筒|背包|饰品", "跟着|绑在|固定到|挂到|粘在"),
  outline: paired(
    "物品|道具|选中|可拾取|交互物",
    "外框|描边|白线|勾边|亮线|边框|白边",
  ),
  dissolve: paired(
    "身体|角色|物体|模型",
    "化作灰|从边缘消失|烧成灰|慢慢碎掉|破洞消失",
  ),
  squash: paired("跳起|着地|落地|小球", "压扁|变扁|变长|拉长"),
  ragdoll: paired("角色|四肢|身体|人偶", "软趴趴|软绵绵|散架一样|滚下楼梯"),
  slow: paired("时间|周围|全世界|一切|所有东西", "慢下来|变慢|放慢|慢动作"),
  billboard: paired(
    "树叶|贴图|血条|名字|图片",
    "面向镜头|对着相机|朝向镜头|正对玩家",
  ),
  lowpass: paired("潜水|水里|水下|隔着墙|进水|墙后", "闷|听不清|模糊|蒙住"),
  reverb: paired("大厅|山洞|空房间|教堂|隧道", "拖长|尾音|回荡|回响|余音"),
  echo: paired("喊|声音|山谷|说话", "重复|好几遍|好几次"),
  nine: paired("界面|按钮|面板|对话框", "四角不变|圆角不变|边框不变|边角不变"),
  safe: paired("按钮|控件|界面|UI", "刘海|挖孔|摄像头挡|状态栏挡"),
  tooltip: paired(
    "鼠标|光标|指针",
    "显示介绍|显示说明|显示详情|弹出说明|弹出介绍",
  ),
  bounce: paired("落地|小球|撞墙", "弹起来|弹得|弹回|弹几下"),
  friction: paired("冰面|冰上|地板|地面", "停不住|刹不住|滑出去|打滑"),
  patrol: paired("NPC|守卫|敌人", "来回走|来回移动|巡逻|沿路线"),
  steer: paired("人群|NPC|队友", "互相让|互相绕|绕开彼此|别挤|不挤"),
};
// Match visible passages and keep negative instructions out of the positive brief.
function translate(input, dictionary) {
  const rules = {
    ...conceptRules,
    doublejump: /(?:空中|半空|跳起来).{0,8}(?:再|还能|继续).{0,4}跳/,
    walljump: /(?:贴|靠|蹬).{0,3}墙.{0,6}(?:反跳|弹开|弹起|往上跳)/,
    wallslide: /(?:沿|贴).{0,3}墙.{0,6}(?:下滑|滑下|滑落)/,
    dash: /(?:按一下|按键|按下).{0,9}(?:前冲|向前冲|冲出去|冲一小段|突进)/,
    cooldown: /(?:用完|释放|冲刺后).{0,5}(?:要等|等|过).{0,4}秒.{0,8}(?:再|才能)/,
    magnet: /(?:金币|星星|道具).{0,6}(?:飞向|飞过来|飞来|吸到|吸过来|吸向|飞进|吸进)/,
    gravity: /(?:掉|下落|下坠|落下).{0,4}(?:太慢|太飘|快点|快一些)/,
    aircontrol: /(?:空中|跳起来|跳到半空).{0,6}(?:左右|转向|控制方向|改变方向)/,
    camerabounds:/(?:镜头|相机).{0,7}(?:别|不要|不能).{0,4}(?:超出|露出|越过|跑出).{0,5}(?:关卡|世界|地图|边界)/,
    limit: /关节.{0,6}反折/,
    exposure:
      /(?:屋里|室内|暗处|洞里).{0,8}(?:外面|室外|亮处|洞外)|先.{0,4}(?:白|亮|黑).{0,9}(?:看清|恢复|适应)/,
    afterimage: /(?:几个|多个|一串|一排).{0,5}(?:残影|分身|人影)/,
    footlock: /脚.{0,5}(?:固定|钉|锁).{0,5}(?:地面|地上|原地)/,
    follow: /(?:镜头|相机).{0,8}(?:慢慢跟|跟上|跟随|迟一点|慢半拍)/,
    jump: /(?:按住|长按|按得越久).{0,8}(?:高|远)/,
    duck: /(?:对白|说话|对话|开口|台词).{0,12}(?:音乐|背景音|BGM|配乐).{0,8}(?:降低|小|低|轻|弱|压下去)/i,
    fog: /(?:山|远处).{0,7}(?:发白|变淡|雾蒙蒙)/,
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
      /(?:亮|光|灯).{0,8}(?:晕开|晕染|溢出|散开|一圈|朦胧|往外扩|毛茸茸)|(?:边缘|周围).{0,6}(?:晕|柔光)/,
    ik: /脚.{0,5}(?:穿地|穿进地面)|(?:脚|腿|手).{0,8}(?:贴|踩|扶|够|抓|吸附|对齐|落在|悬空|嵌进).{0,6}(?:坡|地|台阶|楼梯|地面|把手|桌|墙|扶手|门|石头)|(?:坡|台阶|楼梯).{0,7}(?:脚|腿)/,
    dof: /(?:背景|后面|远景|前景|远处|背后).{0,9}(?:糊|虚|模糊|不清|看不真切)|(?:虚化|模糊).{0,6}(?:背景|前景|远处)/,
    shake:
      /(?:镜头|相机|屏幕|画面|视角).{0,8}(?:抖|震|振|颤|晃|摇摆)|(?:抖|震|振|颤|晃|摇摆).{0,4}(?:镜头|相机|屏幕|画面|视角)/,
    hitstop:
      /(?:打中|打到|击中|命中|碰到|接触|撞到|砸中).{0,8}(?:停|顿|卡住|冻住)/,
    trail:
      /(?:留下|身后|后面|拖着|带着).{0,8}(?:光|影|尾|痕|线|带)|(?:冲刺|奔跑|挥剑|挥砍|移动).{0,6}(?:一道|一条).{0,4}(?:光|影|尾|痕|线|带)/,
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
      /[，。！？,!?；;\n]|\.(?!\d)|(?:但是|然后|同时|而且|但是要|还要|改成|只要|并且|但要|而是|再让)|但(?!是)|(?<!脚|脚底|脚掌|关节|镜头|相机|画面|视角|屏幕|背景|远处|音乐|角色|灯光|手掌|人物|身后|四周|四角)(?=不要|别让|不想|不需要|不希望|不用)/,
    )) {
    const part = chunk.trim();
    if (!part) continue;
    const hits = [];
    const exact = dictionary.find((t) =>
      [t.zh, t.en].some((n) => n.toLowerCase() === part.toLowerCase()),
    );
    for (const term of dictionary) {
      if (exact && term !== exact) continue;
      const matches = [term.zh, term.en, ...term.aliases].map((key) => {
        if (/^[a-z0-9 ]+$/i.test(key))
          return part.match(new RegExp("\\b" + key + "\\b", "i"))?.[0];
        return part.toLowerCase().includes(key.toLowerCase()) ? key : "";
      });
      const phrase = [...matches, rules[term.id]?.exec(part)?.[0]]
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)[0];
      if (!phrase) continue;
      if (term.id === "hitstop" && phrase === "打击感") continue;
      if (!exact && ["电影感", "冲刺时镜头", "远处的山"].includes(phrase))
        continue;
      if (
        term.id === "flash" &&
        rules.exposure.test(part) &&
        phrase === "白一下"
      )
        continue;
      if (
        term.id === "trail" &&
        rules.afterimage.test(part) &&
        !part.includes("拖尾")
      )
        continue;
      const index = part.toLowerCase().indexOf(phrase.toLowerCase());
      const preventsSymptom =
        (term.id === "camerabounds" &&
          /别|不要|不能/.test(part) &&
          /超出|露出|越过|跑出/.test(part)) ||
        (term.id === "safe" && /挡|遮/.test(part)) ||
        (term.id === "steer" && /别挤|不挤/.test(part)) ||
        (term.id === "collider" &&
          /(?:别|不要|不能|避免|防止|不让).{0,4}(?:穿墙|穿模|穿过去)/.test(
            part,
          )) ||
        (["ik", "limit", "root"].includes(term.id) &&
          /(?:脚(?:底|掌)?|关节)(?:别|不要|不能|避免)(?:穿地|穿进地面|反折|悬空|打滑)/.test(
            part,
          ));
      const negative =
        !preventsSymptom &&
        (/(?:别|不要|不能|不想|无需|不希望|不用|不需要|去掉|避免|禁止|关闭|取消|不要有|没有|不让|不再|不应|不准|不)$/u.test(
          part.slice(0, index),
        ) ||
          /(?:别|不要|不能|不想|不希望|不用|不需要|去掉|避免|禁止|关闭|取消|没有|无需|不再|不准|不应|关掉)/.test(
            part
              .slice(0, index + phrase.length)
              .replace(/能不能|可不可以|要不要/g, ""),
          ) ||
          /^(?:关掉|去掉|关闭|取消|不要了|就算了)/.test(
            part.slice(index + phrase.length),
          ));
      hits.push({ term, part, phrase, negative, index });
    }
    if (!hits.length) unknown.push(part);
    for (const hit of hits.sort((a, b) => a.index - b.index)) {
      if (
        hits.some(
          (h) =>
            h.phrase !== hit.phrase &&
            h.phrase.includes(hit.phrase) &&
            !(
              ["emission", "sun"].includes(hit.term.id) &&
              /[\u4e00-\u9fff]/.test(hit.phrase)
            ),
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
// Rank uncertain phrases by shared Chinese character bigrams. Never select these automatically.
const glossIndex = new WeakMap();
function suggestPassages(parts, dictionary) {
  function pairs(text) {
    const keys = new Set();
    for (const word of text.match(/[一-龥]{2,}/g) || [])
      for (let j = 1; j < word.length; j++) keys.add(word.slice(j - 1, j + 1));
    return keys;
  }
  if (!glossIndex.has(dictionary)) {
    const index = new Map();
    for (const term of dictionary) {
      for (const key of pairs(
        [
          term.zh,
          ...term.aliases,
          term.summary,
          term.detail,
          term.example,
        ].join(" "),
      )) {
        if (!index.has(key)) index.set(key, []);
        index.get(key).push(term.id);
      }
    }
    glossIndex.set(dictionary, index);
  }
  const scores = new Map(),
    index = glossIndex.get(dictionary);
  for (const key of pairs(parts.join(" "))) {
    const ids = index.get(key);
    if (!ids || ids.length > 20) continue;
    for (const id of ids)
      scores.set(
        id,
        (scores.get(id) || 0) + Math.log(dictionary.length / ids.length),
      );
  }
  return [...scores]
    .filter(([, v]) => v > 7)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id]) => id);
}
function followup(text, results, unknown, dictionary) {
  const prompts = [
    [
      /速度感|冲刺感|跑起来没感觉/,
      "用什么表现速度？",
      ["trail", "afterimage", "motion", "fov", "lead"],
    ],
    [
      /镜头跟|跟拍|跟随角色|相机跟/,
      "镜头怎样跟着角色走？",
      ["follow", "lead", "deadzone"],
    ],
    [
      /糊了|模糊|看不清|不清晰/,
      "哪一部分变糊了？",
      ["dof", "motion", "rough", "mip"],
    ],
    [
      /回音|声音有空间|空间感|音效/,
      "声音在空间里怎样变化？",
      ["audio", "reverb", "echo", "lowpass", "doppler"],
    ],
    [
      /跳起来|起跳|跳跃|手感/,
      "跳跃的哪个环节需要调整？",
      ["coyote", "buffer", "jump", "squash"],
    ],
    [
      /材质|质感|真实一点/,
      "表面应该怎样反光？",
      ["rough", "metal", "normal", "coat", "specular"],
    ],
    [
      /穿模|穿墙|碰撞/,
      "接触时希望发生什么？",
      ["collider", "ccd", "layers", "sweep"],
    ],
    [
      /打击感|力度不够|没有力度/,
      "希望接触时发生什么？",
      ["hitstop", "shake", "flash", "impact", "impulse"],
    ],
    [
      /光照|发光|亮一点|亮起来|灯光/,
      "想让哪一部分亮起来？",
      ["emission", "bloom", "point", "volume", "rim"],
    ],
    [
      /脚滑|脚穿|走路不自然|动作僵/,
      "要改哪一段动作？",
      ["ik", "footlock", "root", "blend"],
    ],
    [
      /电影感|镜头感/,
      "希望画面有什么变化？",
      ["dof", "grade", "grain", "dolly", "lens"],
    ],
  ];
  let residual = text.normalize("NFKC");
  for (const r of results)
    if (r.phrase) residual = residual.replaceAll(r.phrase, " ");
  const match = prompts.find(([re]) => re.test(residual));
  const ids = (match ? match[2] : suggestPassages(unknown, dictionary)).filter(
    (id) => !results.some((r) => r.term.id === id),
  );
  return {
    question: ids.length
      ? match
        ? match[1]
        : "这些词条有相似表述，是否符合你的意思？"
      : "",
    ids,
  };
}
translate.followup = followup;
if (typeof module !== "undefined") module.exports = translate;
