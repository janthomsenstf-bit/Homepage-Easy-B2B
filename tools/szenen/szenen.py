import sys
sys.path.insert(0, '/tmp/sz4')
from bib import *
from basis import gin, maeher, waerme

# ---------- zusätzliche Orte ----------
def hotel_lobby(extra=''):
    s = wand('#F3EDE0') + f'<rect y="0" width="160" height="10" fill="{NL}"/>' + boden_fliesen(150, '#E8DCC4', '#D6C7A8')
    s += schild(20, 18, 70, 'HOTEL · RESTAURANT', N, GL, 5, 11)
    s += ''.join(f'<rect x="{104+i*16}" y="24" width="12" height="10" fill="{N}"/><circle cx="{110+i*16}" cy="31" r="1.4" fill="{GL}"/>' for i in range(3))
    s += lampe(40, 34, 10) + lampe(120, 40, 10)
    s += theke(14, 168, 84, HOLZ, NL) + f'<rect x="20" y="126" width="12" height="6" fill="{GL}" {st(.6)}/><path d="M80 130h8l-1 2h-6z" fill="{GL}"/><circle cx="84" cy="128" r="2" fill="{GL}" {st(.5)}/>'
    s += pflanze(150, 168, 1.2)
    return s + extra

def schaltschrank(x, y):
    s = f'<rect x="{x}" y="{y-80}" width="40" height="80" fill="#E8ECF0" {st(1.4)}/><path d="M{x+20} {y-80}v80" {st(1)}/>'
    s += ''.join(f'<path d="M{x+4} {y-72+j*10}h12" stroke="{[R, BLAU, GL, GR][j % 4]}" stroke-width="2.5"/>' for j in range(6))
    s += f'<rect x="{x+24}" y="{y-72}" width="12" height="10" fill="{N}"/><rect x="{x+26}" y="{y-70}" width="8" height="5" fill="#7BE0A6"/>' + ''.join(f'<circle cx="{x+27+i*3}" cy="{y-56}" r="1.2" fill="{c}"/>' for i, c in enumerate([R, GL, GR]))
    s += f'<path d="M{x+30} {y-40}l-4 6h3l-1 4 4-6h-3l1-4z" fill="#E3B341" {st(.5)}/>'
    return s

def fabrik_aussen(text='PRODUKTION'):
    s = himmel() + f'<path d="M6 160V96l24 14V96l24 14V96l24 14V70h20v90z" fill="#DDD6C8" {st(1.4)}/>'
    s += f'<path d="M108 160V84h46v76z" fill="#EFE9DC" {st(1.4)}/>' + schild(112, 90, 38, text, N, GL, 4.2, 9)
    s += f'<path d="M82 70V40h10v30" fill="{NL}" {st(1.2)}/><path d="M87 36c-4-4 4-6 0-10s4-6 0-10" stroke="{GRAU}" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>'
    s += ''.join(f'<rect x="{10+i*24}" y="118" width="16" height="10" fill="{GLAS}" {st(.8)}/>' for i in range(3)) + f'<rect x="116" y="120" width="30" height="40" fill="#3A4A63" {st(1)}/>'
    s += boden_pflaster(160)
    return s

def industrieanlage():
    s = himmel() + f'<rect y="150" width="160" height="50" fill="#CFC8B8"/>'
    s += ''.join(f'<path d="M{x} 150v-{h}a{w/2} 6 0 0 1 {w} 0v{h}z" fill="{c}" {st(1.3)}/>' for x, w, h, c in [(8, 30, 80, '#E8ECF0'), (44, 24, 60, '#DDE3EA')])
    s += f'<path d="M14 100h18M14 112h18" stroke="{GRAUD}" stroke-width="1"/>' + rohre(0, 118, 160).replace('<path d="M0 118h160M0 126h160"', '<path d="M38 118h122M38 126h122"')
    s += f'<path d="M80 150V60h40v90" fill="none" stroke="{GRAUD}" stroke-width="2.5"/>' + ''.join(f'<path d="M80 {y}h40" stroke="{GRAUD}" stroke-width="1.5"/>' for y in range(70, 150, 20)) + f'<path d="M80 60l40 20M120 60l-40 20" stroke="{GRAUD}" stroke-width="1"/>'
    s += f'<path d="M130 150V40h8v110" fill="{R}" {st(1)}/><path d="M130 60h8M130 80h8M130 100h8" stroke="{W}" stroke-width="3"/>'
    return s

def strommast(x, y, h=110):
    s = f'<path d="M{x-10} {y}L{x} {y-h}L{x+10} {y}M{x-6} {y-40}h12M{x-8} {y-20}l16-20M{x+8} {y-20}l-16-20" stroke="{GRAUD}" stroke-width="1.6" fill="none"/>'
    return s + f'<path d="M{x-18} {y-h+14}h36M{x-14} {y-h+28}h28" stroke="{GRAUD}" stroke-width="2"/>'

def schubkarre(x, y):
    return f'<path d="M{x} {y-16}h30l-6 10h-20z" fill="{GR}" {st(1.2)}/><circle cx="{x+26}" cy="{y-4}" r="4" fill="{N}"/><path d="M{x} {y-16}l-12 -4M{x+6} {y-6}v6" {st(1.8)}/><path d="M{x+4} {y-16}q12-8 22 0" fill="#7A5A3A"/>'

