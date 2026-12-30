import sys, random
sys.path.insert(0, '/tmp/sz4')
from basis import *

BR = '#6B4A2A'; HOLZ = '#B9874A'; GRAU = '#C9CED6'; GRAUD = '#8C96A5'; BETON = '#E4DED2'
GRUEN = '#3F7A5C'; GRUEN2 = '#357050'; RASEN = '#3A8A66'; RASEN2 = '#2E7D5B'; HIMMEL = '#E9F0F2'
ORANGE = '#E8833A'; BLAU = '#4A7FB5'

def st(w=1.2, c=N): return f'stroke="{c}" stroke-width="{w}"'

# ---------- Grundbausteine ----------
def himmel(wolken=True):
    s = f'<rect width="160" height="200" fill="{HIMMEL}"/>'
    if wolken: s += wolke(14, 30, .8) + wolke(100, 20, .9)
    return s

def boden_gras(y=150):
    s = f'<rect y="{y}" width="160" height="{200-y}" fill="{RASEN}"/>'
    s += ''.join(f'<path d="M{x} {y}l-10 {200-y}h14l10-{200-y}z" fill="{RASEN2}"/>' for x in range(0, 170, 28))
    return s

def boden_holz(y=150):
    s = f'<rect y="{y}" width="160" height="{200-y}" fill="#D9C39A"/>'
    return s + ''.join(f'<path d="M{x} {y}l-8 {200-y}" stroke="#C4A877" stroke-width=".8"/>' for x in range(8, 176, 16))

def boden_fliesen(y=150, c='#E4E8EC', f='#C9D0D8'):
    s = f'<rect y="{y}" width="160" height="{200-y}" fill="{c}"/>'
    s += ''.join(f'<path d="M0 {yy}h160" stroke="{f}" stroke-width=".7"/>' for yy in range(y+10, 200, 12))
    return s + ''.join(f'<path d="M{x} {y}l-6 {200-y}" stroke="{f}" stroke-width=".7"/>' for x in range(10, 176, 20))

def boden_beton(y=150):
    s = f'<rect y="{y}" width="160" height="{200-y}" fill="#CFC8B8"/>'
    s += f'<path d="M0 {y+14}h160" stroke="#E3B341" stroke-width="3" stroke-dasharray="10 6"/>'
    return s

def boden_pflaster(y=160):
    s = f'<rect y="{y}" width="160" height="{200-y}" fill="#D9CBB0"/>'
    return s + ''.join(f'<path d="M{x} {y}v{200-y}" stroke="#C9B894" stroke-width=".8"/>' for x in range(0, 160, 12))

def wand(c='#EFE9DC', streifen=None):
    s = f'<rect width="160" height="200" fill="{c}"/>'
    if streifen: s += ''.join(f'<path d="M{x} 0v200" stroke="{streifen}" stroke-width="1"/>' for x in range(10, 160, 16))
    return s

def fenster(x, y, w, h, aussen=HIMMEL, sprossen=True, rahmen=N):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{aussen}" {st(1.5, rahmen)}/>'
    s += f'<path d="M{x+3} {y+h-4}l{w*.4} -{h*.6}" stroke="{W}" stroke-width="2" opacity=".7"/>'
    if sprossen: s += f'<path d="M{x+w/2} {y}v{h}M{x} {y+h/2}h{w}" {st(1, rahmen)}/>'
    return s

def schild(x, y, w, text, bg=N, fg=GL, fs=5.5, h=10):
    fs = min(fs, (w-6)/(0.7*len(text)))
    text = text.replace('&', '&amp;')
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="1.5" fill="{bg}"/>'
            f'<text x="{x+w/2}" y="{y+h/2+fs*.36}" text-anchor="middle" font-family="Inter,Arial" font-weight="700" '
            f'font-size="{fs}" letter-spacing=".4" fill="{fg}">{text}</text>')

def lampe(x, y=0, l=18, c=G):
    return f'<path d="M{x} {y}v{l}" stroke="{N}" stroke-width=".8"/><path d="M{x-7} {y+l+6}a7 7 0 0 1 14 0z" fill="{c}" {st(.8)}/><ellipse cx="{x}" cy="{y+l+6}" rx="4" ry="1.4" fill="{GP}"/>'

def pflanze(x, y, k=1):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M-6 0h12l-2-12h-8z" fill="{G}" {st(.8)}/>'
            f'<path d="M0 -12c-6-8-10-10-12-16M0 -12c0-10 2-14 4-20M0 -12c4-6 8-8 12-10" stroke="{GR}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>')

def baum(x, y, k=1):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M0 0v-24" stroke="{BR}" stroke-width="4"/>'
            f'<circle cx="0" cy="-34" r="15" fill="{GRUEN}"/><circle cx="-8" cy="-28" r="9" fill="{GRUEN2}"/><circle cx="8" cy="-38" r="8" fill="#4E8A69"/></g>')

def busch(x, y):
    return f'<circle cx="{x}" cy="{y}" r="8" fill="{GRUEN}"/><circle cx="{x+10}" cy="{y+1}" r="6.5" fill="#4E8A69"/><circle cx="{x-8}" cy="{y+2}" r="6" fill="{GRUEN2}"/>'

def kiste(x, y, w=14, h=11, c=HOLZ):
    return f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="{c}" {st(.9)}/><path d="M{x} {y-h/2}h{w}M{x+w/2} {y-h}v{h}" stroke="{N}" stroke-width=".5" opacity=".5"/>'

def karton(x, y, w=14, h=11):
    return f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="#D2B07A" {st(.9)}/><path d="M{x+w/2-2} {y-h}h4v4h-4z" fill="{W}" opacity=".8"/><path d="M{x} {y-h+3}h{w}" stroke="#B08E58" stroke-width=".8"/>'

def palette(x, y, w=36):
    return f'<rect x="{x}" y="{y-4}" width="{w}" height="4" fill="{HOLZ}" {st(.8)}/>' + ''.join(f'<rect x="{x+i}" y="{y-2}" width="4" height="2" fill="{BR}"/>' for i in (2, w/2-2, w-6))

def tisch(x, y, w=40, c=HOLZ):
    return f'<rect x="{x}" y="{y-24}" width="{w}" height="3.5" fill="{c}" {st(.9)}/><path d="M{x+3} {y-20}v20M{x+w-3} {y-20}v20" {st(2)}/>'

def bildschirm(x, y, w=22, h=15, inhalt='diagramm'):
    s = f'<rect x="{x}" y="{y-h-6}" width="{w}" height="{h}" rx="1.2" fill="{N}"/><rect x="{x+1.5}" y="{y-h-4.5}" width="{w-3}" height="{h-3}" fill="#E8EEF4"/>'
    s += f'<path d="M{x+w/2} {y-6}v4M{x+w/2-5} {y-2}h10" {st(1.5)}/>'
    ix, iy, iw, ih = x+3, y-h-3, w-6, h-6
    if inhalt == 'diagramm':
        s += ''.join(f'<rect x="{ix+i*iw/5+1}" y="{iy+ih-hh}" width="{iw/5-2}" height="{hh}" fill="{c}"/>' for i, (hh, c) in enumerate([(3, GL), (5, G), (4, GL), (7, NL), (6, G)]))
    elif inhalt == 'karte':
        s += f'<path d="M{ix} {iy+ih-1}q{iw*.3} -{ih} {iw*.6} -{ih*.4}t{iw*.4} -{ih*.5}" stroke="{G}" stroke-width="1.2" fill="none"/><circle cx="{ix+iw}" cy="{iy+1}" r="1.6" fill="{R}"/>'
    elif inhalt == 'netz':
        s += f'<path d="M{ix} {iy+ih/2}l{iw*.25} -{ih*.3}l{iw*.25} {ih*.5}l{iw*.25} -{ih*.6}l{iw*.25} {ih*.3}" stroke="{GR}" stroke-width="1.2" fill="none"/>' + ''.join(f'<circle cx="{ix+iw*k}" cy="{iy+ih/2}" r="1" fill="{N}"/>' for k in (0, .5, 1))
    elif inhalt == 'schild':
        s += f'<path d="M{x+w/2} {iy}l{ih*.4} {ih*.2}v{ih*.3}q0 {ih*.3} -{ih*.4} {ih*.45}q-{ih*.4} -{ih*.15} -{ih*.4} -{ih*.45}v-{ih*.3}z" fill="{GR}"/><path d="M{x+w/2-2} {iy+ih*.5}l1.5 1.5 3-3" stroke="{W}" stroke-width="1" fill="none"/>'
    elif inhalt == 'code':
        s += ''.join(f'<path d="M{ix+(i%2)*3} {iy+1.5+i*2}h{iw*(.4+(i*37%5)/10)}" stroke="{c}" stroke-width="1"/>' for i, c in enumerate([NL, G, GR, NL, R][:int(ih/2)]))
    elif inhalt == 'herz':
        s += f'<path d="M{ix} {iy+ih/2}h{iw*.3}l2 -3 3 6 2 -3h{iw*.3}" stroke="{R}" stroke-width="1.2" fill="none"/>'
    elif inhalt == 'shop':
        s += ''.join(f'<rect x="{ix+i*iw/3+1}" y="{iy+1}" width="{iw/3-2}" height="{ih-2}" fill="{c}"/>' for i, c in enumerate([GL, GP, G]))
    elif inhalt == 'plan':
        s += f'<rect x="{ix}" y="{iy}" width="{iw}" height="{ih}" fill="#DCE6F2"/><path d="M{ix+2} {iy+ih-2}v-{ih-4}h{iw*.5}v{ih*.4}h{iw*.4}v{ih*.5}z" stroke="{BLAU}" stroke-width=".8" fill="none"/>'
    elif inhalt == 'ki':
        s += f'<circle cx="{x+w/2}" cy="{iy+ih/2}" r="{ih/2-.5}" fill="none" stroke="{G}" stroke-width="1"/><circle cx="{x+w/2}" cy="{iy+ih/2}" r="1.4" fill="{G}"/>' + ''.join(f'<path d="M{x+w/2} {iy+ih/2}l{dx} {dy}" stroke="{G}" stroke-width=".6"/>' for dx, dy in [(3, -2), (-3, -2), (0, 3)])
    return s

