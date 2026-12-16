const $ = (id) => document.getElementById(id);
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const categories = ["全部", ...new Set(terms.map((q) => q.category))];
const featured =
  "bloom bone volume particle dof ik trail doublejump rough shake nav rim hitstop".split(
    " ",
  );
const ordered = [
  ...new Set([...featured.map((k) => terms.find((q) => q.id === k)), ...terms]),
];
const anim = (id) =>
  extraIds.has(id)
    ? moving.has(id)
    : !"sun ao gi uv prefab transform cull audio bake morph"
        .split(" ")
        .includes(id);
const preset = {
  bloom: 0.86,
  ik: 0.64,
  shake: 0.74,
  skin: 0.7,
  dissolve: 0.48,
  volume: 0.95,
  hitstop: 0.68,
  trail: 0.93,
  particle: 0.82,
  fov: 0.43,
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let selected = 0,
  mode = "atlas",
  saved = new Set(),
  frame,
  view = "cards",
  rec;
try {
  saved = new Set(
    JSON.parse(localStorage.getItem("gamelex.v1") || "[]").filter((id) =>
      terms.some((t) => t.id === id),
    ),
  );
} catch {}
function toast(msg) {
  const el = $("modal").open ? $("status") : $("toast");
  if (!el) return;
  el.textContent = msg;
  clearTimeout(el.timer);
  el.timer = setTimeout(() => (el.textContent = ""), 2300);
}
function bookmark(id, top = "") {
  const yes = saved.has(id);
  return (
    '<button style="top:' +
    top +
    '" class="save ' +
    (yes ? "active" : "") +
    '" aria-label="' +
    (yes ? "取消收藏" : "收藏") +
    terms.find((q) => q.id === id).zh +
    '" data-save="' +
    id +
    '">' +
    icon("save") +
    "</button>"
  );
}
function toggle(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  try {
    localStorage.setItem("gamelex.v1", JSON.stringify([...saved]));
  } catch {
    toast("浏览器未允许存储，收藏只保留到页面关闭");
  }
  $("count").textContent = saved.size;
  if (mode === "saved") render();
  else
    document.querySelectorAll('[data-save="' + id + '"]').forEach((el) => {
      el.outerHTML = bookmark(id, el.style.top);
    });
  if ($("favorite"))
    $("favorite").innerHTML =
      icon("save") + (saved.has(id) ? "取消收藏" : "收藏");
}
const thumbs =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              const el = entry.target,
                id = el.dataset.id;
              demo(el, id, 0.48, preset[id] ?? 0.62);
              thumbs.unobserve(el);
            }
        },
        { rootMargin: "350px" },
      );
