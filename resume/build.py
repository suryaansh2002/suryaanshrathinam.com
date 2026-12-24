"""Render resume.html to the PDF the site serves.

pip install playwright && playwright install chromium
python resume/build.py
"""

from pathlib import Path

from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
out = here.parent / "public" / "SuryaanshRathinam_Resume.pdf"

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto((here / "resume.html").as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.pdf(path=out, prefer_css_page_size=True, tagged=True)
    browser.close()
print(out)