def laptop(x, y, inhalt='diagramm'):
    s = f'<path d="M{x} {y}h24l-2-2h-20z" fill="{GRAUD}" {st(.6)}/>' + f'<rect x="{x+3}" y="{y-14}" width="18" height="12" rx="1" fill="{N}"/>'
    return s + bildschirm(x+2, y+6, 20, 12, inhalt).split('<path d="M', 1)[0].replace(f'<rect x="{x+2}" y="{y-12}" width="20" height="12" rx="1.2" fill="{N}"/>', '')

def tafel(x, y, w=30, h=22):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#2A3A33" {st(1.2, G)}/>' + ''.join(f'<path d="M{x+4} {y+5+i*4}h{w*(.4+(i%3)*.15)}" stroke="{W}" stroke-width=".8" opacity=".8"/>' for i in range(int(h/4)-1))

def plakat(x, y, w=22, h=28, art='plan'):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#DCE6F2" {st(1)}/>'
    if art == 'plan': s += f'<path d="M{x+3} {y+h-3}v-{h-6}h{w*.5}v{h*.35}h{w*.35}v{h*.5}z" stroke="{BLAU}" stroke-width=".8" fill="none"/><path d="M{x+3} {y+h*.5}h{w*.5}" stroke="{BLAU}" stroke-width=".6"/>'
    if art == 'karte': s += f'<path d="M{x+2} {y+4}q{w*.4} {h*.2} {w*.3} {h*.45}t{w*.2} {h*.45}" stroke="{GR}" stroke-width="2" fill="none"/><path d="M{x+w*.55} {y+2}v{h-4}" stroke="{R}" stroke-width=".8" stroke-dasharray="2 1.5"/><circle cx="{x+w*.3}" cy="{y+h*.4}" r="1.5" fill="{R}"/><circle cx="{x+w*.8}" cy="{y+h*.6}" r="1.5" fill="{G}"/>'
    if art == 'kurve': s += f'<path d="M{x+3} {y+h-4}l{w*.25} -{h*.2}l{w*.2} {h*.08}l{w*.35} -{h*.5}" stroke="{GR}" stroke-width="1.4" fill="none"/>'
    return s

# ---------- Fahrzeuge ----------
def transporter(x, y, text_symbol='blitz', farbe=W, streifen=G):
    s = f'<ellipse cx="{x+38}" cy="{y+1}" rx="44" ry="3" fill="{N}" opacity=".2"/>'
    s += f'<path d="M{x} {y-6}v-36q0-5 5-5h52l16 16v25z" fill="{farbe}" {st(1.6)}/>'
    s += f'<path d="M{x+57} {y-47}v18h16" fill="{GLAS}" {st(1.3)}/><path d="M{x} {y-20}h73" stroke="{streifen}" stroke-width="5"/>'
    s += f'<path d="M{x+4} {y-50}h46M{x+8} {y-54}v4M{x+46} {y-54}v4" stroke="{GRAUD}" stroke-width="2"/>' + ''.join(f'<path d="M{x+i} {y-54}v4" stroke="{GRAUD}" stroke-width="1"/>' for i in range(14, 46, 6))
    if text_symbol == 'blitz':
        s += f'<path d="M{x+8} {y-34}h12l3-5 3 5h12" {st(1.2)} fill="none"/><path d="M{x+24} {y-40}l-4 7h3l-1 4 5-6h-3l1-5z" fill="{GL}" {st(.6)}/>'
    elif text_symbol == 'tropfen':
        s += f'<path d="M{x+22} {y-42}c-4 6-6 8-6 11a6 6 0 0 0 12 0c0-3-2-5-6-11z" fill="{BLAU}" {st(.8)}/>'
    elif text_symbol == 'zahnrad':
        s += f'<circle cx="{x+22}" cy="{y-34}" r="6" fill="none" stroke="{N}" stroke-width="3" stroke-dasharray="2.4 1.6"/><circle cx="{x+22}" cy="{y-34}" r="2.5" fill="{GL}"/>'
    elif text_symbol == 'schneeflocke':
        s += f'<path d="M{x+22} {y-42}v16M{x+15} {y-38}l14 8M{x+15} {y-30}l14-8" stroke="{BLAU}" stroke-width="1.6"/>'
    elif text_symbol == 'paket':
        s += f'<rect x="{x+15}" y="{y-41}" width="14" height="12" fill="#D2B07A" {st(.8)}/><path d="M{x+20} {y-41}h4v4h-4z" fill="{W}"/>'
    s += ''.join(f'<circle cx="{x+cx}" cy="{y-4}" r="7.5" fill="{N}"/><circle cx="{x+cx}" cy="{y-4}" r="3" fill="{GRAU}"/>' for cx in (16, 60))
    s += f'<rect x="{x+68}" y="{y-14}" width="5" height="4" fill="{GL}"/>'
    return s

def lkw(x, y, kuehl=False, aufschrift=''):
    s = f'<ellipse cx="{x+50}" cy="{y+1}" rx="56" ry="3" fill="{N}" opacity=".2"/>'
    s += f'<rect x="{x}" y="{y-52}" width="74" height="44" fill="{W if kuehl else "#EFE9DC"}" {st(1.5)}/>'
    s += ''.join(f'<path d="M{x+i} {y-52}v44" stroke="{GRAU}" stroke-width=".8"/>' for i in range(8, 74, 8))
    if kuehl: s += f'<rect x="{x+2}" y="{y-60}" width="18" height="8" fill="{GRAUD}" {st(.8)}/><path d="M{x+37} {y-44}v24M{x+27} {y-38}l20 12M{x+27} {y-26}l20-12" stroke="{BLAU}" stroke-width="2.2"/>'
    if aufschrift: s += schild(x+10, y-30, 54, aufschrift, N, GL, 5, 9)
    s += f'<path d="M{x+76} {y-8}v-30q0-4 4-4h12l10 14v20z" fill="{NL}" {st(1.5)}/><path d="M{x+82} {y-38}h9l7 10h-16z" fill="{GLAS}"/>'
    s += f'<rect x="{x}" y="{y-10}" width="102" height="4" fill="{N}"/>'
    s += ''.join(f'<circle cx="{x+cx}" cy="{y-3}" r="7" fill="{N}"/><circle cx="{x+cx}" cy="{y-3}" r="2.8" fill="{GRAU}"/>' for cx in (14, 30, 90))
    return s

def eauto(x, y, farbe=BLAU):
    s = f'<ellipse cx="{x+28}" cy="{y+1}" rx="32" ry="3" fill="{N}" opacity=".2"/>'
    s += f'<path d="M{x} {y-6}v-10q0-4 4-5l10-2 8-9h22l10 10 4 2v14z" fill="{farbe}" {st(1.4)}/>'
    s += f'<path d="M{x+24} {y-29}h18l7 8h-30z" fill="{GLAS}" {st(.8)}/><path d="M{x+36} {y-29}v8" {st(.8)}/>'
    s += ''.join(f'<circle cx="{x+cx}" cy="{y-5}" r="6" fill="{N}"/><circle cx="{x+cx}" cy="{y-5}" r="2.4" fill="{GRAU}"/>' for cx in (12, 46))
    return s

def gabelstapler(x, y):
    s = f'<ellipse cx="{x+18}" cy="{y+1}" rx="22" ry="2.5" fill="{N}" opacity=".2"/>'
    s += f'<path d="M{x} {y-6}v-16h22l4-18h6v34z" fill="#E3B341" {st(1.2)}/><path d="M{x+4} {y-22}v-18h18" {st(1.5)} fill="none"/>'
    s += f'<path d="M{x+34} {y-48}v44M{x+34} {y-4}h12" {st(2)}/>' + karton(x+36, y-6, 13, 11)
    s += ''.join(f'<circle cx="{x+cx}" cy="{y-5}" r="5" fill="{N}"/>' for cx in (6, 26))
    return s + person(x+12, y-14, shirt=GL, cap=GL, arm='front', scale=.55)

def traktor(x, y, farbe=GR):
    s = f'<ellipse cx="{x+30}" cy="{y+1}" rx="34" ry="3" fill="{N}" opacity=".2"/>'
    s += f'<path d="M{x+4} {y-14}v-16h24l4-16h22v32z" fill="{farbe}" {st(1.3)}/><path d="M{x+34} {y-42}h16v14h-18z" fill="{GLAS}" {st(.8)}/>'
    s += f'<path d="M{x+10} {y-30}v-10" {st(2.5)}/>'
    s += f'<circle cx="{x+44}" cy="{y-13}" r="13" fill="{N}"/><circle cx="{x+44}" cy="{y-13}" r="5" fill="{GL}"/><circle cx="{x+12}" cy="{y-8}" r="8" fill="{N}"/><circle cx="{x+12}" cy="{y-8}" r="3" fill="{GL}"/>'
    return s

# ---------- Gebäude außen ----------
def firmengebaeude(text, x=10, y=166, w=140, h=92, dach=NL, tor=True):
    s = f'<path d="M{x} {y}V{y-h}h{w}v{h}z" fill="#EFE9DC" {st(1.4)}/><path d="M{x-4} {y-h+2}l{w/2+4} -16l{w/2+4} 16z" fill="{dach}" {st(1.4)}/>'
    s += schild(x+14, y-h+6, w-28, text, N, GL, 5.5, 11)
    s += ''.join(fenster(x+8+i*22, y-h+24, 16, 14) for i in range(2))
    if tor:
        s += f'<rect x="{x+w-52}" y="{y-58}" width="46" height="58" fill="#3A4A63" {st(1.2)}/>'
    return s

def wohnhaus(x, y, w=80, dach='#7A3B2E'):
    s = f'<path d="M{x} {y}V{y-52}h{w}v52z" fill="{W}" {st(1.4)}/><path d="M{x-6} {y-50}L{x+w/2} {y-80}L{x+w+6} {y-50}z" fill="{dach}" {st(1.4)}/>'
    s += ''.join(f'<path d="M{x+w/2-(yy-(y-80))*(w/2+6)/30:.1f} {yy}h{(yy-(y-80))*(w+12)/30:.1f}" stroke="#5E2C22" stroke-width=".6"/>' for yy in range(y-74, y-50, 5))
    s += fenster(x+8, y-42, 18, 16) + f'<rect x="{x+w-28}" y="{y-34}" width="16" height="34" fill="{NL}" {st(1.2)}/><circle cx="{x+w-15}" cy="{y-16}" r="1.2" fill="{GL}"/>'
    return s

