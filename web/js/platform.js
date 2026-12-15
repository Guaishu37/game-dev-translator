// Shared stage for the platforming field and the new interactive lessons.
const stages = new Set(
  "gravity doublejump wallslide walljump dash accel brake aircontrol oneway movingplatform cooldown checkpoint pickup magnet stamina waypoint camerabounds pan zoom pivot loop pingpong fade radial damagebar panning tiling scrolluv pulse daynight".split(
    " ",
  ),
);
for (const id of stages) {
  extraIds.add(id);
  if (
    !"pickup camerabounds pan zoom fade radial panning tiling daynight"
      .split(" ")
      .includes(id)
  )
    moving.add(id);
}
function platformDemo(canvas, id, t, p, run) {
  const {
    c,
    grad,
    box,
    ellipse,
    dot,
    glow,
    poly,
    line,
    label,
    rand,
    spark,
    tree,
  } = studio(canvas);
  const { sin, cos, min, max, PI, round, abs, sqrt } = Math,
    tau = PI * 2;
  const ink = "#151535",
    mint = "#6dffdd",
    sun = "#ffcd52",
    ice = "#d5f7ff",
    pink = "#ff667f",
    a = t % 2.6,
    u = min(1, a / 2);
  const daylight = id === "daynight" ? max(0, -cos(p * tau)) : 0;
  c.save();
  box(0, 0, 480, 260, grad(0, 0, 0, 230, "#182056", "#5854a5", "#e499b7"));
  for (let i = 0; i < 75; i++)
    spark(rand(i) * 480, rand(150 + i) * 150, i % 8 ? 0.75 : 2, ice);
  c.globalAlpha = daylight;
  box(0, 0, 480, 260, grad(0, 0, 0, 215, "#377ddc", "#74e8ff", "#ffedaf"));
  c.globalAlpha = 1;
  let sx = id === "daynight" ? 240 + 204 * sin((p - 0.5) * tau) : 370,
    sy = id === "daynight" ? 145 - 110 * daylight : 56;
  glow(sx, sy, 70, "#ffecac", 0.52);
  dot(sx, sy, 20, "#fff2bd");
  if (id === "daynight") {
    dot(480 - sx, 48 + daylight * 210, 15, ice);
  }
  if (id === "zoom") {
    c.translate(240, 155);
    c.scale(1 + p, 1 + p);
    c.translate(-240, -155);
  }
  function column(x, y, w, color) {
    box(x - w / 2, y, w, 205 - y, color);
    box(x - w * 0.7, y, w * 1.4, 7, color);
    line(x - w * 0.6, y, x + w * 0.6, y, ice, 2);
  }
  for (let i = -1; i < 9; i++) {
    let x = i * 83 - (id === "pan" ? p * 50 : 0),
      y = 77 + rand(i + 1) * 61;
    poly([x - 104, 211, x, y, x + 93, 211], "#6665ad");
    poly([x, y, x + 93, 211, x + 27, 211], "#434a8b");
    poly(
      [
        x - 18,
        y + 23,
        x,
        y,
        x + 17,
        y + 24,
        x + 3,
        y + 17,
        x - 1,
        y + 22,
        x - 6,
        y + 16,
      ],
      "#c6dafa",
    );
    if (id === "pan" || id === "zoom") column(x, y + 13, 14, "#444982");
  }
  box(0, 205, 480, 55, grad(0, 205, 0, 260, "#323663", "#141734"));
  for (let i = 0; i < 42; i++)
    tree(i * 12, 220, 35 + rand(i + 56) * 60, "#323663");
  if (id === "pan" || id === "zoom")
    for (let i = 0; i < 6; i++)
      column(i * 142 + 25 - (id === "pan" ? p * 150 : 0), 85, 31, ink);
  function ledge(x, y, w, h = 80) {
    box(x, y, w, h, grad(0, y, 0, y + 60, "#533367", ink));
    for (let i = 0; i < w - 12; i += 14)
      box(x + i, y + 6, 11, 5 + rand(i) * min(19, h - 7), "#3b2351");
    box(x, y, w, 7, "#2b998c");
    box(x, y, w, 3, mint);
    for (let i = 3; i < w - 6; i += 13) box(x + i, y + 3, 4, rand(i) * 6, mint);
  }
  function hero(x, y, dir = 1) {
    c.save();
    c.translate(round(x), round(y));
    c.scale(dir, 1);
    poly([-5, -21, -27, -15, -21, -13, -28, -9, -3, -13], pink);
    box(-9, -18, 17, 14, ink);
    box(-7, -18, 13, 11, "#5480d7");
    box(-9, -5, 6, 5, ink);
    box(4, -5, 6, 5, ink);
    box(-11, -33, 21, 15, ink);
    box(-8, -36, 15, 4, ink);
    box(-9, -32, 18, 12, sun);
    box(-4, -29, 15, 8, ink);
    box(0, -27, 3, 4, ice);
    box(7, -27, 2, 4, ice);
    box(-10, -21, 20, 4, pink);
    box(-8, -34, 13, 3, "#fff19b");
    c.restore();
  }
  function coin(x, y) {
    glow(x, y, 22, "#ffb536", 0.55);
    dot(x, y, 9, "#b55c19");
    dot(x, y - 1, 8, sun);
    spark(x, y - 1, 5, "#fffad4");
  }
  function ring(x, y, r, f, col, w = 3) {
    c.beginPath();
    c.arc(x, y, r, -PI / 2, f * tau - PI / 2);
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke();
  }
  function mark(x, y) {
    line(x, y, x, y - 54, ice, 3);
    poly([x, y - 54, x + 30, y - 46, x, y - 35], pink);
  }
  function path(sample, end = 2) {
    for (let k = 0; k <= 40; k++) {
      let [x, y] = sample((k * end) / 40);
      dot(x, y - 16, 1.8, "#ffed90b0");
    }
    hero(...sample(min(end, a)));
  }
  function meter(y, ratio, color) {
    box(81, y - 4, 318, 25, ink);
    box(85, y, 310 * ratio, 17, color);
  }
  if (id !== "field" && id !== "checkpoint") ledge(0, 210, 480);
  switch (id) {
    case "field":
      ledge(0, 210, 126);
      ledge(313, 160, 167, 115);
      mark(434, 160);
      if (!run.got) coin(292, 63);
      for (const pt of run.trail) dot(...pt, 2, sun);
      hero(run.x, run.y);
      break;
    case "gravity": {
      const g = 157 + 180 * p;
      path((s) => [46 + s * 143, 210 - 192 * s + (g * s * s) / 2], 384 / g);
      break;
    }
    case "doublejump": {
      const j = 0.33 + 1.06 * p,
        h = (s) => 174 * s - 112 * s * s;
      const y = h(j),
        end = j + (174 + sqrt(174 ** 2 + 448 * y)) / 224;
      spark(46 + 130 * j, 194 - y, 10, mint);
      path((s) => [46 + s * 130, 210 - (s < j ? h(s) : y + h(s - j))], end);
      break;
    }
    case "wallslide":
    case "walljump":
      ledge(343, 36, 58, 174);
      if (id === "wallslide") hero(332, min(210, 53 + a * (27 + 100 * p)));
      else
        path(
          (s) => [332 - (35 + 130 * p) * s, 151 - 169 * s + 119 * s * s, -1],
          (169 + sqrt(169 ** 2 + 4 * 119 * 59)) / 238,
        );
      break;
    case "dash": {
      const x = (s) =>
        46 + 60 * s + (36 + p * 165) * min(1, max(0, (s - 0.62) / 0.2));
      for (let i = 5; i >= 1; i--) {
        c.globalAlpha = 0.12;
        hero(x(max(0, a - i * 0.045)), 210);
      }
      c.globalAlpha = 1;
      hero(x(a), 210);
      break;
    }
    case "accel": {
      const acc = 48 + 280 * p,
        dt = min(170 / acc, a);
      hero(35 + (acc * dt * dt) / 2 + 170 * (a - dt), 210);
      break;
    }
    case "brake": {
      line(120, 135, 120, 210, ice, 3);
      const dec = 60 + 420 * p,
        dt = min(180 / dec, a - 0.5);
      hero(120 + dt * 180 - (max(0, dt) ** 2 * dec) / 2, 210);
      break;
    }
    case "aircontrol":
      line(160, 81, 160, 210, ice, 1);
      path((s) => [
        50 + 110 * s + max(0, s - 1) ** 2 * 160 * p,
        210 - 236 * s + 118 * s * s,
      ]);
      break;
    case "oneway": {
      const h = 38 + 104 * p;
      ledge(144, 210 - h, 192, 15);
      path((s) => [240, 210 - 300 * s + 150 * s * s], 1 + sqrt(1 - h / 150));
      break;
    }
    case "movingplatform": {
      let x = 240 + (20 + 144 * p) * sin(t * 2);
      ledge(x - 63, 124, 126, 28);
      hero(x, 124);
      break;
    }
    case "cooldown":
    case "radial": {
      let delay = 1 + 4 * p,
        f = id === "radial" ? p : min(1, (t % 6) / delay);
      dot(240, 125, 74, ink);
      ring(240, 125, 61, 1, "#474976", 10);
      ring(240, 125, 61, f, mint, 10);
      spark(240, 107, 16, sun);
      label(
        240,
        154,
        id === "radial"
          ? round(f * 100) + "%"
          : f === 1
            ? "就绪"
            : ((1 - f) * delay).toFixed(1) + " s",
        ice,
        20,
      );
      break;
    }
    case "checkpoint": {
      let x = 64 + 215 * p;
      ledge(0, 182, 345);
      ledge(430, 182, 50);
      mark(x, 182);
      hero(
        a < 1.95 ? 30 + 188 * min(a, 1.84) : x,
        182 + max(0, a - 1.67) ** 2 * (a < 1.95 ? 1400 : 0),
      );
      break;
    }
    case "magnet":
    case "pickup": {
      hero(240, 159);
      ledge(195, 159, 90, 21);
      const r = id === "pickup" ? 32 + 125 * p : 130;
      c.save();
      c.translate(240, 140);
      c.scale(1, 0.69);
      ring(0, 0, r, 1, mint);
      c.restore();
      let n = 0;
      for (let i = 0; i < 10; i++) {
        let ang = i * 2.4,
          d = 39 + i * 13;
        if (d <= r) d = id === "pickup" ? 0 : max(0, d - a * (38 + p * 185));
        if (!d) {
          n++;
          continue;
        }
        coin(240 + cos(ang) * d, 140 + sin(ang) * d * 0.69);
      }
      label(240, 241, "★  ×  " + n, sun);
      break;
    }
    case "stamina": {
      let cost = 0.28 + 0.68 * p;
      meter(54, max(0, 1 - a * cost), mint);
      hero(38 + min(a, 1 / cost) * 148, 210);
      break;
    }
    case "waypoint": {
      let h = 60 + 120 * p;
      poly([52, 186, 240, 186 - h + 40, 428, 186], null, ice, 3);
      let f = 1 - abs(2 * u - 1);
      for (const x of [52, 240, 428]) coin(x, x === 240 ? 226 - h : 186);
      hero(52 + 376 * u, 186 - (h - 40) * f);
      break;
    }
    case "camerabounds": {
      let x = 42 + p * 396;
      mark(446, 210);
      hero(x, 210);
      let l = max(17, min(233, x - 115));
      box(0, 0, l, 260, "#0b093799");
      box(l + 230, 0, 250 - l, 260, "#0b093799");
      c.strokeStyle = mint;
      c.lineWidth = 3;
      c.strokeRect(l, 29, 230, 202);
      break;
    }
    case "pivot": {
      c.translate(182 + p * 58, 128);
      c.rotate(0.59 * sin(2.6 * t));
      ledge(-100 * p, -6, 200, 15);
      dot(0, 1, 9, ink);
      dot(0, 1, 5, sun);
      break;
    }
    case "loop": {
      let angle = (t * tau) / (1 + 3 * p);
      ring(240, 121, 75, 1, ice);
      spark(315, 121, 8, mint);
      coin(240 + 75 * cos(angle), 121 + 75 * sin(angle));
      break;
    }
    case "pingpong": {
      let w = 80 + 280 * p;
      line(64, 133, 64 + w, 133, ice, 3);
      dot(64, 133, 6, mint);
      dot(64 + w, 133, 6, mint);
      coin(64 + w * (1 - abs((t % 2) - 1)), 133);
      break;
    }
    case "damagebar": {
      let f = max(0, min(1, (a - 0.28 - p * 1.45) / 0.58));
      meter(68, 1 - 0.61 * f, ice);
      box(85, 68, 310 * (a < 0.28 ? 1 : 0.39), 17, pink);
      hero(240, 210);
      if (a >= 0.28 && a < 0.92) label(240, 145 - a * 45, "−61", ice, 25);
      break;
    }
    case "panning":
      for (let k = 0; k < 2; k++) {
        let x = 95 + k * 290;
        box(x - 25, 52, 50, 151, ink);
        let v = k ? sin((p * PI) / 2) : cos((p * PI) / 2);
        for (let i = 0; i < 12; i++)
          box(
            x - 18,
            188 - i * 11,
            36,
            8,
            i < round(v * 12) ? mint : "#393953",
          );
        label(x, 241, k ? "R" : "L");
      }
      coin(95 + 290 * p, 31);
      break;
    case "tiling":
    case "scrolluv": {
      let size = id === "tiling" ? 160 / (2 + round(10 * p)) : 40,
        y = id === "tiling" ? 40 : 119,
        h = id === "tiling" ? 160 : 80;
      box(75, y - 5, 330, h + 10, ink);
      c.beginPath();
      c.rect(80, y, 320, h);
      c.clip();
      for (let i = -2; i * size < 320; i++)
        for (let j = 0; j * size < h; j++) {
          let x =
            80 + i * size + (id === "tiling" ? 0 : (t * p * 112) % (2 * size));
          box(
            x,
            y + j * size,
            size + 1,
            size + 1,
            (i + j) % 2 ? mint : "#335fa2",
          );
          if (id === "scrolluv")
            poly(
              [
                x + 14,
                y + 10 + j * size,
                x + 25,
                y + 20 + j * size,
                x + 14,
                y + 30 + j * size,
              ],
              null,
              ink,
              3,
            );
        }
      break;
    }
    case "pulse": {
      let f = 0.5 + 0.5 * sin((t * tau) / (1 + 4 * p));
      glow(240, 124, 52 + 96 * f, "#ffad26", f);
      spark(240, 124, 21 + 7 * f, sun);
      spark(240, 124, 12, ice);
      break;
    }
    default:
      hero(240, 210);
      coin(285, 159);
      if (id === "fade") box(0, 0, 480, 260, "rgba(0,0,0," + p + ")");
      if (id === "daynight")
        box(0, 0, 480, 260, "rgba(5,5,40," + 0.52 * (1 - daylight) + ")");
  }
  c.restore();
}
