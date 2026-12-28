/* Low-poly fighters: body shapes, joints, positions and falling. */
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),UP=V(0,1,0);
const RES={x:200,y:200},SNAP={value:new THREE.Vector2(100,100)};
/* PS1 look: corners jump between whole pixels */
const ps1=(o,basic)=>{const m=basic?new THREE.MeshBasicMaterial(o):new THREE.MeshLambertMaterial(o);m.onBeforeCompile=s=>{s.uniforms.snap=SNAP;s.vertexShader='uniform vec2 snap;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(gl_Position.w>.12){gl_Position.xy=floor(gl_Position.xy/gl_Position.w*snap+.5)/snap*gl_Position.w;}')};return m};
const tex=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const shade=(hex,k)=>{const c=new THREE.Color(hex);c.multiplyScalar(k);return'#'+c.getHexString()};
const speck=(g,w,h,col,amt=.12,n=1)=>{g.fillStyle=col;g.fillRect(0,0,w,h);for(let i=0;i<w*h*n;i++){g.fillStyle=rnd()<.5?`rgba(0,0,0,${rnd()*amt})`:`rgba(255,255,255,${rnd()*amt*.7})`;g.fillRect(rnd()*w|0,rnd()*h|0,1,1)}};
/* a tube made of rings [height,width,depth,shift forward] */
const loft=(rs,n=8,flat)=>{if(n<10){const e=rs.at(-1);if(e[1]>.004)rs=[...rs,[e[0]+.001,.001,.001,e[3]||0]]}const p=[],u=[],ix=[];rs.forEach(([y,rx,rz,oz=0],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2-Math.PI;p.push(Math.sin(a)*rx,y,Math.cos(a)*rz+oz);u.push(i/n,(y-rs[0][0])/(rs.at(-1)[0]-rs[0][0]))}});
 for(let j=0;j<rs.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;ix.push(a,b,d,a,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return flat?g.toNonIndexed():g};
const G={
 uarm:loft([[-.12,.03,.03],[-.05,.07,.07],[.12,.078,.08],[.35,.06,.066],[.6,.056,.066,.006],[.9,.043,.045],[1.05,.036,.036]]),
 farm:loft([[-.08,.034,.034],[.05,.046,.048],[.28,.056,.054],[.6,.044,.042],[1,.031,.029],[1.06,.02,.02]]),
 thigh:loft([[-.12,.06,.06],[0,.1,.105],[.25,.102,.112,.008],[.6,.08,.09,.008],[.92,.058,.062,.004],[1.06,.05,.052]]),
 shin:loft([[-.07,.045,.045],[.04,.058,.06],[.28,.06,.072,-.018],[.6,.045,.052,-.01],[.95,.034,.038],[1.05,.03,.034]]),
 short:loft([[-.16,.08,.09],[0,.118,.126],[.3,.128,.136],[.64,.132,.138],[.64,.1,.105]]),
 tight:loft([[-.13,.062,.062],[0,.104,.109],[.25,.106,.116,.008],[.55,.086,.096,.008],[.56,.06,.06]]),
 sleeve:loft([[-.12,.05,.05],[-.05,.09,.09],[.2,.096,.098],[.6,.084,.088],[1.05,.076,.078]]),
 cuff:loft([[-.08,.06,.06],[.1,.078,.08],[.5,.076,.078],[.82,.08,.082],[.82,.04,.04]]),
 pant:loft([[-.12,.07,.07],[0,.12,.126],[.5,.108,.116],[1.06,.088,.092]]),
 leg:loft([[-.08,.07,.07],[.1,.09,.094],[.55,.086,.09],[.84,.092,.096],[.84,.04,.04]]),
 neck:loft([[-.3,.075,.07],[.2,.06,.062],[1,.055,.058]]),
 head:loft([[-.13,.018,.02,.05],[-.122,.036,.036,.045],[-.1,.056,.058,.028],[-.055,.07,.08,.012],[-.01,.078,.092,.002],[.04,.081,.099,-.004],[.085,.075,.094,-.008],[.115,.055,.07,-.01],[.13,.022,.03,-.01],[.132,.001,.001,-.01]],12),
 hairT:loft([[.035,.084,.1,-.012],[.07,.086,.106,-.012],[.11,.072,.09,-.014],[.145,.04,.055,-.014],[.155,.001,.001,-.014]],10),
 bun:loft([[-.05,.01,.01],[-.03,.036,.036],[.02,.036,.036],[.045,.004,.004]],7),
 beard:loft([[-.155,.018,.016,.055],[-.13,.042,.04,.05],[-.095,.063,.066,.03],[-.05,.074,.084,.013]],12),
 nose:(()=>{const g=new THREE.ConeGeometry(.019,.062,4);g.rotateY(Math.PI/4);g.scale(1,1,1.25);g.translate(0,.004,.1);return g})(),
 ear:(()=>{const g=new THREE.BoxGeometry(.018,.046,.03);return g})(),
 mohawk:(()=>{const g=new THREE.BoxGeometry(.03,.085,.19,1,1,3);g.translate(0,.145,-.015);return g})(),
 box:loft([[-.05,.044,.044],[0,.05,.05],[.012,.064,.062],[.07,.085,.082,.008],[.125,.088,.086,.012],[.175,.068,.066,.012],[.2,.02,.02,.01]],8),
 thumb:loft([[0,.022,.024],[.05,.03,.032],[.1,.016,.018]],6),
 mma:loft([[-.05,.036,.034],[.0,.042,.04],[.04,.056,.046],[.09,.064,.054,.006],[.118,.058,.046,.004]],8),
 fist:loft([[.0,.028,.026],[.04,.044,.034],[.095,.052,.04,.004],[.13,.05,.04,.008],[.145,.03,.022,.01]],8),
 foot:(()=>{const g=loft([[-.075,.03,.03],[-.05,.04,.044],[.04,.044,.036,-.006],[.13,.052,.024,-.016],[.175,.036,.014,-.02],[.18,.004,.004,-.02]],8);return g})()};
const DEFLOOK={skin:'#c98a5e',hair:'#1c1412',style:'short',shorts:'#1f4fd8',trim:'#ffffff',glove:'#c42a22',bulk:1,beard:0,tat:0,brow:1};
/* painted textures */
const faceTex=(L,dmg,mood)=>tex(128,64,(g,w,h)=>{speck(g,w,h,L.skin,.09,.6);const d=shade(L.skin,.62),dd=shade(L.skin,.4),X=64;
 g.fillStyle=shade(L.skin,.8);g.fillRect(X-26,34,8,14);g.fillRect(X+18,34,8,14);g.fillRect(X-12,55,24,3);
 if(L.style!='bald'){g.fillStyle=L.hair;g.fillRect(0,0,w,L.style=='mohawk'?0:13);g.fillRect(0,0,38,L.style=='mohawk'?0:36);g.fillRect(90,0,38,L.style=='mohawk'?0:36);if(L.style!='mohawk'){g.fillRect(38,0,5,26);g.fillRect(85,0,5,26)}else{g.globalAlpha=.4;g.fillRect(0,0,40,34);g.fillRect(88,0,40,34);g.globalAlpha=1}}
 g.fillStyle=d;g.fillRect(X-17,25,13,6);g.fillRect(X+4,25,13,6);
 if(mood=='ko'){g.fillStyle='#efe9df';g.fillRect(X-15,28,9,3);g.fillRect(X+6,28,9,3);g.fillStyle=dd;g.fillRect(X-15,27,9,1);g.fillRect(X+6,27,9,1)}
 else{g.fillStyle='#f2ece2';g.fillRect(X-15,28,9,4);g.fillRect(X+6,28,9,4);g.fillStyle='#120c0a';g.fillRect(X-11,28,4,4);g.fillRect(X+7,28,4,4);g.fillStyle=dd;g.fillRect(X-16,27,11,1);g.fillRect(X+5,27,11,1)}
 g.fillStyle=L.style=='bald'?dd:L.hair;for(let i=0;i<12;i++){const y=L.brow?21+(i*.35|0):23;g.fillRect(X-17+i,y,1,3);g.fillRect(X+16-i,y,1,3)}
 g.fillStyle=d;g.fillRect(X-4,39,8,2);
 if(mood){g.fillStyle='#3a0d10';g.fillRect(X-7,45,14,6);g.fillStyle='#e8e0d0';g.fillRect(X-6,45,12,2)}else{g.fillStyle='#7a3a32';g.fillRect(X-8,46,16,3);g.fillStyle='#2a1210';g.fillRect(X-8,47,16,1)}
 if(L.beard){g.fillStyle=L.hair;g.globalAlpha=L.beard>1?1:.5;g.fillRect(X-24,42,8,22);g.fillRect(X+16,42,8,22);g.fillRect(X-16,52,32,12);g.fillRect(X-10,42,20,2);g.globalAlpha=1}
 if(L.scar){g.fillStyle='#e6b8a0';g.fillRect(X+9,19,2,18)}
 if(dmg>0){g.fillStyle='rgba(90,20,70,.55)';g.fillRect(X-17,30,13,5)}
 if(dmg>1){g.fillStyle='#8e0f12';g.fillRect(X-3,40,2,6);g.fillRect(X+12,22,2,14);g.fillRect(X+13,34,2,8)}
 if(dmg>2){g.fillStyle='rgba(90,20,70,.6)';g.fillRect(X+4,30,14,6);g.fillStyle='#a31216';g.fillRect(X-3,40,5,16);g.fillRect(X-15,18,3,20);g.fillRect(X-9,49,18,3)}
});
const bodyTex=(L,kit)=>tex(128,128,(g,w,h)=>{const X=64,s=L.skin;speck(g,w,h,s,.08,.6);const d=shade(s,.7),dd=shade(s,.52),li=shade(s,1.16);
 const R=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
 if(kit=='gi'){speck(g,w,h,L.gi||'#e9e6da',.1,.6);for(let i=0;i<60;i++){const y=22+i,x=20-i*.42;R('#c9c4b2',X-x-7,y,8,2);R('#bdb7a4',X+x-1,y,8,2)}g.fillStyle=s;g.beginPath();g.moveTo(X-16,14);g.lineTo(X+16,14);g.lineTo(X,58);g.fill();R(L.belt||'#1a1a1a',0,92,w,9);R('#c0392b',X+6,92,8,9);R('#111',X-4,90,9,13);R('rgba(0,0,0,.12)',0,60,40,30);R('rgba(0,0,0,.12)',88,60,40,30);return}
 R(li,X-24,30,20,10);R(li,X+4,30,20,10);R(d,X-27,48,25,3);R(d,X+2,48,25,3);R(d,X-1,28,2,60);R(dd,X-25,50,21,1);R(dd,X+4,50,21,1);R(dd,X-17,43,3,2);R(dd,X+14,43,3,2);
 for(const y of[60,69,78]){R(d,X-13,y,26,1);R(li,X-11,y-6,9,4);R(li,X+2,y-6,9,4)}R(d,X-15,54,1,32);R(d,X+14,54,1,32);R(dd,X-1,85,2,3);
 R(d,0,26,2,66);R(d,126,26,2,66);R(d,14,42,14,2);R(d,100,42,14,2);R(li,6,30,10,14);R(li,112,30,10,14);
 if(L.tat){g.fillStyle='rgba(20,30,50,.72)';if(L.tat>1){for(let i=0;i<9;i++)g.fillRect(X-4*i-2,22+i,8*i+4,1);for(let i=0;i<8;i++)g.fillRect(X-6+i%2*3,60+i*3,9,2)}for(let i=0;i<10;i++){g.fillRect(X+8+i*2,30+Math.abs(5-i),1,9);g.fillRect(4+i*2,34+i%3*3,2,16)}}
 if(kit=='sing'){const c=L.shorts;R(c,0,56,w,72);R(c,X-24,16,9,42);R(c,X+15,16,9,42);R(c,8,16,8,42);R(c,112,16,8,42);R(L.trim,0,56,w,2);R(L.trim,X-15,16,2,42);R(L.trim,X+13,16,2,42);R(L.trim,X-3,64,6,40);return}
 R(L.shorts,0,92,w,36);R(L.trim,0,92,w,6);R(shade(L.shorts,.7),X-1,98,2,30)});
const skinTex=(c,L)=>tex(32,32,(g,w,h)=>{speck(g,w,h,c,.1,.7);if(L&&L.tat>1){g.fillStyle='rgba(20,30,50,.6)';for(let i=0;i<7;i++){g.fillRect(i*5,6+i%2*5,4,2);g.fillRect(i*5+1,16+i%3*2,3,4)}}});
const clothTex=(c,t)=>tex(32,32,(g,w,h)=>{speck(g,w,h,c,.12,.7);if(t){g.fillStyle=t;g.fillRect(6,0,3,32);g.fillRect(23,0,3,32);g.fillRect(0,0,32,2)}});
/* basic measurements */
const LEN={ua:.29,fa:.34,wr:.25,th:.43,sh:.43};
const ik=(a,t,l1,l2,pole)=>{const d=t.clone().sub(a);let L=d.length()||.001;const m=l1+l2-.004;if(L>m){t.copy(a).addScaledVector(d,m/L);d.setLength(m);L=m}const mn=Math.abs(l1-l2)+.04;if(L<mn){d.setLength(mn);t.copy(a).add(d);L=mn}
 d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(d,-pole.dot(d));if(p.lengthSq()<1e-5)p.set(0,0,1).addScaledVector(d,-d.z);p.normalize();return a.clone().addScaledVector(d,x).addScaledVector(p,h)};
const eu=a=>Q().setFromEuler(new THREE.Euler(a[0],a[1],a[2],'YXZ'));
/* pose numbers -> joints in the world. ov pulls a hand or foot to an exact spot. */
const solve=(P,at,face,ov={})=>{const R=Q().setFromAxisAngle(UP,face),W=v=>v.applyQuaternion(R).add(at),D=v=>v.applyQuaternion(R),z=P.z||0,J={};
 const qp=eu(P.r),qc=qp.clone().multiply(eu(P.c)),qh=qc.clone().multiply(eu(P.h)),pel=V(P.p[0],P.p[1],P.p[2]+z),mid=pel.clone().add(V(0,.22,0).applyQuaternion(qp)),N=mid.clone().add(V(0,.29,0).applyQuaternion(qc));
 const o=(b,x,y,zz,q)=>b.clone().add(V(x,y,zz).applyQuaternion(q));
 J.sL=o(N,.195,-.045,0,qc);J.sR=o(N,-.195,-.045,0,qc);J.hL=o(pel,.095,-.03,0,qp);J.hR=o(pel,-.095,-.03,0,qp);J.nk=o(N,0,.085,.012,qc);J.hd=o(J.nk,0,.12,.022,qh);
 J.aL=N.clone().add(V(...P.lh));J.aR=N.clone().add(V(...P.rh));J.fL=V(P.lf[0],P.lf[1]+.075,P.lf[2]+z);J.fR=V(P.rf[0],P.rf[1]+.075,P.rf[2]+z);
 for(const k in J)W(J[k]);J.pel=W(pel);J.mid=W(mid);J.N=W(N);J.qp=R.clone().multiply(qp);J.qc=R.clone().multiply(qc);J.qh=R.clone().multiply(qh);
 for(const k of['aL','aR','fL','fR'])if(ov[k]&&ov[k].w>0)J[k].lerp(ov[k].v,ov[k].w);
 J.eL=ik(J.sL,J.aL,LEN.ua,LEN.fa,D(V(...P.le)));J.eR=ik(J.sR,J.aR,LEN.ua,LEN.fa,D(V(...P.re)));
 J.kL=ik(J.hL,J.fL,LEN.th,LEN.sh,D(V(...P.lk)));J.kR=ik(J.hR,J.fR,LEN.th,LEN.sh,D(V(...P.rk)));J.toe=P.toe||0;return J};
const JK=['pel','mid','N','nk','hd','sL','sR','eL','eR','aL','aR','hL','hR','kL','kR','fL','fR'];
class Fighter{
 constructor(L,kit,me){this.L={...DEFLOOK,...L};this.kit=kit;this.me=me;this.g=new THREE.Group();this.m={};this.dmg=0;this.mood='';this.build()}
 build(){const L=this.L,k=this.kit,sk=ps1({map:skinTex(L.skin)}),skT=ps1({map:skinTex(L.skin,L)}),gi=k=='gi',giM=gi&&ps1({map:clothTex(L.gi||'#e9e6da')}),sh=ps1({map:clothTex(L.shorts,L.trim),side:2}),gl=ps1({map:clothTex(L.glove)}),wr=ps1({map:clothTex('#e8e4d8')}),hair=ps1({color:L.hair}),shoe=ps1({map:clothTex(k=='box'?'#f0ede4':'#1b1b22')});
  const add=(n,g,m,hide)=>{const o=new THREE.Mesh(g,m);o.matrixAutoUpdate=false;o.frustumCulled=false;o.userData.hide=hide;this.m[n]=o;this.g.add(o);return o};
  this.sk=sk;for(const s of['L','R']){add('ua'+s,gi?G.sleeve:G.uarm,gi?giM:skT);add('fa'+s,G.farm,skT);if(gi)add('cf'+s,G.cuff,giM);add('th'+s,gi?G.pant:G.thigh,gi?giM:sk);add('sn'+s,G.shin,sk);if(gi)add('pl'+s,G.leg,giM);else add('st'+s,k=='sing'?G.tight:G.short,sh);
   const boxy=k=='box'||k=='kick'||k=='thai';add('ha'+s,boxy?G.box:k=='mma'?G.mma:G.fist,boxy||k=='mma'?gl:sk);if(boxy)add('tm'+s,G.thumb,gl);if(k=='mma'){add('fi'+s,G.fist,sk);add('wr'+s,G.farm,wr)}if(k=='thai')add('band'+s,G.uarm,ps1({color:L.trim}));add('ft'+s,G.foot,k=='box'||k=='sing'?shoe:sk);if(k=='box'||k=='sing')add('bt'+s,G.shin,shoe)}
  this.tn=10;this.tr=[[-.13,.09,.085],[-.06,.15,.115],[.05,.158,.118],[.2,.148,.108],[.38,.142,.1],[.58,.168,.115],[.76,.192,.128],[.9,.188,.118],[1,.15,.092],[1.07,.09,.07],[1.12,.05,.05]];
  if(gi)this.tr=this.tr.map(([a,b,c])=>[a,b*1.1,c*1.14]);
  const tg=loft(this.tr,this.tn);{const uv=tg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,Math.min(1,uv.getY(i)))}const T=add('torso',tg,ps1({map:bodyTex(L,k)}),1);T.matrix.identity();
  add('neck',G.neck,sk,1);this.fm=ps1({map:faceTex(L,0,'')});add('head',G.head,this.fm,1);add('nose',G.nose,sk,1);add('earL',G.ear,sk,1);add('earR',G.ear,sk,1);
  if(L.style=='short'||L.style=='bun'||L.style=='long')add('hair',G.hairT,hair,1);if(L.style=='bun')add('bun',G.bun,hair,1);if(L.style=='mohawk')add('mo',G.mohawk,hair,1);if(L.beard>1)add('beard',G.beard,hair,1);
  if(k=='thai')add('mong',new THREE.TorusGeometry(.094,.012,4,12),ps1({color:L.trim}),1);if(k=='sing'){add('hgL',G.ear,ps1({color:L.shorts}),1);add('hgR',G.ear,ps1({color:L.shorts}),1)}}
 face(d,mood){d=Math.min(3,d);if(d==this.dmg&&mood==this.mood)return;this.dmg=d;this.mood=mood;this.fm.map.dispose();this.fm.map=faceTex(this.L,d,mood)}
 fp(on,legs){for(const k in this.m)if(this.m[k].userData.hide)this.m[k].visible=!on;for(const s of['L','R'])for(const k of['ua','th','st'])if(this.m[k+s])this.m[k+s].visible=!on||(k!='ua'&&!!legs)}
 seg(n,a,b,z,w=1,s0=0,s1=1){const o=this.m[n];if(!o)return;const y=b.clone().sub(a),l=y.length()||.01;y.divideScalar(l);let zz=z.clone().addScaledVector(y,-z.dot(y));if(zz.lengthSq()<1e-4){zz=V(0,1,0).addScaledVector(y,-y.y);if(zz.lengthSq()<1e-4)zz=V(1,0,0)}zz.normalize();const x=y.clone().cross(zz);o.matrix.makeBasis(x.multiplyScalar(w),y.multiplyScalar(l),zz.multiplyScalar(w)).setPosition(a);o.matrixWorldNeedsUpdate=true}
 fix(n,p,q,s=1){const o=this.m[n];if(!o)return;o.matrix.compose(p,q,typeof s=='number'?V(s,s,s):s);o.matrixWorldNeedsUpdate=true}
 draw(J){this.J=J;const B=this.L.bulk,fw=V(0,0,1).applyQuaternion(J.qc),fp=V(0,0,1).applyQuaternion(J.qp);
  for(const s of['L','R']){const S=J['s'+s],E=J['e'+s],A=J['a'+s],H=J['h'+s],K=J['k'+s],F=J['f'+s],wr=E.clone().lerp(A,LEN.wr/LEN.fa),aw=this.me?.94:1;
   this.seg('ua'+s,S,E,fw,B);this.seg('fa'+s,E,wr,fw,B*aw);this.seg('cf'+s,E,wr,fw,1.02);if(this.m['band'+s])this.seg('band'+s,S.clone().lerp(E,.42),S.clone().lerp(E,.52),fw,B*1.0);
   if(this.m['wr'+s])this.seg('wr'+s,E.clone().lerp(wr,.8),wr,fw,1.12);
   const d=A.clone().sub(E).normalize(),x=V(s=='L'?-1:1,0,0).applyQuaternion(J.qc);let hz=x.addScaledVector(d,-x.dot(d));if(hz.lengthSq()<.01)hz=fw.clone();hz.normalize();
   const one=wr.clone().add(d),gs=this.kit=='mma'?1.3:1;this.seg('ha'+s,wr,one,hz,B*gs);this.seg('fi'+s,wr.clone().addScaledVector(d,.03),one.clone().addScaledVector(d,.03),hz,B*.92);
   if(this.m['tm'+s]){const t=wr.clone().addScaledVector(d,.05).addScaledVector(hz,.075).add(V(0,.02,0));this.seg('tm'+s,t,t.clone().add(d),hz,1)}
   this.seg('th'+s,H,K,fp,B);this.seg('st'+s,H,K,fp,B);this.seg('sn'+s,K,F,fp,B);this.seg('pl'+s,K,F,fp,1);if(this.m['bt'+s])this.seg('bt'+s,K.clone().lerp(F,.45),F,fp,1.12);
   const sd=F.clone().sub(K).normalize();let td=fp.clone();if(Math.abs(fp.y)>.6){td=K.clone().sub(F);td.y=0;if(td.lengthSq()<.01)td=fp.clone()}
   if(F.y>.2&&J.toe!=1)td.multiplyScalar(.45).addScaledVector(sd,.9);else if(J.toe==1&&F.y>.3)td=V(0,1,0).addScaledVector(sd,.2);else td.y=0;if(td.lengthSq()<.001)td=V(0,0,1);td.normalize();
   const up=sd.clone().negate();if(this.m['ft'+s]){const base=F.clone().addScaledVector(td,.03).addScaledVector(up,-.035);this.seg('ft'+s,base,base.clone().add(td),up,1.05)}}
  /* torso bends along the spine */
  const g=this.m.torso.geometry,po=g.attributes.position,n=this.tn,p0=J.pel,p2=J.N,q=Q(),v=V(),c=V(),m=J.mid;let i=0;
  for(const[t,rx,rz]of this.tr){const u=Math.max(0,Math.min(1,t));c.copy(p0).multiplyScalar((1-u)*(1-u)).addScaledVector(m,2*u*(1-u)).addScaledVector(p2,u*u);q.slerpQuaternions(J.qp,J.qc,Math.max(0,Math.min(1,(u-.15)/.7)));if(t<0)c.add(v.set(0,t*.5,0).applyQuaternion(J.qp));if(t>1)c.add(v.set(0,(t-1)*.55,0).applyQuaternion(J.qc));
   for(let k=0;k<=n;k++){const a=k/n*Math.PI*2-Math.PI;v.set(Math.sin(a)*rx*B,0,Math.cos(a)*rz*(B*.5+.5)).applyQuaternion(q).add(c);po.setXYZ(i++,v.x,v.y,v.z)}}
  po.needsUpdate=true;g.computeVertexNormals();
  this.seg('neck',J.nk,J.hd,fw,B);const hs=1.06;for(const k of['head','nose','hair','mo','beard'])this.fix(k,J.hd,J.qh,hs);
  const off=(x,y,z)=>J.hd.clone().add(V(x,y,z).applyQuaternion(J.qh));this.fix('earL',off(.085,0,-.01),J.qh);this.fix('earR',off(-.085,0,-.01),J.qh);this.fix('hgL',off(.092,0,-.01),J.qh,1.9);this.fix('hgR',off(-.092,0,-.01),J.qh,1.9);this.fix('bun',off(0,.1,-.115),J.qh);
  if(this.m.mong)this.fix('mong',off(0,.055,-.008),J.qh.clone().multiply(Q().setFromAxisAngle(V(1,0,0),1.5)),V(1,1.25,1.4))}
 gone(){this.g.traverse(o=>{if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}});this.m.torso.geometry.dispose();this.g.removeFromParent()}
}
/* ragdoll: points joined by sticks, dropped with a push */
class Rag{
 constructor(J,vel,at,spin=0){this.p={};this.v={};this.tq=0;for(const k of JK){this.p[k]=J[k].clone();const d=J[k].distanceTo(at),w=Math.max(.35,1.5-d*1.1);this.v[k]=vel.clone().multiplyScalar(w);if(spin){const r=J[k].clone().sub(J.pel);this.v[k].add(V(0,0,spin).cross(r))}}
  this.c=[];const S=(a,b,s=1,min)=>this.c.push([a,b,this.p[a].distanceTo(this.p[b]),s,min]);
  const core=['pel','hL','hR','mid','N','sL','sR','nk'];core.forEach((a,i)=>core.slice(i+1).forEach(b=>S(a,b,(a=='pel'||a=='hL'||a=='hR')&&b[0]=='s'?.5:1)));S('nk','hd');S('hd','sL',.35);S('hd','sR',.35);S('hd','N',.5);
  for(const s of['L','R']){S('s'+s,'e'+s);S('e'+s,'a'+s);S('h'+s,'k'+s);S('k'+s,'f'+s);this.c.push(['s'+s,'a'+s,.3,1,1],['h'+s,'f'+s,.5,1,1],['N','k'+s,.55,1,1])}
  this.c.push(['kL','kR',.2,.6,1],['fL','fR',.18,.6,1],['aL','aR',.2,.5,1]);
  this.fz=V(0,0,1).applyQuaternion(J.qc);this.J=J;this.rad={hd:.12,N:.12,pel:.13,mid:.11,nk:.1,sL:.09,sR:.09,hL:.11,hR:.11};this.hit=0;this.zmin=-3.3}
 step(dt){const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let s=0;s<n;s++){const old={};for(const k of JK){const p=this.p[k];old[k]=p.clone();this.v[k].y-=9.2*h;p.addScaledVector(this.v[k],h)}
   for(let i=0;i<10;i++){for(const[a,b,l,st,min]of this.c){const A=this.p[a],B=this.p[b],d=B.clone().sub(A),L=d.length()||.001;if(min&&L>l)continue;d.multiplyScalar((L-l)/L*.5*st);A.add(d);B.sub(d)}for(const k of JK){const r=this.rad[k]||.055;if(this.p[k].y<r)this.p[k].y=r;const z=this.p[k].z;if(z<this.zmin)this.p[k].z=this.zmin}}
   for(const k of JK){const r=this.rad[k]||.055,v=this.p[k].clone().sub(old[k]).divideScalar(h);if(this.p[k].y<=r+.004){if((k=='hd'||k=='N'||k=='pel')&&this.v[k].y<-2&&!this.hit){this.hit=1;this.onhit&&this.onhit(this.p[k])}v.x*=.86;v.z*=.86}v.multiplyScalar(.997);if(v.length()>9)v.setLength(9);this.v[k].copy(v)}}
  return this.joints()}
 joints(){const J={toe:0};for(const k of JK)J[k]=this.p[k].clone();const fr=(l,r,a,b)=>{const x=l.clone().sub(r).normalize(),y=b.clone().sub(a);y.addScaledVector(x,-y.dot(x)).normalize();return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)))};
  J.qp=fr(J.hL,J.hR,J.pel,J.mid);J.qc=fr(J.sL,J.sR,J.mid,J.N);const y=J.hd.clone().sub(J.nk).normalize(),z=V(0,0,1).applyQuaternion(J.qc),x=y.clone().cross(z).normalize();J.qh=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)));return J}
}
/* ---------- positions ----------
   p hips, r hips turn [lean forward, turn, tilt], c chest, h head, lh/rh hands from the neck,
   le/re elbow direction, lf/rf feet on the floor, lk/rk knee direction. His right is your left (minus x). */
