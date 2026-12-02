"""Smoke test do GitHub Pages publicado; não substitui PT002 humano."""
import hashlib
from playwright.sync_api import sync_playwright

URL = "https://pmartins87.github.io/MillionGame/"
EXPECTED_BLOB = "8f732cd51d76c883d2e1584bba7dc6934ada430d"
with sync_playwright() as p:
    browser = p.chromium.launch()
    try:
        for viewport, mobile in [({"width":1366,"height":768},False),({"width":390,"height":844},True)]:
            page = browser.new_page(viewport=viewport, is_mobile=mobile, has_touch=mobile)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            response = page.goto(URL, wait_until="load", timeout=30000)
            assert response is not None and response.status == 200, "HTTP não OK"
            body = response.body()
            blob = hashlib.sha1(b"blob " + str(len(body)).encode() + b"\x00" + body).hexdigest()
            assert blob == EXPECTED_BLOB, f"Blob servido divergente: {blob}"
            assert "Projeto Pista" in page.title()
            assert page.locator("#turn").inner_text() == "1/12"
            assert page.locator(".plane").count() == 3
            initial = page.locator("#queue").inner_text()
            plane = page.locator(".plane:not([disabled])").first
            plane.tap() if mobile else plane.click()
            assert page.locator("#turn").inner_text() == "2/12"
            assert int(page.locator("#score").inner_text()) > 0
            page.locator("#same").click()
            assert page.locator("#queue").inner_text() == initial
            assert page.locator("#score").inner_text() == "0"
            page.locator("#restart").click()
            assert page.locator("#turn").inner_text() == "1/12"
            assert not errors, errors
            print({"viewport": viewport, "http": response.status, "blob": blob, "interaction": "PASS"})
            page.close()
    finally:
        browser.close()
