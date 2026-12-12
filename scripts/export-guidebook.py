"""Generate a vector PDF from the real preview, never from screenshots.

Run against the local preview whenever guidebook content or styles change:
python3 scripts/export-guidebook.py /tmp/saduli-guidebook.pdf
Then visually inspect all pages before copying to public/guidebook-city-tour-garut.pdf.
Requires Playwright Chromium and pypdf (development tools only).
"""
import asyncio
import sys
from pathlib import Path
from playwright.async_api import async_playwright
from pypdf import PdfReader, PdfWriter


async def export(destination: Path):
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1280, "height": 1800})
        await page.goto("http://localhost:8080", wait_until="networkidle")
        await page.evaluate("""async () => {
            await document.fonts.ready;
            await Promise.all(Array.from(document.querySelectorAll('.gb-root img'), image => image.decode()));
        }""")
        assert await page.locator(".gb-sheet").count() == 9
        pdf = await page.pdf(print_background=True, prefer_css_page_size=True,
                             display_header_footer=False)
        await browser.close()
    from io import BytesIO
    reader = PdfReader(BytesIO(pdf))
    assert len(reader.pages) == 9
    # Every colour-accented heading must survive as complete, selectable text.
    expected = {0: "GARUT", 1: "PERJALANAN", 5: "LEGREST", 7: "PASTI KAMU DAPAT", 8: "GARUT"}
    for index, heading in expected.items():
        text = " ".join((reader.pages[index].extract_text() or "").split())
        assert heading in text, f"Missing PDF heading on page {index + 1}: {heading}"
    writer = PdfWriter()
    writer.append(reader)
    writer.add_metadata({"/Title": "City Tour Garut — Saduli Ragap", "/Author": "Saduli Ragap"})
    with destination.open("wb") as output:
        writer.write(output)
    print(f"PDF A4: {len(reader.pages)} pages, {destination.stat().st_size} bytes")


if __name__ == "__main__":
    asyncio.run(export(Path(sys.argv[1])))