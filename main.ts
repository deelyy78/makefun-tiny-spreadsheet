import fs from'fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR,O=E.MAKEFUN_OUTPUT_DIR,D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},ie=v=>v&&v.e,fi=x=>isFinite(x)?x:U,EP=-2209161600000,TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,cr=s=>[s.charCodeAt()-64,+s.slice(1)];
const pa=s=>{
const a=[];let m;TR.lastIndex=0;
while(m=TR.exec(s)){const k=m.findIndex((x,j)=>j&&x!=null),v=m[k];a.push(k==1?[0,+v]:k==2?[1,v.slice(1,-1).replaceAll('""','"')]:k==3?[2,v.replaceAll('$','')]:k==4?[3,v.toUpperCase()]:[4,v])}
let i=0;const Q=[],B=o=>'111233445'['=<>&+-*/^'.indexOf(o[0])]||0,io=v=>a[i]?.[1]==v&&a[i][0]==4;
const e=d=>{
let t=a[i++],l;
if(t[0]<2)l=[0,t[1]];
else if(t[0]==2){const u=cr(t[1]);let v=u;if(io(':')){i++;v=cr(a[i++][1])}l=[v==u?1:2,Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])];Q.push(l)}
else if(t[0]==3){
if(io('(')){i++;const g=[];while(!io(')')){g.push(e(0));if(!io(','))break;i++}i++;l=[6,t[1],g]}
else l=[0,{TRUE:true,FALSE:false}[t[1]]??N];
}
else if(t[1]=='(')l=e(0),i++
else if(/[-+]/.test(t[1])){const x=e(6);l=t[1]=='+'?x:[5,'-',[0,0],x]}
else throw 0;
while(a[i]){const o=a[i][1];if(o=='%'){i++;l=[4,l];continue}const b=B(o);if(!b||b<=d)break;i++;l=[5,o,l,e(b)]}
return l;
};
const r=e(0);
if(i<a.length)throw 0;
return[r,Q];
}
const wb=text=>{
const M=new Map();
for(const ln of text.split('\n'))if(ln){const[f,s]=ln.split('\t'),[c,r]=cr(f),x={c,r,f};
if(s[0]=='=')[x.a,x.q]=pa(s.slice(1))
else x.v=s[0]=="'"?s.slice(1):({TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s));
M.set(r*32+c,x);
}
const F=[...M.values()].filter(x=>x.a),L=F.length;
const dp=F.map(x=>{const o=new Set();
for(const g of x.q)for(const[j,y]of F.entries())if(y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])o.add(j);
return o;
}),ci=new Set();
for(let v=0;v<L;v++){const s=new Set(),k=[...dp[v]];while(k.length){const w=k.pop();if(w==v){ci.add(F[v]);break}if(!s.has(w))s.add(w),k.push(...dp[w])}}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>+v===v?v:v===null?0:ie(v)?v:v===!!v?(v?1:0):((m)=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v)),
tt=v=>''+v===v?v:v===null?'':ie(v)?v:v===!!v?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)),
tb=v=>v===!!v?v:ie(v)?v:v===null?false:+v===v?v!=0:({TRUE:true,FALSE:false}[v.toUpperCase()]??V),
rk=v=>+v===v?0:''+v===v?1:2,
zd=(v,o)=>v===null?[0,'',false][rk(o)]:v,ord=(a,b)=>{a=zd(a,b);b=zd(b,a);const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)return a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0;return a<b?-1:a>b?1:0},rc=n=>n[0]>0&&n[0]<3?[2,...n.slice(1)]:null,
co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o},
ag=f=>a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(ie(v))return v;if(+v===v)o.push(v)}}else{const v=tn(ev(n));if(ie(v))return v;o.push(v)}}return f(o)},
lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x===null||ie(x)||rk(x)-rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
wn=x=>((v)=>ie(v)?v:Math.trunc(v))(tn(ev(x))),
ck=(a,l,h)=>a.length<l||a.length>h,
vt=a=>{const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;return[v,q]},sd=(a,l)=>{if(ck(a,1,2))return V;const t=tt(ev(a[0]));if(ie(t))return t;const n=a.length==2?wn(a[1]):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)},
sm=x=>x.reduce((s,y)=>s+y,0),pt=(a,k)=>{if(ck(a,1,1))return V;let n=tn(ev(a[0]));if(ie(n))return n;n|=0;if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},FN={__proto__:null,
SUM:ag(x=>fi(sm(x))),
AVERAGE:ag(x=>x.length?fi(sm(x)/x.length):D),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of co(q))n+=+v===v;else{const v=ev(x);n+=+v===v||v===!!v||''+v===v&&NT.test(v)?1:0}}return n},
IF:a=>{if(ck(a,2,3))return V;const c=tb(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return V;const w=vt(a);if(ie(w))return w;const v=w[0],q=w[1],c=wn(a[2]);if(ie(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(ie(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,co([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]),c=1;if(ie(r))return r;if(a.length==3){c=wn(a[2]);if(ie(c))return c}else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;const w=vt(a);if(ie(w))return w;const v=w[0],q=w[1];let t=1;if(a.length==3){t=wn(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=tt(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;const p=a.map(wn),e=p.find(ie);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},fm=v=>ie(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):''+v===v?JSON.stringify(v):''+v;
function bi(op,a,b){if(op=='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t}
if(/^[=<>]/.test(op)){if(ie(a))return a;if(ie(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;
if(op=='/')return y==0?D:fi(x/y);
if(op=='^'){if(x==0)return y==0?U:y<0?D:0;const p=x**y;return p!=p?U:fi(p)}
return fi(op=='+'?x+y:op=='-'?x-y:x*y);
}
const ev=n=>{const k=n[0];if(k==0)return n[1];if(k==1)return gv(n[1],n[2]);if(k==2)return V;
if(k==4){const x=tn(ev(n[1]));return ie(x)?x:x/100}
if(k==6){const f=FN[n[1]];return f?f(n[2]):N}
return bi(n[1],ev(n[2]),ev(n[3]));
}
function gv(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return C;if(x.v==null)x.v=ev(x.a)??0;return x.v;
}
return F.map(x=>`${x.f}\t${fm(gv(x.c,x.r))}\n`).join('');
}
fs.readdirSync(I).map(id=>{const o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
