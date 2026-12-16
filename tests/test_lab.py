"""Integration tests for the WebGL 2 laboratory and the no-WebGL fallback path."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _harness import SHOTS, launch_browser, serve_site

with serve_site() as base_url, sync_playwright() as pw:
    url = base_url + "/lab.html"
    browser = launch_browser(pw, webgl=True)
    page = browser.new_page(viewport={"width": 1380, "height": 900})
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda msg: print(msg.text[:600]) if msg.type == "warning" else None)
    page.goto(url)
    assert page.locator("#viewport").is_visible(), errors
    viewport = page.locator("#viewport")
    for key in ("light", "material", "rig"):
        page.locator(f'.tabs a[href="#{key}"]').click()
        page.wait_for_selector('.tabs .active[href="#' + key + '"]')
        page.wait_for_function("!stepFrame")
        page.screenshot(path=str(SHOTS / f"test-{key}.png"))
        rect = viewport.bounding_box()

        def draw():
            page.wait_for_function("!stepFrame")
            page.evaluate(
                "() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done())))"
            )
            return viewport.screenshot()

        before = draw()
        page.mouse.move(rect["x"] + rect["width"] * 0.68, rect["y"] + rect["height"] * 0.48)
        page.mouse.down()
        page.mouse.move(
            rect["x"] + rect["width"] * 0.82, rect["y"] + rect["height"] * 0.72, steps=5
        )
        page.mouse.up()
        assert draw() != before, key
        page.locator("#restore").click()
        assert draw() == before, key
        if key == "rig":
            page.locator("#x").press("End")
            page.get_by_text("目标超出臂展", exact=False).wait_for()
            page.locator("#fk").click()
            page.locator("#b").press("Home")
            assert draw() != before
    assert page.evaluate("""() => {
      const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
      for(let x=-200;x<=250;x+=25)for(let y=30;y<=255;y+=15)
      for(let pole of [-140,0,110]){
        const {A,B,C,target,reachable}=arm({x,y,pole},true);
        if(Math.abs(dist(A,B)-1.25)>1e-6||Math.abs(dist(B,C)-1.25)>1e-6)return false;
        if(reachable&&dist(C,target)>1e-6)return false;
      }return true;
    }""")
    page.set_viewport_size({"width": 360, "height": 780})
    page.screenshot(path=str(SHOTS / "test-labphone.png"))
    assert page.evaluate("document.documentElement.scrollWidth") <= 360
    assert not errors, errors
    page = browser.new_page()
    page.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...rest){
        return type==='webgl2'?null:get.call(this,type,...rest)
      }""")
    page.goto(url + "#rig")
    assert page.locator("#fallback").is_visible()
    before = page.locator("#simple").screenshot()
    page.locator("#simpleRange").press("Home")
    assert page.locator("#simple").screenshot() != before
    browser.close()
    print("Validated WebGL rendering, 3 drag paths, resets, 912 IK targets, FK and fallback.")
