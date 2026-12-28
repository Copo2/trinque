# Génère les icônes PNG (sans dépendance) : fond rouge, chope jaune, mousse crème.
import zlib, struct, sys, os
def png(n, path):
    R=(255,68,48); Y=(255,210,63); C=(255,248,239)
    rows=[]
    for j in range(n):
        y=j/n*100; row=bytearray([0])
        for i in range(n):
            x=i/n*100; col=R
            # verre (trapèze)
            if 34<=y<=84:
                t=(y-34)/50; l=30+4*t; r=70-4*t
                if l<=x<=r: col=Y
            # mousse (ellipses)
            for cx,cy,rx,ry in ((36,31,11,8),(50,27,12,9),(63,31,10,8),(50,34,22,5)):
                if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1: col=C
            row+=bytes(col)
        rows.append(bytes(row))
    raw=b''.join(rows)
    def chunk(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    data=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(raw,9))+chunk(b'IEND',b'')
    open(path,'wb').write(data)
d=sys.argv[1]
for n in (180,192,512): png(n, os.path.join(d,f'icon-{n}.png'))
