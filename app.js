'use strict';
(()=>{
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];

/* ---- تقویم شمسی ---- */
const BR=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
const dv=(a,b)=>~~(a/b), md=(a,b)=>a-~~(a/b)*b;
function jc(jy){let gy=jy+621,lj=-14,jp=BR[0],jm,jump,n,i;
 for(i=1;i<BR.length;i++){jm=BR[i];jump=jm-jp;if(jy<jm)break;lj+=dv(jump,33)*8+dv(md(jump,33),4);jp=jm}
 n=jy-jp;lj+=dv(n,33)*8+dv(md(n,33)+3,4);if(md(jump,33)===4&&jump-n===4)lj++;
 const march=20+lj-(dv(gy,4)-dv((dv(gy,100)+1)*3,4)-150);
 if(jump-n<6)n=n-jump+dv(jump+4,33)*33;
 let leap=md(md(n+1,33)-1,4);if(leap===-1)leap=4;return{leap,gy,march}}
function g2d(y,m,d){const x=dv((y+dv(m-8,6)+100100)*1461,4)+dv(153*md(m+9,12)+2,5)+d-34840408;return x-dv(dv(y+100100+dv(m-8,6),100)*3,4)+752}
function d2g(n){let j=4*n+139361631;j+=dv(dv(4*n+183187720,146097)*3,4)*4-3908;const i=dv(md(j,1461),4)*5+308,gm=md(dv(i,153),12)+1;return{gy:dv(j,1461)-100100+dv(8-gm,6)}}
function j2d(y,m,d){const r=jc(y);return g2d(r.gy,3,r.march)+(m-1)*31-dv(m,7)*(m-7)+d-1}
function d2j(n){const gy=d2g(n).gy;let jy=gy-621;const r=jc(jy);let k=n-g2d(gy,3,r.march);
 if(k>=0){if(k<=185)return{jy,jm:1+dv(k,31),jd:md(k,31)+1};k-=186}else{jy--;k+=179;if(r.leap===1)k++}
 return{jy,jm:7+dv(k,30),jd:md(k,30)+1}}
const mLen=(y,m)=>m<=6?31:m<=11?30:(jc(y).leap===0?30:29);
const MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const MS=['فرو','ارد','خرد','تیر','مرد','شهر','مهر','آبا','آذر','دی','بهم','اسف'];
const WD=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
const pad=n=>String(n).padStart(2,'0');
const tN=()=>{const d=new Date();return g2d(d.getFullYear(),d.getMonth()+1,d.getDate())};
const today=()=>d2j(tN());
const dk=j=>`${j.jy}-${pad(j.jm)}-${pad(j.jd)}`, mk=(y,m)=>`${y}-${pad(m)}`;
const pd=s=>{const a=s.split('-').map(Number);return{jy:a[0],jm:a[1],jd:a[2]}};
const dn=s=>{const p=pd(s);return j2d(p.jy,p.jm,p.jd)};
const fD=(s,y)=>{const p=pd(s);return `${p.jd} ${MN[p.jm-1]}${y?' '+p.jy:''}`};
function rel(s){const d=tN()-dn(s);return d===0?'امروز':d===1?'دیروز':d>1&&d<7?WD[(dn(s)+2)%7]:fD(s,pd(s).jy!==today().jy)}
const prevM=({jy,jm})=>jm===1?{jy:jy-1,jm:12}:{jy,jm:jm-1};

/* ---- قالب‌بندی ---- */
const grp=n=>String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g,'٬');
const num=(n,sg)=>`<span class="num">${n<0?'−':sg&&n>0?'+':''}${grp(n)}</span>`;
function short(n){const a=Math.abs(n),s=n<0?'−':'';
 for(const[u,w]of[[1e9,'میلیارد'],[1e6,'میلیون']])if(a>=u){const v=a/u;return `<span class="num">${s}${String(+v.toFixed(v<100?1:0)).replace('.','٫')}</span> ${w}`}
 return num(n)}
function words(n){if(!n)return 'مبلغ به تومان';const p=[];let r=n;
 for(const[u,w]of[[1e9,'میلیارد'],[1e6,'میلیون'],[1e3,'هزار']]){const q=Math.floor(r/u);if(q){p.push(grp(q)+' '+w);r-=q*u}}
 if(r)p.push(String(r));return p.join(' و ')+' تومان'}
