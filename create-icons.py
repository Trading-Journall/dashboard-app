"""
Run this script once to generate the app icons:
  python create-icons.py
Requires: pip install Pillow
"""
try:
    from PIL import Image, ImageDraw
    import math, os

    def create_icon(size):
        img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)

        # Rounded background
        r = int(size * 0.22)
        draw.rounded_rectangle([0, 0, size-1, size-1], radius=r, fill=(26, 29, 46, 255))

        # Draw layered diamond shapes (inventory icon)
        cx, cy = size // 2, size // 2
        s = int(size * 0.28)

        def draw_diamond(y_off, color):
            pts = [
                (cx, cy + y_off - s//4),
                (cx + s, cy + y_off),
                (cx, cy + y_off + s//4),
                (cx - s, cy + y_off),
            ]
            draw.polygon(pts, fill=color)

        draw_diamond(-int(s*0.55), (0, 150, 130, 120))
        draw_diamond(0, (0, 180, 160, 200))
        draw_diamond(int(s*0.55), (0, 201, 177, 255))

        # Subtle glow dot
        glow_r = int(size * 0.08)
        draw.ellipse([cx - glow_r, cy - glow_r, cx + glow_r, cy + glow_r],
                     fill=(0, 201, 177, 60))

        return img

    os.makedirs('icons', exist_ok=True)
    create_icon(192).save('icons/icon-192.png', 'PNG')
    create_icon(512).save('icons/icon-512.png', 'PNG')
    print("✅ Icons created: icons/icon-192.png and icons/icon-512.png")

except ImportError:
    print("⚠️  Pillow not installed. Run: pip install Pillow")
    print("Or open generate-icons.html in your browser to download the icons.")
