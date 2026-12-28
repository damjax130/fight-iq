/* Dummy drills: turns body landmarks into simple measurements, learns your model rep, then checks each rep against it.
   In each step, c lists the measurements that matter for it.
   Measurements: lean = how far your back is from upright (0 standing tall, 90 flat). Heights and gaps are in meters.
   hip/sh/ank/wr = how far your hips, shoulders, highest ankle and lowest wrist are above the lowest part of you. kMin/kMax, hMin/hMax, eMax = knee, hip, elbow angles.
   wGap = space between your hands. wChest = farther hand to chest. kGap = space between knees. fig4 = ankle to the other knee.
   side = 1 when you're on your side. move = how far your hips moved. dHip/dLean = change since the start. */
const DRILLS={
armbar:{setup:'Mount the dummy. Kneel tall over its chest.',view:'side',start:[['lean','<',50],['hip','>',.2],['kMax','<',125]],cps:[
 {n:'Fall back',cue:'Fall all the way back. Don’t stay sitting up.',c:[['lean','>',58],['hip','<',.42]]},
 {n:'Arm on chest',cue:'Hug the arm to your chest with both hands.',c:[['lean','>',55],['wGap','<',.34],['wChest','<',.5]]},
 {n:'Knees tight',cue:'Squeeze your knees together at the finish.',c:[['lean','>',55],['kGap','<',.38],['wGap','<',.36]]}]},
rnc:{setup:'Sit behind the dummy with your hooks in. Hands wide open.',view:'front',start:[['lean','<',78],['hip','<',.5],['wGap','>',.6]],cps:[
 {n:'Arm across',cue:'Get your arm all the way across the neck.',c:[['eMin','<',100],['wGap','<',.5]]},
 {n:'Lock it',cue:'Lock your hands in close. No space.',c:[['eMin','<',95],['wGap','<',.3],['wChest','<',.48]]}]},
amer:{setup:'Side control on the dummy. Start with your chest up.',view:'side',start:[['sh','>',.72],['hip','<',.8]],cps:[
 {n:'Chest down',cue:'Drop your chest onto the dummy first.',c:[['sh','<',.62],['lean','>',48]]},
 {n:'Lock the wrist',cue:'Bring both hands together on the arm, down at the mat.',c:[['wGap','<',.34],['wr','<',.32],['lean','>',42]]}]},
kim:{setup:'On your back with the dummy in your guard.',view:'side',start:[['lean','>',62],['hip','<',.35],['wGap','>',.22]],cps:[
 {n:'Sit up',cue:'Sit up more to reach over the arm.',c:[['lean','<',62],['hip','<',.45]]},
 {n:'Hands locked',cue:'Lock your hands together before you lie back.',c:[['wGap','<',.32],['wChest','<',.55]]},
 {n:'Back down, tight',cue:'Go back down with your hands still locked.',c:[['lean','>',55],['wGap','<',.34]]}]},
tri:{setup:'On your back with the dummy in your guard. Feet down.',view:'side',start:[['lean','>',58],['hip','<',.35],['ank','<',.4]],cps:[
 {n:'Hips and legs up',cue:'Get your hips and legs up higher.',c:[['ank','>',.45],['lean','>',50]]},
 {n:'Figure four',cue:'Put your ankle behind your other knee.',c:[['ank','>',.36],['fig4','<',.36],['kMin','<',105]]},
 {n:'Pull the head',cue:'Pull the head down with both hands.',c:[['fig4','<',.4],['wGap','<',.4],['ank','>',.32]]}]},
guil:{setup:'Face the dummy with its head in front of you. Hands wide open.',view:'front',start:[['wGap','>',.6],['lean','<',60]],cps:[
 {n:'Wrap',cue:'Wrap tighter. Elbows in.',c:[['eMin','<',105],['wGap','<',.5]]},
 {n:'Lock and lift',cue:'Lock your hands and pull them to your chest.',c:[['wGap','<',.28],['wChest','<',.42],['eMin','<',98]]}]},
hip:{setup:'On your back with the dummy sitting up in your guard.',view:'side',start:[['lean','>',62],['hip','<',.35]],cps:[
 {n:'Sit up into it',cue:'Sit all the way up into the dummy.',c:[['lean','<',48]]},
 {n:'Hips through',cue:'Lift your hips and drive them through.',c:[['hip','>',.24],['lean','<',62]]},
 {n:'On top',cue:'Finish on top, on your knees.',c:[['hip','>',.32],['sh','>',.55]]}]},
upa:{setup:'On your back with the dummy on top of you. Feet flat.',view:'side',start:[['lean','>',62],['hip','<',.3]],cps:[
 {n:'Bridge high',cue:'Bridge higher before you roll.',c:[['hip','>',.3],['sh','<',.42]]},
 {n:'Roll over',cue:'Keep rolling until you’re over the dummy.',c:[['sh','>',.38],['hip','>',.24]]},
 {n:'On top',cue:'Finish on top with your chest up.',c:[['sh','>',.55],['hip','>',.28]]}]},
esc:{setup:'Flat on your back, dummy across your chest. Knees bent.',view:'side',start:[['lean','>',60],['hip','<',.3],['side','<',.55]],cps:[
 {n:'On your side',cue:'Get up on your side. Don’t stay flat.',c:[['side','>',.45],['lean','>',50]]},
 {n:'Hips away',cue:'Push your hips farther away.',c:[['move','>',.16]]},
 {n:'Knee in',cue:'Bring your knee in between you and the dummy.',c:[['hMin','<',88],['kMin','<',110]]}]},
stand:{setup:'Sit facing the dummy, one hand behind you.',view:'side',start:[['hip','<',.23],['lean','<',68]],cps:[
 {n:'Post and lift',cue:'Lift your hips off your hand first.',c:[['hip','>',.24],['wr','<',.3]]},
 {n:'Leg under',cue:'Pull your leg under you.',c:[['hip','>',.42]]},
 {n:'Stand tall',cue:'Stand all the way up.',c:[['hip','>',.72],['lean','<',48]]}]},
pass:{setup:'On your feet in front of the dummy’s legs, knees bent.',view:'side',start:[['hip','>',.62],['sh','>',.9]],cps:[
 {n:'Knee through',cue:'Cut your knee to the mat.',c:[['hip','<',.6],['kMin','<',110]]},
 {n:'Past the legs',cue:'Slide farther past the legs.',c:[['move','>',.2]]},
 {n:'Chest down',cue:'Finish chest to chest. Get heavy.',c:[['sh','<',.66],['lean','>',42]]}]},
dbl:{setup:'Stand in front of the dummy, an arm’s length away.',view:'side',start:[['hip','>',.68],['lean','<',42]],cps:[
 {n:'Level change',cue:'Bend your knees and get lower.',c:[['dHip','<',-.18],['kMin','<',125]]},
 {n:'Step in',cue:'Step deeper between its feet.',c:[['move','>',.25]]},
 {n:'Wrap the legs',cue:'Hands low, behind the knees.',c:[['wr','<',.62],['dHip','<',-.12]]}]},
sprawl:{setup:'Stand over the dummy in your fight stance.',view:'side',start:[['hip','>',.65],['lean','<',50]],cps:[
 {n:'Hips drop',cue:'Drop your hips, don’t just bend over.',c:[['hip','<',.5]]},
 {n:'Legs back',cue:'Throw your legs all the way back.',c:[['hip','<',.48],['kMax','>',120],['lean','>',42]]}]},
hooks:{setup:'Kneel behind the dummy. It’s on its side or knees.',view:'side',start:[['hip','>',.3],['kMax','<',135],['lean','<',40]],cps:[
 {n:'Chest on its back',cue:'Put your chest on its back first.',c:[['wChest','<',.62],['dLean','>',8]]},
 {n:'Fall to the hooks',cue:'Sit back and pull it with you, both hooks in.',c:[['hip','<',.3]]},
 {n:'Hold tight',cue:'Hands locked across its chest.',c:[['wGap','<',.34],['hip','<',.34]]}]}};