const toEn=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const pAmt=s=>{const d=toEn(s).replace(/\D/g,'').slice(0,15);return d?+d:0};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hA=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const I={x:'<path d="M18 6L6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',chev:'<path d="M15 6l-6 6 6 6"/>',chevR:'<path d="M9 6l6 6-6 6"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 tag:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 rep:'<path d="M17 2l4 4-4 4"/><path d="M3 12v-2a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 12v2a4 4 0 0 1-4 4H3"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 ul:'<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',bk:'<path d="M21 5H8l-6 7 6 7h13a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="M17 9l-6 6M11 9l6 6"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24">${I[n]}</svg>`;

/* ---- داده ---- */
const KEY='ako-finance-v1',NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const PAL=['#f59e0b','#fb7185','#a78bfa','#facc15','#38bdf8','#f472b6','#34d399','#c084fc','#f87171','#60a5fa','#fb923c','#22d3ee','#a3e635','#94a3b8'];
const EMO='🛒 🍔 ☕ 🍕 🏠 💡 🔥 💧 📶 🚕 ⛽ 🚌 🚗 🛍️ 👕 💊 🏥 🎬 🎮 ✈️ 🏖️ 💳 🏦 📱 🎁 🎓 📚 👶 🐾 💇 🏋️ 🔧 🧾 📦 💼 💻 💰 📈 🪙 🤝 🎉 ❤️'.split(' ');
const DEF=[['food','e','خوراک','🛒',0],['cafe','e','رستوران و کافه','🍔',1],['rent','e','اجاره و مسکن','🏠',2],['bills','e','قبوض','💡',3],
 ['trans','e','رفت‌وآمد','🚕',4],['shop','e','خرید','🛍️',5],['health','e','سلامت','💊',6],['fun','e','تفریح','🎬',7],['loan','e','قسط و بدهی','💳',8],
 ['subs','e','اشتراک‌ها','📱',9],['gift','e','هدیه','🎁',10],['e_other','e','سایر','📦',13],['salary','i','حقوق','💼',6],['free','i','درآمد آزاد','💻',11],['i_other','i','سایر','💰',12]];
const fresh=()=>({v:1,start:0,tx:[],rec:[],pin:null,lastBk:0,cats:DEF.map(([id,t,name,emoji,c])=>({id,t,name,emoji,color:PAL[c],budget:0}))});
const fix=d=>{const f=fresh();for(const k in f)if(d[k]===undefined)d[k]=f[k];return d};
let S;try{S=fix(JSON.parse(localStorage.getItem(KEY))||fresh())}catch(e){S=fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('ذخیره نشد! حافظه پره')}}
const NOC={name:'نامشخص',emoji:'❔',color:'#94a3b8'};
const cat=id=>S.cats.find(c=>c.id===id)||NOC;
const mTx=k=>S.tx.filter(t=>t.d.startsWith(k+'-'));
function sums(l){let i=0,e=0;for(const t of l)t.t==='i'?i+=t.a:e+=t.a;return{i,e,s:i-e,r:i?Math.round((i-e)/i*100):null}}
function byCat(l,t){const m={};for(const x of l)if(x.t===t)m[x.c]=(m[x.c]||0)+x.a;return Object.entries(m).map(([c,a])=>({id:c,c:cat(c),a})).sort((x,y)=>y.a-x.a)}
const bal=()=>S.tx.reduce((b,t)=>b+(t.t==='i'?t.a:-t.a),S.start);
const sortD=l=>l.sort((a,b)=>b.d.localeCompare(a.d)||b.ts-a.ts);
// برای ماه جاری، ماه قبل رو تا همین روز مقایسه می‌کنیم که مقایسه منصفانه باشه
function prevList(){const t=today(),p=prevM(sel);let l=mTx(mk(p.jy,p.jm));if(sel.jy===t.jy&&sel.jm===t.jm)l=l.filter(x=>pd(x.d).jd<=t.jd);return{l,p}}

/* ---- وضعیت رابط ---- */
const T0=today();
let view='home',sel={jy:T0.jy,jm:T0.jm},rep='m',ySel=0,flt={q:'',t:'a'},an=true;

const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1900)};
const buzz=(ms=12)=>navigator.vibrate&&navigator.vibrate(ms);
const shake=el=>{if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
function ask(t,p,ok='تأیید'){return new Promise(res=>{const d=$('#dialog');
 d.innerHTML=`<div class="dlg"><h4>${t}</h4>${p?`<p>${p}</p>`:''}<div class="btns"><button class="btn dg s" data-r="1">${ok}</button><button class="btn gh" data-r="0">انصراف</button></div></div>`;
 d.classList.add('open');d.onclick=e=>{const b=e.target.closest('[data-r]');if(!b&&e.target!==d)return;d.classList.remove('open');res(!!b&&b.dataset.r==='1')}})}

/* ---- شیت پایین ---- */
let sOpen=false;const SB=$('#sheetBody');
function sheet(){if(!sOpen){history.pushState({s:1},'');sOpen=true}$('#sheet').classList.add('open');SB.oninput=null;SB.onclick=null;$('.panel').scrollTop=0}
const close=()=>{if(sOpen)history.back()};
addEventListener('popstate',()=>{if(sOpen){sOpen=false;$('#sheet').classList.remove('open')}});
const head=(t,back)=>`<div class="st">${back?`<button class="x" data-x="back">${ic('chevR')}</button>`:''}<span style="flex:1;${back?'margin-right:10px':''}">${t}</span><button class="x" data-x="close">${ic('x')}</button></div>`;
const seg=(v,a,b)=>`<div class="seg"><button class="${v==='e'?'on e':''}" data-x="t" data-v="e">${a||'هزینه'}</button><button class="${v==='i'?'on i':''}" data-x="t" data-v="i">${b||'درآمد'}</button></div>`;
const catGrid=(t,c)=>`<div class="cats">${S.cats.filter(x=>x.t===t).map(x=>`<button class="cat ${c===x.id?'on':''}" style="--c:${x.color};--cb:${hA(x.color,.16)}" data-x="c" data-v="${x.id}"><span class="e">${x.emoji}</span>${esc(x.name)}</button>`).join('')}</div>`;
const amtIn=(a,t)=>`<div class="ab"><input id="amt" class="ai ${t||''}" inputmode="numeric" autocomplete="off" placeholder="0" value="${a?grp(a):''}"><div class="aw" id="aw">${words(a)}</div></div>`;
function onAmt(e,o){if(e.target.id!=='amt')return;o.a=pAmt(e.target.value);e.target.value=o.a?grp(o.a):'';$('#aw').textContent=words(o.a)}

/* تراکنش */
function txSheet(tx,o={}){sheet();const t0=today(),isCur=sel.jy===t0.jy&&sel.jm===t0.jm;
 const ed=tx?{...tx}:{t:'e',a:0,c:null,d:isCur?dk(t0):mk(sel.jy,sel.jm)+'-01',n:'',...(o.pre||{})};
 let cal=false,cv=pd(ed.d);
 function calH(){const{jy,jm}=cv,off=(j2d(jy,jm,1)+2)%7,td=dk(today());let h='شیدسچپج'.split('').map(w=>`<span>${w}</span>`).join('')+'<span></span>'.repeat(off);
  for(let d=1;d<=mLen(jy,jm);d++){const k=`${mk(jy,jm)}-${pad(d)}`;h+=`<button class="${k===ed.d?'on':''} ${k===td?'t':''}" data-x="pick" data-v="${k}">${d}</button>`}
  return `<div class="cal"><div class="calh"><button class="x" data-x="cm" data-v="-1">${ic('chevR')}</button>${MN[jm-1]} ${jy}<button class="x" data-x="cm" data-v="1">${ic('chev')}</button></div><div class="calg">${h}</div></div>`}
 function draw(){if(ed.c&&cat(ed.c).t!==ed.t)ed.c=null;const td=dk(today()),yd=dk(d2j(tN()-1)),oth=ed.d!==td&&ed.d!==yd;
  SB.innerHTML=head(tx?'ویرایش تراکنش':o.rec?'ثبت '+esc(o.rec.name):'تراکنش جدید')+seg(ed.t)+amtIn(ed.a,ed.t)+
  `<div class="lb">دسته</div>${catGrid(ed.t,ed.c)}<div class="lb">تاریخ</div>
  <div class="chips"><button class="chip ${ed.d===td?'on':''}" data-x="d" data-v="${td}">امروز</button><button class="chip ${ed.d===yd?'on':''}" data-x="d" data-v="${yd}">دیروز</button><button class="chip ${oth?'on':''}" data-x="cal">${ic('cal','s')}${oth?fD(ed.d,true):'انتخاب روز'}</button></div>
  ${cal?calH():''}<div class="fd">${ic('tag')}<input id="note" maxlength="80" placeholder="توضیح (اختیاری)" value="${esc(ed.n)}"></div>
  <button class="btn" data-x="save">${tx?'ذخیره تغییرات':'ثبت'}</button>${tx?`<button class="btn dg mt" data-x="del">${ic('trash')} حذف</button>`:''}`}
 SB.oninput=e=>{onAmt(e,ed);if(e.target.id==='note')ed.n=e.target.value};
 SB.onclick=async e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x,v=b.dataset.v;
  if(x==='close')return close();
  if(x==='t'){ed.t=v;draw()}
  if(x==='c'){ed.c=v;$$('.cat',SB).forEach(el=>el.classList.toggle('on',el.dataset.v===v))}
  if(x==='d'||x==='pick'){ed.d=v;cal=false;draw()}
  if(x==='cal'){cal=!cal;cv=pd(ed.d);draw()}
  if(x==='cm'){let m=cv.jm+ +v,y=cv.jy;if(m<1){m=12;y--}if(m>12){m=1;y++}cv={jy:y,jm:m};draw()}
  if(x==='save'){if(!ed.a){shake($('#amt'));return toast('مبلغ رو وارد کن')}if(!ed.c){shake($('.cats',SB));return toast('یه دسته انتخاب کن')}
   const r={id:tx?tx.id:uid(),t:ed.t,a:ed.a,c:ed.c,d:ed.d,n:(ed.n||'').trim(),ts:tx?tx.ts:Date.now()};
   const rid=o.rec?o.rec.id:tx&&tx.r;if(rid)r.r=rid;
   if(tx)S.tx[S.tx.findIndex(z=>z.id===tx.id)]=r;else S.tx.push(r);
   if(o.rec)o.rec.last=mk(today().jy,today().jm);
   save();close();buzz();toast(tx?'ذخیره شد':'ثبت شد ✓');render();
   if(S.tx.length===1&&navigator.storage&&navigator.storage.persist)navigator.storage.persist()}
  if(x==='del'&&await ask('این تراکنش حذف بشه؟','','حذف')){S.tx=S.tx.filter(z=>z.id!==tx.id);save();close();toast('حذف شد');render()}};
 draw();if(!tx)$('#amt').focus()}

