const $ = (id) => document.getElementById(id),
  canvas = $("viewport");
const lessons = {
  light: {
    name: "光与阴影",
    term: "shadow",
    links: ["sun", "shadow", "ambient", "temperature"],
    sliders: [
      ["az", "光源方位", -180, 180, -48, "°"],
      ["el", "太阳高度", 6, 89, 41, "°"],
      ["soft", "半影宽度", 0, 100, 35],
      ["fill", "环境补光", 0, 100, 36],
      ["warm", "冷暖偏移", -100, 100, 25, ""],
    ],
  },
  material: {
    name: "金属与粗糙度",
    term: "rough",
    links: ["rough", "metal", "pbr", "specular"],
    sliders: [
      ["roughness", "粗糙度", 4, 100, 24],
      ["metal", "金属度", 0, 100, 87],
      ["tint", "橙色 → 蓝色", 0, 100, 4],
      ["az", "光源方位", -180, 180, -44, "°"],
      ["view", "观察角度", -160, 160, 0, "°"],
    ],
  },
  rig: {
    name: "双骨骼手臂",
    term: "ik",
    links: ["ik", "fk", "pole", "limit"],
    sliders: [
      ["x", "目标横坐标", -200, 250, 78, "u"],
      ["y", "目标高度", 30, 255, 162, "u"],
      ["pole", "弯曲平面", -140, 140, 18, "°"],
      ["view", "观察角度", -65, 65, 7, "°"],
    ],
    fk: [
      ["a", "肩部角度", -28, 48, -25, "°"],
      ["b", "肘部角度", -8, 120, 91, "°"],
      ["view", "观察角度", -65, 65, 7, "°"],
    ],
  },
};
const rad = (x) => (x * Math.PI) / 180,
  { sin, cos, min, max, hypot, atan2, acos } = Math;
let route,
  mode,
  values,
  render3D,
  drag,
  stepFrame = 0,
  loss = false;
function arm(v, ik) {
  const A = [-1.13, 1.49, 0],
    length = 1.25,
    target = [v.x / 100, v.y / 100, 0];
  let B,
    C,
    reachable = true;
  if (ik) {
    let x = target[0] - A[0],
      y = target[1] - A[1],
      d = hypot(x, y),
      a = atan2(y, x);
    reachable = d <= 2 * length;
    // Equal-length links form an isosceles triangle. The elbow rotates around AC.
    const reach = min(2 * length, d),
      height = Math.sqrt(max(0, length ** 2 - reach ** 2 / 4)),
      pole = rad(v.pole);
    C = [A[0] + reach * cos(a), A[1] + reach * sin(a), 0];
    B = [
      (A[0] + C[0]) / 2 + height * sin(a) * cos(pole),
      (A[1] + C[1]) / 2 - height * cos(a) * cos(pole),
      height * sin(pole),
    ];
  } else {
    let a = rad(v.a),
      b = rad(v.a + v.b);
    B = [A[0] + length * cos(a), A[1] + length * sin(a), 0];
    C = [B[0] + length * cos(b), B[1] + length * sin(b), 0];
  }
  return { A, B, C, target, reachable };
}
function camera() {
  const a = rad(values.view),
    b = rad(route === "rig" ? 9 : 17);
  const right = [cos(a), 0, -sin(a)],
    forward = [-sin(a) * cos(b), -sin(b), -cos(a) * cos(b)],
    up = [-sin(a) * sin(b), cos(b), -cos(a) * sin(b)];
  const center = [0, route === "rig" ? (mode === "fk" ? 1.92 : 1.46) : 0.98, 0],
    eye = center.map(
      (x, i) =>
        x -
        forward[i] * (route === "rig" ? (mode === "fk" ? 6.34 : 5.5) : 4.38),
    );
  return { eye, forward, right, up };
}
function paint() {
  stepFrame = 0;
  if (!render3D || loss) return;
  const v = values,
    { A, B, C, target, reachable } = arm(v, mode === "ik");
  const az = rad(v.az),
    el = rad(v.el),
    warm = v.warm * 0.004;
  const source = [sin(az) * cos(el), sin(el), cos(az) * cos(el)];
  render3D({
    ...camera(),
    source,
    A,
    B,
    C,
    target,
    scene: ["light", "material", "rig"].indexOf(route),
    rgb: [1 + warm, 1 - Math.abs(warm) * 0.31, 1 - warm],
    strength: 3.8,
    softness: 0.005 + v.soft * 0.003,
    sky: v.fill * 0.018,
    params:
      route === "rig"
        ? [0, 0, Number(mode === "ik")]
        : [v.roughness / 100, v.metal / 100, v.tint / 100],
  });
  $("tip").textContent =
    route === "light"
      ? (v.el < 26 ? "低角度来光把投影拉长。" : "提高太阳会缩短投影。") +
        "拖动半影宽度，留意影子离物体越远，边缘越柔和。"
      : route === "material"
        ? (v.roughness < 42
            ? "高光较集中，观察环境里明亮的反射。"
            : "高光变宽，表面反射的细节逐渐消失。") +
          "金属度越高，底色对反射颜色的影响越明显。"
        : mode === "fk"
          ? "改变肩部角度时，整条手臂随之转动。肘部角度相对上臂计算。"
          : (reachable
              ? "手腕已到达金色目标。改变弯曲平面，手腕仍在原处。"
              : "目标超出臂展，手腕停在可达边界。") + " 每段骨长 1.25 u。";
}

