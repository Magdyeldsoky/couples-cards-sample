// Demo only: all data stays in this browser. The "other person" is simulated so the reveal flow can be seen alone.
var BANK = [
  {t:'خفيف',q:'إيه أكتر حاجة صغيرة بتفرحك في يومك؟'},
  {t:'ذكريات',q:'إيه أحلى مكان روحناه سوا، ولماذا؟'},
  {t:'أحلام',q:'لو معاك أسبوع إجازة وميزانية مفتوحة، هتسافر فين؟'},
  {t:'تقدير',q:'اكتب حاجة بحبها فيك ونادراً ما بقولها.'},
  {t:'عميق',q:'إيه الحاجة اللي بتحتاجها مني لما تكون متضايق؟'},
  {t:'خفيف',q:'لو هنطبخ سوا الليلة، هنعمل إيه؟'},
  {t:'مستقبل',q:'إيه الهدف اللي نفسك نحققه سوا السنة دي؟'},
  {t:'عميق',q:'إيه أكتر لحظة حسيت فيها إننا فريق؟'}
];
var SIM = ['حاجة بسيطة زي كوباية قهوة هادية الصبح.','مكان هادي على البحر وقتها الدنيا كانت بسيطة.','أي مدينة فيها مشي كتير وأكل حلو.','طريقة اهتمامك بالتفاصيل الصغيرة.','أسمع منك الأول من غير ما تحل المشكلة.','مكرونة بالصوص وفيلم بعدها.','نبدأ مشروع صغير نحبه سوا.','وقت ما واجهنا مشكلة وحلناها بهدوء.'];
var $app=document.getElementById('app'),toast=document.getElementById('toast');
var S=JSON.parse(localStorage.getItem('demo')||'null')||{who:null,mine:{},other:{},idx:0};
function save(){localStorage.setItem('demo',JSON.stringify(S))}
function say(t){toast.textContent=t;toast.className='on';clearTimeout(say.t);say.t=setTimeout(function(){toast.className=''},2200)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function login(){
  $app.innerHTML='<div class="login"><div class="logo"><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2 0 3.8 1.100 5.400 3 1.600-1.900 3.400-3 5.400-3 3.600 0 5.700 3.700 4.200 7.200C19.500 16.400 12 21 12 21z"/></svg></div><h1 class="brand">بيننا</h1><p class="sub">مكان صغير بين اتنين بس: كروت أسئلة، كل واحد يجاوب، والإجابات تظهر لما الاتنين يخلصوا.</p>'+
  '<div class="who"><button data-w="a" class="'+(S.who==='a'?'on':'')+'">الشخص الأول</button><button data-w="b" class="'+(S.who==='b'?'on':'')+'">الشخص التاني</button></div>'+
  '<button class="btn" id="go">ابدأ التجربة</button><p class="note">نسخة عرض: لا يوجد تسجيل ولا خادم، والبيانات تبقى في متصفحك فقط.</p></div>'+demo();
  $app.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){S.who=b.dataset.w;login()}});
  document.getElementById('go').onclick=function(){if(!S.who){say('اختار مين انت الأول');return}save();main()};
}
function demo(){return '<div class="demo">عينة أعمال واجهات أمامية، محتوى تجريبي</div>'}
function main(){
  var total=BANK.length,done=Object.keys(S.mine).length,pct=Math.round(done/total*100);
  var h='<div class="top"><h2>بيننا</h2><span class="chip">'+done+' / '+total+'</span></div><div class="prog"><b style="width:'+pct+'%"></b></div>';
  BANK.forEach(function(c,i){
    if(i>S.idx&&!S.mine[i])return;
    var mine=S.mine[i],ot=S.other[i];
    h+='<div class="card '+(i%2?'t2':'')+'"><span class="tag">'+c.t+'</span><div class="q">'+esc(c.q)+'</div>';
    if(!mine){h+='<textarea id="t'+i+'" placeholder="اكتب إجابتك بصراحة..."></textarea><div class="row"><button class="btn" data-s="'+i+'">إرسال الإجابة</button></div>'}
    else{
      h+='<div class="ans me"><small>إجابتك</small>'+esc(mine)+'</div>';
      h+=ot?'<div class="ans ot reveal"><small>إجابة الطرف التاني</small>'+esc(ot)+'</div>':'<div class="lock"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg> في انتظار إجابة الطرف التاني</div><div class="row"><button class="btn soft" data-o="'+i+'">محاكاة رد الطرف التاني</button></div>';
    }
    h+='</div>';
  });
  if(done===total&&Object.keys(S.other).length===total)h+='<div class="card done"><h2>خلصتوا كل الكروت</h2><p class="sub">كل الإجابات ظهرت للطرفين.</p><div class="row"><button class="btn soft" id="rs">إعادة التجربة</button></div></div>';
  $app.innerHTML=h+demo();
  $app.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var i=+b.dataset.s,v=document.getElementById('t'+i).value.trim();if(!v){say('اكتب إجابة الأول');return}S.mine[i]=v;S.idx=Math.max(S.idx,i+1);save();say('تم الإرسال');main()}});
  $app.querySelectorAll('[data-o]').forEach(function(b){b.onclick=function(){var i=+b.dataset.o;S.other[i]=SIM[i];save();main()}});
  var r=document.getElementById('rs');if(r)r.onclick=function(){S={who:S.who,mine:{},other:{},idx:0};save();main();window.scrollTo(0,0)};
}
S.who?main():login();