def rathaus(x, y, w=110):
    s = f'<path d="M{x} {y}V{y-60}h{w}v60z" fill="#F3EDE0" {st(1.4)}/><path d="M{x-4} {y-60}l{w/2+4} -22l{w/2+4} 22z" fill="{NL}" {st(1.4)}/>'
    s += f'<rect x="{x+w/2-8}" y="{y-104}" width="16" height="26" fill="#F3EDE0" {st(1.2)}/><path d="M{x+w/2-10} {y-104}l10-12 10 12z" fill="{NL}" {st(1)}/><circle cx="{x+w/2}" cy="{y-94}" r="4.5" fill="{W}" {st(.8)}/><path d="M{x+w/2} {y-94}v-3M{x+w/2} {y-94}h2.5" {st(.7)}/>'
    s += ''.join(f'<path d="M{x+10+i*18} {y-4}v-30a6 6 0 0 1 12 0v30z" fill="{GLAS}" {st(1)}/>' for i in range(int((w-14)/18)))
    s += f'<path d="M{x+w/2-10} {y}v-20a10 10 0 0 1 20 0v20z" fill="{NL}" {st(1.2)}/>'
    s += f'<path d="M{x+6} {y-60}v-16" {st(1)}/><path d="M{x+6} {y-76}l12 3-12 3z" fill="{G}"/>'
    return s

def laterne(x, y, h=70, an=True):
    s = f'<path d="M{x} {y}v-{h}q0-8 8-8h6" {st(2)} fill="none"/><path d="M{x+10} {y-h-10}h14l-3 6h-8z" fill="{N}"/>'
    if an: s += f'<path d="M{x+11} {y-h-4}h12l14 40h-40z" fill="{GP}" opacity=".35"/><ellipse cx="{x+17}" cy="{y-h-4}" rx="4" ry="1.5" fill="{GL}"/>'
    return s

# ---------- Gegenstände ----------
def roboterarm(x, y, k=1, farbe=ORANGE):
    s = f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="0" cy="0" rx="18" ry="2.5" fill="{N}" opacity=".2"/>'
    s += f'<rect x="-14" y="-8" width="28" height="8" fill="{N}"/><path d="M-8 -8v-8h16v8z" fill="{farbe}" {st(1)}/>'
    s += f'<path d="M0 -14L-10 -44L14 -62" stroke="{N}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0 -14L-10 -44L14 -62" stroke="{farbe}" stroke-width="6.5" stroke-linecap="round" fill="none"/>'
    s += f'<circle cx="0" cy="-14" r="4.5" fill="{N}"/><circle cx="-10" cy="-44" r="4.5" fill="{N}"/><circle cx="-10" cy="-44" r="1.8" fill="{GRAU}"/>'
    s += f'<path d="M14 -62l8 4M14 -62l6 8" {st(2.5)}/><path d="M22 -58l4 2M20 -54l2 4" {st(1.8)}/></g>'
    return s

def schweissroboter(x, y):
    s = roboterarm(x, y, 1, GL)
    s += f'<path d="M{x+30} {y-50}l6 -3-2 6 6 0-5 4 4 5-6-2-2 6-1-6-6 1 4-5z" fill="{GP}" {st(.4, ORANGE)}/>'
    s += f'<rect x="{x+20}" y="{y-36}" width="34" height="5" fill="{GRAUD}" {st(.8)}/><path d="M{x+24} {y-31}v31M{x+50} {y-31}v31" {st(2)}/>'
    s += ''.join(f'<circle cx="{x+32+i*4}" cy="{y-44+i*3}" r=".9" fill="{ORANGE}"/>' for i in range(4))
    return s

def foerderband(x, y, w=110, ware='karton'):
    s = f'<rect x="{x}" y="{y-26}" width="{w}" height="8" rx="4" fill="{N}"/>' + ''.join(f'<circle cx="{x+6+i}" cy="{y-22}" r="2" fill="{GRAU}"/>' for i in range(0, w-8, 12))
    s += ''.join(f'<path d="M{x+8+i} {y-18}v18" {st(2)}/>' for i in range(0, w-10, 40))
    for i in range(0, w-20, 26):
        if ware == 'karton': s += karton(x+6+i, y-26, 16, 13)
        elif ware == 'glas': s += f'<rect x="{x+10+i}" y="{y-40}" width="10" height="14" rx="2" fill="{GLAS}" {st(.8)}/><rect x="{x+10+i}" y="{y-42}" width="10" height="3" fill="{G}"/><rect x="{x+11}" y="{y-34}" width="0" height="0"/>'
    return s

def verpackungsmaschine(x, y):
    s = f'<rect x="{x}" y="{y-70}" width="56" height="52" rx="3" fill="#E8ECF0" {st(1.4)}/>'
    s += f'<rect x="{x+6}" y="{y-62}" width="28" height="26" fill="{GLAS}" {st(1)}/><path d="M{x+10} {y-40}h20M{x+20} {y-60}v12" {st(1.2)}/><rect x="{x+15}" y="{y-48}" width="10" height="8" fill="#D2B07A" {st(.6)}/>'
    s += f'<rect x="{x+38}" y="{y-62}" width="13" height="18" rx="1" fill="{N}"/><rect x="{x+40}" y="{y-60}" width="9" height="6" fill="#7BE0A6"/>' + ''.join(f'<circle cx="{x+41+i*4}" cy="{y-49}" r="1.4" fill="{c}"/>' for i, c in enumerate([R, GL, GR]))
    s += f'<path d="M{x+4} {y-18}v18M{x+52} {y-18}v18" {st(2.5)}/><path d="M{x+44} {y-70}v-8h6v8" fill="{R}" {st(.8)}/>'
    return s

def spannsystem(x, y):
    s = f'<rect x="{x}" y="{y-30}" width="70" height="30" fill="{GRAUD}" {st(1.3)}/><rect x="{x-4}" y="{y-36}" width="78" height="7" fill="{GRAU}" {st(1.2)}/>'
    s += f'<path d="M{x+6} {y-36}v-16h14v16M{x+50} {y-36}v-16h14v16" fill="{BLAU}" {st(1.2)}/><path d="M{x+20} {y-46}h6M{x+44} {y-46}h6" {st(3)}/>'
    s += f'<rect x="{x+26}" y="{y-54}" width="18" height="18" fill="{GL}" {st(1)}/><circle cx="{x+35}" cy="{y-45}" r="3" fill="{N}"/>'
    s += ''.join(f'<path d="M{x+6+i} {y-26}h8" stroke="{W}" stroke-width="1" opacity=".6"/>' for i in range(0, 60, 14))
    return s

def pumpe(x, y):
    s = f'<ellipse cx="{x+30}" cy="{y}" rx="34" ry="3" fill="{N}" opacity=".2"/><rect x="{x}" y="{y-8}" width="64" height="8" fill="{N}"/>'
    s += f'<rect x="{x+4}" y="{y-34}" width="30" height="26" rx="4" fill="{BLAU}" {st(1.3)}/>' + ''.join(f'<path d="M{x+8} {y-30+i*4}h22" stroke="#355E8A" stroke-width="1.2"/>' for i in range(6))
    s += f'<circle cx="{x+46}" cy="{y-22}" r="14" fill="{BLAU}" {st(1.3)}/><circle cx="{x+46}" cy="{y-22}" r="6" fill="#355E8A" {st(.8)}/>'
    s += f'<path d="M{x+46} {y-36}v-14h20M{x+60} {y-22}h16" stroke="{GRAUD}" stroke-width="7"/><path d="M{x+46} {y-36}v-14h20M{x+60} {y-22}h16" {st(1)} fill="none" opacity=".4"/>'
    s += f'<rect x="{x+62}" y="{y-56}" width="4" height="12" fill="{N}"/><rect x="{x+74}" y="{y-28}" width="4" height="12" fill="{N}"/><circle cx="{x+20}" cy="{y-40}" r="5" fill="{W}" {st(.8)}/><path d="M{x+20} {y-40}l2.5-2" stroke="{R}" stroke-width="1"/>'
    return s

def rohre(x, y, w=150):
    return f'<path d="M{x} {y}h{w}M{x} {y+8}h{w}" stroke="{GRAUD}" stroke-width="5"/><path d="M{x} {y+16}h{w}" stroke="{G}" stroke-width="4"/>' + ''.join(f'<rect x="{x+i}" y="{y-4}" width="3" height="24" fill="{N}"/>' for i in range(6, w, 34))

def sondermaschine(x, y):
    s = f'<rect x="{x}" y="{y-78}" width="70" height="78" rx="3" fill="#E8ECF0" {st(1.4)}/><rect x="{x}" y="{y-78}" width="70" height="8" fill="{N}"/>'
    s += f'<rect x="{x+6}" y="{y-64}" width="40" height="36" fill="{GLAS}" {st(1)}/>' + roboterarm(x+24, y-30, .45, GL)
    s += f'<rect x="{x+50}" y="{y-64}" width="15" height="22" rx="1" fill="{N}"/><rect x="{x+52}" y="{y-62}" width="11" height="8" fill="#7BE0A6"/><circle cx="{x+57}" cy="{y-48}" r="2.5" fill="{R}" {st(.6)}/>'
    s += f'<path d="M{x+4} {y-20}h62" stroke="#E3B341" stroke-width="3" stroke-dasharray="5 4"/><path d="M{x+60} {y-78}v-10h6v10" fill="{GR}" {st(.6)}/><circle cx="{x+63}" cy="{y-90}" r="3" fill="{GR}"/>'
    return s

def kraneisen(): # Hallenkran
    return f'<rect y="22" width="160" height="6" fill="#E3B341" {st(1)}/><path d="M60 28v34" {st(1.2)}/><path d="M56 62h8l-1 6a3 3 0 0 1-6 0z" fill="{N}"/>' + ''.join(f'<path d="M{x} 22l6 6M{x+6} 22l-6 6" stroke="{N}" stroke-width=".6"/>' for x in range(0, 160, 12))

def halle(obj_fn, schildtext=None, leute=((128, 'GL'),), kran=True):
    s = wand('#E6E1D6') + ''.join(f'<path d="M{x} 0v150" stroke="#D5CFC2" stroke-width="1.4"/>' for x in range(0, 160, 32))
    s += ''.join(fenster(6+i*38, 34, 30, 16, sprossen=False) for i in range(4))
    if kran: s += kraneisen()
    s += boden_beton(150)
    if schildtext: s += schild(40, 6, 80, schildtext, N, GL, 5.5, 11)
    s += obj_fn()
    for px, c in leute:
        s += person(px, 182, shirt={'GL': GL, 'NL': NL, 'W': W, 'O': ORANGE}[c], cap='#E3B341', arm='front', hold='tablet')
    return s

