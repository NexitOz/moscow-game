"""Generate two original procedural ignition Foley clips; no source recordings."""
import sys, wave, array, random, math
if len(sys.argv)!=3: raise SystemExit('output.wav light|heavy')
heavy=sys.argv[2]=='heavy'
rng=random.Random(911 if heavy else 76)
rate=24000; out=array.array('h');phase=0.;last=0.
for n in range(int(rate*(1.44 if heavy else 1.03))):
 t=n/rate;start=.48 if heavy else .24
 last=.91*last+.09*(rng.random()*2-1)
 hz=(24 if heavy else 34)+(15 if heavy else 20)*min(1,max(0,t-start)*4)
 phase+=hz*math.tau/rate
 click=(math.sin(812*math.tau*t)+.33*math.sin(1450*math.tau*t))*math.exp(-t*115)*.14
 compression=(.40+.60*math.sin(phase)**2)
 if t<start: v=(.33*last+.10*math.sin(phase)+.055*math.sin(phase*3))*compression*(1-math.exp(-t*32))
 else:
  u=t-start
  v=(.26*math.sin(phase)+.13*math.sin(phase*2)+.09*math.sin(phase*3)+.88*last)*(.45+.55*math.exp(-u*2.7))*min(1,max(0,(.96-u)*8))
 if heavy:
  v*=1-.63*math.exp(-((t-.337)/.041)**2)
 y=min(.95,max(-.95,(v+click)*1.13));out.append(int(32767*y))
with wave.open(sys.argv[1],'wb') as f:
 f.setparams((1,2,rate,0,'NONE','not compressed'));f.writeframes(out.tobytes())
