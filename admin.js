(function(){
if(window.top!==window.self){try{window.top.location.replace(window.self.location.href);}catch(e){}document.documentElement.innerHTML='';return;}
var CFG=window.PTG_CONFIG||{},SB=String(CFG.SUPABASE_URL||'').replace(/\/+$/,''),KEY=String(CFG.SUPABASE_ANON_KEY||'');
function $(s){return document.querySelector(s);}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var CATS={skin:'العناية بالبشرة',hair:'العناية بالشعر',body:'الجسم واليدان والقدمان',make:'مكياج الحواجب والشفاه',home:'العناية بالمنزل'};
var STAT={'new':'جديد','confirmed':'تم التأكيد','shipped':'تم الشحن','delivered':'تم التسليم','cancelled':'ملغي'};
$('#sname').textContent=CFG.STORE_NAME||'MAGY STORE';
function on(){return /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SB)&&KEY.length>20&&KEY.indexOf('YOUR')<0;}
var sess=null;try{sess=JSON.parse(sessionStorage.getItem('ymn-sess')||'null');}catch(e){}
var products=[],orders=[];

function say(t,kind){var m=$('#msg');m.textContent=t;m.className='msg '+(kind||'');m.hidden=!t;if(t)clearTimeout(say.t),say.t=setTimeout(function(){m.hidden=true;},5000);}
function tok(){return sess&&sess.access_token?sess.access_token:KEY;}
function api(path,opt){
 opt=opt||{};var h={apikey:KEY,Authorization:'Bearer '+tok()};
 if(opt.json)h['Content-Type']='application/json';
 if(opt.prefer)h.Prefer=opt.prefer;
 return fetch(SB+path,{method:opt.method||'GET',headers:h,body:opt.json?JSON.stringify(opt.json):opt.body}).then(function(r){
  if(r.status===401){logout();throw new Error('انتهت الجلسة، سجّل الدخول مرة أخرى.');}
  if(!r.ok)return r.text().then(function(t){var m='';try{m=JSON.parse(t).message||t;}catch(e){m=t;}throw new Error(m||('خطأ '+r.status));});
  return r.status===204?null:r.text().then(function(t){return t?JSON.parse(t):null;});
 });
}
function show(){
 var ok=on(),logged=ok&&sess&&sess.access_token;
 $('#setup').hidden=ok;$('#login').hidden=!ok||!!logged;$('#app').hidden=!logged;$('#who').hidden=!logged;
 if(logged){$('#email').textContent=sess.email||'';boot();}
}
function logout(){sess=null;try{sessionStorage.removeItem('ymn-sess');}catch(e){}show();}
$('#logout').addEventListener('click',logout);

$('#lf').addEventListener('submit',function(e){
 e.preventDefault();var b=$('#lbtn'),m=$('#lmsg');b.disabled=true;m.hidden=true;
 fetch(SB+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({email:$('#em').value.trim(),password:$('#pw').value})})
 .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error_description||j.msg||'بيانات الدخول غير صحيحة');return j;});})
 .then(function(j){sess={access_token:j.access_token,email:(j.user&&j.user.email)||''};
  return fetch(SB+'/rest/v1/rpc/is_admin',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+sess.access_token,'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.json();});})
 .then(function(isAdmin){if(isAdmin!==true){sess=null;throw new Error('هذا الحساب ليس مديرًا. أضف إيميله في جدول admins (راجع README-AR.txt).');}
  try{sessionStorage.setItem('ymn-sess',JSON.stringify(sess));}catch(e){}$('#pw').value='';show();})
 .catch(function(err){m.textContent=err.message;m.hidden=false;})
 .then(function(){b.disabled=false;});
});

/* tabs */
document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected',String(x===b));});
 ['products','orders','add'].forEach(function(t){$('#t-'+t).hidden=t!==b.getAttribute('data-t');});
 if(b.getAttribute('data-t')==='orders')loadOrders();
});});
var pc=$('#pc'),ac=$('#a-cat'),os=$('#os');
Object.keys(CATS).forEach(function(k){pc.insertAdjacentHTML('beforeend','<option value="'+k+'">'+CATS[k]+'</option>');ac.insertAdjacentHTML('beforeend','<option value="'+k+'">'+CATS[k]+'</option>');});
Object.keys(STAT).forEach(function(k){os.insertAdjacentHTML('beforeend','<option value="'+k+'">'+STAT[k]+'</option>');});

