import sys
from PIL import Image
n=sys.argv[2:]; o=Image.new('RGB',(2400,560*-(-len(n)//2)))
for i,x in enumerate(n):
    m=Image.open(x+'.png').convert('RGB'); o.paste(m.resize((1200,round(1200*m.height/m.width))).crop((0,0,1200,555)),((i%2)*1200,(i//2)*560))
o.save(sys.argv[1])