def scheune(x, y):
    s = f'<path d="M{x} {y}v-60l40-24 40 24v60z" fill="{R}" {st(1.4)}/><path d="M{x+24} {y}v-36h32v36z" fill="#8A1020" {st(1.2)}/><path d="M{x+24} {y-36}l32 36M{x+56} {y-36}l-32 36" stroke="{W}" stroke-width="2"/>'
    return s + f'<path d="M{x} {y-60}l40-24 40 24" stroke="{W}" stroke-width="2" fill="none"/><rect x="{x+34}" y="{y-66}" width="12" height="10" fill="{W}" {st(1)}/>'

def cafe():
    s = wand('#F1E7D6') + ziegel(0, 0, 160, 92, '#E2D3B8', '#CDB994', 7, 16) + boden_holz(150)
    s += schild(30, 14, 70, 'CAFÉ', N, GL, 7, 13) + fenster(110, 24, 40, 50)
    s += lampe(60, 30, 14) + pflanze(150, 150, 1.1)
    s += f'<ellipse cx="80" cy="150" rx="30" ry="5" fill="{HOLZ}" {st(1.2)}/><path d="M80 155v30M70 186h20" {st(2.4)}/>' + tasse(70, 148, .7) + tasse(92, 148, .7) + f'<path d="M78 146l6-2 4 4-6 2z" fill="{GP}" {st(.5)}/>'
    s += person(38, 188, shirt=NL, hair='#C9C9C9', arm='front') + person(124, 188, shirt=GL, hair=BR, arm='front', frau=True)
    return s

def hotel_aussen(text='HOTEL'):
    s = himmel() + f'<rect x="8" y="40" width="144" height="124" fill="#F3EDE0" {st(1.4)}/><rect x="8" y="40" width="144" height="8" fill="{NL}"/>' + schild(46, 52, 68, text, N, GL, 6, 12)
    s += ''.join(fenster(16+i*36, 72+j*28, 20, 18) for i in range(4) for j in range(2))
    s += f'<path d="M62 164v-30h36v30z" fill="{NL}" {st(1.2)}/><path d="M56 134h48l-4-8h-40z" fill="{G}" {st(1)}/>' + boden_pflaster(164)
    return s

# ---------- Szenen je Beispiel: (links, rechts) ----------
def S(fn): return fn

SZ = {}

# Lebensmittel
SZ['lebensmittel-1'] = (
    lambda: wand('#EFE6D6') + boden_fliesen(150, '#E0D8C8', '#CBBFA8') + schild(70, 12, 76, 'RÄUCHEREI', N, GL) + raeucherofen(10, 170)
            + glasvitrine(64, 170, 70, 'fisch') + theke(64, 170, 70, HOLZ, NL) + person(120, 186, shirt=W, apron=G, hair='#C9C9C9', arm='front', cap=W)
            + ''.join(fisch(72+i*16, 104, .6, '#D9A55A') for i in range(4)) + f'<path d="M66 96h80" stroke="{BR}" stroke-width="2"/>',
    lambda: wand('#E6E1D6') + boden_beton(150) + schild(30, 10, 100, 'FEINKOST-GROSSHANDEL', N, GL, 5.5, 11) + kuehlregal(8, 150, 56)
            + lagerregal(70, 150, 60, 100) + gabelstapler(86, 184) + person(30, 186, shirt=NL, arm='front', hold='tablet'))
SZ['lebensmittel-2'] = (
    lambda: wand('#F1E7D6') + boden_fliesen(150) + schild(20, 10, 70, 'LAKRITZ', N, GL, 6.5, 12)
            + f'<rect x="96" y="34" width="56" height="3" fill="{G}"/><rect x="96" y="66" width="56" height="3" fill="{G}"/>' + ''.join(bonbonglas(104+i*16, 34, .7) + bonbonglas(104+i*16, 66, .7) for i in range(3))
            + tisch(10, 170, 90, '#E8ECF0') + lakritz(16, 146) + f'<path d="M70 146h26l-2-6h-22z" fill="{GRAU}" {st(.8)}/>' + ''.join(f'<path d="M{72+i*6} 141q2-4 4 0" stroke="#1A1A1A" stroke-width="2.4" fill="none"/>' for i in range(4))
            + person(130, 186, shirt=W, apron=N, hair=BR, arm='front', frau=True),
    lambda: ladenfront('SÜSSES & FEINES', 'glas') + ''.join(bonbonglas(28+i*20, 118, .8) for i in range(3)) + f'<rect x="20" y="118" width="68" height="3" fill="{G}"/>'
            + person(70, 190, shirt=NL, arm='down', hair=N) + f'<rect x="76" y="168" width="14" height="11" rx="1.5" fill="{BR}" {st(.8)}/><path d="M80 168v-3h6v3" {st(.8)} fill="none"/>'
            + person(134, 190, shirt=W, apron=G, arm='front', frau=True, hair='#B07A3A'))
SZ['lebensmittel-3'] = (
    lambda: ziegel(0, 0, 160, 150, '#EADFCB', '#D7C6A6') + boden_holz(150) + schild(40, 10, 80, 'KAFFEERÖSTEREI', N, GL) + kaffeeroester(8, 168)
            + kaffeesack(110, 170) + kaffeesack(130, 172) + person(104, 186, shirt=W, apron=BR, hair=N, arm='front') + tafel(116, 40, 34, 26),
    lambda: hotel_lobby() + tasse(46, 130, .8) + tasse(62, 130, .8) + person(56, 144, shirt=W, apron=N, arm='front', hair=BR, scale=.9)
            + person(116, 188, shirt=NL, hair=N, arm='front', hold='glas') + f'<rect x="128" y="168" width="14" height="18" rx="2" fill="{R}" {st(1)}/><path d="M132 168v-6h6v6" {st(1)} fill="none"/>')