function render() {
  thumbs?.disconnect();
  $("count").textContent = saved.size;
  const q = mode === "saved" ? "" : $("query").value.trim().toLowerCase();
  const { results } = translate(q, terms);
  let data = ordered.filter(
    (t) =>
      (mode !== "saved" || saved.has(t.id)) &&
      (!selected || t.category === categories[selected]),
  );
  if (q && mode === "atlas") {
    const score = (t) => {
      const exact = [t.id, t.zh, t.en].map((s) => s.toLowerCase());
      const aliases = t.aliases.map((s) => s.toLowerCase());
      if (exact.includes(q)) return 0;
      if (exact.some((s) => s.startsWith(q)) || aliases.includes(q)) return 1;
      if ([...exact, ...aliases].some((s) => s.includes(q))) return 2;
      if ([t.category, ...t.engines].some((s) => s.toLowerCase().includes(q)))
        return 3;
      if (results.some((r) => r.term === t)) return 4;
      return 9;
    };
    data = data
      .map((t, idx) => ({ t, s: score(t), idx }))
      .filter((x) => x.s < 9)
      .sort((a, b) => a.s - b.s || a.idx - b.idx)
      .map((x) => x.t);
  }
  $("categories").innerHTML = categories
    .map(
      (name, i) =>
        '<button class="' +
        (selected === i ? "active" : "") +
        '" data-index="' +
        i +
        '">' +
        sprite(i) +
        name +
        "</button>",
    )
    .join("");
  $("heading").textContent =
    mode === "saved"
      ? "我的收藏"
      : q
        ? "搜索结果"
        : selected
          ? categories[selected]
          : "全部术语";
  $("total").textContent = data.length;
  $("matches").innerHTML =
    q && mode === "atlas"
      ? '<button id="toTranslate">' +
        icon("wand") +
        "用黑话翻译器拆解这段描述 →</button>"
      : "";
  $("gallery").innerHTML =
    data
      .map(
        (t) =>
          '<article class="card"><a href="#term/' +
          t.id +
          '"><div class="thumb"><canvas width="576" height="312" data-id="' +
          t.id +
          '" aria-hidden="true"></canvas><span class="tag">' +
          t.category +
          '</span><span class="play">' +
          icon(anim(t.id) ? "play" : "layers") +
          '</span></div><div class="copy"><h3>' +
          t.zh +
          "</h3><small>" +
          t.en +
          "</small><p>" +
          t.summary +
          "</p></div></a>" +
          bookmark(t.id) +
          "</article>",
      )
      .join("") ||
    '<div class="empty">' +
      (mode === "saved"
        ? "这里还没有收藏，点击词条上的书签即可保存。"
        : "没有匹配的词条，试试换个说法或切到全部分类。") +
      "</div>";
  $("gallery")
    .querySelectorAll("canvas")
    .forEach((el) => {
      const id = el.dataset.id;
      if (thumbs) thumbs.observe(el);
      else demo(el, id, 0.48, preset[id] ?? 0.62);
      const article = el.closest("article");
      article.querySelector("button").style.top =
        view === "cards" ? "calc(" + el.offsetHeight + "px + 10px)" : "10px";
    });
}
function syncPins() {
  document
    .querySelectorAll(".thumb")
    .forEach(
      (el) =>
        (el.closest("article").querySelector("button").style.top =
          view === "cards" ? "calc(" + el.offsetHeight + "px + 10px)" : "10px"),
    );
}
window.addEventListener("resize", syncPins);
$("gallery").onclick = (e) => {
  const id = e.target.closest("[data-save]")?.dataset.save;
  if (id) {
    toggle(id);
    syncPins();
  }
};
$("categories").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  selected = Number(b.dataset.index);
  render();
  const tab = $("categories").children[selected];
  tab.focus({ preventScroll: true });
  if (tab.offsetLeft + tab.offsetWidth > $("categories").clientWidth)
    $("categories").scrollLeft = tab.offsetLeft - 90;
};
for (const k of ["cards", "list"])
  $(k).onclick = () => {
    view = k;
    $("gallery").className = k;
    syncPins();
    for (const v of ["cards", "list"]) $(v).classList.toggle("active", v === k);
  };
$("cards").classList.add("active");
$("query").oninput = () => {
  selected = 0;
  $("go").textContent = isSentence() ? "翻译" : "搜索";
  render();
};
$("popular").onclick = (e) => {
  if (e.target.tagName === "BUTTON") {
    $("query").value = e.target.textContent;
    $("query").oninput();
  }
};
function fromSearch() {
  const q = $("query").value.trim();
  if (q) $("wish").value = q;
  location.hash = "translate";
  analyze();
}
function isSentence() {
  const q = $("query").value.trim().toLowerCase();
  return (
    q.length > 5 &&
    !terms.some((t) =>
      [t.zh, t.en, ...t.aliases].some((k) => k.toLowerCase().includes(q)),
    )
  );
}
$("search").onsubmit = (e) => {
  e.preventDefault();
  if (isSentence()) fromSearch();
  else if ($("query").value.trim()) $("library").scrollIntoView();
  else $("query").focus();
};
$("matches").onclick = fromSearch;
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !$("modal").open &&
    !["INPUT", "TEXTAREA"].includes(e.target.tagName)
  ) {
    e.preventDefault();
    if (mode !== "atlas") location.hash = "atlas";
    setTimeout(() => $("query").focus(), 30);
  }
});
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("已复制");
    return;
  } catch {}
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (ok) {
      toast("已复制");
      return;
    }
  } catch {}
  prompt("请手动复制", text);
}
const modal = $("modal");
const closeButton =
  '<button class="close" aria-label="关闭">' + icon("close") + "</button>";
