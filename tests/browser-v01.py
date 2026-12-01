import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
html = Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[1]/'prototypes/pista/v0.1/index.html'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    results=[]
    for width,height in [(1366,768),(390,844),(320,640)]:
        page=browser.new_page(viewport={'width':width,'height':height})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.set_content(html.read_text(encoding="utf-8"))
        assert page.locator('#turn').inner_text()=='1/12'
        initial=page.locator('#queue').inner_text()
        assert page.locator('.plane').count()==3
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('.plane:not([disabled])').first.click()
        assert page.locator('#turn').inner_text()=='2/12'
        assert int(page.locator('#score').inner_text())>0
        page.locator('#same').click()
        assert page.locator('#queue').inner_text()==initial
        assert page.locator('#score').inner_text()=='0'
        for _ in range(12):
            if page.locator('#wait').is_disabled(): break
            page.locator('#wait').click()
        assert page.locator('#result').inner_text()
        assert page.locator('#wait').is_disabled()
        assert page.locator('.plane:not([disabled])').count()==0
        page.locator('#restart').click()
        assert page.locator('#turn').inner_text()=='1/12'
        assert not errors,errors
        results.append({'viewport':f'{width}x{height}','status':'pass','js_errors':len(errors)})
        page.close()
    print(json.dumps({'chromium':browser.version,'results':results},indent=2))
    browser.close()
