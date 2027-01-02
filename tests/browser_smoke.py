"""Real Chromium smoke. Generated WAVs only, no personal content or third-party requests."""
import os, tempfile, wave, struct, math, time
from pathlib import Path
from playwright.sync_api import sync_playwright
def wav(path,hz,seconds):
    with wave.open(str(path),'wb') as w:
        w.setparams((1,2,8000,0,'NONE','not compressed'))
        w.writeframes(b''.join(struct.pack('<h',int(1000*math.sin(2*math.pi*hz*i/8000))) for i in range(int(8000*seconds))))
with tempfile.TemporaryDirectory() as d, sync_playwright() as p:
    path=Path(d);a=path/'fixture-a.wav';b=path/'fixture-b.wav';bad=path/'fixture-bad.wav'
    wav(a,440,1.2);wav(b,550,60);bad.write_bytes(b'not audio')
    opts={'args':['--no-sandbox','--disable-dev-shm-usage','--mute-audio']}
    if os.environ.get('CHROMIUM_EXECUTABLE'):opts['executable_path']=os.environ['CHROMIUM_EXECUTABLE']
    browser=p.chromium.launch(**opts)
    ctx=browser.new_context(viewport={'width':390,'height':844})
    page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.clock.install()
    page.goto(os.environ.get('PHIAGORA_TEST_URL','http://127.0.0.1:4175/'))
    page.get_by_text('Ready. Press Play',exact=False).wait_for()
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    page.get_by_label('Choose local audio').set_input_files([str(a),str(b)])
    page.get_by_text('2 local recording(s) saved.').wait_for()
    page.get_by_role('button',name='Play / Resume').click()
    page.wait_for_function("document.querySelector('audio').currentTime>0.2 && !document.querySelector('audio').paused")
    page.get_by_role('button',name='Queue (2)').click()
    page.wait_for_function("document.querySelector('.player strong').textContent==='fixture-b.wav' && !document.querySelector('audio').paused")
    page.wait_for_function("document.querySelector('audio').currentTime>0.3")
    page.get_by_role('button',name='Pause',exact=True).click()
    position=page.locator('audio').evaluate('(a)=>a.currentTime')
    assert position>0
    page.wait_for_timeout(300)
    page.evaluate('navigator.serviceWorker.ready')
    page.wait_for_function('navigator.serviceWorker.controller !== null')
    ctx.set_offline(True);page.reload()
    page.get_by_text('Ready. Press Play',exact=False).wait_for()
    page.wait_for_function("document.querySelector('.player strong').textContent==='fixture-b.wav'")
    page.wait_for_function("document.querySelector('audio').readyState>=1 && document.querySelector('audio').currentTime>0.2")
    assert page.locator('audio').evaluate('(a)=>a.paused')
    page.get_by_role('button',name='Play / Resume').click()
    page.wait_for_function("!document.querySelector('audio').paused")
    page.get_by_role('button',name='Pause',exact=True).click()
    page.get_by_label('Choose local audio').set_input_files(str(bad))
    page.get_by_text('1 local recording(s) saved.').wait_for()
    page.locator('article').filter(has_text='fixture-bad.wav').get_by_role('button',name='Play',exact=True).click()
    page.get_by_text('Recording unavailable.',exact=False).wait_for()
    assert page.locator('audio').evaluate('(a)=>a.paused')
    page.locator('article').filter(has_text='fixture-b.wav').get_by_role('button',name='Play',exact=True).click()
    page.wait_for_function("!document.querySelector('audio').paused")
    page.get_by_label('Sleep timer').select_option('15')
    page.wait_for_function("document.querySelector('.player select:last-of-type') !== null && Array.from(document.querySelectorAll('.player select')).some(s=>s.value==='active')")
    page.clock.run_for(1000)
    assert not page.locator('audio').evaluate('(a)=>a.paused')
    page.clock.fast_forward(16*60*1000)
    page.clock.run_for(1000)
    page.get_by_text('Sleep timer ended.').wait_for()
    assert page.locator('audio').evaluate('(a)=>a.paused')
    assert not errors,errors
    print('PASS: mobile viewport, local WAV import, native ended transition, view continuity, pause checkpoint, offline shell and blob resume, invalid audio refusal, accelerated sleep timer')
    browser.close()
