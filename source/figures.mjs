// What sculptview.mjs draws: [name, draw function, camera direction [x,y,z,zoom]]
import * as B from './bodies.mjs';import {brainM} from './sculpt.mjs';
export const items=[['skeleton',()=>B.skeleton(.47),[.5,.15,1]],['gary',()=>B.gary(),[.3,.1,1]],['gary head',()=>B.garyHead(),[.35,.05,1]],['patient',()=>B.project(),[.35,.2,1]],['skull',()=>B.skullB(.2),[.4,.1,1]],['lead coat',()=>B.leadCoat(),[.3,.1,1]],['turtleneck',()=>B.turtleneck(),[.3,.1,1]],['brain',()=>brainM(1.55,14000,1.15),[1,.6,.4]]];
