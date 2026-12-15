const $ = (id) => document.getElementById(id);
const paths = {
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  wand: "M4 21l-2-2L15 6l3 3zM11 10l3 3M6 2v6M3 5h6M19 14v6M16 17h6M20 2v3M18.5 3.5h3",
  save: "M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
  mic: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  bone: "M5 14a3 3 0 1 0 0 6 3 3 0 1 0 5-2l8-8a3 3 0 1 0 2-5 3 3 0 1 0-6 1z",
  camera: "M2 6h13v12H2zM15 10l7-4v12l-7-4z",
  cube: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
  spark: "M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10zM19 2v6m-3-3h6",
  game: "M6 6h12q3 0 4 11 0 5-6-1H8q-6 6-6 1Q3 6 6 6M6 11h4M8 9v4m8-1h.1m2-2h.1",
  layers: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  play: "M7 4l12 8-12 8z",
  pause: "M8 5v14M16 5v14",
  close: "M6 6l12 12M6 18L18 6",
  link: "M10 14a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-2 2M14 10a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l2-2",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
  (k === "play" ? "currentColor" : "none") +
  '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
studio($("banner"), 1200, 270).banner();
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const categories = ["全部", ...new Set(terms.map((q) => q.category))];
const featured =
  "bloom bone volume particle dof ik trail rough shake nav rim hitstop".split(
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
  if (q && mode === "atlas")
    data = data.filter(
      (t) =>
        [t.zh, t.en, t.category, ...t.aliases, ...t.engines].some((s) =>
          s.toLowerCase().includes(q),
        ) || results.some((r) => r.term === t),
    );
  $("categories").innerHTML = categories
    .map(
      (name, i) =>
        '<button class="' +
        (selected === i ? "active" : "") +
        '" data-index="' +
        i +
        '">' +
        icon(
          [
            "grid",
            "sun",
            "bone",
            "camera",
            "cube",
            "spark",
            "game",
            "layers",
            "mic",
          ][i],
        ) +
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
  $("go").textContent = $("query").value ? "翻译" : "/";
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
$("search").onsubmit = (e) => {
  e.preventDefault();
  fromSearch();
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
  } catch {
    prompt("请手动复制", text);
  }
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
    '<div class="info"><h2 id="title">如何使用译游</h2><p>按 / 搜索，点卡片查看原理，按 Esc 返回。播放图标表示动画，图层图标表示手动调节。书签保存在当前浏览器。</p><h3>描述想看到的画面</h3><p>在翻译器输入动作、位置、变化和时机。它用本地词库和规则匹配，能识别部分否定语气，复杂句请核对后再复制。</p><h3>资料与范围</h3><p>演示为简化示意。对照词是检索起点，可能需要额外组件、着色器或脚本。详见 <a href="RESEARCH.md" target="_blank">调研记录</a>、<a href="https://docs.unity3d.com/cn/current/Manual/Glossary.html" target="_blank">Unity</a>、<a href="https://dev.epicgames.com/documentation/en-us/unreal-engine/unity-to-unreal-engine-overview" target="_blank">Unreal</a> 和 <a href="https://docs.godotengine.org/en/stable/" target="_blank">Godot</a>。</p></div>';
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
  const next = ["translate", "saved"].includes(hash) ? hash : "atlas";
  if (next !== mode) {
    selected = 0;
    window.scrollTo(0, 0);
  } else if ($("gallery").children.length) return;
  mode = next;
  if (mode !== "translate" && rec) rec.abort();
  for (const k of ["translate", "atlas", "saved"])
    $(k + "Link").classList.toggle("active", k === mode);
  $("hero").hidden = mode !== "atlas";
  $("library").hidden = mode === "translate";
  $("translator").hidden = mode !== "translate";
  if (mode !== "translate") render();
}
window.onhashchange = route;
function analyze() {
  const text = $("wish").value.trim(),
    { results, unknown } = translate(text, terms);
  const previousEngine = $("engine")?.selectedIndex || 0;
  const lastEdit = $("brief")?.dataset.edited
    ? $("brief").value
    : $("manual")?.value;
  const area = $("results");
  clarify(text, results);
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
  area.innerHTML =
    "<h2>识别到 " +
    results.length +
    " 个效果</h2><p>点击术语看演示，取消勾选可从候选清单移除。</p>" +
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
    $("brief").value =
      "原始描述「" +
      text +
      "」\n" +
      (i ? "目标引擎 " + $("engine").value + "\n" : "") +
      lines.join("\n");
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
    '<button id="export">下载 Markdown</button>',
  );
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
$("atlasLink").classList.add("active");
route();
