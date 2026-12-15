// Small two-tone pixel sprites for the atlas tabs.
function sprite(i) {
  const [color, light, base, detail] = [
    [
      "#ffbd45",
      "#fff7ca",
      "M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z",
      "M2 2h4v1H2zM10 2h4v1h-4zM2 10h4v1H2zM10 10h4v1h-4z",
    ],
    [
      "#ffae34",
      "#ffed87",
      "M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z",
      "M6 5h4v1h1v3h-1v1H6V9H5V6h1z",
    ],
    [
      "#b8b4db",
      "#fff6e6",
      "M9 1h4v2h2v4h-4l-4 4v4H3v-2H1V9h4l4-4z",
      "M9 1h3v3h2v1h-4l-5 5H1V9h4l4-4z",
    ],
    [
      "#4da8fc",
      "#abfbff",
      "M0 4h4V2h6v2h5v10H0z",
      "M5 6h4v1h1v4H9v1H5v-1H4V7h1zM12 5h2v2h-2z",
    ],
    [
      "#9965f8",
      "#dcbcff",
      "M6 0h4v2h2v2h2v6h-2v2h-2v2H8v2H6v-2H4v-2H2V4h2V2h2z",
      "M6 1h3L6 6v6L3 9V5zM9 6l4-2-4 8z",
    ],
    [
      "#f46745",
      "#ffde59",
      "M8 0h2v3h2v5h2V6h1v6h-2v2h-2v2H4v-2H2v-2H1V6h2v2h2V4h3z",
      "M8 6h1v3h2v4h-1v2H6v-1H5v-3h2V9h1z",
    ],
    [
      "#f25675",
      "#ffbbba",
      "M1 4h1V2h5v2h2V2h5v2h1v6h-2v2h-2v2H9v2H7v-2H5v-2H3v-2H1z",
      "M3 4h3v1H4v2H3zM10 4h3v1h-3z",
    ],
    [
      "#49bd86",
      "#acff8e",
      "M7 0h2v2h2v3h2v2h-2v1h2v2h2v3H9v3H7v-3H1v-3h2V8h2V7H3V5h2V2h2z",
      "M7 1h2v3H7v2H5V5h1V3h1zM6 8h2v2H6v2H3v-2h3z",
    ],
    [
      "#43bad7",
      "#96f7ff",
      "M5 3h4V2h5V1h1v11h-2v1h-3v-1H9V9h4V5H9v1H7v8H5v1H2v-1H1v-3h4z",
      "M5 3h4V2h5v1H9v1H5zM2 11h3v1H2zM10 9h3v1h-3z",
    ],
  ][i];
  return (
    '<svg aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="' +
    color +
    '" d="' +
    base +
    '"/><path fill="' +
    light +
    '" d="' +
    detail +
    '"/></svg>'
  );
}
function initAdventure() {
  let preview;
  function stop() {
    cancelAnimationFrame(preview);
  }
  $("gallery").addEventListener("pointerover", (e) => {
    const c = e.target.closest(".card")?.querySelector("canvas");
    if (
      !c ||
      e.pointerType === "touch" ||
      c.closest(".card").contains(e.relatedTarget) ||
      reduced.matches
    )
      return;
    const id = c.dataset.id;
    if (!anim(id)) return;
    stop();
    const start = performance.now();
    function loop(now) {
      if (
        reduced.matches ||
        modal.open ||
        !c.isConnected ||
        !c.closest(".card").matches(":hover") ||
        now - start > 5000
      )
        return;
      demo(c, id, 0.48 + (now - start) / 1000, preset[id] ?? 0.62);
      preview = requestAnimationFrame(loop);
    }
    preview = requestAnimationFrame(loop);
  });
  $("gallery").addEventListener("pointerleave", stop);
  function shuffle(items) {
    const arr = [...items];
    for (let j = arr.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [arr[j], arr[k]] = [arr[k], arr[j]];
    }
    return arr;
  }
  // Use visual effects with distinctive previews, without term labels in the picture.
  const pool =
    "bloom spot volume particle dof trail shake ik dissolve vignette afterimage sun rim parallax shadow fog normal fov"
      .split(" ")
      .map((id) => terms.find((t) => t.id === id));
  function startQuiz() {
    const deck = shuffle(pool).slice(0, 5),
      missed = [];
    function next(i) {
      cancelAnimationFrame(frame);
      modal.innerHTML =
        closeButton +
        '<div class="challenge"><div class="eyebrow">GAMELEX QUIZ</div><h2 id="title"></h2><div id="round"></div></div>';
      if (!modal.open) modal.showModal();
      modal.scrollTop = 0;
      const round = $("round"),
        answer = deck[i];
      if (!answer) {
        $("title").textContent = "答对 " + (5 - missed.length) + " / 5 题";
        round.innerHTML =
          (missed.length ? "再看看这几个效果" : "全对！再来一轮新的挑战？") +
          '<div class="related">' +
          missed
            .map((t) => '<a href="#term/' + t.id + '">' + t.zh + " →</a>")
            .join("") +
          '</div><button id="again" class="primary">再玩一轮</button>';
        $("again").onclick = startQuiz;
        $("again").focus();
        return;
      }
      $("title").textContent = i + 1 + " / 5　图中演示了哪个术语？";
      const options = shuffle([
        answer,
        ...shuffle(pool.filter((t) => t !== answer)).slice(0, 3),
      ]);
      round.innerHTML =
        '<canvas width="720" height="390" id="riddle" aria-label="待辨认的效果示意"></canvas><div id="choices">' +
        options.map((t) => "<button>" + t.zh + "</button>").join("") +
        '</div><p role="status" id="explain"></p><button id="advance" hidden class="primary">' +
        (i === 4 ? "查看成绩" : "下一题 →") +
        "</button>";
      const start = performance.now();
      function tick(now) {
        if (!$("riddle") || !modal.open) return;
        demo(
          $("riddle"),
          answer.id,
          0.48 + (now - start) / 1000,
          preset[answer.id] ?? 0.72,
        );
        if (anim(answer.id) && !reduced.matches)
          frame = requestAnimationFrame(tick);
      }
      tick(start);
      const buttons = [...$("choices").children];
      buttons.forEach(
        (b, j) =>
          (b.onclick = () => {
            const good = options[j] === answer;
            if (!good) {
              missed.push(answer);
              b.classList.add("wrong");
            }
            buttons.forEach((btn, k) => {
              btn.disabled = true;
              btn.classList.toggle("correct", options[k] === answer);
            });
            $("explain").textContent =
              (good ? "答对了！" : "答案是") +
              answer.zh +
              " · " +
              answer.summary;
            $("advance").hidden = false;
            $("advance").focus();
          }),
      );
      $("advance").onclick = () => next(i + 1);
      buttons[0].focus({ preventScroll: true });
    }
    next(0);
  }
  $("quiz").onclick = startQuiz;
}