function detail(t) {
  modal.innerHTML =
    closeButton +
    '<div class="panel"><div><canvas id="demo" width="864" height="468" role="img" aria-label="' +
    t.example +
    '"></canvas><div class="controls">' +
    (anim(t.id) ? '<button id="play"></button>' : "") +
    '<label for="strength">' +
    t.control +
    '</label><input id="strength" type="range" value="' +
    Math.round((preset[t.id] ?? 0.62) * 100) +
    '"><output id="val"></output></div>' +
    "<aside>" +
    t.example +
    '</aside><div class="tools"><button id="favorite">' +
    icon("save") +
    (saved.has(t.id) ? "取消收藏" : "收藏") +
    '</button><button id="share">' +
    icon("link") +
    '复制链接</button><button id="say">复制需求</button></div><small id="status" role="status"></small></div><div><h2 id="title">' +
    t.zh +
    '</h2><span class="en">' +
    t.en +
    " · " +
    t.category +
    "</span><b>" +
    t.summary +
    "</b><p>" +
    t.detail +
    "</p><h3>在引擎里搜什么</h3>" +
    t.engines
      .map(
        (s, i) =>
          '<div class="engine"><b>' +
          ["Unity", "Unreal", "Godot"][i] +
          "</b>" +
          s +
          "</div>",
      )
      .join("") +
    '<p><small>原理示意 · 滑杆为相对值。引擎入口随版本与渲染管线变化。</small></p><div class="tools"><button id="prev">← 上一个</button><button id="next">下一个 →</button></div></div></div>';
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector(".close").focus({ preventScroll: true });
  $("favorite").onclick = () => toggle(t.id);
  $("share").onclick = () => copy(location.href);
  $("say").onclick = () => copy(t.zh + "（" + t.en + "）" + t.example);
  for (const [i, d] of [
    ["prev", -1],
    ["next", 1],
  ])
    $(i).onclick = () => {
      const dest =
        ordered[(ordered.indexOf(t) + d + ordered.length) % ordered.length];
      history.replaceState(history.state, "", "#term/" + dest.id);
      route();
    };
  const compare = setupCompare(
    t,
    () => draw(),
    () => {
      playing = false;
      play();
      time += 1 / 30;
      draw();
    },
    () => {
      time = 0.02;
      playing = true;
      play();
      draw();
    },
  );
  let time = 0.48,
    last = performance.now(),
    playing = anim(t.id) && !reduced.matches;
  function draw() {
    const v = Number($("strength").value);
    $("val").textContent = v + "%";
    demo($("demo"), t.id, time, v / 100);
    compare(time);
  }
  function tick(now) {
    if (!playing) return;
    time += Math.min(0.05, (now - last) / 1000) * Number($("speed").value);
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function play() {
    $("play").innerHTML = icon(playing ? "pause" : "play");
    $("play").ariaLabel = playing ? "暂停" : "播放";
    cancelAnimationFrame(frame);
    last = performance.now();
    if (playing) frame = requestAnimationFrame(tick);
  }
  $("strength").oninput = draw;
  draw();
  if (rec) rec.stop();
  if ($("play")) {
    $("play").onclick = () => {
      playing = !playing;
      play();
    };
    play();
  }
}
function dismiss() {
  if (location.hash.startsWith("#term/")) {
    if (history.state?.inApp) history.back();
    else {
      history.replaceState(null, "", "#" + mode);
      route();
    }
  } else modal.close();
}
modal.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
modal.onclick = (e) => {
  if (e.target.closest(".close") || e.target === modal) dismiss();
};
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#term/"]');
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    if (modal.open) history.replaceState(history.state, "", a.hash);
    else history.pushState({ inApp: true }, "", a.hash);
    route();
  }
});
$("about").onclick = () => {
  modal.innerHTML =
    closeButton +
    '<div class="info"><h2 id="title">如何使用译游</h2><p>按 / 搜索，点卡片查看原理，按 Esc 返回。播放图标表示动画，图层图标表示手动调节。书签保存在当前浏览器。</p><h3>描述想看到的画面</h3><p>在翻译器输入动作、位置、变化和时机。它用本地词库和规则匹配，能识别部分否定语气，复杂句请核对后再复制。</p><h3>资料与范围</h3><p>演示为简化示意。对照词是检索起点，可能需要额外组件、着色器或脚本。详见 <a href="../docs/RESEARCH.md" target="_blank" rel="noopener noreferrer">调研记录</a>、<a href="https://docs.unity3d.com/cn/current/Manual/Glossary.html" target="_blank" rel="noopener noreferrer">Unity</a>、<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/unity-to-unreal-engine-overview" target="_blank" rel="noopener noreferrer">Unreal</a> 和 <a href="https://docs.godotengine.org/en/stable/" target="_blank" rel="noopener noreferrer">Godot</a>。</p></div>';
  modal.showModal();
};
function route() {
  cancelAnimationFrame(frame);
  const hash = location.hash.slice(1);
  const term = terms.find((t) => "term/" + t.id === hash);
  if (term) {
    detail(term);
    return;
  }
  if (modal.open) modal.close();
  const next = ["translate", "vision", "connect", "field", "saved"].includes(
    hash,
  )
    ? hash
    : "atlas";
  if (next !== mode) {
    selected = 0;
    window.scrollTo(0, 0);
  } else if ($("gallery").children.length) return;
  mode = next;
  if (mode !== "translate" && rec) rec.abort();
  for (const k of ["translate", "atlas", "vision", "connect", "saved"])
    $(k + "Link").classList.toggle("active", k === mode);
  $("hero").hidden = mode !== "atlas";
  $("vision").hidden = mode !== "vision";
  $("connect").hidden = mode !== "connect";
  $("field").hidden = mode !== "field";
  if (mode !== "vision") $("media").querySelector("video")?.pause();
  $("library").hidden =
    mode === "translate" ||
    mode === "vision" ||
    mode === "connect" ||
    mode === "field";
  $("translator").hidden = mode !== "translate";
  if (!$("library").hidden) render();
}
window.onhashchange = route;
function termCheck(term, negative) {
  if (typeof GameLexKnowledge !== "undefined")
    return GameLexKnowledge.checkOf(term, negative);
  return negative
    ? "回放对应片段，确认未出现该效果。"
    : "对照调整「" + term.control + "」前后的画面，检查是否符合预期。";
}
function analyze() {
  const text = $("wish").value.trim(),
    { results, unknown } = translate(text, terms);
  const previousEngine = $("engine")?.selectedIndex || 0;
  const lastEdit = $("brief")?.dataset.edited
    ? $("brief").value
    : $("manual")?.value;
  const area = $("results");
  clarify(text, results, unknown);
  if (!text) {
    area.textContent = "";
    return;
  }
  if (!results.length) {
    area.textContent = $("clarify").children.length
      ? "这个说法有几种实现方式。选中上面的效果，再看演示。"
      : "暂时没认出来。试着说清楚什么东西、什么时候、发生什么变化。";
    return;
  }
  const incIds = new Set(results.filter((r) => !r.negative).map((r) => r.term.id));
  const conflicts = [
    ...new Set(
      results
        .filter((r) => r.negative && incIds.has(r.term.id))
        .map((r) => r.term.zh),
    ),
  ];
  area.innerHTML =
    "<h2>识别到 " +
    results.length +
    " 个效果</h2><p>点击术语看演示，取消勾选可从候选清单移除。</p>" +
    (conflicts.length
      ? '<div class="conflictBox" role="alert">⚠️ 检测到前后冲突：<b>' +
        esc(conflicts.join("、")) +
        "</b> 同时出现在想要与排除中，请取消勾选不需要的一项。</div>"
      : "") +
    results
      .map(
        ({ term, part, negative }, i) =>
          '<div class="result"><input type="checkbox" checked aria-label="选用' +
          term.zh +
          '" value="' +
          i +
          '"><div><a href="#term/' +
          term.id +
          '">' +
          (negative ? "排除 · " : "") +
          term.zh +
          " · " +
          term.en +
          "</a><small>“" +
          esc(part) +
          "”　" +
          term.summary +
          '</small></div><button data-view="' +
          term.id +
          '">' +
          icon("play") +
          "演示</button></div>",
      )
      .join("") +
    (unknown.length
      ? "<p>未单独识别的片段　" + esc(unknown.join(" / ")) + "</p>"
      : "") +
    '<div class="row"><h2>开发需求草稿</h2><select aria-label="目标引擎" id="engine"><option>通用</option><option>Unity</option><option>Unreal Engine</option><option>Godot</option></select></div><textarea aria-label="开发需求草稿" id="brief" rows="6"></textarea><button class="primary" id="copyBrief">复制需求</button>';
  function brief() {
    const i = $("engine").selectedIndex;
    const lines = Array.from(area.querySelectorAll("input:checked"), (box) => {
      const { term, part, negative } = results[box.value];
      return (
        (negative ? "避免使用" : "可考虑") +
        term.zh +
        "（" +
        term.en +
        "）" +
        (i && !negative ? " · " + term.engines[i - 1] : "") +
        "，对应「" +
        part +
        "」。"
      );
    });
    const checks = Array.from(area.querySelectorAll("input:checked"), (box) => {
      const { term, negative } = results[box.value];
      return (
        "• " +
        term.zh +
        "　" +
        (negative
          ? "回放对应片段，确认未出现该效果。"
          : termCheck(term, false))
      );
    });
    $("brief").value =
      "原始描述「" +
      text +
      "」\n" +
      (i ? "目标引擎 " + $("engine").value + "\n" : "") +
      lines.join("\n") +
      (checks.length ? "\n\n建议验收\n" + checks.join("\n") : "");
  }
  $("engine").selectedIndex = previousEngine;
  function preserve(value) {
    if (!$("manual")) {
      const panel = document.createElement("details");
      panel.innerHTML =
        '<summary>保留的手动修改</summary><textarea id="manual" aria-label="保留的手动修改" rows="5"></textarea>';
      area.append(panel);
    }
    $("manual").value = value;
  }
  if (lastEdit) preserve(lastEdit);
  $("brief").oninput = () => ($("brief").dataset.edited = "yes");
  area.onchange = (e) => {
    if (e.target.tagName === "TEXTAREA") return;
    if ($("brief").dataset.edited) {
      preserve($("brief").value);
      delete $("brief").dataset.edited;
    }
    brief();
  };
  brief();
  $("copyBrief").onclick = () => copy($("brief").value);
  $("copyBrief").insertAdjacentHTML(
    "afterend",
    '<button id="export">下载 Markdown</button><button class="primary" id="codePrompt">生成 AI 编程提示词</button><div id="promptPanel" hidden><p>按当前草稿生成，可修改后复制到豆包或其他编程助手。内容不会自动发送。</p><textarea id="codeText" aria-label="AI 编程提示词" rows="10"></textarea><div class="tools"><button class="primary" id="copyCode">复制提示词</button><a href="https://www.doubao.com/" target="_blank" rel="noopener noreferrer">打开豆包 ↗</a></div></div>',
  );
  $("codePrompt").onclick = () => {
    const checked = Array.from(
      area.querySelectorAll("input:checked"),
      (b) => results[b.value],
    );
    if (!checked.length && !$("brief").dataset.edited) {
      $("promptPanel").hidden = true;
      toast("请至少勾选一项效果，或在草稿里补充需求");
      return;
    }
    const engine = $("engine").selectedIndex;
    const notes = checked.map(
      ({ term, negative }) =>
        (negative ? "排除 " : "候选 ") +
        term.zh +
        " · " +
        term.en +
        "　" +
        term.summary +
        " https://guaishu37.github.io/game-dev-translator/#term/" +
        term.id,
    );
    let draft = $("brief").value;
    if (!$("brief").dataset.edited && checked.length !== results.length)
      draft = draft.slice(("原始描述「" + text + "」\n").length);
    $("codeText").value = [
      "请帮我实现一段游戏效果。" +
        (engine
          ? "目标引擎为 " + $("engine").value + "。"
          : "请先确认引擎和版本。"),
      "以草稿为准，原话仅作背景。不要擅自添加效果。排除项不能实现，要求冲突或信息不足时先提问。",
      draft.trim(),
      notes.join("\n"),
      "先检查现有项目结构，说明需要改哪些文件、组件和参数，再给出最小可运行实现及挂载步骤。不要假定检索词就是当前版本的 API。最后给出复现步骤、预期结果和边界测试。",
    ]
      .filter(Boolean)
      .join("\n\n");
    $("promptPanel").hidden = false;
    $("codeText").focus();
  };
  $("copyCode").onclick = () => copy($("codeText").value);
  const stale = () => ($("promptPanel").hidden = true);
  $("brief").addEventListener("input", stale);
  area.oninput = (e) => {
    if (e.target.matches("select,input")) stale();
  };
  $("export").onclick = () =>
    downloadText(
      "GameLex.md",
      "# 游戏效果需求\\n\\n".replaceAll("\\n", "\n") +
        $("brief").value.replaceAll("\n", "\n\n"),
    );
  area
    .querySelectorAll("[data-view]")
    .forEach(
      (b) => (b.onclick = () => b.parentElement.querySelector("a").click()),
    );
}
$("examples")
  .querySelectorAll("button")
  .forEach(
    (button, i) =>
      (button.onclick = () => {
        $("wish").value = [
          "阳光穿过树叶，空气里有飘动的光点，远处的背景虚化。",
          "上下楼梯时脚底贴着台阶，走路到跑步的动作过渡要自然。",
          "冲刺时身后留下一道蓝光，视野变宽，落地时镜头抖一下，不要运动模糊。",
          "让灯牌自己亮，周围有一圈光，还要照亮旁边的墙。",
          "从室内走到室外，画面先白一下再慢慢看清，阳光穿过树叶，空气中飘着灰尘。",
          "我希望打击感更强",
        ][i];
        analyze();
      }),
  );
