// Kinematics, material samples, gameplay and world-space diagrams.
function more(
  { c, grad, box, ellipse, dot, glow, poly, line, label, rand, spark },
  id,
  t,
  p,
) {
  const { sin, cos, PI, sqrt, abs, min, max, pow, hypot } = Math,
    tau = PI * 2;
  const blue = "#77e5ff",
    mint = "#70ffdb",
    gold = "#ffca64",
    lilac = "#bb97ff",
    white = "#edeaff";
  const has = (...a) => a.includes(id),
    pulse = (sin(t * 1.75) + 1) / 2,
    u = (t * 0.34 + 0.22) % 1;
  const ring = (x, y, r, color, w = 1) => {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  };
  function grid() {
    for (let x = 0; x < 480; x += 24) line(x, 0, x, 260, "#ffffff0e");
    for (let y = 0; y < 260; y += 24) line(0, y, 480, y, "#ffffff0e");
  }
  function ball(x, y, r, color = blue) {
    glow(x, y, r * 1.65, color, 0.35);
    dot(x, y, r, grad(x, y - r, x + r * 0.25, y + r, "#fff", color, "#494290"));
  }
  function bone(a, b, color = blue) {
    const [x, y] = a,
      [X, Y] = b,
      d = hypot(x - X, y - Y) || 1;
    const m = x * 0.73 + X * 0.27,
      n = y * 0.73 + Y * 0.27,
      v = (X - x) * 0.13,
      w = (Y - y) * 0.13;
    poly(
      [x, y, m + w, n - v, X, Y, m - w, n + v],
      grad(x, y, X, Y, color, "#6556bb"),
      color,
      1.5,
    );
    line(m + w, n - v, X, Y, white, 1);
    line(x, y, X, Y, "#ffffff77");
    for (const [a, b] of [
      [x, y],
      [X, Y],
    ]) {
      dot(a, b, 5, color);
      dot(a, b, 2, "#243564");
    }
  }
  grid();
  if (has("bone", "blend", "root")) {
    glow(230, 114, 196, "#17628a", 0.75);
    for (let i = -6; i < 7; i++)
      line(
        240 + i * 45 - ((t * 55) % 45),
        223,
        240 + i * 65 - ((t * 55) % 45),
        260,
        "#87dbff4a",
      );
    line(0, 225, 480, 225, "#91dbfa59");
    const x = id === "root" ? 65 + u * 336 * p : 235,
      run = id === "blend" ? p : 0.77;
    const h = 134 + 4 * sin(t * 7),
      s = [x + 9 + run * 10, h - 63],
      hip = [x, h],
      step = sin(t * 3.5 + 0.5) * (0.35 + run * 0.58);
    for (let side of [-1, 1]) {
      const k = side * step,
        color = side === 1 ? blue : lilac;
      const knee = [x + k * 32 + 10, h + sqrt(2304 - pow(k * 32 + 10, 2))],
        foot = [x + k * 66 - 12, 216 - 33 * max(0, -k)];
      bone(hip, knee, color);
      bone(knee, foot, color);
      bone(foot, [foot[0] + 19, foot[1] + 6], color);
      const a =
        id === "bone" && side === 1 ? p * 2.6 - 1.3 + sin(t) * 0.26 : -k * 1.25;
      const elbow = [s[0] + sin(a) * 44, s[1] + cos(a) * 44],
        wrist = [elbow[0] + cos(a) * 40, elbow[1] - sin(a) * 40];
      bone(s, elbow, color);
      bone(elbow, wrist, color);
    }
    bone(hip, [x + 6, h - 28]);
    bone([x + 6, h - 28], s);
    bone(s, [s[0] + 5, h - 82]);
    ring(s[0] + 7, h - 98, 15, blue, 3);
    if (id === "bone") {
      ring(...s, 24, gold);
      line(s[0] + 21, s[1] - 12, 339, 38, gold);
      label(368, 42, "肩关节", gold, 13);
    }
    if (id === "root") {
      line(65, 235, 401, 235, gold);
      dot(65 + u * 336, 235, 6, gold);
    }
  } else if (has("ik", "fk", "skin")) {
    const a = [104, 101],
      len = 126,
      x = 54 + p * 247,
      y = sin(t * 1.5) * 55,
      r = min(252, hypot(x, y));
    const theta =
      id === "ik"
        ? Math.atan2(y, x) + Math.acos(r / 252)
        : 0.69 + 0.21 * sin(t);
    const b = [104 + len * cos(theta), 101 + len * sin(theta)],
      beta =
        id === "ik"
          ? Math.atan2(y, x) - Math.acos(r / 252)
          : theta - (id === "fk" ? p * 2.5 : 1.49);
    const d = [b[0] + len * cos(beta), b[1] + len * sin(beta)];
    if (id === "skin") {
      for (let i = -126; i <= 126; i += 6) {
        const q = min(1, max(0, 0.5 + i / (3 + 120 * p))),
          dx = cos(theta) * (1 - q) + cos(beta) * q,
          dy = sin(theta) * (1 - q) + sin(beta) * q;
        line(
          b[0] + i * dx - 28 * dy,
          b[1] + i * dy + 28 * dx,
          b[0] + i * dx + 28 * dy,
          b[1] + i * dy - 28 * dx,
          "rgb(" + roundColor(80 + 160 * q) + ",146,242)",
          4,
        );
      }
    }
    bone(a, b);
    bone(b, d, mint);
    if (id === "ik") {
      c.save();
      c.setLineDash([5, 5]);
      ring(104, 101, 252, "#77e5ff40", 1.5);
      c.restore();
      line(...d, 104 + x, 101 + y, gold);
      ring(104 + x, 101 + y, 13, gold, 3);
      spark(104 + x, 101 + y, 6, gold);
    }
    if (id === "fk") ring(...b, len, "#ffffff4a");
  } else if (id === "morph") {
    ball(240, 130, 97, lilac);
    for (let x of [202, 278]) {
      ellipse(x, 112, 8, 13 - 6 * p, "#281d4b");
      glow(x, 150 - p * 12, 23, "#f8438c", p);
    }
    c.beginPath();
    c.moveTo(196, 171 - p * 26);
    c.quadraticCurveTo(240, 169 + p * 42, 284, 171 - p * 26);
    c.strokeStyle = "#362252";
    c.lineWidth = 5;
    c.stroke();
  } else if (id === "key") {
    const f = (q) => 191 - 4 * q * (1 - q) * 147 * p;
    for (let i = 0; i < 80; i++) dot(50 + i * 4.75, f(i / 80), 1.5, lilac);
    for (let i of [0, 0.5, 1]) spark(50 + i * 380, f(i), 11, gold);
    ball(50 + 380 * u, f(u), 15);
  } else if (
    has("metal", "rough", "rim", "normal", "uv", "shader", "lod", "mesh")
  ) {
    const x = 240,
      y = 128,
      r = id === "lod" ? 106 - 69 * p : 96;
    ellipse(x, 232, 96, 11, "#00000042");
    glow(x, y, 156, "#806aff", 0.46);
    if (has("lod", "mesh")) {
      let n =
        id === "lod"
          ? [32, 16, 8, 5][min(3, Math.floor(p * 4))]
          : 4 + Math.round(p * 20);
      const pos = (a, b) => [
        x + r * cos(b) * sin(a + t * 0.37),
        y + r * sin(b),
      ];
      for (let j = 0; j < n / 2; j++)
        for (let i = 0; i < n; i++) {
          let a = (i * tau) / n,
            b = (j * tau) / n - PI / 2;
          if (cos(a + t * 0.37) < 0) continue;
          poly(
            [
              ...pos(a, b),
              ...pos(a + tau / n, b),
              ...pos(a + tau / n, min(PI / 2, b + tau / n)),
              ...pos(a, min(PI / 2, b + tau / n)),
            ],
            "#3b4892",
            blue,
          );
          line(
            ...pos(a, b),
            ...pos(a + tau / n, min(PI / 2, b + tau / n)),
            blue,
          );
        }
    } else if (has("uv", "shader")) {
      c.save();
      poly([90, 46, 390, 46, 419, 215, 61, 215], lilac);
      c.clip();
      if (id === "uv") {
        const w = 78 - 63 * p;
        for (let i = 0; i < 33; i++)
          for (let j = 0; j < 6; j++)
            if ((i + j) % 2) box(50 + i * w, 46 + j * 30, w, 30, "#4a3c98");
      } else
        for (let i = 60; i <= 420; i++)
          box(
            i,
            0,
            1.2,
            260,
            "hsl(" +
              (210 + 65 * sin(i * (0.02 + 0.21 * p) + t * 2)) +
              ",85%,68%)",
          );
      c.restore();
    } else {
      let X = 211 + sin(t) * 32;
      ball(x, y, r, id === "metal" ? "#ff9d56" : "#928de9");
      c.save();
      dot(x, y, r, "#12164255");
      c.clip();
      if (id === "metal") {
        c.globalAlpha = p;
        box(
          142,
          30,
          196,
          196,
          grad(
            0,
            30,
            0,
            225,
            "#7c3718",
            "#ffc277",
            "#ffe3b2",
            "#492016",
            "#160f16",
            "#fa9749",
            "#6a351f",
          ),
        );
        c.globalAlpha = 1;
      }
      let k = id === "rough" ? p : 0.23;
      glow(X, 83, 18 + k * 91, "#ffffff", 1 - k * 0.53);
      if (id === "rim") {
        for (let i = 0; i < 45 * p; i++)
          ring(x, y, 96 - i, "rgba(76,249,255," + (1 - i / (45 * p)) + ")", 2);
      }
      if (id === "normal")
        for (let i = 0; i < 9; i++)
          for (let j = 0; j < 9; j++) {
            const a = 154 + i * 22,
              b = 37 + j * 22;
            dot(
              a,
              b,
              9,
              grad(
                a - 9 * cos(t),
                b - 9 * sin(t),
                a + 9 * cos(t),
                b + 9 * sin(t),
                "rgba(9,13,60," + p + ")",
                "#5651bc00",
                "rgba(255,255,255," + p + ")",
              ),
            );
          }
      c.restore();
    }
  } else if (has("hitstop", "flash", "collider")) {
    const hold = id === "hitstop" ? 0.52 * p : 0,
      k = (2 * max(0, abs(u - 0.5) - hold * 0.5)) / (1 - hold);
    const edge = 365 - (id === "collider" ? 105 * p : 0);
    box(365, 40, 28, 180, lilac);
    box(edge, 40, 365 - edge, 180, "#67ffdb40");
    line(edge, 40, edge, 220, mint, 2);
    let x = edge - 24 - k * (edge - 84);
    ball(x, 130, 24, lilac);
    if (id === "flash") {
      c.globalAlpha = p * max(0, 1 - k * 4);
      dot(x, 130, 24, "#fff");
      c.globalAlpha = 1;
    }
    if (k < 0.12) {
      spark(edge, 130, 18, gold);
      for (let i = -2; i <= 2; i++)
        line(edge - 2, 130 + i * 7, edge - 24 - abs(i) * 4, 130 + i * 16, "#ffd36c88", 2);
    }
    if (id === "hitstop") {
      const cells = 12,
        w = 30,
        startX = 60;
      for (let i = 0; i < cells; i++) {
        const f = (i + 0.5) / cells,
          frozen = abs(f - 0.5) <= hold * 0.5;
        box(
          startX + i * w,
          217,
          w - 4,
          16,
          frozen ? "#ffd36ccc" : "#3a4575",
        );
      }
      dot(startX + u * cells * w, 225, 6, white);
    }
  } else if (has("squash", "rigid", "bounce")) {
    line(0, 212, 480, 212, white, 2);
    let q = (u * 2) % 1,
      y = 190 - 150 * (1 - pow(q * 2 - 1, 2));
    if (id === "rigid") y = min(190, 41 + u * u * (178 + p * 810));
    if (id === "bounce") {
      const d = (u - 0.4) / 0.29;
      y =
        u < 0.4
          ? 40 + 150 * pow(u / 0.4, 2)
          : 190 - 150 * max(0, d * (2 * p - d));
    }
    const k =
      id === "squash"
        ? 1 + p * (0.7 * Math.exp(-min(q, 1 - q) * 35) - 0.24 * abs(q * 2 - 1))
        : 1;
    ellipse(240, 213, 47, 6, "#00000060");
    ellipse(
      240,
      y + 22 - 22 / k,
      22 * k,
      22 / k,
      grad(0, y - 24, 0, y + 27, white, blue, lilac),
    );
  } else if (has("ease", "slow")) {
    line(60, 85, 420, 85, "#ffffff33", 2);
    line(60, 175, 420, 175, "#ffffff33", 2);
    ball(60 + 360 * u, 85, 15, white);
    ball(
      60 +
        360 *
          (id === "ease"
            ? u + p * (u * u * (3 - 2 * u) - u)
            : ((t * 0.34 + 0.22) * (1 - 0.84 * p)) % 1),
      175,
      15,
      mint,
    );
  } else if (id === "friction") {
    const v = min(u, 0.5 / (p + 0.01)),
      x = 42 + 382 * (v - (p + 0.01) * v * v);
    line(0, 180, 480, 180, blue, 4);
    box(x, 139, 41, 40, gold);
    line(42, 202, x + 20, 202, white, 2);
  } else if (id === "trigger") {
    let x = 40 + 400 * u,
      w = 21 + p * 119,
      lit = abs(x - 240) < w + 15;
    box(240 - w, 50, w * 2, 151, lit ? "#76ffdc45" : "#ffffff15");
    poly([196, 201, 196, 69, 284, 69, 284, 201], null, lit ? mint : lilac, 7);
    if (lit) glow(240, 119, 103, mint, 0.55);
    ball(x, 186, 15, gold);
  } else if (id === "ray") {
    const a = (p - 0.5) * 1.88 + sin(t) * 0.08,
      dx = cos(a),
      dy = sin(a);
    let r = 370;
    for (const [x, y, R] of [
      [238, 82, 45],
      [330, 176, 52],
      [406, 50, 24],
    ]) {
      dot(x, y, R, "#7761bb");
      const D = (x - 50) * dx + (y - 130) * dy,
        L = (x - 50) * dy - (y - 130) * dx;
      if (abs(L) < R) r = min(r, D - sqrt(R * R - L * L));
    }
    line(50, 130, 50 + r * dx, 130 + r * dy, gold, 3);
    dot(50, 130, 9, white);
    spark(50 + r * dx, 130 + r * dy, 12, gold);
  } else if (has("coyote", "buffer")) {
    const late = id === "coyote",
      h = late ? 0.48 : 0.6,
      dt = u - h;
    box(0, 151, late ? 201 : 480, 58, "#554a91");
    box(0, 151, late ? 201 : 480, 5, mint);
    // Dashed fallback path showing missed jump without grace/buffer window.
    c.save();
    c.setLineDash([4, 4]);
    const missPts = [];
    for (let s = 0; s <= 24; s++) {
      const q = s / 24,
        my =
          136 +
          (late ? max(0, q - 0.4) ** 2 * 970 : -(max(0, 0.6 - q) ** 2) * 321);
      missPts.push(41 + 400 * q, min(215, my));
    }
    poly(missPts, null, "#ff667f80", 2);
    c.restore();
    let Y =
      136 + (late ? max(0, u - 0.4) ** 2 * 970 : -(max(0, 0.6 - u) ** 2) * 321);
    if (dt >= 0 && p >= 0.4)
      Y =
        (late ? 142 : 136) -
        max(0, dt * (0.42 - dt) * 1910) +
        (late ? max(0, dt - 0.42) * 770 : 0);
    ball(41 + 400 * u, Y, 15);
    line(41, 224, 441, 224, "#aaa2dd", 3);
    line(late ? 201 : 249, 224, (late ? 201 : 249) + p * 80, 224, mint, 6);
    spark(late ? 233 : 249, 224, 8, gold);
    dot(41 + 400 * u, 224, 5, white);
    label(
      240,
      30,
      "金色按键 · 绿条窗口 " + Math.round(p * 220) + " ms · 虚线为未触发",
      gold,
      13,
    );
  } else world();
  function world() {
    if (id === "transform") {
      ring(240, 130, 94, "#ffffff55");
      let a = p * tau;
      line(240, 130, 240 + 94 * cos(a), 130 + 94 * sin(a), white, 2);
      ball(240, 130, 19);
      c.save();
      c.translate(240, 130);
      c.rotate(a);
      box(82, -12, 24, 24, gold);
      c.restore();
    } else if (id === "prefab") {
      for (let x of [105, 240, 375]) {
        box(x - 43, 120, 86, 75, lilac);
        poly([x - 56, 120, x, 105 - 69 * p, x + 56, 120], blue);
        box(x - 12, 150, 24, 45, "#2f3069");
      }
    } else if (id === "pool") {
      const n = 1 + Math.round(p * 5);
      for (let i = 0; i < n; i++) {
        let x = 65 + i * 70,
          Y = 191 - 126 * max(0, sin(((t * 2.4 - i) * PI) / n));
        ring(x, 191, 24, lilac);
        ball(x, Y, 21);
        label(x, Y + 5, i + 1, "#21194b");
      }
      label(240, 33, "池中对象 × " + n, white);
    } else if (id === "fsm") {
      let r = 49 + 126 * p,
        x = 252 + sin(t) * 167,
        active = abs(x - 240) < r;
      ring(240, 130, r, active ? gold : lilac, 2);
      ball(240, 130, 19, active ? gold : lilac);
      ball(x, 130, 12, mint);
      label(240, 61, active ? "追踪" : "巡逻");
    } else if (id === "nav") {
      for (let x = 0; x < 480; x += 48)
        for (let y = 0; y < 260; y += 48)
          line(x, y, x + 48, y + 48, "#ffffff12");
      box(171, 102, 138, 159, "#676093");
      let d = p * 55 + 9;
      const path = [47, 193, 171 - d, 102 - d, 309 + d, 102 - d, 429, 190];
      poly(path, null, mint, 3);
      let j = Math.floor(u * 3) * 2,
        v = (u * 3) % 1;
      ball(
        path[j] * (1 - v) + path[j + 2] * v,
        path[j + 1] * (1 - v) + path[j + 3] * v,
        11,
      );
      spark(429, 190, 16, gold);
    } else if (id === "cull") {
      let a = (p - 0.5) * 1.9;
      poly(
        [
          240,
          245,
          240 + 430 * sin(a - 0.5),
          245 - 430 * cos(a - 0.5),
          240 + 430 * sin(a + 0.5),
          245 - 430 * cos(a + 0.5),
        ],
        "#6cdfff44",
        blue,
      );
      for (let i = 0; i < 40; i++) {
        let x = rand(i) * 440 + 20,
          y = rand(i + 8) * 185 + 15;
        dot(
          x,
          y,
          6,
          abs(Math.atan2(x - 240, 245 - y) - a) < 0.5 ? mint : "#817caa",
        );
      }
    } else if (id === "audio") {
      let x = 57 + p * 366;
      ball(x, 73, 15, gold);
      label(240, 182, "听者");
      ring(240, 142, 16, blue, 4);
      for (let i = 0; i < 2; i++) {
        const h = (143 * sqrt(i ? p : 1 - p)) / (1 + 2 * abs(p - 0.5));
        box(46 + i * 368, 201 - h, 20, h, mint);
        label(56 + i * 368, 228, i ? "R" : "L");
      }
    } else throw Error("No demo for " + id);
  }
}
function roundColor(n) {
  return Math.round(n);
}
