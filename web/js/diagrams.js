// New diagrams share one logical viewport, consistent with the original gallery.
const extraIds = new Set(
  "ambient area temperature falloff cookie probe reflectionprobe cascade bias fog heightfog sky pbr albedo specular sss coat aniso refraction alpha clip displace decal toon outline mip exposure tonemap whitebalance chroma grain lens barrel ortho clipplane follow deadzone lead dolly aa retarget pole limit additive mask event crossfade sync anticipation overlap ragdoll socket lookat footlock burst lifetime cone turbulence attractor flipbook billboard shockwave afterimage impact impulse drag spring hinge ccd layers sweep slope step jump instance draw overdraw occlusion stream budget tick patrol vision steer anchor nine safe progress tooltip reverb echo doppler duck lowpass caustics contactshadow blobshadow threepoint lightshaft lightmask emissivegi smear stepped ikblend turninplace aimoffset lean cancel".split(
    " ",
  ),
);
const moving = new Set(
  "sky exposure grain lens follow deadzone lead additive mask event crossfade sync anticipation overlap socket lookat footlock burst lifetime cone turbulence attractor flipbook shockwave afterimage impulse drag spring step jump stream patrol steer caustics smear stepped lean cancel".split(
    " ",
  ),
);
function diagram(canvas, id, t, p) {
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
    crystal,
    tree,
  } = studio(canvas);
  const { sin, cos, PI, max, min, sqrt, round, abs, exp, floor, pow } = Math,
    tau = 2 * PI;
  const blue = "#55deff",
    mint = "#70ffce",
    gold = "#ffbd63",
    rose = "#fb86bb",
    purple = "#ae94ff",
    white = "#f4f5ff",
    ink = "#161938",
    light = "#ffffff44";
  const has = (...a) => a.includes(id),
    u = (t * 0.38 + 0.23) % 1,
    k = sin(t * 2),
    mix = (a, b, v) => a + (b - a) * v;
  function ring(x, y, r, col, w = 2) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function layer(a, fn) {
    c.save();
    c.globalAlpha = max(0, min(a, 1));
    fn();
    c.restore();
  }
  function grid() {
    for (let i = 0; i < 480; i += 24) {
      line(i, 0, i, 260, "#ffffff0c");
      line(0, i, 480, i, "#ffffff0c");
    }
  }
  function ball(x, y, r, col = blue) {
    dot(
      x,
      y,
      r,
      grad(x - r * 0.6, y - r, x + r * 0.3, y + r, white, col, "#343274"),
    );
    glow(x - r * 0.25, y - r * 0.5, r * 0.3, "#ffffff", 0.6);
  }
  function rod(x, y, X, Y, col = blue, w = 10) {
    line(x, y, X, Y, col, w);
    for (let [a, b] of [
      [x, y],
      [X, Y],
    ]) {
      dot(a, b, w * 0.8, white);
      dot(a, b, w * 0.46, ink);
    }
  }
  function valley(f = 0, h = 0, z = 1) {
    box(0, 0, 480, 260, grad(0, 0, 0, 260, "#674fc2", "#ffadb1", "#e38bc4"));
    dot(344, 90, 40, "#fff2c8");
    for (let j = 0; j < 4; j++) {
      let pts = [-5, 270];
      const color = ["#b381cc", "#875fb3", "#47377f", "#181c45"][j];
      for (let x = -10; x < 510; x += 8) {
        let y =
          125 +
          j * 36 -
          z * (sin(x * 0.026 + j * 3 + 1) * 22 + rand(x + j) * 12 + 18);
        pts.push(x, y);
        if (j > 1)
          tree(x, y + 9, 14 + rand(x + j) * (j === 3 ? 86 : 45), color);
      }
      poly([...pts, 510, 270], color);
      if (f) layer(f * (3 - j) * 0.31, () => box(0, 0, 480, 260, "#e9efff"));
    }
    if (h)
      box(
        0,
        0,
        480,
        260,
        grad(0, 250 - h * 253, 0, 312 - h * 150, "#f2f9ff00", "#f2f9ffdd"),
      );
  }
  function sphere(x, y, r, material) {
    let g = c.createRadialGradient(x - r * 0.42, y - r * 0.44, 2, x, y, r);
    g.addColorStop(0, "#fff5e7");
    g.addColorStop(0.6, material);
    g.addColorStop(1, "#211939");
    dot(x, y, r, g);
  }
  c.save();
  box(0, 0, 480, 260, grad(0, 0, 420, 260, "#101938", "#333261"));
  grid();
  if (
    has(
      "ambient",
      "area",
      "temperature",
      "falloff",
      "probe",
      "reflectionprobe",
      "bias",
    )
  ) {
    const X = has("probe", "reflectionprobe")
      ? 91 + 298 * p
      : id === "falloff"
        ? 143 + 242 * p
        : 240;
    box(0, 189, 480, 80, grad(0, 189, 0, 260, "#575583", "#24244d"));
    if (id === "area") {
      box(81, 23, 11 + p * 183, 10, white);
      glow(100 + p * 80, 27, 85, "#fff4cd", 0.5);
      c.save();
      c.filter = "blur(" + p * 17 + "px)";
      ellipse(311 - p * 44, 205, 105, 15, ink);
      c.restore();
    } else
      ellipse(
        X + (id === "bias" ? max(0, p - 0.45) * 209 : 0),
        196,
        82,
        13,
        ink,
      );
    sphere(
      X,
      130,
      66,
      id === "temperature" ? "hsl(" + (27 + 184 * p) + ",18%,82%)" : "#908ddb",
    );
    if (id === "ambient") layer(p * 0.68, () => dot(X, 130, 66, "#d2caff"));
    if (id === "temperature") {
      layer(0.52 * abs(p * 2 - 1), () =>
        box(0, 0, 480, 260, p > 0.5 ? "#6aa4fe" : "#ff9321"),
      );
      label(240, 235, round(1800 + 9000 * p) + " K");
    }
    if (id === "falloff") {
      dot(45, 102, 13, gold);
      glow(45, 102, 98, "#ffbe44");
      layer(1 - 1 / (1 + p * 3) ** 2, () => dot(X, 130, 66, "#242040"));
      label(240, 236, round(100 / (1 + p * 3) ** 2) + "%");
    }
    if (has("probe", "reflectionprobe")) {
      for (let [x, col] of [
        [39, blue],
        [441, gold],
      ]) {
        glow(x, 95, 95, col);
        ring(x, 95, 15, col);
      }
      c.save();
      dot(X, 130, 66, grad(X - 65, 130, X + 65, 130, blue, "#e6e7ff", gold));
      c.clip();
      for (let a = 0; a < 2; a++)
        layer(a ? p : 1 - p, () => {
          box(
            X - 67,
            60,
            134,
            140,
            grad(X, 65, X, 193, white, a ? "#eb8530" : "#438ae6", ink),
          );
          if (id === "reflectionprobe") {
            box(X - 67, 129, 134, 9, "#1c1d41");
            for (let j = -3; j <= 3; j++)
              box(
                X + j * 25,
                121 - abs(j) * 7,
                15,
                28 + abs(j) * 7,
                a ? "#562709" : "#133581",
              );
          }
        });
      c.restore();
    }
    if (id === "bias") {
      c.save();
      dot(X, 130, 66, "#ffffff01");
      c.clip();
      layer(1 - p * 3, () => {
        for (let j = 0; j < 32; j++)
          line(150, 60 + j * 5, 320, 120 + j * 5, ink, 2);
      });
      c.restore();
    }
  } else if (id === "cookie") {
    glow(222, 120, 218, "#fcba6d");
    let w = 9 + 30 * p;
    for (let x = -110; x < 450; x += w)
      poly(
        [x, 218, x + 115, 40, x + 115 + w * 0.58, 40, x + w * 0.58, 218],
        "#ffe5a9",
      );
    box(219, 39, 12, 183, ink);
    box(0, 121, 480, 10, ink);
  } else if (id === "cascade") {
    const d = 87 + p * 260;
    for (let [a, b, color] of [
      [34, d, blue],
      [d, 450, purple],
    ]) {
      for (let j = 0; j <= 14; j++) {
        let x = mix(a, b, j / 14);
        line(x, 130 - x * 0.22, x, 130 + x * 0.22, color, 1.7);
      }
      poly(
        [
          a,
          130 - a * 0.22,
          b,
          130 - b * 0.22,
          b,
          130 + b * 0.22,
          a,
          130 + a * 0.22,
        ],
        color + "36",
        color,
      );
    }
    line(d, 19, d, 241, gold, 3);
    label(52, 201, "近");
    label(427, 250, "远");
  } else if (has("fog", "heightfog"))
    valley(id === "fog" ? p : 0, id === "heightfog" ? p : 0);
  else if (id === "sky") {
    for (let i = 0; i < 130; i++)
      spark(
        (rand(i) * 480 + 480 * p) % 480,
        rand(i + 2) * 182,
        rand(i + 4) * 2 + sin(t * 2 + i) * 0.48,
        "#e1eaff",
      );
    const x = (143 + 480 * p) % 480;
    dot(x, 81, 31, white);
    glow(x, 81, 86, "#b5e0ff", 0.4);
    for (let i = 0; i < 80; i++) tree(i * 6, 282, 74 + 57 * rand(i), ink);
  } else if (has("pbr", "albedo", "specular", "sss", "coat", "aniso", "toon")) {
    const n = id === "pbr" ? 3 : 1;
    for (let j = 0; j < n; j++) {
      let x = n === 3 ? 92 + 148 * j : 240,
        r = n === 3 ? 61 : 91,
        y = 128,
        hx = x + (has("specular", "pbr") ? p * 1.4 - 0.7 : -0.3) * r;
      ellipse(x, 224, r, 10, "#0a0c25");
      c.save();
      sphere(
        x,
        y,
        r,
        id === "albedo"
          ? "hsl(" + (278 + p * 126) + ",74%,53%)"
          : id === "sss"
            ? "#713054"
            : j
              ? "#e29b59"
              : "#7073ce",
      );
      c.clip();
      if (id === "toon") {
        const levels = 2 + round(p * 10);
        for (let i = 0; i < levels; i++)
          dot(
            191,
            78,
            202 - (i * 178) / levels,
            "hsl(253,62%," + (23 + (63 * i) / levels) + "%)",
          );
      } else if (id === "sss") {
        for (let i = 0; i < 42 * p; i++)
          ring(x, y, r - i, "rgba(255,98,48," + (1 - i / (42 * p)) + ")", 2);
        glow(x + 79, 110, 60, "#ffcf5a", p);
      } else {
        if (j)
          box(
            x - r,
            y - r,
            r * 2,
            r * 2,
            grad(
              0,
              61,
              0,
              195,
              "#ffd988",
              "#f58538",
              "#fee7a3",
              "#321840",
              "#9a511e",
            ),
          );
        glow(
          hx,
          y - r * 0.38,
          j === 2 ? 16 : j === 1 ? 66 : 54,
          "#fff8db",
          0.82,
        );
        if (id === "aniso")
          ellipse(hx, y - 31, 11 + 69 * p, 13 - 10 * p, white);
        if (id === "coat")
          layer(p, () => {
            ellipse(286, 96, 8, 19, white);
            glow(286, 96, 33, "#ffffff");
          });
      }
      c.restore();
    }
  } else if (has("refraction", "alpha", "mip")) {
    let size = id === "mip" ? 5 * 2 ** round(p * 4) : 21;
    for (let x = 0; x < 480; x += size)
      for (let y = 0; y < 260; y += size)
        box(x, y, size, size, (x / size + y / size) % 2 ? purple : "#464b8a");
    if (id === "alpha") layer(p, () => crystal(240, 128, 1.42, 0, true));
    if (id === "refraction") {
      c.save();
      dot(240, 130, 99, "#5b7eb3");
      c.clip();
      for (let y = 32; y < 229; y += 2)
        for (let x = 141; x < 340; x += 2) {
          let a =
            1 - 0.74 * p * max(0, 1 - ((x - 240) ** 2 + (y - 130) ** 2) / 9801);
          box(
            x,
            y,
            2,
            2,
            (floor((240 + (x - 240) * a) / 21) +
              floor((130 + (y - 130) * a) / 21)) %
              2
              ? blue
              : "#343c88",
          );
        }
      c.restore();
      ring(240, 130, 99, white);
      glow(206, 63, 32, "#ffffff", 0.72);
    }
    if (id === "mip") layer(p * 0.94, () => box(0, 0, 480, 260, "#7970c8"));
  } else if (id === "clip") {
    for (let j = 0; j < 5; j++) {
      c.save();
      c.translate(240, 143);
      c.rotate(j * 1.26);
      for (let x = -36; x <= 36; x += 2)
        for (let y = -108; y <= 0; y += 2)
          if ((x / 36) ** 2 + ((y + 54) / 54) ** 2 < 1 - p * 0.96)
            box(x, y, 2, 2, j % 2 ? mint : blue);
      c.restore();
    }
    dot(240, 143, 11, gold);
  } else if (id === "displace") {
    for (let i = 0; i < 10; i++) {
      let pts = [];
      for (let j = 0; j <= 21; j++)
        pts.push(
          54 + j * 17 + i * 3,
          110 + i * 9 + sin(j * 0.45 + i * 0.26) * p * 58,
        );
      poly([...pts, 452, 260, 35, 260], ink);
      poly(pts, null, i === 0 ? gold : blue, 1.7);
    }
  } else if (id === "decal") {
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++)
        box(i * 93 - (j % 2) * 39, j * 51, 90, 48, "#4e5484");
    for (let j = 0; j < round(p * 10); j++) {
      let x = 47 + j * 42,
        y = 206 - j * 16 + (j % 2) * 25;
      ellipse(x, y, 12, 8, mint);
      dot(x - 16, y + 6, 5, mint);
    }
  } else if (id === "outline") {
    c.save();
    c.shadowColor = "#79ffff";
    c.shadowBlur = 10;
    poly([240, 28, 300, 99, 240, 234, 180, 105], ink, mint, 1 + 24 * p);
    c.restore();
    crystal(240, 130, 1.28);
  } else if (
    has("exposure", "whitebalance", "grain", "lens", "dolly", "tonemap")
  ) {
    valley(0, 0, id === "dolly" ? 1 + p * 1.7 : 1);
    if (id === "exposure")
      layer(exp(-u * (0.6 + 7 * p)), () => box(0, 0, 480, 260, "#fffdf5"));
    if (id === "tonemap") {
      for (let i = 0; i < 7; i++) {
        const brightness = min(100, 79 + i * 12 * (1 - p * 0.79));
        ellipse(
          120 + 41 * i,
          80,
          54,
          31 + i * 0.6,
          "hsl(37,90%," + brightness + "%)",
        );
      }
    }
    if (id === "dolly") crystal(240, 129, 1, 0, true);
    if (id === "whitebalance")
      layer((1 - p) * 0.65, () => box(0, 0, 480, 260, "#ff9b36"));
    if (id === "grain")
      layer(p * 0.56, () => {
        for (let j = 0; j < 8900; j++)
          box(
            rand(j + floor(t * 8)) * 480,
            rand(j * 3) * 260,
            2,
            2,
            j % 2 ? "#fff" : ink,
          );
      });
    if (id === "lens") {
      let x = 140 * sin(t),
        y = -67;
      glow(240 + x, 130 + y, 64, "#ffffff");
      dot(240 + x, 130 + y, 17, white);
      layer(p, () => {
        for (let i = 0; i < 8; i++)
          dot(
            240 + x * (1 - i * 0.33),
            130 + y * (1 - i * 0.33),
            9 + rand(i) * 34,
            i % 2 ? "#74feff76" : "#ffd8a388",
          );
      });
    }
  } else if (has("chroma", "barrel")) {
    c.globalCompositeOperation = "lighter";
    for (let j = -1; j <= 1; j++)
      for (let i = -9; i <= 9; i++) {
        let pts = [];
        for (let a = -290; a <= 290; a += 8) {
          let b = i * 30,
            v =
              id === "chroma"
                ? 1 + p * j * 0.07
                : 1 + p * 0.67 * (1 - (a * a + b * b) / 104000);
          pts.push(240 + a * v, 130 + b * v);
        }
        const rgb = ["#ff0000", "#00ff00", "#0000ff"][j + 1];
        poly(pts, null, rgb, 2);
        poly(
          pts.map((v, k) => (k % 2 ? pts[k - 1] - 110 : pts[k + 1] + 110)),
          null,
          rgb,
          2,
        );
      }
  } else if (has("ortho", "clipplane")) {
    for (let i = 6; i >= 0; i--) {
      if (id === "clipplane" && i < p * 5) continue;
      const x = 63 + i * 59,
        h = 159 / (1 + i * 0.39 * (id === "ortho" ? 1 - p : 1)),
        y = 229 - i * 10;
      box(
        x - h * 0.13,
        y - h,
        h * 0.26,
        h,
        grad(x - h * 0.13, 0, x + h * 0.13, 0, blue, purple),
      );
      ellipse(x, y - h, h * 0.13, h * 0.04, white);
    }
  } else if (has("follow", "deadzone", "lead")) {
    const x = 240 + 113 * sin(t * 1.84),
      w = id === "deadzone" ? 18 + 94 * p : 73;
    const d =
      id === "follow"
        ? 240 + 113 * sin(t * 1.84 - 0.92 * p)
        : id === "lead"
          ? x + cos(t * 1.84) * 86 * p
          : 240 + Math.sign(x - 240) * max(0, abs(x - 240) - w);
    poly(
      [d - w, 60, d + w, 60, d + w, 202, d - w, 202, d - w, 60],
      "#72e8ff19",
      blue,
      2,
    );
    line(d, 49, d, 216, blue, 2);
    ball(x, 131, 15, gold);
    label(240, 235, "取景中心与角色");
  } else if (id === "aa") {
    const n = 1 + round(12 * p);
    for (let x = 0; x < 40; x++)
      for (let y = 0; y < 22; y++) {
        let a = 0;
        for (let j = 0; j < n; j++)
          if (abs(y + j / n + x * 0.38 - 18) < 1.45) a++;
        if (a) layer(a / n, () => box(x * 12, y * 12, 12, 12, blue));
      }
  } else second();
  c.restore();
  function second() {
    if (
      has(
        "retarget",
        "pole",
        "limit",
        "socket",
        "crossfade",
        "event",
        "sync",
        "footlock",
      )
    ) {
      if (id === "pole") {
        ring(240, 130, 72, light);
        rod(123, 130, 240, 130 + 67 * cos(p * PI));
        rod(240, 130 + 67 * cos(p * PI), 357, 130, mint);
      } else if (id === "retarget" || id === "sync") {
        for (let i = 0; i < 2; i++) {
          let x = 126 + i * 214,
            a =
              id === "retarget"
                ? -0.41
                : sin(t * 4 + i * (1 - p) * PI) * 0.78 + 0.84,
            d = id === "retarget" ? (i ? 43 + 53 * p : 67) : 70;
          rod(x - 60, 88, x, 139);
          rod(x, 139, x + d * cos(a), 139 + d * sin(a), i ? gold : mint);
        }
      } else if (id === "event") {
        let y = 182 - 108 * abs(cos(u * PI));
        let x = 54 + p * 372;
        line(54, 206, 426, 206, light, 6);
        spark(x, 206, 11, gold);
        dot(54 + u * 372, 206, 7, white);
        if (u >= p && u - p < 0.23) ring(240, 179, 17 + (u - p) * 156, gold);
        rod(210, y - 44, 230, y);
        rod(230, y, 268, y, mint);
      } else if (id === "footlock") {
        let x = 240 + k * 63,
          d = 240 + k * 63 * (1 - p),
          y = 81;
        const m = sqrt(82 ** 2 - ((x - d) ** 2 + 130 ** 2) / 4),
          a = Math.atan2(130, d - x),
          X = (x + d) / 2 + m * sin(a),
          Y = 146 - m * cos(a);
        rod(x, y, X, Y);
        rod(X, Y, d, 211, mint);
        line(d, 211, d + 30, 211, gold, 9);
        line(90, 217, 390, 217, light, 3);
        line(240, 188, 240, 239, white);
      } else {
        const a =
          id === "socket"
            ? 0.8 * k
            : id === "limit"
              ? 1.3 - p * 2.24
              : 1.3 - 2.4 * min(1, u / (0.06 + p * 0.9));
        const x = 231 + 97 * cos(a),
          y = 128 + 97 * sin(a);
        rod(118, 85, 231, 128);
        rod(231, 128, x, y, mint);
        if (id === "limit")
          ring(231 + 97 * cos(-0.94), 128 + 97 * sin(-0.94), 12, gold);
        if (id === "socket") {
          line(x, y, x + 52 * p, y + 36, gold, 3);
          ball(x + 52 * p, y + 36, 12, gold);
        }
      }
    } else if (id === "overlap") {
      let x = 76,
        y = 121;
      for (let j = 0; j < 9; j++) {
        let a = 0.59 * sin(t * 3 - j * p * 0.64),
          X = x + 39 * cos(a),
          Y = y + 39 * sin(a);
        rod(x, y, X, Y, j % 2 ? blue : mint, 12 - j);
        x = X;
        y = Y;
      }
    } else if (id === "lookat") {
      ball(179, 130, 69, purple);
      for (let x of [161, 215]) {
        dot(x, 122, 17, white);
        dot(x + 7 * p, 122 + 9 * p * k, 8, ink);
      }
      spark(376, 122 + 89 * k, 21, gold);
    } else if (has("anticipation", "mask", "additive", "ragdoll")) {
      const fall = id === "ragdoll" ? p : 0,
        sit = id === "anticipation" ? p * max(0, 1 - abs(u - 0.34) * 4) : 0;
      const y =
        136 +
        sit * 34 +
        fall * 59 -
        (id === "anticipation" ? 56 * max(0, sin((u - 0.52) * 6.6)) : 0);
      const x = 240 - 104 * fall + (id === "additive" ? k * 19 : 0),
        h = y - 61 + fall * 51 + (id === "additive" ? p * 13 * sin(t * 5) : 0);
      const col = (q) => (id === "mask" && p > q ? gold : blue);
      rod(240, y, x, h, col(0.61));
      ball(x - 20 * fall, h - 22 + 20 * fall, 17, col(0.81));
      for (let i of [-1, 1]) {
        const stride = id === "mask" ? 37 * sin(t * 4) : 25,
          dy = min(224, y + 85 - sit * 30);
        rod(240, y, 240 + i * (23 + sit * 42), y + 39 - fall * 24);
        rod(
          240 + i * (23 + sit * 42),
          y + 39 - fall * 24,
          240 + i * (stride + fall * 62),
          dy,
        );
        rod(x, h, x + i * 39, h + 27, col(0.28));
        rod(
          x + i * 39,
          h + 27,
          x + i * (62 + fall * 22),
          h + (id === "mask" && i === 1 ? sin(t * 4) * 28 : 49 - fall * 37),
          col(0.03),
        );
      }
    } else if (has("burst", "lifetime", "cone", "turbulence", "attractor")) {
      c.globalCompositeOperation = "lighter";
      const n = id === "burst" ? 6 + round(155 * p) : 165;
      for (let j = 0; j < n; j++) {
        const a = (rand(j) - 0.5) * tau,
          v = (u + rand(j + 16)) % 1;
        let x = 240,
          y = 225;
        if (id === "burst" || id === "attractor") {
          let r = (id === "burst" ? u : 1 - p * v) * (45 + rand(j + 23) * 118);
          x += cos(a) * r;
          y = 130 + sin(a) * r * 0.78;
        } else if (id === "cone") {
          x += sin(a * p * 0.47) * v * 187;
          y -= cos(a * p * 0.47) * v * 187;
        } else {
          x +=
            a * 8 + sin(v * 8 + t) * v * (id === "turbulence" ? 143 * p : 18);
          y -= v * (id === "lifetime" ? 25 + 172 * p : 193);
        }
        let color = j % 3 ? "#29abfc" : "#fa8856";
        glow(x, y, 9, color, 0.7);
        dot(x, y, 2, color);
      }
      if (id === "attractor") crystal(240, 130, 0.31, t, true);
    } else if (id === "flipbook") {
      let i = floor((t + 0.15) * (0.7 + p * 5)) % 6;
      for (let j = 0; j < 7; j++) {
        let x = j === 6 ? 361 : 73 + (j % 3) * 65,
          y = j === 6 ? 130 : 91 + floor(j / 3) * 75,
          a = j === 6 ? i : j;
        if (j < 6) box(x - 28, y - 30, 56, 60, i === j ? "#7664c0" : "#202447");
        spark(
          x,
          y,
          (5 + 2 * a) * (j === 6 ? 4 : 1),
          [blue, mint, gold, rose, purple, white][a],
        );
      }
    } else if (id === "billboard") {
      for (let i = 0; i < 2; i++) {
        c.save();
        c.translate(127 + i * 224, 195);
        c.scale(i ? 1 : max(0.02, cos(p * PI * 0.5)), 1);
        tree(0, 0, 147, mint);
        c.restore();
      }
      label(127, 230, "固定");
      label(351, 230, "面向镜头");
    } else if (id === "shockwave") {
      layer(1 - u * 0.84, () => {
        ring(240, 130, 10 + u * 139, mint, 2 + 31 * p);
        ring(240, 130, 9 + u * 118, blue);
      });
      spark(240, 130, 22 * (1 - u), white);
    } else if (id === "afterimage") {
      const n = round(7 * p);
      for (let j = n; j >= 0; j--)
        layer(1 - j / (n + 1), () =>
          crystal(
            291 + k * 77 - j * 34,
            121 + sin(t - j * 0.21) * 39,
            0.38,
            t,
            true,
          ),
        );
    } else if (id === "impact") {
      crystal(240, 130, 1.24);
      layer(p, () => {
        box(0, 0, 480, 260, white);
        poly([240, 30, 297, 106, 240, 227, 183, 106], ink);
      });
    } else third();
  }
  function third() {
    if (id === "impulse") {
      for (let i = 1; i <= 2; i++) {
        const y = i * 93 - 9;
        line(67, y, 414, y, light, 2);
        ball(67 + (337 * u * p) / i, y, 16 * i, i === 1 ? mint : gold);
        label(58, y - 35, i + " m");
      }
    } else if (id === "drag") {
      line(40, 130, 440, 130, light, 2);
      ball(
        40 + (397 * (1 - exp(-u * (0.01 + 5 * p)))) / (0.01 + 5 * p),
        130,
        23,
      );
    } else if (id === "spring") {
      let x = 255 + 147 * cos(u * 16) * exp(-6 * p * u),
        pts = [35, 130];
      for (let j = 1; j < 30; j++)
        pts.push(35 + (j * (x - 35)) / 30, j % 2 ? 114 : 146);
      poly([...pts, x, 130], null, white, 2);
      ball(x, 130, 23, gold);
    } else if (id === "hinge") {
      let x = 167 + 136 * cos(-p * 1.57),
        y = 190 + 136 * sin(-p * 1.57);
      line(167, 190, 303, 190, light, 12);
      rod(167, 190, x, y, gold, 15);
      ring(167, 190, 136, light);
    } else if (id === "ccd") {
      let step = 21 + 118 * p;
      for (let y of [84, 179]) {
        box(230, y - 32, 7, 64, purple);
        line(31, y, 445, y, light);
        for (let x = 33; x < 464; x += step) {
          if (y > 100 && x >= 221) {
            ball(221, y, 9, gold);
            break;
          }
          dot(x, y, 9, blue);
          if (abs(x - 233) < 12) break;
        }
      }
      label(240, 33, "离散采样");
      label(240, 241, "连续扫掠");
    } else if (id === "layers") {
      const a = min(2, floor(p * 3)),
        colors = [gold, mint, rose];
      colors.forEach((col, i) => box(159 + i * 99, 67, 16, 124, col));
      line(42, 130, 146 + a * 99, 130, colors[a], 4);
      ball(146 + a * 99, 130, 14, colors[a]);
    } else if (id === "sweep") {
      const r = 8 + p * 56,
        x = r <= 36 ? 409 : 240 - sqrt(r * r - 36 * 36);
      box(240, 0, 29, 94, purple);
      box(240, 166, 29, 94, purple);
      box(46, 130 - r, x - 46, r * 2, "#62e1ff33");
      line(46, 130, 435, 130, white);
      ball(x, 130, r);
    } else if (id === "slope") {
      poly([92, 211, 341, 59, 341, 211], ink, p >= 0.35 ? mint : rose, 4);
      line(
        92,
        211,
        92 + 180 * cos((p * PI) / 2),
        211 - 180 * sin((p * PI) / 2),
        gold,
        3,
      );
      label(242, 237, "上限 " + round(p * 90) + "°   /   斜坡 31°");
    } else if (id === "step") {
      box(237, 132, 243, 82, purple);
      line(0, 214, 480, 214, white, 2);
      const x = 46 + 388 * u;
      ball(p >= 0.55 ? x : min(x, 221), x > 220 && p >= 0.55 ? 116 : 198, 16);
      line(182, 214, 182, 214 - p * 150, gold, 6);
    } else if (id === "jump") {
      const f = (q) => {
        let d = 0.04 + p * 0.46;
        return 217 - 461 * q * (1 - q) + max(0, q - d) * 345 * (1 - 2 * d);
      };
      for (let j = 0; j < 100; j++)
        if (f(j / 100) < 219) dot(40 + j * 4, f(j / 100), 2, blue);
      line(0, 233, 480, 233, white);
      ball(40 + 400 * u, min(217, f(u)), 16, gold);
    } else if (has("instance", "draw")) {
      let batch =
        id === "instance" ? 1 + round(p * 19) : 40 / (1 + round(p * 9));
      for (let j = 0; j < 40; j++) {
        let col = "hsl(" + ((floor(j / batch) * 53 + 155) % 360) + ",80%,69%)";
        tree(51 + (j % 10) * 42, 76 + floor(j / 10) * 43, 40, col);
      }
      label(240, 247, Math.ceil(40 / batch) + " 次提交");
    } else if (id === "overdraw") {
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 2 + 24 * p; i++)
        dot(96 + rand(i) * 290, 74 + rand(i + 7) * 115, 59, "#21428656");
    } else if (has("occlusion", "vision")) {
      const w = 12 + p * 106;
      poly(
        [240, 224, 240 - w * 2, -3, 240 + w * 2, -3],
        id === "vision" ? "#76ddff45" : "#06081999",
      );
      for (let j = 0; j < 44; j++) {
        let x = 34 + rand(j) * 417,
          y = 28 + rand(j + 6) * 133;
        let inside = abs(x - 240) < (w * 2 * (224 - y)) / 227;
        dot(
          x,
          y,
          5,
          (id === "vision" ? inside : !inside || y > 111) ? mint : "#625d8f",
        );
      }
      if (id === "occlusion") line(240 - w, 111, 240 + w, 111, purple, 8);
      ball(240, 224, 12, gold);
    } else if (id === "stream") {
      const x = 79 + u * 343,
        y = 129;
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 7; j++) {
          let X = i * 40 + 20,
            Y = j * 40 + 20;
          if (Math.hypot(x - X, y - Y) < 43 + p * 163) {
            box(X - 19, Y - 19, 38, 38, "#404586");
            tree(X, Y + 13, 28, mint);
          }
        }
      ball(x, y, 10, gold);
    } else if (id === "budget") {
      for (let i = 0; i < 25; i++) {
        let h = 27 + rand(i) * 74 + p * 103;
        box(46 + 16 * i, 233 - h, 12, h, h > 117 ? rose : mint);
      }
      c.setLineDash([4, 6]);
      line(26, 116, 459, 116, white, 2);
      label(103, 24, "16.7 ms");
    } else if (id === "tick") {
      for (let y of [92, 173]) {
        let n = y < 100 ? 16 : 4 + round(p * 30);
        line(38, y, 442, y, light);
        for (let j = 0; j <= n; j++)
          line(
            38 + (404 * j) / n,
            y - 16,
            38 + (404 * j) / n,
            y + 16,
            y < 100 ? white : mint,
            3,
          );
      }
      label(240, 42, "渲染");
      label(240, 230, "物理更新");
    } else if (id === "patrol") {
      let points = [62, 197, 236, 164 - p * 130, 420, 197, 62, 197],
        n = floor(u * 3) * 2,
        v = (u * 3) % 1;
      poly(points, null, blue, 3);
      for (let j = 0; j < 6; j += 2) dot(points[j], points[j + 1], 8, blue);
      ball(
        mix(points[n], points[n + 2], v),
        mix(points[n + 1], points[n + 3], v),
        14,
        gold,
      );
    } else if (id === "steer") {
      for (let i = 0; i < 7; i++)
        for (let a of [-1, 1]) {
          const q = (u + i * 0.14) % 1;
          ball(
            240 + a * (q - 0.5) * 455,
            130 + a * p * 68 * sin(q * PI) ** 3,
            11,
            a === 1 ? gold : blue,
          );
        }
    } else ui();
  }
  function ui() {
    if (has("anchor", "safe", "nine", "progress", "tooltip")) {
      let w = id === "anchor" || id === "nine" ? 148 + 254 * p : 385,
        x = (480 - w) / 2;
      box(x, 48, w, 173, ink);
      c.strokeStyle = purple;
      c.lineWidth = 3;
      c.strokeRect(x, 48, w, 173);
      if (id === "anchor") {
        box(x + w - 55, 62, 41, 31, blue);
        line(x + w - 9, 57, x + w - 9, 209, light);
      }
      if (id === "safe") {
        box(176, 46, 128, 42, "#060615");
        label(240, 67 + p * 88, "界面标题", gold, 20);
        line(x, 48 + p * 88, x + w, 48 + p * 88, blue);
      }
      if (id === "nine") {
        for (let X of [x + 22, x + w - 22])
          for (let Y of [70, 199]) {
            line(X, 48, X, 221, light);
            line(x, Y, x + w, Y, light);
            spark(X, Y, 10, gold);
          }
        label(240, 138, "提示框");
      }
      if (id === "progress") {
        box(82, 118, 316, 24, "#424364");
        box(82, 118, 316 * p, 24, grad(82, 0, 398, 0, blue, mint));
        label(240, 98, round(100 * p) + "%");
      }
      if (id === "tooltip") {
        let X = 70 + p * 340,
          a = X > 300 ? X - 124 : X + 13;
        box(a, 92, 105, 41, purple);
        label(a + 52, 118, "拾取水晶", ink);
        spark(X, 137, 11, gold);
      }
    } else if (id === "doppler") {
      for (let j = 0; j < 10; j++)
        ring(291 - j * 13 * p, 130, 16 + j * 17, blue);
      ball(291, 130, 12, gold);
    } else if (has("reverb", "echo", "duck", "lowpass")) {
      for (let j = 0; j < 155; j++) {
        const a = j / 155,
          X = 44 + j * 2.53,
          d = 0.12 + p * 0.29;
        if (id === "duck") {
          const on = a > 0.29 && a < 0.74;
          box(X, 86 - (on ? rand(j) * 59 : 2), 2, on ? rand(j) * 59 : 2, gold);
          box(X, 204 - 71 * (on ? 1 - p : 1), 2, 71 * (on ? 1 - p : 1), blue);
        } else if (id === "lowpass") {
          let h =
            (135 * (0.45 + 0.55 * rand(j))) / sqrt(1 + (a / (0.05 + p)) ** 6);
          box(X, 203 - h, 2, h, mint);
        } else {
          const h =
            98 *
            (0.23 + 0.77 * rand(j)) *
            (id === "reverb"
              ? exp(-a / (0.04 + p * 0.55))
              : exp(-a * 1.8) * exp(-(a % d) * 49));
          line(X, 130 - h, X, 130 + h, blue, 2);
        }
      }
      label(
        240,
        239,
        id === "lowpass" ? "低频                  高频" : "时间 →",
        white,
        14,
      );
    } else if (id === "caustics") {
      box(0, 0, 480, 260, grad(0, 0, 0, 260, "#0b2e4d", "#15547a", "#0d354f"));
      for (let i = 0; i < 6; i++)
        box(28 + i * 76, 152, 64, 88, "#133d5c");
      c.save();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.14 + 0.86 * p;
      for (let j = 0; j < 11; j++) {
        const pts = [];
        for (let x = 0; x <= 480; x += 16) {
          const y =
            26 +
            j * 22 +
            sin(x * 0.032 + t * 2.2 + j * 1.1) * 14 +
            cos(x * 0.019 - t * 1.6 + j) * 9;
          pts.push(x, y);
        }
        poly(pts, null, j % 2 ? mint : blue, 2.2);
      }
      for (let i = 0; i < 16; i++) {
        const cx = ((i * 53 + t * 34) % 480);
        const cy = 62 + ((i * 39) % 160) + sin(t * 2 + i) * 10;
        glow(cx, cy, 24, "#9ef8ff", 0.45 * p);
      }
      c.restore();
    } else if (id === "contactshadow") {
      box(0, 178, 480, 82, "#2c3159");
      glow(88, 52, 46, gold, 0.8);
      dot(88, 52, 12, "#fff5ca");
      ellipse(286, 189, 76, 11, "#0b0d24aa");
      if (p > 0.01) {
        c.save();
        c.globalAlpha = 0.92;
        poly(
          [202, 186, 250 + 54 * p, 186, 242 + 64 * p, 196, 198, 196],
          "#050614",
        );
        c.restore();
      }
      box(196, 108, 68, 78, grad(196, 108, 264, 186, "#eef2ff", "#8892c9"));
      label(240, 236, p < 0.2 ? "阴影偏移留下亮缝" : "接触阴影补齐缝隙", white, 14);
    } else if (id === "blobshadow") {
      box(0, 196, 480, 64, "#242852");
      const h = 18 + 112 * p;
      const r = 46 - 24 * p;
      const alpha = 0.78 - 0.52 * p;
      c.save();
      c.globalAlpha = alpha;
      ellipse(240, 212, r, r * 0.28, "#050615");
      c.restore();
      c.setLineDash([4, 4]);
      line(240, 206 - h, 240, 212, "#ffffff44", 1.5);
      c.setLineDash([]);
      ball(240, 182 - h, 24, mint);
    } else if (id === "threepoint") {
      const fill = min(1, p * 2);
      const back = max(0, (p - 0.5) * 2);
      dot(92, 62, 11, gold);
      glow(92, 62, 34, gold, 0.7);
      label(92, 36, "主光", gold, 13);
      dot(392, 148, 9, blue);
      glow(392, 148, 30, blue, 0.15 + 0.65 * fill);
      label(392, 124, "辅光", fill > 0.1 ? blue : "#ffffff44", 13);
      dot(336, 46, 9, mint);
      glow(336, 46, 30, mint, 0.1 + 0.85 * back);
      label(336, 26, "背光", back > 0.1 ? mint : "#ffffff44", 13);
      dot(240, 142, 62, "#191c3a");
      glow(214, 116, 68, gold, 0.75);
      glow(276, 152, 60, blue, 0.55 * fill);
      if (back > 0.02) {
        c.beginPath();
        c.arc(240, 142, 62, -1.3, 0.25);
        c.strokeStyle = mint;
        c.lineWidth = 5 * back;
        c.stroke();
      }
      ring(240, 142, 62, "#ffffff22", 1.5);
    } else if (id === "lightshaft") {
      box(0, 0, 480, 260, grad(0, 0, 0, 260, "#231e54", "#6e4e8e", "#d4858c"));
      const sx = 152,
        sy = 72;
      glow(sx, sy, 92, "#ffeaa3", 0.9);
      dot(sx, sy, 18, "#fff9dc");
      c.save();
      c.globalCompositeOperation = "lighter";
      const len = 40 + 290 * p;
      for (let i = 0; i < 9; i++) {
        const ang = -0.25 + i * 0.23;
        const w = 0.055;
        poly(
          [
            sx,
            sy,
            sx + cos(ang - w) * len,
            sy + sin(ang - w) * len,
            sx + cos(ang + w) * len,
            sy + sin(ang + w) * len,
          ],
          grad(sx, sy, sx + cos(ang) * len, sy + sin(ang) * len, "#fff2b5aa", "#ffbe5c00"),
        );
      }
      c.restore();
      for (let i = 0; i < 6; i++)
        box(76 + i * 68, 122 + (i % 2) * 18, 22, 138, "#141432");
    } else if (id === "lightmask") {
      box(56, 36, 368, 188, "#25294e");
      for (let x = 56; x <= 424; x += 46) line(x, 36, x, 224, "#ffffff14");
      label(358, 66, "背景 · 通道 2", "#ffffff77", 13);
      glow(114, 52, 40, gold, 0.3 + 0.7 * p);
      dot(114, 52, 10, gold);
      label(114, 28, "专属光 · 通道 1", gold, 13);
      ball(222, 146, 52, "#464d84");
      glow(204, 128, 62, gold, p * 0.95);
      label(222, 220, "主角 · 通道 1", mint, 13);
    } else if (id === "emissivegi") {
      box(0, 190, 480, 70, "#1d2042");
      box(262, 72, 78, 118, "#2d325e");
      glow(252, 136, 128, blue, p * 0.85);
      ellipse(190, 206, 132, 24, "rgba(85,222,255," + 0.55 * p + ")");
      box(78, 76, 36, 102, "#12213d");
      box(84, 82, 24, 90, blue);
      glow(96, 127, 46, blue, 0.65);
      label(240, 242, p < 0.15 ? "仅自身发光" : "发光面照亮周围石柱与地面", white, 14);
    } else if (id === "smear") {
      const cycle = (t * 1.45) % 1;
      const ang = -2.3 + cycle * 2.9;
      const ox = 205,
        oy = 178,
        L = 118;
      const spread = 0.08 + p * 1.25;
      const pts = [ox, oy];
      for (let i = 0; i <= 12; i++) {
        const a = ang - (spread * i) / 12;
        pts.push(ox + cos(a) * L, oy + sin(a) * L);
      }
      poly(pts, "rgba(85,222,255," + (0.15 + 0.55 * p) + ")", mint, 1.5);
      line(ox, oy, ox + cos(ang) * L, oy + sin(ang) * L, white, 7);
      dot(ox, oy, 10, gold);
    } else if (id === "stepped") {
      const cyc = (t * 0.52) % 1;
      const steps = max(2, round(24 - 20 * p));
      const q = floor(cyc * steps) / steps;
      line(68, 86, 412, 86, "#ffffff33", 2);
      line(68, 174, 412, 174, "#ffffff33", 2);
      for (let i = 0; i <= steps; i++) {
        const tx = 68 + (344 * i) / steps;
        line(tx, 166, tx, 182, "#70ffce66", 1.5);
      }
      ball(68 + 344 * cyc, 86, 16, blue);
      ball(68 + 344 * q, 174, 16, gold);
      label(240, 56, "连续平滑插值", blue, 13);
      label(240, 224, "抽帧量化 · " + steps + " 步", gold, 13);
    } else if (id === "ikblend") {
      const ax = 122,
        ay = 186,
        L = 96;
      const fk1 = -0.95,
        fk2 = -0.35;
      const fbx = ax + cos(fk1) * L,
        fby = ay + sin(fk1) * L;
      const fcx = fbx + cos(fk2) * L,
        fcy = fby + sin(fk2) * L;
      const tx = 304,
        ty = 112;
      const dx = tx - ax,
        dy = ty - ay,
        d = min(2 * L - 1, Math.hypot(dx, dy));
      const baseA = Math.atan2(dy, dx);
      const off = Math.acos(max(-1, min(1, d / (2 * L))));
      const ibx = ax + cos(baseA + off) * L,
        iby = ay + sin(baseA + off) * L;
      const bx = mix(fbx, ibx, p),
        by = mix(fby, iby, p);
      const cx = mix(fcx, tx, p),
        cy = mix(fcy, ty, p);
      c.setLineDash([5, 5]);
      line(ax, ay, fbx, fby, "#ae94ff88", 4);
      line(fbx, fby, fcx, fcy, "#ae94ff88", 4);
      c.setLineDash([]);
      rod(ax, ay, bx, by, blue, 9);
      rod(bx, by, cx, cy, mint, 9);
      spark(tx, ty, 11, gold);
      label(240, 238, "IK 权重 " + round(p * 100) + "%", white, 14);
    } else if (id === "turninplace") {
      const cx = 240,
        cy = 132;
      const look = (p - 0.5) * 2.9;
      const thresh = 0.78;
      const body = abs(look) > thresh ? look * 0.82 : 0;
      c.beginPath();
      c.arc(cx, cy, 78, -PI / 2 - thresh, -PI / 2 + thresh);
      c.strokeStyle = abs(look) > thresh ? mint : "#ffffff44";
      c.lineWidth = 3;
      c.stroke();
      const la = -PI / 2 + look,
        ba = -PI / 2 + body;
      line(cx, cy, cx + cos(la) * 86, cy + sin(la) * 86, gold, 2.5);
      c.save();
      c.translate(cx, cy);
      c.rotate(body);
      box(-32, -12, 64, 24, "#5360aa");
      ellipse(-16, 18, 10, 6, mint);
      ellipse(16, 18, 10, 6, mint);
      c.restore();
      dot(cx + cos(la) * 14, cy + sin(la) * 14, 14, white);
      label(
        240,
        238,
        abs(look) > thresh ? "超过阈值 · 迈脚原地转身" : "阈值内 · 仅转头看",
        abs(look) > thresh ? mint : white,
        14,
      );
    } else if (id === "aimoffset") {
      const ox = 158,
        oy = 148;
      const ty = 212 - p * 168,
        tx = 378;
      const ang = Math.atan2(ty - oy, tx - ox);
      line(ox, 214, ox - 14, 152, "#6c74aa", 9);
      line(ox, 214, ox + 14, 152, "#6c74aa", 9);
      rod(ox, 152, ox + cos(ang) * 58, oy + sin(ang) * 58, blue, 8);
      dot(ox, 128, 13, white);
      c.setLineDash([5, 5]);
      line(ox + cos(ang) * 58, oy + sin(ang) * 58, tx, ty, gold, 2);
      c.setLineDash([]);
      ring(tx, ty, 13, rose, 2.5);
      dot(tx, ty, 3, gold);
    } else if (id === "lean") {
      const x = 240 + sin(t * 2.4) * 124;
      const vx = cos(t * 2.4);
      const tilt = vx * (0.06 + 0.52 * p);
      box(0, 206, 480, 54, "#242852");
      c.save();
      c.translate(x, 206);
      c.rotate(tilt);
      rod(0, 0, 0, -68, blue, 10);
      dot(0, -84, 14, gold);
      c.restore();
      line(x, 206, x, 108, "#ffffff33", 1.5);
    } else if (id === "cancel") {
      const x0 = 56,
        w = 368,
        y = 104,
        h = 34;
      const wStart = w * 0.22,
        wActive = w * 0.24,
        wRec = w * 0.54;
      const cancelW = wRec * (0.14 + 0.72 * p);
      box(x0, y, wStart, h, gold);
      box(x0 + wStart, y, wActive, h, rose);
      box(x0 + wStart + wActive, y, wRec, h, purple);
      box(x0 + w - cancelW, y, cancelW, h, mint);
      const cur = ((t * 0.55) % 1) * w;
      const cancelAt = w - cancelW;
      line(x0 + cur, y - 16, x0 + cur, y + h + 16, white, 3);
      if (cur >= cancelAt) {
        poly(
          [x0 + cancelAt, y + h, x0 + cancelAt + 36, y + h + 46, x0 + cur + 18, y + h + 46],
          null,
          mint,
          3,
        );
        label(x0 + cancelAt + 56, y + h + 66, "提前切入闪避", mint, 13);
      }
      label(x0 + wStart / 2, y - 12, "前摇", gold, 12);
      label(x0 + wStart + wActive / 2, y - 12, "判定", rose, 12);
      label(x0 + w - cancelW / 2, y - 12, "可取消", mint, 12);
    } else throw Error(id);
  }
}
