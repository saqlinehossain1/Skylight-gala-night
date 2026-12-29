# Called by share.mjs. Needs Python with Pillow.
import sys
from PIL import Image, ImageDraw, ImageFont

NIGHT, PAPER, YELLOW = (4, 19, 26), (255, 241, 220), (255, 201, 60)
photo = Image.open(sys.argv[1]).convert('RGB').crop((200, 560, 1700, 1200)).resize((1200, 512), Image.LANCZOS)
card = Image.new('RGB', (1200, 630), NIGHT)
fade = Image.new('L', (1, 512))
for y in range(512):
    t = y / 511
    fade.putpixel((0, y), int(255 * (min(1, t / 0.28) if t < 0.72 else 1 - 0.85 * (t - 0.72) / 0.28)))
card.paste(photo, (0, 118), fade.resize((1200, 512)))
draw = ImageDraw.Draw(card)

def font(name, size): return ImageFont.truetype(f'media-src/fonts/{name}.ttf', size)

def fit(text, name, width):
    size = 20
    while draw.textlength(text, font=font(name, size + 1)) <= width: size += 1
    return font(name, size)

draw.text((52, 124), 'Skylight Gala Night', PAPER, fit('Skylight Gala Night', 'GalaBold', 1096), anchor='ls')
draw.text((54, 218), '31 December 2026, 8 PM', YELLOW, font('GalaText', 46), anchor='ls')
draw.text((54, 594), '550 taka, food included', PAPER, font('GalaText', 40), anchor='ls')
draw.text((1148, 594), 'Urban Brew & Bistro, Kishorganj', PAPER, font('GalaText', 40), anchor='rs')
card.save('public/share.jpg', quality=84)
