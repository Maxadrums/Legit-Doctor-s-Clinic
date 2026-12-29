// Every printed thing in the clinic lives on one 2048 px sheet. Run `node atlas.mjs` to redraw it (needs a Chromium, see README).
const paper='background:radial-gradient(ellipse at 40% 35%,#efe6cb,#d9caa2 75%,#b39c6c)',mint='background:radial-gradient(ellipse at 50% 40%,#dcefe6,#b9d8cc 80%,#8db3a6)',dark='background:#12201f;color:#bff5ea',wood='background:#1a1117;color:#7df5e4',red='#8a1c12';
const T=(s,t,x='')=>`<div style="font-size:${s}px;${x}">${t}</div>`;
const sign=(t,sub='')=>`${T(t.length>13?50:62,t,'letter-spacing:1px')}${sub?T(25,sub,'opacity:.85;margin-top:2px'):''}`;
const diploma=(a,b,c,seal)=>`<div style="border:3px double #3b5a86;position:absolute;inset:12px"></div>${T(19,a)}${T(31,b,'color:'+red+';margin:9px 0')}${T(16,c,'padding:0 34px')}<div style="position:absolute;right:28px;bottom:24px;width:52px;height:52px;border-radius:50%;background:${red};color:#f5d9b0;font-size:12px;display:flex;align-items:center;justify-content:center;transform:rotate(-14deg)">${seal}</div><div style="position:absolute;left:34px;bottom:30px;font-size:22px;font-family:cursive;transform:rotate(-6deg);color:#234">Diktor V. M.</div>`;
const body=`<svg viewBox="0 0 200 340" width="250" style="margin-top:4px"><g fill="none" stroke="#3a2c22" stroke-width="3" stroke-linecap="round"><circle cx="100" cy="42" r="26"/><path d="M80 30q20-24 40 0M100 68v22M62 96q38-14 76 0l-8 92h-60zM62 98l-34 62 12 34M138 98l34 62-6 38M78 188l-8 124h-18M122 188l8 124h20"/><path d="M84 116q16-14 32 0t-6 34q-20 12-28-6zM88 160q14 12 26 0"/><path d="M70 78l60 6M78 74l2 12M92 75l2 12M106 77l2 12M120 79l2 11M40 176l10-6" stroke="${red}"/></g><circle cx="92" cy="40" r="4" fill="#26479c"/><circle cx="110" cy="40" r="6" fill="#26479c"/></svg>`;
const jar=t=>T(t.length>13?21:t.length>8?31:40,t);
// name:[x,y,w,h,style,html]
export const cells={
 anatomy:[0,0,440,600,mint+';color:#2a1c18',T(30,'ANATOMY')+T(17,'(approximate)')+body+`<div style="position:absolute;left:20px;top:92px;font-size:16px;text-align:left">THINKING LUMP<br>(optional)</div><div style="position:absolute;right:16px;top:206px;font-size:16px;text-align:right">THE<br>WET PART</div><div style="position:absolute;left:16px;top:310px;font-size:16px;text-align:left">GRABBER</div><div style="position:absolute;right:14px;top:360px;font-size:16px;text-align:right">OTHER<br>GRABBER</div><div style="position:absolute;left:18px;top:430px;font-size:16px;text-align:left">WALKER,<br>LEFT</div><div style="position:absolute;right:16px;top:455px;font-size:16px;text-align:right">WALKER,<br>ALSO LEFT</div>`],
 eyechart:[440,0,320,600,'background:#e9efe8;color:#111',T(150,'L','line-height:1.1')+T(88,'E G')+T(58,'I T D O')+T(38,'C T O R I S')+T(25,'W E A R &nbsp;O N &nbsp;M Y')+T(17,'mothers &nbsp;(there &nbsp;were &nbsp;several)')+T(11,'if you can read this please return the eyes','margin-top:12px')],
 prices:[760,0,440,600,paper+';color:#2a1c18;justify-content:flex-start;padding-top:22px',T(38,'PRICE LIST','color:'+red)+`<div style="font-size:21px;line-height:1.62;text-align:left;padding:8px 30px;width:100%;box-sizing:border-box">Arm ......... an arm<br>Leg ......... a leg<br>Arm &amp; leg ... ask<br>Checkup ..... 3 coins<br>Checkdown ... 4 coins<br>Second opinion<br>&nbsp;&nbsp;(upstairs) . free<br>Anaesthetic . extra<br>Quiet ....... extra<br>Refunds ..... HA</div>`+T(18,'BUY ONE LIMB, GET ONE LIMB','color:'+red)],
 hands:[1200,0,440,300,mint+';color:#17403c',T(27,'STAFF MUST')+T(60,'WASH HANDS')+T(27,'before putting them back on')],
 serving:[1640,0,400,300,'background:#0c1514;color:#8ffbe8',T(38,'NOW SERVING')+T(150,'3','line-height:1')+T(20,'please remain alive')],
 anaes:[1200,300,440,300,paper+';color:#2a1c18',T(26,'ANAESTHETIC')+T(22,'1. Small hammer<br>2. Medium hammer<br>3. Lullaby (Tuesdays)','line-height:1.6;margin:12px 0;text-align:left')+T(16,'choose ONE')],
 ticket:[1640,300,200,300,'background:#e8c8bd;color:#5a1610',T(20,'YOUR<br>NUMBER')+T(58,'4,812')+T(15,'thank you for<br>your patients')],
 dial:[1840,300,200,200,'background:#e8e2c8;color:#2a1c18;border-radius:50%',`<div style="font-size:15px;line-height:2.1">YES<br>CUT IT OFF<br>PUT IT BACK<br>WALK IT OFF<br>ASK HIM</div>`],
 clock:[1840,500,200,200,'background:#dfe8dd;color:#15201f;border-radius:50%',[...Array(12)].map((_,i)=>{const a=(i+1)*Math.PI/6;return`<div style="position:absolute;left:${100+Math.sin(a)*74-15}px;top:${100-Math.cos(a)*74-13}px;width:30px;font-size:22px">${i+1==4?'5':i+1}</div>`}).join('')],
 dip1:[0,600,460,320,paper+';color:#22303f',diploma('THE UNIVERSITY OF DEFINITELY','MEDICINE','hereby confirms that Diktor Van Mondostein was seen near the building','REAL')],
 dip2:[460,600,460,320,paper+';color:#22303f',diploma('POSTAL COLLEGE OF SURGERY','LESSON 1 OF 12','lessons 2 to 12 were lost in the mail. We trust you got the idea','A+ ish')],
 dip3:[920,600,460,320,paper+';color:#22303f',diploma('VILLAGE FAIR, 3RD PRIZE','NEATEST STITCHING','in the category Cushions and Small Quilts','3rd')],
 loyalty:[1380,600,460,320,'background:#e6d8b0;color:#3a1510',T(32,'LOYALTY CARD')+`<div style="font-size:52px;letter-spacing:8px;line-height:1.05;margin:8px">✕✕✕✕✕<br>✕✕✕✕○</div>`+T(21,'10th limb free')],
 manual:[0,920,440,600,'background:#e9e6da;color:#1c1c1c',T(54,'MÅN')+`<svg viewBox="0 0 220 220" width="300"><g fill="none" stroke="#111" stroke-width="3"><circle cx="50" cy="40" r="18"/><rect x="28" y="68" width="44" height="66" rx="10"/><path d="M96 60h14v66h-14zM126 60h14v66h-14zM156 60h16v76h-16zM186 60h16v76h-16zM96 150h16v56h-16z"/><path d="M40 160l24 24M64 160l-24 24" stroke="${red}"/></g><g font-size="13"><text x="90" y="50">2x</text><text x="156" y="50">2x</text><text x="122" y="184">1x ???</text></g></svg>`+T(20,'Tools needed: needle, thread,<br>a dark and stormy night')+T(15,'Leftover parts are normal.','margin-top:14px')],
 visiting:[440,920,440,300,mint+';color:#17403c',T(34,'PRIVATE WARD')+T(23,'Visiting hours: no.<br>Leaving hours: also no.','line-height:1.6;margin-top:10px')],
 cagerate:[440,1220,440,300,paper+';color:#2a1c18',T(25,'ROOMS')+T(21,'Private ....... one cage<br>Semi-private .. thin cage<br>Sea view ...... imagine it','line-height:1.7;text-align:left;margin-top:8px')],
 xray:[880,920,440,300,mint+';color:#17403c',T(28,'RADIOLOGY')+T(20,'Patient: a very good girl<br>Complaint: squeaks when walking<br>Swallowed: see plate','line-height:1.6;margin-top:10px')],
 xray2:[880,1220,440,300,paper+';color:#2a1c18',T(24,'HOLD STILL')+T(20,'If you can see your own bones<br>the machine is working.<br>If you glow, tip the doctor.','line-height:1.6;margin-top:10px')],
 chart1:[1320,920,230,300,'background:#e9e6da;color:#222',T(20,'PATIENT: Gary')+T(17,'Complaint: yes<br>Arms: 3<br>Legs: later<br>Mood: loose','line-height:1.6;text-align:left;margin-top:8px')],
 chart2:[1550,920,230,300,'background:#e9e6da;color:#222',T(20,'PATIENT: Gary')+T(17,'(the rest of him)<br>Progress: some<br>Do not let him<br>meet Gary','line-height:1.6;text-align:left;margin-top:8px')],
 chart3:[1780,920,230,300,'background:#e9e6da;color:#222',T(20,'FORM 1')+T(16,'I agree to<br>whatever that was.<br><br>Sign: X<br>Witness: also X','line-height:1.5;text-align:left;margin-top:8px')],
 plushie:[1320,1220,460,300,mint+';color:#17403c',T(27,'COMPLAINTS')+T(20,'Please speak clearly<br>into the incinerator','line-height:1.6;margin-top:8px')],
 getwell:[1780,1220,260,300,'background:#ddd8c8;color:#26479c',`<div style="font-family:cursive;transform:rotate(-7deg);font-size:27px;line-height:1.35">Get well<br>soon, chimney!<br><span style="color:${red}">Dum Dum ♥</span><br><span style="color:#3a7a2a">B. Inger</span></div>`],
 s_adm:[0,1520,460,130,dark,sign('ADMISSIONS')],
 s_dis:[460,1520,460,130,dark,sign('DISCHARGED','mind the step, and the graves')],
 s_con:[920,1520,460,130,dark,sign('CONSULTING','he will see all of you, eventually')],
 s_war:[1380,1520,460,130,dark,sign('PRIVATE WARD')],
 s_rad:[0,1650,460,130,dark,sign('RADIOLOGY','bones only')],
 s_mor:[460,1650,460,130,dark,sign('MORGUE','and staff bedroom')],
 s_spa:[920,1650,460,130,dark,sign('SPARE PARTS')],
 s_sec:[1380,1650,460,130,dark,sign('SECOND OPINION')],
 s_up:[0,1780,460,130,dark,sign('SECOND OPINIONS','upstairs. mind the drip')],
 s_rec:[460,1780,460,130,dark,sign('RECEPTION','ring once. he is already behind you')],
 s_rcd:[920,1780,460,130,'background:#1c1411;color:#ffb36b',sign('MEDICAL RECORDS')],
 stone1:[1380,1780,220,130,'background:#4b4653;color:#e9dfc6',T(40,'YOUR<br>NAME HERE')],
 stone2:[1600,1780,220,130,'background:#4b4653;color:#e9dfc6',T(58,'OOPS')],
 stone3:[1820,1780,220,130,'background:#4b4653;color:#e9dfc6',T(30,'HE SIGNED<br>THE FORM')],
 b_water:[0,1910,230,66,paper+';color:'+red,jar('PROBABLY WATER')],
 b_slime:[230,1910,230,66,paper+';color:'+red,jar('NOT SLIME')],
 b_soup:[460,1910,230,66,paper+';color:'+red,jar('SOUP?')],
 j_teeth:[690,1910,230,66,paper+';color:#2a1c18',jar('TEETH, MIXED')],
 j_gary:[920,1910,230,66,paper+';color:#2a1c18',jar('GARY')],
 j_ideas:[1150,1910,230,66,paper+';color:#2a1c18',jar('GOOD IDEAS')],
 j_pick:[1380,1910,230,66,paper+';color:#2a1c18',jar('PICKLES')],
 j_lick:[1610,1910,230,66,paper+';color:#2a1c18',jar('DO NOT LICK')],
 j_eyes:[1840,1910,200,66,paper+';color:#2a1c18',jar('EYES')],
 l_left:[0,1976,230,66,paper+';color:#2a1c18',jar('LEFT')],
 l_right:[230,1976,230,66,paper+';color:#2a1c18',jar('RIGHT')],
 l_lefter:[460,1976,230,66,paper+';color:#2a1c18',jar('LEFTER')],
 d_occ:[690,1976,230,66,paper+';color:#2a1c18',jar('OCCUPIED')],
 d_vac:[920,1976,230,66,paper+';color:#2a1c18',jar('VACANT')],
 d_dr:[1150,1976,230,66,paper+';color:'+red,jar('“DR.” ASLEEP')],
 d_no:[1380,1976,230,66,paper+';color:#2a1c18',jar('KNOCK FIRST')],
 blank:[1610,1976,60,66,'background:#e9e6da',''],
 badge:[1840,700,200,150,'background:#efe7d4;color:#8a1c12;border:5px double #3b62b8;box-sizing:border-box',T(44,'“Dr.”')+T(20,'Mondostein')],
};
if(import.meta.url==='file://'+process.argv[1]){const{chromium}=await import('playwright-core');const fs=await import('fs');const f=fs.readFileSync(new URL('fonts/SpecialElite-Regular.ttf',import.meta.url)).toString('base64');
 const html=`<style>@font-face{font-family:SE;src:url(data:font/ttf;base64,${f})}body{margin:0;width:2048px;height:2048px;background:#8f8a96;font-family:SE;position:relative;overflow:hidden}.c{position:absolute;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.15}</style>`+Object.values(cells).map(([x,y,w,h,s,t])=>`<div class=c style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${t}</div>`).join('');
 const b=await chromium.launch({executablePath:process.env.CHROME||'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'}),p=await b.newPage({viewport:{width:2048,height:2048}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:new URL('textures/print_C.jpg',import.meta.url).pathname,type:'jpeg',quality:90});await b.close()}
