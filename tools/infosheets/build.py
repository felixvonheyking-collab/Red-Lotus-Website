"""Erzeugt die Infosheet-PDFs aus den HTML-Vorlagen in diesem Ordner.

Aufruf aus dem Repo-Hauptordner:  python3 tools/infosheets/build.py
Braucht Playwright mit Chromium (pip install playwright && playwright install chromium).
Ergebnis: tools/infosheets/ausgabe/red-lotus-catering-infosheet.pdf
          (NICHT öffentlich – nur auf Anfrage verschicken, Entscheidung Felix 29.11.2026;
          /tools/ ist per .htaccess gesperrt) und
          downloads/red-lotus-veranstalter-infosheet.pdf (öffentlich verlinkt) und
          downloads/red-lotus-speisekatalog.pdf (öffentlich, wird vorher aus speisekarte.html neu erzeugt)
"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import speisekatalog

HIER = pathlib.Path(__file__).resolve().parent
ZIEL = HIER.parent.parent / "downloads"
BLAETTER = {"catering.html": HIER / "ausgabe" / "red-lotus-catering-infosheet.pdf",
            "veranstalter.html": ZIEL / "red-lotus-veranstalter-infosheet.pdf",
            "speisekatalog.html": ZIEL / "red-lotus-speisekatalog.pdf"}
FUSS = ('<div style="width:100%;font-family:Arial,sans-serif;font-size:7px;color:#8a8178;padding:0 14mm;'
        'display:flex;justify-content:space-between;"><span>Red Lotus Asian Food · Speisekatalog</span>'
        '<span>Seite <span class="pageNumber"></span> von <span class="totalPages"></span></span></div>')

async def main(chrome=None):
    speisekatalog.schreiben()
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=chrome) if chrome else await p.chromium.launch()
        seite = await browser.new_page()
        for quelle, pdf in BLAETTER.items():
            await seite.goto((HIER / quelle).as_uri(), wait_until="networkidle")
            await seite.evaluate("document.fonts.ready")
            pdf.parent.mkdir(exist_ok=True)
            if quelle == "speisekatalog.html":
                # mehrseitig: Seitenränder aus @page, Seitenzahl im Fuß (Deckblatt ohne Rand)
                await seite.pdf(path=str(pdf), format="A4", print_background=True, prefer_css_page_size=True,
                                display_header_footer=True, header_template="<span></span>", footer_template=FUSS)
                # Deckblatt ohne Seitenfuß: einmal ohne Fuß drucken und Seite 1 austauschen (braucht pypdf)
                ohne = HIER / "ausgabe" / "_deckblatt.pdf"
                await seite.pdf(path=str(ohne), format="A4", print_background=True, prefer_css_page_size=True, page_ranges="1")
                from pypdf import PdfReader, PdfWriter
                w = PdfWriter(); w.add_page(PdfReader(str(ohne)).pages[0])
                for s in PdfReader(str(pdf)).pages[1:]: w.add_page(s)
                w.compress_identical_objects() if hasattr(w, "compress_identical_objects") else None
                with open(pdf, "wb") as f: w.write(f)
                ohne.unlink()
            else:
                await seite.pdf(path=str(pdf), format="A4", print_background=True,
                                margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
            print("geschrieben:", pdf)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else None))
