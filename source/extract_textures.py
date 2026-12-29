import json,struct
for f in ['Clam_Slammer','Bing_Bathhouse']:
    b=open(f'/work/kit/Spectralvania_Building_Kit/models/davethegun_in_game/{f}.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);o=28+n
    for i in j['images']:
        v=j['bufferViews'][i['bufferView']]
        if i['name'].startswith('TD_'):open('/work/m/x_'+i['name']+'.jpg','wb').write(b[o+v.get('byteOffset',0):][:v['byteLength']])
