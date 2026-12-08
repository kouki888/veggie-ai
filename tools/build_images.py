from pathlib import Path
from urllib.parse import quote
import re, json
root = Path(__file__).resolve().parent.parent
mapping = {}; duplicates = {}; unmatched = []
for f in sorted((root / 'images').rglob('*')):
    if f.suffix.lower() not in {'.webp','.jpg','.jpeg','.png'}: continue
    m = re.match(r'^#?M?(\d{1,4})(?!\d)', f.stem, re.I)
    if not m or not 1 <= int(m[1]) <= 1100:
        unmatched.append(str(f.relative_to(root))); continue
    key = str(int(m[1])).zfill(4)
    path = quote(f.relative_to(root).as_posix())
    if key in mapping: duplicates.setdefault(key,[mapping[key]]).append(path)
    else: mapping[key] = path
for key in duplicates: mapping.pop(key,None)
missing = [str(i).zfill(4) for i in range(1,1101) if str(i).zfill(4) not in mapping]
if not mapping: raise SystemExit('No matching images; check repository folder.')
(root/'data').mkdir(exist_ok=True)
(root/'data/dish_images.json').write_text(json.dumps(mapping,ensure_ascii=False,indent=2),encoding='utf-8')
print('Matched:',len(mapping),'Missing:',missing,'Duplicates:',duplicates,'Unmatched:',unmatched)