def kuh(x, y, k=1):
    s = f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="22" cy="0" rx="26" ry="2.5" fill="{N}" opacity=".2"/>'
    s += f'<path d="M4 -34h34c6 0 10 4 10 10v8H0v-12c0-4 2-6 4-6z" fill="{W}" {st(1.2)}/>'
    s += f'<path d="M8 -30c6 0 8 4 8 7s-3 5-8 5zM26 -34h8v9h-8zM40 -24c4 0 6 3 6 6h-8z" fill="{N}"/>'
    s += f'<path d="M4 -16v16M10 -16v16M38 -16v16M44 -16v16" {st(2.4)}/><path d="M18 -16q3 4 6 0" fill="#F0B8B8" {st(.6)}/>'
    s += f'<path d="M44 -32l6-6q8 0 10 6l-2 8h-10z" fill="{W}" {st(1.2)}/><ellipse cx="57" cy="-24" rx="4" ry="3" fill="#F0B8B8" {st(.8)}/><circle cx="52" cy="-32" r="1" fill="{N}"/><path d="M48 -38l-2-5M54 -38l2-5" stroke="{GP}" stroke-width="1.6"/>'
    s += f'<path d="M0 -30q-6 6-4 14" {st(1)} fill="none"/><rect x="48" y="-29" width="3" height="4" fill="{GL}" {st(.4)}/></g>'
    return s

def schwein(x, y):
    return (f'<g transform="translate({x} {y})"><ellipse cx="0" cy="-10" rx="14" ry="9" fill="#F4C4C4" {st(1)}/><ellipse cx="13" cy="-12" rx="4" ry="3.5" fill="#EBA9A9" {st(.8)}/>'
            f'<circle cx="8" cy="-15" r=".8" fill="{N}"/><path d="M-8 -3v3M-3 -2v2M4 -2v2M9 -3v3" {st(1.6)}/><path d="M-14 -12q-4-2-2-5" {st(.8)} fill="none"/></g>')

def stall(x0=0):
    s = f'<rect width="160" height="200" fill="#E9E2D2"/>' + ''.join(f'<path d="M{x} 0v150" stroke="#D7CDB7" stroke-width="5"/>' for x in range(0, 170, 40))
    s += f'<path d="M0 30h160" stroke="{BR}" stroke-width="5"/>' + ''.join(fenster(14+i*48, 44, 22, 14, sprossen=False) for i in range(3))
    s += f'<rect y="150" width="160" height="50" fill="#C9B07E"/>' + ''.join(f'<path d="M{x} {y}l4 -2" stroke="#E3C88E" stroke-width="1"/>' for x, y in [(10, 170), (30, 182), (60, 176), (90, 188), (120, 172), (140, 186), (75, 160), (20, 192)])
    s += f'<path d="M0 132h160" stroke="{GRAUD}" stroke-width="3"/>' + ''.join(f'<path d="M{x} 118v32" stroke="{GRAUD}" stroke-width="2.5"/>' for x in range(6, 160, 30))
    return s

def feld(y=110, reihen=True, frucht=GR):
    s = f'<rect y="{y}" width="160" height="{200-y}" fill="#B8915A"/>'
    if reihen:
        for i, yy in enumerate(range(y+8, 200, 12)):
            s += f'<path d="M0 {yy}h160" stroke="#9C7A48" stroke-width="3"/>' + ''.join(f'<path d="M{x} {yy}c-2-4-1-7 0-9 1 2 2 5 0 9z" fill="{frucht}"/>' for x in range(4 + (i % 2) * 6, 160, 12))
    return s

def huegel(y=110, c='#A9C4AE'):
    return f'<path d="M0 {y}q40-24 90-8t70-6v{200-y}H0z" fill="{c}"/>'

def sprinkler(x, y):
    s = f'<path d="M{x} {y}v-8" {st(2)}/><circle cx="{x}" cy="{y-9}" r="2.5" fill="{N}"/>'
    s += ''.join(f'<path d="M{x} {y-10}q{dx/2} -14 {dx} -4" stroke="{BLAU}" stroke-width="1.2" fill="none" stroke-dasharray="2 2"/>' for dx in (-30, -18, 18, 30))
    return s

def sack(x, y, text='DÜNGER', c='#E8E0CC'):
    return (f'<path d="M{x} {y}q-2-20 4-24h20q6 4 4 24z" fill="{c}" {st(1)}/><path d="M{x+4} {y-24}q10 4 20 0" {st(.8)} fill="none"/>'
            f'<rect x="{x+3}" y="{y-16}" width="22" height="8" fill="{GR}"/><text x="{x+14}" y="{y-10.5}" text-anchor="middle" font-size="4" font-weight="700" fill="{W}" font-family="Inter,Arial">{text}</text>')

def feldroboter(x, y):
    s = f'<ellipse cx="{x+24}" cy="{y}" rx="30" ry="3" fill="{N}" opacity=".25"/>'
    s += f'<rect x="{x}" y="{y-34}" width="50" height="14" rx="3" fill="{W}" {st(1.4)}/><rect x="{x+4}" y="{y-44}" width="42" height="8" fill="{NL}" {st(1)}/>' + ''.join(f'<path d="M{x+6+i*8} {y-44}v8" stroke="#5A7BA8" stroke-width="1"/>' for i in range(5))
    s += f'<path d="M{x+4} {y-20}v12M{x+46} {y-20}v12" {st(3)}/>' + ''.join(f'<circle cx="{x+cx}" cy="{y-5}" r="5.5" fill="{N}"/>' for cx in (4, 46))
    s += f'<path d="M{x+18} {y-20}l-2 14M{x+25} {y-20}v14M{x+32} {y-20}l2 14" stroke="{GRAUD}" stroke-width="1.6"/><circle cx="{x+25}" cy="{y-27}" r="3" fill="{GL}" {st(.6)}/><path d="M{x+25} {y-44}v-8" {st(1)}/><circle cx="{x+25}" cy="{y-53}" r="2" fill="{R}"/>'
    return s

def biogas(x, y):
    s = ''.join(f'<path d="M{x+dx} {y}v-24a22 18 0 0 1 44 0v24z" fill="{c}" {st(1.3)}/><path d="M{x+dx} {y-24}h44" stroke="{N}" stroke-width=".8"/>' for dx, c in [(0, '#D7E0C9'), (52, '#E8E0CC')])
    s += f'<path d="M{x+4} {y-34}q18-14 36 0" stroke="{W}" stroke-width="2.5" fill="none" opacity=".7"/>'
    s += f'<path d="M{x+48} {y-10}h4" {st(3)}/><path d="M{x+102} {y}v-60" {st(3)}/><path d="M{x+98} {y-60}h8v-6h-8z" fill="{GRAUD}" {st(1)}/>'
    s += f'<path d="M{x+102} {y-66}c-5-6-2-12 0-16 2 4 6 8 0 16z" fill="{ORANGE}"/><path d="M{x+102} {y-68}c-2-3-1-6 0-8 1 2 3 4 0 8z" fill="{GL}"/>'
    return s

def solarfeld(x, y, n=3):
    s = ''
    for i in range(n):
        xx = x + i*44
        s += f'<path d="M{xx} {y-14}l10-26h34l-10 26z" fill="#2B4A7E" {st(1.2)}/>' + ''.join(f'<path d="M{xx+3+j*8.5} {y-14}l10-26" stroke="#5A7BA8" stroke-width=".8"/>' for j in range(1, 4)) + f'<path d="M{xx+5} {y-27}h34" stroke="#5A7BA8" stroke-width=".8"/>'
        s += f'<path d="M{xx+22} {y-14}v14" {st(2)}/>'
    return s

def batteriespeicher(x, y):
    s = f'<ellipse cx="{x+40}" cy="{y}" rx="44" ry="3" fill="{N}" opacity=".2"/>'
    for i in range(3):
        xx = x + i*27
        s += f'<rect x="{xx}" y="{y-56}" width="25" height="56" rx="2" fill="#F3F5F7" {st(1.3)}/><rect x="{xx+4}" y="{y-50}" width="17" height="10" rx="1" fill="{N}"/>'
        s += f'<rect x="{xx+6}" y="{y-48}" width="{4+i*4}" height="6" fill="#7BE0A6"/>' + ''.join(f'<path d="M{xx+4} {y-34+j*5}h17" stroke="{GRAU}" stroke-width="1"/>' for j in range(5))
    s += f'<path d="M{x+36} {y-64}l-5 8h4l-2 6 7-9h-4l2-5z" fill="{GL}" {st(.8)}/>'
    return s

def ladesaeule(x, y):
    s = f'<ellipse cx="{x+8}" cy="{y}" rx="12" ry="2" fill="{N}" opacity=".2"/><rect x="{x}" y="{y-58}" width="18" height="58" rx="3" fill="{W}" {st(1.4)}/>'
    s += f'<rect x="{x+3}" y="{y-52}" width="12" height="9" fill="{N}"/><rect x="{x+4}" y="{y-50}" width="7" height="5" fill="#7BE0A6"/><path d="M{x+9} {y-38}l-3 5h2.5l-1 4 4-5.5h-2.5l1-3.5z" fill="{GL}" {st(.5)}/>'
    s += f'<rect x="{x}" y="{y-58}" width="18" height="4" fill="{GR}"/><path d="M{x+18} {y-28}q12 0 14 10t10 8" stroke="{N}" stroke-width="2.2" fill="none"/>'
    return s

def waermepumpe(x, y, k=1):
    s = f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="24" cy="0" rx="26" ry="3" fill="{N}" opacity=".2"/><rect x="0" y="-40" width="48" height="38" rx="3" fill="#FBFAF7" {st(1.6)}/>'
    s += f'<circle cx="17" cy="-21" r="13" fill="#E7E2D6" {st(1.4)}/>' + ''.join(f'<circle cx="17" cy="-21" r="{r}" fill="none" stroke="{N}" stroke-width=".6"/>' for r in (10, 7, 4))
    s += f'<path d="M17 -21c-2-7 5-9 5-3M17 -21c7-2 9 5 3 5M17 -21c2 7-5 9-5 3M17 -21c-7 2-9-5-3-5" fill="{G}" {st(.7)}/>'
    s += f'<rect x="35" y="-34" width="8" height="26" fill="{N}"/>' + ''.join(f'<path d="M37 {yy}h4" stroke="{GL}"/>' for yy in range(-30, -10, 4))
    s += f'<path d="M4 -2v4M44 -2v4" {st(2.5)}/><path d="M22 -46c-3-5 3-7 0-12M30 -46c-3-5 3-7 0-12" stroke="{R}" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>'
    return s

