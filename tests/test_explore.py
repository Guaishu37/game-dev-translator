"""Local browser acceptance checks for the adventure, scanner and plugin playground."""
import os
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "dist/site" if (ROOT / "dist/site/index.html").is_file() else ROOT / "web"
SHOTS = ROOT / "dist/screenshots"
SHOTS.mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None)
    p = browser.new_page(viewport={'width':1360, 'height':880}, reduced_motion='reduce')
    errors, requests = [], []
    p.set_default_timeout(8000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('request', lambda r: requests.append(r.url) if r.url.startswith('http') else None)
    p.goto((SITE / 'index.html').resolve().as_uri())
    el = p.locator
    for id in ('bloom','trail','fog'):
        el(f'.world a[href="#term/{id}"]').click()
        assert p.url.endswith('/'+id)
        p.keyboard.press('Escape')
        p.wait_for_selector('dialog', state='hidden')
    el('.fieldLink').click()
    el('#playField').wait_for()
    p.screenshot(path=str(SHOTS / "test-field.png"))
    p.keyboard.press('Space')
    p.wait_for_timeout(640)
    p.keyboard.press('Space')
    el('#result').get_by_text('已拿到星币',exact=False).wait_for()
    el('#airJump').uncheck()
    el('#weight').press("Home")
    el('#playField').click()
    el('#result').get_by_text('起跳 1 次',exact=False).wait_for()
    el('#field a[href="#term/gravity"]').click()
    p.keyboard.press("Escape")
    p.wait_for_url("**/index.html#field")
    for width in (320,390,840,1024):
        p.set_viewport_size({"width":width,"height":800})
        assert p.evaluate("document.documentElement.scrollWidth")<=width
    p.set_viewport_size({"width":1360,"height":880})
    el("#atlasLink").click()
    el('#quiz').click()
    correct = 0
    for i in range(5):
        el('#choices button').first.click()
        assert el('#choices button:disabled').count()==4
        correct += el('#choices button').first.evaluate("b=>Number(b.classList.contains('correct'))")
        el('#advance').click()
    assert f'{correct} / 5' in el('#title').inner_text()
    assert el('#round a').count()==5-correct
    el('#again').click()
    assert '1 / 5' in el('#title').inner_text()
    p.keyboard.press('Escape')
    el('#visionLink').click()
    for id in ('bloom','particle','vignette'):
        el(f'[data-sample={id}]').click()
        assert el(f'#clues input[value={id}]').count()==1,id
    el('#clues a').first.click()
    p.keyboard.press('Escape')
    el('#clues input').first.check()
    el('#adopt').click()
    assert '暗角' in el('#brief').input_value()
    el('#wish').fill('背景虚一点，镜头不要晃')
    assert '建议验收' in el('#brief').input_value() and '避免使用镜头震动' in el('#brief').input_value()
    el('#engine').select_option(label='Unity')
    el('#codePrompt').click()
    def prompt(): return el('#codeText').input_value()
    assert 'Unity' in prompt() and '#term/dof' in prompt() and '排除 镜头震动' in prompt()
    el('.result input').first.uncheck()
    assert not el('#codeText').is_visible()
    el('#codePrompt').click()
    assert '#term/dof' not in prompt() and '#term/shake' in prompt()
    el('#brief').fill('保留我的修改')
    el('#codePrompt').click()
    assert '保留我的修改' in prompt()
    el('#copyCode').click()
    el('#visionLink').click()
    el('#file').set_input_files(str(ROOT / 'docs/preview.png'))
    p.wait_for_function("document.getElementById('scanNote').textContent.includes('已检查')")
    el('#forget').click()
    assert not el('#media img').count()
    el('#file').set_input_files({'name':'broken.png','mimeType':'image/png','buffer':b'bad'})
    el('#scanNote').get_by_text('无法读取',exact=False).wait_for()
    assert p.evaluate("""()=>{
      const c=document.createElement('canvas');c.width=192;c.height=108;
      const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,192,108);
      if(visualClues(sampleFrame(c)).length)return false;
      const frames=Array.from({length:7},(_,j)=>{
        g.fillStyle=j%2?'#111':'#555';g.fillRect(0,0,192,108);
        g.fillStyle='#eee';
        for(let x=0;x<192;x+=23)g.fillRect(x+(j%2)*3,12,8,80);
        return sampleFrame(c)
      });
      return ['shake','exposure'].every(k=>motionClues(frames).some(([id])=>k===id))
    }""")
    # Construct a real WebM in memory without reading private files.
    p.evaluate("""async()=>{
      const c=document.createElement('canvas');c.width=320;c.height=180;
      const stream=c.captureStream(25),rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8'});
      const done=new Promise(resolve=>rec.ondataavailable=e=>resolve(e.data));
      rec.start();
      const g=c.getContext('2d');
      for(let i=0;i<25;i++){
        g.fillStyle=i%6<3?'#121212':'#eee';g.fillRect(0,0,320,180);
        g.fillStyle='#619';g.fillRect(i*5,20,40,70);
        await new Promise(r=>setTimeout(r,42))
      }
      rec.stop();const b=await done;
      stream.getTracks().forEach(t=>t.stop());
      const transfer=new DataTransfer();
      transfer.items.add(new File([b],'play.webm',{type:'video/webm'}));
      const f=document.getElementById('file');f.files=transfer.files;f.dispatchEvent(new Event('change'))
    }""")
    el('#sampleClip').wait_for()
    el('#media video').evaluate("async v=>{v.muted=true;await v.play();await new Promise(r=>v.onended=r)}")
    el('#sampleClip').click()
    p.wait_for_function("document.getElementById('scanNote').textContent.includes('7 帧')")
    assert el('#clues input[value=exposure]').count()
    print(el('#scanNote').inner_text())
    el('#forget').click()
    el('#connectLink').click()
    assert json.loads(el('#toolOutput').inner_text())['exclude'][0]['id']=='shake'
    el('#toolName').select_option('gamelex_lookup')
    assert json.loads(el('#toolOutput').inner_text())['matches'][0]['id']=='ik'
    p.screenshot(path=str(SHOTS / 'test-connect.png'))
    for tab in ('dsh','editor','doubao'):
        el(f'[data-platform="{tab}"]').click()
        assert el('#'+tab).is_visible()
        for link in el('#'+tab+' a[download]').all():
            assert (SITE / link.get_attribute('href')).resolve().is_file()
    for target in ('connect','vision','translate','atlas'):
        el('#'+target+'Link').click()
        p.wait_for_url('**/index.html#'+target)
        for w in (320,375,390,490,620,746,860,946,1064,1280):
            p.set_viewport_size({'width':w,'height':800})
            assert p.evaluate('document.documentElement.scrollWidth')<=w,(target,w)
    assert not errors and not requests,(errors,requests)
    print("Hotspots, quiz, scanner, WebM, SDK, offline operation and widths passed.")
    browser.close()
