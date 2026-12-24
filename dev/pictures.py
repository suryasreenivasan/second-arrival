"""python dev/pictures.py : makes the pictures in docs/ from the real page (needs Pillow for the moving one)"""
import base64, io, time
from PIL import Image
from edge import Page, ROOT
from look import at
out = ROOT / "docs"
def cell(p): return Image.open(io.BytesIO(base64.b64decode(p.cmd("Page.captureScreenshot", format="png")["data"]))).convert("RGB")
with Page("index.html", limit=85) as p:
    p.wait("!!window.ARRIVAL", 20); p.size(1366, 800); at(p, 4, 5); p.shot(out / "three.jpg", 90); at(p, 5); p.shot(out / "alone.jpg", 90); p.size(1200, 630); at(p, 4, 5); p.js("document.getElementById('foot').style.display='none'"); time.sleep(.3); p.shot(out / "share.jpg", 90)
    p.size(1200, 760); at(p, 6); p.js("document.getElementById('foot').style.display='none'"); ims, ds = [], []
    for k in range(37): p.js(f"ARRIVAL.clock={k * 1.25}"); time.sleep(.05); ims.append(cell(p).resize((840, 532), Image.LANCZOS)); ds.append(110)
    p.js("document.querySelector('[data-do=rings]').click()"); time.sleep(.2); ims.append(cell(p).resize((840, 532), Image.LANCZOS)); ds.append(2800); ims[0].save(out / "waves.webp", save_all=True, append_images=ims[1:], duration=ds, loop=0, quality=72, method=4); print((out / "waves.webp").stat().st_size // 1024, "KB", p.logs); ims[-1].save(ROOT / "dev/out/last.jpg")
