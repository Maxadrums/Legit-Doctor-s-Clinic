// The house itself: stone, skin, timber, roofs, floors, inner walls, stairs, doors.
import {V,T,rnd,pick,clamp,mix,sstep,noise,fbm,col,vary,lerpc,at,withM,emit,geo,box,bx,beam,tube,cyl,ball,ring,lathe,surf,plate,poly,clip,cutOut,uvo,part,seed,setWarp} from './lib.mjs';
import * as P from './plan.mjs';const{D,rMain,rWing,rDorm,roofY,wall,on,pt,panel,skin,stones,voussoirs,reveal,leaded,eye,sutures,colBox,colRamp,light,lineD}=P;
export const oak=col('#6a554c'),oakD=col('#43342f'),oakR=col('#7a5344'),purple=col('#a58fb8'),grey=col('#8d9a92'),lilac=col('#b7a3c4');
const skinPal=['#b9b39c','#a9ad97','#b7a7a6','#9fa99a','#c2b8a3','#a79fae'].map(h=>col(h,1.0));
const inPal=['#cfe0d8','#c5d8d0','#d6dfd2','#bdd2cc'].map(h=>col(h,.92));
export const W={front:wall('x',0,1),jet:wall('x',.4,1),back:wall('x',-10.8,-1),left:wall('z',6,1),right:wall('z',-5.4,-1)};
export const H={door:{a0:-.68,a1:.68,y0:.17,y1:2.62,arch:true},winL:{a0:2.45,a1:4.75,y0:1.0,y1:2.5},winR:{a0:-4.35,a1:-2.55,y0:1.0,y1:2.5},
 sL1:{a0:-3.4,a1:-2.1,y0:1.05,y1:2.45},sL2:{a0:-9.6,a1:-8.4,y0:1.15,y1:2.4},sR1:{a0:-3.4,a1:-2.1,y0:1.05,y1:2.45},sR2:{a0:-7.1,a1:-6.3,y0:1.7,y1:2.5},sR3:{a0:-9.7,a1:-8.9,y0:1.7,y1:2.5},bdoor:{a0:-.62,a1:.62,y0:.17,y1:2.5,arch:true},bw:{a0:3.4,a1:4.5,y0:1.15,y1:2.4},
 eye1:{a:3.3,y:5.75,r:.92},eye2:{a:-2.6,y:6.62,r:.56},uL:{a0:-3.3,a1:-2.1,y0:4.15,y1:5.25},uR:{a0:-2.3,a1:-1.1,y0:4.15,y1:5.3},gR:{a:-3.7,y:8.3,r:.42},gL:{a:-4.6,y:8.5,r:.4},ub:{a0:-.55,a1:.55,y0:4.1,y1:5.2},ub2:{a0:-3.7,a1:-2.6,y0:4.2,y1:5.2}};
export const scarG=[[1.75,3.15],[1.45,2.65],[1.9,2.05],[1.5,1.4],[1.85,.75],[1.6,-.2]],scarU=[[1.72,3.3],[1.95,3.95],[1.5,4.6],[1.85,5.2],[1.62,5.75],[1.95,6.35],[1.75,7.4]];
const scarX=(y,L)=>{for(let i=0;i<L.length-1;i++)if((y-L[i][1])*(y-L[i+1][1])<=0)return mix(L[i][0],L[i+1][0],(y-L[i][1])/(L[i+1][1]-L[i][1]||1));return L[0][0]};
const TB=(a,b,w=.2,h=.2,c=oakD,o)=>beam(a,b,w,h,vary(c,.15),{wob:.014,...o});
export function shell(){
 part('SM_D_legit');setWarp(P.slump);seed(11);
 // ---- ground floor, outside
 const mort=(W,o)=>panel(W,{y0:-.2,top:()=>3.15,cell:.3,mat:'stone',d:-.13,...o});
 const fh=[H.door,H.winL,H.winR];
 mort(W.front,{a0:-5.4,a1:6,holes:fh,cell:.09,shade:(a,y)=>{const s=lineD([a,y],scarG);return lerpc([.12,.1,.13],[.34,.02,.05],sstep(.3,.06,s))}});
 const scA=scarG;stones(W.front,{a0:-5.4,a1:6,y0:-.2,y1:3.15,holes:[{...H.door,gap:.27},...fh.slice(1)],scar:scA,hs:[.24,.33],tint:(a,y)=>a>scarX(clamp(y,-.2,3.15),scA)?grey:purple});
 voussoirs(W.front,H.door,{tint:col('#8c7ba8'),out:.07,dep:.24});
 on(W.front,0,0,0,()=>{});
 // the scar in the stone: cord through iron eyelets, with something green behind it
 for(let i=0;i<scA.length-1;i++){const[A,B]=[scA[i],scA[i+1]],n=Math.round(Math.hypot(A[0]-B[0],A[1]-B[1])/.2);for(let k=0;k<n;k++){const t=(k+.5)/n,a=mix(A[0],B[0],t),y=mix(A[1],B[1],t);if(y<.02)continue;const dir=Math.atan2(B[1]-A[1],-(B[0]-A[0]))*180/Math.PI+90+rnd(-14,14);on(W.front,a,y,.03,()=>{P.stitch(.4,.021,vary(P.ropeD,.2),.05);for(const s of[-1,1])at([s*.2,0,0],[0,0,0],()=>ring('metal',.03,.011,col('#4b4a50'),{seg:12,sides:6}))},dir)}}
 for(const[a,y,l]of[[1.62,2.4,.35],[1.78,1.72,.5],[1.63,1.0,.42],[1.75,.55,.3]])drip(W.front,a,y,l,-.01,.022);
 const o0={y0:-.2,y1:3.15};
 mort(W.left,{a0:-10.8,a1:-.1,c:[.12,.11,.12],holes:[H.sL1,H.sL2]});stones(W.left,{a0:-10.68,a1:-.13,...o0,holes:[H.sL1,H.sL2],tint:()=>grey});
 mort(W.right,{a0:-10.8,a1:-.1,c:[.12,.1,.13],holes:[H.sR1,H.sR2,H.sR3]});const sc2=[[-5.2,3.15],[-4.9,2.3],[-5.35,1.4],[-5.0,.6],[-5.2,-.2]];stones(W.right,{a0:-10.68,a1:-.13,...o0,holes:[H.sR1,H.sR2,H.sR3],scar:sc2,tint:a=>a<-5.1?col('#94887c'):purple});
 for(let i=0;i<sc2.length-1;i++)sutures(W.right,[sc2[i],sc2[i+1]],{step:.2,len:.38,r:.019,c:P.ropeD,d:.03,h:.05,ok:(a,y)=>y>.05});
 mort(W.back,{a0:-5.4,a1:6,c:[.12,.11,.13],holes:[H.bdoor,H.bw]});stones(W.back,{a0:-5.4,a1:6,...o0,holes:[{...H.bdoor,gap:.27},H.bw],tint:a=>a>2.3?grey:col('#94887c')});voussoirs(W.back,H.bdoor,{tint:grey,out:.07,dep:.24});
 // openings through the walls
 for(const[w,h]of[[W.front,H.winL],[W.front,H.winR],[W.left,H.sL1],[W.left,H.sL2],[W.right,H.sR1],[W.right,H.sR2],[W.right,H.sR3],[W.back,H.bw]])reveal(w,h,.42,'stone',[.3,.27,.32],-.0);
 for(const[w,h]of[[W.front,H.door],[W.back,H.bdoor]])reveal(w,h,.42,'stone',[.3,.27,.32],-.0);
 leaded(W.front,H.winL,{panes:3,outer:.06});leaded(W.front,H.winR,{panes:2,outer:.06});for(const[w,h]of[[W.left,H.sL1],[W.left,H.sL2],[W.right,H.sR1],[W.back,H.bw]])leaded(w,h,{outer:.05});for(const h of[H.sR2,H.sR3])leaded(W.right,h,{panes:1,bars:true,outer:.05});
 // ---- upper floor, outside: the sewn skin
 seed(23);const TU=y=>y,topF=z=>z>=.6&&z<=6?rWing(z):Math.abs(z+2.6)<.95?rDorm(z):5.6;
 const jf={a0:-5.38,a1:5.98,y0:3.15,top:topF,kinks:[.6,.6001,3.3,-3.55,-3.5501,-2.6,-1.65,-1.6499],pal:skinPal};
 skin(W.jet,{...jf,holes:[H.eye1,H.eye2],scar:scarU,ok2:(a,y)=>!(a>-3.1&&a<.9&&y>3.7&&y<5.25)&&!(y>5.25&&y<5.6&&a<.7)&&!(y<3.4)});
 const topS=x=>rMain(x);
 skin(W.left,{a0:-10.78,a1:.38,y0:3.15,top:topS,kinks:[-5.2],pal:skinPal,holes:[H.uL,H.gL],cell:.07,ok2:(a,y)=>!(a>-7&&a<-5.6)&&Math.abs(y-5.55)>.2,d:-.02,scar:[[-8.6,3.2],[-8.1,4.3],[-8.7,5.3],[-7.9,6.3],[-8.1,7.4]]});
 skin(W.right,{a0:-10.78,a1:.38,y0:3.15,top:topS,kinks:[-5.2],pal:skinPal,holes:[H.uR,H.gR],cell:.07,ok2:(a,y)=>Math.abs(y-5.55)>.2,d:-.02,scar:[[-5.2,3.2],[-5.6,4.4],[-4.9,5.7],[-5.5,7.2],[-5.1,9.4],[-5.2,10.8]]});
 skin(W.back,{a0:-5.38,a1:5.98,y0:3.15,top:()=>5.6,pal:skinPal,holes:[H.ub,H.ub2],cell:.07,d:-.02});
 // dormer cheeks
 for(const[s,z]of[[1,-1.65],[-1,-3.55]])for(const o of[1,-1])surf('plaster',8,8,(u,v)=>{const x=mix(-.63,.4,u);return[x,mix(5.6+1.12*(.4-x)+(o>0?0:-.16),6.75,v),z+s*(o>0?.01:-.05)]},skinPal[2],{flip:s*o<0});
 // valley beams where the small roofs meet the big one, seen from inside
 for(const[a,b]of[[[-.6,6.7,-3.53],[-1.7,7.88,-2.6]],[[-.6,6.7,-1.67],[-1.7,7.88,-2.6]],[[.36,5.58,.62],[-3.2,9.56,3.3]],[[.36,5.58,5.98],[-3.2,9.56,3.3]]])beam(a,b,.13,.13,oakD,{seg:.5});
 for(const[w,h]of[[W.jet,H.eye1],[W.jet,H.eye2],[W.left,H.uL],[W.left,H.gL],[W.right,H.uR],[W.right,H.gR],[W.back,H.ub],[W.back,H.ub2]])reveal(w,h,.27,'plaster',[.42,.42,.4]);
 eye(W.jet,H.eye1,{turns:4,outer:.1});eye(W.jet,H.eye2,{turns:3,spin:-1,outer:.1});eye(W.right,H.gR,{turns:2.5});eye(W.left,H.gL,{turns:2.5});
 for(const[w,h]of[[W.left,H.uL],[W.right,H.uR],[W.back,H.ub],[W.back,H.ub2]])leaded(w,h,{outer:.04});
 timber();roofs();ground();upstairs();stairs();}