/* products */
function boot(){loadProducts();}
function loadProducts(){
 api('/rest/v1/products?select=*&order=id.asc').then(function(r){products=r||[];renderProducts();}).catch(function(e){say(e.message,'err');});
}
function renderProducts(){
 var q=$('#pq').value.trim().toLowerCase(),c=pc.value;
 var rows=products.filter(function(p){return (!c||p.cat===c)&&(!q||(String(p.id)+' '+(p.name_ar||'')+' '+(p.name_en||'')).toLowerCase().indexOf(q)>-1);});
 $('#pb').innerHTML=rows.map(function(p){
  return '<tr data-id="'+p.id+'"><td>'+p.id+'</td>'+
  '<td class="name">'+esc(p.name_ar)+'<small>'+esc(CATS[p.cat]||p.cat)+(p.size?' · '+esc(p.size):'')+'</small></td>'+
  '<td><input type="number" min="0" step="0.01" data-f="price" value="'+esc(p.price)+'" aria-label="السعر"></td>'+
  '<td><input type="number" min="0" step="0.01" data-f="old_price" value="'+esc(p.old_price)+'" aria-label="السعر قبل الخصم"></td>'+
  '<td><input class="s" type="number" min="0" max="5" step="0.1" data-f="rating" value="'+esc(p.rating)+'" aria-label="التقييم"></td>'+
  '<td><input class="s" type="number" min="0" step="1" data-f="reviews" value="'+esc(p.reviews)+'" aria-label="عدد المراجعات"></td>'+
  '<td><input type="checkbox" data-f="active" '+(p.active?'checked':'')+' aria-label="ظاهر في المتجر"></td>'+
  '<td><input type="checkbox" data-f="is_new" '+(p.is_new?'checked':'')+' aria-label="جديد"></td>'+
  '<td style="white-space:nowrap"><button class="btn" data-a="save">حفظ</button>'+(p.id>=100?' <button class="btn bad" data-a="del">حذف</button>':'')+'</td></tr>';
 }).join('')||'<tr><td colspan="9" class="muted">لا توجد منتجات.</td></tr>';
}
$('#pq').addEventListener('input',renderProducts);pc.addEventListener('change',renderProducts);
function num(v){v=String(v).trim();return v===''?null:Number(v);}
$('#pb').addEventListener('click',function(e){
 var b=e.target.closest('button[data-a]');if(!b)return;
 var tr=b.closest('tr'),id=tr.getAttribute('data-id');
 if(b.getAttribute('data-a')==='del'){
  if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='تأكيد الحذف';setTimeout(function(){b.dataset.sure='';b.textContent='حذف';},3500);return;}
  api('/rest/v1/products?id=eq.'+encodeURIComponent(id),{method:'DELETE'}).then(function(){say('تم حذف المنتج','ok');loadProducts();}).catch(function(er){say(er.message,'err');});return;
 }
 var f={};tr.querySelectorAll('[data-f]').forEach(function(i){var k=i.getAttribute('data-f');f[k]=i.type==='checkbox'?i.checked:num(i.value);});
 if(f.price==null||!isFinite(f.price)||f.price<0){say('اكتب سعرًا صحيحًا','err');return;}
 if(f.old_price!=null&&f.old_price<=f.price){say('السعر قبل الخصم يجب أن يكون أكبر من السعر الحالي (أو اتركه فارغًا)','err');return;}
 if(f.rating!=null&&(f.rating<0||f.rating>5)){say('التقييم من 0 إلى 5','err');return;}
 if(f.rating!=null&&!(f.reviews>0)){say('اكتب عدد المراجعات مع التقييم','err');return;}
 b.disabled=true;
 api('/rest/v1/products?id=eq.'+encodeURIComponent(id),{method:'PATCH',json:f,prefer:'return=representation'}).then(function(r){
  if(!r||!r.length)throw new Error('لم يتم الحفظ. تأكد أن حسابك مضاف في جدول admins.');
  say('تم حفظ المنتج رقم '+id,'ok');
 }).catch(function(er){say(er.message,'err');}).then(function(){b.disabled=false;});
});

