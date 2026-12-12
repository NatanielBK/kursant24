# Skleja zrzuty w jedną planszę (siatka), żeby obejrzeć kilka stron naraz.
# Użycie: python3 -I scripts/plansza.py wyjscie.png kolumny szer_kafla plik1.png plik2.png ...
import sys
from PIL import Image, ImageDraw

out, cols, tile_w, *files = sys.argv[1:]
cols, tile_w = int(cols), int(tile_w)
imgs = [Image.open(f).convert('RGB') for f in files]
scaled = [im.resize((tile_w, int(im.height * tile_w / im.width))) for im in imgs]
rows = (len(scaled) + cols - 1) // cols
row_h = [max(s.height for s in scaled[r * cols:(r + 1) * cols]) + 24 for r in range(rows)]
sheet = Image.new('RGB', (cols * (tile_w + 12), sum(row_h)), 'white')
d = ImageDraw.Draw(sheet)
y = 0
for r in range(rows):
    for c in range(cols):
        i = r * cols + c
        if i >= len(scaled):
            break
        x = c * (tile_w + 12)
        d.text((x + 2, y + 4), files[i].rsplit('/', 1)[-1], fill='black')
        sheet.paste(scaled[i], (x, y + 20))
    y += row_h[r]
sheet.save(out)
print(out, sheet.size)
