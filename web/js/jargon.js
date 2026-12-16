// Interactive visual demos for the 30 v0.6 game-dev jargon terms.
const jargonIds = new Set(
  "zfight backface triplanar dither fresnel pixelate parallaxoccl texel hitbox telegraph radialblur heatwave fow floatingtext ghostpreview lerp procgen grid quadtree netinterp clientpred rubberband diegetic minimap offscreen typewriter subtitles pitchvar audiopool crossfadeaudio".split(
    " ",
  ),
);
const jargonMoving = new Set(
  "zfight backface hitbox telegraph heatwave fow floatingtext netinterp clientpred rubberband minimap typewriter pitchvar audiopool crossfadeaudio".split(
    " ",
  ),
);
for (const id of jargonIds) {
  extraIds.add(id);
  if (jargonMoving.has(id)) moving.add(id);
}

function jargonDemo(canvas, id, t, p) {
  const { c, grad, box, ellipse, dot, glow, poly, line, label, rand, spark, tree, crystal } =
    studio(canvas);
  const { sin, cos, PI, abs, min, max, round, floor, sqrt, atan2 } = Math,
    tau = PI * 2;
  const ink = "#121735",
    panel = "#1b2448",
    blue = "#68d8ff",
    mint = "#6dffcf",
    gold = "#ffd36c",
    pink = "#ff6682",
    lilac = "#b292ff",
    white = "#f1f4ff",
    u = (t * 0.42 + 0.15) % 1;

  function bg(a = "#101733", b = "#272e63") {
    box(0, 0, 480, 260, grad(0, 0, 480, 260, a, b));
  }
  function gridLines(step = 24, col = "#ffffff0e") {
    for (let x = 0; x <= 480; x += step) line(x, 0, x, 260, col, 1);
    for (let y = 0; y <= 260; y += step) line(0, y, 480, y, col, 1);
  }
  function ring(x, y, r, col, w = 2) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }

  c.save();
  bg();

  switch (id) {
    case "zfight": {
      gridLines();
      const sep = p * 34;
      box(110, 52, 220, 150, "#4f63d2");
      box(150 + sep, 68, 220, 146, "#ff9d47");
      const ox = 150 + sep,
        ow = 330 - ox;
      if (ow > 0 && p < 0.88) {
        const bands = 14,
          bh = 134 / bands,
          flicker = 1 - p / 0.88;
        for (let i = 0; i < bands; i++) {
          const flip = sin(t * 26 + i * 2.1) > 0;
          const jag = round(sin(t * 19 + i * 1.7) * 18 * flicker);
          box(
            ox,
            68 + i * bh,
            max(4, ow * (0.5 + 0.48 * flicker) + jag),
            bh + 0.5,
            flip ? "#4f63d2" : "#ff9d47",
          );
        }
      }
      label(
        240,
        242,
        p < 0.88 ? "深度交错闪烁 · 间距 " + round(p * 10) / 10 + " mm" : "间距充足 · 渲染稳定",
        p < 0.88 ? gold : mint,
        13,
      );
      break;
    }

    case "backface": {
      gridLines();
      const segs = 22,
        cx = 240,
        cy = 132,
        rx = 128,
        ry = 44;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < segs; i++) {
          const a0 = t * 0.9 + (i * tau) / segs,
            a1 = a0 + tau / segs,
            mid = (a0 + a1) / 2;
          const front = sin(mid) >= 0;
          if ((pass === 0 && front) || (pass === 1 && !front)) continue;
          if (!front && p < 0.04) continue;
          const x0 = cx + cos(a0) * rx,
            x1 = cx + cos(a1) * rx,
            y0 = cy + sin(a0) * ry,
            y1 = cy + sin(a1) * ry;
          c.globalAlpha = front ? 1 : p;
          poly(
            [x0, y0 - 44, x1, y1 - 44, x1, y1 + 44, x0, y0 + 44],
            front ? "#59bfff" : "#ff6b8b",
            "#ffffff44",
            1,
          );
        }
      }
      c.globalAlpha = 1;
      label(
        240,
        242,
        p < 0.05 ? "背面已剔除（仅正面）" : "双面可见 · 背面透明度 " + round(p * 100) + "%",
        white,
        13,
      );
      break;
    }

    case "triplanar": {
      bg("#182147", "#363b7a");
      // Top plateau + steep cliff face
      const cliff = [110, 88, 370, 88, 396, 224, 84, 224];
      poly([110, 88, 370, 88, 332, 46, 148, 46], "#5e8f8b");
      c.save();
      poly(cliff, "#35416e");
      c.clip();
      // Stretched vertical UV streaks (fade out with p)
      c.globalAlpha = 1 - p * 0.92;
      for (let i = 0; i < 18; i++)
        box(84 + i * 18, 88, 9, 140, i % 2 ? "#7382cc" : "#262f59");
      // Crisp world-aligned stone blocks (fade in with p)
      c.globalAlpha = p;
      for (let r = 0; r < 6; r++)
        for (let k = 0; k < 12; k++) {
          const bx = 76 + k * 29 + (r % 2) * 14,
            by = 90 + r * 22;
          box(bx, by, 26, 19, (r + k) % 2 ? "#6f8fd1" : "#4b67a8");
        }
      c.restore();
      poly(cliff, null, mint, 2);
      label(
        240,
        246,
        "三平面混合 " + round(p * 100) + "% · 陡坡无拉伸",
        gold,
        13,
      );
      break;
    }

    case "dither": {
      bg("#141a3d", "#2c2a63");
      // Character crystal behind the pillar
      crystal(240, 128, 0.9, 0.4, true);
      // Pillar in front with 4x4 Bayer dither mask
      const bayer = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ];
      const cell = 6;
      for (let x = 188; x < 292; x += cell)
        for (let y = 26; y < 234; y += cell) {
          const threshold = (bayer[floor(y / cell) % 4][floor(x / cell) % 4] + 0.5) / 16;
          if (threshold >= p) {
            const shade = x < 224 ? "#5a6aa8" : x < 262 ? "#42508a" : "#2d3766";
            box(x, y, cell, cell, shade);
          }
        }
      line(188, 26, 188, 234, "#ffffff44", 1.5);
      line(292, 26, 292, 234, "#ffffff44", 1.5);
      label(240, 250, "点阵镂空 " + round(p * 100) + "%", mint, 13);
      break;
    }

    case "fresnel": {
      const sky = grad(0, 0, 0, 136, "#1a2b63", "#7ecbff", "#ffe5b4");
      box(0, 0, 480, 136, sky);
      dot(350, 58, 24, "#fff4c2");
      glow(350, 58, 56, "#ffd885", 0.55);
      // Underwater stones (visible at steep top-down viewing angle)
      box(0, 136, 480, 124, "#133252");
      for (let i = 0; i < 12; i++)
        ellipse(35 + i * 40, 188 + (i % 3) * 18, 24, 10, i % 2 ? "#2b5e73" : "#1f475c");
      // Grazing angle Fresnel reflection overlay
      const f = 0.06 + 0.94 * p * p * p;
      c.globalAlpha = f;
      box(0, 136, 480, 124, grad(0, 136, 0, 260, "#ffe5b4", "#7ecbff", "#1d3573"));
      glow(350, 182, 72, "#fff2bd", 0.85);
      c.globalAlpha = 1;
      // Camera viewing ray indicator
      const ang = 0.14 + (1 - p) * 1.18,
        ex = 110 - cos(ang) * 76,
        ey = 136 - sin(ang) * 76;
      line(ex, ey, 110, 136, gold, 2.5);
      dot(ex, ey, 6, gold);
      line(110, 136, 110 + cos(ang) * 76, 136 - sin(ang) * 76, mint, 2);
      label(
        240,
        246,
        "掠射角反射率 " + round(f * 100) + "%",
        white,
        13,
      );
      break;
    }

    case "pixelate": {
      const sz = 1 + round(p * 17);
      const drawAt = (gx, gy, w, h) => {
        const cx = gx + w / 2,
          cy = gy + h / 2;
        const dSun = sqrt((cx - 340) ** 2 + (cy - 70) ** 2);
        const mtn = 155 + sin(cx * 0.025) * 32 + cos(cx * 0.06) * 14;
        const inCrystal = abs(cx - 210) * 1.45 + abs(cy - 135) < 58;
        let col = cy < 110 ? "#243476" : "#4b4b9c";
        if (dSun < 34) col = "#ffe48f";
        else if (cy > mtn) col = cy > 195 ? "#1b2447" : "#3a3a7a";
        if (inCrystal) col = cx < 210 ? "#7cf7ff" : "#39a7ff";
        box(gx, gy, w + 0.6, h + 0.6, col);
      };
      if (sz <= 2) {
        box(0, 0, 480, 260, grad(0, 0, 0, 260, "#243476", "#4b4b9c"));
        dot(340, 70, 34, "#ffe48f");
        const pts = [0, 260];
        for (let x = 0; x <= 480; x += 10)
          pts.push(x, 155 + sin(x * 0.025) * 32 + cos(x * 0.06) * 14);
        poly([...pts, 480, 260], "#3a3a7a");
        box(0, 195, 480, 65, "#1b2447");
        crystal(210, 135, 0.72, 0.2, true);
      } else {
        for (let y = 0; y < 260; y += sz)
          for (let x = 0; x < 480; x += sz) drawAt(x, y, sz, sz);
      }
      label(240, 245, "像素块 " + sz + " × " + sz + " px", gold, 13);
      break;
    }

    case "parallaxoccl": {
      bg("#141935", "#232a52");
      const depth = p * 22;
      // Flat outer brick slab border stays straight!
      box(56, 36, 368, 178, "#22294a");
      c.save();
      c.beginPath();
      c.rect(60, 40, 360, 170);
      c.clip();
      for (let r = 0; r < 5; r++)
        for (let k = -1; k < 7; k++) {
          const bx = 64 + k * 64 + (r % 2) * 32,
            by = 44 + r * 34;
          // Recessed mortar floor shifted by depth
          box(bx + depth * 0.7, by + depth * 0.5, 56, 26, "#161b34");
          // Extruded brick side walls
          if (depth > 1) {
            poly(
              [bx + 56, by, bx + 56 + depth * 0.7, by + depth * 0.5, bx + 56 + depth * 0.7, by + 26 + depth * 0.5, bx + 56, by + 26],
              "#41528c",
            );
            poly(
              [bx, by + 26, bx + 56, by + 26, bx + 56 + depth * 0.7, by + 26 + depth * 0.5, bx + depth * 0.7, by + 26 + depth * 0.5],
              "#303e70",
            );
          }
          box(bx, by, 56, 26, (r + k) % 2 ? "#6e86c9" : "#5e75b8");
        }
      c.restore();
      c.strokeStyle = mint;
      c.lineWidth = 2;
      c.strokeRect(60, 40, 360, 170);
      label(240, 242, "外轮廓保持平直 · 假凹槽深度 " + round(p * 100) + "%", white, 13);
      break;
    }

    case "texel": {
      gridLines();
      // Left reference crate (8x8 crisp grid)
      const drawCrate = (x0, y0, size, cells) => {
        const step = size / cells;
        for (let i = 0; i < cells; i++)
          for (let j = 0; j < cells; j++)
            box(
              x0 + i * step,
              y0 + j * step,
              step + 0.5,
              step + 0.5,
              (i + j) % 2 ? "#7be3ff" : "#38559e",
            );
        c.strokeStyle = white;
        c.lineWidth = 2;
        c.strokeRect(x0, y0, size, size);
      };
      drawCrate(64, 52, 144, 8);
      const rightCells = 2 + round(p * 10);
      drawCrate(272, 52, 144, rightCells);
      label(136, 224, "参考 8×8", mint, 13);
      label(
        344,
        224,
        "右侧 " + rightCells + "×" + rightCells + (rightCells === 8 ? "（一致）" : ""),
        rightCells === 8 ? mint : gold,
        13,
      );
      break;
    }

    case "hitbox": {
      gridLines();
      // Attacker + Enemy hurtbox
      const swing = (t * 1.4) % 1;
      const active = swing > 0.32 && swing < 0.68;
      const reach = 42 + p * 74;
      // Attacker
      box(122, 92, 40, 92, "#4e7ad4");
      dot(142, 76, 16, gold);
      // Enemy & Green Hurtbox
      const ex = 276,
        ey = 90;
      box(ex, ey, 46, 94, "#4b3f7a");
      dot(ex + 23, 74, 15, lilac);
      c.strokeStyle = mint;
      c.lineWidth = 3;
      c.strokeRect(ex - 6, ey - 18, 58, 114);
      // Red Hitbox during active frames
      if (active) {
        const hx = 166,
          hw = reach;
        const hit = hx + hw >= ex - 6;
        box(hx, 102, hw, 48, hit ? "#ff4c6a88" : "#ff668244");
        c.strokeStyle = pink;
        c.lineWidth = 3;
        c.strokeRect(hx, 102, hw, 48);
        if (hit) spark(ex - 4, 126, 18, gold);
      }
      label(
        240,
        238,
        active ? "红框攻击判定激活 · 范围 " + round(reach) + " px" : "前摇 / 收招（判定关闭）",
        active ? pink : white,
        13,
      );
      break;
    }

    case "telegraph": {
      bg("#161533", "#2b1d45");
      const dur = 0.8 + p * 2.2;
      const cyc = (t % (dur + 0.55)) / dur;
      const cx = 240,
        cy = 136,
        R = 82;
      if (cyc < 1) {
        ellipse(cx, cy, R, R * 0.58, "#ff476524");
        ellipse(cx, cy, R * cyc, R * 0.58 * cyc, "#ff476577");
        c.beginPath();
        c.ellipse(cx, cy, R, R * 0.58, 0, 0, tau);
        c.strokeStyle = pink;
        c.lineWidth = 3;
        c.stroke();
        label(240, 240, "蓄力预警 " + round(cyc * 100) + "% · 总时长 " + dur.toFixed(1) + "s", gold, 13);
      } else {
        const f = 1 - (cyc - 1) / (0.55 / dur);
        glow(cx, cy, 110, "#ff9e42", max(0, f));
        spark(cx, cy, 34 * max(0.2, f), "#fff3b0");
        label(240, 240, "伤害判定生效！", pink, 14);
      }
      break;
    }

    case "radialblur": {
      bg("#121738", "#2d286b");
      // Radial streaks radiating from center
      const layers = 1 + round(p * 10);
      for (let l = layers; l >= 1; l--) {
        const sc = 1 + (l / 12) * p * 0.55;
        c.save();
        c.translate(240, 130);
        c.scale(sc, sc);
        c.translate(-240, -130);
        c.globalAlpha = l === 1 ? 0.55 : 0.14;
        for (let i = 0; i < 16; i++) {
          const a = (i * tau) / 16;
          line(
            240 + cos(a) * 90,
            130 + sin(a) * 62,
            240 + cos(a) * 220,
            130 + sin(a) * 145,
            i % 2 ? blue : lilac,
            3,
          );
        }
        c.restore();
      }
      crystal(240, 130, 0.78, 0.2, true);
      label(240, 244, "中心清晰 · 四周放射模糊 " + round(p * 100) + "%", gold, 13);
      break;
    }

    case "heatwave": {
      bg("#191430", "#3b1f3b");
      // Background stripes distorted above the flame
      for (let i = 0; i < 11; i++) {
        const y = 24 + i * 18;
        c.beginPath();
        for (let x = 20; x <= 460; x += 10) {
          const inPlume = max(0, 1 - abs(x - 240) / 115) * max(0, 1 - y / 200);
          const off = sin(y * 0.12 - t * 6.5 + x * 0.04) * 14 * p * inPlume;
          if (x === 20) c.moveTo(x, y + off);
          else c.lineTo(x, y + off);
        }
        c.strokeStyle = "#8aa5ff44";
        c.lineWidth = 3;
        c.stroke();
      }
      // Fire source at bottom
      glow(240, 215, 76, "#ff7c2b", 0.72);
      poly([214, 232, 240, 174, 266, 232], "#ff9a3d");
      poly([226, 232, 240, 192, 254, 232], "#fff09c");
      break;
    }

    case "fow": {
      // Base world map
      bg("#23424a", "#1b3342");
      for (let i = 0; i < 18; i++)
        tree(30 + rand(i) * 420, 48 + rand(i + 20) * 195, 22 + rand(i + 40) * 20, "#418b7a");
      const px = 80 + u * 320,
        py = 132 + sin(u * tau) * 46,
        R = 36 + p * 92;
      // Unexplored black mask + explored dim trail + active clear circle
      for (let x = 0; x < 480; x += 12)
        for (let y = 0; y < 260; y += 12) {
          const cx = x + 6,
            cy = y + 6;
          const distNow = sqrt((cx - px) ** 2 + (cy - py) ** 2);
          if (distNow <= R) continue;
          const explored = cx < px && abs(cy - (132 + sin(((cx - 80) / 320) * tau) * 46)) < R;
          box(x, y, 12.5, 12.5, explored ? "rgba(8,12,28,0.58)" : "rgba(6,8,20,0.92)");
        }
      ring(px, py, R, mint, 2);
      dot(px, py, 8, gold);
      break;
    }

    case "floatingtext": {
      bg("#141936", "#2c2459");
      // Target dummy
      box(224, 126, 32, 86, "#66599c");
      dot(240, 114, 18, "#8c7cc7");
      for (let i = 0; i < 3; i++) {
        const phase = (t * 0.95 + i * 0.33) % 1;
        const crit = i === 1;
        const dx = (i - 1) * 42 + phase * (i - 1) * 24;
        const dy = -phase * 92 + phase * phase * 42;
        c.globalAlpha = max(0, 1 - max(0, phase - 0.55) / 0.45);
        const size = crit ? round(18 + p * 20) : 16;
        label(
          240 + dx,
          104 + dy,
          crit ? "暴击 -" + round(180 + p * 220) + "!" : "-95",
          crit ? gold : white,
          size,
        );
      }
      c.globalAlpha = 1;
      break;
    }

    case "ghostpreview": {
      gridLines(32);
      // Fixed obstacle in center
      box(192, 96, 96, 84, "#4b5180");
      label(240, 144, "障碍", white, 13);
      const gx = 38 + p * 320,
        gy = 104,
        gw = 82,
        gh = 68;
      const blocked = gx < 288 && gx + gw > 192;
      const col = blocked ? pink : mint;
      box(gx, gy, gw, gh, blocked ? "#ff527444" : "#6dffcf40");
      c.strokeStyle = col;
      c.lineWidth = 3;
      c.strokeRect(gx, gy, gw, gh);
      label(gx + gw / 2, gy + 38, blocked ? "禁止放置" : "可放置", col, 13);
      break;
    }

    case "lerp": {
      gridLines();
      const ax = 76,
        bx = 404,
        y = 128,
        x = ax + (bx - ax) * p;
      line(ax, y, bx, y, "#ffffff33", 4);
      line(ax, y, x, y, mint, 4);
      dot(ax, y, 12, "#59a8ff");
      dot(bx, y, 12, "#ff7b54");
      const r = round(89 + (255 - 89) * p),
        g = round(168 + (123 - 168) * p),
        b = round(255 + (84 - 255) * p);
      glow(x, y, 30, "#ffffff", 0.35);
      dot(x, y, 16, "rgb(" + r + "," + g + "," + b + ")");
      label(ax, y + 36, "A (0.0)", blue, 13);
      label(bx, y + 36, "B (1.0)", "#ff9878", 13);
      label(240, 62, "lerp(A, B, " + p.toFixed(2) + ")", gold, 16);
      break;
    }

    case "procgen": {
      bg("#10152e", "#1b2247");
      const seed = 1 + round(p * 19);
      const rooms = [];
      for (let i = 0; i < 7; i++) {
        const rx = 44 + floor(rand(seed * 31 + i * 7) * 9) * 42;
        const ry = 36 + floor(rand(seed * 53 + i * 11) * 4) * 44;
        const rw = 36 + (i % 3) * 14,
          rh = 28 + (i % 2) * 14;
        rooms.push([rx, ry, rw, rh]);
      }
      for (let i = 1; i < rooms.length; i++) {
        const [x0, y0, w0, h0] = rooms[i - 1],
          [x1, y1, w1, h1] = rooms[i];
        line(x0 + w0 / 2, y0 + h0 / 2, x1 + w1 / 2, y0 + h0 / 2, "#6dffcf88", 5);
        line(x1 + w1 / 2, y0 + h0 / 2, x1 + w1 / 2, y1 + h1 / 2, "#6dffcf88", 5);
      }
      rooms.forEach(([x, y, w, h], i) => {
        box(x, y, w, h, i === 0 ? "#2e8f7e" : i === rooms.length - 1 ? "#b0466c" : "#495fa8");
        c.strokeStyle = white;
        c.lineWidth = 1.5;
        c.strokeRect(x, y, w, h);
      });
      label(240, 245, "Seed #" + seed + " · 同种子可复现同一地图", gold, 13);
      break;
    }

    case "grid": {
      const step = 16 + round(p * 40);
      gridLines(step, "#ffffff1a");
      const rawX = 258,
        rawY = 136;
      const sx = round(rawX / step) * step,
        sy = round(rawY / step) * step;
      line(rawX, rawY, sx, sy, gold, 2);
      box(sx - step / 2, sy - step / 2, step, step, "#6dffcf55");
      c.strokeStyle = mint;
      c.lineWidth = 2.5;
      c.strokeRect(sx - step / 2, sy - step / 2, step, step);
      ring(rawX, rawY, 7, gold, 2);
      label(240, 244, "网格步长 " + step + " px · 吸附至 (" + sx + ", " + sy + ")", white, 13);
      break;
    }

    case "quadtree": {
      bg("#0f1530", "#1a2248");
      const pts = [];
      for (let i = 0; i < 36; i++) {
        const cluster = i < 20 ? 1 : 0;
        const px = cluster ? 260 + rand(i * 3) * 140 : 40 + rand(i * 5) * 400;
        const py = cluster ? 60 + rand(i * 7) * 120 : 30 + rand(i * 11) * 190;
        pts.push([px, py]);
      }
      const cap = max(2, round(12 - p * 10));
      function split(x, y, w, h, depth) {
        const inside = pts.filter(([px, py]) => px >= x && px < x + w && py >= y && py < y + h);
        c.strokeStyle = "#68d8ff66";
        c.lineWidth = 1.2;
        c.strokeRect(x, y, w, h);
        if (inside.length > cap && depth < 4) {
          const hw = w / 2,
            hh = h / 2;
          split(x, y, hw, hh, depth + 1);
          split(x + hw, y, hw, hh, depth + 1);
          split(x, y + hh, hw, hh, depth + 1);
          split(x + hw, y + hh, hw, hh, depth + 1);
        }
      }
      split(24, 20, 432, 204, 0);
      // Query window
      c.strokeStyle = gold;
      c.lineWidth = 2.5;
      c.strokeRect(272, 74, 88, 72);
      for (const [px, py] of pts) {
        const hit = px >= 272 && px <= 360 && py >= 74 && py <= 146;
        dot(px, py, hit ? 4.5 : 3, hit ? gold : mint);
      }
      label(240, 246, "单格上限 " + cap + " · 仅扫描金色查询区相邻节点", white, 12);
      break;
    }

    case "netinterp": {
      gridLines();
      const hz = 5,
        stepped = floor(u * hz) / hz,
        smooth = max(0, u - p * 0.18);
      line(46, 86, 434, 86, "#ffffff26", 3);
      line(46, 174, 434, 174, "#ffffff26", 3);
      for (let i = 0; i <= hz; i++) dot(46 + (i / hz) * 388, 86, 4, "#ffffff44");
      dot(46 + stepped * 388, 86, 14, pink);
      dot(46 + (stepped + (smooth - stepped) * p) * 388, 174, 14, mint);
      label(240, 56, "原始离散网络包（跳变）", pink, 13);
      label(240, 214, "插值缓冲 " + round(p * 120) + " ms（平滑跟进）", mint, 13);
      break;
    }

    case "clientpred": {
      gridLines();
      const delay = p * 0.32;
      const clientX = 56 + u * 368;
      const serverX = 56 + max(0, u - delay) * 368;
      line(56, 86, 424, 86, "#ffffff26", 3);
      line(56, 174, 424, 174, "#ffffff26", 3);
      // Top: wait for server (sluggish)
      dot(serverX, 86, 14, pink);
      // Bottom: instant local prediction + server ghost
      ring(serverX, 174, 11, "#ffd36c88", 2);
      line(serverX, 174, clientX, 174, gold, 2);
      dot(clientX, 174, 14, mint);
      label(240, 56, "等待服务器回包（延迟 " + round(p * 250) + " ms）", pink, 13);
      label(240, 216, "本地先预测移动 + 权威状态校正", mint, 13);
      break;
    }

    case "rubberband": {
      bg("#121a36", "#232e59");
      // Track lanes
      line(28, 98, 452, 98, "#ffffff33", 2);
      line(28, 166, 452, 166, "#ffffff33", 2);
      const leadX = 95 + u * 310;
      const gap = (1 - p * 0.78) * 145;
      const trailX = max(46, leadX - gap);
      box(leadX - 18, 84, 36, 22, gold);
      box(trailX - 18, 152, 36, 22, mint);
      c.save();
      c.setLineDash([5, 4]);
      line(trailX + 18, 162, leadX - 18, 96, "#ffd36c88", 2);
      c.restore();
      label(240, 236, "动态追赶力度 " + round(p * 100) + "% · 车距 " + round(gap) + " m", white, 13);
      break;
    }

    case "diegetic": {
      bg("#121833", "#242e5c");
      // Traditional HUD bar top-left (faded for comparison)
      box(26, 24, 132, 14, ink);
      box(28, 26, 128 * p, 10, "#ff668266");
      label(92, 54, "传统屏幕 HUD", "#93a3c7", 11);
      // Character armored back with embedded glowing spine health bar
      poly([186, 226, 198, 96, 282, 96, 294, 226], "#364473", "#677bb8", 2);
      dot(240, 68, 22, "#465894");
      box(232, 114, 16, 94, ink);
      const h = 88 * p,
        col = p > 0.5 ? mint : p > 0.25 ? gold : pink;
      glow(240, 205 - h / 2, 28, col, 0.55);
      box(235, 205 - h, 10, h, col);
      label(240, 246, "背甲实景生命光条 " + round(p * 100) + "%", col, 13);
      break;
    }

    case "minimap": {
      bg("#14223d", "#1d3557");
      // Left world view
      const px = 148 + sin(t * 1.1) * 44,
        py = 132 + cos(t * 0.8) * 38;
      const targets = [
        [82, 74, pink],
        [218, 88, gold],
        [188, 196, pink],
        [96, 184, blue],
      ];
      c.strokeStyle = "#ffffff28";
      c.strokeRect(24, 28, 248, 204);
      for (const [tx, ty, col] of targets) dot(tx, ty, 6, col);
      dot(px, py, 8, mint);
      // Right circular minimap
      const mx = 372,
        my = 130,
        mr = 74,
        scale = 0.35 + p * 0.85;
      dot(mx, my, mr, "#0c1328");
      c.save();
      c.beginPath();
      c.arc(mx, my, mr - 2, 0, tau);
      c.clip();
      for (const [tx, ty, col] of targets) {
        dot(mx + (tx - px) * scale, my + (ty - py) * scale, 5, col);
      }
      poly([mx, my, mx - 18, my - 36, mx + 18, my - 36], "#6dffcf33");
      dot(mx, my, 5, mint);
      c.restore();
      ring(mx, my, mr, blue, 2.5);
      label(372, 228, "缩放 " + scale.toFixed(2) + "×", gold, 12);
      break;
    }

    case "offscreen": {
      bg("#101630", "#1e274f");
      // Safe viewport frame
      const fx = 112,
        fy = 54,
        fw = 256,
        fh = 152;
      box(fx, fy, fw, fh, "#1a244a");
      c.strokeStyle = blue;
      c.lineWidth = 2;
      c.strokeRect(fx, fy, fw, fh);
      const ang = p * tau;
      const tx = 240 + cos(ang) * 195,
        ty = 130 + sin(ang) * 116;
      dot(tx, ty, 8, gold);
      // Clamp indicator onto viewport border
      const cx = max(fx + 14, min(fx + fw - 14, tx));
      const cy = max(fy + 14, min(fy + fh - 14, ty));
      const dir = atan2(ty - 130, tx - 240);
      c.save();
      c.translate(cx, cy);
      c.rotate(dir);
      poly([12, 0, -7, -7, -4, 0, -7, 7], gold);
      c.restore();
      label(240, 134, "屏幕可见区", "#9bb2de", 13);
      break;
    }

    case "typewriter": {
      bg("#141936", "#232a57");
      box(44, 62, 392, 132, ink);
      c.strokeStyle = gold;
      c.lineWidth = 2;
      c.strokeRect(44, 62, 392, 132);
      const msg = "勇者，前方的峡谷起雾了，准备好二段跳再出发。";
      const speed = 4 + p * 26;
      const count = min(msg.length, floor(((t * speed) % (msg.length + 6))));
      c.fillStyle = white;
      c.textAlign = "left";
      c.font = "bold 17px system-ui";
      c.fillText(msg.slice(0, count), 66, 128);
      const cursorX = 66 + c.measureText(msg.slice(0, count)).width + 3;
      if (floor(t * 4) % 2 === 0) box(cursorX, 111, 3, 20, gold);
      label(240, 228, "速度 " + round(speed) + " 字/秒 · " + count + "/" + msg.length, mint, 13);
      break;
    }

    case "subtitles": {
      // Split high-contrast snow + night background
      box(0, 0, 240, 260, "#edf3ff");
      box(240, 0, 240, 260, "#0c1228");
      // Subtitle backing bar
      box(48, 168, 384, 48, "rgba(8,12,26," + (p * 0.9).toFixed(2) + ")");
      label(240, 198, "「前方风雪很大，先点燃火把。」", "#ffffff", 18);
      label(120, 42, "亮雪地背景", "#36466d", 13);
      label(360, 42, "暗夜景背景", "#a7b8de", 13);
      break;
    }

    case "pitchvar": {
      gridLines();
      const active = floor((t * 3.5) % 8);
      for (let i = 0; i < 8; i++) {
        const jitter = (rand(i * 17 + 3) - 0.5) * 2 * p;
        const h = 86 + jitter * 56;
        const x = 58 + i * 48;
        box(x, 200 - h, 28, h, i === active ? gold : mint);
      }
      label(
        240,
        238,
        p < 0.05 ? "固定音高（机械重复）" : "随机音高 ±" + round(p * 18) + "%",
        white,
        13,
      );
      break;
    }

    case "audiopool": {
      gridLines();
      const cap = 2 + round(p * 8);
      const head = floor((t * 3.2) % 12);
      for (let i = 0; i < 12; i++) {
        const age = (head - i + 12) % 12;
        const kept = age < cap;
        const x = 44 + i * 34;
        const h = kept ? 42 + (cap - age) * 11 : 28;
        box(x, 196 - h, 22, h, kept ? mint : "#3e466b");
      }
      label(240, 238, "最大并发声道 " + cap + " / 12（灰色为超限静音）", gold, 13);
      break;
    }

    case "crossfadeaudio": {
      gridLines();
      // Equal-power crossfade curves: cos(p*pi/2) vs sin(p*pi/2)
      c.beginPath();
      for (let i = 0; i <= 40; i++) {
        const f = i / 40,
          x = 56 + f * 368,
          y = 192 - cos((f * PI) / 2) * 116;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = blue;
      c.lineWidth = 3;
      c.stroke();

      c.beginPath();
      for (let i = 0; i <= 40; i++) {
        const f = i / 40,
          x = 56 + f * 368,
          y = 192 - sin((f * PI) / 2) * 116;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = gold;
      c.lineWidth = 3;
      c.stroke();

      const px = 56 + p * 368;
      const vA = cos((p * PI) / 2),
        vB = sin((p * PI) / 2);
      line(px, 56, px, 200, white, 2);
      dot(px, 192 - vA * 116, 7, blue);
      dot(px, 192 - vB * 116, 7, gold);
      // Animated beat pulse bars at bottom
      const beat = 0.65 + 0.35 * sin(t * 7);
      box(56, 212, 160 * vA * beat, 10, blue);
      box(264, 212, 160 * vB * beat, 10, gold);
      label(136, 244, "探索曲 " + round(vA * 100) + "%", blue, 12);
      label(344, 244, "战斗曲 " + round(vB * 100) + "%", gold, 12);
      break;
    }
  }
  c.restore();
}