/* add */
function uploadImage(file){
 var ext=({'image/png':'png','image/jpeg':'jpg','image/webp':'webp'})[file.type];
 if(!ext)return Promise.reject(new Error('نوع الصورة غير مدعوم (PNG أو JPG أو WebP)'));
 if(file.size>3*1024*1024)return Promise.reject(new Error('حجم الصورة أكبر من 3 ميجا'));
 var name='p-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.'+ext;
 return fetch(SB+'/storage/v1/object/product-images/'+name,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+tok(),'Content-Type':file.type,'x-upsert':'false'},body:file})
  .then(function(r){if(!r.ok)throw new Error('تعذر رفع الصورة. تأكد من تشغيل ملف SQL كاملًا.');return SB+'/storage/v1/object/public/product-images/'+name;});
}
$('#af').addEventListener('submit',function(e){
 e.preventDefault();var b=$('#abtn');b.disabled=true;
 var file=$('#a-file').files[0],url=$('#a-url').value.trim();
 if(url&&!/^https:\/\//i.test(url)){say('رابط الصورة يجب أن يبدأ بـ https://','err');b.disabled=false;return;}
 var old=num($('#a-old').value),price=num($('#a-price').value);
 if(old!=null&&old<=price){say('السعر قبل الخصم يجب أن يكون أكبر من السعر الحالي','err');b.disabled=false;return;}
 (file?uploadImage(file):Promise.resolve(url||null)).then(function(img){
  return api('/rest/v1/products',{method:'POST',json:{cat:ac.value,name_ar:$('#a-ar').value.trim(),name_en:$('#a-en').value.trim()||null,description:$('#a-desc').value.trim()||null,size:$('#a-size').value.trim()||null,brand:$('#a-brand').value.trim()||'PTG',price:price,old_price:old,image_url:img,is_new:true},prefer:'return=representation'});
 }).then(function(){say('تمت إضافة المنتج وسيظهر في المتجر','ok');$('#af').reset();$('#a-brand').value='PTG';loadProducts();})
 .catch(function(er){say(er.message,'err');}).then(function(){b.disabled=false;});
});

/* orders */
function loadOrders(){
 api('/rest/v1/orders?select=*&order=created_at.desc&limit=200').then(function(r){orders=r||[];renderOrders();}).catch(function(e){say(e.message,'err');});
}
function renderOrders(){
 var s=os.value,rows=orders.filter(function(o){return !s||o.status===s;});
 $('#ol').innerHTML=rows.map(function(o){
  var d=new Date(o.created_at),its=(Array.isArray(o.items)?o.items:[]).map(function(i){return '<li>'+esc(i.name)+(i.shade?' ('+esc(i.shade)+')':'')+' × '+esc(i.qty)+' = '+esc(Number(i.price)*Number(i.qty))+' جنيه</li>';}).join('');
  return '<div class="order" data-id="'+o.id+'"><div class="row"><b dir="ltr">'+esc(o.ref)+'</b><span class="muted">'+esc(d.toLocaleString('ar-EG'))+'</span><span class="pill">'+esc(STAT[o.status]||o.status)+'</span></div>'+
  '<p style="margin:6px 0">'+esc(o.name)+' · <span dir="ltr">'+esc(o.phone)+'</span> · '+esc(o.governorate)+'<br>'+esc(o.address)+(o.note?'<br><span class="muted">ملاحظات: '+esc(o.note)+'</span>':'')+'</p>'+
  '<ul>'+its+'</ul><div class="row"><b>الإجمالي: '+esc(o.total)+' جنيه (الدفع عند الاستلام)</b>'+
  '<span><select data-a="st" aria-label="تغيير الحالة" style="width:auto">'+Object.keys(STAT).map(function(k){return '<option value="'+k+'"'+(k===o.status?' selected':'')+'>'+STAT[k]+'</option>';}).join('')+'</select> '+
  '<a class="btn ghost" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+esc(String(o.phone).replace(/^0/,'20'))+'">واتساب العميل</a></span></div></div>';
 }).join('')||'<p class="muted">لا توجد طلبات.</p>';
}
os.addEventListener('change',renderOrders);$('#oref').addEventListener('click',loadOrders);
$('#ol').addEventListener('change',function(e){
 var s=e.target.closest('select[data-a="st"]');if(!s)return;var id=s.closest('.order').getAttribute('data-id');
 api('/rest/v1/orders?id=eq.'+encodeURIComponent(id),{method:'PATCH',json:{status:s.value},prefer:'return=representation'}).then(function(r){
  if(!r||!r.length)throw new Error('لم يتم التحديث');say('تم تحديث حالة الطلب','ok');loadOrders();}).catch(function(er){say(er.message,'err');});
});
show();
})();