function schedule() {
  if (!stepFrame) stepFrame = requestAnimationFrame(paint);
}
function update(key, value) {
  const input = $(key);
  if (!input) return;
  input.value = String(value);
  values[key] = Number(input.value);
  const unit = input.dataset.unit;
  $(key + "Val").textContent =
    unit === "u" ? (values[key] / 100).toFixed(2) + " u" : values[key] + unit;
  schedule();
}
function controls() {
  const s = lessons[route],
    sliders = mode === "fk" ? s.fk : s.sliders;
  $("options").innerHTML =
    (route === "rig"
      ? '<div class="seg"><button id="ik" aria-pressed="' +
        (mode === "ik") +
        '">IK · 拖目标</button><button id="fk" aria-pressed="' +
        (mode === "fk") +
        '">FK · 转关节</button></div>'
      : "") +
    sliders
      .map(
        ([key, name, lo, hi, init, unit = "%"]) =>
          '<div class="entry"><label for="' +
          key +
          '">' +
          name +
          '<output id="' +
          key +
          'Val"></output></label><input type="range" id="' +
          key +
          '" min="' +
          lo +
          '" max="' +
          hi +
          '" data-unit="' +
          unit +
          '"></div>',
      )
      .join("");
  sliders.forEach(([key]) => {
    $(key).oninput = (e) => update(key, e.target.value);
    update(key, values[key]);
  });
  if (route === "rig")
    for (let key of ["ik", "fk"])
      $(key).onclick = () => {
        mode = key;
        controls();
      };
  $("instruction").textContent =
    route === "light"
      ? "横向拖动转动光源 · 纵向改变高度"
      : route === "material"
        ? "横向拖动环绕观察 · 纵向调节粗糙度"
        : mode === "ik"
          ? "拖动金色目标 · 滑杆可改变视角"
          : "横向转动肩膀 · 纵向弯曲肘部";
}
function start() {
  route = Object.hasOwn(lessons, location.hash.slice(1))
    ? location.hash.slice(1)
    : "light";
  mode = route === "rig" ? "ik" : "";
  values = Object.fromEntries(
    Object.values(lessons)
      .flatMap((s) => [...s.sliders, ...(s.fk || [])])
      .map(([k, n, l, h, d]) => [k, d]),
  );
  for (const [k, n, l, h, d] of lessons[route].sliders) values[k] = d;
  if (route === "material") values.fill = 76;
  document
    .querySelectorAll(".tabs a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + route));
  const s = lessons[route];
  $("name").textContent = s.name;
  $("links").innerHTML = s.links
    .map((id) => {
      const t = terms.find((t) => t.id === id);
      return (
        '<a href="index.html#term/' +
        id +
        '"><b>' +
        t.zh +
        "</b><small>" +
        t.en +
        "</small><p>" +
        t.summary +
        "</p></a>"
      );
    })
    .join("");
  const fallback = loss || !render3D;
  for (const key of ["viewport", "type", "instruction", "restore", "options"])
    $(key).hidden = fallback;
  $("fallback").hidden = !fallback;
  if (fallback) {
    const t = terms.find((t) => t.id === s.term);
    $("tip").textContent = t.example;
    $("fallbackLabel").textContent = t.control;
    $("simpleRange").oninput = () =>
      demo($("simple"), t.id, 0.48, Number($("simpleRange").value) / 100);
    $("simpleRange").oninput();
  } else controls();
}
function pointer(e) {
  if (!drag || drag.id !== e.pointerId) return;
  const b = canvas.getBoundingClientRect(),
    dx = (e.clientX - drag.x) / b.width,
    dy = (e.clientY - drag.y) / b.height,
    v = drag.v;
  if (route === "light") {
    update("az", v.az + dx * 300);
    update("el", v.el - dy * 98);
  } else if (route === "material") {
    update("view", v.view + dx * 300);
    update("roughness", v.roughness + dy * 100);
  } else if (mode === "fk") {
    update("a", v.a + dx * 180);
    update("b", v.b - dy * 210);
  } else {
    const { eye, forward, right, up } = camera();
    const x = (((e.clientX - b.left) / b.width) * 2 - 1) * 0.6,
      y = (1 - ((e.clientY - b.top) / b.height) * 2) * 0.4;
    const ray = forward.map((f, i) => f + right[i] * x + up[i] * y);
    if (ray[2] >= -0.05) return;
    for (const [i, key] of ["x", "y"].entries())
      update(key, (eye[i] - (ray[i] * eye[2]) / ray[2]) * 100);
  }
}
canvas.onpointerdown = (e) => {
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, v: { ...values } };
  canvas.setPointerCapture(e.pointerId);
  pointer(e);
};
canvas.onpointermove = pointer;
canvas.onlostpointercapture = () => (drag = null);
function boot() {
  try {
    render3D = createRenderer(canvas);
    loss = false;
  } catch (err) {
    loss = true;
    console.warn(err.message);
  }
  start();
}
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  loss = true;
  start();
});
canvas.addEventListener("webglcontextrestored", boot);
window.onhashchange = start;
$("restore").onclick = start;
try {
  const n = JSON.parse(localStorage.getItem("gamelex.v1") || "[]").filter(
    (id) => terms.some((t) => t.id === id),
  ).length;
  if ($("count")) $("count").textContent = n;
} catch {}
boot();
