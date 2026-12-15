"""Optional Chromium integration checks. Run from the project root."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get('CHROME_PATH') or None)
    page = browser.new_page(viewport={'width':1440, 'height':945}, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(Path('index.html').resolve().as_uri())
    cards = page.locator('.card')
    print(cards.count(), errors)
    assert cards.count() == 56 and not errors
    page.screenshot(path='preview.png')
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
    print('Animated demos:',animated)
    page.locator('.card a').first.click()
    page.screenshot(path='test-detail.png')
    for i in range(56):
        assert page.locator('dialog').is_visible()
        slider = page.locator('#strength')
        slider.press('End')
        slider.press('Home')
        assert not errors, errors
        if i==0:
            page.get_by_label('播放',exact=True).click()
            page.get_by_label('暂停',exact=True).click()
        page.locator('#next').click()
    page.keyboard.press('Escape')
    page.wait_for_selector('dialog',state='hidden')
    page.locator('.save').first.click()
    page.reload()
    page.locator('#savedLink').click()
    page.wait_for_selector('#gallery .card:nth-child(2)',state='detached')
    assert cards.count()==1
    page.locator('#atlasLink').click()
    page.locator('#query').fill('IK')
    assert '反向运动学' in cards.first.inner_text()
    page.locator('#query').fill('冲刺时身后留下一道蓝光，落地时镜头抖一下，不要运动模糊')
    page.locator('#query').press('Enter')
    page.wait_for_selector('#engine')
    page.locator('#engine').select_option(label='Unreal Engine')
    assert 'Ribbon' in page.locator('#brief').input_value()
    assert '避免使用运动模糊' in page.locator('#brief').input_value()
    page.locator('.result a').first.click()
    page.locator('dialog .close').click()
    page.wait_for_selector('dialog',state='hidden')
    assert 'Unreal' in page.locator('#brief').input_value()
    page.locator('#copyBrief').click()
    page.get_by_text('已复制',exact=True).wait_for(timeout=3000)
    page.screenshot(path='test-translate.png',full_page=True)
    page.locator('#atlasLink').click()
    page.locator('#query').fill('')
    page.set_viewport_size({'width':390, 'height':844})
    page.screenshot(path='test-mobile.png')
    for width in (320,390,600,810,1024,1280):
        page.set_viewport_size({'width':width, 'height':800})
        assert page.evaluate("document.documentElement.scrollWidth") <= width
    assert not errors, errors
    print('All dialogs, range endpoints, playback, persistence, translation, navigation and widths passed.')
    browser.close()