/* موجودی اولیه */
function startSheet(){sheet();const o={a:S.start};
 SB.innerHTML=head('موجودی اولیه حساب')+'<p class="hint">موجودی حسابت قبل از شروع ثبت تراکنش‌ها چقدر بود؟</p>'+amtIn(o.a)+'<button class="btn" data-x="ok">ذخیره</button>';
 SB.oninput=e=>onAmt(e,o);SB.onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(x==='close')close();if(x==='ok'){S.start=o.a;save();close();render();toast('ذخیره شد')}}}

/* دسته‌ها */
function catsSheet(tab='e'){sheet();
 const draw=()=>{SB.innerHTML=head('دسته‌ها و بودجه')+seg(tab)+(tab==='e'?'<p class="hint">روی هر دسته بزن تا اسم، آیکون یا بودجه‌ی ماهانه‌ش رو عوض کنی.</p>':'')+
  S.cats.filter(c=>c.t===tab).map(c=>`<button class="sr" data-x="ed" data-v="${c.id}"><span class="ce" style="background:${hA(c.color,.16)}">${c.emoji}</span><span class="mid"><b>${esc(c.name)}</b>${tab==='e'?`<small>${c.budget?'بودجه‌ی ماهانه: '+num(c.budget)+' تومان':'بدون بودجه'}</small>`:''}</span>${ic('chev','s')}</button>`).join('')+
  `<button class="btn gh mt" data-x="add">${ic('plus')} دسته‌ی جدید</button>`};
 SB.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
  if(x==='close')close();if(x==='t'){tab=b.dataset.v;draw()}if(x==='ed')catEdit(cat(b.dataset.v),tab);if(x==='add')catEdit(null,tab)};draw()}
