N='#13233F'; NL='#24395E'; G='#9A6B1E'; GL='#E3C88E'; GP='#F1DDB0'; CR='#F6F3EC'; W='#FFFFFF'; R='#C8102E'; GR='#2E7D5B'; SK='#F1D2B0'; GLAS='#CFE0E3'; CU='#C79A4E'
def person(x, y, shirt=NL, hair=N, pants=N, skin=SK, arm='down', apron=None, scale=1.0, cap=None, hold=None, frau=False):
    s=f'<g transform="translate({x} {y}) scale({scale})">'
    s+=f'<ellipse cx="0" cy="0" rx="10" ry="2.2" fill="{N}" opacity=".2"/>'
    s+=f'<path d="M-5 -1v-17h4v17zM1 -1v-17h4v17z" fill="{pants}" stroke="{N}" stroke-width=".9"/>'
    s+=f'<path d="M-6.5 0h6v-2.5h-6zM.5 0h6.5v-2.5h-6.5z" fill="{N}"/>'
    s+=f'<path d="M-7 -17v-14q0-6 7-6t7 6v14z" fill="{shirt}" stroke="{N}" stroke-width=".9"/>'
    s+=f'<path d="M2 -36q5 1 5 5v14h-4z" fill="{N}" opacity=".12"/>'
    s+=f'<path d="M-2.5 -37l2.5 4 2.5-4" fill="none" stroke="{N}" stroke-width=".8"/>'
    s+=f'<path d="M-7 -19h14" stroke="{N}" stroke-width="1.2" opacity=".5"/>'
    if apron: s+=f'<path d="M-5 -30h10v19h-10z" fill="{apron}" stroke="{N}" stroke-width=".7"/><path d="M-5 -30l-2 -5M5 -30l2 -5" stroke="{apron}" stroke-width="1"/><rect x="-2.5" y="-24" width="5" height="4" fill="none" stroke="{N}" stroke-width=".5" opacity=".6"/>'
    hand=lambda a,b:f'<circle cx="{a}" cy="{b}" r="1.9" fill="{skin}" stroke="{N}" stroke-width=".5"/>'
    if arm=='down': s+=f'<path d="M-7 -33l-3 14M7 -33l3 14" stroke="{shirt}" stroke-width="3.6" stroke-linecap="round"/><path d="M-7 -33l-3 14M7 -33l3 14" stroke="{N}" stroke-width=".5" opacity=".4"/>'+hand(-10,-18)+hand(10,-18)
    if arm=='up': s+=f'<path d="M-7 -33l-3 14M7 -33l8 -8" stroke="{shirt}" stroke-width="3.6" stroke-linecap="round"/>'+hand(-10,-18)+hand(16,-42)
    if arm=='front': s+=f'<path d="M-7 -33l5 9M7 -33l-3 9" stroke="{shirt}" stroke-width="3.6" stroke-linecap="round"/>'+hand(-1,-23)+hand(4,-23)
    if hold=='tablet': s+=f'<rect x="-4" y="-29" width="10" height="7" rx="1" fill="{N}"/><rect x="-3" y="-28" width="8" height="5" fill="#5A7BA8"/>'
    if hold=='glas': s+=f'<path d="M-3 -30h5l-1 7h-3z" fill="{GLAS}" stroke="{N}" stroke-width=".6"/><path d="M-2.6 -27h4.2l-.6 4h-3z" fill="{GL}"/>'
    s+=f'<rect x="-1.5" y="-40" width="3" height="4" fill="{skin}"/>'
    s+=f'<circle cx="0" cy="-45.5" r="6.3" fill="{skin}" stroke="{N}" stroke-width=".9"/>'
    s+=f'<circle cx="-6.3" cy="-45" r="1.3" fill="{skin}" stroke="{N}" stroke-width=".6"/><circle cx="6.3" cy="-45" r="1.3" fill="{skin}" stroke="{N}" stroke-width=".6"/>'
    if frau: s+=f'<path d="M-6.8 -46q-1 8 -3 10h4zM6.8 -46q1 8 3 10h-4z" fill="{hair}"/>'
    s+=f'<path d="M-6.6 -46.5a6.6 6.6 0 0 1 13.2 0q-2-3.5-6-3t-7.2 3z" fill="{hair}"/>'
    s+=f'<circle cx="-2.3" cy="-45.5" r=".85" fill="{N}"/><circle cx="2.3" cy="-45.5" r=".85" fill="{N}"/>'
    s+=f'<path d="M-3.4 -47.6h2M1.4 -47.6h2" stroke="{hair}" stroke-width=".7" stroke-linecap="round"/>'
    s+=f'<path d="M-1.8 -42.4q1.8 1.6 3.6 0" fill="none" stroke="{N}" stroke-width=".7" stroke-linecap="round"/>'
    s+=f'<circle cx="-3.6" cy="-43.3" r="1" fill="#E79A8A" opacity=".55"/><circle cx="3.6" cy="-43.3" r="1" fill="#E79A8A" opacity=".55"/>'
    if cap: s+=f'<path d="M-6.8 -47.5a6.8 6.8 0 0 1 13.6 0zM5 -47.5h5" fill="{cap}" stroke="{N}" stroke-width=".9"/>'
    s+='</g>'; return s