SZ['lebensmittel-4'] = (
    lambda: wand('#F1E7D6') + ''.join(f'<rect x="{x}" y="96" width="12" height="12" fill="#E4EEF0" stroke="#CAD7DB" stroke-width=".6"/>' for x in range(0, 160, 12)) + boden_fliesen(150)
            + schild(20, 10, 80, 'MARMELADEN-MANUFAKTUR', N, GL, 5, 11) + f'<rect x="96" y="40" width="58" height="3" fill="{G}"/>' + ''.join(marmeladenglas(102+i*12, 40, c, .8) for i, c in enumerate([R, ORANGE, '#8B1E3F', GL, R]))
            + f'<rect x="10" y="126" width="60" height="44" fill="{GRAU}" {st(1.2)}/><rect x="14" y="122" width="52" height="4" fill="{N}"/>' + topf(18, 122, '#B0203A') + fruechte(84, 132) + tisch(76, 170, 40)
            + person(132, 186, shirt=W, apron=R, hair='#B07A3A', arm='front', frau=True),
    lambda: ladenfront('GESCHENKE & FEINKOST', 'glas') + geschenk(24, 118, 18, NL, GL) + geschenk(46, 118, 14, R, W) + marmeladenglas(68, 118, R, .9) + marmeladenglas(80, 118, ORANGE, .9)
            + f'<rect x="20" y="118" width="68" height="3" fill="{G}"/>' + person(130, 190, shirt=GL, arm='front', hair=N, hold=None) + geschenk(30, 186, 20, G, W))
SZ['lebensmittel-5'] = (
    lambda: wand('#EFE9DC') + boden_fliesen(150, '#E8E2D4', '#D4CAB6') + schild(16, 8, 70, 'HOFKÄSEREI', N, GL) + kaeseregal(8, 150, 92)
            + person(124, 186, shirt=W, apron=GL, cap=W, hair=BR, arm='front', hold=None) + kaeselaib(124, 158, .8),
    lambda: wand('#3A2A20') + ziegel(0, 0, 160, 150, '#6B4A35', '#4A3226', 7, 14) + f'<rect y="150" width="160" height="50" fill="#2B2219"/>' + schild(40, 8, 80, 'WEINHANDLUNG', GL, N)
            + weinregal(8, 140, 60, 100) + weinfass(110, 150, 1.1) + tisch(80, 176, 70, HOLZ) + weinflasche(94, 152) + weinglas(108, 152) + weinglas(122, 152, '#7A1A2E') + kaeselaib(140, 152, .5)
            + person(92, 192, shirt=GL, arm='front', hold='glas', frau=True, hair=BR) + person(140, 192, shirt=W, arm='front', hold='glas', hair=N))

# Maschinenbau
SZ['maschinenbau-0'] = (
    lambda: halle(lambda: schweissroboter(22, 168) + f'<rect x="40" y="128" width="30" height="8" fill="{GRAUD}"/>', 'SCHWEISSTECHNIK', ((132, 'NL'),)) + person(132, 182, shirt=NL, cap='#E3B341', arm='front').replace('', '')[:0],
    lambda: himmel() + firmengebaeude('SERVICE · WARTUNG') + boden_pflaster(166) + transporter(12, 180, 'zahnrad') + techniker(108, 190, GL, hold='tablet') + techniker(134, 190, NL, cap=G, arm='down'))
SZ['maschinenbau-1'] = (
    lambda: halle(lambda: verpackungsmaschine(4, 168) + foerderband(58, 168, 98, 'karton'), 'VERPACKUNGSANLAGEN', ((140, 'NL'),)),
    lambda: halle(lambda: schaltschrank(10, 168) + foerderband(58, 168, 98, 'glas') + laptop(64, 140, 'code'), 'AUTOMATION', ((112, 'GL'), (138, 'W'))))
SZ['maschinenbau-2'] = (
    lambda: halle(lambda: spannsystem(16, 168) + kiste(100, 168, 18, 14, GRAUD), 'SPANNTECHNIK', ((132, 'GL'),)),
    lambda: besprechung('HANDELSVERTRETUNG', 'karte') + f'<rect x="58" y="166" width="16" height="12" rx="1.5" fill="{BR}" {st(.8)}/>' + handshake(80, 120, 0)[:0])
SZ['maschinenbau-3'] = (
    lambda: halle(lambda: roboterarm(46, 168, 1.15) + palette(84, 168, 40) + karton(88, 164, 14, 12) + karton(104, 164, 14, 12) + karton(96, 152, 14, 12), 'ROBOTIK', ((136, 'O'),)),
    lambda: fabrik_aussen('PRODUKTION') + techniker(40, 190, GL, hold='tablet') + techniker(64, 190, NL, cap=W, arm='down') + palette(84, 186, 30) + karton(86, 182, 12, 10) + karton(100, 182, 12, 10))
SZ['maschinenbau-4'] = (
    lambda: halle(lambda: pumpe(10, 168) + pumpe(80, 150).replace('scale', 'scale')[:0] + kiste(104, 168, 20, 16, GRAUD), 'PUMPENBAU', ((138, 'GL'),)),
    lambda: industrieanlage() + techniker(60, 188, W, cap=R, hold='tablet') + techniker(96, 188, GL, arm='down') + f'<rect x="100" y="160" width="14" height="10" fill="#DCE6F2" {st(.8)} transform="rotate(-10 107 165)"/>')
