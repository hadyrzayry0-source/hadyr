/* Bloomly lux: new color palettes (replace pastels) + encouraging messages */
(function(){
'use strict';
Object.assign(T.ar,{lxPal:'الألوان',lxPraise:'رسائل التشجيع بعد كل إنجاز',lxOn:'مفعّلة',lxOff:'موقوفة'});
Object.assign(T.en,{lxPal:'Colors',lxPraise:'Encouragement after each achievement',lxOn:'On',lxOff:'Off'});

/* ---------- 1) palettes: [id, ar, en, light, strong] ---------- */
const P=[
 ['bl','بلوم: برقوقي وبنفسجي','Bloomly Plum','#C5D2F8','#4F0C28'],
 ['plumlav','برقوق وخزامى','Plum & Lavender','#CEBADF','#592043'],
 ['mocha','موكا ووردي','Mocha & Blush','#E9CBC3','#7B6154'],
 ['gold','ذهبي خافت','Muted Gold','#F6EFE9','#C3A778'],
 ['amber','عنبر وكاكاو','Amber & Cocoa','#DDC5A3','#342721'],
 ['lilac','ليلكي وإسبريسو','Lilac & Espresso','#EFD6FE','#3E211E'],
 ['vanilla','فانيلا وموف','Vanilla & Taupe','#F7E6A9','#8A6674'],
 ['powder','أزرق بودرة ونبيذ','Powder Blue & Wine','#9DB3D3','#3F1521'],
 ['parch','بيرغندي وكريمي','Burgundy & Cream','#EDE3C8','#5C1F2E'],
 ['navy','كحلي وكريمي','Ink Navy & Cream','#EDE3C8','#1B2A3D'],
 ['chocoblue','أزرق وشوكولا','Blue & Chocopie','#C4DAE8','#432F2E'],
 ['chocobutter','زبدة وشوكولا','Butter & Chocopie','#FEEFB8','#432F2E'],
 ['peony','فاوانيا وإسبريسو','Peony & Espresso','#F4C9D6','#3E2723'],
 ['bean','فانيلا وموس','Vanilla Bean & Moss','#F4EFE6','#523D2D'],
 ['cherry','كرز وماتشا','Cherry & Matcha','#BAD797','#670626'],
 ['mousse','فراولة وماسالا','Strawberry & Masala','#F0CDD2','#9B5555'],
 ['denim','زبدة ودنيم','Butter & Denim','#F6EACC','#5E83AE'],
 ['vlilac','ليلكي عتيق ورمادي','Vintage Lilac & Graphite','#E8CCD8','#6C6C6A'],
 ['tearose','وردة الشاي وأبنوس','Tea Rose & Ebony','#F4C2C2','#555D50'],
 ['midnight','منتصف الليل وروزي','Midnight & Rosy','#E69EA0','#394963']
];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(h,o,w)=>hex(rgb(h).map((v,i)=>v*(1-w)+rgb(o)[i]*w));
const lum=h=>{const r=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r[0]+.7152*r[1]+.0722*r[2]};
const pal={};
P.forEach(p=>{
 pal[p[0]]=p;
 THEMES[p[0]]=[mix(p[3],'#ffffff',.38),mix(p[3],'#ffffff',.78),p[4]];
 T.ar['th_'+p[0]]=p[1];T.en['th_'+p[0]]=p[2];
});
Object.keys(THEMES).forEach(k=>{if(!pal[k])THEMES[k]=THEMES.bl});
if(!S.lux||typeof S.lux!=='object')S.lux={v:1,praise:true};
if(!pal[S.theme]){S.theme='bl';save()}

const prevApply=window.applyTheme;
window.applyTheme=function(){
 prevApply();
 const p=pal[S.theme]||pal.bl,r=document.documentElement.style;
 r.setProperty('--onac',lum(p[4])>.42?'#111':'#fff');
 const L=p[3],D=p[4];
 const c=[mix(L,'#ffffff',.45),mix(L,'#ffffff',.7),mix(D,'#ffffff',.84),mix(mix(L,D,.2),'#ffffff',.6)];
 for(let i=0;i<4;i++)PASTEL[i]=c[i];
};
const st=document.createElement('style');
st.textContent='nav button.on{color:var(--onac,#111)}.cg .hd,.cg .tt,.todo-h,.todo-h *,.mg i.h,.sres mark{color:var(--onac,#111)}'
+'.lxg{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}'
+'.lxp{display:flex;align-items:center;gap:8px;border:2px solid rgba(0,0,0,.12);border-radius:14px;background:#fff;padding:8px;font:inherit;font-size:13px;font-weight:700;color:#111;text-align:start}'
+'.lxp.on{border-color:#111}.lxp .ch{display:flex;flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.25)}.lxp .ch i{flex:1}'
+'#lxp{position:fixed;top:max(14px,env(safe-area-inset-top));inset-inline:14px;z-index:99;display:flex;justify-content:center;pointer-events:none}'
+'#lxp>div{pointer-events:auto;max-width:480px;background:#fff;color:#111;border-radius:18px;padding:12px 16px;font-weight:700;font-size:15px;line-height:1.7;box-shadow:0 6px 24px rgba(0,0,0,.22);border-inline-start:6px solid var(--ac);animation:lxin .35s ease}'
+'@keyframes lxin{from{transform:translateY(-16px);opacity:0}to{transform:none;opacity:1}}';
document.head.appendChild(st);

/* settings: replace the theme card */
function cardEnd(h,start){
 let d=0,re=/<div\b|<\/div>/g,m;re.lastIndex=start;
 while((m=re.exec(h))){if(m[0]==='</div>'){d--;if(d===0)return re.lastIndex}else d++}
 return -1;
}
const prevSet=window.vSettings;
window.vSettings=function(){
 let h=prevSet();
 const key='<label>'+t('theme')+'</label>',i=h.indexOf(key);
 const lg=S.lang==='ar'?1:2;
 const grid='<div class="card"><label>'+t('lxPal')+'</label><div class="lxg">'+P.map(p=>'<button data-a="theme" data-v="'+p[0]+'" class="lxp'+(S.theme===p[0]?' on':'')+'"><span class="ch"><i style="background:'+p[3]+'"></i><i style="background:'+p[4]+'"></i></span><span>'+esc(S.lang==='ar'?p[1]:p[2])+'</span></button>').join('')+'</div></div>';
 const pr='<div class="card"><label>'+t('lxPraise')+'</label><div class="adseg" style="margin:6px 0 0"><button data-a="l_pr" data-v="1" class="'+(S.lux.praise?'on':'')+'">'+t('lxOn')+'</button><button data-a="l_pr" data-v="0" class="'+(S.lux.praise?'':'on')+'">'+t('lxOff')+'</button></div></div>';
 if(i<0)return h+pr;
 const start=h.lastIndexOf('<div class="card">',i),end=cardEnd(h,start);
 if(start<0||end<0)return h+pr;
 return h.slice(0,start)+grid+pr+h.slice(end);
};

/* ---------- 2) encouragement ---------- */
const M={
 prayer:{ar:['ما شاء الله، تقبّل الله صلاتك يا عزيزتي 🤍','جعل الله الصلاة قرّة عينك وراحة قلبك','ما شاء الله، ثبّتك الله على الصلاة وبارك في مجهودك','أتمّ الله عليك نعمة الخشوع، بارك الله فيك'],
  en:['Masha Allah, may Allah accept your prayer, dear 🤍','May Allah make prayer the comfort of your heart','Masha Allah, may Allah keep you steady and bless your effort']},
 dhikr:{ar:['ما شاء الله، بارك الله فيك وجعل الذكر نورا لقلبك','اللهم بارك في مجهودك يا عزيزتي ✨','تقبّل الله ذكرك وكتب لك الأجر','ما شاء الله، رطّب الله لسانك بذكره دائما'],
  en:['Masha Allah, may remembrance be a light in your heart ✨','May Allah bless your effort, dear','May Allah accept your dhikr and reward you']},
 quran:{ar:['ما شاء الله، بارك الله في وقتك مع القرآن وجعله ربيع قلبك 🤍','جعلك الله من أهل القرآن، ما شاء الله على اجتهادك','نوّر الله قلبك بالقرآن وبارك في مجهودك','ما شاء الله، ثبّت الله لك ما تقرئين وجعله شفيعا لك'],
  en:['Masha Allah, may the Quran be the spring of your heart 🤍','May Allah make you among the people of the Quran','May Allah light your heart with the Quran and bless your effort']},
 sport:{ar:['نفع الله بجسمك وشكر الله سعيك في تحسين صحتك 💪','ما شاء الله، بارك الله في عافيتك وقوّتك','أحسنتِ! شكر الله سعيك وجعل صحتك دائمة','الله يعطيك العافية على اجتهادك'],
  en:['May Allah bless your body and reward your effort for your health 💪','Masha Allah, well done! Keep going','Great job, your health says thank you']},
 study:{ar:['بارك الله في علمك وجعلك من النافعين في الأرض 📚','ما شاء الله، زادك الله علما وفهما ونفعا','اللهم انفعها بما علّمتها وزدها علما، أحسنتِ','فتح الله عليك وسهّل لك طريق العلم'],
  en:['May Allah bless your knowledge and make you a benefit to the world 📚','Masha Allah, may your knowledge keep growing','Well done, every page counts']},
 kids:{ar:['بارك الله في جهدك لأجل الأطفال، جعلك الله مربية صالحة ونافعة 🌸','ما شاء الله، كل عمل لأجل الأطفال استثمار في المستقبل','أحسنتِ، بارك الله في وقتك وجهدك مع الصغار'],
  en:['May Allah bless your work for the children, you will be a wonderful teacher 🌸','Masha Allah, every effort for kids shapes the future','Well done, they are lucky to have you']},
 health:{ar:['ما شاء الله، اعتناؤك بنفسك نعمة، حفظك الله وعافاك 🌿','بارك الله في صحتك وشكر سعيك في العناية بنفسك','أحسنتِ، جسمك أمانة وأنتِ تحسنين رعايتها','عافاك الله وأتمّ عليك نعمة الصحة'],
  en:['Masha Allah, taking care of yourself is a gift 🌿','May Allah bless your health, well done','Your body thanks you, great job']},
 habit:{ar:['ما شاء الله، الاستمرار أجمل من الكمال، بارك الله في عزيمتك ✨','ثبّتك الله وسدّد خطاك، يوم جديد وعادة جديدة','أحسنتِ، ثباتك على عاداتك يبني شخصية رائعة'],
  en:['Masha Allah, consistency beats perfection ✨','Another day, another habit, well done','Your steady habits are building a wonderful you']},
 goal:{ar:['ما شاء الله، خطوة جميلة نحو هدفك، بارك الله في مجهودك 🎯','سهّل الله لك الوصول لهدفك وبارك في خطاك','أحسنتِ، كل خطوة تقرّبك أكثر'],
  en:['Masha Allah, a beautiful step towards your goal 🎯','May Allah make your goal easy to reach','Well done, every step brings you closer']},
 task:{ar:['ما شاء الله، أحسنتِ يا عزيزتي، بارك الله في مجهودك 💜','أنجزتِ! جزاك الله خيرا وسهّل لك ما بعده','يعطيك العافية، خطوة جميلة وبارك الله فيك','فخورة بك! بارك الله في وقتك وجهدك','ما شاء الله تبارك الله، كل إنجاز يقرّبك من أهدافك'],
  en:['Masha Allah, well done, dear 💜','Done! May Allah reward you and ease what comes next','Lovely step, proud of you','Great work, every task brings you closer to your goals']}
};
const RX=[
 ['quran',/قرآن|قران|مصحف|ورد|تجويد|ختمة|تدبر|quran|surah|mushaf/i],
 ['prayer',/صلا|فجر|ظهر|عصر|مغرب|عشاء|ضحى|قيام|وتر|prayer|salah|fajr|dhuhr|asr|maghrib|isha/i],
 ['dhikr',/ذكر|أذكار|اذكار|تسبيح|دعاء|استغفار|dhikr|adhkar|dua/i],
 ['sport',/رياض|جري|ركض|مشي|تمرين|تمارين|جيم|يوغا|سباح|gym|run|walk|sport|workout|yoga|exercise|swim/i],
 ['kids',/روضة|أطفال|اطفال|طفل|ستاج|تقرير|مربية|stage|kindergarten|children|kids/i],
 ['study',/قراء|قراية|كتاب|دراس|مراجع|امتحان|درس|حفظ|تعلم|read|study|book|exam|lesson|learn|course/i],
 ['health',/ماء|شرب|نوم|نام|دواء|طبيب|فيتامين|بشرة|عناية|water|sleep|doctor|vitamin|skin|selfcare/i]
];
function cat(text,def){text=String(text||'');for(const r of RX)if(r[1].test(text))return r[0];return def||'task'}
const last={};
function praise(c){
 if(!S.lux||!S.lux.praise)return;
 const L=M[c]||M.task,arr=L[S.lang==='ar'?'ar':'en']||L.ar;
 let k=Math.floor(Math.random()*arr.length);if(arr.length>1&&k===last[c])k=(k+1)%arr.length;last[c]=k;
 let el=document.getElementById('lxp');
 if(!el){el=document.createElement('div');el.id='lxp';document.body.appendChild(el)}
 el.innerHTML='<div>'+esc(arr[k])+'</div>';
 el.firstChild.onclick=()=>{el.innerHTML=''};
 clearTimeout(praise.t);praise.t=setTimeout(()=>{el.innerHTML=''},4200);
}
window.bloomPraise=praise;

/* recolor the paper tabs drawn by look.js with the active palette */
const prevR=window.render;
window.render=function(){
 prevR.apply(this,arguments);
 document.querySelectorAll('[style*="--tab"]').forEach((el,i)=>{
  const c=PASTEL[i%4];el.style.setProperty('--tab',c);
  if(el.classList.contains('tabc'))el.style.background=c;
 });
};

const todayS=()=>ymd(new Date());
function snap(a,v){
 try{
  if(a==='toggle'){const x=S.tasks.find(q=>q.id===v);return x?{done:x.done,cnt:x.cnt||0,txt:x.text}:null}
  if(a==='checkin'){const g=S.goals.find(q=>q.id===v);return g?{has:(g.days||[]).includes(todayS()),txt:g.title||g.text||g.name}:null}
  if(a==='inc'){const g=S.goals.find(q=>q.id===v);return g?{n:g.current,txt:g.title||g.text||g.name}:null}
 }catch(e){}
 return null;
}
window.addEventListener('click',e=>{
 const el=e.target.closest&&e.target.closest('[data-a]');if(!el)return;
 const a=el.dataset.a,v=el.dataset.v;
 if(a==='l_pr'){e.stopPropagation();S.lux.praise=v==='1';save();render();return}
 let before=null,fn=null;
 if(a==='toggle'||a==='checkin'||a==='inc'){before=snap(a,v);if(!before)return;
  fn=()=>{
   if(a==='toggle'){const x=S.tasks.find(q=>q.id===v);if(x&&((x.done&&!before.done)||(x.cnt||0)>before.cnt))praise(cat(before.txt,'task'))}
   else if(a==='checkin'){const g=S.goals.find(q=>q.id===v);if(g&&!before.has&&(g.days||[]).includes(todayS()))praise(cat(before.txt,'habit'))}
   else{const g=S.goals.find(q=>q.id===v);if(g&&g.current>before.n)praise(cat(before.txt,'goal'))}
  };
 }else if(a==='k_ib'){
  const i=v.indexOf(':'),r=v.slice(0,i),d=+v.slice(i+1);
  const has=()=>{const t0=document.querySelector('[data-a="k_ib"][data-v="'+v+'"]');return !!(t0&&t0.classList.contains('on'))};
  const was=has();
  fn=()=>{if(!was&&has())praise(r[0]==='p'?'prayer':r[0]==='q'?'quran':'dhikr')};
 }else if(a==='k_hck'||a==='k_hseg'){
  const p=v.split(':'),idx=+p[0];
  const had=()=>{const H=S.hb;if(!H||!H.log)return null;const ks=Object.keys(H.log);return JSON.stringify(H.log)};
  const b0=had();
  fn=()=>{if(had()!==b0){const nm=(S.hb.names&&S.hb.names[idx])||'';
   const after=JSON.stringify(S.hb.log);
   if(after.length>b0.length)praise(cat(nm,'habit'))}};
 }else if(a==='s_wp'){fn=()=>praise('health')}
 if(fn)setTimeout(fn,90);
},true);
render();
})();