def ziegel(x0,y0,w,h,fill,fug,bh=6,bw=14):
    s=f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" fill="{fill}"/><g stroke="{fug}" stroke-width=".6">'
    r=0; y=y0
    while y<y0+h:
        s+=f'<path d="M{x0} {y}h{w}"/>'
        off=0 if r%2==0 else bw/2
        xx=x0+off
        while xx<x0+w:
            s+=f'<path d="M{xx} {y}v{min(bh,y0+h-y)}"/>'; xx+=bw
        y+=bh; r+=1
    return s+'</g>'
def wolke(x,y,k=1):
    return f'<path transform="translate({x} {y}) scale({k})" d="M0 0h30a7 7 0 0 0-8-9 9 9 0 0 0-16 1A6 6 0 0 0 0 0z" fill="{W}" opacity=".9"/>'

# ---------- Szene 1: Gin-Brennerei | Bar ----------
def gin():
    s=''
    # links Brennerei: Backsteinwand, Holzboden
    s+=ziegel(0,0,160,150,'#EADFCB','#D7C6A6')
    s+=f'<rect x="0" y="150" width="160" height="50" fill="#D9C39A"/>'+''.join(f'<path d="M{x} 150l-8 50" stroke="#C4A877" stroke-width=".8"/>' for x in range(10,170,18))
    # Bogenfenster mit Licht
    s+=f'<path d="M14 80V40a18 18 0 0 1 36 0v40z" fill="#DCE8EA" stroke="{N}" stroke-width="2"/><path d="M32 22v58M14 52h36" stroke="{N}" stroke-width="1.3"/>'
    s+=f'<path d="M14 80l40 70h40L50 80z" fill="{W}" opacity=".35"/>'
    # Regal mit Kräutern/Gläsern oben rechts der linken Hälfte
    s+=f'<rect x="96" y="34" width="56" height="3" fill="{G}"/>'
    for i,(c) in enumerate([GL,'#7FA88E',GP,'#7FA88E']):
        xx=100+i*13; s+=f'<rect x="{xx}" y="22" width="9" height="12" rx="1.5" fill="{GLAS}" stroke="{N}" stroke-width="1"/><rect x="{xx+1}" y="27" width="7" height="6" fill="{c}"/><rect x="{xx}" y="20" width="9" height="3" fill="{G}"/>'
    s+=f'<text x="124" y="52" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="{G}" letter-spacing="1">DESTILLE</text>'
    # Fässer
    for xx,yy in [(8,150),(26,150),(17,132)]:
        s+=f'<rect x="{xx}" y="{yy-18}" width="18" height="18" rx="5" fill="#B9874A" stroke="{N}" stroke-width="1.2"/><path d="M{xx} {yy-13}h18M{xx} {yy-5}h18" stroke="{N}" stroke-width="1"/><circle cx="{xx+9}" cy="{yy-9}" r="1.5" fill="{N}"/>'
    # Brennblase
    s+=f'<ellipse cx="78" cy="168" rx="30" ry="4" fill="{N}" opacity=".18"/>'
    s+=f'<path d="M52 166v-26a26 26 0 0 1 52 0v26z" fill="{CU}" stroke="{N}" stroke-width="2"/>'
    s+=f'<path d="M58 140a20 20 0 0 1 12-17" stroke="{GP}" stroke-width="3.5" stroke-linecap="round" fill="none"/>'
    s+=f'<path d="M52 150h52M52 158h52" stroke="#A97E3A" stroke-width="1"/>'+''.join(f'<circle cx="{x}" cy="150" r="1" fill="{N}"/>' for x in range(56,104,8))
    s+=f'<rect x="48" y="164" width="60" height="6" rx="2" fill="{N}"/>'
    s+=f'<path d="M70 114h16v-8H70z" fill="{G}" stroke="{N}" stroke-width="1.5"/><path d="M74 106a4 4 0 0 1 8 0" fill="{CU}" stroke="{N}" stroke-width="1.5"/>'
    s+=f'<path d="M78 102V92q0-8 8-8h36v22" fill="none" stroke="{N}" stroke-width="4" stroke-linecap="round"/><path d="M78 102V92q0-8 8-8h36v22" fill="none" stroke="{CU}" stroke-width="2" stroke-linecap="round"/>'
    s+=f'<circle cx="78" cy="146" r="5" fill="{W}" stroke="{N}" stroke-width="1.3"/><path d="M78 146l3-2" stroke="{R}" stroke-width="1.3"/>'
    s+=f'<path d="M96 160h6v-6" stroke="{N}" stroke-width="1.5" fill="none"/>'
    # Kondensator + Tropfen in Glas
    s+=f'<rect x="116" y="106" width="12" height="28" rx="3" fill="{CU}" stroke="{N}" stroke-width="1.5"/><path d="M116 112h12M116 120h12M116 128h12" stroke="#A97E3A"/>'
    s+=f'<path d="M122 134v6" stroke="{N}" stroke-width="1.5"/><circle cx="122" cy="144" r="1.3" fill="{GLAS}" stroke="{N}" stroke-width=".6"/>'
    s+=f'<path d="M115 150h14l-1 16h-12z" fill="{GLAS}" fill-opacity=".7" stroke="{N}" stroke-width="1.3"/><path d="M116 158h12l-.5 8h-11z" fill="{GLAS}"/>'
    # Brennmeister
    # Jutesäcke mit Botanicals
    for xx,lab in [(36,'WACHOLDER'),(4,'KORIANDER')]:
        pass
    s+=f'<path d="M126 172q-2-18 6-22h10q8 4 6 22z" fill="#CDB487" stroke="{N}" stroke-width="1"/><path d="M130 150q7 4 14 0" stroke="{N}" stroke-width=".8" fill="none"/>'
    s+=''.join(f'<circle cx="{a}" cy="{b}" r="1.6" fill="{c}"/>' for a,b,c in [(133,149,NL),(137,148,N),(141,149,NL),(135,147,N),(139,146,NL)])
    s+=f'<rect x="129" y="158" width="16" height="6" fill="{W}" opacity=".85"/><text x="137" y="162.6" text-anchor="middle" font-size="3.3" font-weight="700" fill="{N}" font-family="Inter,Arial">WACHOLDER</text>'
    # Tafel mit Rezept
    s+=f'<rect x="58" y="14" width="30" height="22" fill="#2A3A33" stroke="{G}" stroke-width="1.5"/><path d="M62 20h14M62 24h20M62 28h10M62 32h16" stroke="{W}" stroke-width=".8" opacity=".8"/>'
    # Dampf aus Helm
    s+=f'<path d="M74 100c-3-4 3-6 0-10M80 100c-3-4 3-6 0-10" stroke="{W}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".9"/>'
    # Flaschen auf Ablage hinten
    s+=f'<rect x="96" y="64" width="56" height="3" fill="{G}"/>'+''.join(f'<path d="M{x} 64v-10l2-3v-3h3v3l2 3v10z" fill="{GLAS}" stroke="{N}" stroke-width=".7"/><rect x="{x}" y="57" width="7" height="4" fill="{W}"/>' for x in range(100,150,11))
    s+=person(110,176,shirt=W,hair='#6B4A2A',apron=G,arm='front',hold='glas')
    # Flasche vorne
    # Wacholderzweig
    s+=f'<path d="M100 172c4-6 10-8 14-8" stroke="{GR}" stroke-width="1.5" fill="none"/>'+''.join(f'<circle cx="{a}" cy="{b}" r="2" fill="{c}"/>' for a,b,c in [(106,168,NL),(110,166,N),(104,171,N),(113,169,NL)])
    # rechts Bar: dunkle Wand, Holzpaneele
    s+=f'<rect x="160" y="0" width="160" height="200" fill="#1B2E4F"/>'
    s+=''.join(f'<path d="M{x} 0v118" stroke="#24395E" stroke-width="1.2"/>' for x in range(172,320,16))
    # Spiegel-Rückwand mit Regalen
    s+=f'<rect x="176" y="16" width="132" height="86" fill="#2B4268" stroke="{G}" stroke-width="2"/>'
    cols=[GL,W,CU,GLAS,'#7FA88E',GP,R,GL,W,CU]
    for row,yy in enumerate([48,78]):
        s+=f'<rect x="176" y="{yy}" width="132" height="3" fill="{G}"/>'
        for i in range(10):
            xx=181+i*13; h=[18,14,20,16,13,19,15,17,14,20][(i+row*3)%10]; c=cols[(i+row*4)%10]
            s+=f'<path d="M{xx} {yy}v-{h-6}l2-3v-3h3v3l2 3v{h-6}z" fill="{c}" stroke="{N}" stroke-width=".8"/>'
    s+=f'<rect x="166" y="106" width="0" height="0"/>'
    s+=f'<text x="242" y="12" text-anchor="middle" font-family="Georgia,serif" font-size="8" font-style="italic" fill="{GL}">Cocktail Bar</text>'
    # Lampen
    for xx in [196,242,288]:
        s+=f'<path d="M{xx} 0v18" stroke="{GL}" stroke-width=".8"/><path d="M{xx-7} 24a7 7 0 0 1 14 0z" fill="{G}"/><path d="M{xx-12} 24h24l10 36h-44z" fill="{GL}" opacity=".08"/>'
    # Barkeeper hinter Tresen
    s+=person(268,140,shirt=W,hair=N,arm='up',apron=N)
    # Shaker in Hand
    s+=f'<path d="M282 102l1-10h7l1 10z" fill="#D8DEE4" stroke="{N}" stroke-width="1"/>'
    # Tresen
    s+=f'<rect x="164" y="122" width="156" height="7" fill="#B9874A" stroke="{N}" stroke-width="1.5"/>'
    s+=f'<rect x="168" y="129" width="152" height="40" fill="{NL}"/>'+''.join(f'<rect x="{x}" y="133" width="26" height="30" fill="none" stroke="#2F4A74" stroke-width="1.2"/>' for x in range(172,320,31))
    s+=f'<rect x="168" y="160" width="152" height="3" fill="{G}"/>'
    # Barhocker
    for xx in [184,234]:
        s+=f'<rect x="{xx-9}" y="150" width="18" height="4" rx="2" fill="{G}" stroke="{N}" stroke-width="1"/><path d="M{xx} 154v20M{xx-6} 174h12M{xx-4} 166h8" stroke="{N}" stroke-width="1.5"/>'
    # Gast am Tresen
    s+=person(200,174,shirt=GL,hair='#6B4A2A',pants=NL,arm='front',hold='glas',frau=True)
    s+=person(184,176,shirt=R,hair=N,pants=N,arm='down',scale=.98)
    # Pflanze und Kreidetafel
    s+=f'<rect x="300" y="156" width="14" height="13" fill="{G}" stroke="{N}" stroke-width="1"/><path d="M307 156c-6-10-10-12-12-18M307 156c0-12 2-16 4-22M307 156c4-8 8-10 12-12" stroke="{GR}" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
    s+=f'<path d="M296 104l-2 18h-0" stroke="none"/>'
    # Gläser hängend
    s+=''.join(f'<path d="M{x} 104v4l-3 5h6l-3-5" fill="{GLAS}" stroke="{W}" stroke-width=".6" opacity=".8"/>' for x in (184,190,196,202))
    # Cocktail
    s+=f'<path d="M222 96h28l-14 16z" fill="{GLAS}" fill-opacity=".5" stroke="{W}" stroke-width="1.3" stroke-linejoin="round"/><path d="M225 99h22l-11 12z" fill="{GL}"/>'
    s+=f'<path d="M236 112v9M229 121h14" stroke="{W}" stroke-width="1.5" stroke-linecap="round"/>'
    s+=f'<circle cx="248" cy="96" r="5" fill="{GP}" stroke="{N}" stroke-width="1"/><path d="M248 91v10M243 96h10" stroke="{G}" stroke-width=".8"/><path d="M228 90l10 10" stroke="{R}" stroke-width="1.4" stroke-linecap="round"/>'
    # Gin-Flasche auf Tresen
    s+=f'<path d="M300 98h6v5l3 4v15h-12v-15l3-4z" fill="{GLAS}" stroke="{N}" stroke-width="1"/><rect x="298" y="108" width="10" height="8" fill="{W}"/><text x="303" y="114" text-anchor="middle" font-size="4" font-weight="700" fill="{N}" font-family="Georgia">GIN</text>'
    s+=f'<rect x="166" y="169" width="154" height="31" fill="#2B2219"/>'+''.join(f'<path d="M{x} 169v31" stroke="#3A2E22" stroke-width="1"/>' for x in range(176,320,14))
    return s

