"""Erzeugt die Infosheet-PDFs aus den HTML-Vorlagen in diesem Ordner.

Aufruf aus dem Repo-Hauptordner:  python3 tools/infosheets/build.py
Braucht Playwright mit Chromium (pip install playwright && playwright install chromium).
Ergebnis: downloads/red-lotus-catering-infosheet.pdf und
          downloads/red-lotus-veranstalter-infosheet.pdf
"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright

HIER = pathlib.Path(__file__).resolve().parent
ZIEL = HIER.parent.parent / "downloads"
BLAETTER = {"catering.html": "red-lotus-catering-infosheet.pdf",
            "veranstalter.html": "red-lotus-veranstalter-infosheet.pdf"}

async def main(chrome=None):
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=chrome) if chrome else await p.chromium.launch()
        seite = await browser.new_page()
        for quelle, pdf in BLAETTER.items():
            await seite.goto((HIER / quelle).as_uri(), wait_until="networkidle")
            await seite.evaluate("document.fonts.ready")
            await seite.pdf(path=str(ZIEL / pdf), format="A4", print_background=True,
                            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
            print("geschrieben:", ZIEL / pdf)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else None))