export const drip=(w,a,y,l,d,r=.02,k='green')=>on(w,a,y,d,()=>{const n=9,pts=[];for(let i=0;i<=n;i++)pts.push([noise(i*.5+a)*.012,-l*i/n,Math.sin(i/n*3)*.01]);const g=[];P.glowGeo(tg(pts,t=>r*(.75+.35*Math.sin(t*7+a))*(t>.88?1.5*Math.sqrt(Math.max(0,1-(t-.88)/.12)):1)*(t<.08?t/.08:1)),k,{mat:'glow'})});
const tg=(pts,rf)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(...p))),g=new T.TubeGeometry(c,14,1,7),p=g.attributes.position,q=c.getSpacedPoints(14);for(let i=0;i<=14;i++)for(let j=0;j<8;j++){const k=i*8+j,r=rf(i/14);p.setXYZ(k,q[i].x+(p.getX(k)-q[i].x)*r,q[i].y+(p.getY(k)-q[i].y)*r,q[i].z+(p.getZ(k)-q[i].z)*r)}return g};
export {tg as tubeG};
function timber(){seed(31);const F=.4,d=.03;
 // jetty: joist ends and the big sill beam, with the crooked corner
 for(let z=-5.1;z<5.95;z+=.62)TB([-.1,3.02,z+rnd(-.03,.03)],[.5+rnd(.05),3.02,z],.13,.17,oak);
 TB([F+.0,3.24,-5.55],[F+.0,3.24,1.55],.24,.26);TB([F+.0,3.24,1.95],[F+.0,3.24,6.12],.24,.26,oakR);
 at([F+.1,3.24,1.75],[0,0,0],()=>{for(const z of[-.13,-.02,.1])withM(new T.Matrix4().makeRotationY(Math.PI/2),()=>at([z,0,.045],[0,0,90+rnd(-9,9)],()=>P.stitch(.34,.02,P.ropeD,.05)))});
 const fx=F+.025;for(const z of[-5.28,5.88])TB([fx,3.36,z],[fx,5.5,z],.2,.16);
 TB([fx,5.5,-5.5],[fx,5.5,-3.62],.19,.16);TB([fx,5.5,-1.58],[fx,5.5,.75],.19,.16);
 TB([fx,3.36,1.12],[fx,6.3,1.06],.19,.15);TB([fx,3.36,-3.42],[fx,5.95,-3.46],.17,.15);
 TB([fx,4.55,-5.2],[fx,5.4,-4.55],.14,.12);TB([fx,3.4,-4.4],[fx,4.4,-5.15],.14,.12);
 TB([fx,3.4,5.0],[fx,4.6,5.8],.15,.12,oakR);TB([fx,7.35,1.95],[fx,7.35,4.6],.17,.14,oakR);TB([fx,7.42,3.3],[fx,9.3,3.3],.16,.13,oakR);
 // one broken post, splinted and bandaged
 TB([fx,3.36,4.72],[fx,4.55,4.86],.15,.13,oakR);for(const o of[-.11,.11])TB([fx+.05,3.75,4.76+o],[fx+.05,4.45,4.84+o],.045,.03,col('#a58b62'),{seg:1});for(let i=0;i<5;i++)on(W.jet,4.79+i*.008,3.86+i*.11,.06,()=>wrap(.17,.1,.085,rnd(-12,12)));
 // side and back frames
 for(const[w,s]of[[W.left,1],[W.right,-1]]){const z=w.pos+s*.005;for(const x of[-10.66,.27])TB([x,3.2,z],[x,5.6+rMain(x)-5.6,z],.2,.14);TB([-10.9,3.24,z],[.42,3.24,z],.2,.24);for(const[a,b]of s>0?[[-10.7,-7.0],[-5.55,.3]]:[[-10.7,.3]])TB([a,5.56,z],[b,5.56,z],.17,.2);for(const[a,b]of s>0?[[-8.9,-7.05],[-5.55,-1.5]]:[[-8.9,-1.5]])TB([a,7.6,z],[b,7.6,z],.15,.16);TB([-4.0,3.4,z],[-4.9,5.45,z],.13,.15);TB([-9.4,3.4,z],[-10.5,5.2,z],.13,.15);if(s<0)TB([-5.2,9.5,z],[-5.2,11.6,z],.14,.16);TB([-6.6,9.6,z],[-3.8,9.6,z],.14,.14)}
 {const x=-10.8;TB([x,3.24,-5.5],[x,3.24,6.1],.2,.24);TB([x,5.55,-5.5],[x,5.55,6.1],.18,.18);for(const z of[-5.28,-1.7,1.6,5.88])TB([x,3.3,z],[x,5.5,z],.18,.15);TB([x,3.4,2.1],[x,5.4,3.6],.15,.12);TB([x,3.4,-4.2],[x,5.4,-5.1],.15,.12)}
 // curved brackets under the jetty
 for(const z of[-5.2,1.15,5.8])at([0,3.1,z],[0,0,0],()=>tube('wood',[[.06,-.85,0],[.1,-.5,0],[.22,-.2,0],[.42,-.04,0]],.075,vary(oak,.1),{sides:6,curve:true,seg:8}));
}
export const wrap=(w,h,d,roll=0,c=col('#cfc6ae'))=>at([0,0,0],[0,0,roll],()=>geo('cloth',new T.CylinderGeometry(1,1,h,14,2,true).scale(w,1,d),vary(c,.1),{rough:.006,freq:14}));
// ---------------- roofs
const brainHole=[...Array(12)].map((_,i)=>{const t=i/12*6.28318,cx=-3.33,cz=-1.2,rx=1.02,rz=1.5,n=[Math.cos(t)/rx,Math.sin(t)/rz],l=Math.hypot(...n);const nx=n[0]/l,nz=n[1]/l,sup=Math.hypot(rx*nx,rz*nz);return p=>sup-((p[0]-cx)*nx+(p[1]-cz)*nz)});
export const inBrain=(x,z,g=0)=>((x+3.33)/(1.02+g))**2+((z+1.2)/(1.5+g))**2<1;
const wingCut=[p=>5.6+1.5*(p[1]-.6)-rMain(p[0]),p=>5.6+1.5*(6-p[1])-rMain(p[0]),p=>p[0]+4],dormCut=[p=>6.75+1.25*(p[1]+3.55)-rMain(p[0]),p=>6.75+1.25*(-1.65-p[1])-rMain(p[0]),p=>p[1]+3.55,p=>-1.65-p[1],p=>p[0]+2.6];
/** boards of one roof slope: plan rectangle, height fn, cut regions */
function deck(y,x0,x1,z0,z1,alongX,cuts,c,keep=[]){const lines=(a,b,s)=>{const n=Math.max(1,Math.round((b-a)/s));return[...Array(n+1)].map((_,i)=>mix(a,b,i/n))};const X=lines(x0,x1,alongX?.35:.17),Z=lines(z0,z1,alongX?.17:.35);const cc={};
 for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){let ps=[[[X[i],Z[j]],[X[i+1],Z[j]],[X[i+1],Z[j+1]],[X[i],Z[j+1]]]];for(const f of keep)ps=ps.map(p=>clip(p,f)).filter(p=>p.length);for(const h of cuts)ps=ps.flatMap(p=>cutOut(p,h));const row=alongX?j:i,k=cc[row]??=[vary(c,.22),rnd(9),rnd(9)];const e=.01,mx=(X[i]+X[i+1])/2,mz=(Z[j]+Z[j+1])/2,gx=(y(mx+e,mz)-y(mx-e,mz))/(2*e),gz=(y(mx,mz+e)-y(mx,mz-e))/(2*e),l=Math.hypot(gx,1,gz),n=[-gx/l,1/l,-gz/l];
  for(const p of ps)for(const s of[-1,1]){const h=s>0?.045*l:0,P=[],N=[],U=[],I=[];for(const q of p){P.push(q[0],y(q[0],q[1])+h,q[1]);N.push(n[0]*s,n[1]*s,n[2]*s);U.push(...(alongX?[q[1]*Math.hypot(1,gz)+k[1],q[0]+k[2]]:[q[0]*Math.hypot(1,gx)+k[1],q[1]+k[2]]))}for(let t=1;t<p.length-1;t++)I.push(0,t,t+1);const a=V(P[3]-P[0],P[4]-P[1],P[5]-P[2]),b=V(P[I[2]*3]-P[0],P[I[2]*3+1]-P[1],P[I[2]*3+2]-P[2]);if(a.cross(b).dot(V(N[0],N[1],N[2]))<0)for(let t=0;t<I.length;t+=3){const w=I[t+1];I[t+1]=I[t+2];I[t+2]=w}emit('wood',P,N,U,s>0?[.05,.045,.05]:k[0],I)}}}
