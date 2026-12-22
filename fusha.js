/* Bloomly: Arabic Fusha (default) with switch back to Tunisian */
(function(){
'use strict';
const F={
noTasks:'لا توجد مهام هنا',noNotes:'لا توجد ملاحظات',noGoals:'لا توجد أهداف',taskText:'ما المهمة؟',body:'اكتب شيئا...',locked:'ملاحظة مقفلة',target:'رقم مستهدف',streak:'يوم متتالٍ',wrongPin:'الرمز خاطئ',noMatch:'الرمزان غير متطابقين',newPin:'اختر رمزا من 4 أرقام',chooseImg:'اختر صورة',storageFull:'الذاكرة ممتلئة، جرّب صورة أصغر',remNote:'تعمل التذكيرات عندما يكون التطبيق مفتوحا أو في الخلفية.',noSheets:'لا توجد جداول',calHint:'افتح الملف الذي نزل ليُضاف إلى التقويم',
tmBusy:'يوجد مؤقّت يعمل الآن',tmEndBreak:'انتهت الراحة، لنعد إلى التركيز',jrNone:'لم تكتبي شيئا بعد',jrText:'كيف كان يومك؟',rdNoBooks:'لا توجد كتب',
qrLeft:'متبقٍّ {n} يوما للختمة',pNext:'الصلاة القادمة',pNoLoc:'لم أتمكن من تحديد موقعك',pNotifOn:'ينبّه عندما يكون التطبيق مفتوحا أو في الخلفية',pTomorrow:'غدا',
todoNote:'قدّمي أفضل ما عندك ثم ارتاحي، فأنتِ تفعلين خيرا!',yrNone:'لا توجد مهام في هذا اليوم',yrAdd:'أضف مهمة',csAdd:'أضف نغمة من هاتفك',csReset:'استرجاع الافتراضي',csBad:'لا يمكنني استخدام هذا الملف',csAdded:'تمت إضافة النغمة',csPreview:'هكذا سيبدو الخط',
tdNone:'لا توجد لديك مهام اليوم 🎉',tdMore:'عرض الكل',tdHome:'افتح التطبيق على هذه الصفحة',tdPrayer:'الصلاة القادمة',bkSave:'احفظ نسخة في الهاتف',bkShare:'أرسل / شارك النسخة',bkNever:'لم تُنشئي أي نسخة',bkFreq:'ذكّرني بالنسخة كل',bkOff:'لا أريد',bkImport:'استرجع من نسخة',bkDueSub:'احفظي نسخة حتى لا تضيع بياناتك',bkNow:'احفظ الآن',
rpNone:'لا يتكرر',rpEvery:'كل كم يوما؟',rpNext:'تكررت إلى',srPh:'ابحث في المهام والملاحظات والجداول...',srNone:'لم أجد شيئا',srHint:'اكتب كلمة لأبحث عنها في التطبيق كله',hRemind:'ذكّرني بشرب الماء كل',hOff:'لا أريد',hRemindMsg:'حان وقت شرب كوب من الماء 💧',hWake:'وقت الاستيقاظ',hGlass:'كوب',tsReset:'تصفير',
clNoTasks:'لا توجد مهام',hbEdit:'عدّل أسماء العادات',ibRename:'غيّر الاسم'};
const orig={};
Object.keys(F).forEach(k=>{if(k in T.ar)orig[k]=T.ar[k]});
Object.assign(T.ar,{fsLang:'لهجة العربية',fsFusha:'الفصحى',fsTn:'التونسية'});
Object.assign(T.en,{fsLang:'Arabic style',fsFusha:'Standard',fsTn:'Tunisian'});
function apply(){Object.assign(T.ar,S.fusha===false?orig:F)}
apply();
const prevSet=window.vSettings;
window.vSettings=function(){
 const h=prevSet();
 const on=S.fusha!==false;
 return h+'<div class="card"><label>'+t('fsLang')+'</label><div class="adseg" style="margin:6px 0 0"><button data-a="f_set" data-v="1" class="'+(on?'on':'')+'">'+t('fsFusha')+'</button><button data-a="f_set" data-v="0" class="'+(on?'':'on')+'">'+t('fsTn')+'</button></div></div>';
};
window.addEventListener('click',e=>{
 const el=e.target.closest('[data-a="f_set"]');if(!el)return;
 e.stopPropagation();S.fusha=el.dataset.v==='1';apply();save();render();
},true);
render();
})();
