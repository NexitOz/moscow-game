"""Pack the 3× isometric sprites and the two in-game inspection renders."""
from pathlib import Path
from PIL import Image,ImageOps
import sys
renders, output = map(Path,sys.argv[1:])
for car, garage in (('kedr','repair80'),('bugay','drydock80')):
    im=ImageOps.mirror(Image.open(renders / f'{car}-sprite.png').convert('RGBA'))
    assert im.size==(696,576)
    bbox=im.getchannel('A').getbbox()
    assert bbox and bbox[0]>6 and bbox[1]>6 and bbox[2]<690 and bbox[3]<569, bbox
    im.save(output/f'{garage}-parked.webp',quality=95,exact=True,method=6)
    im=Image.open(renders/f'{car}-portrait.png').convert('RGB')
    assert im.size==(1200,686)
    im.save(output/f'{car}-detail81.webp',quality=91,method=6)
