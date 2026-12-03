"""A0 smoke test real; requer playwright e Chromium. Ainda não executado."""
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
with sync_playwright() as p:
    browser=p.chromium.launch()
    for w,h,mobile in [(1366,768,False),(390,844,True)]:
        page=browser.new_page(viewport={"width":w,"height":h},is_mobile=mobile,has_touch=mobile)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto((base/"index.html").as_uri(),wait_until="load")
        assert page.locator("#phase").inner_text()=="Acampamento"
        assert page.locator(".person").count()==3
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.screenshot(path=str(base/f"a0-camp-{w}.png"),full_page=True)
        page.locator("#oil").click()
        canvas=page.locator("#arena")
        rect=canvas.bounding_box()
        canvas.click(position={"x":rect["width"]*4.5/9,"y":rect["height"]*2.5/5})
        assert page.locator("#oil").is_disabled()
        page.locator("#start").click()
        page.locator("#pause").click()
        page.wait_for_timeout(300)
        stamp=page.locator("#clock").inner_text()
        page.wait_for_timeout(300)
        assert page.locator("#clock").inner_text()==stamp
        page.locator("#pause").click()
        page.wait_for_timeout(1500)
        page.screenshot(path=str(base/f"a0-battle-{w}.png"),full_page=True)
        page.wait_for_function("document.querySelector('#phase').textContent==='Desfecho'",timeout=180000)
        assert page.locator("#rewardButtons button").count()>0
        page.locator("#rewardButtons button").first.click()
        page.wait_for_function("document.querySelector('#stage').textContent.startsWith('II')")
        page.locator("#restart").click()
        page.wait_for_function("document.querySelector('#stage').textContent.startsWith('I ·')")
        assert not errors,errors
        print(w,h,"PASS")
        page.close()
    browser.close()