SZ['maschinenbau-5'] = (
    lambda: halle(lambda: sondermaschine(14, 168), 'SONDERMASCHINENBAU', ((108, 'W'), (136, 'GL'))),
    lambda: besprechung('ENTWICKLUNG', 'plan') + f'<path d="M70 146l6-6h10v6z" fill="{GL}" {st(.7)}/><circle cx="82" cy="143" r="2" fill="{N}"/>')

# Energie
SZ['energie-1'] = (
    lambda: halle(lambda: ladesaeule(16, 168) + ladesaeule(46, 168) + ladesaeule(76, 168), 'LADETECHNIK', ((128, 'GL'),)),
    lambda: himmel() + f'<rect x="0" y="60" width="160" height="90" fill="#EFE9DC" {st(1)}/>' + schild(30, 70, 100, 'ELEKTRO-FACHBETRIEB', N, GL) + ''.join(fenster(14+i*48, 92, 30, 20) for i in range(3))
            + boden_pflaster(150) + f'<path d="M0 170h160" stroke="{W}" stroke-width="2" stroke-dasharray="10 8"/>' + ladesaeule(10, 170) + eauto(38, 184) + techniker(124, 192, GL, cap=GL, hold='tablet'))
SZ['energie-2'] = (
    lambda: buero('NETZ-SOFTWARE', 'kurve', 'netz', (('NL', False), ('W', True))),
    lambda: himmel() + strommast(130, 160, 120) + f'<path d="M0 60q70 20 148 -16" {st(.6)} fill="none"/>' + firmengebaeude('STADTWERKE', 6, 166, 110, 80, NL, False) + boden_pflaster(166)
            + techniker(70, 192, W, cap=W, hold='tablet') + person(100, 192, shirt=NL, arm='front', frau=True))
SZ['energie-3'] = (
    lambda: himmel() + huegel(120) + boden_gras(150) + biogas(4, 160) + schild(14, 30, 70, 'BIOGAS-TECHNIK', N, GL) + techniker(136, 190, GL, cap=W, hold='tablet'),
    lambda: buero('INGENIEURBÜRO', 'plan', 'plan', (('NL', False), ('GL', True))))
SZ['energie-4'] = (
    lambda: halle(lambda: laterne(14, 168, 90, False) + laterne(54, 168, 80, False) + f'<rect x="88" y="150" width="40" height="18" fill="{GRAUD}" {st(1)}/><path d="M92 150v-20h8" {st(2)} fill="none"/>', 'STRASSENLEUCHTEN', ((140, 'GL'),)),
    lambda: stadtplatz() + rathaus(26, 150, 112) + laterne(6, 180, 100) + laterne(140, 180, 100)[:0] + person(60, 190, shirt=NL, arm='front', hold='tablet') + person(90, 190, shirt=W, arm='front', frau=True, hair=BR))
SZ['energie-5'] = (
    lambda: halle(lambda: batteriespeicher(10, 168), 'SPEICHERTECHNIK', ((124, 'W'),)),
    lambda: himmel() + f'<circle cx="130" cy="24" r="11" fill="{GL}"/>' + huegel(110) + boden_gras(140) + solarfeld(2, 168, 3) + techniker(140, 192, ORANGE, cap=W, hold='tablet'))

# Landwirtschaft
SZ['landwirtschaft-0'] = (
    lambda: stall() + kuh(8, 160) + kuh(84, 166, .9) + f'<rect x="64" y="100" width="22" height="16" rx="2" fill="{N}"/><rect x="66" y="102" width="18" height="10" fill="#7BE0A6"/>' + f'<path d="M0 110h160" stroke="{GRAUD}" stroke-width="2"/><rect x="40" y="104" width="22" height="12" fill="{GL}" {st(1)}/>',
    lambda: himmel() + firmengebaeude('AGRAR-SERVICE', dach=GR) + boden_pflaster(166) + transporter(10, 180, 'zahnrad', W, GR) + techniker(112, 190, GL, hold='tablet') + techniker(136, 190, GR, cap=G, arm='down'))
SZ['landwirtschaft-1'] = (
    lambda: himmel() + boden_gras(110) + f'<path d="M20 110v-14h120v14" stroke="{W}" stroke-width="2" fill="none"/>' + sprinkler(30, 160) + sprinkler(90, 150) + sprinkler(140, 176)
            + schild(30, 30, 100, 'BEWÄSSERUNGSTECHNIK', N, GL) + techniker(60, 190, GL, hold='tablet'),
    lambda: himmel() + huegel(110) + boden_gras(140) + baum(30, 150, 1.1) + busch(70, 146) + baum(140, 148, .8) + schubkarre(84, 186) + person(124, 190, shirt=GR, cap=G, arm='front', hair=BR)
            + person(56, 190, shirt=GL, arm='down', frau=True, hair='#B07A3A') + schild(40, 16, 90, 'GARTEN- & LANDSCHAFTSBAU', N, GL, 4.6, 10))
