#!/usr/bin/env python3
"""按关键词找现成 3D 模型（Objaverse 1.0，约 80 万个，多为 Sketchfab 作品），并下载 .glb。

目录索引来自江小道动效素材库（Jiangdaolai/jxd-vibemotion-library @70f48f9）整理的 SQLite，
首次运行从该仓库按固定提交下载 13 个分片（约 208MB）并校验，之后离线检索。模型文件本身按需从
Hugging Face（allenai/objaverse）下载。

  python find_model.py 手表                 # 中文会先按词表转成英文
  python find_model.py "wrist watch" --animated --limit 20
  python find_model.py 汽车 --license all    # 默认只列可商用的 by / by-sa / cc0
  python find_model.py --get 438651fc63e84a8aaf5f58202a79c157 -o assets/models/

授权：每个模型单独授权。by = CC BY 4.0（成片要署名作者），by-sa 还要求同协议分享，cc0 无要求；
by-nc / by-nc-sa 禁止商用，默认不列。下载时会同时写一份 <uid>.CREDIT.txt。
"""
import argparse, gzip, hashlib, json, os, re, sqlite3, sys, urllib.request
from pathlib import Path

COMMIT = '70f48f9'
RAW = f'https://raw.githubusercontent.com/Jiangdaolai/jxd-vibemotion-library/{COMMIT}/data/'
NAME = 'catalog-07b7ee00265f.sqlite3'
PARTS = [f'{NAME}.part{i:02d}.gz' for i in range(13)]
SHA = 'ca1af1e4a61e038e36fec280931b147355eeac91fc5551c901032f3c65741972'
HF = 'https://huggingface.co/datasets/allenai/objaverse/resolve/main/'
CACHE = Path(os.environ.get('MODEL_CATALOG_DIR', Path.home() / '.cache' / 'motion-library' / 'objaverse'))
COMMERCIAL = ('by', 'by-sa', 'cc0')
LIC = {'by': 'CC BY 4.0', 'by-sa': 'CC BY-SA 4.0', 'cc0': 'CC0', 'by-nc': 'CC BY-NC 4.0', 'by-nc-sa': 'CC BY-NC-SA 4.0'}

def fetch(url, dest):
    tmp = dest.with_suffix(dest.suffix + '.part')
    with urllib.request.urlopen(url, timeout=120) as r, open(tmp, 'wb') as f:
        while chunk := r.read(1 << 20): f.write(chunk)
    tmp.replace(dest)

def catalog():
    db = CACHE / NAME
    if db.exists(): return sqlite3.connect(db)
    CACHE.mkdir(parents=True, exist_ok=True)
    h = hashlib.sha256(); tmp = db.with_suffix('.building')
    with open(tmp, 'wb') as out:
        for p in PARTS:
            gz = CACHE / p
            if not gz.exists():
                print('下载目录分片', p, file=sys.stderr); fetch(RAW + p, gz)
            with gzip.open(gz) as g:
                while chunk := g.read(1 << 20): out.write(chunk); h.update(chunk)
    if h.hexdigest() != SHA: tmp.unlink(); sys.exit('目录校验失败，删掉 %s 重试' % CACHE)
    tmp.replace(db)
    for p in PARTS: (CACHE / p).unlink(missing_ok=True)
    return sqlite3.connect(db)

