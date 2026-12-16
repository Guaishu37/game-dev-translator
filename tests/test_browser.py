"""Chromium integration checks for the atlas, interactive demos, and translator."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _harness import ROOT, SHOTS, launch_browser, serve_site

with serve_site() as base_url, sync_playwright() as playwright:
    browser = launch_browser(playwright)
    context = browser.new_context(
        viewport={"width": 1440, "height": 945},
        reduced_motion="reduce",
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base_url + "/index.html")
    cards = page.locator(".card")
    print(cards.count(), errors)
    assert cards.count() == 240 and not errors
    page.wait_for_function(
        "document.querySelector('.thumb canvas').getContext('2d').getImageData(2,2,1,1).data[3] > 0"
    )
    page.screenshot(
        path=str(ROOT / "docs/preview.png")
        if os.environ.get("UPDATE_PREVIEW")
        else str(SHOTS / "preview.png")
    )
    animated = page.evaluate("""() => {
        const canvas = document.createElement('canvas');
        canvas.width = 240; canvas.height = 130;
        canvas.getContext('2d',{willReadFrequently:true});
        return terms.filter(t => {
            const frame = (time, amount) => {
                canvas.width=240;
                demo(canvas,t.id,time,amount);
                return canvas.toDataURL();
            };
            const a = frame(.48,.62), b = frame(1.35,.62);
            if ((a !== b) !== anim(t.id)) throw Error("Playback flag mismatch: " + t.id);
            if (frame(.48,0) === frame(.48,.85) && frame(1.35,0) === frame(1.35,1) &&
                frame(.94,0) === frame(.94,1)) throw Error("No control change: "+t.id);
            return anim(t.id);
        }).length;
    }""")
    print("Animated demos:", animated)
    page.locator(".card a").first.click()
    page.screenshot(path=str(SHOTS / "test-detail.png"))
    assert page.evaluate(
        "terms.every(t=>related(t).length>0 && related(t).every(Boolean))"
    )
    # Test preset pills & side-by-side concept diff drawer
    page.locator("#presets button").first.click()
    assert page.locator("#strength").input_value() == "0"
    page.locator("#reset").click()
    assert page.locator("#strength").input_value() == "86"
    page.locator(".diffBar button").first.click()
    assert page.locator("#diffPanel").is_visible()
    page.locator(".diffBar button").first.click()
    assert not page.locator("#diffPanel").is_visible()
    # Test A/B split compare
    page.locator("#compare").click()
    page.locator("#divider").press("ArrowLeft")
    assert page.locator("#divider").input_value() == "49"
    page.locator("#pin").click()
    page.locator("#strength").press("Home")
    assert "86%" in page.locator("#aLabel").inner_text()
    page.locator("#speed").select_option(value=".25")
    page.locator("#step").click()
    page.locator("#reset").click()
    assert page.locator("#strength").input_value() == "86"
    page.locator(".related a").first.click()
    assert page.locator("#title").inner_text() == "自发光"
    page.keyboard.press("Escape")
    page.wait_for_selector("dialog", state="hidden")
    page.locator(".card a").first.click()
    for i in range(240):
        assert page.locator("dialog").is_visible()
        slider = page.locator("#strength")
        slider.press("End")
        slider.press("Home")
        assert not errors, errors
        if i == 0:
            page.get_by_label("播放", exact=True).click()
            page.get_by_label("暂停", exact=True).click()
        page.locator("#next").click()
    page.keyboard.press("Escape")
    page.wait_for_selector("dialog", state="hidden")
    page.locator(".save").first.click()
    page.reload()
    page.locator("#savedLink").click()
    page.wait_for_selector("#gallery .card:nth-child(2)", state="detached")
    assert cards.count() == 1
    page.locator("#atlasLink").click()
    page.locator("#query").fill("IK")
    assert "反向运动学" in cards.first.inner_text()
    page.locator("#query").fill("冲刺时身后留下一道蓝光，落地时镜头抖一下，不要运动模糊")
    page.locator("#query").press("Enter")
    page.wait_for_selector("#engine")
    page.locator("#engine").select_option(label="Unreal Engine")
    assert "Ribbon" in page.locator("#brief").input_value()
    assert "避免使用运动模糊" in page.locator("#brief").input_value()
    page.locator(".result a").first.click()
    page.locator("dialog .close").click()
    page.wait_for_selector("dialog", state="hidden")
    assert "Unreal" in page.locator("#brief").input_value()
    page.locator("#copyBrief").click()
    page.get_by_text("已复制", exact=True).wait_for(timeout=3000)
    page.screenshot(path=str(SHOTS / "test-translate.png"), full_page=True)
    # Test conflict detection banner in translator UI
    page.locator("#wish").fill("辉光，不要辉光")
    assert page.locator(".conflictBox").is_visible()
    page.locator("#wish").fill("冲刺时身后留下一道蓝光，落地时镜头抖一下，不要运动模糊")
    page.locator("#brief").fill("手动调整的内容")
    page.locator("#engine").select_option(label="Godot")
    assert page.locator("#manual").input_value() == "手动调整的内容"
    page.locator("#wish").fill("打击感")
    page.locator('#clarify button[data-id="shake"]').click()
    assert "镜头震动" in page.locator("#brief").input_value()
    with page.expect_download(timeout=3000) as dl:
        page.locator("#export").click()
    assert "镜头震动" in dl.value.path().read_text(encoding="utf8")
    page.locator("#atlasLink").click()
    page.locator("#query").fill("")
    page.set_viewport_size({"width": 390, "height": 844})
    page.screenshot(path=str(SHOTS / "test-mobile.png"))
    for width in (320, 390, 600, 810, 1024, 1280):
        page.set_viewport_size({"width": width, "height": 800})
        assert page.evaluate("document.documentElement.scrollWidth") <= width
    assert not errors, errors
    print("All dialogs, presets, concept diffs, conflicts, playback, persistence, translation, navigation and widths passed.")
    browser.close()