SZ['landwirtschaft-2'] = (
    lambda: halle(lambda: palette(8, 168, 70) + sack(10, 164) + sack(36, 164) + sack(22, 140) + sack(48, 140)[:0] + gabelstapler(84, 184)[:0] + sack(96, 168) + sack(118, 168), 'SPEZIALDÜNGER', ((140, 'GL'),)),
    lambda: himmel() + feld(120) + ''.join(f'<path d="M{x} 160v-18" {st(1.2)}/><rect x="{x-6}" y="136" width="12" height="8" fill="{W}" {st(.6)}/><text x="{x}" y="142" text-anchor="middle" font-size="5" fill="{N}" font-family="Inter,Arial">{n}</text>' for x, n in [(24, 'A'), (64, 'B'), (104, 'C')])
            + person(136, 194, shirt=GL, arm='front', hold='tablet', hair=BR) + person(46, 194, shirt=GR, arm='front', cap=G, frau=True))
SZ['landwirtschaft-3'] = (
    lambda: halle(lambda: rohre(0, 92, 160) + pumpe(14, 168) + kiste(104, 168, 18, 16, GRAUD), 'BIOGAS-BAUTEILE', ((138, 'GL'),)),
    lambda: himmel() + huegel(120) + boden_gras(150) + biogas(0, 164) + techniker(130, 192, W, cap=R, hold='tablet') + techniker(148, 192, GL, arm='down'))
SZ['landwirtschaft-4'] = (
    lambda: himmel() + huegel(100) + feld(116) + feldroboter(40, 176) + techniker(128, 194, GL, cap=W, hold='tablet') + schild(20, 26, 80, 'FELDROBOTER', N, GL),
    lambda: himmel() + huegel(110) + boden_gras(150) + scheune(70, 152) + traktor(8, 182) + person(130, 192, shirt=NL, cap=GR, arm='front', hair=BR))
SZ['landwirtschaft-5'] = (
    lambda: stall() + kuh(14, 170, 1.05) + f'<rect x="60" y="138" width="5" height="6" fill="{GL}" {st(.5)}/>' + f'<rect x="100" y="64" width="40" height="28" rx="2" fill="{N}"/><path d="M104 84l8-8 6 4 10-10 6 4" stroke="#7BE0A6" stroke-width="1.4" fill="none"/>' + person(124, 186, shirt=GR, arm='front', hold='tablet', hair=BR),
    lambda: himmel() + huegel(110) + boden_gras(140) + f'<path d="M0 140h160" stroke="{BR}" stroke-width="2"/>' + ''.join(f'<path d="M{x} 140v-16" stroke="{BR}" stroke-width="2"/>' for x in range(6, 160, 30))
            + kuh(10, 182) + arzt(110, 190, hold=None) + f'<path d="M107 156q-4 6 0 12" stroke="{GRAUD}" stroke-width="1.2" fill="none"/>' + transporter(100, 150, 'tropfen')[:0] + person(140, 190, shirt=NL, cap=GR, arm='down'))

# IT
SZ['it-0'] = (lambda: buero('SOFTWARE', 'kurve', 'code'), lambda: besprechung('SYSTEMHAUS', 'kurve'))
SZ['it-1'] = (
    lambda: buero('KI-LÖSUNGEN', 'kurve', 'ki', (('W', True), ('NL', False))),
    lambda: wand('#E6E1D6') + boden_beton(150) + schild(30, 10, 100, 'VERWALTUNG · LOGISTIK', N, GL, 5.2, 11) + lagerregal(6, 150, 66, 100)
            + f'<rect x="88" y="70" width="64" height="60" fill="#F3EDE0" {st(1.2)}/>' + ''.join(f'<rect x="{92+i*10}" y="{78+j*24}" width="8" height="18" fill="{c}" {st(.5)}/>' for i, c in enumerate([BLAU, GL, R, GR, NL, GL]) for j in range(2))
            + person(100, 188, shirt=GL, arm='front', hold='tablet', frau=True) + person(132, 188, shirt=NL, arm='down'))
SZ['it-2'] = (
    lambda: buero('DIGITALE STADT', 'plan', 'karte', (('GL', True), ('NL', False))),
    lambda: stadtplatz() + rathaus(22, 150, 116) + laterne(8, 190, 104) + person(64, 192, shirt=NL, arm='front', hold='tablet') + person(96, 192, shirt=W, arm='front', frau=True, hair=BR) + person(128, 192, shirt=GL, arm='down'))
SZ['it-3'] = (
    lambda: buero('TOURENPLANUNG', 'karte', 'karte'),
    lambda: himmel() + firmengebaeude('SPEDITION', 4, 150, 152, 84) + boden_pflaster(150) + lkw(4, 186, False, 'SPEDITION') + person(140, 192, shirt=ORANGE, arm='front', hold='tablet'))
SZ['it-4'] = (
    lambda: buero('IT-SICHERHEIT', 'kurve', 'schild', (('NL', False), ('W', True))),
    lambda: wand('#1B2E4F') + f'<rect y="150" width="160" height="50" fill="#2B4268"/>' + ''.join(f'<path d="M0 {y}h160" stroke="#3A5480" stroke-width=".8"/>' for y in range(158, 200, 10))
            + server(6, 150, 3) + schild(90, 14, 64, 'SYSTEMHAUS', GL, N) + person(112, 188, shirt=GL, arm='front', hold='tablet') + person(140, 188, shirt=W, arm='down', frau=True))