function catEdit(c,t){const ed=c?{...c,a:c.budget}:{t,name:'',emoji:t==='e'?'🧾':'💵',color:PAL[0],a:0};
 const draw=()=>{SB.innerHTML=head(c?'ویرایش دسته':'دسته‌ی جدید',1)+
  `<div style="display:flex;justify-content:center;margin-bottom:12px"><span class="ce" style="width:64px;height:64px;font-size:32px;border-radius:20px;background:${hA(ed.color,.2)}">${ed.emoji}</span></div>
  <div class="fd">${ic('tag')}<input id="nm" maxlength="24" placeholder="اسم دسته" value="${esc(ed.name)}"></div>
  <div class="lb">آیکون</div><div class="emo">${EMO.map(m=>`<button class="${m===ed.emoji?'on':''}" data-x="em" data-v="${m}">${m}</button>`).join('')}</div>
  <div class="lb">رنگ</div><div class="pal">${PAL.map(p=>`<button class="${p===ed.color?'on':''}" style="background:${p}" data-x="co" data-v="${p}"></button>`).join('')}</div>
  ${t==='e'?`<div class="lb">بودجه‌ی ماهانه (۰ یعنی بدون بودجه)</div>${amtIn(ed.a)}`:''}
  <button class="btn" data-x="ok">ذخیره</button>${c&&!c.id.endsWith('other')?`<button class="btn dg mt" data-x="del">${ic('trash')} حذف دسته</button>`:''}`};
 SB.oninput=e=>{onAmt(e,ed);if(e.target.id==='nm')ed.name=e.target.value};
 SB.onclick=async e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
  if(x==='close')close();if(x==='back')catsSheet(t);
  if(x==='em'||x==='co'){ed[x==='em'?'emoji':'color']=b.dataset.v;draw()}
  if(x==='ok'){if(!ed.name.trim())return toast('اسم دسته رو بنویس');const v={name:ed.name.trim(),emoji:ed.emoji,color:ed.color,budget:t==='e'?ed.a:0};
   if(c)Object.assign(S.cats.find(z=>z.id===c.id),v);else S.cats.push({id:uid(),t,...v});save();render();catsSheet(t)}
  if(x==='del'){const n=S.tx.filter(z=>z.c===c.id).length;
   if(!await ask(`«${esc(c.name)}» حذف بشه؟`,n?`${n} تراکنش این دسته به «سایر» منتقل می‌شن.`:'','حذف'))return;
   const o=t+'_other';S.tx.forEach(z=>{if(z.c===c.id)z.c=o});S.rec.forEach(z=>{if(z.c===c.id)z.c=o});
   S.cats=S.cats.filter(z=>z.id!==c.id);save();render();catsSheet(t)}};draw()}

/* تکراری‌ها */
function recsSheet(){sheet();
 SB.innerHTML=head('تراکنش‌های تکراری')+'<p class="hint">مثل اجاره، قسط یا حقوق. سر موعد تو صفحه‌ی خانه یادآوری می‌شن و با یه ضربه ثبت می‌شن.</p>'+
  (S.rec.map(r=>{const c=cat(r.c);return `<button class="sr" data-x="ed" data-v="${r.id}"><span class="ce" style="background:${hA(c.color,.16)}">${c.emoji}</span><span class="mid"><b>${esc(r.name)}</b><small>هر ماه روز ${r.day} · ${num(r.a)} تومان</small></span><span class="amt ${r.t}">${r.t==='e'?'هزینه':'درآمد'}</span></button>`}).join('')||'')+
  `<button class="btn gh mt" data-x="add">${ic('plus')} مورد جدید</button>`;
 SB.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='close')close();if(b.dataset.x==='ed')recEdit(S.rec.find(r=>r.id===b.dataset.v));if(b.dataset.x==='add')recEdit()}}
function recEdit(r){const ed=r?{...r}:{name:'',t:'e',a:0,c:null,day:1};
 const draw=()=>{if(ed.c&&cat(ed.c).t!==ed.t)ed.c=null;SB.innerHTML=head(r?'ویرایش':'تکراری جدید',1)+seg(ed.t)+
  `<div class="fd">${ic('tag')}<input id="nm" maxlength="30" placeholder="اسم، مثلاً اجاره خونه" value="${esc(ed.name)}"></div>${amtIn(ed.a,ed.t)}
  <div class="lb">دسته</div>${catGrid(ed.t,ed.c)}
  <div class="fd" style="justify-content:space-between"><span>روز چندم هر ماه؟</span><span class="stp"><button data-x="dy" data-v="1">+</button><b style="color:var(--tx);min-width:22px;text-align:center">${ed.day}</b><button data-x="dy" data-v="-1">−</button></span></div>
  <button class="btn" data-x="ok">ذخیره</button>${r?`<button class="btn dg mt" data-x="del">${ic('trash')} حذف</button>`:''}`};
 SB.oninput=e=>{onAmt(e,ed);if(e.target.id==='nm')ed.name=e.target.value};
 SB.onclick=async e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x,v=b.dataset.v;
  if(x==='close')close();if(x==='back')recsSheet();if(x==='t'){ed.t=v;draw()}
  if(x==='c'){ed.c=v;$$('.cat',SB).forEach(el=>el.classList.toggle('on',el.dataset.v===v))}
  if(x==='dy'){ed.day=Math.min(31,Math.max(1,ed.day+ +v));draw()}
  if(x==='ok'){if(!ed.name.trim()||!ed.a||!ed.c)return toast('اسم، مبلغ و دسته رو کامل کن');ed.name=ed.name.trim();
   if(r)Object.assign(S.rec.find(z=>z.id===r.id),ed);else S.rec.push({...ed,id:uid(),last:null});save();render();recsSheet()}
  if(x==='del'&&await ask('حذف بشه؟','','حذف')){S.rec=S.rec.filter(z=>z.id!==r.id);save();render();recsSheet()}};draw()}

/* رمز */
async function hash(p){const s='ako|'+p;if(crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
 let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return 'x'+h}
const padH=c=>`<div class="dots">${[0,1,2,3].map(i=>`<i class="${i<c?'f':''}"></i>`).join('')}</div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="n"></button><button data-k="0">0</button><button class="n" data-k="b">${ic('bk')}</button></div>`;
function pinIn(el,onFull){let cur='';const d=()=>{const ds=$('.dots',el);ds.outerHTML=padH(cur.length).split('<div class="pad">')[0]};
 return e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k===undefined)return false;buzz(8);
  if(k==='b')cur=cur.slice(0,-1);else if(cur.length<4)cur+=k;d();
  if(cur.length===4){const v=cur;cur='';setTimeout(()=>{d();onFull(v)},120)}return true}}