def server(x, y, n=2):
    s = ''
    for i in range(n):
        xx = x + i*26
        s += f'<rect x="{xx}" y="{y-80}" width="24" height="80" fill="{N}" {st(1)}/>' + ''.join(f'<rect x="{xx+3}" y="{y-76+j*9}" width="18" height="7" fill="{NL}"/><circle cx="{xx+6}" cy="{y-72.5+j*9}" r="1" fill="{["#7BE0A6", GL, "#7BE0A6", R][(i+j) % 4]}"/><path d="M{xx+10} {y-72.5+j*9}h8" stroke="#5A7BA8" stroke-width=".8"/>' for j in range(8))
    return s

def fensterelement(x, y, w=34, h=50):
    return f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="{W}" {st(1.5)}/><rect x="{x+4}" y="{y-h+4}" width="{w-8}" height="{h-8}" fill="{GLAS}" {st(1)}/><path d="M{x+w/2} {y-h+4}v{h-8}" {st(1.2)}/><path d="M{x+7} {y-12}l{w*.3} -{h*.5}" stroke="{W}" stroke-width="2.5" opacity=".8"/><rect x="{x+w/2+2}" y="{y-h/2-4}" width="2" height="8" fill="{GRAUD}"/>'

def bock(x, y, w=40):
    return f'<path d="M{x} {y}l6-40M{x+w} {y}l-6-40M{x+6} {y-40}h{w-12}" stroke="{BR}" stroke-width="3"/>'

def fassade(x, y, w=110, h=120):
    s = f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="#DDD6C8" {st(1.4)}/>'
    for r in range(int(h/24)):
        for c in range(int(w/22)):
            fx, fy = x+4+c*22, y-h+4+r*24
            s += f'<rect x="{fx}" y="{fy}" width="18" height="18" fill="{GLAS if (r+c) % 3 else "#9FBFD0"}" {st(.8)}/>' if (r+c) % 4 else f'<rect x="{fx}" y="{fy}" width="18" height="18" fill="{G}" {st(.8)}/>'
    s += f'<path d="M{x+w} {y-h}v{h}" stroke="{N}" stroke-width="2"/>'
    return s

def geruest(x, y, w=40, h=110):
    s = ''.join(f'<path d="M{x+i} {y}v-{h}" stroke="{GRAUD}" stroke-width="2"/>' for i in (0, w))
    s += ''.join(f'<path d="M{x} {y-j}h{w}" stroke="{HOLZ}" stroke-width="3"/><path d="M{x} {y-j}l{w} -26" stroke="{GRAUD}" stroke-width="1"/>' for j in range(26, h, 26))
    return s

def kran(x, y, h=150):
    s = f'<path d="M{x} {y}v-{h}M{x+8} {y}v-{h}" stroke="#E3B341" stroke-width="2.5"/>' + ''.join(f'<path d="M{x} {y-j}l8 -10" stroke="#E3B341" stroke-width="1.2"/>' for j in range(0, h, 10))
    s += f'<path d="M{x-30} {y-h}h110" stroke="#E3B341" stroke-width="4"/><rect x="{x-34}" y="{y-h}" width="16" height="10" fill="{GRAUD}"/><rect x="{x-4}" y="{y-h+4}" width="14" height="10" fill="{GLAS}" {st(1)}/>'
    s += f'<path d="M{x+60} {y-h}v50" {st(1)}/><path d="M{x+56} {y-h+50}h8l-1 5a3 3 0 0 1-6 0z" fill="{N}"/>'
    return s

def holzbalken(x, y, n=4):
    s = ''
    for i in range(n):
        s += f'<rect x="{x+i*3}" y="{y-8-i*8}" width="80" height="8" fill="{["#D6A867", "#C99A55", "#DDB577", "#C4904A"][i % 4]}" {st(1)}/><path d="M{x+i*3+10} {y-4-i*8}q20-2 40 0" stroke="#A9783E" stroke-width=".7" fill="none"/><circle cx="{x+i*3+78}" cy="{y-4-i*8}" r="2.5" fill="none" stroke="#A9783E" stroke-width=".6"/>'
    return s

def dachstuhl(x, y):
    s = f'<path d="M{x} {y}l50-48 50 48" stroke="{HOLZ}" stroke-width="6" fill="none"/><path d="M{x} {y}h100M{x+50} {y-48}v48M{x+25} {y-24}h50" stroke="{HOLZ}" stroke-width="4"/>'
    return s + f'<path d="M{x} {y}l50-48 50 48" {st(1)} fill="none"/>'

def sprinkleranlage(x, y):
    s = f'<path d="M{x} 30h120" stroke="{R}" stroke-width="5"/>' + ''.join(f'<path d="M{x+i} 30v10" stroke="{R}" stroke-width="3"/><path d="M{x+i-4} 42h8" {st(2)}/>' for i in range(10, 120, 36))
    s += f'<rect x="{x}" y="{y-50}" width="26" height="40" fill="{R}" {st(1.3)}/><circle cx="{x+13}" cy="{y-36}" r="6" fill="{W}" {st(1)}/><path d="M{x+13} {y-36}l3-3" {st(1)}/>'
    s += f'<path d="M{x+38} {y-4}v-30a6 6 0 0 1 12 0v30z" fill="{R}" {st(1.3)}/><path d="M{x+44} {y-40}v-6h6l4 4" {st(1.5)} fill="none"/><rect x="{x+38}" y="{y-24}" width="12" height="8" fill="{W}"/>'
    return s

def technikmodul(x, y):
    s = f'<rect x="{x}" y="{y-64}" width="70" height="64" rx="2" fill="#F3F5F7" {st(1.4)}/><path d="M{x+35} {y-64}v64" {st(1)}/>'
    s += f'<circle cx="{x+17}" cy="{y-40}" r="10" fill="none" {st(1.2)}/><path d="M{x+17} {y-40}l5-5" stroke="{R}" stroke-width="1.4"/><rect x="{x+42}" y="{y-56}" width="22" height="12" fill="{N}"/><rect x="{x+44}" y="{y-54}" width="12" height="8" fill="#7BE0A6"/>'
    s += f'<path d="M{x+10} {y-64}v-20M{x+22} {y-64}v-20M{x+50} {y-64}v-20" stroke="{G}" stroke-width="4"/><path d="M{x+10} {y-64}v-20" stroke="{R}" stroke-width="2"/><path d="M{x+22} {y-64}v-20" stroke="{BLAU}" stroke-width="2"/>'
    s += f'<path d="M{x+42} {y-30}h22M{x+42} {y-22}h22M{x+42} {y-14}h22" stroke="{GRAU}" stroke-width="2"/>'
    return s

def lagerregal(x, y, w=70, h=110):
    s = f'<path d="M{x} {y}v-{h}M{x+w} {y}v-{h}" stroke="{BLAU}" stroke-width="3"/>'
    for j in range(4):
        yy = y - 8 - j*(h/4)
        s += f'<path d="M{x} {yy}h{w}" stroke="{ORANGE}" stroke-width="3"/>'
        for i in range(0, w-14, 17): s += karton(x+3+i, yy, 14, 12 if (i+j) % 2 else 15)
    return s

def paketstapel(x, y):
    return karton(x, y, 20, 16) + karton(x+22, y, 18, 14) + karton(x+6, y-16, 18, 14) + f'<path d="M{x+12} {y-26}h6" stroke="{R}" stroke-width="1.2"/>'

def kuehlregal(x, y, w=60):
    s = f'<rect x="{x}" y="{y-80}" width="{w}" height="80" fill="#F3F5F7" {st(1.4)}/><rect x="{x+3}" y="{y-76}" width="{w-6}" height="64" fill="#DCEBF2" {st(.8)}/>'
    for j in range(4):
        yy = y - 62 + j*15
        s += f'<path d="M{x+3} {yy}h{w-6}" stroke="{GRAU}" stroke-width="1.5"/>' + ''.join(f'<rect x="{x+6+i*10}" y="{yy-8}" width="7" height="8" fill="{["#F0F0E8", GL, "#7BE0A6", W, GP][(i+j) % 5]}" {st(.5)}/>' for i in range(int((w-10)/10)))
    return s

def schneeflocken(x, y):
    return ''.join(f'<path d="M{x+dx} {y+dy-3}v6M{x+dx-2.6} {y+dy-1.5}l5.2 3M{x+dx-2.6} {y+dy+1.5}l5.2-3" stroke="{BLAU}" stroke-width=".8"/>' for dx, dy in [(0, 0), (10, 8), (-8, 10)])

# ---------- Medizin ----------
def klinikbett(x, y):
    s = f'<rect x="{x}" y="{y-26}" width="64" height="8" rx="2" fill="{W}" {st(1.3)}/><rect x="{x+2}" y="{y-32}" width="16" height="7" rx="3" fill="{W}" {st(1)}/><path d="M{x+20} {y-28}h42" stroke="{BLAU}" stroke-width="4"/>'
    s += f'<path d="M{x} {y-18}v14M{x+64} {y-18}v14M{x-2} {y-40}v22M{x+66} {y-34}v16" {st(2)}/><circle cx="{x+4}" cy="{y-2}" r="2.5" fill="{N}"/><circle cx="{x+60}" cy="{y-2}" r="2.5" fill="{N}"/>'
    return s

def diagnosegeraet(x, y):
    s = f'<rect x="{x}" y="{y-56}" width="40" height="56" rx="4" fill="#F3F5F7" {st(1.4)}/><rect x="{x+4}" y="{y-52}" width="32" height="22" rx="2" fill="{N}"/><path d="M{x+6} {y-40}h8l2-5 3 10 3-8 2 3h10" stroke="#7BE0A6" stroke-width="1.2" fill="none"/>'
    s += ''.join(f'<circle cx="{x+8+i*8}" cy="{y-22}" r="2.2" fill="{c}" {st(.5)}/>' for i, c in enumerate([R, GL, GR, BLAU]))
    s += f'<path d="M{x+40} {y-40}q16 4 14 20" stroke="{GRAUD}" stroke-width="2" fill="none"/><circle cx="{x+54}" cy="{y-18}" r="4" fill="{GRAU}" {st(1)}/><circle cx="{x+6}" cy="{y}" r="2.5" fill="{N}"/><circle cx="{x+34}" cy="{y}" r="2.5" fill="{N}"/>'
    return s

