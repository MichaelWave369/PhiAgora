"""Test source-queue UI without claiming real provider playback; intercept with generated WAV."""
import io,os,wave
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 opts={'args':['--no-sandbox','--disable-dev-shm-usage','--mute-audio']}
 if os.environ.get('CHROMIUM_EXECUTABLE'):opts['executable_path']=os.environ['CHROMIUM_EXECUTABLE']
 b=p.chromium.launch(**opts);c=b.new_context(viewport={'width':390,'height':844})
 page=c.new_page();attempts=[];stream=io.BytesIO()
 with wave.open(stream,'wb') as w:w.setparams((1,2,8000,0,'NONE','not compressed'));w.writeframes(b'\x00\x00'*8000*2)
 def fixture(route):
  attempts.append(route.request.url);route.fulfill(status=200,content_type='audio/wav',body=stream.getvalue())
 page.route('https://www.archive.org/download/**',fixture)
 page.goto(os.environ.get('PHIAGORA_TEST_URL','http://127.0.0.1:4175/'))
 page.get_by_text('Ready. Press Play',exact=False).wait_for()
 assert not attempts
 assert page.locator("article.edition").count()==33
 for name,count in [("Original library",10),("Shadow and self",3),("Nature and the hills",5),("Bridge builders",4),("Wonder with receipts",4),("Keys of mind",4),("Liberty, verse, and the candle",3)]:
  assert page.get_by_role("region",name=name,exact=True).locator("article.edition").count()==count
 assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
 page.locator('article.edition').filter(has_text='Carl Gustav Jung').get_by_role('button',name='Play edition').click()
 page.get_by_role('button',name='Queue (43)').wait_for()
 page.wait_for_function("!document.querySelector('audio').paused && document.querySelector('audio').currentTime>0.1")
 page.wait_for_function("document.querySelector('.player strong').textContent.includes('On the Psychology and Pathology')")
 page.wait_for_function("document.querySelector('audio').currentSrc.includes('_01_jung_64kb.mp3') && !document.querySelector('audio').paused && document.querySelector('audio').currentTime>0.1")
 assert len(attempts)>=2 and all('/collectedpapersonanalyticalpsychology_2011_librivox/' in x for x in attempts)
 page.get_by_role('button',name='Pause',exact=True).click()
 page.get_by_role('button',name='Play bedtime queue · 90 min timer').click()
 page.get_by_role('button',name='Queue (22)').wait_for()
 page.wait_for_function("document.querySelector('audio').currentSrc.includes('/book_of_tea_librivox/') && !document.querySelector('audio').paused")
 assert page.get_by_label('Sleep timer').input_value()=='active'
 assert page.get_by_label('Repeat').input_value()=='off'
 page.get_by_role('button',name='Pause',exact=True).click()
 assert page.get_by_role('link',name='Alan Watts · Official listening and streaming').count()==1
 page.get_by_role('region',name='Bridge builders',exact=True).locator('article.edition').filter(has_text='Ralph Waldo Emerson').get_by_role('button',name='Add edition').click()
 page.get_by_role('button',name='Queue (23)').wait_for()
 page.get_by_role('region',name='Bridge builders',exact=True).locator('article.edition').filter(has_text='Ralph Waldo Emerson').get_by_role('button',name='Chapters').click()
 page.get_by_text('Showing chapters of Self-Reliance',exact=False).wait_for()
 print('PASS: no remote prefetch, Jung 43-section queue, actual native ended transitions with synthetic intercepted media, mobile layout, link-only portal')
 b.close()