SZ['it-5'] = (
    lambda: buero('HANDWERKER-APP', 'kurve', 'plan', (('NL', False), ('GL', True))),
    lambda: werkstatt('TISCHLEREI') + holzbalken(12, 118, 3) + person(60, 188, shirt=GL, apron=BR, arm='front', hold='tablet', hair=BR) + person(130, 188, shirt=NL, arm='front', hair=N))

# Bau
SZ['bau-0'] = (
    lambda: halle(lambda: fensterelement(8, 168, 32, 52) + fensterelement(44, 168, 32, 52) + fensterelement(80, 168, 26, 44), 'FENSTERBAU', ((130, 'GL'),)),
    lambda: himmel() + boden_gras(150) + wohnhaus(40, 150, 96) + f'<rect x="50" y="106" width="20" height="18" fill="#3A4A63"/>' + fensterelement(76, 186, 26, 38) + techniker(70, 190, GL, cap=W, arm='front') + techniker(108, 190, NL, arm='front') + transporter(0, 186)[:0])
SZ['bau-1'] = (
    lambda: himmel() + fassade(6, 166, 110, 130) + geruest(118, 166, 34, 110) + boden_pflaster(166) + techniker(136, 194, ORANGE, cap=W) + schild(8, 24, 70, 'FASSADENSYSTEME', N, GL)[:0],
    lambda: buero('ARCHITEKTURBÜRO', 'plan', 'plan', (('W', True), ('N', False))) + f'<path d="M58 146v-10h10v-6h8v16z" fill="{W}" {st(.6)}/>')
SZ['bau-2'] = (
    lambda: halle(lambda: holzbalken(6, 168, 4) + holzbalken(30, 136, 2), 'HOLZBAUTEILE', ((132, 'GL'),)),
    lambda: himmel() + boden_gras(160) + f'<rect x="20" y="110" width="110" height="50" fill="#EFE9DC" {st(1.2)}/>' + dachstuhl(20, 110) + techniker(40, 104, GL, cap=W, arm='up', scale=.8) + techniker(136, 192, BR, cap=W, arm='front', hold='tablet'))
SZ['bau-3'] = (
    lambda: buero('BAU-SOFTWARE', 'plan', 'plan'),
    lambda: himmel() + f'<rect y="160" width="160" height="40" fill="#B8915A"/>' + kran(20, 160, 140) + f'<rect x="60" y="80" width="80" height="80" fill="#DDD6C8" {st(1.2)}/>' + ''.join(f'<rect x="{66+i*18}" y="{88+j*22}" width="12" height="14" fill="#3A4A63"/>' for i in range(4) for j in range(3))
            + geruest(56, 160, 88, 80) + techniker(40, 194, ORANGE, cap=W, hold='tablet') + techniker(120, 194, GL, cap='#E3B341'))
SZ['bau-4'] = (
    lambda: halle(lambda: sprinkleranlage(14, 168) + f'<path d="M0 0"/>', 'BRANDSCHUTZ', ((132, 'GL'),), kran=False),
    lambda: himmel() + firmengebaeude('ELEKTRO · SANITÄR') + boden_pflaster(166) + transporter(12, 180, 'tropfen') + techniker(112, 190, GL, cap=G) + techniker(136, 190, NL, arm='down'))
SZ['bau-5'] = (
    lambda: halle(lambda: technikmodul(10, 168) + technikmodul(84, 168).replace('', '')[:0] + kiste(90, 168, 24, 20, GRAUD), 'GEBÄUDETECHNIK', ((136, 'W'),)),
    lambda: buero('PLANUNGSBÜRO', 'plan', 'plan', (('GL', False), ('NL', True))))

# Logistik
SZ['logistik-0'] = (
    lambda: wand('#F3EDE0') + boden_holz(150) + schild(20, 10, 70, 'ONLINESHOP', N, GL, 6, 12) + fenster(104, 26, 44, 38) + tisch(8, 170, 100) + laptop(16, 146, 'shop')
            + karton(50, 146, 20, 14) + karton(74, 146, 18, 16) + f'<path d="M50 132h20" stroke="#B08E58" stroke-width="2"/>' + paketstapel(110, 186) + person(84, 190, shirt=GL, arm='front', frau=True, hair=BR),
    lambda: wand('#E6E1D6') + boden_beton(150) + schild(30, 10, 100, 'FULFILLMENT-LAGER', N, GL) + lagerregal(4, 150, 72, 110) + lagerregal(84, 150, 72, 110)[:0] + gabelstapler(86, 186) + person(140, 188, shirt=ORANGE, arm='front', hold='tablet'))
SZ['logistik-1'] = (
    lambda: wand('#F3EDE0') + boden_holz(150) + schild(20, 10, 70, 'DESIGN-STUDIO', N, GL) + f'<rect x="96" y="50" width="56" height="3" fill="{G}"/>' + vase(108, 50, GL, .7) + vase(126, 50, BLAU, .6) + vase(142, 50, R, .5)
            + tisch(10, 170, 80) + vase(30, 146, G, .8) + vase(56, 146, NL, .9) + stehlampe(120, 170) + person(96, 188, shirt=W, arm='front', frau=True, hair=N),
    lambda: buero('MARKTPLATZ-AGENTUR', 'kurve', 'shop', (('NL', False), ('R', True))))
