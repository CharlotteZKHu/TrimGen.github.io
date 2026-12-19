from PIL import Image
from pathlib import Path
out=Path('review-gifs')
out.mkdir(exist_ok=True)
for name in ['sample','tubes','batch']:
    frames=[Image.open(x).convert('RGB') for x in sorted((Path('frames')/name).glob('*.png'))]
    colors=frames[-1].quantize(250)
    sequence=[f.quantize(palette=colors,dither=0) for f in frames]
    delays=[70]*(len(sequence)-1)+[2600]
    if name=='batch':delays[0]=500
    sequence[0].save(out/(name+'.gif'),save_all=True,loop=0,append_images=sequence[1:],duration=delays,optimize=True,disposal=1)