def laufband(x, y):
    s = f'<path d="M{x} {y-4}l70 0 0-10h-64z" fill="{N}"/><rect x="{x+4}" y="{y-14}" width="62" height="4" fill="{NL}"/><path d="M{x+62} {y-14}l6-50" {st(3)}/><rect x="{x+56}" y="{y-74}" width="20" height="13" rx="2" fill="{N}"/><rect x="{x+58}" y="{y-72}" width="12" height="7" fill="#7BE0A6"/><path d="M{x+40} {y-50}h24" {st(2.5)}/>'
    return s

def rollstuhl(x, y):
    s = f'<circle cx="{x+16}" cy="{y-14}" r="14" fill="none" {st(2.2)}/><circle cx="{x+16}" cy="{y-14}" r="2" fill="{N}"/><circle cx="{x+40}" cy="{y-4}" r="4" fill="none" {st(1.8)}/>'
    s += f'<path d="M{x+10} {y-48}v24h22l6 16M{x+10} {y-24}h-2M{x+6} {y-48}h6" {st(2.2)} fill="none"/><rect x="{x+12}" y="{y-30}" width="22" height="5" fill="{BLAU}"/><rect x="{x+11}" y="{y-46}" width="5" height="20" fill="{BLAU}"/>'
    return s

def kruecke(x, y):
    return f'<path d="M{x} {y}l6-50M{x+6} {y-50}h-6M{x+2} {y-26}h6" {st(2.4)}/><rect x="{x-3}" y="{y-54}" width="10" height="5" rx="2" fill="{NL}"/>'

def regal_material(x, y, w=60):
    s = f'<rect x="{x}" y="{y-90}" width="{w}" height="90" fill="{W}" {st(1.3)}/>'
    for j in range(4):
        yy = y - 8 - j*22
        s += f'<path d="M{x} {yy}h{w}" {st(1.2)}/>' + ''.join(f'<rect x="{x+3+i*14}" y="{yy-14}" width="12" height="14" fill="{["#DCEBF2", W, "#F3E6EE", "#E8F3EA"][(i+j) % 4]}" {st(.7)}/><path d="M{x+6+i*14} {yy-8}h3M{x+7.5+i*14} {yy-9.5}v3" stroke="{BLAU}" stroke-width=".8"/>' for i in range(int(w/14)))
    return s

def mikroskop(x, y):
    return (f'<path d="M{x} {y}h28M{x+6} {y}v-6h16v6" fill="{N}" {st(1.2)}/><path d="M{x+16} {y-6}v-10q10-2 8-18" {st(2.5)} fill="none"/>'
            f'<path d="M{x+6} {y-40}l8-6 10 14-8 6z" fill="{W}" {st(1.2)}/><rect x="{x+6}" y="{y-20}" width="16" height="3" fill="{GRAUD}"/><circle cx="{x+10}" cy="{y-44}" r="2" fill="{N}"/>')

def kreuz(x, y, k=1, c=GR):
    return f'<path transform="translate({x} {y}) scale({k})" d="M-3 -9h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="{c}"/>'

def klinik_innen(sign=None):
    s = wand('#EAF1F3') + f'<rect y="96" width="160" height="4" fill="#B8CDD3"/>' + boden_fliesen(150) + fenster(110, 26, 36, 30)
    if sign: s += schild(14, 10, 72, sign, BLAU, W, 5, 10)
    return s

def arzt(x, y, frau=False, hold='tablet'):
    return person(x, y, shirt=W, pants=NL, hair=BR if frau else N, arm='front', hold=hold, frau=frau) + f'<path d="M{x-3} {y-36}q3 8 6 0" stroke="{GRAUD}" stroke-width="1" fill="none"/>'

# ---------- Lebensmittel / Genuss ----------
def fisch(x, y, k=1, c='#C9A46A'):
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M0 0c4-8 14-10 22-5l6-5v16l-6-5c-8 5-18 3-22-1z" fill="{c}" {st(.8)}/><circle cx="5" cy="-1" r="1" fill="{N}"/><path d="M10 -5c1 3 1 6 0 8" stroke="#A9783E" stroke-width=".6" fill="none"/></g>'

def raeucherofen(x, y):
    s = ziegel(x, y-80, 50, 80, '#B65E44', '#8A4433', 7, 12) + f'<rect x="{x+8}" y="{y-60}" width="34" height="40" fill="#2B2219" {st(1)}/>'
    s += ''.join(f'<path d="M{x+10} {y-56+j*12}h30" stroke="{GRAUD}" stroke-width="1"/>' + ''.join(f'<path d="M{x+14+i*7} {y-56+j*12}v2" {st(.5)}/>' + fisch(x+13+i*7, y-46+j*12, .32, '#D9A55A').replace('scale(0.32)', 'scale(.32) rotate(90)') for i in range(4)) for j in range(3))
    s += f'<path d="M{x+20} {y-80}v-20h10v20" fill="#8A4433" {st(1)}/><path d="M{x+25} {y-104}c-6-6 6-10 0-16s6-10 0-14" stroke="{GRAU}" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>'
    return s

def theke(x, y, w=90, c=HOLZ, front=NL):
    return f'<rect x="{x}" y="{y-36}" width="{w}" height="6" fill="{c}" {st(1.2)}/><rect x="{x+3}" y="{y-30}" width="{w-6}" height="30" fill="{front}" {st(1)}/>' + ''.join(f'<rect x="{x+8+i}" y="{y-26}" width="20" height="22" fill="none" stroke="{W}" stroke-opacity=".2" stroke-width="1.2"/>' for i in range(0, w-24, 26))

def glasvitrine(x, y, w=90, ware='fisch'):
    s = f'<path d="M{x} {y-34}h{w}l-6-18h-{w-12}z" fill="{GLAS}" fill-opacity=".6" {st(1.2)}/>'
    for i in range(int(w/16)):
        xx = x + 8 + i*14
        if ware == 'fisch': s += fisch(xx-4, y-38, .45, ['#D9A55A', '#E8B4A0', '#C9A46A'][i % 3])
        elif ware == 'kaese': s += f'<path d="M{xx-4} {y-36}l10-8 4 2v6z" fill="#F2D27A" {st(.6)}/>'
        elif ware == 'kuchen': s += f'<path d="M{xx-4} {y-36}h10v-5h-10z" fill="{GP}" {st(.6)}/>'
    return s

def ladenregal(x, y, w=60, h=80, items=None):
    items = items or [GL, R, GLAS, G, GP]
    s = f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="{HOLZ}" {st(1.2)}/>'
    for j in range(4):
        yy = y - 6 - j*(h/4)
        s += f'<rect x="{x+2}" y="{yy-h/4+6}" width="{w-4}" height="{h/4-6}" fill="#8F6638"/><path d="M{x} {yy}h{w}" stroke="{N}" stroke-width="1.2"/>'
        for i in range(int((w-6)/9)):
            c = items[(i+j) % len(items)]
            s += f'<rect x="{x+4+i*9}" y="{yy-12}" width="7" height="12" rx="1.5" fill="{c}" {st(.5)}/><rect x="{x+4+i*9}" y="{yy-13.5}" width="7" height="2.5" fill="{N}" opacity=".7"/>'
    return s

def markise(x, w, y=40, text=None, c1=N, c2=W):
    s = ''.join(f'<path d="M{x+i} {y}h{w/8}v14h-{w/8}z" fill="{c1 if (i*8/w) % 2 < 1 else c2}"/>' for i in [k*w/8 for k in range(8)])
    s += ''.join(f'<path d="M{x+k*w/8} {y+14}a{w/16} 5 0 0 0 {w/8} 0" fill="{c1 if k % 2 == 0 else c2}"/>' for k in range(8))
    s += f'<path d="M{x} {y}h{w}" {st(1.5)}/>'
    if text: s += schild(x+8, y-16, w-16, text, N, GL, 6, 12)
    return s

def ladenfront(text, ware='glas', farbe=N):
    s = himmel() + f'<rect x="6" y="30" width="148" height="140" fill="#F3EDE0" {st(1.4)}/>' + markise(10, 140, 46, text, farbe, W)
    s += f'<rect x="16" y="68" width="76" height="66" fill="{GLAS}" {st(1.4)}/><path d="M16 120h76" {st(1)}/>'
    s += f'<rect x="104" y="70" width="40" height="100" fill="{NL}" {st(1.3)}/><rect x="110" y="78" width="28" height="44" fill="{GLAS}" {st(1)}/><circle cx="136" cy="130" r="1.6" fill="{GL}"/>'
    s += boden_pflaster(170)
    return s

def kaffeeroester(x, y):
    s = f'<rect x="{x}" y="{y-30}" width="60" height="30" fill="{N}" {st(1)}/><circle cx="{x+28}" cy="{y-52}" r="22" fill="{R}" {st(1.4)}/><circle cx="{x+28}" cy="{y-52}" r="12" fill="#2B2219" {st(1)}/>'
    s += f'<path d="M{x+20} {y-74}v-18h16v18" fill="{GRAUD}" {st(1.2)}/><path d="M{x+16} {y-92}h24l-4 -8h-16z" fill="{CU}" {st(1)}/><path d="M{x+50} {y-52}h16" stroke="{GRAUD}" stroke-width="5"/>'
    s += f'<ellipse cx="{x+78}" cy="{y-24}" rx="18" ry="5" fill="{GRAUD}" {st(1)}/><ellipse cx="{x+78}" cy="{y-25}" rx="15" ry="3.5" fill="#6B3E22"/><path d="M{x+64} {y-22}v22M{x+92} {y-22}v22" {st(2)}/>'
    s += ''.join(f'<ellipse cx="{x+70+i*4}" cy="{y-26+i % 2}" rx="1.4" ry="1" fill="#3E2213"/>' for i in range(5))
    s += f'<path d="M{x+28} {y-100}c-4-4 4-6 0-10" stroke="{GRAU}" stroke-width="2" fill="none"/>'
    return s

def kaffeesack(x, y):
    return sack(x, y, 'KAFFEE', '#C9A877').replace(f'fill="{GR}"', f'fill="{BR}"')

