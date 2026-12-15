"""Render the editorial sharing card from the portfolio's approved local photo.

Requires Pillow and Inter fonts. Run from the repository root.
Optional environment variable INTER_FONT_DIR points to Inter_400Regular.ttf
and Inter_700Bold.ttf. No external image requests.
"""
import os
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont

root = Path("public/portfolio/cinema")
W, H = 1200, 630
im = ImageOps.fit(Image.open(root / "hero.webp").convert("RGB"), (W, H), centering=(.5, .15))
overlay = Image.new("RGBA", (W, H))
d = ImageDraw.Draw(overlay)
for x in range(W):
    a = round(130 * max(0, 1 - x / 760) ** 1.45)
    d.line((x, 0, x, H), fill=(10, 15, 13, a))
im = Image.alpha_composite(im.convert("RGBA"), overlay)
d = ImageDraw.Draw(im)
froot = Path(os.environ.get("INTER_FONT_DIR", "/usr/share/fonts/truetype/artifacts/inter"))
bold = lambda n: ImageFont.truetype(str(froot / "Inter_700Bold.ttf"), n)
regular = lambda n: ImageFont.truetype(str(froot / "Inter_400Regular.ttf"), n)
mono = lambda n: ImageFont.truetype("DejaVuSansMono.ttf", n)
ink, accent, muted = "#F1EFE9", "#E7B375", "#D1CCC3"
d.line((64, 59, 636, 59), fill="#8B7960", width=1)
d.ellipse((64, 91, 73, 100), fill=accent)
d.text((86, 85), "PORTFÓLIO  /  RIO DE JANEIRO", font=mono(19), fill=accent, anchor="lt")
d.text((57, 260), "Tiago", font=bold(112), fill=ink, anchor="ls")
d.text((57, 370), "Martins", font=bold(112), fill=ink, anchor="ls")
w = d.textlength("Martins", font=bold(112))
d.text((57 + w, 370), ".", font=bold(112), fill=accent, anchor="ls")
d.text((64, 438), "Liderança técnica & engenharia frontend", font=regular(25), fill=muted, anchor="lt")
d.line((64, 532, 636, 532), fill="#8B7960", width=1)
d.text((64, 553), "MARTINSDS.DEV.BR", font=mono(18), fill=ink, anchor="lt")
d.text((636, 553), "TECNOLOGIA E IMAGINAÇÃO", font=mono(15), fill=accent, anchor="rt")
out = root / "social-card-v2.jpg"
im.convert("RGB").save(out, quality=88, optimize=True, subsampling=0)
print(out, Image.open(out).size, out.stat().st_size)
