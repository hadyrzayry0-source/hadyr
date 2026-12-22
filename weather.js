/* Bloomly weather (Open-Meteo, no key). Needs internet; last result cached. */
(function(){
'use strict';
const CITIES={tunis:[36.8065,10.1815],ariana:[36.8665,10.1647],benarous:[36.7531,10.2189],manouba:[36.8089,10.0863],nabeul:[36.4513,10.7357],zaghouan:[36.4029,10.1429],bizerte:[37.2744,9.8739],beja:[36.7256,9.1817],jendouba:[36.5011,8.7802],kef:[36.1742,8.7049],siliana:[36.0849,9.3708],sousse:[35.8256,10.6369],monastir:[35.7643,10.8113],mahdia:[35.5047,11.0622],kairouan:[35.6781,10.0963],kasserine:[35.1676,8.8365],sidibouzid:[35.0382,9.4849],sfax:[34.7406,10.7603],gafsa:[34.425,8.7842],tozeur:[33.9197,8.1335],kebili:[33.7044,8.969],gabes:[33.8815,10.0982],medenine:[33.3549,10.5055],tataouine:[32.9297,10.4518]};
Object.assign(T.ar,{weather:'الطقس',wCity:'المدينة',wGps:'موقعي الحالي (GPS)',wFeels:'الإحساس',wHum:'الرطوبة',wWind:'الرياح',wRise:'الشروق',wSet:'الغروب',wHourly:'الساعات القادمة',wAlert:'تنبيه المطر قبل ساعة',wAlertNote:'يعمل عندما يكون التطبيق مفتوحا أو في الخلفية.',wLoad:'جارٍ التحميل...',wErr:'تعذّر جلب الطقس، تأكدي من الإنترنت',wOld:'آخر تحديث محفوظ',wRefresh:'تحديث',wNoLoc:'لم أتمكن من تحديد موقعك',wRainSoon:'قد يهطل المطر بعد ساعة تقريبا ☔',wKmh:'كم/س',wOn:'تشغيل',wOff:'إيقاف',
 w0:'صافٍ',w1:'صافٍ غالبا',w2:'غائم جزئيا',w3:'غائم',w45:'ضباب',w48:'ضباب',w51:'رذاذ خفيف',w53:'رذاذ',w55:'رذاذ كثيف',w61:'مطر خفيف',w63:'مطر',w65:'مطر غزير',w66:'مطر متجمّد',w67:'مطر متجمّد',w71:'ثلج خفيف',w73:'ثلج',w75:'ثلج كثيف',w77:'حبيبات ثلج',w80:'زخات خفيفة',w81:'زخات مطر',w82:'زخات غزيرة',w85:'زخات ثلج',w86:'زخات ثلج',w95:'عاصفة رعدية',w96:'عاصفة رعدية وبرَد',w99:'عاصفة رعدية وبرَد'});
Object.assign(T.en,{weather:'Weather',wCity:'City',wGps:'My location (GPS)',wFeels:'Feels like',wHum:'Humidity',wWind:'Wind',wRise:'Sunrise',wSet:'Sunset',wHourly:'Next hours',wAlert:'Rain alert 1 hour before',wAlertNote:'Works while the app is open or in background.',wLoad:'Loading...',wErr:"Couldn't get weather, check your internet",wOld:'Last saved update',wRefresh:'Refresh',wNoLoc:"Couldn't get your location",wRainSoon:'Rain may start in about an hour ☔',wKmh:'km/h',wOn:'On',wOff:'Off',
 w0:'Clear',w1:'Mostly clear',w2:'Partly cloudy',w3:'Overcast',w45:'Fog',w48:'Fog',w51:'Light drizzle',w53:'Drizzle',w55:'Heavy drizzle',w61:'Light rain',w63:'Rain',w65:'Heavy rain',w66:'Freezing rain',w67:'Freezing rain',w71:'Light snow',w73:'Snow',w75:'Heavy snow',w77:'Snow grains',w80:'Light showers',w81:'Rain showers',w82:'Heavy showers',w85:'Snow showers',w86:'Snow showers',w95:'Thunderstorm',w96:'Thunderstorm, hail',w99:'Thunderstorm, hail'});
for(const k in CITIES){if(!T.ar['c_'+k])T.ar['c_'+k]=k;if(!T.en['c_'+k])T.en['c_'+k]=k}
IC.weather='<circle cx="9" cy="9" r="3.5"/><path d="M9 2.5v1.5M2.5 9H4M4.6 4.6l1 1M13.4 4.6l-1 1"/><path d="M8 20h9a3.5 3.5 0 000-7 5 5 0 00-9.6-1A4 4 0 008 20z"/>';
function W(){if(!S.wx||typeof S.wx!=='object')S.wx={};const w=S.wx;if(!w.city)w.city='tunis';if(typeof w.lat!=='number'){w.lat=CITIES.tunis[0];w.lng=CITIES.tunis[1]}return w}
const wt=c=>t('w'+({0:0,1:1,2:2,3:3,45:45,48:48,51:51,53:53,55:55,56:51,57:53,61:61,63:63,65:65,66:66,67:67,71:71,73:73,75:75,77:77,80:80,81:81,82:82,85:85,86:86,95:95,96:96,99:99}[c]??3));
const emo=(c,day)=>c===0||c===1?(day?'☀️':'🌙'):c===2?(day?'⛅':'☁️'):c===3?'☁️':c===45||c===48?'🌫️':c>=51&&c<=67||c>=80&&c<=82?'🌧️':c>=71&&c<=77||c===85||c===86?'❄️':c>=95?'⛈️':'☁️';
let busy=false,err='';
function fetchW(){
 const w=W();busy=true;err='';if(tab==='weather')render();
 const u='https://api.open-meteo.com/v1/forecast?latitude='+w.lat+'&longitude='+w.lng+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,weather_code,precipitation_probability&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2';
 return fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{w.cache={at:Date.now(),j:j,lat:w.lat,lng:w.lng};busy=false;save();checkRain(j);if(tab==='weather')render()}).catch(()=>{busy=false;err=t('wErr');if(tab==='weather')render()});
}
function checkRain(j){
 const w=W();if(!w.alert||!j||!j.hourly)return;
 try{const now=Date.now(),H=j.hourly;
  for(let i=0;i<H.time.length;i++){const tm=new Date(H.time[i]).getTime();
   if(tm>now&&tm-now<=3600e3*1.2&&(H.precipitation_probability[i]>=60||(H.weather_code[i]>=51&&H.weather_code[i]<=67)||(H.weather_code[i]>=80&&H.weather_code[i]<=82))){
    const key=H.time[i];if(w.lastAlert===key)return;w.lastAlert=key;save();
    toast(t('wRainSoon'));
    try{if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(r=>r.showNotification(t('wRainSoon'),{icon:'icon-192.png',badge:'icon-192.png',tag:'rain'})).catch(()=>{})}catch(e){}
    return}}
 }catch(e){}
}
function hm(s){return String(s||'').slice(11,16)}
function view(){
 const w=W(),c=w.cache&&w.cache.j,B='<button class="btn alt sm" data-a="tab" data-v="more" style="margin-bottom:6px">'+(S.lang==='ar'?'→ ':'← ')+t('back')+'</button>';
 const sel='<select data-a="w_city" id="w_city" style="width:100%;padding:10px;border-radius:12px;border:1px solid rgba(0,0,0,.12);background:#fff;font:inherit;margin-bottom:8px">'+Object.keys(CITIES).map(k=>'<option value="'+k+'"'+(w.city===k?' selected':'')+'>'+t('c_'+k)+'</option>').join('')+'<option value="gps"'+(w.city==='gps'?' selected':'')+'>'+t('wGps')+'</option></select>';
 let h=B+'<h2>'+t('weather')+'</h2><div class="card">'+sel+'<button class="btn alt sm" data-a="w_ref">'+t('wRefresh')+'</button></div>';
 if(busy)h+='<div class="card">'+t('wLoad')+'</div>';
 if(err)h+='<div class="card">'+esc(err)+'</div>';
 if(c&&c.current){
  const cu=c.current,day=cu.is_day!==0,d=c.daily;
  h+='<div class="card" style="text-align:center"><div style="font-size:54px;line-height:1.1">'+emo(cu.weather_code,day)+'</div><div style="font-size:48px;font-weight:700">'+Math.round(cu.temperature_2m)+'°</div><div style="font-size:18px">'+wt(cu.weather_code)+'</div>'+(d?'<div style="opacity:.7;margin-top:4px">↑'+Math.round(d.temperature_2m_max[0])+'° ↓'+Math.round(d.temperature_2m_min[0])+'°</div>':'')+'</div>';
  h+='<div class="card" style="display:flex;justify-content:space-around;text-align:center;gap:6px"><div><div style="opacity:.7">'+t('wFeels')+'</div><b>'+Math.round(cu.apparent_temperature)+'°</b></div><div><div style="opacity:.7">'+t('wHum')+'</div><b>'+Math.round(cu.relative_humidity_2m)+'%</b></div><div><div style="opacity:.7">'+t('wWind')+'</div><b>'+Math.round(cu.wind_speed_10m)+' '+t('wKmh')+'</b></div></div>';
  if(c.hourly){const H=c.hourly,now=Date.now();let items='',n=0;
   for(let i=0;i<H.time.length&&n<12;i++){const tm=new Date(H.time[i]).getTime();if(tm<now-1800e3)continue;n++;const hh=+hm(H.time[i]).slice(0,2);
    items+='<div style="min-width:58px;text-align:center"><div style="opacity:.7;font-size:13px">'+hm(H.time[i])+'</div><div style="font-size:24px">'+emo(H.weather_code[i],hh>=6&&hh<19)+'</div><b>'+Math.round(H.temperature_2m[i])+'°</b><div style="font-size:12px;opacity:.7">💧'+(H.precipitation_probability[i]||0)+'%</div></div>'}
   h+='<div class="card"><label>'+t('wHourly')+'</label><div style="display:flex;gap:8px;overflow-x:auto;margin-top:8px;direction:ltr">'+items+'</div></div>'}
  if(d)h+='<div class="card" style="display:flex;justify-content:space-around;text-align:center"><div><div style="opacity:.7">🌅 '+t('wRise')+'</div><b>'+hm(d.sunrise[0])+'</b></div><div><div style="opacity:.7">🌇 '+t('wSet')+'</div><b>'+hm(d.sunset[0])+'</b></div></div>';
  if(w.cache.at&&Date.now()-w.cache.at>3600e3)h+='<div class="card" style="opacity:.7">'+t('wOld')+': '+new Date(w.cache.at).toLocaleString(S.lang==='ar'?'ar-TN':'en-GB')+'</div>';
 }
 h+='<div class="card"><label>'+t('wAlert')+'</label><div class="adseg" style="margin:6px 0 0"><button data-a="w_al" data-v="1" class="'+(w.alert?'on':'')+'">'+t('wOn')+'</button><button data-a="w_al" data-v="0" class="'+(w.alert?'':'on')+'">'+t('wOff')+'</button></div><div style="opacity:.7;font-size:13px;margin-top:6px">'+t('wAlertNote')+'</div></div>';
 return h;
}
const prevRender=window.render;
window.render=function(){
 if(tab==='weather'){
  applyTheme();document.body.dataset.tab=tab;
  $('#app').innerHTML=header()+view()+nav();
  const w=W();if(!busy&&(!w.cache||Date.now()-w.cache.at>1800e3||w.cache.lat!==w.lat))setTimeout(()=>{if(!busy&&tab==='weather')fetchW()},50);
  return;
 }
 prevRender();
 if(tab==='more'){
  const g=document.querySelector('#app .grid');
  if(g&&!g.querySelector('[data-v="weather"]')){const d=document.createElement('div');d.className='card note hub';d.dataset.a='tab';d.dataset.v='weather';d.style.background=PASTEL[2];d.innerHTML=svg('weather')+'<b>'+t('weather')+'</b>';g.appendChild(d)}
 }
};
window.addEventListener('click',e=>{
 const el=e.target.closest('[data-a^="w_"]');if(!el)return;
 const a=el.dataset.a;e.stopPropagation();
 if(a==='w_ref')fetchW();
 else if(a==='w_al'){const w=W();w.alert=el.dataset.v==='1';save();if(w.alert&&window.Notification&&Notification.permission==='default')try{Notification.requestPermission()}catch(x){}render()}
},true);
document.addEventListener('change',e=>{
 if(e.target.id!=='w_city')return;const w=W(),v=e.target.value;
 if(v==='gps'){
  if(!navigator.geolocation){toast(t('wNoLoc'));return}
  navigator.geolocation.getCurrentPosition(p=>{w.city='gps';w.lat=p.coords.latitude;w.lng=p.coords.longitude;save();fetchW()},()=>{toast(t('wNoLoc'));render()},{timeout:10000});
 }else{w.city=v;w.lat=CITIES[v][0];w.lng=CITIES[v][1];save();fetchW()}
});
setInterval(()=>{const w=W();if(w.alert&&w.cache&&!busy&&Date.now()-w.cache.at>15*60e3)fetchW();else if(w.alert&&w.cache)checkRain(w.cache.j)},5*60e3);
render();
})();
