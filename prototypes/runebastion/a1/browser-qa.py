from pathlib import Path
from playwright.sync_api import sync_playwright
import json
p=Path(__file__).resolve().parent
html=(p/'index.html').read_text()
out=p/'qa'
out.mkdir(exist_ok=True)
results=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,args=['--no-sandbox'])
    for w,h in [(390,844),(320,640),(1366,768)]:
        page=browser.new_page(viewport={'width':w,'height':h},device_scale_factor=1,is_mobile=w<500,has_touch=w<500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='load')
        page.locator('#start').wait_for(state='visible')
        page.screenshot(path=str(out/f'intro-{w}.png'),full_page=True)
        page.locator('#start').click()
        assert page.locator('#wave').inner_text()=='1 / 8'
        assert page.locator('#allies .sprite').count()==1
        assert page.locator('#cards [data-card]').count()==3
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.locator('#cards [data-card]').first.click()
        page.locator('#allies [data-lane="1"]').click()
        assert page.locator('#coin').inner_text()=='3'
        page.locator('#cards [data-card]').first.click()
        page.locator('#allies [data-lane="2"]').click()
        assert page.locator('#coin').inner_text()=='0'
        assert page.locator('#allies .sprite').count()==3
        page.screenshot(path=str(out/f'camp-{w}.png'),full_page=True)
        page.locator('#fight').click()
        page.locator('#skip').wait_for(state='visible')
        page.wait_for_timeout(550)
        page.screenshot(path=str(out/f'battle-{w}.png'),full_page=True)
        if page.locator('#skip').is_visible():page.locator('#skip').click()
        page.locator('#fight').wait_for(state='visible')
        assert 'Continuar' in page.locator('#fight').inner_text()
        page.locator('#fight').click()
        assert page.locator('#wave').inner_text()=='2 / 8'
        page.locator('#fight').click()
        page.locator('#skip').wait_for(state='visible')
        page.locator('#skip').click()
        page.locator('#fight').click()
        if page.locator('#relicPanel').is_visible():
            page.screenshot(path=str(out/f'relic-{w}.png'),full_page=True)
            page.locator('#relicChoices [data-relic="blade"]').click()
            assert 'Espada solar' in page.locator('#blessings').inner_text()
        assert page.locator('#wave').inner_text()=='3 / 8'
        assert not errors,errors
        results.append({'width':w,'height':h,'status':'pass','errors':errors,'intro':True,'recruit':True,'battle':True,'next_wave':True,'relic_visible_if_win':True})
        page.close()
    browser.close()
(out/'results.json').write_text(json.dumps(results,indent=2))
print(json.dumps(results))
