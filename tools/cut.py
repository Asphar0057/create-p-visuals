import sys
from rembg import remove,new_session
from PIL import Image
s=new_session("birefnet-portrait")
for i in (1,2,3,4):
    im=Image.open(f"pranav photo {i}.jpeg").convert("RGB")
    o=remove(im,session=s); o.save(f"source-media/cut{i}.png"); print(i,o.getbbox(),flush=True)
