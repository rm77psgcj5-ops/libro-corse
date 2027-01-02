"""Copia le lezioni dei fogli nella pagina dell'ufficio (campo "impara" di ogni agente)."""
import json,re,pathlib
Q=pathlib.Path(__file__).parent;U=Q.parent/'index.html';s=U.read_text()
for f in sorted(Q.glob('*.md')):
    k=f.stem
    if k=='COMUNE':continue
    l=re.findall(r'^- (.+)$',f.read_text().split('## Lezioni')[1],re.M);assert len(l)<=8,k
    m=re.search(r'\{id:"'+k+r'",.*?\n     rapporto:',s,re.S);assert m,k
    b=re.sub(r'\n     impara:\[.*?\],(?=\n)','',m.group(0),flags=re.S)
    b=b.replace('\n     rapporto:','\n     impara:'+json.dumps(l,ensure_ascii=False)+',\n     rapporto:')
    s=s[:m.start()]+b+s[m.end():]
U.write_text(s);print('ok')
