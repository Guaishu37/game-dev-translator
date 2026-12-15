// Procedural illustrations. All demos use a 480 × 260 logical viewport.
function studio(canvas, width = 480, height = 260) {
  const c = canvas.getContext("2d");
  c.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  const { sin, cos, PI, sqrt, abs, min, max, pow } = Math,
    tau = PI * 2;
  function grad(x, y, X, Y, ...colors) {
    const g = c.createLinearGradient(x, y, X, Y);
    colors.forEach((color, i) =>
      g.addColorStop(i / (colors.length - 1), color),
    );
    return g;
  }
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function ellipse(x, y, r, h, color) {
    c.beginPath();
    c.ellipse(x, y, r, h, 0, 0, tau);
    c.fillStyle = color;
    c.fill();
  }
  const dot = (x, y, r, color) => ellipse(x, y, r, r, color);
  function glow(x, y, r, color, alpha = 1) {
    c.save();
    c.globalAlpha *= alpha;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color + "00");
    dot(x, y, r, g);
    c.restore();
  }
  function poly(points, color, stroke, w = 1) {
    c.beginPath();
    for (let i = 0; i < points.length; i += 2)
      c.lineTo(points[i], points[i + 1]);
    if (color) {
      c.closePath();
      c.fillStyle = color;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = w;
      c.lineJoin = "round";
      c.lineCap = "round";
      c.stroke();
    }
  }
  const line = (x, y, X, Y, color, w) => poly([x, y, X, Y], null, color, w);
  function label(x, y, text, color = "#fff", size = 16) {
    c.fillStyle = color;
    c.textAlign = "center";
    c.font = "bold " + size + "px system-ui";
    c.fillText(text, x, y);
  }
  const rand = (i) => {
    const n = sin(i * 320.24 + 48) * 18429;
    return n - Math.floor(n);
  };
  function spark(x, y, r, color) {
    poly(
      [
        x,
        y - r * 1.45,
        x + r * 0.22,
        y - r * 0.25,
        x + r,
        y,
        x + r * 0.22,
        y + r * 0.25,
        x,
        y + r * 1.45,
        x - r * 0.22,
        y + r * 0.25,
        x - r,
        y,
        x - r * 0.22,
        y - r * 0.25,
      ],
      color,
    );
  }
  function tree(x, y, h, color) {
    box(x - h * 0.015, y - h, h * 0.03, h, color);
    for (let j = 0; j < 6; j++) {
      let w = h * (0.06 + j * 0.026),
        Y = y - h + j * h * 0.115;
      poly(
        [x, Y, x - w, Y + h * 0.32, x, Y + h * 0.27, x + w, Y + h * 0.32],
        color,
      );
    }
  }
  function crystal(x, y, s = 1, t = 0, cold = false) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    const k = 9 * sin(t),
      a = cold ? "#29ceff" : "#935aff",
      b = cold ? "#1544be" : "#5825cc",
      d = cold ? "#32fff4" : "#ebbdff";
    const face = (points, ...colors) =>
      poly(points, grad(0, -72, 12, 70, ...colors), "#ffffff77", 0.8);
    face([0, -80, -46, -18, -18 + k, -4], d, a);
    face([0, -80, -18 + k, -4, 18 + k, -12], "#ffffff", d, a);
    face([0, -80, 18 + k, -12, 46, -21], d, b);
    face([-46, -18, -18 + k, -4, 0, 78], a, b, d);
    face([-18 + k, -4, 18 + k, -12, 0, 78], "#fff", a, b);
    face([18 + k, -12, 46, -21, 0, 78], d, b, d);
    face(
      [-46, -18, 0, -32, 46, -21, 18 + k, -12, -18 + k, -4],
      "#ffffff15",
      "#ffffffc0",
      "#ffffff22",
    );
    spark(-18 + k, -4, 7, "white");
    c.restore();
  }
  function island(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    for (let i = 0; i < 15; i++) {
      const X = -115 + i * 15,
        Y = abs(X) * 0.28,
        H = 40 + rand(i) * 65 + (112 - abs(X)) * 0.52;
      poly(
        [X, -Y, X + 19, -Y + 2, X + 14, H - Y * 0.55, X, H - Y],
        grad(X, 0, X + 14, 115, i % 3 ? "#7260bd" : "#52449a", "#b8aff6"),
      );
    }
    poly([-130, -26, -38, -59, 124, -31, 135, -12, 23, 26, -85, 9], "#7061c5");
    poly([-130, -32, -37, -68, 121, -42, 134, -18, 23, 19, -85, 1], "#b2a1fa");
    poly([-130, -32, -37, -68, 121, -42, 30, -18], "#d6cfff");
    poly([-85, 1, 30, -18, 134, -18, 23, 19], "#9178e1");
    for (let i = 0; i < 30; i++)
      tree(
        (i % 2 ? -1 : 1) * (60 + rand(i) * 48),
        -14 - rand(i + 6) * 23,
        15 + rand(i + 28) * 55,
        ["#474786", "#6058b9", "#7775d0"][i % 3],
      );
    for (let j = 0; j < 4; j++) {
      const w = 66 - j * 9,
        Y = -11 - j * 7;
      ellipse(0, Y, w, 14, "#504199");
      ellipse(0, Y - 4, w, 14, "#ede7ff");
    }
    for (let i = 0; i < 12; i++) {
      const X = 12 + i * 5,
        Y = -6 + i * 6;
      poly([X, Y, X + 37, Y + 4, X + 37, Y + 12, X, Y + 9], "#6256ae");
      poly([X, Y, X + 37, Y + 4, X + 46, Y, X + 9, Y - 5], "#e1dcff");
    }
    c.restore();
  }
  function banner() {
    box(
      0,
      0,
      width,
      height,
      grad(0, 0, 0, height, "#c4bbff", "#ede1ff", "#ffeffc"),
    );
    glow(980, 152, 170, "#fffafa");
    dot(980, 141, 101, "#fff9f688");
    for (let i = 0; i < 48; i++) {
      let x = rand(i) * width,
        y = rand(i + 64) * 180;
      ellipse(x, y, 15 + rand(i) * 55, 1 + rand(i + 19) * 4, "#ffffff51");
    }
    for (let i = 0; i < 3; i++) {
      let points = [0, height];
      for (let x = 0; x <= width + 25; x += 23)
        points.push(x, 162 + i * 40 + sin(x / 50 + i) * 23 + rand(x + i) * 21);
      poly([...points, width, height], ["#beb2f6", "#a498ed", "#8a83d6"][i]);
    }
    island(686, 162, 0.28);
    island(1188, 120, 0.44);
    island(934, 204, 1.16);
    for (let i = 0; i < 32; i++) {
      let x = 630 + rand(i) * 580,
        y = 14 + rand(i + 101) * 151;
      spark(x, y, rand(i + 84) * 4 + 1, "#ffffffe0");
    }
    glow(934, 92, 97, "#ffffff");
    crystal(934, 93, 0.77);
    for (let j = 0; j < 2; j++) {
      c.save();
      c.translate(934, 96);
      c.rotate(j ? 0.26 : -0.31);
      c.beginPath();
      c.ellipse(0, 0, 87 - j * 12, 18 + j * 7, 0, 0, tau);
      c.strokeStyle = "#ffffffde";
      c.lineWidth = 1.3;
      c.stroke();
      dot(87 - j * 12, 0, 3, "white");
      c.restore();
    }
    spark(888, 49, 11, "white");
    spark(999, 138, 9, "white");
    for (let i = 0; i < 7; i++) {
      let x = 738 + i * 14,
        y = 70 + sin(i * 5) * 11 - i * 3;
      poly([x - 5, y - 3, x, y, x + 6, y - 5], null, "#7771bc", 1.4);
    }
    for (let i = 0; i < 36; i++) {
      let x = rand(i) * width;
      if (abs(x - 934) > 131)
        ellipse(x, 272 + rand(i + 33) * 22, 95, 30 + rand(i) * 39, "#f6f3ff65");
    }
    box(
      0,
      0,
      width,
      height,
      grad(
        0,
        0,
        844,
        0,
        "#efedff",
        "#efedff",
        "#efedffed",
        "#efedff99",
        "#efedff00",
      ),
    );
  }
  return {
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
    crystal,
    banner,
  };
}
function demo(canvas, id, t, p) {
  if (typeof stages !== "undefined" && stages.has(id)) return platformDemo(canvas,id,t,p);
  if (extraIds.has(id)) return diagram(canvas, id, t, p);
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
    crystal,
  } = studio(canvas);
  const { sin, cos, PI, sqrt, abs, min, max, pow, hypot } = Math,
    tau = PI * 2;
  const blue = "#77e5ff",
    mint = "#70ffdb",
    gold = "#ffca64",
    lilac = "#bb97ff",
    white = "#edeaff";
  const has = (...a) => a.includes(id),
    pulse = (sin(t * 1.75) + 1) / 2,
    phase = (t * 0.34 + 0.22) % 1;
  function base(a = "#111731", b = "#393577") {
    box(0, 0, 480, 260, grad(0, 0, 450, 300, a, b));
  }
  function grid() {
    for (let x = 0; x < 480; x += 24) line(x, 0, x, 260, "#ffffff0c");
    for (let y = 0; y < 260; y += 24) line(0, y, 480, y, "#ffffff0c");
  }
  function stars() {
    for (let i = 0; i < 65; i++) {
      let x = rand(i) * 480,
        y = rand(i + 99) * 250;
      if (i % 11) spark(x, y, 0.3 + rand(i + 30) * 1.4, "#d3edff99");
      else spark(x, y, 2 + pulse * 1.7, "#fff");
    }
  }
  function ball(x, y, r, color = blue) {
    glow(x, y, r * 1.65, color, 0.35);
    dot(x, y, r, grad(x, y - r, x + r * 0.25, y + r, "#fff", color, "#494290"));
  }
  function valley(offset = 0, speed = 0) {
    base("#302063", "#fd96af");
    dot(323, 82, 34, "#fff6c7");
    for (let j = 0; j < 3; j++) {
      let d = offset * (1 - j * 0.42 * speed),
        pts = [-5, 270];
      for (let i = -11; i < 34; i++) {
        let x = i * 22 + d,
          y = 119 + (2 - j) * 47 + sin(i * 0.6 + j) * 29 - 27 * rand(i + j);
        pts.push(x, y);
        if (j === 0) tree(x, y + 4, 30 + rand(i) * 90, "#161843");
      }
      poly([...pts, 550, 270], ["#232049", "#493583", "#7655b2"][j]);
    }
  }
  c.save();
  base();
  if (has("volume", "sun")) {
    base("#254449", "#9c6835");
    box(0, 0, 480, 260, grad(0, 0, 0, 260, "#353635", "#ffdb88", "#745133"));
    glow(318, 42, 130, "#fff6b5");
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 16; i++) {
        const x = i * 34 + rand(i + j) * 18;
        tree(
          x,
          189 + j * 32 + rand(i) * 23,
          130 + rand(i + j) * 175,
          ["#a07946", "#554530", "#242927"][j] + (j === 2 ? "ef" : "99"),
        );
      }
    poly(
      [0, 190, 88, 218, 238, 222, 357, 199, 480, 166, 480, 260, 0, 260],
      "#1c2522",
    );
    const X = id === "sun" ? 292 + 80 * (1 - p) : 332 + 12 * sin(t),
      Y = id === "sun" ? 132 - 119 * p : 37;
    glow(X, Y, 91, "#ffbd4a");
    glow(X, Y, 40, "#fffcca");
    dot(X, Y, 13, "#fffada");
    c.globalCompositeOperation = "lighter";
    if (id === "volume") {
      for (let i = 0; i < 15; i++) {
        const k = rand(i) * 355 + 4,
          w = rand(i + 25) * 52;
        c.globalAlpha = p * 0.57;
        poly(
          [
            X + (k - X) * 0.13,
            0,
            X + (k + w - X) * 0.13,
            0,
            k + w - 120,
            260,
            k - 120,
            260,
          ],
          grad(X, 12, k - 120, 255, "#fff5bd", "#feac4777", "#ffcc4211"),
        );
      }
      for (let i = 0; i < 70; i++)
        dot(
          rand(i) * 480,
          (rand(i + 1) * 260 + t * 10) % 260,
          rand(i) * 1.6,
          "#ffde83",
        );
    } else {
      for (let i = 0; i < 4; i++)
        line(
          60 + 103 * i,
          0,
          60 + 103 * i - 180 * (1 - p),
          220,
          "#ffeab574",
          3,
        );
      c.globalCompositeOperation = "source-over";
      tree(214, 221, 138, "#171f20");
      poly([200, 219, 228, 221, 199 - 193 * (1 - p), 247], "#090e16");
    }
    for (let x of [23, 451]) tree(x, 270, 345, "#141e1c");
  } else if (has("bloom", "emission", "dissolve")) {
    base("#0a1236", "#341273");
    stars();
    let y = 117 + sin(t * 2) * 7;
    for (let i = 0; i < 4; i++)
      ellipse(
        240,
        220 - i * 5,
        109 - i * 15,
        17 - i * 2,
        i % 2 ? "#27316e" : "#5360aa",
      );
    ellipse(240, 202, 58, 8, "#6899cf");
    if (id === "bloom") {
      c.globalCompositeOperation = "lighter";
      glow(240, y, 160, "#133bea", p);
      glow(240, y, 104, "#17c5ff", p);
      glow(240, y, 67, "#73feff", p);
      c.globalCompositeOperation = "source-over";
    }
    c.save();
    if (id === "dissolve") {
      c.beginPath();
      c.moveTo(152, 10);
      for (let x = 152; x < 330; x += 3)
        c.lineTo(x, 231 - 218 * p + rand(x) * 20 - 24 * abs(sin(x * 0.09 + t)));
      c.lineTo(330, 10);
      c.clip();
    }
    if (id === "emission") c.globalAlpha = 0.14 + 0.86 * p;
    crystal(240, y, 1, t, id !== "dissolve");
    c.restore();
    if (id === "bloom") {
      c.globalCompositeOperation = "lighter";
      glow(240, y, 91, "#4bebff", p * 0.54);
      glow(240, 202, 46, "#51ebff", p * 0.7);
    }
    if (id === "dissolve")
      for (let i = 0; i < 50; i++) {
        let X = 195 + rand(i) * 90,
          Y = 231 - 218 * p + rand(i + 1) * 17 - 24 * abs(sin(X * 0.09 + t));
        if (abs(Y - y) < 75 - abs(X - 240) * 1.4) glow(X, Y, 6, "#ffb44a");
      }
  } else if (has("point", "spot", "shadow", "ao", "gi", "bake")) {
    base("#1d1c40", "#434686");
    box(0, 176, 480, 84, "#252545");
    for (let i = 0; i < 9; i++)
      line(i * 60, 176, i * 80 - 80, 260, "#ffffff16");
    if (has("point", "spot", "bake")) {
      let x = id === "bake" ? 124 + p * 241 : 227 + sin(t) * 57,
        r = 29 + p * 155;
      line(x, 0, x, 66, white, 2);
      ellipse(
        id === "bake" ? 124 : x,
        206,
        id === "bake" ? 92 : r * 0.74,
        18,
        "#ffa94d98",
      );
      if (id === "spot")
        poly(
          [x, 64, x + r * 0.76, 205, x - r * 0.76, 205],
          grad(0, 64, 0, 210, "#fff4bf", "#ffba4466"),
        );
      else
        glow(id === "bake" ? 124 : x, 120, id === "bake" ? 127 : r, "#ff9b39");
      glow(x, 75, 45, "#fff295");
      dot(x, 74, 12, "#fff7da");
    } else {
      if (id === "gi") box(0, 0, 85, 202, "#fd7444");
      if (id === "shadow") {
        c.save();
        c.filter = "blur(" + p * 14 + "px)";
        ellipse(190 + sin(t) * 73, 202, 105, 16, "#090925");
        c.restore();
      }
      for (let i = 0; i < 28; i++)
        ellipse(
          244,
          198,
          128 - i * 3,
          30 - i * 0.8,
          "rgba(7,6,35," + (id === "ao" ? p * 0.17 : 0.024) + ")",
        );
      ball(245, 130, 69, id === "gi" ? "#ffe0ca" : white);
      if (id === "gi") glow(164, 153, 141, "#ff7326", p);
      if (id === "ao") ball(324, 168, 37, white);
    }
  } else if (
    has("dof", "shake", "fov", "motion", "vignette", "grade", "parallax")
  ) {
    c.save();
    if (id === "shake") {
      const a = 0.2 + Math.exp(-phase * 7);
      c.translate(sin(t * 60) * p * a * 38, cos(t * 53) * p * a * 30);
      c.translate(-44, -32);
      c.scale(1.2, 1.3);
    }
    if (id === "fov") {
      const z = 1 + (1 - p) * 1.15;
      c.translate(240, 130);
      c.scale(z, z);
      c.translate(-240, -130);
    }
    c.save();
    if (id === "dof") {
      c.filter = "blur(" + p * 9 + "px)";
      c.translate(-22, -16);
      c.scale(1.1, 1.15);
    }
    valley(id === "parallax" ? sin(t) * 120 : 0, p);
    c.restore();
    if (id === "motion") {
      for (let i = 20; i >= 0; i--) {
        c.globalAlpha = i ? 0.05 : 1;
        crystal(240 + sin(t * 3 - i * p * 0.037) * 146, 121, 0.8, t, true);
      }
    } else if (id !== "parallax") crystal(225, 124 + sin(t) * 6, 0.83, t, true);
    if (id === "vignette") {
      let g = c.createRadialGradient(240, 130, 25, 240, 130, 240);
      g.addColorStop(0, "#00000000");
      g.addColorStop(1, "#060414");
      c.globalAlpha = p;
      box(0, 0, 480, 260, g);
    }
    if (id === "grade") {
      c.globalCompositeOperation = "overlay";
      c.globalAlpha = 0.82;
      box(0, 0, 480, 260, "rgb(" + 255 * p + ",110," + 255 * (1 - p) + ")");
    }
    c.restore();
  } else if (has("particle", "trail")) {
    base("#110f35", "#361655");
    stars();
    c.globalCompositeOperation = "lighter";
    const N = id === "particle" ? Math.floor(840 * p) : 185;
    for (let i = 0; i < N; i++) {
      const u = id === "particle" ? (rand(i) + t * 0.16) % 1 : 1 - (i / N) * p;
      const a = u * 7 + t * 1.3,
        b = id === "particle" ? pow(rand(i + 9), 3) * 61 + 4 : 4;
      const x = 34 + u * 408 + cos(i * 14) * b,
        y = 143 + sin(a) * 49 + sin(i * 9) * b;
      let color = u < 0.32 ? "#6235fa" : u < 0.67 ? "#ff397e" : "#ff942f";
      if (id === "trail") {
        c.globalAlpha = 1 - i / N;
        dot(x, y, 7 * (1 - i / N), color);
        glow(x, y, 20, color, 0.18);
      } else {
        glow(x, y, rand(i) * 10 + 1, color, 0.55);
        dot(x, y, rand(i + 21) * 2, color);
        if (i % 23 === 0) spark(x, y, 5, "#ffc785");
      }
    }
  } else more(studio(canvas), id, t, p);
  c.restore();
}
