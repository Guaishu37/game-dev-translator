// One fixed-step round. No autoplay or continuous movement outside the level.
(() => {
  let run, frame, then, elapsed;
  const draw = () => platformDemo($("stage"), "field", 0, 0, run);
  function reset() {
    cancelAnimationFrame(frame);
    run = { x: 56, y: 210, v: 0, count: 0, trail: [], got: false, done: false };
    $("result").textContent = "按一下起跳，角色会自动向右移动。";
    $("weightValue").value = $("weight").value + " px/s²";
    $("leap").textContent = "起跳";
    draw();
  }
  function finish(reason) {
    run.done = true;
    $("result").textContent = reason;
    $("leap").textContent = "再试一次";
  }
  function advance(dt) {
    const y = run.y;
    run.v += Number($("weight").value) * dt;
    run.y += run.v * dt;
    if (run.y < 38) {
      run.y = 38;
      run.v = 0;
    }
    run.x = Math.min(440, run.x + 172 * dt);
    if (Math.hypot(run.x - 292, run.y - 16 - 63) < 26) run.got = true;
    if (run.x >= 313 && y <= 160 && run.y >= 160 && run.v > 0) {
      run.y = 160;
      finish(
        (run.got ? "★ 已拿到星币！" : "落地成功！试着在空中靠近星币。") +
          "　起跳 " +
          run.count +
          " 次",
      );
    } else if (run.y > 290)
      finish(
        run.count === 1
          ? "没跳过断崖。试试降低重力或打开二段跳。"
          : "离落点还差一点。试试在跳到最高处时再按一次。",
      );
    if (!run.trail.length || run.x - run.trail.at(-1)[0] > 6)
      run.trail.push([run.x, run.y - 16]);
  }
  function tick(now) {
    if ($("field").hidden || $("modal").open || document.hidden) return reset();
    elapsed += Math.min(0.05, (now - then) / 1000);
    then = now;
    while (elapsed >= 1 / 120 && !run.done) {
      advance(1 / 120);
      elapsed -= 1 / 120;
    }
    draw();
    if (!run.done) frame = requestAnimationFrame(tick);
  }
  function jump() {
    if (run.done) reset();
    if (run.count >= ($("airJump").checked ? 2 : 1)) return;
    if (!run.count) {
      then = performance.now();
      elapsed = 0;
      frame = requestAnimationFrame(tick);
    }
    run.v = -240;
    run.count++;
    $("leap").textContent =
      run.count === 1 && $("airJump").checked ? "再跳一次" : "飞行中";
    $("result").textContent =
      run.count === 2
        ? "已在空中起跳。"
        : $("airJump").checked
          ? "还能再跳一次。"
          : "单跳模式。";
  }
  $("weight").oninput = $("airJump").onchange = $("restart").onclick = reset;
  $("playField").onclick = $("leap").onclick = jump;
  document.addEventListener("keydown", (e) => {
    if (
      e.code !== "Space" ||
      $("field").hidden ||
      $("modal").open ||
      e.target.matches("input, a, button:not(#leap,#playField)")
    )
      return;
    e.preventDefault();
    if (!e.repeat) jump();
  });
  window.addEventListener("hashchange", () => {
    if (!run.done && run.count) reset();
  });
  reset();
})();
