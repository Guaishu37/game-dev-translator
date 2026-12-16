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
  crouch: paired("角色|人物|玩家", "蹲下|下蹲|钻过|矮洞|变矮"),
  mantle: paired("角色|人物|双手|跳起来|跳到|台边|边缘|崖边|悬崖|矮墙", "抓悬崖|扒住|翻上去|爬上去|翻越|抓边"),
  knockback: paired("挨打|受击|打中|击中|敌人|角色", "击退|打退|退一步|弹退|击飞后退"),
  iframes: paired("翻滚|闪避|受伤|受击|挨打", "无敌|不掉血|不扣血|打不到|穿过攻击"),
  apex: paired("最高点|跳顶|顶点", "飘一下|变轻|停顿|滞空|微调"),
  glide: paired("空中|跳下|高台|下落", "滑翔|滑翔伞|慢慢飘|飘着落"),
  sprint: paired("按住|切换|奔跑|走路", "疾跑|加速跑|快跑"),
  turnrate: paired("角色|人物|掉头", "转身太僵|平滑转身|慢慢转过去|转身速度|转弯弧度"),
  orbit: paired("镜头|相机|视角", "绕着转|绕着角色转|360度转|自由旋转|公转"),
  lockon: paired("镜头|相机|视角", "锁定敌人|锁住怪|锁定目标|对着Boss|魂系锁定"),
  blendcam: paired("镜头|相机|机位", "平滑切换|慢慢切过去|切镜头平滑|过渡切换|机位融合"),
  dutch: paired("镜头|相机|画面|地平线", "倾斜|歪一点|斜着|压弯倾斜|滚转"),
  recoil: paired("开枪|射击|枪口|准星", "往上抬|上扬|上跳|后坐力|回正"),
  headbob: paired("走路|跑步|迈步|第一人称|脚步", "一颠一颠|上下晃|轻微起伏|视角晃|镜头晃|镜头起伏"),
  splitframe: paired("双人|多人|同屏|两个人|所有角色", "自动拉远|拉远拉近|都在画面里|自动缩放"),
  caustics: paired("水底|池底|海底|水下", "光斑|光纹|波纹光|网纹|焦散"),
  contactshadow: paired("脚底|缝隙|贴地|石块|草根", "小黑影|接触影|贴地阴影|阴影缝隙|补阴影"),
  blobshadow: paired("脚下|脚底|跳跃|落点", "黑圈|圆影子|圆形阴影|纸片影子|落点影"),
  threepoint: paired("角色|人物|主体", "三点布光|三盏灯|主光辅光|补光加轮廓光"),
  lightshaft: paired("屏幕|2D|太阳", "径向光束|径向光柱|太阳光射线|屏幕光柱"),
  lightmask: paired("灯光|光源|这盏灯|补光", "只照角色|只照人物|不照背景|光照通道|只照特定"),
  emissivegi: paired("自发光|发光材质|灯牌|霓虹灯", "照亮周围|照亮墙|当灯用|照亮环境|间接照亮"),
  smear: paired("挥剑|挥砍|挥拳|刀光|高速动作", "拉长|涂抹|残抹|拉丝扇面|夸张拉伸"),
  stepped: paired("动作|动画|卡通", "抽帧|一拍二|一拍三|定格动画感|不要补间|阶梯插值"),
  ikblend: paired("IK|脚贴地|反向运动学", "平滑开关|权重过渡|慢慢开启|切到IK不跳|平滑过渡"),
  turninplace: paired("站着|原地|视角转大", "原地转身|转脚|踏步转身|不滑脚转身"),
  aimoffset: paired("上半身|枪口|武器|持枪", "跟着准星|上下瞄准|随视角仰俯|瞄准偏移"),
  lean: paired("跑步|转弯|拐弯|急转|奔跑", "身体倾斜|倾身|压弯|侧倾|前倾"),
  cancel: paired("后摇|收招|攻击|硬直", "取消后摇|取消窗口|闪避取消|翻滚打断|提前打断"),
  rough: paired("地面|表面|路面|材质|地板", "湿漉漉|反光很强|镜面一样|像镜子|像湿了|粗糙|磨砂|反光散开"),
  decal: paired("墙上|地上|地面|墙面|石板", "弹痕|脚印|血迹|涂鸦|裂纹|印记"),
  heightfog: paired("地面|谷底|山谷|低处|脚下", "一层雾|贴地雾|飘着雾|起雾|低空雾"),
  refraction: paired("水下|水面|玻璃|热浪|空气", "扭曲|折射|变形"),
  toon: paired("二次元|动漫|漫画|卡通|赛璐璐", "风格|渲染|着色|阴影|明暗"),
  ccd: paired("子弹|高速|太快|速度快|投射物", "穿墙|穿过去|穿过薄墙|漏检|隧穿"),
  damagebar: paired("血条|掉血|扣血", "白条|黄条|慢慢追|缓减|延迟减|残影"),
  stamina: paired("跑步|冲刺|翻滚|奔跑", "耗体力|消耗耐力|没体力|没力气|体力条|耐力条"),
  displace: paired("草地|草丛|树叶|水面|旗子", "随风|风吹|摆动|起伏|波浪"),
  daynight: paired("白天|夜晚|黑夜|日夜|昼夜", "交替|变化|切换|循环"),
  flash: paired("打中|受击|挨打|砍中|命中|碰壁", "闪白|闪红|变白一下|闪一下白|亮白一下"),
  zfight: paired("贴片|面片|模型|墙面|重面", "打架|闪烁|穿插|花屏|Z冲突"),
  backface: paired("背面|反面|模型内部|单面", "透明|看不见|穿帮|剔除|双面"),
  triplanar: paired("悬崖|陡坡|山壁|山体", "拉丝|拉伸|免展UV|三平面"),
  dither: paired("柱子|遮挡|模型|半透明", "网点|点阵|抖动镂空|马赛克渐隐"),
  fresnel: paired("斜看|斜角|掠射|水面边缘", "反光|更亮|镜面|菲涅尔"),
  pixelate: paired("画面|3D|场景|风格", "像素化|马赛克|像素滤镜|低分辨率"),
  parallaxoccl: paired("砖墙|石墙|平面|砖缝", "假立体|凹槽|视差遮挡|POM"),
  texel: paired("贴图|材质|相邻物体", "清晰度不均|一边糊|纹素密度|精度不均"),
  hitbox: paired("攻击|挥砍|招式|刀风|受击", "判定框|判定盒|攻击框|受击框|空气刀"),
  telegraph: paired("Boss|技能|攻击|地上|地面", "红圈预警|预警|起手提示|地毯|预告"),
  radialblur: paired("四周|冲刺|加速|重击", "径向模糊|放射模糊|速度线|四周拉丝"),
  heatwave: paired("火焰|火堆|热空气|喷气|爆炸", "热浪|扭曲|空气波纹|晃动"),
  fow: paired("地图|未探索|探图|视野外", "战争迷雾|黑雾|迷雾|驱散"),
  floatingtext: paired("头顶|命中|暴击|扣血", "飘字|跳字|伤害数字|数字弹起"),
  ghostpreview: paired("建造|摆放|放置|建筑", "虚影|绿红预览|半透明预览|落位提示"),
  lerp: paired("两点|起点|数值|位置", "插值|Lerp|按比例混合|渐变"),
  procgen: paired("地图|地牢|肉鸽|关卡", "随机生成|程序化生成|种子生成|PCG"),
  grid: paired("建筑|方块|模块|拖动", "对齐格子|网格吸附|吸附|Snap"),
  quadtree: paired("大地图|海量单位|附近敌人", "四叉树|空间分区|九宫格|空间划分"),
  netinterp: paired("联机|远程玩家|网络包", "瞬移|网络插值|平滑补帧|快照插值"),
  clientpred: paired("联机|网络延迟|按键", "本地先动|客户端预测|拉回校正"),
  rubberband: paired("落后|第一名|赛车|比赛", "追赶|橡皮筋|动态难度|落后加速"),
  diegetic: paired("背甲|武器|装备|世界内", "血条|电量|叙事性UI|无HUD"),
  minimap: paired("右上角|角落|大地图", "小地图|雷达图|小地图缩放"),
  offscreen: paired("屏幕外|视野外|边缘", "箭头|方向标|屏外指示|贴边提示"),
  typewriter: paired("对白|对话|字幕|文字", "逐字|打字机|一个个蹦"),
  subtitles: paired("字幕|文字|雪地", "黑底|衬底|看不清|背景板"),
  pitchvar: paired("脚步声|枪声|高频音效", "随机音高|变调|防机械|太重复"),
  audiopool: paired("爆炸|同时发声|音效太多", "爆音|声道上限|限流|抢占"),
  crossfadeaudio: paired("BGM|背景音乐|探索|战斗音乐", "无缝切歌|淡入淡出|过渡切换|交叉淡化"),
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
    springarm:/(?:镜头|相机).{0,8}(?:别|不要|不能|避免|防止|防)?(?:穿墙|卡墙|卡进墙|穿进墙|撞墙.{0,4}拉近|背后有墙.{0,5}拉近)/,
    checkpoint: /(?:死了|掉下去|失败后).{0,8}(?:复活点|存档点|旗子|中间重来|最近.{0,4}继续)/,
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
    root: /(?:跑|走|脚).{0,6}(?:在滑|打滑|滑动|滑行|像滑冰|滑步)/,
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
      /[，。！？,!?；;\n]|\.(?!\d)|(?:但是|然后|同时|而且|但是要|还要|改成|只要|并且|但要|而是|再让)|但(?!是)|(?<!脚|脚底|脚掌|关节|镜头|相机|画面|视角|屏幕|背景|远处|音乐|角色|灯光|手掌|人物|身后|四周|四角|贴图|悬崖|陡坡|子弹|脚步声|音效)(?=不要|别让|不想|不需要|不希望|不用)/,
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
      if (
        term.id === "collider" &&
        rules.springarm.test(part) &&
        !part.includes("碰撞体")
      )
        continue;
      if (
        term.id === "shake" &&
        rules.headbob.test(part) &&
        !/(?:震屏|震动|抖)/.test(part)
      )
        continue;
      if (
        term.id === "emission" &&
        (rules.emissivegi.test(part) || part.includes("自发光照明")) &&
        !part.includes("自己亮")
      )
        continue;
      if (
        term.id === "impulse" &&
        rules.knockback.test(part) &&
        !part.includes("冲量")
      )
        continue;
      const index = part.toLowerCase().indexOf(phrase.toLowerCase());
      const preventsSymptom =
        (term.id === "camerabounds" &&
          /别|不要|不能/.test(part) &&
          /超出|露出|越过|跑出/.test(part)) ||
        (term.id === "springarm" &&
          !/防穿墙/.test(part) &&
          /(?:别|不要|不能|避免|防止|不让).{0,4}(?:穿墙|卡墙|卡进墙|穿进墙)/.test(
            part,
          )) ||
        (term.id === "safe" && /挡|遮/.test(part)) ||
        (term.id === "steer" && /别挤|不挤/.test(part)) ||
        (term.id === "collider" &&
          /(?:别|不要|不能|避免|防止|不让).{0,5}(?:穿墙|穿模|穿过去)/.test(
            part,
          )) ||
        (term.id === "ccd" &&
          /(?:别|不要|不能|避免|防止|不让).{0,6}(?:穿墙|穿薄墙|穿过薄墙|高速穿透|穿过去|漏检|隧穿)/.test(
            part,
          )) ||
        (term.id === "root" &&
          /(?:别|不要|不能|避免|防止|不让).{0,5}(?:滑步|打滑|像滑冰)/.test(
            part,
          )) ||
        (term.id === "step" &&
          /(?:别|不要|不能|避免|防止|不让).{0,5}(?:卡住|被小台阶挡|拌住)/.test(
            part,
          )) ||
        (term.id === "aa" &&
          /(?:别|不要|不能|避免|去掉|消除).{0,5}(?:锯齿|狗牙)/.test(part)) ||
        (term.id === "bias" &&
          /(?:别|不要|不能|避免|去掉|消除).{0,5}(?:阴影条纹|阴影痤疮|影子漂浮|阴影漂浮)/.test(
            part,
          )) ||
        (term.id === "zfight" &&
          /(?:别|不要|不能|避免|去掉|消除|解决).{0,5}(?:闪烁|打架|重面闪|花屏)/.test(
            part,
          )) ||
        (term.id === "triplanar" &&
          /(?:别|不要|不能|避免|解决|修复).{0,5}(?:拉丝|拉伸)/.test(part)) ||
        (term.id === "netinterp" &&
          /(?:别|不要|不能|避免|解决|防).{0,4}(?:瞬移|一卡一卡)/.test(part)) ||
        (term.id === "pitchvar" &&
          /(?:别|不要|不能|避免|防).{0,5}(?:机械|重复|太单调)/.test(part)) ||
        (term.id === "audiopool" &&
          /(?:别|不要|不能|避免|防).{0,4}(?:爆音|炸耳)/.test(part)) ||
        (term.id === "iframes" &&
          /(?:翻滚|闪避|受伤|受击|挨打).{0,8}(?:不掉血|不扣血|不受伤|不会扣血|不再扣血)/.test(
            part,
          )) ||
        (term.id === "lightmask" &&
          /(?:只照|单独).{0,8}(?:不照|不影响)/.test(part)) ||
        (term.id === "stepped" &&
          /(?:不要|去掉).{0,4}(?:补间|平滑插值|插值)/.test(part)) ||
        (term.id === "ikblend" &&
          /(?:不跳|不抽搐|别跳)/.test(part)) ||
        (term.id === "turninplace" &&
          /(?:不滑脚|别滑脚)/.test(part)) ||
        (["ik", "limit", "root"].includes(term.id) &&
          (/(?:脚(?:底|掌)?|关节)(?:别|不要|不能|避免|不让)(?:穿地|穿进地面|反折|悬空|打滑)/.test(
            part,
          ) ||
            /(?:别|不要|不能|避免|防止|不让).{0,3}(?:脚(?:底|掌)?|关节).{0,3}(?:穿地|穿进地面|反折|悬空|打滑)/.test(
              part,
            )));
      const negWindow =
        term.id === "cancel"
          ? part.slice(0, index)
          : part
              .slice(0, index + phrase.length)
              .replace(/能不能|可不可以|要不要/g, "");
      const negative =
        !preventsSymptom &&
        (/(?:别|不要|不能|不想|无需|不希望|不用|不需要|去掉|避免|禁止|关闭|取消|不要有|没有|不让|不再|不应|不准|不)$/u.test(
          part.slice(0, index),
        ) ||
          /(?:别|不要|不能|不想|不希望|不用|不需要|去掉|避免|禁止|关闭|取消|没有|无需|不再|不准|不应|关掉)/.test(
            negWindow,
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
      ["follow", "lead", "deadzone", "springarm", "lockon"],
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
      ["coyote", "buffer", "jump", "apex", "squash"],
    ],
    [
      /材质|质感|真实一点/,
      "表面应该怎样反光？",
      ["rough", "metal", "normal", "coat", "specular"],
    ],
    [
      /穿模|穿墙|碰撞/,
      "接触时希望发生什么？",
      ["collider", "ccd", "layers", "sweep", "springarm"],
    ],
    [
      /打击感|力度不够|没有力度/,
      "希望接触时发生什么？",
      ["hitstop", "shake", "flash", "knockback", "impact"],
    ],
    [
      /光照|发光|亮一点|亮起来|灯光/,
      "想让哪一部分亮起来？",
      ["emission", "bloom", "point", "emissivegi", "threepoint"],
    ],
    [
      /脚滑|脚穿|走路不自然|动作僵/,
      "要改哪一段动作？",
      ["ik", "ikblend", "footlock", "root", "turninplace"],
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
