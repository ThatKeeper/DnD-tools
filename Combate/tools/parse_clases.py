import re, json, sys, unicodedata
src = open(sys.argv[1], encoding='utf-8').read().splitlines()
STATS = {'FUERZA':'fue','CONSTITUCION':'con','CONSTITUCIÓN':'con','INTELIGENCIA':'int','ARCANO':'arc','CARISMA':'car','DESTREZA':'des'}
def clean(s):
    s = re.sub(r'[`*_⁨⁩]', '', s)
    s = re.sub(r'^\s*(>|-#)\s*', '', s)
    s = re.sub(r'^\s*(>|-#)\s*', '', s)
    s = re.sub(r'^[➢•➤⟢➣▰▱\s]+', '', s)
    s = s.strip()
    return s if re.search(r'\w', s) else ''
classes=[]; cur=None; sec=None; abil=None; mode=None
def norm(x): return unicodedata.normalize('NFC', x)
for raw in src:
    line = norm(raw.rstrip())
    if re.match(r'^#\s', line):
        t = clean(line[1:])
        m = re.match(r'^\[?\s*(.+?)\s*[-—–]\s*(.+?)\s*\]?$', t)
        if m and all(p.strip().upper() in STATS for p in m.group(2).split('|')):
            cur = {'id':'', 'nombre':m.group(1).strip().title(), 'stats':[STATS[p.strip().upper()] for p in m.group(2).split('|')], 'descripcion':'', 'tiers':[]}
            cur['id'] = re.sub(r'[^a-z0-9]+','-', unicodedata.normalize('NFD', cur['nombre'].lower()).encode('ascii','ignore').decode()).strip('-')
            classes.append(cur); sec=None; abil=None; mode=None
        else:
            mode='skip'
        continue
    if cur is None or mode=='skip' and not line.startswith('##'):
        continue
    if line.startswith('## ') and 'DESCRIP' in line.upper():
        mode='desc'; continue
    m = re.match(r'^##\s*⟢\s*(.*)$', line)
    if m:
        t = clean(m.group(1))
        mode='tier'
        if t.upper().startswith('PASIVA'):
            sec={'tier':0,'nombre':'Pasiva de clase','requisitos':'','habilidades':[]}
        else:
            mm = re.match(r'TIER\s*(\d+)\s*:?\s*(.*)', t, re.I)
            sec={'tier':int(mm.group(1)) if mm else len(cur['tiers']),'nombre':(mm.group(2) if mm else t).strip().title(),'requisitos':'','habilidades':[]}
        cur['tiers'].append(sec); abil=None; continue
    if re.match(r'^##\s', line):
        mode='skip'; continue
    if mode=='desc':
        c = clean(line)
        if c and not re.match(r'^[╔╚╗╝═\s]+$', c) and len(cur['descripcion'])<400:
            cur['descripcion'] = (cur['descripcion']+' '+c).strip()
        continue
    if mode!='tier' or sec is None: continue
    if 'Requisitos' in line:
        sec['requisitos'] = clean(line.split(':',1)[1] if ':' in line else line).strip(' .')
        sec['requisitos'] = clean(re.sub(r'.*\):', '', clean(line))).strip(' .'); continue
    if re.match(r'^[╔╚╗╝═▰▱\s]*$', line) or re.match(r'^#+\s', line) or 'BONO DE CLASE' in line and '➣' not in line or re.sub(r'[*`\s➤#]','',line) in ('HABILIDAD',):
        continue
    m = re.search(r'➣\s*([^:`*]+):', line)
    if m and re.match(r'^\s*(>\s*)?\*', line):
        abil={'nombre':m.group(1).strip(),'texto':[], 'accion':None,'cd':None}
        sec['habilidades'].append(abil); continue
    c = clean(line)
    if not c: continue
    if abil is None:
        abil={'nombre':sec['nombre'],'texto':[], 'accion':None,'cd':None}; sec['habilidades'].append(abil)
    ma = re.search(r'Acci[oó]n\s+(Regular|Menor|Defensiva|Normal)', c, re.I)
    mc = re.search(r'CD:?\s*(\d+)', c)
    is_meta = bool(ma) and len(c)<80 or bool(re.match(r'^CD:?\s*\d+\s*turnos?\.?$', c, re.I)) or c.rstrip('.').lower()=='pasiva'
    if ma and (abil['accion'] is None or is_meta): abil['accion']={'regular':'regular','normal':'regular','menor':'menor','defensiva':'defensiva'}[ma.group(1).lower()]
    if re.search(r'vez por combate', c, re.I): abil['cd']='combate'; is_meta = is_meta or len(c)<60
    elif mc and (abil['cd'] is None or is_meta): abil['cd']=int(mc.group(1))
    if c.rstrip('.').lower()=='pasiva': abil['accion']='pasiva'
    if not is_meta: abil['texto'].append(c)
for c in classes:
    for t in c['tiers']:
        t['tipo'] = 'bono' if 'Bono' in t['nombre'] else ('pasiva' if t['tier']==0 else 'habilidad')
        for a in t['habilidades']:
            a['texto']='\n'.join(a['texto'])
            if a['accion'] is None and t['tipo']!='habilidad': a['accion']='pasiva'
            if a['accion'] is None and a['cd'] is None: a['accion']='pasiva'
out = json.dumps(classes, ensure_ascii=False, indent=1)
open(sys.argv[2],'w',encoding='utf-8').write('// Generado desde Clases.md (reglamento de Arkenadia). Edita el .md y vuelve a generar si cambian las clases.\nexport const CLASES = ' + out + ';\n')
print(len(classes), sum(len(t['habilidades']) for c in classes for t in c['tiers']))
for c in classes: print(c['id'], c['stats'], len(c['tiers']), [ (t['tier'], len(t['habilidades'])) for t in c['tiers'] if len(t['habilidades'])!=1])