function pinSheet(){sheet();let first='';
 const draw=m=>{SB.innerHTML=head('قفل رمزی')+`<p class="hint" style="text-align:center">${m}</p>`+padH(0)};
 const h=pinIn(SB,async v=>{if(!first){first=v;draw('دوباره همون رمز رو بزن')}else if(v===first){S.pin=await hash(v);save();close();render();toast('قفل فعال شد 🔒')}
  else{first='';draw('یکی نبودن! از اول یه رمز ۴ رقمی بزن');shake($('.dots',SB));buzz(60)}});
 SB.onclick=e=>{if(e.target.closest('[data-x="close"]'))return close();h(e)};draw('یه رمز ۴ رقمی انتخاب کن')}
let locked=false;
function lock(){if(!S.pin||locked)return;locked=true;const L=$('#lock');L.hidden=false;
 L.innerHTML=`<div style="font-size:42px">🔒</div><h4>رمز رو وارد کن</h4>${padH(0)}<button class="lk" data-f="1">رمز رو فراموش کردم</button>`;
 const h=pinIn(L,async v=>{if(await hash(v)===S.pin){L.hidden=true;locked=false}else{shake($('.dots',L));buzz(80)}});
 L.onclick=async e=>{if(e.target.closest('[data-f]')){if(await ask('رمز رو فراموش کردی؟','تنها راه، پاک کردن همه‌ی داده‌های این گوشیه. بعدش می‌تونی از فایل بکاپ بازگردانی کنی.','پاک کردن همه‌چیز')&&await ask('مطمئنی؟','این کار برگشت‌پذیر نیست.','آره، پاک کن')){S=fresh();save();L.hidden=true;locked=false;render()}return}h(e)}}
addEventListener('keydown',e=>{if(locked&&/^[0-9]$/.test(e.key))$(`#lock [data-k="${e.key}"]`).click();if(locked&&e.key==='Backspace')$('#lock [data-k="b"]').click()});

/* بکاپ */
async function backup(dlOnly){const d={...S};delete d.pin;
 const f=new File([JSON.stringify({app:'ako-finance',v:1,at:Date.now(),data:d})],`ako-backup-${dk(today())}.txt`,{type:'text/plain'});
 const done=()=>{S.lastBk=Date.now();save();render()};
 if(NAT){try{const P=Capacitor.Plugins,w=await P.Filesystem.writeFile({path:f.name,data:await f.text(),directory:'CACHE',encoding:'utf8'});await P.Share.share({title:'بکاپ دخل و خرج',files:[w.uri]});done()}catch(e){if(!/cancel/i.test(e&&e.message||''))toast('بکاپ ناموفق بود')}return}
 if(!dlOnly&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'بکاپ دخل و خرج'});return done()}catch(e){if(e.name==='AbortError')return}}
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);done();toast('فایل بکاپ دانلود شد')}
function restore(){const i=document.createElement('input');i.type='file';i.accept='.txt,.json,text/plain,application/json';
 i.onchange=async()=>{const f=i.files[0];if(!f)return;let d;try{const o=JSON.parse(await f.text());d=o.data||o;if(!Array.isArray(d.tx)||!Array.isArray(d.cats))throw 0}catch(e){return toast('این فایل بکاپ معتبر نیست')}
  if(!await ask('بازگردانی بکاپ؟',`${d.tx.length} تراکنش توی این فایله. داده‌های فعلی این گوشی با بکاپ جایگزین می‌شن.`,'بازگردانی'))return;
  const p=S.pin;S=fix(d);S.pin=p;save();render();toast('بازگردانی شد ✓')};i.click()}

/* ---- صفحه‌ها ---- */
function txRow(t){const c=cat(t.c);return `<button class="tx" data-act="tx" data-id="${t.id}"><span class="ce" style="background:${hA(c.color,.16)}">${c.emoji}</span><span class="mid"><b>${esc(t.n||c.name)}</b><small>${t.n?esc(c.name)+' · ':''}${rel(t.d)}${t.r?' · 🔁':''}</small></span><span class="amt ${t.t}">${num(t.t==='e'?-t.a:t.a,1)}</span></button>`}
const bar=(p,c)=>`<div class="bar"><i data-w="${Math.min(100,Math.max(p,1.5))}" style="background:${c}"></i></div>`;
const empty=(e,h,p,b)=>`<div class="card empty"><div class="big">${e}</div><h4>${h}</h4><p>${p}</p>${b||''}</div>`;
const dlt=(a,b)=>{if(!b)return '';const p=Math.round((a-b)/b*100);return p?`<span class="dl ${p>0?'up':'dn'}">${p>0?'▲':'▼'} ${Math.abs(p)}٪</span>`:''};
function legend(items,tot,prev){return items.map(x=>`<div class="lg"><span class="ce" style="background:${hA(x.c.color,.16)}">${x.c.emoji}</span><div class="mid"><div class="row"><span>${esc(x.c.name)}</span><b>${num(x.a)}</b></div>${bar(x.a/tot*100,x.c.color)}<div class="sub"><span>${Math.round(x.a/tot*100)}٪ از کل</span>${prev?dlt(x.a,(prev.find(p=>p.id===x.id)||{}).a):''}</div></div></div>`).join('')}
function donut(items,tot,lbl){const R=70,C=2*Math.PI*R;let off=0;const g=items.length>1?3:0;
 return `<div class="donut"><svg viewBox="0 0 180 180"><circle r="${R}" cx="90" cy="90" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="22"/>${items.map(x=>{const l=x.a/tot*C,s=`<circle r="${R}" cx="90" cy="90" fill="none" stroke="${x.c.color}" stroke-width="22" stroke-dasharray="${Math.max(l-g,.5)} ${C}" stroke-dashoffset="${-off}"/>`;off+=l;return s}).join('')}</svg><div><small>${lbl}</small><b>${short(tot)}</b><small>تومان</small></div></div>`}

