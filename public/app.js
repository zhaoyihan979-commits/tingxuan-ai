const $=s=>document.querySelector(s),messages=$('#messages'),form=$('#form'),input=$('#input'),send=$('#send');
let history=[],state=null,busy=false,shownIds=[],seenIds=[],stateKey='';
function bubble(text,role){const d=document.createElement('div');d.className='bubble '+role;d.textContent=text;messages.append(d);messages.scrollTop=messages.scrollHeight}
function duration(n){return n%60===0?`${n/60}小时`:`${n}分钟`}
function render(data,more=false){
 const n=$('#needs');n.replaceChildren();const labels={budget:'预算',scenario:'场景',fit:'佩戴',priorities:'关注'};
 for(const [k,v] of Object.entries(data.needs||{}))if(v&&labels[k]){const tag=document.createElement('span');tag.className='tag';tag.textContent=labels[k]+' · '+v;n.append(tag)}
 if(!n.children.length)n.innerHTML='<p class="empty">还没有收集到需求<br>先聊聊你的想法吧。</p>';
 const nextKey=JSON.stringify(data.state);if(!more&&nextKey!==stateKey)seenIds=[];stateKey=nextKey;
 const items=data.products||[];if(more&&!items.length){$('#more').hidden=true;return}
 const p=$('#products');p.replaceChildren();shownIds=items.map(x=>x.id);seenIds=[...new Set([...seenIds,...shownIds])];$('#more').hidden=!items.length;$('#count').textContent=items.length?' / '+items.length:'';
 if(!items.length){p.innerHTML='<p class="empty">暂时没有符合条件的耳机，可以调整预算或佩戴方式。</p>';return}
 for(const x of items){const d=document.createElement('article');d.className='product';const pic=document.createElement('div');pic.className='product-image';const img=document.createElement('img');img.src=x.image;img.alt=x.name;img.loading='lazy';img.onerror=()=>{pic.textContent='图片暂不可用'};pic.append(img);const h=document.createElement('h3');h.textContent=x.name;const price=document.createElement('strong');price.textContent='¥'+x.price;const overview=document.createElement('p');overview.className='product-features';overview.textContent=`${x.fit} · 降噪${x.anc} · ${x.feature}`;const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='查看参数';const spec=document.createElement('p');spec.textContent=`通话：${x.call}；音乐：${x.music}；运动稳固性：${x.sport}。音乐续航：${x.battery_hours}小时${x.case_hours?'，搭配充电盒'+x.case_hours+'小时':''}（关闭降噪）。耳机充满：${duration(x.charge_minutes)}${x.case_charge_minutes?'；充电盒充满：'+duration(x.case_charge_minutes):''}。${x.fit==='头戴式'?'重量':'单只重量'}：${x.weight_g}克；${x.waterproof}；支持连接${x.devices}台设备。`;details.append(summary,spec);d.append(pic,h,price,overview,details);p.append(d)}
}
async function submit(text,action){if(busy)return;busy=true;send.disabled=true;$('#more').disabled=true;send.textContent='整理中…';const next=[...history,{role:'user',content:text}];if(!action)bubble(text,'user');try{const r=await fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next.slice(-12),state,shown_ids:shownIds,seen_ids:seenIds,action})});const d=await r.json();if(!r.ok)throw Error(d.error||'暂时无法连接');if(action)bubble(text,'user');bubble(d.reply,'assistant');history=[...next,{role:'assistant',content:d.reply}];state=d.state;render(d,action==='more')}catch(err){bubble('暂时无法完成请求，请稍后重试。','assistant');if(!action)input.value=text}finally{busy=false;send.disabled=false;$('#more').disabled=false;send.textContent='发送 ↗'}}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text||busy)return;$('#chips')?.remove();input.value='';submit(text)});
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{input.value=b.textContent;form.requestSubmit()});
$('#more').addEventListener('click',()=>submit('换一批看看','more'));
$('#reset').onclick=()=>location.reload();