const B0={p:[0,.86,0],r:[.05,-.42,0],c:[.14,-.06,0],h:[.08,.42,0],lh:[.13,.03,.36],rh:[-.1,.02,.22],le:[.45,-1,-.1],re:[-.45,-1,-.2],lf:[.13,0,.24],rf:[-.17,0,-.26],lk:[.3,.1,1],rk:[-.5,.1,1],z:0,toe:0};
const mir=P=>{const m=a=>[-a[0],a[1],a[2]],n=a=>[a[0],-a[1],-a[2]],o={...P,p:m(P.p),r:n(P.r),c:n(P.c),h:n(P.h)};for(const k of['h','e','f','k']){o['l'+k]=m(P['r'+k]);o['r'+k]=m(P['l'+k])}if(P.arm)o.arm=P.arm=='L'?'R':'L';if(P.mv)o.mv=[-P.mv[0],P.mv[1]];return o};
const PO={},def=(k,o,b=B0)=>PO[k]={...b,...o};
const FEET={lf:[.12,0,.1],rf:[-.12,0,-.06]};
def('st',{});
def('dipL',{p:[-.1,.76,.02],r:[.12,-.35,.36],c:[.18,0,.4],h:[-.05,.35,-.15],lh:[.16,.03,.3],rh:[-.14,.05,.22],dip:1});PO.dipR=mir(PO.dipL);
def('shell',{lh:[.065,.17,.23],rh:[-.065,.17,.21],le:[.3,-1,.1],re:[-.3,-1,.1],h:[.25,.4,0],r:[.05,-.25,0]});
def('low',{lh:[.27,-.5,.16],rh:[-.27,-.5,.1],le:[.6,0,-1],re:[-.6,0,-1],h:[-.3,.3,0],c:[-.05,0,0],r:[0,-.3,0]});
def('lean',{p:[.05,.84,-.12],r:[-.28,-.4,-.1],c:[-.32,0,-.12],h:[.05,.35,0],lh:[.18,-.06,.32],rh:[-.12,-.05,.26],lf:[.16,0,.36]});
def('duck',{p:[0,.76,-.22],r:[.72,-.1,0],c:[.62,0,0],h:[-.15,0,0],lh:[.17,.06,.16],rh:[-.17,.06,.14],le:[.8,-1,-.3],re:[-.8,-1,-.3],my:'mid'});
def('dropR',{rh:[-.32,-.5,.16],re:[-.6,0,-1],r:[.05,-.2,0]});def('dropL',{lh:[.3,-.5,.22],le:[.6,0,-1]});
def('heavy',{p:[.08,.7,.14],r:[.22,-.4,0],c:[.2,0,0],lf:[.16,0,.38],rf:[-.24,0,-.55],z:-.45});
def('south',mir(PO.st));PO.south.lh[1]=.02;
def('flare',{lh:[.12,.02,.24],rh:[-.12,.02,.2],le:[1.2,-.12,0],re:[-1.2,-.12,0],r:[.05,-.1,0],h:[.1,.1,0]});
def('square',{r:[.05,0,0],h:[.08,0,0],lf:[.34,0,0],rf:[-.34,0,0],p:[0,.78,0],lh:[.15,.03,.27],rh:[-.15,.03,.27],z:-.4});
def('far',{z:-.9,mv:[0,-.45]});def('circR',{z:-.55,mv:[.55,0],lf:[.2,0,.2]});def('circL',{z:-.55,mv:[-.55,0],rf:[-.26,0,-.2]});
def('ribs',{lh:[.1,-.33,.2],rh:[-.1,-.33,.18],le:[1,-.4,-.2],re:[-1,-.4,-.2],r:[.18,-.15,0],c:[.3,0,0],h:[.1,.1,0],mood:'hurt',p:[0,.8,-.04]});
def('cageShell',{...PO.shell,p:[0,.78,-.12],c:[.3,0,0],h:[.3,.2,0],w:1,...FEET});
def('cage',{r:[-.04,-.1,0],c:[0,0,0],h:[.05,.1,0],lh:[.16,.16,.2],rh:[-.16,.16,.18],p:[0,.89,-.1],w:1,...FEET});
def('parry',{rh:[-.02,.08,.56],r:[.05,0,0],arm:'R'});
def('roll',{r:[.05,-1.05,.05],c:[.1,-.1,.1],h:[.2,.95,.05],lh:[-.05,-.36,.26],rh:[-.02,.05,.2],le:[1,-.5,.2],p:[-.05,.82,-.05]});
def('cross2',{lf:[-.2,0,.1],rf:[.2,0,-.12],z:-.6,lk:[0,.1,1],rk:[0,.1,1],p:[0,.86,0]});
def('check',{lf:[.3,.42,.34],lk:[.6,1,.7],p:[-.08,.88,-.02],r:[.02,-.4,.08]});
def('away',{h:[.15,1.35,.1],lh:[.14,.04,.26],r:[-.05,-.3,0]});
def('tired',{...PO.low,r:[.2,-.2,0],c:[.3,0,0],h:[-.1,.2,0],lh:[.2,-.44,.2],rh:[-.2,-.44,.16],mood:'open'});
def('hook',{rh:[-.4,.12,.42],re:[-1,.3,-.4],r:[.08,-.75,.04],c:[.1,-.3,0],h:[.08,.9,0],arm:'R',s:1});
PO.hookL=mir({...PO.hook,r:[.08,-.1,0],c:[.1,-.2,0],h:[.08,.3,0]});PO.hookL.lf=[.15,0,.24];PO.hookL.rf=[-.18,0,-.24];
def('jab',{lh:[.13,.06,.58],r:[.08,-.7,0],c:[.08,-.2,0],h:[.1,.8,0],p:[0,.85,.1],arm:'L',s:1});
def('cross',{rh:[-.12,.05,.58],r:[.1,.35,0],c:[.1,.35,0],h:[.1,-.55,0],lh:[.12,.05,.2],p:[0,.84,.1],arm:'R',s:1});
def('upper',{rh:[-.16,-.3,.42],re:[-.4,-1,-.6],r:[.15,-.1,.1],p:[-.04,.78,.06],c:[.15,.1,0],h:[.05,.05,0],arm:'R',s:1});
def('kick',{rf:[-.52,.94,.56],rk:[-1,.4,.6],p:[.04,.88,.02],r:[-.12,-.2,-.3],c:[0,-.1,-.1],h:[.05,.35,.3],lh:[.2,.02,.3],leg:'R',s:1,my:'long'});
def('high',{rf:[-.42,1.5,.48],rk:[-1,.6,.5],p:[.06,.9,.0],r:[-.25,-.3,-.62],c:[0,-.1,-.2],h:[.05,.35,.6],lh:[.2,.05,.25],rh:[-.2,-.3,-.1],leg:'R',s:1,my:'long'});
def('lowk',{rf:[-.42,.34,.62],rk:[-.8,.3,1],p:[.03,.86,.02],r:[-.05,-.15,-.12],leg:'R',s:1,my:'long'});
PO.kickL=mir(PO.kick);PO.highL=mir(PO.high);
def('teep',{rf:[-.02,.9,.78],rk:[0,1,.4],r:[-.25,.1,0],c:[-.05,0,0],h:[.2,-.05,0],toe:1,leg:'R',s:1,my:'long'});
def('knee',{rf:[-.12,.52,.05],rk:[0,1,1],lh:[.26,.12,.36],rh:[-.26,.12,.36],le:[1,-.4,0],re:[-1,-.4,0],r:[-.12,.1,0],h:[.1,-.1,0],p:[0,.96,.2],lf:[.1,.06,-.1],leg:'R',s:1,my:'long'});
def('spin',{r:[.08,Math.PI-.2,0],c:[.1,-.2,0],h:[.1,-.3,0],lh:[-.2,-.05,-.22],rh:[.3,-.02,-.05],le:[-.5,-1,0],re:[.5,-1,0],lf:[-.14,0,.15],rf:[.16,0,-.15],lk:[-.2,.1,-1],rk:[.2,.1,-1]});
def('elbow',{rh:[.06,.03,.24],re:[-1,.55,.9],r:[.1,-.1,0],c:[.1,.1,0],h:[.1,0,0],p:[0,.85,.2],z:.1,arm:'R'});
def('rush',{lh:[.5,.1,.3],rh:[-.52,.14,.26],le:[1,.2,-.3],re:[-1,.3,-.3],r:[.2,0,0],h:[0,0,0],p:[0,.82,.15],mood:'open',mv:[0,.14]});
def('rushFar',{...PO.rush,z:-1,lf:[.12,0,.35],rf:[-.12,.25,-.5],mv:[0,.4],my:'mid'});
def('bodyL',{lh:[.42,-.34,.38],le:[1,-.2,-.3],r:[.15,-.1,-.2],c:[.15,-.1,-.1],p:[.06,.74,.08],h:[0,.15,.1],arm:'L',s:1});
def('hold',{lh:[.3,-.3,.28],rh:[.14,-.36,.34],le:[1,-.6,0],re:[-.3,-1,.2],r:[.05,.1,0],h:[.1,-.1,0],my:'leg'});
PO.southL=mir(PO.cross);
def('shoot',{p:[0,.5,-.22],r:[1.05,0,0],c:[.35,0,0],h:[-.75,0,0],lh:[.24,-.22,.3],rh:[-.24,-.22,.3],le:[1,.2,0],re:[-1,.2,0],lf:[.12,0,.2],rf:[-.14,.04,-.8],rk:[0,-1,.5],z:.1,my:'mid'});
def('single',{...PO.shoot,p:[-.16,.54,-.12],h:[-.5,.5,0],lh:[.02,-.36,.2],rh:[-.18,-.4,.18],my:'single'});
def('hug',{r:[.2,0,-.05],c:[.15,0,0],h:[.1,-.3,-.25],lh:[.24,-.36,.5],rh:[-.24,-.36,.5],le:[1,-.2,0],re:[-1,-.2,0],z:.42,p:[.05,.82,0]});
def('armsUp',{r:[.05,0,0],h:[.1,0,0],lh:[.27,.3,.4],rh:[-.27,.3,.4],le:[1,.1,0],re:[-1,.1,0],z:.3});
def('thai',{r:[.05,0,0],h:[.15,0,0],lh:[.21,.15,.4],rh:[-.21,.15,.4],le:[.5,-1,0],re:[-.5,-1,0],z:.36});
def('tie',{rh:[-.12,.14,.52],lh:[.2,-.2,.35],r:[.15,-.1,0],z:.32});
def('grip',{rh:[-.04,-.08,.6],lh:[.2,-.1,.3],r:[.12,-.1,0],z:.2,arm:'R'});
/* ground */
const LIE={p:[0,.13,0],r:[-1.5,0,0],c:[.12,0,0],h:[.35,0,0],lf:[.17,0,.62],rf:[-.17,0,.62],lk:[.2,1,0],rk:[-.2,1,0],lh:[.12,.3,.1],rh:[-.12,.3,.1],le:[1,-.2,.6],re:[-1,-.2,.6],gd:1};
def('mCover',{...LIE,lh:[.07,.24,-.1],rh:[-.07,.24,-.1],le:[.4,.6,1],re:[-.4,.6,1],my:'mount'});
def('mBuck',{...LIE,p:[0,.36,.02],r:[-1.75,0,0],c:[.1,0,0],lh:[.24,.2,.24],rh:[-.24,.2,.24],my:'mount',lf:[.18,0,.42],rf:[-.18,0,.42],mv:[0,0,.05]});
def('mPush',{...LIE,lh:[.13,.56,-.1],rh:[-.13,.56,-.1],my:'mount'});
def('mFlat',{...LIE,rh:[-.36,-.02,-.24],re:[-1,-.1,.4],lh:[.2,.24,.24],lf:[.14,0,.78],rf:[-.14,0,.78],lk:[1,.4,0],rk:[-1,.4,0],my:'side'});
def('mUnder',{...LIE,r:[-1,.15,0],c:[.35,0,0],h:[.35,0,0],rh:[-.4,-.22,-.05],lh:[.2,.05,.42],my:'side'});
const TUR={p:[0,.36,0],r:[1.35,Math.PI,0],c:[.2,0,0],h:[.1,0,0],lh:[-.17,-.3,-.08],rh:[.17,-.3,-.08],le:[-.7,0,.6],re:[.7,0,.6],lf:[-.15,.02,.38],rf:[.15,.02,.38],lk:[-.2,-1,-.8],rk:[.2,-1,-.8],my:'behind',gd:1};
def('turtle',TUR);def('mTurn',{...TUR,p:[0,.16,0],r:[1.5,Math.PI,.12],c:[.05,0,0],h:[-.25,.3,0],lh:[-.3,-.05,-.18],rh:[.28,-.05,-.24],lf:[-.17,.02,.8],rf:[.17,.02,.8],my:'backmount'});
def('chin',{...TUR,p:[0,.14,.0],r:[-.22,Math.PI,0],c:[.05,0,0],h:[-.3,0,0],lh:[-.12,.02,-.22],rh:[.12,.02,-.22],le:[-.6,-1,0],re:[.6,-1,0],lf:[-.22,0,-.72],rf:[.22,0,-.72],lk:[-.3,1,0],rk:[.3,1,0],my:'back'});
def('guard',{...LIE,lf:[.13,.3,.72],rf:[-.13,.34,.72],lk:[1,.7,-.1],rk:[-1,.7,-.1],lh:[.17,.5,.12],rh:[-.17,.5,.12],my:'inguard'});
const KN={p:[0,.42,-.12],r:[.1,0,0],c:[.1,0,0],h:[.35,0,0],lf:[.2,.02,-.42],rf:[-.2,.02,-.42],lk:[.4,-1,1],rk:[-.4,-1,1],lh:[.15,-.42,.32],rh:[-.15,-.42,.32],le:[1,.1,-.3],re:[-1,.1,-.3],my:'guard',gd:1};
def('bTall',{...KN,r:[-.05,0,0],lh:[.16,-.46,.24],rh:[-.16,-.46,.24]});def('bLow',{...KN,r:[.85,0,0],c:[.35,0,0],h:[.2,0,0],lh:[.26,-.24,.26],rh:[-.26,-.24,.26]});
def('bOne',{...KN,r:[.5,0,0],rh:[-.05,-.36,.42],lh:[.42,-.4,-.05],h:[.1,0,0]});def('bMat',{...KN,r:[.6,0,.08],rh:[-.36,-.62,.38],re:[-1,.2,0],h:[.1,.1,0],lh:[.18,-.3,.3]});
def('bArm',{...KN,r:[.35,0,0],rh:[-.02,-.4,.5],h:[.2,0,0],arm:'R'});def('bPunch',{...KN,rh:[-.38,.32,.02],re:[-1,.3,-.5],lh:[.12,-.42,.36],r:[.25,-.3,0],h:[.3,.3,0],arm:'R',mood:'open'});
def('bMount',{...KN,p:[0,.4,.16],lf:[.3,.02,-.16],rf:[-.3,.02,-.16],r:[.2,0,0],lh:[.16,-.36,.34],rh:[-.16,-.36,.34],my:'under'});
def('bStand',{z:-.15,h:[.55,0,0],r:[.15,0,0],c:[.2,0,0],lf:[.24,0,.1],rf:[-.24,0,-.1],lh:[.2,-.15,.36],rh:[-.2,-.1,.3],my:'guard',gd:1});
def('bSide',{p:[-.78,.3,.3],r:[.95,Math.PI/2,0],c:[.35,0,0],h:[-.45,.55,0],lh:[.34,-.34,.2],rh:[.34,-.34,-.3],le:[0,0,1],re:[0,0,-1],lf:[-1.3,.02,.55],rf:[-1.25,.02,.05],lk:[1,-.6,0],rk:[1,-.6,0],my:'under',gd:1});
PO.southJ=mir(PO.jab);PO.southH=mir(PO.hookL);PO.lowkL=mir(PO.lowk);PO.heavyS=mir(PO.heavy);PO.leanS=mir(PO.lean);def('southC',{...PO.south,z:-.55,mv:[-.55,0]});
def('half',{...LIE,lf:[.2,.1,.62],rf:[-.06,.28,.72],lk:[1,.8,0],rk:[-.6,1,0],lh:[.12,.32,.26],rh:[-.2,.28,.22],my:'inguard'});
def('openG',{...LIE,lf:[.2,.62,.5],rf:[-.2,.7,.48],lk:[.7,.4,.2],rk:[-.7,.4,.2],h:[.6,0,0],lh:[.2,.34,.3],rh:[-.2,.34,.3],my:'over'});
def('seat',{p:[0,.13,0],r:[.2,0,0],c:[.2,0,0],h:[-.2,0,0],lf:[.3,0,.56],rf:[-.3,0,.5],lk:[.7,1,0],rk:[-.7,1,0],lh:[.2,-.08,.48],rh:[-.2,-.08,.48],my:'over',gd:1});
def('bHalf',{...PO.bLow,p:[.08,.3,-.05],r:[1,.1,0],h:[0,.5,0]});
def('bKnee',{...KN,p:[-.3,.62,.02],r:[.2,.35,0],lf:[.02,.3,-.12],lk:[.2,0,1],rf:[-.62,0,.25],rk:[-.5,1,.4],lh:[.12,-.42,.36],rh:[-.1,-.42,.34],my:'under'});
def('front',{...KN,p:[0,.42,-.45],r:[1.3,0,0],c:[.2,0,0],h:[-.15,0,0],lh:[.24,-.36,.04],rh:[-.24,-.36,.04],lf:[.18,.02,-.85],rf:[-.18,.02,-.85],my:'fronth'});
/* the same moment from a fighter in the opposite stance */
const PAIR={dipL:'dipR',dropL:'dropR',hook:'hookL',kick:'kickL',high:'highL',circR:'circL'};for(const k in{...PAIR})PAIR[PAIR[k]]=k;
const opposite=n=>PO['~'+n]||(PO['~'+n]=mir(PO[PAIR[n]||n]));
/* where you are in each spot: [x,z,facing], and your own pose */
const ME0={...B0,lh:[.24,.02,.46],rh:[-.25,.04,.42],h:[.12,.42,0]};
const kneel=(o)=>({...B0,p:[0,.42,0],r:[.32,0,0],c:[.25,0,0],h:[.5,0,0],lf:[.27,.02,-.3],rf:[-.27,.02,-.3],lk:[.5,-1,1],rk:[-.5,-1,1],lh:[.2,-.16,.4],rh:[-.2,-.16,.4],...o});
const lie=(o)=>({...B0,p:[0,.12,0],r:[-1.35,0,0],c:[.22,0,0],h:[.55,0,0],lf:[.2,.42,.78],rf:[-.2,.42,.78],lk:[1,.8,-.2],rk:[-1,.8,-.2],lh:[.26,.12,.36],rh:[-.26,.12,.36],le:[1,-.4,.3],re:[-1,-.4,.3],...o});
const MY={stand:[0,1.3,Math.PI,ME0],long:[0,1.72,Math.PI,ME0],mid:[0,1.5,Math.PI,ME0],leg:[0,1.1,Math.PI,{...ME0,rf:[-.28,.86,.72],rk:[0,1,.6],p:[0,.88,0],r:[-.15,-.3,0]}],single:[0,.72,Math.PI,{...ME0,lf:[.16,.12,.36],lh:[.18,-.1,.36],rh:[-.18,-.1,.36],h:[.55,.4,0],p:[0,.86,-.1]}],
 mount:[0,.1,Math.PI,kneel({p:[0,.4,0]})],side:[.95,-.3,-Math.PI/2,kneel({p:[0,.55,-.05],r:[.4,0,0],h:[.4,.1,0],lh:[.3,-.3,.42],rh:[-.3,-.3,.42]})],behind:[0,.55,Math.PI,kneel({p:[0,.5,0],r:[.4,0,0]})],backmount:[0,.12,Math.PI,kneel({p:[0,.42,0]})],
 back:[0,.66,Math.PI,{...lie(),p:[0,.14,0],r:[-.15,0,0],c:[.1,0,0],h:[.1,0,0],lf:[.3,.12,.72],rf:[-.3,.12,.72],lk:[1,1,0],rk:[-1,1,0],lh:[.2,-.02,.34],rh:[-.2,-.02,.34]}],
 over:[0,1.15,Math.PI,{...ME0,r:[.25,-.3,0],h:[.5,.3,0],p:[0,.84,-.05]}],fronth:[0,.66,Math.PI,kneel({p:[0,.62,-.05],r:[.45,0,0],lh:[.24,-.3,.4],rh:[-.24,-.3,.4]})],
 inguard:[0,.42,Math.PI,kneel({p:[0,.44,0],r:[.25,0,0]})],guard:[0,.42,Math.PI,lie()],under:[0,.52,Math.PI,lie({lf:[.17,0,.5],rf:[-.17,0,.5],lk:[.2,1,0],rk:[-.2,1,0]})]};
/* what you look at in each spot */
const lookAt=(P,J)=>{const t=J.N.clone().lerp(J.hd,P.gd?.55:.35);if(!P.gd){t.x*=P.dip?.42:.3;const low=P.my=='long'?.3:P.my=='mid'?.16:.05;t.y=Math.max(.85,t.y-low)}else if(P.my=='side'||P==PO.bSide)t.x*=.6;return t};
