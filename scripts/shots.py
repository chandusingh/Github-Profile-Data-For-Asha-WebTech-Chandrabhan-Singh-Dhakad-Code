import asyncio
import os
from playwright.async_api import async_playwright

SITES = ["ashawebtechitsolutions.com", "codelumeitsolution.com", "thedeveloperbench.com", "creativestudiobyasha.com",
         "cloneapptech.com", "clonegametech.com", "boostwithai.in", "athlevoitsolution.com", "careframesolution.com",
         "webboxsoftware.com", "trivorealestate.com", "rigorfield.com", "futurewebdevs.com", "industrixsolution.com",
         "mapvanta.com", "webdevprovider.in", "ashawebtechitsolutions.in", "marketingtech.in", "vanshtechnologies.in",
         "algotrivo.com", "codetunix.com", "chandrabhansingh.in", "leadmappo.com"]

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "frontend", "public", "shots")
SITES = ["ashawebtechitsolutions.com", "codelumeitsolution.com", "thedeveloperbench.com", "creativestudiobyasha.com",
         "cloneapptech.com", "clonegametech.com", "boostwithai.in", "athlevoitsolution.com", "careframesolution.com",
         "webboxsoftware.com", "trivorealestate.com", "rigorfield.com", "futurewebdevs.com", "industrixsolution.com",
         "mapvanta.com", "webdevprovider.in", "ashawebtechitsolutions.in", "marketingtech.in", "vanshtechnologies.in",
         "algotrivo.com", "codetunix.com", "chandrabhansingh.in", "leadmappo.com"]

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "frontend", "public", "shots")


async def shot(browser, d):
    page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    try:
        await page.goto(f"https://{d}/", wait_until="networkidle", timeout=60000)
        await page.wait_for_timeout(4000)
        await page.screenshot(path=os.path.join(OUT, f"{d}.jpg"), type="jpeg", quality=70)
        print("ok", d)
    except Exception as e:
        # networkidle can time out on busy pages: take the shot anyway if the page loaded
        try:
            await page.screenshot(path=os.path.join(OUT, f"{d}.jpg"), type="jpeg", quality=70)
            print("ok (after timeout)", d)
        except Exception:
            print("fail", d, str(e)[:80])
    await page.close()


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for d in SITES:
            if not os.path.exists(os.path.join(OUT, f"{d}.jpg")):
            if not os.path.exists(os.path.join(OUT, f"{d}.jpg")):
                await shot(b, d)
        await b.close()

asyncio.run(main())
