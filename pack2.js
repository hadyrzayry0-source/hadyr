/* hadyr pack2: pink pastels, worship tracker, month calendar, radial habits */
(function(){
'use strict';
Object.assign(T.ar,{ibadat:'العبادات',mcal:'التقويم',hbt:'متتبع العادات',
 ibMonth:'الشهر',ibPrayer:'الصلاة',ibDhikr:'الأذكار',ibQuran:'القرآن الكريم',ibRename:'بدّل الاسم',
 clNotes:'ملاحظاتي',clStart:'بداية الأسبوع',clSat:'السبت',clSun:'الأحد',clMon:'الإثنين',clAdd:'زيد مهمة',clNoTasks:'ما فماش مهام',
 hbSub:'الإنسان الذي يمكنه إتقان الصبر بإمكانه إتقان كل شيء',hbQuote:'ما المرء إلا نتيجة أفكاره.. ما يفكر به.. يصبح عليه',hbEdit:'عدّل أسامي العادات',hbDay:'اليوم',hbHabit:'عادة',
 g_pink:'وردي باستيل'});
Object.assign(T.en,{ibadat:'Worship',mcal:'Calendar',hbt:'Habit tracker',
 ibMonth:'Month',ibPrayer:'Prayer',ibDhikr:'Adhkar',ibQuran:'Quran',ibRename:'Rename',
 clNotes:'My notes',clStart:'Week starts on',clSat:'Sat',clSun:'Sun',clMon:'Mon',clAdd:'Add task',clNoTasks:'No tasks',
 hbSub:'A person who can master patience can master anything',hbQuote:'A man is but the product of his thoughts; what he thinks, he becomes',hbEdit:'Edit habit names',hbDay:'Day',hbHabit:'Habit',
 g_pink:'Pastel pink'});
IC.ibadat='<circle cx="6" cy="7" r="1.6"/><circle cx="12" cy="7" r="1.6"/><circle cx="18" cy="7" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="17" r="1.6"/><circle cx="12" cy="17" r="1.6"/><circle cx="18" cy="17" r="1.6"/>';
IC.mcal='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 14h2M12 14h2M16 14h2M8 18h2M12 18h2"/>';
IC.hbt='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 3v9l5 3"/>';

const z2=n=>(n<10?'0':'')+n;
const today=()=>ymd(new Date());
const mkey=(y,m)=>y+'-'+z2(m+1);
const dim=(y,m)=>new Date(y,m+1,0).getDate();
const mname=(y,m)=>new Date(y,m,1).toLocaleDateString(S.lang==='ar'?'ar-TN':'en-GB',{month:'long'});
const back=()=>'<button class="btn alt sm" data-a="tab" data-v="more" style="margin-bottom:6px">'+(S.lang==='ar'?'→ ':'← ')+t('back')+'</button>';
const nav2=(label,pa,na)=>'<div class="yh"><button class="btn alt sm" data-a="'+pa+'">'+(S.lang==='ar'?'›':'‹')+'</button><b style="font-size:22px">'+label+'</b><button class="btn alt sm" data-a="'+na+'">'+(S.lang==='ar'?'‹':'›')+'</button></div>';

/* shared styles */
const st=document.createElement('style');
st.textContent='.adseg{display:flex;gap:6px;margin-bottom:10px}.adseg button{flex:1;border:2px solid transparent;border-radius:14px;padding:10px 4px;font:inherit;font-weight:700;background:rgba(0,0,0,.06);color:#111}.adseg button.on{border-color:#111;background:#fff}'
+'.ibw{overflow-x:auto;border-radius:14px}.ibt{border-collapse:separate;border-spacing:0;min-width:100%}.ibt td,.ibt th{padding:3px 2px;text-align:center;font-size:10px;font-weight:700}.ibt .nm{position:sticky;inset-inline-start:0;background:rgba(255,255,255,.88);min-width:92px;max-width:110px;text-align:start;font-size:12px;padding:4px 8px;z-index:2}.ibt .dt{width:26px;height:26px;border-radius:50%;border:2px solid rgba(0,0,0,.25);background:rgba(255,255,255,.75);display:inline-block}.ibt .dt.on{background:#111;border-color:#111}.ibt th.tdy{background:#111;color:#fff;border-radius:8px}'
+'.cg{display:grid;grid-template-columns:repeat(7,1fr);gap:0;border:1px solid rgba(0,0,0,.15);border-radius:12px;overflow:hidden;background:#fff}.cg>div{min-height:62px;border:.5px solid rgba(0,0,0,.12);padding:3px;font-size:11px;position:relative;overflow:hidden}.cg .hd{min-height:0;text-align:center;font-weight:800;background:var(--ac);padding:6px 0}.cg .dn{font-weight:800;font-size:13px}.cg .tt{display:block;font-size:9px;line-height:1.25;background:var(--ac);border-radius:4px;padding:1px 3px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cg .td{background:#111;color:#fff}.cg .td .dn{color:#fff}'
+'.nlines{width:100%;min-height:210px;border:0;background:repeating-linear-gradient(transparent,transparent 33px,rgba(0,0,0,.22) 33px,rgba(0,0,0,.22) 34px);line-height:34px;font:inherit;padding:0 4px;resize:vertical}'
+'.hbr{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(0,0,0,.08)}.hbr:last-child{border:0}.hbr .no{width:26px;height:26px;border-radius:50%;background:#111;color:#fff;text-align:center;line-height:26px;font-weight:800;font-size:13px;flex:none}.hbr .nmx{flex:1;min-width:0;font-weight:600}.hbr .ck{width:40px;height:40px;border-radius:50%;border:2px solid #111;background:transparent;flex:none}.hbr .ck.on{background:#111}.rad{display:block;margin:6px auto;max-width:100%}.rad path{cursor:pointer}';
document.head.appendChild(st);

/* ================= 1) pink pastel themes ================= */
try{(function(){
 const P=[['Pastel Pink','#FFD1DC','وردي باستيل'],['Baby Pink','#F4C2C2','وردي طفولي'],['Light Pink','#FFB6C1','وردي فاتح'],['Pale Pink','#FADADD','وردي شاحب'],['Piggy Pink','#FDDDE6','وردي حلو'],['Lavender Blush','#FFF0F5','خزامى خفيف'],['Misty Rose','#FFE4E1','وردة ضبابية'],['Cotton Candy','#FFBCD9','غزل البنات'],['Pastel Coral','#F8B195','مرجاني باستيل'],['Melon','#FDBCB4','شمام'],['Pink Sherbet','#F78FA7','سوربيه وردي'],['Light Salmon Pink','#FF9999','سلمون فاتح'],['Rose Quartz','#F7CAC9','روز كوارتز'],['Peach Puff','#FFDAB9','خوخ'],['Cherry Blossom Pink','#FFB7C5','زهر الكرز'],['Pink','#FFC0CB','وردي'],['Dusty Pastel Pink','#DEA5A4','وردي ترابي'],['Pastel Magenta','#F49AC2','ماجنتا باستيل'],['Pink Lavender','#D8B2D1','خزامى وردي'],['Orchid Pink','#F2BDCD','أوركيد'],['Mimi Pink','#FFDAE9','ميمي'],['Lavender Pink','#FBAED2','لافندر وردي'],['Thistle','#D8BFD8','شوكي'],['Queen Pink','#E8CCD7','ملكي']];
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 const mix=(h,w,o)=>hex(rgb(h).map((v,i)=>v*(1-w)+(o?o[i]:255)*w));
 const lum=h=>{const r=rgb(h);return(0.299*r[0]+0.587*r[1]+0.114*r[2])/255};
 const ids=[];
 P.forEach(p=>{
  const id='pk'+ids.length;ids.push(id);
  const acc=lum(p[1])>0.9?mix(p[1],0.3,[232,160,184]):p[1];
  THEMES[id]=[mix(p[1],0.55),mix(p[1],0.82),acc];
  T.ar['th_'+id]=p[2];T.en['th_'+id]=p[0];
 });
 const prev=window.vSettings;
 window.vSettings=function(){
  let h=prev();
  const mark='<div class="thg">'+t('g_spring')+'</div>',i=h.indexOf(mark);
  if(i<0)return h;
  const j=h.indexOf('</div></div>',i);if(j<0)return h;
  const grp='<div class="thg">'+t('g_pink')+'</div><div class="sw">'+ids.map(id=>'<button data-a="theme" data-v="'+id+'" class="'+(S.theme===id?'on':'')+'" aria-label="'+t('th_'+id)+'" title="'+t('th_'+id)+'" style="background:linear-gradient(135deg,'+THEMES[id][0]+' 48%,'+THEMES[id][2]+' 52%)"></button>').join('')+'</div>';
  return h.slice(0,j+6)+grp+h.slice(j+6);
 };
})()}catch(e){console.error('pink',e)}

/* ================= 3) worship tracker ================= */
const IB=[
 ['ibPrayer',[['p1','٢ قبل الفجر'],['p2','الفجر'],['p3','الضحى'],['p4','٤ قبل الظهر'],['p5','الظهر'],['p6','٢ بعد الظهر'],['p7','العصر'],['p8','المغرب'],['p9','٢ بعد المغرب'],['p10','العشاء'],['p11','٢ بعد العشاء'],['p12','القيام']]],
 ['ibDhikr',[['d1','الاستيقاظ'],['d2','الصباح'],['d3','الصلاة'],['d4','المساء'],['d5','النوم'],['d6','التسبيح'],['d7','ذكر الله'],['d8','الدعاء']]],
 ['ibQuran',[['q1','الاستماع'],['q2','القراءة'],['q3','التدبر'],['q4','الحفظ'],['q5','الربط'],['q6','المراجعة'],['q7','التجويد']]]];
let ibY=new Date().getFullYear(),ibM=new Date().getMonth();
function ibD(){if(!S.ib||typeof S.ib!=='object')S.ib={};if(!S.ib.log)S.ib.log={};if(!S.ib.names)S.ib.names={};const k=mkey(ibY,ibM);if(!S.ib.log[k])S.ib.log[k]={};return S.ib.log[k]}
function vIbadat(){
 const L=ibD(),n=dim(ibY,ibM),td=today(),isCur=td.slice(0,7)===mkey(ibY,ibM),tdn=isCur?+td.slice(8):0;
 let h=nav2(esc(mname(ibY,ibM))+' '+ibY,'k_ibp','k_ibn');
 IB.forEach((sec,si)=>{
  let tot=0,dn=0;
  const head='<tr><th class="nm"></th>'+Array.from({length:n},(_,i)=>'<th class="'+(i+1===tdn?'tdy':'')+'">'+(i+1)+'</th>').join('')+'</tr>';
  const rows=sec[1].map(r=>{
   const days=L[r[0]]||[];tot+=n;dn+=days.length;
   return '<tr><td class="nm" data-a="k_ibren" data-v="'+r[0]+'">'+esc(S.ib.names[r[0]]||r[1])+'</td>'+Array.from({length:n},(_,i)=>'<td><span class="dt'+(days.includes(i+1)?' on':'')+'" data-a="k_ib" data-v="'+r[0]+':'+(i+1)+'"></span></td>').join('')+'</tr>';
  }).join('');
  h+='<div class="card" style="background:'+PASTEL[si]+';padding:10px 6px"><label style="padding:0 6px">'+t(sec[0])+' · '+Math.round(dn/tot*100)+'%</label><div class="ibw" data-sc="'+(tdn||1)+'"><table class="ibt">'+head+rows+'</table></div></div>';
 });
 return h;
}
function ibScroll(){
 document.querySelectorAll('.ibw').forEach(w=>{
  const d=+w.dataset.sc||1,th=w.querySelectorAll('th')[d];
  if(th){try{th.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}
 });
}
function ibToggle(v){
 const i=v.indexOf(':'),r=v.slice(0,i),d=+v.slice(i+1),L=ibD(),a=L[r]||(L[r]=[]),k=a.indexOf(d);
 if(k<0)a.push(d);else a.splice(k,1);save();
 const el=document.querySelector('[data-a="k_ib"][data-v="'+v+'"]');if(el)el.classList.toggle('on',k<0);
}

/* ================= 4) month calendar ================= */
let cY=new Date().getFullYear(),cM=new Date().getMonth();
function cal(){if(!S.cal||typeof S.cal!=='object')S.cal={};if(!S.cal.notes)S.cal.notes={};if(typeof S.cal.ws!=='number')S.cal.ws=6;return S.cal}
const WDN={ar:['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
function vCal(){
 const c=cal(),ws=c.ws,n=dim(cY,cM),off=(new Date(cY,cM,1).getDay()-ws+7)%7,td=today(),L=S.lang==='ar'?'ar':'en';
 let g='';
 for(let i=0;i<7;i++)g+='<div class="hd">'+WDN[L][(ws+i)%7]+'</div>';
 for(let i=0;i<off;i++)g+='<div></div>';
 for(let d=1;d<=n;d++){
  const k=cY+'-'+z2(cM+1)+'-'+z2(d),ts=S.tasks.filter(x=>x.date===k&&!x.done);
  g+='<div data-a="k_cday" data-v="'+k+'" class="'+(k===td?'td':'')+'"><span class="dn">'+d+'</span>'+ts.slice(0,2).map(x=>'<span class="tt">'+esc(x.text)+'</span>').join('')+(ts.length>2?'<span class="tt">+'+(ts.length-2)+'</span>':'')+'</div>';
 }
 const W=[[6,'clSat'],[0,'clSun'],[1,'clMon']].map(a=>'<button data-a="k_cws" data-v="'+a[0]+'" class="'+(ws===a[0]?'on':'')+'">'+t(a[1])+'</button>').join('');
 return '<div class="yh"><button class="btn alt sm" data-a="k_cp">'+(S.lang==='ar'?'›':'‹')+'</button><div style="text-align:center"><b style="font-size:26px">'+esc(mname(cY,cM))+'</b><div style="font-size:18px;font-weight:800">'+cY+'</div></div><button class="btn alt sm" data-a="k_cn">'+(S.lang==='ar'?'‹':'›')+'</button></div>'
  +'<div class="cg">'+g+'</div>'
  +'<div class="card" style="margin-top:12px"><label>'+t('clStart')+'</label><div class="adseg" style="margin:6px 0 0">'+W+'</div></div>'
  +'<div class="card"><label>'+t('clNotes')+'</label><textarea id="cl_notes" class="nlines">'+esc(c.notes[mkey(cY,cM)]||'')+'</textarea></div>';
}
function dayModal(k){
 const ts=S.tasks.filter(x=>x.date===k);
 modal('<h2>'+esc(fmtDate(k))+'</h2>'+(ts.length?ts.map((x,i)=>'<div class="card task'+(x.done?' done':'')+'" style="background:'+PASTEL[i%4]+'"><div class="tx" data-a="editTask" data-v="'+x.id+'"><div class="t">'+esc(x.text)+'</div></div>'+(x.time?'<span class="pill">'+esc(x.time)+'</span>':'')+'</div>').join(''):'<div class="empty" style="padding:12px">'+t('clNoTasks')+'</div>')
  +'<div class="actions"><button class="btn alt" data-a="close">'+t('cancel')+'</button><button class="btn" data-a="k_cadd" data-v="'+k+'">'+t('clAdd')+'</button></div>');
}

/* ================= 5) radial habit tracker ================= */
const HC=['#f8b4c8','#fbc9a8','#fbeab8','#cfe8c3','#bfdcf2','#d9c9f0','#f4a9b8','#f9d9a0','#b9e3d4','#e6c2e8'];
let hY=new Date().getFullYear(),hM=new Date().getMonth(),hDay=new Date().getDate();
function hb(){
 if(!S.hb||typeof S.hb!=='object')S.hb={};
 if(!Array.isArray(S.hb.names))S.hb.names=Array(10).fill('');
 if(!S.hb.log)S.hb.log={};
 const k=mkey(hY,hM);if(!S.hb.log[k])S.hb.log[k]={};return S.hb;
}
const hbName=i=>(hb().names[i]||t('hbHabit')+' '+(i+1));
function arc(cx,cy,r1,r2,a1,a2){
 const p=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)],A=p(r2,a1),B=p(r2,a2),C=p(r1,a2),D=p(r1,a1),f=x=>x.toFixed(1);
 return 'M'+f(A[0])+' '+f(A[1])+'A'+r2+' '+r2+' 0 0 1 '+f(B[0])+' '+f(B[1])+'L'+f(C[0])+' '+f(C[1])+'A'+r1+' '+r1+' 0 0 0 '+f(D[0])+' '+f(D[1])+'Z';
}
function radial(){
 const H=hb(),L=H.log[mkey(hY,hM)],n=dim(hY,hM),cx=200,cy=200,r0=72,th=11.5;
 let s='<svg class="rad" viewBox="0 0 400 400" width="100%">';
 for(let i=0;i<10;i++){
  const r1=r0+(9-i)*th,r2=r1+th-1.5;
  for(let d=1;d<=n;d++){
   const a1=-Math.PI/2+(d-1)/n*2*Math.PI+0.006,a2=-Math.PI/2+d/n*2*Math.PI-0.006,on=(L[i]||[]).includes(d);
   s+='<path data-a="k_hseg" data-v="'+i+':'+d+'" d="'+arc(cx,cy,r1,r2,a1,a2)+'" fill="'+(on?HC[i]:'rgba(255,255,255,.7)')+'" stroke="'+(d===hDay?'#111':'rgba(0,0,0,.18)')+'" stroke-width="'+(d===hDay?1.2:.5)+'"/>';
  }
 }
 for(let d=1;d<=n;d+=(n>28?5:4)){const a=-Math.PI/2+(d-.5)/n*2*Math.PI,x=cx+(r0+10*th+9)*Math.cos(a),y=cy+(r0+10*th+9)*Math.sin(a)+3;s+='<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-size="9" font-weight="700" text-anchor="middle" fill="#333">'+d+'</text>'}
 const words=t('hbQuote').replace(/\.\./g,' ').split(/\s+/),ln=[];let cur='';words.forEach(w=>{if((cur+' '+w).trim().length>19){ln.push(cur);cur=w}else cur=(cur+' '+w).trim()});if(cur)ln.push(cur);
 s+='<text text-anchor="middle" font-size="10.5" font-weight="700" fill="#333">'+ln.map((l,i)=>'<tspan x="200" y="'+(203-(ln.length-1)*7.5+i*15)+'">'+esc(l)+'</tspan>').join('')+'</text>';
 return s+'</svg>';
}
function vHbt(){
 const H=hb(),L=H.log[mkey(hY,hM)],n=dim(hY,hM);
 if(hDay>n)hDay=n;
 const rows=Array.from({length:10},(_,i)=>{const days=L[i]||[];return '<div class="hbr"><span class="no">'+(i+1)+'</span><span class="nmx" data-a="k_hren" data-v="'+i+'">'+esc(hbName(i))+'</span><span class="sub">'+days.length+'/'+n+'</span><button class="ck'+(days.includes(hDay)?' on':'')+'" data-a="k_hck" data-v="'+i+'"></button></div>'}).join('');
 return '<div class="sub" style="text-align:center;font-weight:700;margin:0 8px 6px">'+t('hbSub')+'</div>'
  +nav2(esc(mname(hY,hM))+' '+hY,'k_hp','k_hn')
  +'<div class="card" style="background:'+PASTEL[0]+'">'+radial()+'</div>'
  +'<div class="card"><div class="yh" style="margin:0 0 6px"><button class="btn alt sm" data-a="k_hdn">'+(S.lang==='ar'?'›':'‹')+'</button><b>'+t('hbDay')+' '+hDay+'</b><button class="btn alt sm" data-a="k_hdp">'+(S.lang==='ar'?'‹':'›')+'</button></div>'+rows+'</div>';
}
function renMod(kind,id,cur){
 modal('<h2>'+t('ibRename')+'</h2><input id="rn_in" value="'+esc(cur)+'">'+'<div class="actions"><button class="btn alt" data-a="close">'+t('cancel')+'</button><button class="btn" data-a="k_rensave" data-v="'+kind+':'+id+'">'+t('save')+'</button></div>');
 setTimeout(()=>{const e=$('#rn_in');if(e){e.focus();e.select()}},60);
}

/* ================= render wrapper ================= */
const PAGES=['ibadat','mcal','hbt'];
const prevRender=window.render;
window.render=function(){
 if(PAGES.indexOf(tab)>=0){
  applyTheme();document.body.dataset.tab=tab;
  const body=tab==='ibadat'?vIbadat():tab==='mcal'?vCal():vHbt();
  $('#app').innerHTML=header()+back()+'<h2>'+t(tab)+'</h2>'+body+nav();
  if(tab==='ibadat')setTimeout(ibScroll,30);
  return;
 }
 prevRender();
 if(tab==='more'){
  const g=document.querySelector('#app .grid');
  if(g)[['ibadat',0],['mcal',1],['hbt',3]].forEach(a=>{
   if(g.querySelector('[data-v="'+a[0]+'"]'))return;
   const d=document.createElement('div');d.className='card note hub';d.dataset.a='tab';d.dataset.v=a[0];d.style.background=PASTEL[a[1]];d.innerHTML=svg(a[0])+'<b>'+t(a[0])+'</b>';g.appendChild(d);
  });
 }
};

/* ================= events ================= */
document.addEventListener('input',e=>{
 if(e.target.id==='cl_notes'){cal().notes[mkey(cY,cM)]=e.target.value;clearTimeout(window.__clT);window.__clT=setTimeout(save,400)}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');if(!el)return;
 const a=el.dataset.a,v=el.dataset.v;
 if(a==='add'&&PAGES.indexOf(tab)>=0){e.stopPropagation();if(tab==='mcal')taskModal(null);return}
 if(a.slice(0,2)!=='k_')return;
 e.stopPropagation();
 switch(a){
  case 'k_ib':ibToggle(v);break;
  case 'k_ibp':ibM--;if(ibM<0){ibM=11;ibY--}render();break;
  case 'k_ibn':ibM++;if(ibM>11){ibM=0;ibY++}render();break;
  case 'k_ibren':ibD();renMod('ib',v,S.ib.names[v]||IB.reduce((r,s)=>r||(s[1].find(q=>q[0]===v)||[])[1],''));break;
  case 'k_cp':cM--;if(cM<0){cM=11;cY--}render();break;
  case 'k_cn':cM++;if(cM>11){cM=0;cY++}render();break;
  case 'k_cws':cal().ws=+v;save();render();break;
  case 'k_cday':dayModal(v);break;
  case 'k_cadd':closeModal();taskModal(null);setTimeout(()=>{const f=$('#f_date');if(f)f.value=v},0);break;
  case 'k_hp':hM--;if(hM<0){hM=11;hY--}hDay=1;render();break;
  case 'k_hn':hM++;if(hM>11){hM=0;hY++}hDay=1;render();break;
  case 'k_hdn':hDay=Math.max(1,hDay-1);render();break;
  case 'k_hdp':hDay=Math.min(dim(hY,hM),hDay+1);render();break;
  case 'k_hck':case 'k_hseg':{
   const H=hb(),L=H.log[mkey(hY,hM)];let i,d;
   if(a==='k_hck'){i=+v;d=hDay}else{const p=v.split(':');i=+p[0];d=+p[1];hDay=d}
   const arr=L[i]||(L[i]=[]),k=arr.indexOf(d);if(k<0)arr.push(d);else arr.splice(k,1);
   save();render();break}
  case 'k_hren':renMod('hb',v,hb().names[+v]||'');break;
  case 'k_rensave':{
   const p=v.split(':'),val=($('#rn_in').value||'').trim();
   if(p[0]==='ib'){ibD();if(val)S.ib.names[p[1]]=val;else delete S.ib.names[p[1]]}
   else{hb().names[+p[1]]=val}
   save();closeModal();render();break}
 }
},true);

window.__pack2={radial};
})();
