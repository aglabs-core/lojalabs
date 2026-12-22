import base64,shutil
from pathlib import Path
src=Path(__file__).parent;dist=src/'dist';shutil.rmtree(dist,ignore_errors=True);(dist/'assets').mkdir(parents=True)
shutil.copy(src/'index.html',dist/'index.html')
for f in (src/'assets').glob('*.b64'):(dist/'assets'/f.name[:-4]).write_bytes(base64.b64decode(f.read_text()))
print('built',len(list((dist/'assets').glob('*'))))