function vHome(){const t=today(),k=mk(sel.jy,sel.jm),l=mTx(k),s=sums(l),cur=mk(t.jy,t.jm);let h='';
 const{l:pl,p}=prevList(),ps=sums(pl);let cmp='';
 if(ps.e&&s.e){const q=Math.round((s.e-ps.e)/ps.e*100),pre=k===cur?`تا امروز نسبت به همین موقع ${MN[p.jm-1]}`:`نسبت به ${MN[p.jm-1]}`;
  cmp=q>0?`👀 ${pre}، <b>${q}٪</b> بیشتر خرج کردی`:q<0?`👏 ${pre}، <b>${-q}٪</b> کمتر خرج کردی`:`${pre} همون‌قدر خرج کردی`}
 h+=`<section class="hero"><div class="l">موجودی حساب</div><div class="bal"><span id="balN">${num(bal())}</span> <small>تومان</small></div>
 <div class="l" style="margin-bottom:6px">خلاصه‌ی ${MN[sel.jm-1]}</div><div class="stats">
 <div class="stat"><small><i class="dot" style="background:var(--in)"></i>درآمد</small><b>${short(s.i)}</b></div>
 <div class="stat"><small><i class="dot" style="background:var(--ex)"></i>هزینه</small><b>${short(s.e)}</b></div>
 <div class="stat"><small><i class="dot" style="background:var(--sv)"></i>پس‌انداز</small><b>${short(s.s)}</b>${s.r!==null?`<em>${s.r}٪ درآمد</em>`:''}</div></div>${cmp?`<div class="cmp">${cmp}</div>`:''}</section>`;
 const due=S.rec.filter(r=>r.last!==cur&&t.jd>=Math.min(r.day,mLen(t.jy,t.jm)));
 if(due.length)h+=`<div>${due.map(r=>{const c=cat(r.c);return `<div class="rem"><span class="ce" style="background:${hA(c.color,.2)}">${c.emoji}</span><div class="mid"><b>🔔 ${esc(r.name)}</b><small>موعد ${r.day} ${MN[t.jm-1]} · ${num(r.a)} تومان</small><div class="btns"><button class="btn sm" data-act="rdo" data-id="${r.id}">ثبت</button><button class="btn sm gh" data-act="red" data-id="${r.id}">ویرایش و ثبت</button><button class="chip" data-act="rsk" data-id="${r.id}">این ماه نه</button></div></div></div>`}).join('')}</div>`;
 if(!S.tx.length)return h+empty('🌱','بزن بریم!','اولین تراکنشت رو با دکمه‌ی + ثبت کن تا ببینی پولت کجا می‌ره.',`<button class="btn" data-act="add">${ic('plus')} اولین تراکنش</button><button class="btn gh mt" data-act="start">${ic('wallet')} تنظیم موجودی اولیه</button>`);
 if(S.tx.length>=10&&Date.now()-S.lastBk>14*864e5)h+=`<div class="rem" style="align-items:center"><span style="font-size:26px">💾</span><div class="mid"><b>وقت بکاپه</b><small>${S.lastBk?'چند وقته':'هنوز'} بکاپ نگرفتی</small></div><button class="btn sm" data-act="bk">بکاپ بگیر</button></div>`;
 const bc=byCat(l,'e');
 if(bc.length)h+=`<div class="card"><div class="sh"><h3>پولت کجا رفته؟</h3><button data-act="go" data-v="reports">گزارش کامل</button></div>${legend(bc.slice(0,4),s.e)}</div>`;
 const bud=S.cats.filter(c=>c.t==='e'&&c.budget);
 if(bud.length){const sp=Object.fromEntries(bc.map(x=>[x.id,x.a])),tb=bud.reduce((a,c)=>a+c.budget,0),ts=bud.reduce((a,c)=>a+(sp[c.id]||0),0),ov=bud.filter(c=>(sp[c.id]||0)>c.budget);
  h+=`<div class="card"><div class="sh"><h3>بودجه‌ی ${MN[sel.jm-1]}</h3><button data-act="go" data-v="reports">جزئیات</button></div><div class="row"><span>${num(ts)} از ${num(tb)}</span><b style="color:${ts>tb?'var(--ex)':'var(--in)'}">${ts>tb?'بیشتر از بودجه':short(tb-ts)+' مانده'}</b></div>${bar(ts/tb*100,ts>tb?'var(--ex)':ts/tb>.8?'var(--sv)':'var(--g)')}
  ${ov.length?`<div class="chips" style="margin:10px 0 0">${ov.map(c=>`<span class="chip" style="border-color:var(--ex)">${c.emoji} ${esc(c.name)} ${Math.round((sp[c.id])/c.budget*100)}٪</span>`).join('')}</div>`:''}</div>`}
 else h+=`<button class="card sr" style="border:1px solid var(--line)" data-act="cats"><span class="ib">🎯</span><span class="mid"><b>برای دسته‌ها بودجه بذار</b><small>بفهم کجا داری از سقفت رد می‌شی</small></span>${ic('chev','s')}</button>`;
 h+=`<div class="card"><div class="sh"><h3>آخرین تراکنش‌ها</h3><button data-act="go" data-v="list">همه</button></div>${sortD(l).slice(0,6).map(txRow).join('')||'<p class="hint" style="margin:0">این ماه هنوز چیزی ثبت نشده.</p>'}</div>`;
 return h}

function vList(){const l=mTx(mk(sel.jy,sel.jm)),s=sums(l);
 return `<div class="fd">${ic('search')}<input id="q" placeholder="جستجو در توضیح، دسته یا مبلغ" value="${esc(flt.q)}"></div>
 <div class="chips">${[['a','همه'],['e','هزینه‌ها'],['i','درآمدها']].map(([v,n])=>`<button class="chip ${flt.t===v?'on':''}" data-act="ft" data-v="${v}">${n}</button>`).join('')}</div>
 <div class="kp"><div><small><i class="dot" style="background:var(--in)"></i>درآمد</small><b>${short(s.i)}</b></div><div><small><i class="dot" style="background:var(--ex)"></i>هزینه</small><b>${short(s.e)}</b></div></div><div id="res"></div>`}
