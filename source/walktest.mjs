// node walktest.mjs   walks every route on the collision mesh of the .glb, as a person and as the dog
import fs from 'fs';import {Vector3} from 'three';import {collider,step} from './walk.mjs';
const b=fs.readFileSync(new URL('../SM_D_legit.glb',import.meta.url)),jl=b.readUInt32LE(12),J=JSON.parse(b.subarray(20,20+jl)),bin=b.subarray(28+jl);
const rd=a=>{const A=J.accessors[a],v=J.bufferViews[A.bufferView],n=A.count*{SCALAR:1,VEC3:3}[A.type],o=(v.byteOffset||0)+(A.byteOffset||0);return Array.from({length:n},(_,i)=>A.componentType==5126?bin.readFloatLE(o+i*4):A.componentType==5125?bin.readUInt32LE(o+i*4):bin.readUInt16LE(o+i*2))};
const pr=J.meshes.find(m=>m.name=='SM_D_legit_col').primitives[0],col=collider({p:rd(pr.attributes.POSITION),i:rd(pr.indices)});
const E=.17,U=3.25,routes={
 'street, waiting room, reception':[[4,0,0],[-1.3,0,E],[-1.9,-2.6,E],[-1.9,-4.3,E]],
 'chairs and bench':[[4,0,0],[-1.5,0,E],[-1.9,3.6,E]],
 'consulting room, chair, bottles':[[-2,0,E],[-4.3,2.0,E],[-4.3,3.5,E],[-5.6,3.5,E],[-6.7,2.8,E],[-9.2,3.45,E],[-9.2,5.0,E]],
 'private ward, open cage':[[-2,0,E],[-6.4,-.05,E],[-6.45,-2.2,E],[-8.1,-2.5,E],[-8.15,-3.6,E]],
 'corridor and back door to the yard':[[-2,0,E],[-7,.2,E],[-9.9,.2,E],[-12.6,0,0],[-14.8,-.5,0]],
 'stairs, landing, morgue':[[-2,0,E],[-3.4,1.6,E],[-5.0,1.65,E],[-9.5,1.65,U],[-9.6,0,U],[-8.1,-.3,U],[-8.1,-1.9,U],[-9.6,-2.9,U]],
 'stairs, radiology':[[-2,0,E],[-3.4,1.6,E],[-5.0,1.65,E],[-9.7,1.65,U],[-9.87,3.0,U],[-8.8,4.6,U],[-6.9,4.4,U]],
 'stairs, brain room, spare parts':[[-2,0,E],[-3.4,1.6,E],[-5.0,1.65,E],[-9.5,1.65,U],[-9.5,.2,U],[-6.2,-.05,U],[-4.9,.2,U],[-2.85,.6,U],[-2.85,2.3,U],[-4.2,3.4,U],[-2.3,4.9,U]],
 'around the brain desk':[[-4.9,.2,U],[-4.7,-3.0,U],[-2.0,-3.4,U],[-1.7,.4,U],[-4.9,.2,U]]};
let bad=0;for(const[who,r,h]of[['person',.24,1.7],['dog',.17,.33]])for(const n in routes){const R=routes[n],f=new Vector3(R[0][0],R[0][2]??(R[0][0]>0?0:E),R[0][1]);let ok=true;for(const[x,z,y]of R.slice(1)){let last=1e9,stuck=0;for(let i=0;i<900;i++){const dx=x-f.x,dz=z-f.z,d=Math.hypot(dx,dz);if(d<.12)break;const s=Math.min(.05,d);step(col,f,dx/d*s,dz/d*s,r,h);if(last-d<.002)stuck++;else stuck=0;last=d;if(stuck>40)break}
 if(Math.hypot(x-f.x,z-f.z)>.2||Math.abs(f.y-y)>.06){ok=false;console.log('  STOPPED',who,n,'wanted',x,z,y,'at',f.x.toFixed(2),f.z.toFixed(2),f.y.toFixed(2));break}}if(!ok)bad++;console.log(ok?'ok  ':'FAIL',who,'-',n)}
console.log(bad?bad+' routes failed':'all routes walkable');