const MAT={
 /* lm: 33 picture points (x,y 0..1). w: the same points in meters around your hips. */
 measure(lm,w,asp,m){const p=i=>[lm[i].x*asp,lm[i].y],mid=(a,b)=>a.map((v,k)=>(v+b[k])/2),W=i=>[w[i].x,w[i].y,w[i].z],D=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k])),sub=(a,b)=>a.map((v,k)=>v-b[k]);
  const see=[11,12,23,24,25,26].reduce((s,i)=>s+(lm[i].visibility==null?1:lm[i].visibility),0)/6,out=[23,24,25,26,11,12].filter(i=>lm[i].x<-.02||lm[i].x>1.02||lm[i].y<-.02||lm[i].y>1.02).length;
  let a=0,b=0;for(const[i,j]of[[11,23],[12,24],[23,25],[24,26],[25,27],[26,28],[11,13],[12,14]]){a+=D(p(i),p(j));b+=Math.hypot(w[i].x-w[j].x,w[i].y-w[j].y)}const r=a/Math.max(.05,b);m.n=(m.n||0)+1;m.ppm=m.ppm?m.ppm+(r-m.ppm)*Math.max(.03,1/m.n):r;
  /* heights are measured from the lowest part of your body, so a camera that moves doesn't matter */
  const low=Math.max(...[11,12,15,16,23,24,25,26,27,28,29,30,31,32].map(i=>lm[i].y)),H=y=>(low-y)/m.ppm;
  const S=mid(p(11),p(12)),B=mid(p(23),p(24)),lean=Math.atan2(Math.abs(S[0]-B[0]),B[1]-S[1])*180/Math.PI,ang=(i,j,k)=>{const u=sub(W(i),W(j)),v=sub(W(k),W(j));return Math.acos(Math.max(-1,Math.min(1,u.reduce((s,x,n)=>s+x*v[n],0)/(Math.hypot(...u)*Math.hypot(...v)||1))))*180/Math.PI};
  const k=[ang(23,25,27),ang(24,26,28)],h=[ang(11,23,25),ang(12,24,26)],e=[ang(11,13,15),ang(12,14,16)],ws=mid(W(15),W(16)),ch=mid(mid(W(11),W(12)),mid(mid(W(11),W(12)),mid(W(23),W(24)))),sv=sub(W(11),W(12));
  const f={see,out,lean,hip:H(B[1]),sh:H(S[1]),ank:Math.max(H(lm[27].y),H(lm[28].y)),wr:Math.min(H(lm[15].y),H(lm[16].y)),kMin:Math.min(...k),kMax:Math.max(...k),hMin:Math.min(...h),hMax:Math.max(...h),eMin:Math.min(...e),eMax:Math.max(...e),wGap:D(W(15),W(16)),wChest:Math.max(D(W(15),ch),D(W(16),ch)),kGap:D(W(25),W(26)),fig4:Math.min(D(W(27),W(26)),D(W(28),W(25))),side:Math.abs(sv[1])/(Math.hypot(...sv)||1),x:B[0]/m.ppm,y:B[1]/m.ppm};
  /* smooth out the shake */const o=m.f;if(o)for(const n in f)if(n!='see'&&n!='out')f[n]=o[n]+(f[n]-o[n])*.45;m.f=f;return{...f}},
 /* how big a difference counts as one "step" for each measurement */
 sc:{lean:26,hip:.2,sh:.24,ank:.24,wr:.24,kMin:34,kMax:34,hMin:34,hMax:34,eMin:34,wGap:.18,wChest:.18,kGap:.18,fig4:.2,side:.35,move:.3},
 dist(a,b){let s=0,n=0;for(const k in this.sc){if(k=='move')continue;s+=Math.min(2.2,Math.abs(a[k]-b[k])/this.sc[k])**2;n++}return Math.sqrt(s/n)},
 rel(f,b){f.move=b?Math.hypot(f.x-b.x,(f.y-b.y)*.35):0;f.dHip=b?f.hip-b.hip:0;f.dLean=b?f.lean-b.lean:0;return f},
 /* how far along step k you are, using only what matters for that step. 1 = just like your model rep */
 prog(d,ref,k,f){let lo=1;const seen={};for(const c of d.cps[k].c){const n={dHip:'hip',dLean:'lean'}[c[0]]||c[0];if(seen[n])continue;seen[n]=1;const a=ref.s[n]||0,b=ref.c[k][n]||0,sc=this.sc[n];if(Math.abs(b-a)>.6*sc)lo=Math.min(lo,(f[n]-a)/(b-a));else lo=Math.min(lo,1-Math.max(0,Math.abs(f[n]-b)/sc-.6)*.7)}return lo},
 /* learning your model rep: wait until you hold still, then remember the pose. returns 'got' for each pose, 'done' at the end */
 teacher(d){const n=d.cps.length+1;return{got:[],q:[],t0:null,base:null,step(f,t){if(this.t0==null)this.t0=t;MAT.rel(f,this.base);this.q.push([t,f]);while(t-this.q[0][0]>1.1)this.q.shift();const w=t-this.t0,prev=this.got[this.got.length-1];if(w<(prev?1.6:2.5)||t-this.q[0][0]<.8||this.q.length<5)return null;const m={};for(const k in f)m[k]=this.q.map(x=>x[1][k]).sort((a,b)=>a-b)[this.q.length>>1];if(this.q.some(x=>MAT.dist(x[1],m)>.42))return null;if(prev&&w<7&&MAT.dist(m,prev)<.38&&Math.abs(m.move-prev.move)<.12)return null;this.got.push(m);if(!this.base){this.base={x:m.x,y:m.y,hip:m.hip,lean:m.lean};m.move=m.dHip=m.dLean=0}this.q=[];this.t0=t;if(this.got.length==n){this.ref={s:this.got[0],c:this.got.slice(1)};this.flat=MAT.dist(this.got[0],this.got[n-1])<.34;return'done'}return'got'}}},
 /* counts reps against your model rep. events: ready, hit, rep, miss, lost */
 judge(d,ref,easy){const need=easy?.5:.62,far=easy?.95:.8;return{d,ref,easy,s:-1,hold:0,t0:0,last:0,b:null,back:0,away:0,
  /* a half try counts as a try: any part of step one that's clearly under way means you've left the start */
  moving(f){return d.cps[0].c.some(c=>{const n={dHip:'hip',dLean:'lean'}[c[0]]||c[0],a=ref.s[n]||0,b=ref.c[0][n]||0,sc=MAT.sc[n];return Math.abs(b-a)>.6*sc&&(f[n]-a)/(b-a)>.4&&Math.abs(f[n]-a)>.45*sc})},
  start(f){const a=MAT.dist(f,ref.s);return a<(easy?.75:.62)&&a<MAT.dist(f,ref.c[0])&&a<MAT.dist(f,ref.c[ref.c.length-1])&&MAT.prog(d,ref,0,f)<.72&&!this.moving(f)},
  at(k,f){return MAT.prog(d,ref,k,f)>need&&MAT.dist(f,ref.c[k])<far},
  step(f,t){const dt=Math.min(.3,Math.max(0,t-this.last));this.last=t;MAT.rel(f,this.b);const st=this.start(f);
   if(this.s<0){this.hold=st?this.hold+dt:0;if(this.hold>=.6){this.s=0;this.hold=0;this.b={x:f.x,y:f.y,hip:f.hip,lean:f.lean};this.t0=t;this.back=this.away=0;return'ready'}return null}
   if(this.at(this.s,f)){this.hold+=dt;if(this.hold>=.12){this.s++;this.hold=0;this.back=0;if(this.s==d.cps.length){this.s=-1;return t-this.t0<.35?null:'rep'}return'hit'}return null}this.hold=0;
   /* a try only ends when you really leave the start and come back to it */
   if(st)this.back+=dt;else{this.away+=dt;this.back=0}
   if(this.s==0&&this.away<.6){if(this.back>.3)this.away=0;if(st){this.b.x+=(f.x-this.b.x)*.05;this.b.y+=(f.y-this.b.y)*.05;this.t0=t}return null}
   if(this.back>.5){const c=d.cps[this.s];this.cue=c.cue;this.miss=c.n;this.s=-1;this.hold=0;return'miss'}
   if(t-this.t0>25){this.s=-1;this.hold=0;return'lost'}return null}}}};