def tasse(x, y, k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="0" cy="0" rx="9" ry="2" fill="{W}" {st(.7)}/><path d="M-6 -1v-8h12v8a2 2 0 0 1-2 1h-8a2 2 0 0 1-2-1z" fill="{W}" {st(.8)}/><path d="M6 -7a3 3 0 0 1 0 5" {st(.8)} fill="none"/><path d="M-2 -12c-2-2 2-3 0-5M2 -12c-2-2 2-3 0-5" stroke="{GRAUD}" stroke-width=".6" fill="none"/></g>'

def topf(x, y, inhalt=R):
    return f'<path d="M{x} {y-30}h40v26a4 4 0 0 1-4 4h-32a4 4 0 0 1-4-4z" fill="{GRAU}" {st(1.4)}/><ellipse cx="{x+20}" cy="{y-30}" rx="20" ry="4" fill="{inhalt}" {st(1)}/><path d="M{x-6} {y-26}h6M{x+40} {y-26}h6" {st(2.5)}/><path d="M{x+14} {y-38}c-3-3 3-5 0-8M{x+24} {y-38}c-3-3 3-5 0-8" stroke="{GRAU}" stroke-width="1.6" fill="none"/>'

def marmeladenglas(x, y, c=R, k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><rect x="-6" y="-16" width="12" height="16" rx="2" fill="{c}" {st(.8)}/><rect x="-6.5" y="-19" width="13" height="4" fill="{GL}" {st(.6)}/><path d="M-6.5 -19l2 -2h9l2 2" fill="#F5E6C8" {st(.4)}/><rect x="-4" y="-11" width="8" height="5" fill="{W}"/></g>'

def fruechte(x, y):
    return ''.join(f'<circle cx="{x+dx}" cy="{y+dy}" r="3.2" fill="{c}" {st(.4)}/>' for dx, dy, c in [(0, 0, R), (6, -2, '#8B1E3F'), (12, 0, R), (4, -6, ORANGE), (10, -6, '#8B1E3F')]) + f'<path d="M{x-4} {y+3}h20l-2 4h-16z" fill="{HOLZ}" {st(.6)}/>'

def geschenk(x, y, w=18, c=NL, band=GL):
    return f'<rect x="{x}" y="{y-w*.8}" width="{w}" height="{w*.8}" fill="{c}" {st(.9)}/><path d="M{x+w/2} {y-w*.8}v{w*.8}M{x} {y-w*.4}h{w}" stroke="{band}" stroke-width="2"/><path d="M{x+w/2} {y-w*.8}c-4-5-8-1-4 1M{x+w/2} {y-w*.8}c4-5 8-1 4 1" stroke="{band}" stroke-width="1.5" fill="none"/>'

def kaeselaib(x, y, k=1, c='#F2D27A'):
    return f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="0" cy="-4" rx="14" ry="4" fill="{c}" {st(.8)}/><path d="M-14 -4v-8M14 -4v-8" {st(.8)}/><ellipse cx="0" cy="-12" rx="14" ry="4" fill="#F7E2A0" {st(.8)}/><path d="M-14 -12v8a14 4 0 0 0 28 0v-8" fill="{c}" {st(.8)}/><ellipse cx="0" cy="-12" rx="14" ry="4" fill="#F7E2A0" {st(.8)}/></g>'

def kaeseregal(x, y, w=80):
    s = f'<rect x="{x}" y="{y-96}" width="{w}" height="96" fill="none"/>' + ''.join(f'<path d="M{x} {y-6-j*30}h{w}" stroke="{HOLZ}" stroke-width="4"/>' for j in range(4)) + f'<path d="M{x+2} {y}v-96M{x+w-2} {y}v-96" stroke="{BR}" stroke-width="3"/>'
    for j in range(3):
        for i in range(int(w/30)):
            s += kaeselaib(x+16+i*30, y-8-j*30, .9, ['#F2D27A', '#E8B85C', '#F5DFA0'][(i+j) % 3])
    return s

def weinfass(x, y, k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><ellipse cx="0" cy="-14" rx="16" ry="14" fill="{HOLZ}" {st(1)}/><ellipse cx="0" cy="-14" rx="10" ry="12" fill="#C99A55" {st(.7)}/><path d="M-6 -14h12" {st(.6)}/><circle cx="0" cy="-8" r="1.5" fill="{N}"/></g>'

def weinregal(x, y, w=60, h=70):
    s = f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="#4A2F1E" {st(1.2)}/>'
    for j in range(int(h/10)):
        for i in range(int(w/10)):
            s += f'<circle cx="{x+5+i*10}" cy="{y-h+5+j*10}" r="3.6" fill="{["#5A1A2A", "#2E4A2E", "#5A1A2A", "#C9B26A"][(i+j*3) % 4]}" {st(.5)}/><circle cx="{x+5+i*10}" cy="{y-h+5+j*10}" r="1.2" fill="{GL}"/>'
    return s

def weinglas(x, y, c='#7A1A2E', k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M-5 -22h10c0 8-1 12-5 12s-5-4-5-12z" fill="{GLAS}" fill-opacity=".5" {st(.7)}/><path d="M-4.5 -17h9c-.5 4-2 6-4.5 6s-4-2-4.5-6z" fill="{c}"/><path d="M0 -10v9M-4 -1h8" {st(.9)}/></g>'

def weinflasche(x, y, c='#2E4A2E', k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M-2 -34h4v8l3 4v22h-10v-22l3-4z" fill="{c}" {st(.7)}/><rect x="-4" y="-16" width="8" height="8" fill="{GP}"/><rect x="-2" y="-36" width="4" height="3" fill="{R}"/></g>'

def weinberg(x0=0):
    s = himmel() + f'<circle cx="130" cy="26" r="10" fill="{GL}"/>' + huegel(96, '#9BB88C')
    s += ''.join(f'<path d="M0 {y}q80 -10 160 0" stroke="{GRUEN2}" stroke-width="5" fill="none" stroke-dasharray="3 2"/>' for y in range(110, 150, 9))
    s += f'<rect y="150" width="160" height="50" fill="#B8915A"/>'
    return s

def lakritz(x, y):
    s = f'<rect x="{x}" y="{y-8}" width="50" height="8" fill="{GRAU}" {st(1)}/>'
    s += ''.join(f'<circle cx="{x+6+i*9}" cy="{y-12}" r="4" fill="#1A1A1A"/><circle cx="{x+6+i*9}" cy="{y-12}" r="1.6" fill="{"#E8833A" if i % 2 else "#F4C4C4"}"/>' for i in range(5))
    s += ''.join(f'<path d="M{x+4+i*10} {y-18}q4-8 8 0" stroke="#1A1A1A" stroke-width="3" fill="none"/>' for i in range(4))
    return s

def bonbonglas(x, y, k=1):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M-10 0v-22q0-4 4-4h12q4 0 4 4v22z" fill="{GLAS}" fill-opacity=".5" {st(.9)}/><rect x="-8" y="-30" width="16" height="4" fill="{N}"/>'
            + ''.join(f'<circle cx="{dx}" cy="{dy}" r="2.4" fill="#1A1A1A"/>' for dx, dy in [(-5, -4), (0, -5), (5, -4), (-3, -9), (3, -10), (-5, -14), (2, -15), (5, -18)]) + '</g>')

def brennkessel_bier(x, y):
    s = ''
    for i, c in enumerate([CU, '#D6AE66']):
        xx = x + i*44
        s += f'<path d="M{xx} {y-8}v-40a20 10 0 0 1 40 0v40z" fill="{c}" {st(1.4)}/><path d="M{xx+6} {y-46}q14-8 28 0" stroke="{GP}" stroke-width="2.5" fill="none"/><path d="M{xx+20} {y-58}v-16" {st(3)}/>'
        s += f'<rect x="{xx-2}" y="{y-10}" width="44" height="10" fill="{N}"/><circle cx="{xx+20}" cy="{y-30}" r="4" fill="{W}" {st(.8)}/>'
    s += f'<path d="M{x+20} {y-74}h44v16" stroke="{GRAUD}" stroke-width="3" fill="none"/>'
    return s

def bierkrug(x, y, k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M-7 0v-20h14v20z" fill="#E8B04A" {st(.9)}/><path d="M-8 -20c0-4 3-5 5-3 1-3 5-3 6 0 3-2 6 0 5 3z" fill="{W}" {st(.6)}/><path d="M7 -16h3a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3" {st(1)} fill="none"/><path d="M-3 -16v14M2 -16v14" stroke="{W}" stroke-width="1" opacity=".6"/></g>'

def bierkasten(x, y):
    return f'<rect x="{x}" y="{y-16}" width="34" height="16" fill="{R}" {st(1)}/>' + ''.join(f'<path d="M{x+4+i*6} {y-16}v-8a2 2 0 0 1 4 0v8" fill="#6B3E12" {st(.5)}/>' for i in range(5)) + f'<rect x="{x+6}" y="{y-10}" width="22" height="5" fill="{W}"/>'

def zelt(x, y, c=GL, w=50):
    return f'<path d="M{x} {y}L{x+w/2} {y-w*.7}L{x+w} {y}z" fill="{c}" {st(1.3)}/><path d="M{x+w/2} {y-w*.7}v{w*.7}" {st(1)}/><path d="M{x+w/2-8} {y}l8-{w*.35} 8 {w*.35}z" fill="{N}" opacity=".7"/>'

def wohnwagen(x, y):
    s = f'<rect x="{x}" y="{y-36}" width="62" height="30" rx="10" fill="{W}" {st(1.4)}/><path d="M{x} {y-20}h62" stroke="{G}" stroke-width="4"/><rect x="{x+8}" y="{y-30}" width="16" height="9" rx="2" fill="{GLAS}" {st(.8)}/><rect x="{x+40}" y="{y-30}" width="12" height="22" fill="{NL}" {st(.8)}/>'
    return s + f'<circle cx="{x+26}" cy="{y-5}" r="6" fill="{N}"/><path d="M{x+62} {y-10}h10" {st(2)}/>'

def lagerfeuer(x, y):
    return f'<path d="M{x-10} {y}l20-5M{x-10} {y-5}l20 5" stroke="{BR}" stroke-width="3"/><path d="M{x} {y-6}c-6-6-2-12 0-18 2 6 8 10 0 18z" fill="{ORANGE}"/><path d="M{x} {y-6}c-3-3-1-6 0-9 1 3 4 5 0 9z" fill="{GL}"/>'

def lichterkette(x, y, w=150):
    return f'<path d="M{x} {y}q{w/2} 18 {w} 0" {st(.8)} fill="none"/>' + ''.join(f'<circle cx="{x+t*w}" cy="{y+18*4*t*(1-t)*.5*2*.5*2:.1f}" r="2" fill="{[GL, R, GP, W][i % 4]}"/>' for i, t in enumerate([k/10 for k in range(1, 10)]))

def hund(x, y, k=1, c='#C99A55'):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M-14 -8q0-8 8-8h12l4-8 6 0 2 6h4l-1 5h-5q-1 6-6 6h-16z" fill="{c}" {st(.9)}/>'
            f'<path d="M-12 -4v4M-6 -3v3M4 -3v3M8 -4v4" stroke="{c}" stroke-width="3" stroke-linecap="round"/><path d="M-14 -12q-6-2-6-8" stroke="{c}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
            f'<circle cx="15" cy="-21" r=".9" fill="{N}"/><path d="M10 -24l-1 6" stroke="{BR}" stroke-width="3" stroke-linecap="round"/><circle cx="21" cy="-16" r="1.1" fill="{N}"/></g>')

def hundebett(x, y, c=NL, kissen=GL):
    return f'<path d="M{x} {y}v-12q0-8 10-8h40q10 0 10 8v12z" fill="{c}" {st(1.2)}/><path d="M{x+8} {y-4}q0-8 10-8h24q10 0 10 8z" fill="{kissen}" {st(.8)}/><path d="M{x+4} {y-14}q26-4 52 0" stroke="{W}" stroke-width="1" opacity=".5" fill="none"/>'

def fahrrad(x, y, k=1, c=GR):
    return (f'<g transform="translate({x} {y}) scale({k})"><circle cx="-16" cy="-10" r="10" fill="none" {st(1.6)}/><circle cx="16" cy="-10" r="10" fill="none" {st(1.6)}/>'
            f'<path d="M-16 -10l8-14h18l6 14M-8 -24l8 14 10-14M0 -10l-4-16h-4M10 -24l2-6h5" stroke="{c}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>'
            f'<path d="M-6 -27h6" {st(2)}/><rect x="-2" y="-30" width="0" height="0"/><rect x="6" y="-22" width="8" height="6" fill="{N}"/></g>')

def liegestuhl(x, y, c=BLAU):
    return f'<path d="M{x} {y}l16-28M{x+20} {y}l-10-16M{x+4} {y-10}h20" {st(1.6)} fill="none"/><path d="M{x+16} {y-28}l12 18h-10z" fill="none"/><path d="M{x+3} {y-6}l13-22 4 2-12 22z" fill="{c}" {st(.8)}/>' + ''.join(f'<path d="M{x+5+i*3} {y-9-i*5}l4 2" stroke="{W}" stroke-width="1.5"/>' for i in range(3))

def sonnenschirm(x, y, c1=N, c2=W):
    s = f'<path d="M{x} {y}v-56" {st(1.6)}/>' + ''.join(f'<path d="M{x} {y-60}L{x-30+i*10} {y-46}h10z" fill="{c1 if i % 2 else c2}" {st(.8)}/>' for i in range(6))
    return s

def strand(x0=0):
    s = f'<rect width="160" height="200" fill="#E3EEF2"/><circle cx="30" cy="30" r="12" fill="{GL}"/>' + wolke(90, 24, .9)
    s += f'<rect y="96" width="160" height="40" fill="#6FA3C0"/>' + ''.join(f'<path d="M{x} {y}q5-3 10 0t10 0" stroke="{W}" stroke-width="1" fill="none" opacity=".8"/>' for x, y in [(10, 106), (60, 112), (110, 104), (30, 124), (90, 128)])
    s += f'<path d="M120 100l4-10 4 10z" fill="{W}" {st(.6)}/><path d="M116 100h16l-3 4h-10z" fill="{N}"/>'
    s += f'<path d="M0 136q80-10 160 0v64H0z" fill="#EAD7A8"/>'
    return s

def gartentisch(x, y):
    return f'<ellipse cx="{x+16}" cy="{y-26}" rx="18" ry="4" fill="{W}" {st(1.2)}/><path d="M{x+16} {y-22}v22M{x+8} {y}h16" {st(2)}/>'

def gartenstuhl(x, y, c=W):
    return f'<path d="M{x} {y}v-30h14M{x} {y-14}h14v14M{x+14} {y-14}l2 14" {st(1.8)} fill="none"/><rect x="{x-1}" y="{y-30}" width="4" height="18" fill="{c}" {st(.8)}/><rect x="{x}" y="{y-16}" width="15" height="3" fill="{c}" {st(.8)}/>'

def vase(x, y, c=GL, k=1):
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M-5 -30h10v4c6 4 8 10 8 16 0 7-5 10-13 10s-13-3-13-10c0-6 2-12 8-16z" fill="{c}" {st(.9)}/><path d="M-10 -10q10 4 20 0" stroke="{W}" stroke-width="1.5" fill="none" opacity=".7"/></g>'

def stehlampe(x, y):
    return f'<path d="M{x} {y}v-60M{x-8} {y}h16" {st(1.8)}/><path d="M{x-10} {y-60}h20l-4-14h-12z" fill="{GL}" {st(1)}/>'

def ball(x, y, r=7):
    return f'<circle cx="{x}" cy="{y-r}" r="{r}" fill="{W}" {st(1.1)}/><path d="M{x} {y-r-3}l3 2-1 3.5h-4l-1-3.5z" fill="{N}"/>'

def mobil(x, y):  # Smartphone
    return f'<rect x="{x}" y="{y-14}" width="8" height="14" rx="1.5" fill="{N}"/><rect x="{x+1}" y="{y-12.5}" width="6" height="10" fill="#E8EEF4"/>'

# ---------- Büro ----------
def buero(sign=None, wandbild='karte', inhalt='diagramm', leute=(('NL', False), ('GL', True)), aussicht=True, wandfarbe='#F3EDE0'):
    s = wand(wandfarbe)
    if aussicht:
        s += f'<rect x="96" y="20" width="56" height="62" fill="{HIMMEL}" {st(1.4)}/>' + ''.join(f'<rect x="{100+i*12}" y="{50-(i*7) % 20}" width="10" height="{32+(i*7) % 20}" fill="#B8C6D4"/>' for i in range(4)) + f'<path d="M124 20v62M96 51h56" {st(1.2)}/>'
    if wandbild: s += plakat(14, 26, 30, 36, wandbild)
    if sign: s += schild(14, 8, 76, sign, N, GL, 5.5, 11)
    s += pflanze(150, 150, 1.1) + boden_holz(150)
    s += tisch(30, 170, 74) + bildschirm(40, 146, 26, 17, inhalt) + laptop(74, 146, 'code' if inhalt != 'code' else 'diagramm') + tasse(100, 145, .7)
    farben = {'NL': NL, 'GL': GL, 'W': W, 'G': G, 'R': R, 'N': N}
    for i, (c, f) in enumerate(leute):
        s += person(18 + i*108 if len(leute) == 2 else 116, 186, shirt=farben[c], hair=[N, BR, '#B07A3A'][i % 3], arm='front', frau=f, hold='tablet' if i else None)
    return s

def besprechung(sign=None, wandbild='kurve', leute=3, flagge=True):
    s = wand('#F3EDE0') + boden_holz(150)
    s += f'<rect x="20" y="24" width="64" height="42" fill="{W}" {st(1.4)}/>' + plakat(24, 28, 56, 34, wandbild).replace(f'fill="#DCE6F2"', f'fill="{W}"')
    if sign: s += schild(96, 10, 54, sign, N, GL, 5, 10)
    s += fenster(104, 30, 44, 40)
    s += f'<ellipse cx="80" cy="158" rx="58" ry="10" fill="{HOLZ}" {st(1.3)}/><path d="M80 168v18M66 186h28" {st(2.5)}/>'
    s += tasse(54, 156, .6) + tasse(104, 156, .6) + f'<rect x="72" y="150" width="18" height="10" fill="{W}" {st(.7)} transform="rotate(-8 81 155)"/>'
    pos = [(28, GL, False), (132, NL, True), (80, W, False)][:leute]
    for x, c, f in pos: s += person(x, 192 if x != 80 else 146, shirt=c, hair=[BR, N, '#B07A3A'][pos.index((x, c, f)) % 3], arm='front', frau=f, scale=1 if x != 80 else .9)
    return s

def handshake(x, y, k=1):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M-22 0l10-6h6l6 4 6-4h6l10 6" stroke="{NL}" stroke-width="5" fill="none" stroke-linecap="round"/>'
            f'<path d="M-6 -4q6 6 12 0" stroke="{SK}" stroke-width="5" stroke-linecap="round" fill="none"/></g>')

def werkstatt(sign=None, werkzeug=True):
    s = wand('#E6E1D6') + boden_beton(150)
    if werkzeug:
        s += f'<rect x="14" y="40" width="80" height="44" fill="#C9B894" {st(1.2)}/>' + ''.join(f'<circle cx="{18+i*8}" cy="{44+j*8}" r=".8" fill="#9C8A66"/>' for i in range(10) for j in range(5))
        s += f'<path d="M22 46l4 20M34 46v24M46 46l-2 22M58 48h10v4h-10zM62 52v16M76 46l6 20" stroke="{N}" stroke-width="2.2" stroke-linecap="round"/><path d="M28 48l-4 0" stroke="{R}" stroke-width="3"/>'
    if sign: s += schild(100, 10, 54, sign, N, GL, 5, 10)
    s += fenster(108, 30, 40, 30)
    s += f'<rect x="10" y="118" width="96" height="6" fill="{HOLZ}" {st(1.2)}/><path d="M14 124v26M102 124v26" {st(2.5)}/>'
    return s

def stadtplatz(x0=0):
    s = himmel() + f'<path d="M0 100h160v100H0z" fill="#D9CBB0"/>' + ''.join(f'<path d="M0 {y}h160" stroke="#C9B894" stroke-width=".8"/>' for y in range(110, 200, 10))
    return s

# ---------- Personen-Shortcuts ----------
def techniker(x, y=184, c=GL, **kw): return person(x, y, shirt=c, pants=NL, cap=kw.pop('cap', '#E3B341'), arm=kw.pop('arm', 'front'), **kw)