/** shingles on one slope. eave = [a,yBottom] start, dir = plan direction going up, along = plan direction along the eave */
function shingles(o){const{org,up,al,len,run,slope,ok,tint,mat='slate',ex=.2,ws=[.17,.3],th=.016,tw=1.6}=o;const L=run*Math.hypot(1,slope),ang=Math.atan(slope),n=Math.ceil((L-ex*1.3)/ex);for(let r=0;r<n;r++){let a=-rnd(.15);while(a<len){const w=rnd(...ws),s=Math.min(r*ex+rnd(-.02,.02),L-.05),m=a+w/2;const hz=s*Math.cos(ang),hzc=(s+ex*.55)*Math.cos(ang),px=org[0]+up[0]*hz+al[0]*m,pz=org[2]+up[1]*hz+al[1]*m,cx=org[0]+up[0]*hzc+al[0]*m,cz=org[2]+up[1]*hzc+al[1]*m;a+=w;if(m<0||m>len||!ok(cx,cz,w))continue;const py=org[1]+hz*slope+.05/Math.cos(ang),lift=rnd()<.05?rnd(.03,.07):rnd(.0,.012);const lx=ex*1.55;
  const m4=new T.Matrix4(),U=V(up[0]*Math.cos(ang),Math.sin(ang),up[1]*Math.cos(ang)),A=V(al[0],0,al[1]),N=V().crossVectors(U,A);let S=A.clone();if(N.y<0){N.negate();S.negate()}m4.makeBasis(S,U,N);m4.setPosition(px,py,pz);const c=vary(tint(cx,cz,s),.2),g=.006;withM(m4,()=>at([0,0,0],[-(3.2+lift*60),0,rnd(-tw,tw)],()=>{const x=w/2-g,e=[rnd(-.018,.012),rnd(-.022,.004),rnd(-.018,.012)],T0=th*rnd(.8,1.5);const top=[[-x,e[0]],[0,e[1]],[x,e[2]],[x,lx],[-x,lx]];const P=[],N=[],U=[],I=[],[ua,ub]=uvo();for(const q of top){P.push(q[0],q[1],T0+.012);N.push(0,0,1);U.push(q[0]+ua,q[1]+ub)}I.push(0,1,4,1,3,4,1,2,3);for(const[i,j]of[[0,1],[1,2],[2,3],[4,0]]){const b=P.length/3,A=top[i],B=top[j],nx=B[1]-A[1],ny=-(B[0]-A[0]),l=Math.hypot(nx,ny);for(const[q,z]of[[A,T0+.012],[A,-.012],[B,-.012],[B,T0+.012]]){P.push(q[0],q[1],z);N.push(nx/l,ny/l,0);U.push(q[0]+ua+z,q[1]+ub+z)}I.push(b,b+1,b+2,b,b+2,b+3)}emit(mat,P,N,U,c,I)}))}}}