$("run").onclick = () => {
  if (!$("brief")) analyze();
  $("results").scrollIntoView({ block: "nearest" });
};
$("wish").oninput = analyze;
$("clear").onclick = () => {
  if (rec) rec.abort();
  $("wish").value = "";
  analyze();
  $("wish").focus();
};
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
$("voice").onclick = () => {
  if (rec) {
    rec.stop();
    return;
  }
  const fallback = "请用键盘上的语音听写或直接输入文字。";
  if (!Speech) {
    $("note").textContent = "当前浏览器不支持网页语音识别。" + fallback;
    return;
  }
  const before = $("wish").value;
  try {
    rec = new Speech();
    rec.lang = "zh-CN";
    rec.interimResults = true;
    rec.continuous = true;
    rec.onresult = (e) => {
      $("wish").value = (
        before + Array.from(e.results, (r) => r[0].transcript).join("")
      ).slice(0, 2500);
      analyze();
    };
    rec.onerror = () => {
      $("note").textContent = "语音识别中断或权限不可用。" + fallback;
    };
    rec.onend = () => {
      rec = null;
      $("voice").innerHTML = icon("mic") + "语音输入";
    };
    $("note").textContent =
      "语音由浏览器识别，音频可能发送至其服务。再点一次停止。";
    rec.start();
    $("voice").textContent = "停止听写";
  } catch {
    rec = null;
    $("note").textContent = fallback;
  }
};
render();
initAdventure();
$("copyDb").onclick = () => copy($("dbExample").innerText.trim());
for (const button of $("platforms").children)
  button.onclick = () => {
    for (const b of $("platforms").children) {
      b.setAttribute("aria-pressed", String(b === button));
      $(b.dataset.platform).hidden = b !== button;
    }
  };
