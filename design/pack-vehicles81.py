"""Pack the 2× isometric sprites and the two in-game inspection renders."""
from pathlib import Path
from PIL import Image,ImageOps
import sys
renders, output = map(Path,sys.argv[1:])
for car, garage in (('kedr','repair80'),('bugay','drydock80')):
    im=ImageOps.mirror(Image.open(renders / f'{car}-sprite.png').convert('RGBA'))
    assert im.size==(464,384)
    bbox=im.getchannel('A').getbbox()
    assert bbox and bbox[0]>3 and bbox[1]>3 and bbox[2]<460 and bbox[3]<379, bbox
    im.save(output/f'{garage}-parked.webp',quality=92,exact=True,method=6)
    im=Image.open(renders/f'{car}-portrait.png').convert('RGB')
    assert im.size==(900,514)
    im.save(output/f'{car}-detail81.webp',quality=89,method=6)