SZ['logistik-2'] = (
    lambda: wand('#EAF1F3') + boden_fliesen(150) + schild(30, 10, 100, 'FRISCHE KÜCHE', N, GL) + kuehlregal(4, 150, 60) + foerderband(70, 168, 86, 'glas') + person(110, 186, shirt=W, apron=W, cap=W, arm='front', frau=True),
    lambda: himmel() + f'<rect y="70" width="160" height="80" fill="#EFE9DC" {st(1)}/>' + ''.join(f'<rect x="{6+i*52}" y="90" width="44" height="60" fill="#3A4A63" {st(1)}/>' for i in range(3)) + schild(40, 76, 80, 'KÜHL-LOGISTIK', N, GL)
            + boden_beton(150) + lkw(2, 188, True) + schneeflocken(140, 60) + person(140, 192, shirt=BLAU, arm='front', hold='tablet'))
SZ['logistik-3'] = (
    lambda: halle(lambda: verpackungsmaschine(4, 168) + karton(64, 168, 22, 18) + karton(88, 168, 20, 16) + karton(70, 150, 20, 14) + f'<path d="M64 156h22" stroke="{GR}" stroke-width="2"/>', 'ÖKO-VERPACKUNG', ((136, 'GL'),)),
    lambda: himmel() + firmengebaeude('VERSAND') + boden_pflaster(166) + transporter(8, 180, 'paket') + paketstapel(96, 190) + person(140, 192, shirt=ORANGE, arm='front', hold='tablet'))
SZ['logistik-4'] = (
    lambda: ladenfront('SPORT & OUTDOOR') + fahrrad(48, 118, .9, R) + ball(80, 118, 6) + person(76, 192, shirt=GR, arm='front', hair=BR) + fahrrad(40, 188, 1, GR),
    lambda: wand('#E6E1D6') + boden_beton(150) + schild(30, 10, 100, 'RETOUREN-SERVICE', N, GL) + lagerregal(96, 150, 58, 100) + tisch(10, 170, 80) + karton(18, 146, 20, 16)
            + ball(52, 146, 6) + f'<path d="M64 128a10 10 0 1 1 14 8" {st(1.6)} fill="none"/><path d="M78 136l-1-6 5 3z" fill="{N}"/>' + person(56, 192, shirt=ORANGE, arm='front', hold='tablet', frau=True))
SZ['logistik-5'] = (
    lambda: buero('ONLINESHOP', 'karte', 'shop', (('GL', True), ('NL', False))),
    lambda: besprechung('MARKTSTART', 'karte') + paketstapel(124, 190)[:0])

# Medizin
SZ['medizin-0'] = (
    lambda: halle(lambda: diagnosegeraet(14, 168) + diagnosegeraet(80, 168), 'MEDIZINTECHNIK', ((140, 'W'),), kran=False),
    lambda: klinik_innen('KLINIK') + klinikbett(10, 172) + diagnosegeraet(80, 168) + arzt(136, 190, True))
SZ['medizin-1'] = (
    lambda: halle(lambda: laufband(10, 168) + laufband(84, 168)[:0] + f'<rect x="92" y="140" width="28" height="28" fill="{NL}" {st(1)}/>', 'REHA-TECHNIK', ((134, 'W'),), kran=False),
    lambda: klinik_innen('PHYSIOTHERAPIE') + laufband(6, 172) + person(40, 158, shirt=GR, pants=N, arm='front') + person(116, 190, shirt=W, pants=NL, arm='front', frau=True, hold='tablet') + f'<rect x="140" y="182" width="16" height="4" fill="{NL}"/>')
SZ['medizin-2'] = (
    lambda: wand('#EAF1F3') + boden_fliesen(150) + schild(20, 10, 80, 'MEDIZINBEDARF', BLAU, W) + regal_material(6, 150, 58) + regal_material(70, 150, 44) + palette(110, 170, 44) + karton(112, 166, 18, 14) + karton(132, 166, 18, 14) + person(132, 190, shirt=BLAU, arm='front', hold='tablet'),
    lambda: klinik_innen('EINKAUF · KLINIKVERBUND') + regal_material(8, 150, 44) + besprechung()[:0] + tisch(60, 176, 60) + laptop(70, 152, 'diagramm') + person(70, 192, shirt=W, arm='front', frau=True) + person(130, 192, shirt=NL, arm='front', hold='tablet'))
SZ['medizin-3'] = (
    lambda: buero('PFLEGE-SOFTWARE', 'kurve', 'herz', (('W', True), ('NL', False))),
    lambda: klinik_innen('PFLEGEHEIM') + rollstuhl(14, 182) + person(28, 162, shirt=GP, pants=NL, hair='#D8D8D8', arm='front', scale=.85) + person(86, 190, shirt=BLAU, pants=W, arm='front', frau=True, hold='tablet') + pflanze(140, 172, 1.2))
SZ['medizin-4'] = (
    lambda: werkstatt('ORTHOPÄDIETECHNIK', False) + rollstuhl(14, 172) + kruecke(70, 170) + kruecke(80, 170) + f'<path d="M88 116h14v-24h-8z" fill="#E8D2B8" {st(.8)}/>' + person(130, 188, shirt=W, apron=NL, arm='front', hair=BR),
    lambda: ladenfront('SANITÄTSHAUS', 'glas', BLAU) + kreuz(54, 92, 1.2, GR) + kruecke(30, 118) + rollstuhl(56, 120)[:0] + person(78, 192, shirt=GP, hair='#D8D8D8', arm='down') + kruecke(92, 192) + person(130, 192, shirt=W, arm='front', frau=True))
