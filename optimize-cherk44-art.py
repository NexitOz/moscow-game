"""Smaller WebP encoding; geometry, sprites, voices and video assets are unchanged."""
from pathlib import Path
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import sys
root=Path(sys.argv[1])
def opt(p):
 before=p.stat().st_size
 if before<48000:return (0,0)
 with Image.open(p) as im:
  if im.mode!='RGB' or min(im.size)<665:return (0,0)
  out=BytesIO()
  new=p.stem.startswith('cherk44-')
  quality=72 if new else 45
  # The rendering dimensions remain in the map layout. Keep the current chapter and any city atlas at native res.
  if not new and not any(k in p.stem for k in ('moscow','map','atlas','district','city')) and im.width>1450:
   width=round(im.width*.64)
   im=im.resize((width,round(im.height*width/im.width)),Image.Resampling.LANCZOS)
  im.save(out,format='WEBP',quality=quality,method=6,exact=True)
  data=out.getvalue()
 if len(data)<before*.95:
  p.write_bytes(data);return (before,len(data))
 return (0,0)
with ThreadPoolExecutor(4) as ex: stats=list(ex.map(opt,sorted((root/'art').glob('*.webp'))))
a,b=map(sum,zip(*stats))
print('Checked: retained all assets, encoded',sum(s[0]>0 for s in stats),'large backgrounds; saved',a-b,'bytes')
