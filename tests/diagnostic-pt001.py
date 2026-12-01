"""PT001 diagnostic: reproduce static interface when scripts are disabled."""
from pathlib import Path
from playwright.sync_api import sync_playwright
html = (Path(__file__).resolve().parents[1]/"prototypes/pista/v0.1/index.html").read_text(encoding="utf-8")
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for enabled in (True, False):
        page = browser.new_page(java_script_enabled=enabled, viewport={"width":390,"height":844}, is_mobile=True, has_touch=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content(html)
        before = page.locator("#turn").inner_text()
        aircraft = page.locator(".plane").count()
        page.locator("#wait").tap()
        after = page.locator("#turn").inner_text()
        page.locator("#restart").tap()
        reset = page.locator("#turn").inner_text()
        print({"javascript":enabled,"before":before,"aircraft":aircraft,"after":after,"reset":reset,"errors":errors})
        assert (before,aircraft,after,reset)==(("1/12",3,"2/12","1/12") if enabled else ("",0,"",""))
        assert not errors
        page.close()
    browser.close()
