// Read a small luminance map. All evidence is measured from the displayed media.
function sampleFrame(source) {
  const w = source.videoWidth || source.naturalWidth || source.width,
    h = source.videoHeight || source.naturalHeight || source.height;
  const scale = Math.min(1, 192 / Math.max(w, h));
  const c = document.createElement("canvas"),
    W = (c.width = Math.round(w * scale)),
    H = (c.height = Math.round(h * scale));
  if (Math.min(W, H) < 32)
    throw Error("请换一张尺寸大一些、长宽比较常规的画面。");
  const ctx = c.getContext("2d");
  ctx.drawImage(source, 0, 0, W, H);
  const rgba = ctx.getImageData(0, 0, W, H).data;
  const y = new Float32Array(W * H);
  let sum = 0,
    cast = 0;
  for (let k = 0; k < y.length; k++) {
    const i = k * 4,
      a = rgba[i + 3] / 255;
    sum += y[k] =
      a * (0.213 * rgba[i] + 0.715 * rgba[i + 1] + 0.072 * rgba[i + 2]);
    cast += a * (rgba[i] - rgba[i + 2]);
  }
  return { y, W, H, mean: sum / y.length, cast: cast / y.length };
}
function visualClues({ y, W, H, mean, cast }) {
  const out = [],
    n = y.length,
    corner = [[], [], [], []],
    center = [],
    edges = [],
    inside = [],
    outside = [];
  const avg = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length);
  let variance = 0;
  for (let i = 0; i < n; i++) {
    const x = i % W,
      r = Math.floor(i / W),
      u = Math.abs((x + 0.5) / W - 0.5),
      v = Math.abs((r + 0.5) / H - 0.5);
    variance += (y[i] - mean) ** 2;
    if (u > 0.34 && v > 0.34)
      corner[(x > W / 2 ? 1 : 0) + (r > H / 2 ? 2 : 0)].push(y[i]);
    if (u < 0.2 && v < 0.2) center.push(y[i]);
    if (Math.max(u, v) > 0.36 && Math.min(u, v) < 0.26) edges.push(y[i]);
    if (x > 0 && r > 0)
      (u < 0.23 && v < 0.28 ? inside : outside).push(
        Math.abs(y[i] - y[i - 1]) + Math.abs(y[i] - y[i - W]),
      );
  }
  if (variance / n < 45) return [];
  // Connected bright regions, with two concentric rings to distinguish a halo from a hard edge.
  const mask = y.map((v) => +(v > Math.max(163, mean + 65)));
  let dots = 0,
    glow = 0;
  for (let i = 0; i < n; i++) {
    if (!mask[i]) continue;
    const component = [i];
    mask[i] = 0;
    let x = 0,
      r = 0;
    for (const j of component) {
      x += j % W;
      r += Math.floor(j / W);
      for (const k of [j - 1, j + 1, j - W, j + W])
        if (mask[k] && Math.abs((k % W) - (j % W)) < 2) {
          mask[k] = 0;
          component.push(k);
        }
    }
    const size = component.length;
    if (size <= Math.max(6, n * 0.0007)) dots++;
    if (size < 5 || size > n * 0.18) continue;
    x /= size;
    r /= size;
    const rad = Math.sqrt(size / Math.PI),
      ring = (d) => {
        const values = [];
        for (let a = 0; a < 24; a++) {
          const px = Math.round(x + Math.cos((a * Math.PI) / 12) * d),
            py = Math.round(r + Math.sin((a * Math.PI) / 12) * d);
          if (px >= 0 && py >= 0 && px < W && py < H)
            values.push(y[py * W + px]);
        }
        return values.length >= 12 ? avg(values) : NaN;
      };
    const near = ring(rad * 1.3 + 1),
      far = ring(rad * 2.2 + 4);
    if (near < 180 && near - far > 25 && near > mean + 20)
      glow = Math.max(glow, near - far);
  }
  if (glow)
    out.push([
      "bloom",
      "亮区周围的近圈比外圈亮约 " +
        Math.round(glow) +
        " 级（0–255）。调低辉光后，光晕是否缩小？",
    ]);
  if (dots >= 14)
    out.unshift([
      "particle",
      "找到 " +
        dots +
        " 个分散的小亮点。观察它们是否反复生成、移动和消失，也可能是固定星点。",
    ]);
  const mid = avg(center),
    sides = avg(edges),
    corners = corner.map(avg);
  if (
    mid > 50 &&
    Math.max(...corners) < mid * 0.66 &&
    sides < mid * 0.85 &&
    sides > avg(corners) * 1.5 + 2
  )
    out.push([
      "vignette",
      "四角平均亮度比中心低 " +
        Math.round(100 - (100 * avg(corners)) / mid) +
        "%。移动镜头时，暗边是否始终贴着屏幕？",
    ]);
  if (
    avg(inside) > 12 &&
    avg(outside) > 1.5 &&
    avg(inside) > avg(outside) * 3.1
  )
    out.push([
      "dof",
      "中心的相邻像素亮度差约为外围的 " +
        (avg(inside) / avg(outside)).toFixed(1) +
        " 倍。焦点变化时，清晰区域也会移动吗？",
    ]);
  if (Math.abs(cast) > 32)
    out.push([
      "grade",
      "平均" +
        (cast > 0 ? "红" : "蓝") +
        "色通道比" +
        (cast > 0 ? "蓝" : "红") +
        "色高 " +
        Math.round(Math.abs(cast)) +
        " 级。整幅画面都偏色，还是场景本身有这种颜色？",
    ]);
  return out;
}
// Search small translations on a grid. Ignore cuts and one-way pans.
function motionClues(frames) {
  let reversals = 0,
    previous,
    range = frames.map((f) => f.mean);
  const clues = [],
    delta = Math.max(...range) - Math.min(...range);
  for (let j = 1; j < frames.length; j++) {
    const { y, W, H, mean } = frames[j],
      old = frames[j - 1];
    if (old.W !== W || old.H !== H) return [];
    let best = Infinity,
      base,
      shift;
    for (let dx = -6; dx <= 6; dx++)
      for (let dy = -6; dy <= 6; dy++) {
        let sum = 0;
        for (let r = 7; r < H - 7; r += 3)
          for (let x = 7; x < W - 7; x += 3) {
            const i = r * W + x;
            sum += Math.abs(y[i + dx + dy * W] - mean - old.y[i] + old.mean);
          }
        if (!dx && !dy) base = sum;
        if (sum < best) {
          best = sum;
          shift = [dx, dy];
        }
      }
    if (best < base * 0.62) {
      if (previous && previous[0] * shift[0] + previous[1] * shift[1] < 0)
        reversals++;
      previous = shift;
    } else previous = null;
  }
  if (reversals >= 2)
    clues.push([
      "shake",
      "连续采样中整幅画面的位移方向反转了 " +
        reversals +
        " 次。确认有无短促震动或往返移动。",
    ]);
  if (delta > 30)
    clues.push([
      "exposure",
      "这段画面的平均亮度变化约 " +
        Math.round(delta) +
        " 级。确认是明暗适应，还是灯光变化或剪辑。",
    ]);
  return clues;
}
(function setupScanner() {
  let url,
    revision = 0,
    controller;
  const media = $("media"),
    note = $("scanNote"),
    clues = $("clues");
  function clear() {
    revision++;
    controller?.abort();
    const video = media.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    media.replaceChildren();
    if (url) URL.revokeObjectURL(url);
    url = null;
    $("file").value = "";
    $("placeholder").hidden = false;
    $("forget").hidden = true;
    note.textContent = "建议截取游戏画面，尽量避开黑边、字幕和菜单。";
    clues.innerHTML =
      "<h2>从画面里找线索</h2><p>先选文件，或试试内置样片。视频暂停后可分析附近的运动和明暗变化。</p><p>这里会给出候选术语和判断依据。相似的效果可能来自不同技术，点开演示再决定是否采用。</p>";
  }
  function show(list) {
    clues.innerHTML =
      "<h2>候选效果 · " +
      list.length +
      "</h2>" +
      (list.length
        ? "<small>点术语看演示，勾选符合原意的效果。</small>"
        : '<p>没有找到明显线索。试试换一帧，或去 <a href="#translate">描述一下变化 →</a></p>') +
      list
        .map(([id, msg]) => {
          const t = terms.find((t) => t.id === id);
          return (
            '<label><input type="checkbox" value="' +
            id +
            '" aria-label="采用' +
            t.zh +
            '"><a href="#term/' +
            id +
            '">' +
            t.zh +
            " · " +
            t.en +
            " ↗</a><small>" +
            msg +
            "</small></label>"
          );
        })
        .join("") +
      (list.length
        ? '<button id="adopt" class="primary" disabled>补充到翻译器 →</button>'
        : "");
    const boxes = () => Array.from(clues.querySelectorAll("input:checked"));
    clues.onchange = () => {
      $("adopt").disabled = !boxes().length;
    };
    if ($("adopt"))
      $("adopt").onclick = () => {
        const wish = $("wish"),
          next = wish.value.trim();
        const value = [
          next,
          ...boxes().map((b) => terms.find((t) => t.id === b.value).zh),
        ]
          .filter(Boolean)
          .join("，");
        if (value.length > wish.maxLength)
          return toast("请先缩短翻译器里的描述");
        wish.value = value;
        analyze();
        location.hash = "translate";
      };
  }
  function mount(el) {
    $("placeholder").hidden = true;
    $("forget").hidden = false;
    media.replaceChildren(el);
  }
  function inspect(el) {
    show(visualClues(sampleFrame(el)));
    note.textContent = "已检查亮区、四角、局部细节和色调。结果仅供对照。";
  }
  $("samples").onclick = (e) => {
    const id = e.target.dataset.sample;
    if (!id) return;
    clear();
    const c = document.createElement("canvas");
    c.width = 720;
    c.height = 390;
    demo(c, id, 0.48, 0.94);
    mount(c);
    inspect(c);
  };
  function waitForMedia(el, event, signal) {
    return new Promise((resolve, reject) => {
      const end = (e) => {
        clearTimeout(timer);
        signal.removeEventListener("abort", end);
        el.removeEventListener(event, end);
        el.removeEventListener("error", end);
        if (e?.type === event) resolve();
        else
          reject(
            Error("无法读取画面。请改用 PNG、JPEG、WebP 或浏览器支持的视频。"),
          );
      };
      const timer = setTimeout(end, 12000);
      el.addEventListener(event, end);
      el.addEventListener("error", end);
      signal.addEventListener("abort", end);
    });
  }
  function videoControls(video, token, signal) {
    const button = document.createElement("button");
    button.className = "primary";
    button.id = "sampleClip";
    button.textContent = "分析当前帧附近";
    media.append(button);
    note.textContent =
      "拖动进度条选到效果最明显的一刻，再分析附近约半秒的变化。";
    button.onclick = async () => {
      video.pause();
      video.controls = false;
      button.disabled = true;
      const t = video.currentTime;
      const seek = async (time) => {
        if (Math.abs(video.currentTime - time) < 0.001 && !video.seeking)
          return;
        const done = waitForMedia(video, "seeked", signal);
        video.currentTime = time;
        await done;
      };
      try {
        note.textContent = "正在本机逐帧对照…";
        const frames = [],
          duration = video.duration;
        if (Number.isFinite(duration) && duration > 0.12) {
          const span = Math.min(duration * 0.94, 0.54),
            start = Math.max(0, Math.min(t - span / 2, duration * 0.98 - span));
          for (let j = 0; j < 7; j++) {
            await seek(start + (j * span) / 6);
            if (token !== revision) return;
            frames.push(sampleFrame(video));
          }
          await seek(t);
        }
        if (token !== revision) return;
        show([...motionClues(frames), ...visualClues(sampleFrame(video))]);
        note.textContent =
          t.toFixed(2) +
          " 秒 · " +
          (frames.length
            ? "已对照附近 7 帧，检查往返位移和亮度变化。"
            : "视频太短或时长未知，仅分析当前帧。");
      } catch (e) {
        if (token === revision)
          note.textContent = "逐帧读取失败，请换一段视频或改用截图。";
      } finally {
        video.controls = true;
        button.disabled = false;
      }
    };
  }
  async function load(file) {
    if (!file) return;
    clear();
    const token = revision,
      isVideo = file.type.startsWith("video/");
    if (!isVideo && !/^image\/(png|jpeg|webp)$/.test(file.type))
      return (note.textContent =
        "不支持此格式。请使用 PNG、JPEG、WebP 或视频。");
    if (file.size > (isVideo ? 200 : 20) * 1024 * 1024)
      return (note.textContent =
        "请使用 20 MB 以内的图片或 200 MB 以内的视频。");
    const el = document.createElement(isVideo ? "video" : "img");
    controller = new AbortController();
    const signal = controller.signal;
    if (isVideo) {
      el.controls = true;
      el.muted = true;
      el.playsInline = true;
      el.preload = "auto";
    } else el.alt = "待分析的本地截图";
    mount(el);
    note.textContent = "正在读取本地文件…";
    try {
      const loaded = waitForMedia(el, isVideo ? "loadeddata" : "load", signal);
      el.src = url = URL.createObjectURL(file);
      await loaded;
      if (token !== revision) return;
      inspect(el);
      if (isVideo) videoControls(el, token, signal);
    } catch (e) {
      if (token === revision) {
        clear();
        note.textContent = e.message;
      }
    }
  }
  $("file").onchange = (e) => load(e.target.files[0]);
  $("pick").onclick = () => $("file").click();
  $("forget").onclick = clear;
  const drop = $("drop");
  drop.ondragover = (e) => {
    e.preventDefault();
    drop.classList.add("over");
  };
  drop.ondragleave = () => drop.classList.remove("over");
  drop.ondrop = (e) => {
    e.preventDefault();
    drop.classList.remove("over");
    load(e.dataTransfer.files[0]);
  };
  clear();
})();
