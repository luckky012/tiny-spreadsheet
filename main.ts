import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const[VE,DE,RE,NE,AE,UE,CE]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const ie=v=>v?.e!==undefined,fi=x=>isFinite(x)?x:UE,wh=v=>Math.trunc(v),fl=Math.floor,th=e=>{throw e};
const RX=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v==null?0:ie(v)?th(v):typeof v=='boolean'?v?1:0:(m=RX.exec(v))?m[2]?+m[1]/100:+m[1]:th(VE);
const tt=v=>typeof v=='string'?v:v==null?'':ie(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tb=v=>typeof v=='boolean'?v:ie(v)?th(v):v==null?false:typeof v=='number'?v!=0:{TRUE:true,FALSE:false}[v.toUpperCase()]??th(VE);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=y=>typeof y=='number'?0:typeof y=='string'?'':false;
const od=(a,b)=>{if(a==null){if(b==null)return 0;a=bl(b)}else if(b==null)b=bl(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const ty=(a,b)=>a!=null&&b!=null&&!ie(a)&&!ie(b)&&rk(a)==rk(b);
const bn=(o,a,b)=>{if(o=='&')return tt(a)+tt(b);if('<=>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const c=od(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(o)]}const x=tn(a),y=tn(b);if(o=='/')return y==0?DE:fi(x/y);if(o!='^')return fi(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0)return y==0?UE:y<0?DE:0;const p=x**y;return p!=p?UE:fi(p)};
const rc=n=>n[0]=='g'?n[1]:null;
let m,CL,CI;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<[=>]?|>=|[-+*/^&=<>%(),]))/y;
const ct=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[];let i=0;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let x=n();while(t[i]&&o.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const pr=()=>{const q=t[i++];
if(q[1])return['l',+q[1]];
if(q[2])return['l',q[2].slice(1,-1).split('""').join('"')];
if(q[3]){const z=q[3].replace(/\$/g,'').split(':'),p=ct(z[0]),r=z[1]?ct(z[1]):p,a=Math.min(p[0],r[0]),b=Math.min(p[1],r[1]);return['g',{c1:a,r1:b,c2:Math.max(p[0],r[0]),r2:Math.max(p[1],r[1])},z[1]?0:1]}
if(q[4]){const w=q[4].toUpperCase();if(!op('('))return['l',{TRUE:true,FALSE:false}[w]??NE];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
if(q[5]=='('){const e=cm();i++;return e}throw 0};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:pr();
const pc=()=>{let x=un();for(;op('%');i++)x=['p',x];return x};
let cm=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cm=bin(cm,o);
return cm()}
const ad=(c,r,d)=>{const x=CL.get(r<<5|c);if(x&&x.f)d.add(x)};
const wk=(n,d)=>{const k=n[0];if(k=='g'){const q=n[1];if(n[2])ad(q.c1,q.r1,d);else for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)ad(c,r,d)}else if(k=='b')wk(n[2],d),wk(n[3],d);else if(k=='n')wk(n[2],d);else if(k=='p')wk(n[1],d);else if(k=='f')n[2].forEach(a=>wk(a,d))};
const get=(c,r)=>{const x=CL.get(r<<5|c);if(!x)return null;if(!x.f)return x.v;if(CI.has(x))return CE;if(!('v'in x)){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v};
const ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?get(n[1].c1,n[1].r1):VE;if(k=='n')return n[1]=='+'?ev(n[2]):-tn(ev(n[2]))||0;if(k=='p')return tn(ev(n[1]))/100;if(k=='f')return(F[n[1]]||(_=>NE))(n[2]);return bn(n[1],ev(n[2]),ev(n[3]))};
const cl=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cl(q)){if(ie(v))throw v;typeof v=='number'&&o.push(v)}}else o.push(tn(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!ty(x,v))continue;const o=od(x,v);if(t?o*t<=0:o==0){if(t)f=k;else return k}else if(t)break}return f};
const ck=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(ck(a,1,2))return VE;const t=tt(ev(a[0])),n=a.length==2?wh(tn(ev(a[1]))):1;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(ck(a,1,1))return VE;let n=fl(tn(ev(a[0])));if(n<61||n>2958465)return UE;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const F={SUM:a=>fi(nm(a).reduce((s,v)=>s+v,0)),AVERAGE:a=>{const x=nm(a);return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):DE},MIN:a=>{const x=nm(a);return x.length?Math.min(...x):0},MAX:a=>{const x=nm(a);return x.length?Math.max(...x):0},COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))if(typeof v=='number')n++;continue}try{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'){tn(v);n++}}catch{}}return n},IF:a=>{if(ck(a,2,3))return VE;const c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{if(ck(a,3,4))return VE;const v=ev(a[0]);if(ie(v))return v;if(v==null)return AE;const q=rc(a[1]);if(!q)return VE;const c=wh(tn(ev(a[2]))),p=a.length==4?tb(ev(a[3])):true;if(c<1)return VE;if(c>q.c2-q.c1+1)return RE;const k=lk(v,cl({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?AE:get(q.c1+c-1,q.r1+k)},INDEX:a=>{if(ck(a,2,3))return VE;const q=rc(a[0]);if(!q)return VE;let r=wh(tn(ev(a[1]))),c=1;if(a.length==3)c=wh(tn(ev(a[2])));else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return VE;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return RE;return get(q.c1+c-1,q.r1+r-1)},MATCH:a=>{if(ck(a,2,3))return VE;const v=ev(a[0]);if(ie(v))return v;if(v==null)return AE;const q=rc(a[1]);if(!q)return VE;let t=1;if(a.length==3)t=Math.sign(wh(tn(ev(a[2]))));if(q.r1!=q.r2&&q.c1!=q.c2)return AE;const k=lk(v,cl(q),t);return k<0?AE:k+1},CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cl(q):[ev(n)])s+=tt(v)}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(ck(a,1,1))return VE;return tt(ev(a[0])).length},DATE:a=>{if(ck(a,3,3))return VE;const p=a.map(n=>wh(tn(ev(n))));if(p[0]<1900||p[0]>9999)return UE;const s=p[0]*12+p[1]-1,y=fl(s/12),z=new Date(0).setUTCFullYear(y,s-y*12,1)/864e5+p[2]+25568;return z>=61&&z<=2958465?z:UE},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const fm=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v+'';
function wb(t){CL=new Map();CI=new Set();const o=[];for(const[,f,s]of t.matchAll(/(\w+)\t(.*)/g)){const c=f.charCodeAt(0)-64,r=+f.slice(1),x={};if(s[0]=='='){try{x.a=ps(s.slice(1))}catch{x.a=['l',VE]}x.f=1;o.push([f,c,r])}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);CL.set(r<<5|c,x)}
const A=[...CL.values()].filter(x=>x.f);for(const x of A){const sn=new Set();let h=0;const go=y=>{if(sn.has(y))return;sn.add(y);const d=new Set();wk(y.a,d);for(const z of d){if(z===x)h=1;else go(z)}};go(x);if(h)CI.add(x)}
return o.map(([f,c,r])=>f+'\t'+fm(get(c,r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