/* the tracker struggles to find people who are lying down, so turn the picture when it can't see anyone */
const Turn={r:0,lost:0,cv:null,async see(pose,src,w,h,get){const r=this.r;let im=src;if(r){const c=this.cv=this.cv||document.createElement('canvas');c.width=h;c.height=w;const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);if(r==1){x.translate(h,0);x.rotate(Math.PI/2)}else{x.translate(0,w);x.rotate(-Math.PI/2)}x.drawImage(src,0,0,w,h);im=c}await pose.send({image:im});const o=get();if(!o||!o.poseLandmarks){if(++this.lost>=(r?3:7)){this.lost=0;this.r=(this.r+1)%3}return null}this.lost=0;const un=(p,n)=>r==0?p:r==1?{...p,x:p.y,y:n?1-p.x:-p.x}:{...p,x:n?1-p.y:-p.y,y:p.x};return{lm:o.poseLandmarks.map(p=>un(p,1)),w:o.poseWorldLandmarks.map(p=>un(p,0))}}};
/* the page host only serves common file types, so three of the tracker's files are stored as base64 in .json and unpacked here */
const PoseFiles={u:{},async load(){for(const f of['pose_landmark_full.tflite','pose_solution_packed_assets.data','pose_web.binarypb'])if(!this.u[f]){const r=await fetch('pose/'+f.replace('.','_')+'.json');if(!r.ok)throw Error(f+' '+r.status);const b=atob((await r.json()).base64),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);this.u[f]=URL.createObjectURL(new Blob([a]))}return f=>this.u[f]||'pose/'+f}};
