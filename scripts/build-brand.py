"""Rebuild Between Us geometric brand assets with Pillow. No external images."""
from pathlib import Path
from math import hypot
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / "assets"
DESTINATION.mkdir(exist_ok=True)
SCALE = 4
SIZE = 512 * SCALE
NIGHT = (16, 28, 53)
SKY = (145, 201, 232)
SUNSET = (255, 146, 112)
CREAM = (248, 244, 234)
MINT = (168, 213, 186)


def cubic(start, control_one, control_two, end, steps=80):
    result = []
    for step in range(steps + 1):
        t = step / steps
        u = 1 - t
        result.append((u**3 * start[0] + 3 * u**2 * t * control_one[0] + 3 * u * t**2 * control_two[0] + t**3 * end[0],
                       u**3 * start[1] + 3 * u**2 * t * control_one[1] + 3 * u * t**2 * control_two[1] + t**3 * end[1]))
    return result


def stroke(draw, points, color, width):
    scaled = [(round(x * SCALE), round(y * SCALE)) for x, y in points]
    thickness = round(width * SCALE)
    draw.line(scaled, fill=color, width=thickness, joint="curve")
    radius = thickness / 2
    for x, y in (scaled[0], scaled[-1]):
        draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color)


background = Image.new("RGB", (512, 512), NIGHT)
pixels = background.load()
for y in range(512):
    for x in range(512):
        blue_light = max(0, 1 - hypot(x - 170, y - 120) / 370) ** 2
        warm_light = max(0, 1 - hypot(x - 400, y - 460) / 360) ** 2
        pixels[x, y] = (
            round(NIGHT[0] + blue_light * 10 + warm_light * 14),
            round(NIGHT[1] + blue_light * 23 + warm_light * 4),
            round(NIGHT[2] + blue_light * 35 + warm_light * 1),
        )
background = background.resize((SIZE, SIZE), Image.Resampling.LANCZOS).convert("RGBA")
blue_path = [(132, 344), (132, 224)] + cubic((132, 224), (132, 159), (199, 133), (247, 169)) + [(300, 212)]
orange_path = [(380, 168), (380, 288)] + cubic((380, 288), (380, 353), (313, 379), (265, 343)) + [(212, 300)]

ambient = Image.new("RGBA", (SIZE, SIZE))
ambient_draw = ImageDraw.Draw(ambient)
stroke(ambient_draw, blue_path, (*SKY, 80), 46)
stroke(ambient_draw, orange_path, (*SUNSET, 60), 46)
ambient = ambient.filter(ImageFilter.GaussianBlur(25 * SCALE))
background.alpha_composite(ambient)
shadow = Image.new("RGBA", (SIZE, SIZE))
shadow_draw = ImageDraw.Draw(shadow)
stroke(shadow_draw, [(x, y + 5) for x, y in blue_path], (0, 8, 28, 160), 35)
stroke(shadow_draw, [(x, y + 5) for x, y in orange_path], (0, 8, 28, 160), 35)
background.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(4 * SCALE)))
mark = Image.new("RGBA", (SIZE, SIZE))
draw = ImageDraw.Draw(mark)
stroke(draw, blue_path, (*SKY, 255), 29)
stroke(draw, orange_path, (*SUNSET, 255), 29)
stroke(draw, [(202, 256), (310, 256)], (*CREAM, 255), 18)
background.alpha_composite(mark)

for dimension in (1024, 512, 192):
    icon = background.resize((dimension, dimension), Image.Resampling.LANCZOS).convert("RGB")
    icon.save(DESTINATION / f"app-icon-{dimension}.png", optimize=True)

mark_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <path d="M132 344V224C132 159 199 133 247 169L300 212" stroke="#91C9E8" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M380 168V288C380 353 313 379 265 343L212 300" stroke="#FF9270" stroke-width="29" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M202 256H310" stroke="#F8F4EA" stroke-width="18" stroke-linecap="round"/>
</svg>
'''
(DESTINATION / "brand-mark.svg").write_text(mark_svg)
icon_svg = mark_svg.replace('  <path', '  <rect width="512" height="512" fill="#101C35"/>\n  <path', 1)
(DESTINATION / "app-icon.svg").write_text(icon_svg)
print("Created opaque 1024/512/192 PNG icons, app-icon.svg, and brand-mark.svg")