SZ['medizin-5'] = (
    lambda: buero('MEDTECH-START-UP', 'kurve', 'herz', (('GL', False), ('W', True)), wandfarbe='#EEF2F3'),
    lambda: klinik_innen('UNIKLINIK · FORSCHUNG') + tisch(6, 174, 90, '#E8ECF0') + mikroskop(16, 150) + f'<rect x="54" y="136" width="10" height="14" fill="{GLAS}" {st(.6)}/><rect x="68" y="140" width="8" height="10" fill="#F3E6EE" {st(.6)}/>' + arzt(118, 192, True) + arzt(144, 192, False, None))

# Dienstleistung
SZ['dienstleistung-0'] = (lambda: besprechung('BERATUNG', 'kurve'), lambda: buero('STEUERBERATUNG', 'kurve', 'diagramm', (('N', False), ('GL', True))))
SZ['dienstleistung-1'] = (lambda: buero('MARKETING', 'kurve', 'shop', (('R', True), ('NL', False))), lambda: besprechung('VERTRIEB', 'karte'))
SZ['dienstleistung-2'] = (lambda: buero('INGENIEURBÜRO', 'plan', 'plan'), lambda: besprechung('AUSSCHREIBUNG', 'plan'))
SZ['dienstleistung-3'] = (
    lambda: besprechung('BERATUNG', 'kurve'),
    lambda: fabrik_aussen('INDUSTRIE') + person(56, 192, shirt=NL, hair='#D8D8D8', arm='front', hold='tablet') + person(90, 192, shirt=GL, hair='#C9C9C9', arm='down', frau=True))
SZ['dienstleistung-4'] = (
    lambda: buero('PERSONALBERATUNG', 'kurve', 'code', (('GL', True), ('NL', False))),
    lambda: besprechung('RECRUITING', 'kurve'))
SZ['dienstleistung-5'] = (lambda: buero('UNSER PLAN', 'karte', 'karte', (('NL', False), ('GL', True))), lambda: cafe())

# Kurioses
SZ['kurioses-0'] = (
    lambda: ziegel(0, 0, 160, 150, '#EADFCB', '#D7C6A6') + boden_fliesen(150, '#D9CBB0', '#C4B48F') + schild(30, 8, 80, 'FAMILIENBRAUEREI', N, GL) + brennkessel_bier(8, 168)
            + bierkasten(100, 172) + bierkasten(100, 156) + person(136, 188, shirt=W, apron=G, arm='front', hold='glas', hair=BR),
    lambda: himmel() + huegel(110) + boden_gras(140) + baum(140, 144, .8) + lichterkette(0, 60) + zelt(4, 158, GL, 44) + wohnwagen(54, 158) + lagerfeuer(80, 184)
            + person(44, 196, shirt=R, arm='front', hold='glas', frau=True) + person(116, 196, shirt=NL, arm='front', hold='glas') + bierkrug(96, 196, .8)[:0])
SZ['kurioses-1'] = (
    lambda: werkstatt('HUNDEBETTEN') + hundebett(10, 172, NL, GL) + hundebett(10, 116, G, GP)[:0] + hundebett(18, 118, G, GP) + hund(100, 172, .9) + person(132, 188, shirt=W, apron=N, arm='front', frau=True, hair=BR),
    lambda: hotel_lobby() + hundebett(100, 186, G, GP) + hund(124, 180, .8, '#8A6A4A') + person(70, 190, shirt=NL, arm='down', frau=True) + f'<path d="M80 172l22 4" {st(.8)}/>' + hund(36, 190, .7, '#E3C88E'))
SZ['kurioses-2'] = (
    lambda: werkstatt('FAHRRADMANUFAKTUR') + fahrrad(44, 118, .9, GR) + fahrrad(66, 186, 1.2, R) + person(130, 188, shirt=GL, apron=N, arm='front', hair=BR),
    lambda: hotel_aussen('HOTEL & RADSTATION') + fahrrad(30, 188, 1, GR) + fahrrad(130, 188, 1, R) + person(88, 194, shirt=GL, arm='front', cap=W) + person(110, 194, shirt=R, arm='down', frau=True))
SZ['kurioses-3'] = (
    lambda: werkstatt('GARTENMÖBEL') + gartentisch(10, 170) + gartenstuhl(48, 170, BLAU) + liegestuhl(70, 170) + person(132, 188, shirt=GL, apron=N, arm='front'),
    lambda: strand() + sonnenschirm(40, 184) + liegestuhl(20, 186) + gartentisch(70, 186) + gartenstuhl(108, 186, BLAU) + person(140, 194, shirt=W, arm='front', hold='glas', frau=True) + schild(60, 60, 60, 'STRANDBAR', N, GL)[:0])
SZ['kurioses-4'] = (
    lambda: wand('#EFE9DC') + boden_fliesen(150, '#E8E2D4', '#D4CAB6') + schild(30, 8, 80, 'KÄSEREI', N, GL) + kaeseregal(96, 150, 60)
            + f'<path d="M8 120h70v40a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="{GRAU}" {st(1.3)}/><ellipse cx="43" cy="120" rx="35" ry="5" fill="#F7EFD6" {st(1)}/>' + person(72, 188, shirt=W, apron=GL, cap=W, arm='front'),
    lambda: weinberg() + weinfass(30, 180, 1.2) + tisch(56, 186, 60) + weinflasche(70, 162) + weinglas(84, 162) + kaeselaib(104, 162, .5) + person(130, 196, shirt=NL, arm='front', hold='glas', cap=None, hair='#C9C9C9'))
