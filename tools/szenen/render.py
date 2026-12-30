import sys, os, re
sys.path.insert(0, '/tmp/sz4')
from szenen import SZ, gin, maeher, waerme
from basis import N, W
SPEZIAL = {'lebensmittel-0': gin, 'energie-0': waerme, 'kurioses-5': maeher}
OVER = ('<defs><linearGradient id="licht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".18"/>'
        '<stop offset=".6" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#13233F" stop-opacity=".12"/></linearGradient>'
        '<clipPath id="li"><rect width="160" height="200"/></clipPath><clipPath id="re"><rect width="160" height="200"/></clipPath></defs>')
LINIE = f'<rect width="320" height="200" fill="url(#licht)"/><path d="M160 0v200" stroke="{W}" stroke-opacity=".9" stroke-width="3"/><path d="M160 0v200" stroke="{N}" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="4 5"/>'
os.makedirs('/tmp/sz4/out', exist_ok=True)
keys = [f'{b}-{i}' for b in ['lebensmittel','maschinenbau','energie','landwirtschaft','it','bau','logistik','medizin','dienstleistung','kurioses'] for i in range(6)]
for k in keys:
    if k in SPEZIAL: body = SPEZIAL[k]()
    else:
        L, R = SZ[k]
        body = f'<g clip-path="url(#li)">{L()}</g><g transform="translate(160 0)"><g clip-path="url(#re)">{R()}</g></g>'
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" font-family="Inter,Arial,sans-serif">{OVER}{body}{LINIE}</svg>'
    svg = re.sub(r'\s+', ' ', svg)
    open(f'/tmp/sz4/out/{k}.svg', 'w').write(svg)
html = ''.join(f'<div style="display:inline-block;margin:4px;font:10px sans-serif"><img src="out/{k}.svg" width="384" height="240"><br>{k}</div>' for k in keys)
open('/tmp/sz4/blatt.html', 'w').write(f'<body style="width:1200px;background:#fff">{html}</body>')
print('ok', len(keys))
