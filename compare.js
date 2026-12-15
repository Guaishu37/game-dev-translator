// Groups describe concepts that are useful to contrast in the same lesson.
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
anchor nine safe progress tooltip`
  .split("\n")
  .map((s) => s.split(" "));
function related(t) {
  const ids = new Set(families.filter((g) => g.includes(t.id)).flat());
  ids.delete(t.id);
  return [...ids].slice(0, 5).map((id) => terms.find((q) => q.id === id));
}
function setupCompare(t, draw, step) {
  const el = $("demo"),
    controls = el.parentNode;
  const lab = [
    "sun area shadow ambient point temperature bias",
    "pbr metal rough coat specular albedo",
    "bone ik fk pole limit socket",
  ].findIndex((s) => s.split(" ").includes(t.id));
  el.insertAdjacentHTML("beforebegin", '<div class="compareStage"></div>');
  const stage = el.previousElementSibling;
  stage.append(el);
  stage.insertAdjacentHTML(
    "beforeend",
    '<div id="split" hidden><canvas id="base" width="864" height="468" aria-hidden="true"></canvas><span id="aLabel"></span><span>B · 当前</span><i></i><input id="divider" aria-label="左右对比位置" type="range" value="50"></div>',
  );
  $("strength")
    .closest(".controls")
    .insertAdjacentHTML(
      "afterend",
      '<div class="actions"><button id="compare" aria-pressed="false">左右对比</button><button id="pin" hidden>固定当前为 A</button>' +
        (anim(t.id)
          ? '<button id="step">下一帧</button><select id="speed" aria-label="速度"><option value="1">1×</option><option value=".5">0.5×</option><option value=".25">0.25×</option></select>'
          : "") +
        '<button id="reset">重置</button></div>',
    );
  controls.insertAdjacentHTML(
    "beforeend",
    '<h3>一起看</h3><div class="related">' +
      related(t)
        .map((r) => '<a href="#term/' + r.id + '">' + r.zh + "</a>")
        .join("") +
      "</div>" +
      (lab < 0
        ? ""
        : '<a class="primary labGo" href="lab.html#' +
          ["light", "material", "rig"][lab] +
          '">进入三维实验室 →</a>'),
  );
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
  return (time) => {
    if (!$("split").hidden) {
      $("aLabel").textContent = "A · " + base + "%";
      demo($("base"), t.id, time, base / 100);
    }
  };
}
function clarify(text, results) {
  const prompts = [
    [
      /打击感|力度不够|没有力度/,
      "希望接触时发生什么？",
      ["hitstop", "shake", "flash", "impact", "impulse"],
    ],
    [
      /光照|发光|亮一点|灯光/,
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
  const match = prompts.find(([re]) => re.test(text)),
    area = $("clarify");
  area.innerHTML = "";
  if (!match) return;
  const options = match[2].filter(
    (id) => !results.some((r) => r.term.id === id),
  );
  if (!options.length) return;
  area.innerHTML =
    "<b>" +
    match[1] +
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