function fillList(){let l=mTx(mk(sel.jy,sel.jm));if(flt.t!=='a')l=l.filter(t=>t.t===flt.t);
 const q=flt.q.trim();if(q){const qn=toEn(q);l=l.filter(t=>(t.n||'').includes(q)||cat(t.c).name.includes(q)||(qn&&String(t.a).includes(qn)))}
 sortD(l);let h='',d='',g=[];const fl=()=>{if(!g.length)return;const n=g.reduce((a,t)=>a+(t.t==='i'?t.a:-t.a),0);h+=`<div class="dh"><span>${rel(d)}${rel(d)!==fD(d)?' · '+fD(d):''}</span>${num(n,1)}</div><div class="card" style="padding:6px">${g.map(txRow).join('')}</div>`;g=[]};
 for(const t of l){if(t.d!==d){fl();d=t.d}g.push(t)}fl();
 $('#res').innerHTML=h||empty('🔍',q?'چیزی پیدا نشد':'خبری نیست',q?'یه کلمه‌ی دیگه رو امتحان کن.':'برای این ماه تراکنشی ثبت نشده.')}

function vReports(){let h=`<div class="seg"><button class="${rep==='m'?'on':''}" data-act="rep" data-v="m">ماهانه</button><button class="${rep==='y'?'on':''}" data-act="rep" data-v="y">سالانه</button></div>`;
 const kp=(s,extra)=>`<div class="kp"><div><small><i class="dot" style="background:var(--in)"></i>درآمد</small><b>${short(s.i)}</b></div><div><small><i class="dot" style="background:var(--ex)"></i>هزینه</small><b>${short(s.e)}</b></div><div><small><i class="dot" style="background:var(--sv)"></i>پس‌انداز</small><b style="color:${s.s<0?'var(--ex)':'inherit'}">${short(s.s)}</b></div><div>${extra}</div></div>`;
 if(rep==='m'){const k=mk(sel.jy,sel.jm),l=mTx(k),s=sums(l),bc=byCat(l,'e'),bi=byCat(l,'i'),{l:pl}=prevList(),pb=byCat(pl,'e');
  h+=kp(s,`<small>${ic('chevR','s')}نرخ پس‌انداز</small><b>${s.r===null?'—':s.r+'٪'}</b>`);
  h+=`<div class="card"><div class="sh"><h3>پولت کجا رفته؟</h3></div>${bc.length?donut(bc,s.e,'هزینه‌ی '+MN[sel.jm-1])+legend(bc,s.e,pb)+'<p class="hint" style="margin:8px 0 0">▲▼ مقایسه با ماه قبل</p>':'<p class="hint" style="margin:0">هزینه‌ای ثبت نشده.</p>'}</div>`;
  if(bi.length)h+=`<div class="card"><div class="sh"><h3>درآمدت از کجا اومده؟</h3></div>${legend(bi,s.i)}</div>`;
  const bud=S.cats.filter(c=>c.t==='e'&&c.budget),sp=Object.fromEntries(bc.map(x=>[x.id,x.a]));
  h+=`<div class="card"><div class="sh"><h3>بودجه</h3><button data-act="cats">تنظیم</button></div>${bud.length?bud.map(c=>{const a=sp[c.id]||0,p=a/c.budget*100,col=p>100?'var(--ex)':p>80?'var(--sv)':c.color;
   return `<div class="lg"><span class="ce" style="background:${hA(c.color,.16)}">${c.emoji}</span><div class="mid"><div class="row"><span>${esc(c.name)}</span><b style="color:${col}">${Math.round(p)}٪</b></div>${bar(p,col)}<div class="sub"><span>${num(a)} از ${num(c.budget)}</span><span style="color:${p>100?'var(--ex)':'inherit'}">${p>100?short(a-c.budget)+' بیشتر از سقف':short(c.budget-a)+' مانده'}</span></div></div></div>`}).join(''):'<p class="hint" style="margin:0">هنوز برای هیچ دسته‌ای بودجه نذاشتی.</p>'}</div>`;
  const none=S.cats.filter(c=>c.t==='e'&&!sp[c.id]);
  if(l.length&&none.length)h+=`<div class="card"><div class="sh"><h3>این ماه برای این‌ها خرج نکردی 🙌</h3></div><div class="chips" style="flex-wrap:wrap;margin:0">${none.map(c=>`<span class="chip">${c.emoji} ${esc(c.name)}</span>`).join('')}</div></div>`;
  return h}
 const y=sel.jy,t=today(),ms=MN.map((_,i)=>sums(mTx(mk(y,i+1)))),yl=S.tx.filter(x=>x.d.startsWith(y+'-')),s=sums(yl),act=ms.filter(m=>m.i||m.e).length;
 if(!ySel)ySel=y===t.jy?t.jm:12;
 const mx=Math.max(1,...ms.map(m=>Math.max(m.i,m.e))),m=ms[ySel-1];
 h+=kp(s,`<small>میانگین هزینه‌ی ماهانه</small><b>${short(act?s.e/act:0)}</b>`);
 h+=`<div class="card"><div class="sh"><h3>۱۲ ماه ${y}</h3><span class="hint" style="margin:0"><i class="dot" style="background:var(--in)"></i> درآمد <i class="dot" style="background:var(--ex)"></i> هزینه</span></div>
 <div class="yb">${ms.map((v,i)=>`<button class="yc ${ySel===i+1?'on':''}" data-act="ym" data-v="${i+1}"><div><i data-h="${v.i/mx*100}" style="background:var(--in)"></i><i data-h="${v.e/mx*100}" style="background:var(--ex)"></i></div><span>${MS[i]}</span></button>`).join('')}</div>
 <div class="cmp" style="background:rgba(255,255,255,.05);margin-top:10px"><b>${MN[ySel-1]}:</b> درآمد ${short(m.i)} · هزینه ${short(m.e)} · پس‌انداز ${short(m.s)} <button class="chip" style="margin-top:6px" data-act="ymo">جزئیات این ماه</button></div></div>`;
 if(act){const hi=ms.reduce((b,v,i)=>v.e>ms[b].e?i:b,0),sv=ms.reduce((b,v,i)=>v.s>ms[b].s?i:b,0);
  h+=`<div class="kp"><div><small>🔥 پرخرج‌ترین ماه</small><b>${MN[hi]}</b></div><div><small>🏆 بیشترین پس‌انداز</small><b>${MN[sv]}</b></div></div>`}
 const bc=byCat(yl,'e');if(bc.length)h+=`<div class="card"><div class="sh"><h3>هزینه‌های ${y} به تفکیک دسته</h3></div>${donut(bc,s.e,'هزینه‌ی سال')}${legend(bc,s.e)}</div>`;
 return h}

