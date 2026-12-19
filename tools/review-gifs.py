from PIL import Image
from pathlib import Path
out=Path('review-gifs')
out.mkdir(exist_ok=True)
for name in ['sample','tubes','batch']:
    frames=[Image.open(x).convert('RGB') for x in sorted((Path('frames')/name).glob('*.png'))]
    both=Image.new('RGB',(frames[0].width*2,frames[0].height))
    both.paste(frames[0])
    both.paste(frames[-1],(frames[0].width,0))
    colors=both.quantize(250)
    sequence=[f.quantize(palette=colors,dither=0) for f in frames]
    delays=[90 if name=='sample' else 75]*(len(sequence)-1)+[2600]
    if name=='batch':
        for index in (0,20,40):delays[index]=1700
    sequence[0].save(out/(name+'.gif'),save_all=True,loop=0,append_images=sequence[1:],duration=delays,optimize=True,disposal=1)