HAN = re.compile(r'[\u4e00-\u9fff]')
# 常用道具补充词表（目录自带的中英词表偏动效术语，日常物件不全）
EXTRA = {'手表': ['wristwatch', 'watch'], '腕表': ['wristwatch'], '怀表': ['pocket watch'], '闹钟': ['alarm clock'], '时钟': ['clock'],
 '沙漏': ['hourglass'], '手机': ['smartphone', 'phone'], '电脑': ['laptop', 'computer'], '笔记本电脑': ['laptop'], '键盘': ['keyboard'],
 '鼠标': ['computer mouse'], '耳机': ['headphones'], '相机': ['camera'], '麦克风': ['microphone'], '汽车': ['car'], '跑车': ['sports car'],
 '自行车': ['bicycle'], '飞机': ['airplane'], '火箭': ['rocket'], '机器人': ['robot'], '猫': ['cat'], '狗': ['dog'], '人': ['human'],
 '咖啡杯': ['coffee cup', 'mug'], '杯子': ['cup', 'mug'], '书': ['book'], '台灯': ['desk lamp'], '椅子': ['chair'], '桌子': ['table desk'],
 '钱包': ['wallet'], '硬币': ['coin'], '金币': ['gold coin'], '钞票': ['banknote'], '信用卡': ['credit card'], '钥匙': ['key'], '锁': ['padlock'],
 '礼物': ['gift box'], '奖杯': ['trophy'], '地球': ['earth globe'], '月亮': ['moon'], '植物': ['plant'], '花': ['flower'], '树': ['tree'],
 '房子': ['house'], '冰箱': ['fridge', 'refrigerator'], '电视': ['television'], '游戏手柄': ['gamepad', 'controller'], '量筒': ['graduated cylinder'],
 '电池': ['battery'], '灯泡': ['light bulb'], '齿轮': ['gear'], '芯片': ['microchip', 'cpu'], '服务器': ['server rack']}
def to_english(c, q):
    if not HAN.search(q): return [q]
    if q in EXTRA: return EXTRA[q]
    rows = c.execute('select en from aliases where zh=? order by priority', (q,)).fetchall()
    if rows: return [r[0] for r in rows]
    sys.exit(f'词表里没有「{q}」，请直接用英文搜（如 watch / car / robot）')

def fts_quote(s):
    return ' '.join('"%s"' % w.replace('"', '') for w in s.split())

def search(a):
    c = catalog(); terms = to_english(c, a.query)
    match = ' OR '.join('name:(%s)' % fts_quote(t) for t in terms)
    lic = COMMERCIAL if a.license == 'commercial' else tuple(LIC)
    q = ('select o.uid,o.name,o.author,o.license,o.animations,o.tags from model_fts f join objects o on o.id=f.rowid '
         'where model_fts match ? and o.license in (%s)%s order by bm25(model_fts) limit ?'
         % (','.join('?' * len(lic)), ' and o.animations>0' if a.animated else ''))
    rows = c.execute(q, (match, *lic, a.limit)).fetchall()
    if a.json:
        print(json.dumps([dict(uid=r[0], name=r[1], author=r[2], license=LIC.get(r[3], r[3]), animations=r[4],
              tags=json.loads(r[5] or '[]'), page=f'https://sketchfab.com/3d-models/{r[0]}') for r in rows], ensure_ascii=False, indent=1)); return
    print(f'搜索词：{", ".join(terms)}　共 {len(rows)} 条（授权：{"可商用" if a.license=="commercial" else "全部"}）')
    for r in rows:
        print(f'{r[0]}  {r[1][:48]:<48}  {r[2][:20]:<20}  {LIC.get(r[3], r[3]):<15}  {"带动画" if r[4] else ""}')
    print('预览页：https://sketchfab.com/3d-models/<uid>　下载：--get <uid>')

def get(a):
    c = catalog()
    r = c.execute('select uid,path,name,author,username,license from objects where uid=?', (a.get,)).fetchone()
    if not r: sys.exit('目录里没有这个 uid')
    uid, path, name, author, user, lic = r
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True); dest = out / f'{uid}.glb'
    print('下载', name, '→', dest, file=sys.stderr); fetch(HF + path, dest)
    (out / f'{uid}.CREDIT.txt').write_text(
        f'"{name}" by {author} (sketchfab.com/{user})\n授权：{LIC.get(lic, lic)}\n来源：https://sketchfab.com/3d-models/{uid}\n'
        f'成片署名示例：3D 模型 "{name}" by {author}, {LIC.get(lic, lic)}\n', encoding='utf-8')
    if lic not in COMMERCIAL: print('注意：这个模型禁止商用', file=sys.stderr)

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('query', nargs='?'); ap.add_argument('--limit', type=int, default=15)
ap.add_argument('--animated', action='store_true', help='只要自带动画的')
ap.add_argument('--license', choices=['commercial', 'all'], default='commercial')
ap.add_argument('--json', action='store_true'); ap.add_argument('--get'); ap.add_argument('-o', '--out', default='.')
a = ap.parse_args()
get(a) if a.get else search(a) if a.query else ap.print_help()