function vSettings(){const r=(a,i,t,s,x='')=>`<button class="sr" data-act="${a}"><span class="ib">${i}</span><span class="mid"><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${x||ic('chev','s')}</button>`;
 const lb=S.lastBk?Math.floor((Date.now()-S.lastBk)/864e5):-1;
 return `<div class="card">${r('start',ic('wallet'),'موجودی اولیه',num(S.start)+' تومان')}${r('cats',ic('grid'),'دسته‌ها و بودجه',S.cats.length+' دسته')}${r('recs',ic('rep'),'تراکنش‌های تکراری',S.rec.length?S.rec.length+' مورد':'اجاره، قسط، حقوق…')}</div>
 <div class="card">${r('pin',ic('lock'),'قفل رمزی',S.pin?'فعال':'غیرفعال',`<span class="sw ${S.pin?'on':''}"></span>`)}</div>
 <div class="card">${r('bk',ic('dl'),'گرفتن بکاپ',lb<0?'هنوز بکاپ نگرفتی':lb===0?'آخرین بکاپ: امروز':`آخرین بکاپ: ${lb} روز پیش`)}${r('bkd',ic('dl'),'فقط دانلود فایل بکاپ','')}${r('rs',ic('ul'),'بازگردانی از فایل بکاپ','')}</div>
 <p class="hint">بکاپ رو می‌تونی مستقیم تو تلگرام برای خودت بفرستی. همه‌ی اطلاعاتت فقط روی همین گوشی ذخیره می‌شه.</p>
 <button class="btn dg" data-act="wipe">${ic('trash')} پاک کردن همه‌ی داده‌ها</button><p class="hint" style="text-align:center;margin-top:14px">دخل و خرج · نسخه ۱.۰</p>`}

const V={home:vHome,list:vList,reports:vReports,settings:vSettings};
function render(){const t=new Date().getHours();$('#hi').textContent=t<5?'شب بخیر 🌙':t<12?'صبح بخیر ☀️':t<16?'ظهر بخیر 🌤️':t<20?'عصر بخیر 🌇':'شب بخیر 🌙';
 $('#monthNav').hidden=view==='settings';$('#monthLbl').textContent=view==='reports'&&rep==='y'?`سال ${sel.jy}`:`${MN[sel.jm-1]} ${sel.jy}`;
 $$('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 const v=$('#view');v.innerHTML=V[view]();v.className='view'+(an?' an':'');if(view==='list')fillList();
 if(an&&view==='home'){const el=$('#balN'),to=bal(),t0=performance.now();if(el&&to)(function f(n){const p=Math.min(1,(n-t0)/700);el.innerHTML=num(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
 an=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{$$('[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');$$('[data-h]').forEach(e=>e.style.height=e.dataset.h+'%')}))}

document.addEventListener('input',e=>{if(e.target.id==='q'){flt.q=e.target.value;fillList()}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,v=b.dataset.v,t=today(),cur=mk(t.jy,t.jm),R=()=>S.rec.find(r=>r.id===b.dataset.id);
 const go=w=>{view=w;an=true;render();scrollTo(0,0)};
 switch(a){
 case 'tab':case 'go':go(v);break;
 case 'close':close();break;
 case 'mprev':case 'mnext':{const d=a==='mnext'?1:-1;if(view==='reports'&&rep==='y'){sel.jy+=d;ySel=0}else{let m=sel.jm+d,y=sel.jy;if(m<1){m=12;y--}if(m>12){m=1;y++}sel={jy:y,jm:m}}an=true;render();break}
 case 'add':txSheet();break;
 case 'tx':txSheet(S.tx.find(x=>x.id===b.dataset.id));break;
 case 'rdo':{const r=R();S.tx.push({id:uid(),t:r.t,a:r.a,c:r.c,d:dk(t),n:r.name,r:r.id,ts:Date.now()});r.last=cur;save();buzz();toast('ثبت شد ✓');render();break}
 case 'red':{const r=R();txSheet(null,{rec:r,pre:{t:r.t,a:r.a,c:r.c,n:r.name,d:dk(t)}});break}
 case 'rsk':R().last=cur;save();render();toast('برای این ماه رد شد');break;
 case 'ft':flt.t=v;render();break;
 case 'rep':rep=v;an=true;render();break;
 case 'ym':ySel=+v;render();break;
 case 'ymo':sel.jm=ySel;rep='m';an=true;render();break;
 case 'start':startSheet();break;
 case 'cats':catsSheet();break;
 case 'recs':recsSheet();break;
 case 'pin':if(S.pin){if(await ask('قفل رمزی خاموش بشه؟','','خاموش کن')){S.pin=null;save();render()}}else pinSheet();break;
 case 'bk':backup();break;case 'bkd':backup(1);break;case 'rs':restore();break;
 case 'wipe':if(await ask('همه‌چیز پاک بشه؟','همه‌ی تراکنش‌ها، دسته‌ها و تنظیمات پاک می‌شن. اگه بکاپ نداری، اول بکاپ بگیر.','پاک کن')){S=fresh();save();go('home');toast('پاک شد')}}});

let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else{if(hid&&Date.now()-hid>60000)lock();if(!sOpen)render()}});
render();lock();
if('serviceWorker'in navigator&&location.protocol!=='file:'&&!NAT){let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js');
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!sOpen)location.reload();had=true})}
})();
