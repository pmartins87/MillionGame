"""A2 QA real, screenshots; não substitui teste humano."""
from pathlib import Path
import json, hashlib, os
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
artifacts=Path(os.environ.get("QA_OUTPUT", str(base/"qa-output")))
artifacts.mkdir(parents=True,exist_ok=True)
html=(base/"index.html").read_bytes()
blob=hashlib.sha1(b"blob "+str(len(html)).encode()+b"\0"+html).hexdigest()
assert blob=="b072b1593193352bece9bb73322cb61a148f37e2",blob
results=[]
with sync_playwright() as p:
    browser=p.chromium.launch()
    for w,h,mobile in [(1366,768,False),(390,844,True)]:
        page=browser.new_page(viewport={"width":w,"height":h},is_mobile=mobile,has_touch=mobile)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.set_content(html.decode("utf-8"),wait_until="load")
        page.wait_for_function("document.querySelector('#roster').children.length===3")
        page.screenshot(path=str(artifacts/f"camp-{w}.png"),full_page=True)
        assert page.locator("#phase").text_content()=="Acampamento", page.locator("#phase").text_content()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.locator("#ruins").click()
        page.wait_for_function("document.querySelector('#stage').textContent.includes('Ruínas')")
        page.screenshot(path=str(artifacts/f"ruins-{w}.png"),full_page=True)
        page.locator("#road").click()
        page.wait_for_function("document.querySelector('#stage').textContent.includes('Estrada')")
        # Verify zero-volume is safe even when Web Audio is enabled.
        page.locator("#volume").focus()
        page.locator("#volume").press("Home")
        assert page.locator("#volume").input_value()=="0"
        page.locator("#sound").click()
        page.wait_for_function("document.querySelector('#sound').getAttribute('aria-pressed')==='true'")
        page.locator("#volume").press("ArrowRight")
        assert page.locator("#volume").input_value()=="0.1"
        page.wait_for_timeout(850)
        page.locator("#music").uncheck()
        page.locator("#music").check()
        page.locator("#volume").press("Home")
        page.locator("#oil").click()
        canvas=page.locator("#arena")
        size=canvas.bounding_box()
        pos={"x":size["width"]*4.5/9,"y":size["height"]*2.5/5}
        canvas.tap(position=pos) if mobile else canvas.click(position=pos)
        page.wait_for_function("document.querySelector('#oil').disabled")
        page.locator("#start").click()
        page.wait_for_function("document.querySelector('#phase').textContent==='Combate'")
        page.locator("#pause").click()
        page.wait_for_function("document.querySelector('#phase').textContent==='Pausado'")
        stamp=page.locator("#clock").inner_text()
        page.wait_for_timeout(250)
        assert page.locator("#clock").inner_text()==stamp
        page.locator("#pause").click()
        page.wait_for_function("parseFloat(document.querySelector('#clock').textContent)>=3")
        page.screenshot(path=str(artifacts/f"battle-{w}.png"),full_page=True)
        page.wait_for_function("document.querySelector('#phase').textContent==='Desfecho'",timeout=160000)
        page.screenshot(path=str(artifacts/f"reward-{w}.png"),full_page=True)
        page.get_by_role("button",name="Aço temperado",exact=False).click()
        page.wait_for_function("document.querySelector('#stage').textContent.startsWith('II')")
        assert "92/100 HP" in page.locator(".person").first.inner_text()
        assert "Aço temperado" in page.locator("#command").inner_text()
        page.locator("#start").click()
        page.wait_for_function("document.querySelector('#phase').textContent==='Desfecho'",timeout=160000)
        page.get_by_role("button",name="Cota reforçada",exact=False).click()
        page.wait_for_function("document.querySelector('#stage').textContent.startsWith('III')")
        page.locator("#start").click()
        page.wait_for_function("document.querySelector('#phase').textContent==='Desfecho'",timeout=160000)
        page.screenshot(path=str(artifacts/f"final-{w}.png"),full_page=True)
        assert page.locator("#resultTitle").text_content() in ["A caravana chegou ao destino","A expedição terminou"]
        assert not errors,errors
        page.locator("#restart").click()
        page.wait_for_function("document.querySelector('#stage').textContent.startsWith('I ·')")
        assert "100/100 HP" in page.locator(".person").first.inner_text()
        results.append({"width":w,"height":h,"mobile":mobile,"browser":browser.version,"blob":blob,"status":"pass","errors":errors})
        page.close()
    browser.close()
(artifacts/"results.json").write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