# ---------- Szene 2: Mähroboter | Fußballverein ----------
def maeher():
    s=f'<rect x="0" y="0" width="320" height="200" fill="#E9F0F2"/>'
    s+=wolke(20,30)+wolke(100,20,.8)+wolke(210,24,1.1)
    s+=f'<circle cx="140" cy="28" r="10" fill="{GL}"/>'
    # Hügel
    s+=f'<path d="M0 104q40-24 90-8t80-6 80-4 70 10v14H0z" fill="#A9C4AE"/>'
    # links: Firmengebäude mit Schild
    s+=f'<path d="M10 106V62h70v44z" fill="{W}" stroke="{N}" stroke-width="1.5"/><path d="M6 62h78l-6-10H12z" fill="{NL}" stroke="{N}" stroke-width="1.5"/>'
    s+=''.join(f'<rect x="{x}" y="70" width="12" height="12" fill="{GLAS}" stroke="{N}" stroke-width="1"/>' for x in (16,34,52))
    s+=f'<rect x="64" y="86" width="12" height="20" fill="{G}" stroke="{N}" stroke-width="1"/>'
    s+=f'<rect x="16" y="88" width="42" height="10" fill="{N}"/><text x="37" y="95.5" text-anchor="middle" font-size="5.5" font-family="Inter,Arial" font-weight="700" fill="{GL}">MÄHTECHNIK</text>'
    # Baum links
    s+=f'<path d="M110 108V84" stroke="#6B4A2A" stroke-width="4"/><circle cx="110" cy="74" r="16" fill="#3F7A5C"/><circle cx="102" cy="80" r="10" fill="#357050"/><circle cx="118" cy="70" r="9" fill="#4E8A69"/>'
    # Rasen
    s+=f'<path d="M0 106h320v94H0z" fill="#3A8A66"/>'
    s+=''.join(f'<path d="M{x} 106l{-12} 94h16l12-94z" fill="#2E7D5B"/>' for x in range(0,170,32))
    # Zaun links
    s+=''.join(f'<path d="M{x} 106v-12l2-3 2 3v12" fill="{W}" stroke="{N}" stroke-width=".8"/>' for x in range(124,158,6))+f'<path d="M124 99h34" stroke="{N}" stroke-width=".8"/>'
    # Blumenbeet
    s+=''.join(f'<path d="M{x} 132v-6" stroke="#24564A" stroke-width="1.2"/><circle cx="{x}" cy="125" r="2.2" fill="{c}"/>' for x,c in [(14,GL),(20,R),(26,W),(32,GL),(38,W)])
    # Ladestation
    s+=f'<path d="M8 172h20l-4-14h-12z" fill="{NL}" stroke="{N}" stroke-width="1.2"/><circle cx="18" cy="164" r="2" fill="{GL}"/>'
    # Mähroboter groß
    s+=f'<ellipse cx="74" cy="172" rx="38" ry="5" fill="{N}" opacity=".3"/>'
    s+=f'<path d="M40 164c0-16 14-26 34-26s34 10 34 26z" fill="{GL}" stroke="{N}" stroke-width="2"/>'
    s+=f'<path d="M48 154c6-8 14-11 24-11" stroke="{W}" stroke-width="3" stroke-linecap="round" fill="none"/>'
    s+=f'<rect x="38" y="162" width="72" height="6" rx="3" fill="{N}"/>'
    s+=f'<circle cx="52" cy="168" r="7" fill="{N}"/><circle cx="52" cy="168" r="3" fill="{GL}"/><circle cx="96" cy="168" r="7" fill="{N}"/><circle cx="96" cy="168" r="3" fill="{GL}"/>'
    s+=f'<rect x="62" y="140" width="22" height="9" rx="2" fill="{N}"/><circle cx="67" cy="144.5" r="1.6" fill="#7BE0A6"/><path d="M71 144.5h9" stroke="{GL}" stroke-width="1.4"/>'
    s+=f'<path d="M86 136l6-12" stroke="{N}" stroke-width="1.2"/><circle cx="92" cy="123" r="2" fill="{R}"/>'
    s+=''.join(f'<path d="M{a} {b}l{c} -5" stroke="#9FCBB3" stroke-width="1.3" stroke-linecap="round"/>' for a,b,c in [(112,170,2),(116,172,-1),(120,169,2),(24,172,1),(28,170,-2),(110,176,1)])
    # Mitarbeiter mit Tablet
    s+=person(140,188,shirt=NL,hair='#6B4A2A',arm='front',scale=.95,hold='tablet')
    # Gartenzwerg-freie Deko: Gießkanne, Vogel, Schmetterlinge
    s+=f'<path d="M112 186h14v-10h-14z" fill="{G}" stroke="{N}" stroke-width="1"/><path d="M126 178l8-6" stroke="{N}" stroke-width="1.5"/><path d="M112 178a4 4 0 0 1 -4 -4" stroke="{N}" stroke-width="1.2" fill="none"/>'
    s+=f'<path d="M60 40q4-4 8 0q4-4 8 0" stroke="{N}" stroke-width="1" fill="none"/><path d="M84 52q3-3 6 0q3-3 6 0" stroke="{N}" stroke-width=".9" fill="none"/>'
    s+=f'<path d="M30 140l-3-3 3 1 3-1zM120 128l-3-3 3 1 3-1z" fill="{GL}" stroke="{N}" stroke-width=".4"/>'
    # Spur des Mähers
    s+=f'<path d="M108 168q20 6 30-4" stroke="#7FC1A0" stroke-width="5" fill="none" opacity=".5"/>'
    # rechts: Tribüne
    s+=f'<path d="M168 96h152V44l-152 26z" fill="{NL}" stroke="{N}" stroke-width="1.5"/><path d="M168 70l152-26v-6l-152 26z" fill="{N}"/>'
    import random; random.seed(3)
    for row in range(3):
        for i in range(16):
            xx=176+i*9+row*3; yy=88-row*8-i*1.4
            if yy<46+ (xx-168)*-0.17+ 26: pass
            c=random.choice([GL,W,GL,R,GP])
            s+=f'<circle cx="{xx}" cy="{yy}" r="2.6" fill="{c}"/><path d="M{xx-2.5} {yy+5}a2.5 2.5 0 0 1 5 0" fill="{c}" opacity=".8"/>'
    s+=f'<path d="M168 96h152" stroke="{W}" stroke-width="2"/>'
    # Flutlicht
    s+=f'<path d="M312 96V14" stroke="{N}" stroke-width="2"/><rect x="300" y="6" width="20" height="12" fill="{N}"/>'+''.join(f'<circle cx="{x}" cy="{y}" r="2" fill="{GP}"/>' for x in (305,311,317) for y in (10,15))
    # Anzeigetafel
    s+=f'<rect x="178" y="16" width="44" height="22" rx="2" fill="{N}"/><text x="200" y="31" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="{GL}">2 : 1</text><path d="M200 38v6" stroke="{N}" stroke-width="2"/>'
    # Spielfeld
    s+=f'<path d="M168 106h152v94H168z" fill="#3A8A66"/>'+''.join(f'<path d="M{x} 106h16v94h-16z" fill="#2E7D5B"/>' for x in range(168,320,32))
    s+=f'<path d="M168 112h152" stroke="{W}" stroke-width="1.5"/><path d="M232 112v10a24 12 0 0 0 48 0v-10" stroke="{W}" stroke-width="1.5" fill="none"/>'
    # Tor mit Netz
    s+=f'<path d="M200 112V86h72v26" fill="none" stroke="{W}" stroke-width="3.5"/>'
    s+=f'<g stroke="{W}" stroke-width=".6" opacity=".75">'+''.join(f'<path d="M{x} 86v26"/>' for x in range(206,272,6))+''.join(f'<path d="M200 {y}h72"/>' for y in range(92,112,6))+'</g>'
    # Torwart
    s+=person(236,112,shirt=GL,hair=N,arm='up',scale=.75)
    # Spieler mit Ball
    s+=person(288,176,shirt=N,hair='#6B4A2A',pants=W,arm='down')
    # Trainer mit Pfeife und Kappe, Kinder
    s+=person(214,186,shirt=G,hair=N,pants=N,arm='up',cap=N)
    s+=f'<circle cx="230" cy="143" r="1.6" fill="{GL}" stroke="{N}" stroke-width=".5"/>'
    s+=person(196,190,shirt=N,hair=GL,pants=W,arm='down',scale=.7)
    s+=person(250,190,shirt=N,hair='#6B4A2A',pants=W,arm='up',scale=.7,frau=True)
    # Ballnetz, Hütchen
    s+=''.join(f'<path d="M{x} 178l3-7 3 7z" fill="#E8833A" stroke="{N}" stroke-width=".6"/>' for x in (172,300,180))
    # Vereinswappen an Tribüne
    s+=f'<path d="M298 52h14v8q0 7-7 10q-7-3-7-10z" fill="{W}" stroke="{N}" stroke-width="1"/><path d="M301 56h8l-4 9z" fill="{R}"/>'
    s+=f'<text x="288" y="152" text-anchor="middle" font-size="7" font-weight="700" fill="{GL}" font-family="Georgia">9</text>'
    s+=f'<ellipse cx="268" cy="178" rx="9" ry="2" fill="{N}" opacity=".25"/><circle cx="268" cy="170" r="8" fill="{W}" stroke="{N}" stroke-width="1.5"/><path d="M268 166l3.5 2.5-1.3 4h-4.4l-1.3-4z" fill="{N}"/>'
    # Eckfahne
    s+=f'<path d="M184 160v-26" stroke="{N}" stroke-width="1.5"/><path d="M184 134l12 4-12 4z" fill="{R}"/>'
    return s

