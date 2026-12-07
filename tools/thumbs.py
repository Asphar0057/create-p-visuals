"""Small crops for the hero timeline, so the first screen never downloads full stills."""
import os
from PIL import Image
CLIPS=[('rat-race', '5'), ('ttt', '3'), ('oude-haven', '3'), ('camping-heroes', '4'), ('spotify-pro', '4'), ('sietse-teaser', '3'), ('dark-truth', '5'), ('utsav-day-4', '3')]
os.makedirs("public/media/thumb",exist_ok=True)
for s,n in CLIPS:
    im=Image.open(f"public/media/still/{s}-{n}.webp").convert("RGB"); im.thumbnail((460,900),Image.LANCZOS)
    im.save(f"public/media/thumb/{s}.webp",quality=70,method=6)
