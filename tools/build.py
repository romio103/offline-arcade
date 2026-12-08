"""Build the single-file games page from the sources in tools/src.

Run from the repo root:  python3 tools/build.py
Writes web/index.html (web app) and app/src/main/assets/index.html (Android app),
and web/sw.js with a fresh cache version so installed web apps update.
"""
import glob, os, re, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'src')
base = open(os.path.join(SRC, 'base.html'), encoding='utf-8').read()
parts = ''.join(open(f, encoding='utf-8').read() + '\n' for f in sorted(glob.glob(os.path.join(SRC, 'batch*.js'))))
mark = '/* ============ MENU ============ */'
assert mark in base
out = base.replace(mark, parts + mark)
for dest in ('web/index.html', 'app/src/main/assets/index.html'):
    open(os.path.join(ROOT, dest), 'w', encoding='utf-8').write(out)
sw = open(os.path.join(SRC, 'sw.js'), encoding='utf-8').read().replace('__VER__', str(int(time.time())))
open(os.path.join(ROOT, 'web', 'sw.js'), 'w', encoding='utf-8').write(sw)
print('built', len(out), 'bytes')