function roofs(){seed(41);const deckC=col('#5f4a42'),slate=(x,z,s)=>{const n=fbm(x*.55+3,z*.55,1);const b=lerpc(col('#6a5f96'),col('#4d5b86'),clamp(n+.5));return n>.24-s*.01?lerpc(b,[.13,.26,.03],clamp((n-.2)*4)*.8):rnd()<.06?col('#86688f'):b},wood=(x,z,s)=>{const n=fbm(x*.8,z*.8+5,2);return n>.3?lerpc(col('#7c5a4e'),[.14,.25,.03],clamp((n-.25)*4)):lerpc(col('#8a5c50'),col('#5f4a4e'),rnd())};
 const mF=(x,z)=>5.6+1.12*(.4-x),mB=(x,z)=>5.6+1.12*(x+10.8),wR=(x,z)=>5.6+1.5*(z-.6),wL=(x,z)=>5.6+1.5*(6-z),dR=(x,z)=>6.75+1.25*(z+3.55),dL=(x,z)=>6.75+1.25*(-1.65-z);const zA=-5.72,zB=6.3;
 const fl=p=>p[0]+5.2;
 deck(mF,-5.2,.78,zA,zB,false,[wingCut,dormCut,brainHole],deckC,[p=>.78-p[0]]);deck(mB,-11.15,-5.2,zA,zB,false,[],deckC);
 const aboveMain=(f,g=0)=>p=>f(p[0],p[1])-mF(p[0])+g;
 deck(wR,-3.4,.78,.3,3.3,true,[],deckC,[aboveMain(wR),]);deck(wL,-3.4,.78,3.3,6.3,true,[],deckC,[aboveMain(wL)]);
 deck(dR,-1.9,.72,-3.75,-2.6,true,[],deckC,[aboveMain(dR)]);deck(dL,-1.9,.72,-2.6,-1.45,true,[],deckC,[aboveMain(dL)]);
 const chim=(x,z)=>z>5.8&&x>-7&&x<-5.6;
 const okF=(x,z,w)=>!(z>.62&&z<5.98&&rWing(z)>mF(x)+.03)&&!(Math.abs(z+2.6)<1.1&&x>-1.7&&(6.75+1.25*(.95-Math.abs(z+2.6)))>mF(x)-.02)&&!inBrain(x,z,.02)&&!chim(x,z);
 shingles({org:[.78,mF(.78),zA],up:[-1,0],al:[0,1],len:zB-zA,run:5.98,slope:1.12,ok:okF,tint:slate});
 shingles({org:[-11.15,mB(-11.15),zA],up:[1,0],al:[0,1],len:zB-zA,run:5.95,slope:1.12,ok:(x,z)=>!chim(x,z),tint:slate});
 const okW=f=>(x,z)=>f(x,z)>mF(x)-.05;
 shingles({org:[.78,wR(0,.3),.3],up:[0,1],al:[-1,0],len:4.1,run:3,slope:1.5,ok:okW(wR),tint:wood,mat:'wood',ex:.22,ws:[.12,.24],th:.02,tw:3.5});shingles({org:[.78,wL(0,6.3),6.3],up:[0,-1],al:[-1,0],len:4.1,run:3,slope:1.5,ok:okW(wL),tint:wood,mat:'wood',ex:.22,ws:[.12,.24],th:.02,tw:3.5});
 shingles({org:[.72,dR(0,-3.75),-3.75],up:[0,1],al:[-1,0],len:2.4,run:1.15,slope:1.25,ok:okW(dR),tint:slate,ex:.17,ws:[.13,.22]});shingles({org:[.72,dL(0,-1.45),-1.45],up:[0,-1],al:[-1,0],len:2.4,run:1.15,slope:1.25,ok:okW(dL),tint:slate,ex:.17,ws:[.13,.22]});
 // ridge caps
 const cap=(A,B,c,mat,sz=.16)=>{const L=Math.hypot(B[0]-A[0],B[2]-A[2]),n=Math.round(L/.34),ang=Math.atan2(-(B[2]-A[2]),B[0]-A[0])*180/Math.PI;for(let i=0;i<n;i++){const t=(i+.5)/n;at([mix(A[0],B[0],t),mix(A[1],B[1],t)+rnd(.02),mix(A[2],B[2],t)],[0,ang+rnd(-3,3),rnd(-3,3)],()=>{for(const s of[-1,1])at([0,-.055,s*sz*.42],[s*48,0,0],()=>box(mat,L/n+.05,.028,sz*1.5,vary(c,.2),{bev:.008,seg:[2,1,1],rough:.004}))})}};
 cap([-5.2,11.99,zA-.05],[-5.2,11.99,zB+.05],col('#5a4f7c'),'slate',.27);cap([.8,9.76,3.3],[-3.2,9.76,3.3],col('#74504a'),'wood',.25);cap([.74,8.04,-2.6],[-1.75,8.04,-2.6],col('#5a4f7c'),'slate',.2);
 // barge boards and rafters' feet
 const bg=(A,B,c=oakD,w=.05,h=.24)=>beam(A,B,w,h,vary(c,.1),{wob:.012,seg:.3});
 bg([.8,wR(0,.22)-.03,.22],[.8,9.68,3.32],oakR);bg([.8,wL(0,6.38)-.03,6.38],[.8,9.68,3.28],oakR);bg([.74,dR(0,-3.8),-3.8],[.74,7.95,-2.58]);bg([.74,dL(0,-1.4),-1.4],[.74,7.95,-2.62]);
 for(const z of[zA-.03,zB+.03]){if(z<0)bg([.8,mF(.8)-.03,z],[-5.22,11.85,z]);else{bg([.8,mF(.8)-.03,z],[-5.22,11.85,z])}if(z<0)bg([-11.17,mB(-11.17)-.03,z],[-5.18,11.85,z]);else{bg([-11.17,mB(-11.17)-.03,z],[-7.02,mB(-7.02)-.03,z])}}
 for(let z=-5.3;z<6.2;z+=.75){if(!(z>.3)&&Math.abs(z+2.6)>1.2)TB([.72,mF(.72)-.07,z],[-.2,mF(-.2)-.07,z],.09,.13,oak,{seg:1});TB([-11.08,mB(-11.08)-.07,z],[-10.3,mB(-10.3)-.07,z],.09,.13,oak,{seg:1})}
 // rafters and ties seen from the open rooms
 for(let z=-4.7;z<6;z+=1.0){const cut=z>.5?(mF(-5.2),z>3.3?wL(0,z):wR(0,z)):0;const xe=cut?.4-(Math.max(cut,5.6)-5.6)/1.12:.1;const isB=Math.abs(z+1.2)<1.55,dz=Math.abs(z+2.6)<.95;const s=(a,b)=>TB([a,mF(a)-.09,z],[b,mF(b)-.09,z],.11,.15,oak,{seg:.7});if(isB){s(-5.1,-4.45);s(-2.2,dz?-1.55:Math.min(0,xe))}else s(-5.1,dz?-1.55:xe)}
 for(const x of[-2.9,-1.9,-.9,.05]){const zt=.6+(mF(x)-5.6)/1.5;for(const s of[0,1]){const z0=s?6-Math.max(0,(mF(x)-5.6)/1.5):zt;TB([x,(s?wL(0,z0):wR(0,z0))-.09,z0],[x,9.5,3.3+(s?.06:-.06)],.1,.13,oak,{seg:.7})}}
 for(const z of[-4.35])TB([-5.4,6.35,z],[-.1,6.15,z],.18,.22,oakD);for(const x of[-1.4,-4.2])TB([x,6.35,1.5],[x,6.4,5.75],.18,.2,oakD);
 // brain hole: the rim is a rolled, stitched edge of roof felt
 const rim=[];for(let i=0;i<40;i++){const t=i/40*6.28318,x=-3.33+Math.cos(t)*1.05,z=-1.2+Math.sin(t)*1.54;rim.push([x+noise(i*.7)*.02,mF(x)+.1+noise(i*.9,3)*.03,z])}tube('cloth',rim,t=>.09+.02*Math.sin(t*50),col('#7a4a50'),{sides:9,closed:true});
 for(let i=0;i<34;i++){const t=(i+.5)/34*6.28318,x=-3.33+Math.cos(t)*1.07,z=-1.2+Math.sin(t)*1.56,U=V(-1/1.501,1.12/1.501,0),N=V(1.12/1.501,1/1.501,0),R=V().addScaledVector(V(0,0,1),Math.sin(t)).addScaledVector(U,-Math.cos(t)).normalize(),B=V().crossVectors(N,R);withM(new T.Matrix4().makeBasis(R,B,N).setPosition(x+.12*N.x,mF(x)+.1,z),()=>at([0,0,.03],[0,0,rnd(-12,12)],()=>P.stitch(.42,.02,vary(P.ropeD,.2),.075)))}
}
// ---------------- inside, ground floor
const chk=(a,b,d=.04)=>[a,b];
export const wains=(w,{a0,a1,y0,y1=1.35,holes=[],s=.15,d=.012})=>{const n=Math.round((a1-a0)/s),m=Math.round((y1-y0)/s),sw=(a1-a0)/n;s=(y1-y0)/m;const hs=holes.filter(Boolean);panel(w,{a0,a1,y0,top:()=>y1,holes:hs,cell:.3,mat:'matte',c:[.09,.13,.12],d:.003});for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=a0+(i+.5)*sw,y=y0+(j+.5)*s;let p0=a-sw/2,p1=a+sw/2,q0=y-s/2,q1=y+s/2;for(const h of hs)if(h.a0<p1&&h.a1>p0&&h.y0<q1&&h.y1>q0){if(h.y0>q0+.02)q1=h.y0;else if(h.a0>p0+.02)p1=h.a0;else if(h.a1<p1-.02)p0=h.a1;else p1=p0}if(p1-p0<.02||q1-q0<.02)continue;const q=rnd();if(q<.008)continue;const band=j==m-2;let c=band?col('#1f8f8b'):lerpc(col('#cfe3da'),col('#a9c9bf'),rnd(.7));if(!band&&q<.03)c=col('#9a8f6e');if(!band&&q>.992)c=col('#7a2d3a');const mis=q<.045;on(w,(p0+p1)/2,(q0+q1)/2,d/2+.002,()=>at([0,0,mis?rnd(.008):0],[mis?rnd(-3,3):rnd(-.35,.35),mis?rnd(-3,3):rnd(-.35,.35),mis?rnd(-5,5):0],()=>tile(p1-p0-.006,q1-q0-.006,d,vary(c,.07))))}
 let runs=[[a0,a1]];for(const h of hs){if(h.y1<y1)continue;runs=runs.flatMap(([p,q])=>h.a1<=p||h.a0>=q?[[p,q]]:[[p,h.a0],[h.a1,q]].filter(r=>r[1]-r[0]>.03))}for(const[p,q]of runs)on(w,(p+q)/2,y1+.02,.02,()=>box('tile',q-p,.05,.045,col('#1b6f70'),{bev:.012,skip:'-z'}))};
