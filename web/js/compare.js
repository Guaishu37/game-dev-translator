// Interactive comparison stage, presets, direct canvas scrubbing and concept contrast.
function related(t) {
  if (typeof GameLexKnowledge !== "undefined") {
    return GameLexKnowledge.relatedIds(t.id, 5)
      .map((id) => terms.find((q) => q.id === id))
      .filter(Boolean);
  }
  return [];
}

function setupCompare(t, draw, step, trigger) {
  const el = $("demo"),
    controls = el.parentNode;
  const lab = [
    "sun area shadow ambient point temperature bias contactshadow threepoint lightmask",
    "pbr metal rough coat specular albedo",
    "bone ik fk pole limit socket ikblend",
  ].findIndex((s) => s.split(" ").includes(t.id));
  el.insertAdjacentHTML("beforebegin", '<div class="compareStage"></div>');
  const stage = el.previousElementSibling;
  stage.append(el);
  stage.insertAdjacentHTML(
    "beforeend",
    '<div class="stageHud" id="stageHud"><span>' +
      t.control +
      ' · <b id="hudVal"></b></span><small id="hudHint">拖动画面可调参</small></div>' +
      '<div id="split" hidden><canvas id="base" width="864" height="468" aria-hidden="true"></canvas><span id="aLabel"></span><span>B · 当前</span><i></i><input id="divider" aria-label="左右对比位置" type="range" value="50"></div>',
  );

  const presetList =
    (typeof GameLexKnowledge !== "undefined" &&
      GameLexKnowledge.presets[t.id]) || [
      ["关闭", 0],
      ["轻微", 30],
      ["标准", 65],
      ["强烈", 100],
    ];
  const canTrigger =
    anim(t.id) &&
    typeof GameLexKnowledge !== "undefined" &&
    GameLexKnowledge.triggerable.has(t.id);

  $("strength")
    .closest(".controls")
    .insertAdjacentHTML(
      "afterend",
      '<div class="presets" id="presets" aria-label="快捷参数档位">' +
        presetList
          .map(
            ([label, v]) =>
              '<button type="button" data-val="' +
              v +
              '">' +
              label +
              "</button>",
          )
          .join("") +
        '</div><div class="actions">' +
        (canTrigger
          ? '<button id="trigger" class="primary">触发一次 ↻</button>'
          : "") +
        '<button id="compare" aria-pressed="false">左右对比</button><button id="pin" hidden>固定当前为 A</button>' +
        (anim(t.id)
          ? '<button id="step">下一帧</button><select id="speed" aria-label="速度"><option value="1">1×</option><option value=".5">0.5×</option><option value=".25">0.25×</option></select>'
          : "") +
        '<button id="reset">重置</button></div>',
    );

  const relList = related(t);
  controls.insertAdjacentHTML(
    "beforeend",
    '<h3>一起看 &amp; 概念辨析</h3><div class="related">' +
      relList
        .map((r) => '<a href="#term/' + r.id + '">' + r.zh + "</a>")
        .join("") +
      "</div>" +
      (relList.length
        ? '<div class="diffBar"><small>同屏对照差异</small>' +
          relList
            .slice(0, 4)
            .map(
              (r) =>
                '<button type="button" data-diff="' +
                r.id +
                '">vs ' +
                r.zh +
                "</button>",
            )
            .join("") +
          '</div><div id="diffPanel" hidden></div>'
        : "") +
      (lab < 0
        ? ""
        : '<a class="primary labGo" href="lab.html#' +
          ["light", "material", "rig"][lab] +
          '">进入三维实验室 →</a>'),
  );

  function syncPresets() {
    const cur = Number($("strength").value);
    if ($("hudVal")) $("hudVal").textContent = cur + "%";
    $("presets")
      .querySelectorAll("button")
      .forEach((b) =>
        b.classList.toggle("active", Math.abs(Number(b.dataset.val) - cur) <= 4),
      );
  }

  $("presets").onclick = (e) => {
    const b = e.target.closest("button[data-val]");
    if (!b) return;
    $("strength").value = b.dataset.val;
    draw();
  };

  // Direct drag on canvas scrubs the strength parameter smoothly.
  let drag = null;
  el.style.cursor = "ew-resize";
  el.style.touchAction = "none";
  el.onpointerdown = (e) => {
    if (!$("split").hidden) return;
    drag = { id: e.pointerId, x: e.clientX, start: Number($("strength").value) };
    el.setPointerCapture(e.pointerId);
    if ($("hudHint")) $("hudHint").hidden = true;
  };
  el.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const rect = el.getBoundingClientRect();
    const next = Math.max(
      0,
      Math.min(100, Math.round(drag.start + ((e.clientX - drag.x) / rect.width) * 115)),
    );
    if (String(next) !== $("strength").value) {
      $("strength").value = String(next);
      draw();
    }
  };
  el.onlostpointercapture = () => (drag = null);

  if ($("trigger") && trigger) $("trigger").onclick = trigger;

  // Side-by-side concept difference card right inside the modal.
  const diffBar = controls.querySelector(".diffBar");
  if (diffBar) {
    let activeDiff = "";
    diffBar.onclick = (e) => {
      const btn = e.target.closest("button[data-diff]");
      if (!btn) return;
      const otherId = btn.dataset.diff;
      const panel = $("diffPanel");
      if (activeDiff === otherId) {
        activeDiff = "";
        panel.hidden = true;
        diffBar
          .querySelectorAll("button")
          .forEach((b) => b.classList.remove("active"));
        return;
      }
      activeDiff = otherId;
      diffBar
        .querySelectorAll("button")
        .forEach((b) => b.classList.toggle("active", b === btn));
      const other = terms.find((q) => q.id === otherId);
      if (!other) return;
      const checkA =
        typeof GameLexKnowledge !== "undefined"
          ? GameLexKnowledge.checkOf(t)
          : t.example;
      const checkB =
        typeof GameLexKnowledge !== "undefined"
          ? GameLexKnowledge.checkOf(other)
          : other.example;
      panel.innerHTML =
        '<div class="diffGrid"><div><b>' +
        t.zh +
        " · " +
        t.en +
        "</b><p>" +
        t.summary +
        "</p><small>" +
        t.detail +
        "</small><code>Unity: " +
        t.engines[0] +
        " | Unreal: " +
        t.engines[1] +
        " | Godot: " +
        t.engines[2] +
        "</code><small>验收：" +
        checkA +
        "</small></div><div><b>" +
        other.zh +
        " · " +
        other.en +
        ' <a href="#term/' +
        other.id +
        '">打开 ↗</a></b><p>' +
        other.summary +
        "</p><small>" +
        other.detail +
        "</small><code>Unity: " +
        other.engines[0] +
        " | Unreal: " +
        other.engines[1] +
        " | Godot: " +
        other.engines[2] +
        "</code><small>验收：" +
        checkB +
        "</small></div></div>";
      panel.hidden = false;
    };
  }

  let base = 0,
    initial = $("strength").value;
  const position = () => {
    stage.style.setProperty("--pos", $("divider").value + "%");
  };
  $("divider").oninput = position;
  position();
  $("compare").onclick = () => {
    const on = $("split").hidden;
    $("split").hidden = $("pin").hidden = !on;
    if ($("stageHud")) $("stageHud").hidden = on;
    $("compare").setAttribute("aria-pressed", String(on));
    $("compare").textContent = on ? "退出对比" : "左右对比";
    draw();
  };
  $("pin").onclick = () => {
    base = Number($("strength").value);
    draw();
  };
  $("reset").onclick = () => {
    base = 0;
    $("strength").value = initial;
    $("divider").value = 50;
    position();
    if ($("speed")) $("speed").value = "1";
    draw();
  };
  if ($("step")) $("step").onclick = step;
  syncPresets();
  return (time) => {
    syncPresets();
    if (!$("split").hidden) {
      $("aLabel").textContent = "A · " + base + "%";
      demo($("base"), t.id, time, base / 100);
    }
  };
}

function clarify(text, results, unknown) {
  const area = $("clarify");
  area.innerHTML = "";
  if (!text) return;
  const { question, ids: options } = translate.followup(
    text,
    results,
    unknown,
    terms,
  );
  if (!options.length) return;
  area.innerHTML =
    "<b>" +
    question +
    '</b> 选一项补充描述<div class="related">' +
    options
      .map((id) => {
        const t = terms.find((t) => t.id === id);
        return (
          '<button data-id="' +
          id +
          '">' +
          t.zh +
          " · " +
          t.summary +
          "</button>"
        );
      })
      .join("") +
    "</div>";
  area.querySelectorAll("button").forEach(
    (b) =>
      (b.onclick = () => {
        const term = terms.find((t) => t.id === b.dataset.id);
        $("wish").value = ($("wish").value + "，" + term.zh).slice(0, 2500);
        analyze();
      }),
  );
}

function downloadText(name, text) {
  const url = URL.createObjectURL(
      new Blob([text], { type: "text/markdown;charset=utf-8" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