$("promptCopy").onclick = () => copy($("promptText").innerText.trim());
if ($("copyMcp"))
  $("copyMcp").onclick = () => copy($("mcpCmd").innerText.trim());
function runExample(event) {
  event?.preventDefault();
  const tool = $("toolName").value,
    q = $("toolInput").value.trim(),
    engine = $("toolEngine")?.value || undefined;
  try {
    let args;
    if (tool === "gamelex_lookup") args = engine ? { query: q, engine } : { query: q };
    else if (tool === "gamelex_compare") {
      const ids = q
        .split(/[，,\s/]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      args = engine ? { ids, engine } : { ids };
    } else if (tool === "gamelex_list") {
      args = {};
      if (q) args.category = q;
      if (engine) args.engine = engine;
    } else args = engine ? { text: q, engine } : { text: q };
    const data = GameLex.run(tool, args);
    $("toolOutput").textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    $("toolOutput").textContent = error.message;
  }
}
$("toolName").onchange = () => {
  const tool = $("toolName").value;
  $("toolInput").maxLength = tool === "gamelex_translate" ? 2500 : 100;
  $("toolInput").value =
    tool === "gamelex_lookup"
      ? "IK"
      : tool === "gamelex_compare"
        ? "bloom, emission"
        : tool === "gamelex_list"
          ? "光照"
          : "背景虚一点，镜头不要抖";
  runExample();
};
if ($("toolEngine")) $("toolEngine").onchange = runExample;
$("tryTool").onsubmit = runExample;
runExample();
$("atlasLink").classList.add("active");
route();