const inRect=(h,a,y,p,q)=>a+p>h.a0+.01&&a-p<h.a1-.01&&y+q>h.y0+.01&&y-q<h.y1-.01;
const tile=(w,h,d,c)=>{const b=.007,x=w/2,y=h/2,z=d/2,P=[],N=[],U=[],I=[];const q=(v,n)=>{const o=P.length/3;for(const p of v){P.push(...p);N.push(...n);U.push(p[0],p[1])}I.push(o,o+1,o+2,o,o+2,o+3)},X=x-b,Y=y-b,k=.7071;q([[-X,-Y,z],[X,-Y,z],[X,Y,z],[-X,Y,z]],[0,0,1]);q([[-x,-y,z-b],[x,-y,z-b],[X,-Y,z],[-X,-Y,z]],[0,-k,k]);q([[-X,Y,z],[X,Y,z],[x,y,z-b],[-x,y,z-b]],[0,k,k]);q([[-x,-y,z-b],[-X,-Y,z],[-X,Y,z],[-x,y,z-b]],[-k,0,k]);q([[X,-Y,z],[x,-y,z-b],[x,y,z-b],[X,Y,z]],[k,0,k]);emit('tile',P,N,U,c,I)};
/** plaster above the tiles, quietly patched as well */
const inner=(w,{a0,a1,y0=1.35,y1=3.09,top,holes=[],kinks=[],amp=.012,cell=.1,st=true,size=1.5,pal=inPal,scar=null})=>skin(w,{a0,a1,y0,top:top??(()=>y1),holes,kinks,pal,amp,cell,size,stitch:st,step:.21,slen:.12,sr:.006,seamD:.72,clean:true,cord:col('#54706c'),dirt:false,scar});
const R1=(a0,a1,y0,y1)=>({a0,a1,y0,y1});
export const IH={con:R1(3.0,4.05,.17,2.3),war:R1(-7.0,-5.95,.17,2.3),sec:R1(-.62,.62,3.25,5.5),spa:{a0:-3.5,a1:-2.2,y0:3.25,y1:5.5,arch:true},mor:R1(-8.6,-7.6,3.25,5.35),rad:R1(-10.35,-9.4,3.25,5.35)};
function floorTiles(x0,x1,z0,z1,y,a,b,s=.3){const nx=Math.round((x1-x0)/s),nz=Math.round((z1-z0)/s),sx=(x1-x0)/nx,sz=(z1-z0)/nz;bx('matte',x0,x1,y-.06,y-.012,z0,z1,[.05,.06,.06],{bev:0,seg:[Math.ceil((x1-x0)/.4),1,Math.ceil((z1-z0)/.4)],skip:'-y'});for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const q=rnd();let c=vary((i+j)&1?a:b,.09);if(q<.02)c=vary(col('#8b8470'),.1);at([x0+(i+.5)*sx,y-.006,z0+(j+.5)*sz],[-90+rnd(-.3,.3),0,0],()=>at([0,0,0],[0,rnd(-.3,.3),0],()=>tile(sx-.007,sz-.007,.012,c)))}}
function doorTrim(w,h,c,t=.15){on(w,(h.a0+h.a1)/2,h.y0,0,()=>{const W=h.a1-h.a0,Hh=h.y1-h.y0;for(const z of[.012,-t-.012])for(const[a,b,p,q]of[[-W/2-.12,-W/2,0,Hh+.13],[W/2,W/2+.12,0,Hh+.13],[-W/2-.0,W/2+.0,Hh,Hh+.13]])bx('wood',a,b,p,q,z-.018,z+.018,vary(c,.1),{bev:.006,seg:[1,3,1]});for(const s of[-1,1])bx('wood',s*W/2-.012,s*W/2+.012,0,Hh,-t,0,c,{bev:0});bx('wood',-W/2,W/2,Hh-.012,Hh+.012,-t,0,c,{bev:0})})}
/** thin wall with two finished sides */
function partition(ax,pos,t,o,A,B){const w1=wall(ax,pos,1),w2=wall(ax,pos-t,-1);A(w1);B(w2)}
function ground(){seed(51);const F=D.F1,c1=col('#b9d3c9'),c2=col('#2b6d6e'),wb=wall('x',-.4,-1),lb=wall('z',5.6,-1),rb=wall('z',-5,1),bb=wall('x',-10.4,1);
 floorTiles(-4.8,-.4,-5,5.6,F,c1,c2);floorTiles(-10.4,-4.8,-1,2.3,F,c1,c2);floorTiles(-10.4,-4.95,2.45,5.6,F,col('#c4d6cf'),col('#a5c2b8'),.2);floorTiles(-10.4,-4.95,-5,-1.15,F,col('#9fb0a4'),col('#7f968b'),.3);floorTiles(-4.95,-4.8,3.0,4.05,F,c2,c2,.15);floorTiles(-7.0,-5.95,-1.15,-1,F,c2,c2,.15);
 const wall1=(w,a0,a1,holes,o={})=>{wains(w,{a0,a1,y0:F,holes});inner(w,{a0,a1,holes,...o})};
 wall1(wb,-5,5.6,[H.door,H.winL,H.winR]);wall1(lb,-4.8,-.4,[H.sL1]);wall1(rb,-4.8,-.4,[H.sR1]);
 // back wall of the waiting room, open in the middle
 const xw=wall('x',-4.8,1),xb=wall('x',-4.95,-1);wall1(xw,-5,-1,[],{});wall1(xw,2.3,5.6,[IH.con]);wall1(xb,-5,-1.15,[]);wall1(xb,2.45,5.6,[IH.con]);
 for(const[z0,z1]of[[-1.15,-1],[2.3,2.45]]){bx('wood',-4.98,-4.77,F,2.95,z0-.02,z1+.02,oak,{bev:.02,seg:[1,8,1],rough:.006})}
 beam([-4.875,2.84,-1.1],[-4.875,2.84,2.4],.24,.26,oakD,{wob:.012});for(const[z,s]of[[-1,1],[2.3,-1]])tube('wood',[[-4.875,2.05,z+s*.03],[-4.875,2.4,z+s*.1],[-4.875,2.65,z+s*.3],[-4.875,2.75,z+s*.5]],.07,oak,{sides:6,curve:true,seg:8});
 // corridor walls
 const cz=wall('z',-1,1),czb=wall('z',-1.15,-1),kz=wall('z',2.3,-1),kzb=wall('z',2.45,1);wall1(cz,-10.4,-4.95,[IH.war]);wall1(czb,-10.4,-4.95,[IH.war]);inner(kz,{a0:-10.4,a1:-4.95,y0:F,y1:3.2,st:true});wall1(kzb,-10.4,-4.95,[],{scar:[[-6.3,1.4],[-6.8,1.9],[-6.2,2.4],[-6.6,2.95]],amp:.022,cell:.07});
 wall1(bb,-5,-1.15,[]);wall1(bb,-1,2.3,[H.bdoor]);wall1(bb,2.45,5.6,[H.bw]);wall1(lb,-10.4,-4.95,[H.sL2]);wall1(rb,-10.4,-4.95,[H.sR2,H.sR3]);
 voussoirs(wb,H.door,{tint:col('#8f9d97'),w:.17,out:.03,dep:.1});voussoirs(bb,H.bdoor,{tint:col('#8f9d97'),w:.17,out:.03,dep:.1});doorTrim(xw,IH.con,oakR);doorTrim(cz,IH.war,oakR);
 // ceiling: boards on joists, with the stair well left open
 for(let x=-10.3;x<-.4;x+=.7){const over=x>-9.08&&x<-5.75;TB([x,3.0,-5.05],[x,3.0,over?.98:5.65],.13,.17,oak,{seg:.8});if(over)TB([x,3.0,2.32],[x,3.0,5.65],.13,.17,oak,{seg:.8})}
 boards(3.09,-10.45,.15,-5.1,5.7,true,oakR);
 const cb=(...v)=>colBox(...v);cb(-10.8,0,-.2,F,-5.4,6);cb(-.4,0,0,3.1,-5.4,-.68);cb(-.4,0,0,3.1,.68,6);cb(-.4,0,2.62,3.1,-.7,.7);cb(-10.8,-10.4,0,3.1,-5.4,-.62);cb(-10.8,-10.4,0,3.1,.62,6);cb(-10.8,-10.4,2.5,3.1,-.7,.7);cb(-10.8,0,0,5.6,5.6,6);cb(-10.8,0,0,5.6,-5.4,-5);cb(-4.95,-4.8,0,3.1,-5,-1);cb(-4.95,-4.8,0,3.1,2.3,3.0);cb(-4.95,-4.8,0,3.1,4.05,5.6);cb(-4.95,-4.8,2.3,3.1,3,4.05);cb(-10.4,-7,0,3.1,-1.15,-1);cb(-5.95,-4.8,0,3.1,-1.15,-1);cb(-7,-5.95,2.3,3.1,-1.15,-1);cb(-10.4,-4.8,0,3.2,2.3,2.45);
 cb(-10.5,-9.08,2.95,3.25,-5.1,5.7);cb(-5.75,.15,2.95,3.25,-5.1,5.7);cb(-9.08,-5.75,2.95,3.25,-5.1,1);cb(-9.08,-5.75,2.95,3.25,2.3,5.7);
}
/** floor boards along z (top) or a board ceiling (seen from below) */
function boards(y,x0,x1,z0,z1,down,c){for(let x=x0,i=0;x<x1-.02;i++){const w=Math.min(rnd(.16,.27),x1-x);let z=z0-(i%3)*.7;while(z<z1){const l=rnd(1.8,3.2),a=Math.max(z,z0),b=Math.min(z+l,z1);z+=l;if(b-a<.05)continue;let seg=[[a,b]];if(x+w/2>-9.08&&x+w/2<-5.75)seg=seg.flatMap(([p,q])=>[[p,Math.min(q,1)],[Math.max(p,2.3),q]].filter(r=>r[1]-r[0]>.03));for(const[p,q]of seg)at([x+w/2,y+rnd(.004),(p+q)/2],[0,0,0],()=>box('wood',w-.007,.03,q-p-.005,vary(c,.18),{bev:.005,seg:[1,1,Math.max(1,Math.round((q-p)/.7))],skip:down?'+y':'-y',grain:2}))}x+=w}}
function upstairs(){seed(61);const F=D.F2;for(const[x0,x1,z0,z1]of[[-10.6,-9.07,-5.2,5.8],[-5.76,.2,-5.2,5.8],[-9.07,-5.76,-5.2,.98],[-9.07,-5.76,2.32,5.8]])bx('matte',x0,x1,3.13,3.16,z0,z1,[.012,.009,.009],{bev:0});/* nobody looks through the gaps to the room below */boards(F-.015,-10.5,.15,-5.1,5.7,false,col('#8d6a56'));
 bx('wood',-9.12,-9.06,2.92,F-.0,.95,2.35,oak,{bev:.006,seg:[1,1,4]});bx('wood',-5.78,-5.72,2.92,F-.0,.95,2.35,oak,{bev:.006,seg:[1,1,4]});for(const z of[.97,2.33])bx('wood',-9.058,-5.782,2.92,F-.002,z-.03,z+.03,oak,{bev:.006,seg:[8,1,1]});
 const fb=wall('x',.15,-1),lb=wall('z',5.7,-1),rb=wall('z',-5.1,1),bb=wall('x',-10.5,1),up=['#b8c9c0','#a7bab4','#c3c4b2','#a9afb5'].map(h=>col(h,.85)),B={y0:F,cell:.1,pal:up,amp:.018};
 const tf=z=>z>=.6&&z<=6?rWing(z):Math.abs(z+2.6)<.95?rDorm(z):5.88;
 inner(fb,{...B,a0:-5.1,a1:1.35,top:z=>Math.min(tf(z),z>.6?rWing(z):99),kinks:[.6,.6001,-3.55,-3.5501,-2.6,-1.65,-1.6499,.787],holes:[H.eye2]});inner(fb,{...B,a0:1.5,a1:5.7,top:tf,kinks:[3.3,5.813],holes:[H.eye1]});
 const tm=x=>rMain(x);inner(lb,{...B,a0:-5.5,a1:.15,top:tm,holes:[H.uL,H.gL]});inner(rb,{...B,a0:-5.5,a1:.15,top:tm,holes:[H.uR,H.gR]});
 inner(lb,{...B,a0:-10.5,a1:-5.65,y1:5.5});inner(rb,{...B,a0:-10.5,a1:-5.65,y1:5.5});inner(bb,{...B,a0:-5.1,a1:-1.15,y1:5.5,holes:[H.ub2]});inner(bb,{...B,a0:-1,a1:2.3,y1:5.5,holes:[H.ub]});inner(bb,{...B,a0:2.45,a1:5.7,y1:5.5});
 const w1=wall('x',-5.5,1),w1b=wall('x',-5.65,-1),tw=z=>rMain(-5.5);inner(w1,{...B,a0:-5.1,a1:1.35,top:tw,holes:[IH.sec],size:1.8,cell:.12});inner(w1,{...B,a0:1.5,a1:5.7,top:tw,size:1.8,cell:.12});inner(w1b,{...B,a0:-5.1,a1:-1.15,y1:5.5});inner(w1b,{...B,a0:-1,a1:2.3,y1:5.5,holes:[IH.sec]});inner(w1b,{...B,a0:2.45,a1:5.7,y1:5.5});
 const p=wall('z',1.35,-1),q=wall('z',1.5,1),tp=x=>Math.max(rMain(x),rWing(1.42)),pk=[.4-(rWing(1.42)-5.6)/1.12];inner(p,{...B,a0:-5.5,a1:.15,top:tp,kinks:pk,holes:[IH.spa],size:1.7});inner(q,{...B,a0:-5.5,a1:.15,top:tp,kinks:pk,holes:[IH.spa],size:1.7});
 reveal(p,IH.spa,.15,'wood',oakR);for(const[w,s]of[[p,1],[q,1]])archTrim(w,IH.spa);
 const m=wall('z',-1,1),mb=wall('z',-1.15,-1),r=wall('z',2.3,-1),rr=wall('z',2.45,1);inner(m,{...B,a0:-10.5,a1:-5.65,y1:5.5,holes:[IH.mor]});inner(mb,{...B,a0:-10.5,a1:-5.65,y1:5.5,holes:[IH.mor]});inner(r,{...B,a0:-10.5,a1:-5.65,y0:F,y1:5.5,holes:[IH.rad]});inner(rr,{...B,a0:-10.5,a1:-5.65,y1:5.5,holes:[IH.rad]});
 panel(r,{a0:-9.08,a1:-5.75,y0:2.93,top:()=>F,cell:.2,mat:'wood',c:oak,d:.002});
 doorTrim(m,IH.mor,oakR);doorTrim(r,IH.rad,oakR);doorTrim(w1,IH.sec,oakR);
 for(const[w,h]of[[lb,H.uL],[rb,H.uR],[bb,H.ub],[bb,H.ub2]])on(w,(h.a0+h.a1)/2,h.y0,.014,()=>{const a=(h.a1-h.a0)/2,t=h.y1-h.y0;for(const s of[-1,1])bx('wood',s<0?-a-.1:a-.012,s<0?-a+.012:a+.1,-.02,t+.02,-.03,.022,vary(oakR,.12),{bev:.006,seg:[1,3,1]});bx('wood',-a-.13,a+.13,t-.012,t+.1,-.03,.028,vary(oakR,.12),{bev:.006,seg:[4,1,1]});bx('wood',-a-.13,a+.13,-.09,.012,-.03,.05,vary(oakR,.12),{bev:.008,seg:[4,1,1]})});
 // skirting
 const sk=(w,a0,a1)=>on(w,(a0+a1)/2,F+.07,.015,()=>box('wood',a1-a0,.14,.03,oakD,{bev:.008,skip:'-z',seg:[Math.ceil((a1-a0)/.5),1,1]}));sk(fb,-5.1,1.35);sk(fb,1.5,5.7);sk(lb,-5.5,.15);sk(rb,-5.5,.15);sk(lb,-10.5,-5.65);sk(rb,-10.5,-5.65);sk(bb,-5.1,-1.15);sk(bb,-1,2.3);sk(bb,2.45,5.7);sk(w1,-5.1,-.75);sk(w1,.75,1.35);sk(w1,1.5,5.7);sk(p,-5.5,-3.62);sk(p,-2.08,.15);sk(q,-5.5,-3.62);sk(q,-2.08,.15);sk(m,-10.5,-8.72);sk(m,-7.48,-5.65);sk(mb,-10.5,-8.72);sk(mb,-7.48,-5.65);sk(rr,-9.28,-5.65);sk(w1b,-5.1,-1.15);sk(w1b,2.45,5.7);
 // ceilings of the back rooms
 for(let x=-10.45,i=0;x<-5.66;i++){let w=rnd(.18,.28);if(x+w>-5.74)w=-5.65-x;for(const[z0,z1]of[[-5.1,-1.15],[-1,2.3],[2.45,5.7]])bx('wood',x,x+w-.006,5.5,5.53,z0,z1,vary(oakR,.18),{bev:.004,seg:[1,1,5],skip:'+y',grain:2});x+=w}
 for(const x of[-10,-8.6,-7.2,-5.9])TB([x,5.43,-5.1],[x,5.43,5.7],.15,.17,oakD,{seg:.8});
 const cb=(...v)=>colBox(...v);cb(.15,.4,3.1,7,-5.4,6);cb(-10.8,-10.5,3.1,5.6,-5.4,6);cb(-5.65,-5.5,F,6,-5.1,-.62);cb(-5.65,-5.5,F,6,.62,5.7);cb(-5.65,-5.5,5.5,6,-.62,.62);cb(-5.5,-3.5,F,6,1.35,1.5);cb(-2.2,.15,F,6,1.35,1.5);cb(-10.5,-8.6,F,5.5,-1.15,-1);cb(-7.6,-5.65,F,5.5,-1.15,-1);cb(-9.4,-5.65,F,5.5,2.3,2.45);cb(-10.5,-10.35,F,5.5,2.3,2.45);cb(-10.5,-5.65,5.5,5.6,-5.1,5.7);
}
const archTrim=(w,h)=>{const r=(h.a1-h.a0)/2,cy=h.y1-r,m=(h.a0+h.a1)/2,pts=[];pts.push(pt(w,h.a0-.05,h.y0,.02));for(let i=0;i<=14;i++){const a=Math.PI*(1-i/14);pts.push(pt(w,m+Math.cos(a)*(r+.05),cy+Math.sin(a)*(r+.05),.03))}pts.push(pt(w,h.a1+.05,h.y0,.02));tube('wood',pts,.095,oakR,{sides:6})};
function stairs(){seed(71);const F=D.F1,n=18,rh=(D.F2-F)/n,tr=.24,xs=-5.0,z0=1.06,z1=2.24;
 for(let i=0;i<n;i++){const x=xs-i*tr,y=F+(i+1)*rh;if(i<n-1){bx('wood',x-tr-.02,x+.025,y-.04,y,z0,z1,vary(oakR,.14),{bev:.01,seg:[1,1,5],rough:.004,grain:2});}bx('wood',x-.022,x,y-rh-.0,y-.04,z0+.02,z1-.02,vary(oak,.12),{bev:.003,grain:2,seg:[1,1,5]})}
 const L=(z,o=0)=>[[xs+.06,F+.02+o,z],[xs-(n-1)*tr-.02,D.F2-rh+.02+o,z]];
 for(const z of[1.03])beam(...L(z,.08),.05,.3,oakD,{wob:.004});
 // boarded side under the stairs
 for(let x=xs-.05;x>-9.05;x-=.19){const top=F+(xs-x)/tr*rh-.03;if(top-F>.05)bx('wood',x-.185,x,F,Math.min(top,2.95),1.045,1.075,vary(oakR,.16),{bev:.005,seg:[1,Math.ceil(top/.4),1]})}
 // hand rail: turned balusters like leg bones
 const bone=(h,c=col('#c9bfa5'))=>lathe('matte',[[.001,0],[.026,.004],[.032,.03],[.022,.06],[.013,.1],[.011,h*.5],[.014,h-.1],[.024,h-.055],[.03,h-.025],[.02,h],[.001,h]],vary(c,.1),{seg:8});
 for(let i=0;i<n-1;i++){const x=xs-(i+.5)*tr,y=F+(i+1)*rh;at([x,y,1.1],[0,0,0],()=>bone(.86))}
 beam([xs+.08,F+1.0,1.1],[xs-(n-1)*tr-.05,D.F2+.93,1.1],.07,.08,oakR,{wob:.004,ch:.3});
 const post=(x,y,z,h=1.12)=>at([x,y,z],[0,0,0],()=>{bx('wood',-.055,.055,0,h,-.055,.055,oakD,{bev:.012,seg:[1,4,1]});at([0,h+.055,0],[0,0,0],()=>skull(.085))});
 post(xs+.1,F,1.1);post(-9.12,D.F2,1.04);post(-5.72,D.F2,1.04,1.05);
 for(let x=-9.0;x<-5.8;x+=.21)at([x,D.F2,1.04],[0,0,0],()=>bone(.9));beam([-9.12,D.F2+.94,1.04],[-5.72,D.F2+.94,1.04],.07,.08,oakR,{wob:.004,ch:.3});
 colRamp(xs+.12,F,xs-(n-1)*tr-.06,D.F2,1.0,2.3);colBox(-9.12,-5.72,D.F2,D.F2+1,1.0,1.08);colBox(-5.78,-5.65,D.F2,D.F2+1,1.0,2.3);
 for(let z=1.25;z<2.25;z+=.21)at([-5.72,D.F2,z],[0,0,0],()=>bone(.9));beam([-5.72,D.F2+.94,1.04],[-5.72,D.F2+.94,2.3],.07,.08,oakR,{wob:.004,ch:.3});
}

let skullF=null;export const setSkull=f=>{skullF=f};export const skull=(r,c2)=>skullF?skullF(r):skull0(r,c2);const skull0=(r,c=col('#d2c8ab'))=>{ball('matte',r,c,{s:[1,.95,1.12],seg:[18,14],shade:(x,y,z)=>{const e=Math.min(Math.hypot(x-r*.36,y+r*.08,z-r*.95),Math.hypot(x+r*.36,y+r*.08,z-r*.95));return e<r*.3?.05:Math.hypot(x,y+r*.42,z-r*1.0)<r*.13?.08:1}});at([0,-r*.72,r*.5],[0,0,0],()=>{box('matte',r*.95,r*.42,r*.8,c,{bev:r*.15,seg:[2,1,1]});for(let i=-2;i<=2;i++)at([i*r*.17,r*.05,r*.41],[0,0,0],()=>box('matte',r*.14,r*.26,r*.05,vary(col('#e0d5b0'),.1),{bev:r*.03}))})};
