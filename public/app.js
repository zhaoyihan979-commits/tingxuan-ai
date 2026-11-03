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
 if(!items.length){p.innerHTML=data.awaiting_preferences?'<p class="empty">告诉我预算或使用场景，我来帮你挑选。</p>':'<p class="empty">暂时没有符合条件的耳机，可以调整预算或佩戴方式。</p>';return}
 for(const x of items){const d=document.createElement('article');d.className='product';const pic=document.createElement('div');pic.className='product-image';const img=document.createElement('img');img.src=x.image;img.alt=x.name;img.loading='lazy';img.onerror=()=>{pic.textContent='图片暂不可用'};pic.append(img);const h=document.createElement('h3');h.textContent=x.name;const price=document.createElement('strong');price.textContent='¥'+x.price;const overview=document.createElement('p');overview.className='product-features';overview.textContent=`${x.fit} · 降噪${x.anc} · ${x.feature}`;const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='查看参数';const spec=document.createElement('p');spec.textContent=`通话：${x.call}；音乐：${x.music}；运动稳固性：${x.sport}。音乐续航：${x.battery_hours}小时${x.case_hours?'，搭配充电盒'+x.case_hours+'小时':''}（关闭降噪）。耳机充满：${duration(x.charge_minutes)}${x.case_charge_minutes?'；充电盒充满：'+duration(x.case_charge_minutes):''}。${x.fit==='头戴式'?'重量':'单只重量'}：${x.weight_g}克；${x.waterproof}；支持连接${x.devices}台设备。`;const extra=document.createElement('p');extra.textContent=['佩戴配置','声音风格','操作方式','通透模式','麦克风','抗风噪通话','充电接口','无线充电','快充','双设备切换','有线连接','USB接收器','耳罩更换','折叠与收纳','佩戴检测','查找耳机','语音助手','游戏语音','音效调节'].map(k=>k+'：'+x[k]).join('；'); if(x.gaming||x.compatibility){const game=document.createElement('p');game.textContent=[x.gaming,x.compatibility].filter(Boolean).join('；');details.append(summary,spec,game,extra)}else details.append(summary,spec,extra);d.append(pic,h,price,overview,details);p.append(d)}
}
async function submit(text,action,choice){if(busy)return;busy=true;send.disabled=true;$('#more').disabled=true;send.textContent='整理中…';const next=[...history,{role:'user',content:text}];if(!action)bubble(text,'user');try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next.slice(-12),state,shown_ids:shownIds,seen_ids:seenIds,action,choice})});const d=await r.json();if(!r.ok)throw Error(d.error||'暂时无法连接');if(action)bubble(text,'user');bubble(d.reply,'assistant');history=[...next,{role:'assistant',content:d.reply}];state=d.state;render(d,action==='more');drawGuide()}catch(err){bubble('暂时无法完成请求，请稍后重试。','assistant');if(!action&&!choice&&!input.value)input.value=text}finally{busy=false;send.disabled=false;$('#more').disabled=false;send.textContent='发送 ↗'}}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text||busy)return;$('#chips')?.remove();input.value='';submit(text)});
$('#more').addEventListener('click',()=>submit('换一批看看','more'));
$('#reset').onclick=()=>location.reload();

$('#chips')?.remove();
const guide=document.createElement('section');
guide.setAttribute('aria-label','快捷选购');
form.before(guide);
const css=document.createElement('style');
css.textContent='.quick-guide{padding:12px 20px;color:#315c48}.quick-guide fieldset{border:0;margin:4px 0;padding:0}.quick-guide legend,.quick-guide summary{font-weight:600;font-size:13px}.quick-guide button{background:white;color:#315c48;border:1px solid #b7cabc;border-radius:18px;padding:6px 11px;margin:3px;cursor:pointer}.quick-guide button[aria-pressed=true]{background:#315c48;color:white}.quick-guide input{width:6em;padding:5px}.quick-guide summary{cursor:pointer}';
document.head.append(css);
guide.className='quick-guide';
function drawGuide(){
 guide.replaceChildren();
 const panel=document.createElement('details');
 panel.open=!shownIds.length;
 const title=document.createElement('summary');title.textContent=state?'选择或调整场景与预算':'选择场景与预算';
 panel.append(title);guide.append(panel);
 function group(parent,label){
   const g=document.createElement('fieldset'),legend=document.createElement('legend');
   legend.textContent=label;g.append(legend);parent.append(g);return g;
 }
 function button(parent,label,run,selected){
   const btn=document.createElement('button');btn.type='button';btn.textContent=label;
   if(selected!==undefined)btn.setAttribute('aria-pressed',String(selected));
   btn.onclick=()=>{if(!busy)run()};parent.append(btn);return btn;
 }
 function choose(kind,value,text){return submit(text,null,{kind,value})}
 const scenes=group(panel,'使用场景 · 可叠加');
 for(const name of ['办公','看视频','玩游戏','通勤','运动','听音乐'])
   button(scenes,name,()=>choose('scene',name,((state?.scenario||'').split('、').includes(name)?'移除场景：':'添加场景：')+name),(state?.scenario||'').includes(name));
 const budget=group(panel,'舒适价格范围（元）');
 function range(lo,hi){choose('budget',[lo,hi],'预算 '+lo+'–'+hi+' 元')}
 for(const [lo,hi] of [[200,600],[600,1000],[1000,1500],[1500,2000]])button(budget,lo+'–'+hi,()=>range(lo,hi),state?.budget_min===lo&&state?.budget_max===hi);
 const custom=document.createElement('div');custom.hidden=true;
 button(budget,'自定义',()=>{custom.hidden=!custom.hidden;if(!custom.hidden)custom.firstChild.focus()});budget.append(custom);
 function amount(label){const n=document.createElement('input');n.type='number';n.min='0';n.max='100000';n.placeholder=label;n.setAttribute('aria-label',label);custom.append(n);return n}
 const low=amount('最低价');custom.append(' 至 ');const high=amount('最高价');
 const error=document.createElement('span');error.setAttribute('role','status');
 button(custom,'应用',()=>{const a=Number(low.value||0),b=Number(high.value);if(!high.value||a<0||b<=0||b<a||b>100000||!Number.isInteger(a)||!Number.isInteger(b)){error.textContent='请填写有效的整数价格，最高价不能低于最低价。';return}range(a,b)});custom.append(error);
 if(state&&shownIds.length){
   const next=group(guide,'你还在意什么？');
   const options=[...new Set([...(state.scenario?.includes('运动')?['佩戴稳固','长续航']:[]),...( /视频|游戏/.test(state.scenario)?['低延迟','音质好']:[]),'降噪好','通话清楚','音质好','长续航'])];
   for(const value of options)button(next,value,()=>choose('focus',value,'我也在意'+value));
   if(shownIds.length===2)button(next,'比较这两款',()=>choose('compare',null,'比较这两款'));
   button(next,'看更贵的',()=>choose('higher',null,'看看价格更高的款式'));
 }else if(state?.pending_relax){
   button(guide,'预算不变，看看有取舍的款式',()=>choose('relax',null,'预算不变，接受功能有取舍的款式'));
 }
}
drawGuide();