# ---------- Szene 3: Wärmepumpe | Fachbetrieb ----------
def waerme():
    s=f'<rect x="0" y="0" width="320" height="200" fill="#E9F0F2"/>'+wolke(110,24,.9)+wolke(230,18)
    s+=f'<path d="M0 166h320v34H0z" fill="#A9C4AE"/><path d="M0 172h320v28H0z" fill="#D9CBB0"/>'+''.join(f'<path d="M{x} 172v28" stroke="#C9B894" stroke-width=".8"/>' for x in range(0,320,12))
    # Haus links mit Ziegeldach
    s+=f'<path d="M6 166V82h112v84z" fill="{W}" stroke="{N}" stroke-width="1.5"/>'
    s+=f'<path d="M0 86L62 40l62 46z" fill="#7A3B2E" stroke="{N}" stroke-width="1.5"/>'
    s+=''.join(f'<path d="M{62-(y-40)*62/46:.1f} {y}h{(y-40)*124/46:.1f}" stroke="#5E2C22" stroke-width=".7"/>' for y in range(48,86,6))
    s+=f'<rect x="88" y="44" width="10" height="20" fill="{NL}" stroke="{N}" stroke-width="1.2"/>'
    s+=f'<path d="M92 40c-3-5 3-7 0-12" stroke="{W}" stroke-width="2" opacity=".0"/>'
    s+=f'<rect x="76" y="58" width="16" height="12" fill="{GLAS}" stroke="{N}" stroke-width="1"/>'
    for x in (16,48):
        s+=f'<rect x="{x}" y="96" width="22" height="24" fill="{GLAS}" stroke="{N}" stroke-width="1.3"/><path d="M{x+11} 96v24M{x} 108h22" stroke="{N}" stroke-width="1"/><rect x="{x-2}" y="120" width="26" height="3" fill="{G}"/>'
        s+=f'<path d="M{x+2} 98l6 0" stroke="{W}" stroke-width="1.5"/>'
    s+=f'<rect x="84" y="118" width="22" height="48" fill="{NL}" stroke="{N}" stroke-width="1.3"/><rect x="88" y="122" width="14" height="12" fill="{GLAS}"/><circle cx="101" cy="144" r="1.5" fill="{GL}"/>'
    s+=f'<rect x="80" y="164" width="30" height="3" fill="#B0A58E"/>'
    s+=f'<rect x="20" y="138" width="10" height="8" fill="{W}" stroke="{N}" stroke-width=".8"/>'
    # Gesichter im Fenster, Katze, Briefkasten, Gardinen
    s+=f'<path d="M17 97q5 10 0 22M37 97q-5 10 0 22" stroke="{W}" stroke-width="3" opacity=".9" fill="none"/>'
    s+=f'<circle cx="27" cy="110" r="3.5" fill="{SK}" stroke="{N}" stroke-width=".6"/><path d="M23.5 109a3.5 3.5 0 0 1 7 0z" fill="#B07A3A"/><path d="M22 120q5-6 10 0" fill="{GL}"/>'
    s+=f'<rect x="60" y="136" width="10" height="7" rx="1" fill="{G}" stroke="{N}" stroke-width=".7"/><path d="M65 143v23" stroke="{N}" stroke-width="1"/>'
    s+=f'<path d="M110 164q2-6 6-6t4 6z" fill="{N}"/><path d="M112 158l1-3 2 3M117 158l1-3 1 3" fill="{N}"/>'
    # Energie-Label an Wärmepumpe
    s+=f'<rect x="113" y="160" width="10" height="7" fill="{W}" stroke="{N}" stroke-width=".4"/>'+''.join(f'<rect x="114" y="{161+i*1.4}" width="{3+i*1.5}" height="1" fill="{c}"/>' for i,c in enumerate([GR,'#7FC1A0',GL,R]))
    # Baum hinten
    s+=f'<path d="M150 166V128" stroke="#6B4A2A" stroke-width="3"/><circle cx="150" cy="116" r="14" fill="#3F7A5C"/><circle cx="143" cy="122" r="8" fill="#357050"/>'
    # Busch
    s+=f'<circle cx="16" cy="160" r="9" fill="#3F7A5C"/><circle cx="28" cy="162" r="7" fill="#4E8A69"/><circle cx="40" cy="161" r="8" fill="#357050"/>'
    # Wärmepumpe
    s+=f'<ellipse cx="136" cy="174" rx="24" ry="3" fill="{N}" opacity=".2"/>'
    s+=f'<rect x="112" y="130" width="48" height="40" rx="3" fill="#FBFAF7" stroke="{N}" stroke-width="1.8"/>'
    s+=f'<circle cx="130" cy="150" r="14" fill="#E7E2D6" stroke="{N}" stroke-width="1.5"/>'+''.join(f'<circle cx="130" cy="150" r="{r}" fill="none" stroke="{N}" stroke-width=".7"/>' for r in (11,8,5))
    s+=f'<path d="M130 150c-2-7 5-9 5-3M130 150c7-2 9 5 3 5M130 150c2 7-5 9-5 3M130 150c-7 2-9-5-3-5" fill="{G}" stroke="{N}" stroke-width=".8"/>'
    s+=f'<rect x="148" y="136" width="8" height="28" fill="{N}"/>'+''.join(f'<path d="M150 {y}h4" stroke="{GL}"/>' for y in range(140,162,4))
    s+=f'<rect x="114" y="132" width="14" height="4" fill="{N}"/><circle cx="125" cy="134" r="1" fill="#7BE0A6"/>'
    s+=f'<path d="M116 170v4M156 170v4" stroke="{N}" stroke-width="3"/>'
    s+=f'<path d="M118 130v-6h-6M124 130v-10h-12" stroke="{N}" stroke-width="2" fill="none"/><path d="M118 130v-6h-6" stroke="{R}" stroke-width="1" fill="none"/><path d="M124 130v-10h-12" stroke="#4A7FB5" stroke-width="1" fill="none"/>'
    # Wärmewellen und Blätter
    s+=f'<path d="M134 124c-3-5 3-7 0-12M142 124c-3-5 3-7 0-12" stroke="{R}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>'
    # Thermometer-Symbol im Fenster
    s+=f'<rect x="54" y="99" width="10" height="7" rx="1" fill="{N}"/><text x="59" y="104.5" text-anchor="middle" font-size="4" fill="{GL}" font-family="IBM Plex Mono">21°</text>'
    # rechts: Firmenhalle
    s+=f'<path d="M176 166V70h132v96z" fill="#EFE9DC" stroke="{N}" stroke-width="1.5"/><path d="M172 72l70-18 70 18z" fill="{NL}" stroke="{N}" stroke-width="1.5"/>'
    s+=f'<rect x="196" y="76" width="92" height="12" fill="{N}"/><text x="242" y="84.5" text-anchor="middle" font-size="6" font-weight="700" fill="{GL}" font-family="Inter,Arial" letter-spacing=".5">HEIZUNG · SANITÄR</text>'
    s+=f'<rect x="250" y="100" width="46" height="66" fill="#D7CFBE" stroke="{N}" stroke-width="1.3"/>'+''.join(f'<path d="M250 {y}h46" stroke="#B8AE98" stroke-width=".8"/>' for y in range(106,166,6))
    s+=''.join(f'<rect x="{x}" y="98" width="16" height="16" fill="{GLAS}" stroke="{N}" stroke-width="1"/>' for x in (186,214))
    # Werkzeugwand im offenen Tor
    s+=f'<rect x="252" y="128" width="42" height="38" fill="#3A4A63"/>'+''.join(f'<path d="M{x} 132v10" stroke="#C9CED6" stroke-width="1.8" stroke-linecap="round"/>' for x in range(258,292,6))
    s+=f'<rect x="256" y="148" width="34" height="3" fill="{G}"/>'+''.join(f'<rect x="{x}" y="151" width="7" height="12" fill="{c}" stroke="{N}" stroke-width=".5"/>' for x,c in [(258,R),(267,GL),(276,W),(284,'#4A7FB5')])
    # Leiter auf Dach des Transporters
    # Transporter
    s+=f'<ellipse cx="226" cy="176" rx="46" ry="3.5" fill="{N}" opacity=".2"/>'
    s+=f'<path d="M180 170v-38q0-5 5-5h56l16 16v27z" fill="{W}" stroke="{N}" stroke-width="1.8"/>'
    s+=f'<path d="M184 125h52M188 121v4M232 121v4" stroke="#8C96A5" stroke-width="2"/>'+''.join(f'<path d="M{x} 121v4" stroke="#8C96A5" stroke-width="1"/>' for x in range(194,232,6))
    s+=f'<path d="M241 127v18h16" fill="{GLAS}" stroke="{N}" stroke-width="1.5"/><path d="M180 154h77" stroke="{G}" stroke-width="5"/>'
    s+=f'<path d="M188 140h12l3-5 3 5h12" stroke="{N}" stroke-width="1.3" fill="none"/><path d="M204 134l-4 7h3l-1 4 5-6h-3l1-5z" fill="{GL}" stroke="{N}" stroke-width=".7"/>'
    s+=f'<rect x="252" y="160" width="6" height="4" fill="{GL}"/>'
    s+=''.join(f'<circle cx="{x}" cy="170" r="7.5" fill="{N}"/><circle cx="{x}" cy="170" r="3" fill="#C9CED6"/>' for x in (196,242))
    # Monteur mit Werkzeugkoffer
    s+=person(282,184,shirt=GL,pants=NL,hair='#6B4A2A',arm='down',cap=G)
    # Rohrbündel auf Transporterdach
    s+=f'<rect x="266" y="168" width="14" height="10" rx="1.5" fill="{R}" stroke="{N}" stroke-width="1.2"/><path d="M270 168v-3h6v3" stroke="{N}" stroke-width="1.2" fill="none"/>'
    # Kollegin mit Tablet
    s+=person(306,184,shirt=NL,hair='#B07A3A',arm='front',hold='tablet',frau=True)
    return s

