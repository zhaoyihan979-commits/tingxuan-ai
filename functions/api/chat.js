const CATALOG = [
  {
    "id": "product-01",
    "name": "轻声 Air 2",
    "price": 219,
    "fit": "半入耳式",
    "anc": "轻度",
    "call": "基础",
    "music": "基础",
    "sport": "一般",
    "battery_hours": 6,
    "case_hours": 28,
    "weight_g": 4,
    "waterproof": "IPX4",
    "devices": 1,
    "charge_minutes": 60,
    "case_charge_minutes": 120,
    "purpose": "日常听歌、偶尔通话",
    "feature": "轻巧便携"
  },
  {
    "id": "product-02",
    "name": "动律 Fit 2",
    "price": 299,
    "fit": "入耳式",
    "anc": "轻度",
    "call": "基础",
    "music": "较好",
    "sport": "优秀",
    "battery_hours": 7,
    "case_hours": 30,
    "weight_g": 5.2,
    "waterproof": "IPX5",
    "devices": 1,
    "charge_minutes": 60,
    "case_charge_minutes": 90,
    "purpose": "跑步健身",
    "feature": "配有运动耳翼"
  },
  {
    "id": "product-03",
    "name": "静途 Mini",
    "price": 369,
    "fit": "入耳式",
    "anc": "中等",
    "call": "基础",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 6,
    "case_hours": 26,
    "weight_g": 4.8,
    "waterproof": "IPX4",
    "devices": 1,
    "charge_minutes": 60,
    "case_charge_minutes": 90,
    "purpose": "地铁公交",
    "feature": "入门通勤降噪"
  },
  {
    "id": "product-04",
    "name": "清语 Meet 1",
    "price": 459,
    "fit": "入耳式",
    "anc": "中等",
    "call": "较好",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 7,
    "case_hours": 30,
    "weight_g": 5,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 50,
    "case_charge_minutes": 90,
    "purpose": "网课线上会议",
    "feature": "侧重会议收音"
  },
  {
    "id": "product-05",
    "name": "静途 Pro",
    "price": 559,
    "fit": "入耳式",
    "anc": "较强",
    "call": "较好",
    "music": "较好",
    "sport": "较好",
    "battery_hours": 7,
    "case_hours": 32,
    "weight_g": 5.1,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 50,
    "case_charge_minutes": 90,
    "purpose": "通勤降噪",
    "feature": "支持通透模式"
  },
  {
    "id": "product-06",
    "name": "动律 Open",
    "price": 629,
    "fit": "开放式",
    "anc": "无",
    "call": "较好",
    "music": "基础",
    "sport": "优秀",
    "battery_hours": 8,
    "case_hours": 32,
    "weight_g": 8,
    "waterproof": "IPX5",
    "devices": 2,
    "charge_minutes": 60,
    "case_charge_minutes": 90,
    "purpose": "户外运动",
    "feature": "可留意环境声音"
  },
  {
    "id": "product-07",
    "name": "清语 Meet Pro",
    "price": 699,
    "fit": "半入耳式",
    "anc": "中等",
    "call": "优秀",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 7,
    "case_hours": 30,
    "weight_g": 4.5,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 45,
    "case_charge_minutes": 90,
    "purpose": "长时间会议",
    "feature": "侧重会议收音"
  },
  {
    "id": "product-08",
    "name": "静途 Max",
    "price": 799,
    "fit": "头戴式",
    "anc": "较强",
    "call": "较好",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 35,
    "case_hours": null,
    "weight_g": 240,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 120,
    "case_charge_minutes": null,
    "purpose": "办公学习、休闲游戏",
    "feature": "可折叠；蓝牙游戏模式",
    "gaming": "设定支持蓝牙游戏模式，标称延迟约100毫秒（耳机端，因设备和游戏而异）；适合休闲游戏，竞技游戏建议优先有线或专用低延迟连接",
    "compatibility": "设定支持蓝牙连接手机和支持蓝牙音频的电脑；不含专用接收器，有线连接未设定"
  },
  {
    "id": "product-09",
    "name": "悦音 Air",
    "price": 899,
    "fit": "入耳式",
    "anc": "中等",
    "call": "较好",
    "music": "优秀",
    "sport": "较好",
    "battery_hours": 9,
    "case_hours": 38,
    "weight_g": 4.7,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 45,
    "case_charge_minutes": 90,
    "purpose": "日常音乐",
    "feature": "侧重音乐和续航"
  },
  {
    "id": "product-10",
    "name": "静途 Air Pro",
    "price": 969,
    "fit": "入耳式",
    "anc": "强",
    "call": "优秀",
    "music": "较好",
    "sport": "较好",
    "battery_hours": 8,
    "case_hours": 36,
    "weight_g": 5.3,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 45,
    "case_charge_minutes": 60,
    "purpose": "高频通勤",
    "feature": "支持通透模式"
  },
  {
    "id": "product-11",
    "name": "悦音 Studio",
    "price": 1099,
    "fit": "头戴式",
    "anc": "中等",
    "call": "较好",
    "music": "优秀",
    "sport": "一般",
    "battery_hours": 40,
    "case_hours": null,
    "weight_g": 250,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 120,
    "case_charge_minutes": null,
    "purpose": "音乐欣赏",
    "feature": "支持音效调节"
  },
  {
    "id": "product-12",
    "name": "动律 Open Pro",
    "price": 1199,
    "fit": "开放式",
    "anc": "无",
    "call": "较好",
    "music": "较好",
    "sport": "优秀",
    "battery_hours": 9,
    "case_hours": 36,
    "weight_g": 8.5,
    "waterproof": "IPX5",
    "devices": 2,
    "charge_minutes": 45,
    "case_charge_minutes": 90,
    "purpose": "户外运动",
    "feature": "模拟抗风噪通话"
  },
  {
    "id": "product-13",
    "name": "清语 Office",
    "price": 1299,
    "fit": "头戴式",
    "anc": "较强",
    "call": "优秀",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 36,
    "case_hours": null,
    "weight_g": 245,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 90,
    "case_charge_minutes": null,
    "purpose": "居家办公",
    "feature": "会议静音控制"
  },
  {
    "id": "product-14",
    "name": "静途 Max Pro",
    "price": 1399,
    "fit": "头戴式",
    "anc": "强",
    "call": "较好",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 45,
    "case_hours": null,
    "weight_g": 235,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 90,
    "case_charge_minutes": null,
    "purpose": "高铁飞机出行",
    "feature": "可折叠"
  },
  {
    "id": "product-15",
    "name": "悦音 Air Pro",
    "price": 1499,
    "fit": "入耳式",
    "anc": "强",
    "call": "较好",
    "music": "优秀",
    "sport": "较好",
    "battery_hours": 8,
    "case_hours": 34,
    "weight_g": 5,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 40,
    "case_charge_minutes": 60,
    "purpose": "音乐与通勤",
    "feature": "支持音效调节"
  },
  {
    "id": "product-16",
    "name": "静途 Air Ultra",
    "price": 1599,
    "fit": "入耳式",
    "anc": "强",
    "call": "优秀",
    "music": "优秀",
    "sport": "较好",
    "battery_hours": 9,
    "case_hours": 40,
    "weight_g": 5,
    "waterproof": "IPX4",
    "devices": 2,
    "charge_minutes": 40,
    "case_charge_minutes": 60,
    "purpose": "通勤出差",
    "feature": "兼顾降噪通话与便携"
  },
  {
    "id": "product-17",
    "name": "清语 Office Pro",
    "price": 1699,
    "fit": "头戴式",
    "anc": "较强",
    "call": "优秀",
    "music": "较好",
    "sport": "一般",
    "battery_hours": 42,
    "case_hours": null,
    "weight_g": 230,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 90,
    "case_charge_minutes": null,
    "purpose": "全天会议",
    "feature": "会议静音控制"
  },
  {
    "id": "product-18",
    "name": "悦音 Studio Pro",
    "price": 1799,
    "fit": "头戴式",
    "anc": "较强",
    "call": "较好",
    "music": "优秀",
    "sport": "一般",
    "battery_hours": 50,
    "case_hours": null,
    "weight_g": 245,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 120,
    "case_charge_minutes": null,
    "purpose": "音乐欣赏",
    "feature": "支持音效调节"
  },
  {
    "id": "product-19",
    "name": "动律 Open Ultra",
    "price": 1899,
    "fit": "开放式",
    "anc": "无",
    "call": "优秀",
    "music": "较好",
    "sport": "优秀",
    "battery_hours": 10,
    "case_hours": 42,
    "weight_g": 8,
    "waterproof": "IPX5",
    "devices": 2,
    "charge_minutes": 40,
    "case_charge_minutes": 60,
    "purpose": "户外运动",
    "feature": "模拟抗风噪通话"
  },
  {
    "id": "product-20",
    "name": "静途 Max Ultra",
    "price": 1999,
    "fit": "头戴式",
    "anc": "强",
    "call": "优秀",
    "music": "优秀",
    "sport": "一般",
    "battery_hours": 55,
    "case_hours": null,
    "weight_g": 225,
    "waterproof": "无防水等级",
    "devices": 2,
    "charge_minutes": 90,
    "case_charge_minutes": null,
    "purpose": "长途出行",
    "feature": "可折叠"
  }
];


const FITS=['入耳式','半入耳式','头戴式','开放式'];
const clean=(v,n=120)=>typeof v==='string'?v.trim().slice(0,n):'';
function normalize(v,prev={}){if(!v||typeof v!=='object'||Array.isArray(v))return null;const has=k=>Object.prototype.hasOwnProperty.call(v,k);return {budget_max:has('budget_max')?(typeof v.budget_max==='number'&&v.budget_max>0&&v.budget_max<=100000?v.budget_max:null):(prev.budget_max??null),fit:has('fit')?(FITS.includes(v.fit)?v.fit:null):(prev.fit??null),anc_required:has('anc_required')?(typeof v.anc_required==='boolean'?v.anc_required:null):(prev.anc_required??null),scenario:has('scenario')?clean(v.scenario,80):(prev.scenario||''),priorities:has('priorities')?clean(v.priorities,80):(prev.priorities||'')};}
function mentioned(text){const t=(text||'').toLowerCase().replace(/\s+/g,'');const found=[];let rem=t;for(const p of [...CATALOG].sort((a,b)=>b.name.length-a.name.length)){const s=p.name.toLowerCase().replace(/\s+/g,'');if(rem.includes(s)){found.push(p.id);rem=rem.replaceAll(s,'')}}return found;}
const ranks={'无':0,'轻度':1,'中等':2,'较强':3,'强':4,'一般':1,'基础':1,'较好':2,'优秀':3};
function subject(text){if(/充电|充满|快充/.test(text))return 'charge_minutes';if(/续航|电量|用多久/.test(text))return 'battery_hours';if(/降噪|隔音|噪音|安静/.test(text))return 'anc';if(/通话|开会|会议|收音|听清/.test(text))return 'call';if(/运动|跑步|健身|稳固|掉/.test(text))return 'sport';if(/音质|听歌|音乐/.test(text))return 'music';return null;}
function score(p,s){const k=subject(s.priorities+' '+s.scenario);let x=/游戏|电竞/.test(s.scenario+' '+s.priorities)?(p.gaming?5:0):0;x+=k==='charge_minutes'?(120-p[k])/60:k==='battery_hours'?p[k]/10:k?(ranks[p[k]]||0):0;if(/通勤|地铁/.test(s.scenario)&&p.anc!=='无')x+=.25;if(/户外|跑步|运动/.test(s.scenario)&&p.fit==='开放式')x+=.25;return x;}
function eligible(s){return CATALOG.filter(p=>(!s.budget_max||p.price<=s.budget_max)&&(!s.fit||p.fit===s.fit)&&(s.anc_required!==true||p.anc!=='无')).sort((a,b)=>score(b,s)-score(a,s)||a.price-b.price);}
function productOutput(p){return {...p,image:`/products/${p.id}.jpg`};}
function formatTime(m){return m%60===0?`${m/60}小时`:`${m}分钟`;}
function feature(p,k){if(k==='anc')return `降噪${p.anc}`;if(k==='call')return `通话${p.call}`;if(k==='sport')return `运动稳固性${p.sport}`;if(k==='music')return `音乐${p.music}`;if(k==='charge_minutes')return `耳机充满约${formatTime(p.charge_minutes)}`;if(k==='battery_hours')return `音乐续航约${p.battery_hours}小时`;return p.feature;}
function names(list){return list.map(p=>`${p.name}（¥${p.price}，${feature(p,null)}）`).join('；');}
const compareQuestion=/(哪(?:一)?(?:款|个)|更(?:加)?推荐|推荐哪|如何选择|怎么选|更好|更强|对比|比较|区别|不同)/;
const fitQuestion=/(佩戴方式|佩戴类型|戴法|怎么戴|如何佩戴)/;
function fallback(s,products,msg){
 if(!products.length)return '目前没有符合这些条件的耳机。你愿意调整预算或佩戴方式吗？';
 if(products.length===2&&fitQuestion.test(msg)){
  const [a,b]=products;
  if(a.fit===b.fit)return `${a.name}和${b.name}都是${a.fit}，佩戴类型相同。舒适度因人而异，建议试戴。`;
  return `${a.name}是${a.fit}，${b.name}是${b.fit}。佩戴感受因人而异，建议试戴。`;
 }
 const genericChoice=/(更(?:加)?推荐|推荐哪|哪(?:一)?(?:款|个)|如何选择|怎么选)/.test(msg);
 const key=subject(msg)||(genericChoice?subject(s.priorities):null);
 if(products.length===2&&compareQuestion.test(msg)){
  const [a,b]=products;
  if(key){
   const av=a[key],bv=b[key];const da=key==='charge_minutes'?-av:key==='battery_hours'?av:ranks[av],db=key==='charge_minutes'?-bv:key==='battery_hours'?bv:ranks[bv];
   if(da!==db&&Number.isFinite(da)&&Number.isFinite(db)){
    const best=da>db?a:b,other=da>db?b:a;
    return `如果更看重${key==='battery_hours'?'续航':key==='charge_minutes'?'充电速度':key==='sport'?'运动稳固':key==='call'?'通话':key==='anc'?'降噪':'音乐'}，可选${best.name}（¥${best.price}）：${feature(best,key)}；${other.name}（¥${other.price}）${feature(other,key)}。`;
   }
   if(da===db&&Number.isFinite(da)){const best=a.price<=b.price?a:b,other=best===a?b:a;return `两款${key==='sport'?'运动稳固等级':key==='call'?'通话等级':key==='anc'?'降噪等级':key==='music'?'音乐等级':key==='battery_hours'?'续航':'充电时间'}相同。若没有其他偏好，我倾向${best.name}（¥${best.price}），价格更低；${other.name}（¥${other.price}）${other.feature}。`;}
  }
  return `${a.name}（¥${a.price}）：${a.feature}；${b.name}（¥${b.price}）：${b.feature}。你可以按更看重的功能选择。`;
 }
 return `可以先看看${names(products)}。你更在意哪一点？`;
}
function safeReply(raw,products){if(typeof raw!=='string')return '';let t=raw;if(/<(?:think|thinking|analysis|reasoning)\b/i.test(t)){if(!/<\/(?:think|thinking|analysis|reasoning)\s*>/i.test(t))return '';t=t.replace(/<(think|thinking|analysis|reasoning)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'')};t=t.trim();if(!t||t.length>240||/(思考过程|推理过程|我需要先分析|根据系统提示|用户的需求|历史参考价|官方资料|真实售价|实测)/.test(t))return '';const valid=new Set(products.map(p=>p.id));if(mentioned(t).some(id=>!valid.has(id)))return '';const prices=[...t.matchAll(/(?:[¥￥]\s*(\d+)|(\d+)\s*元)/g)].map(m=>Number(m[1]||m[2]));if(prices.some(price=>!products.some(p=>p.price===price)))return '';return t;}
const SYSTEM=`你是亲切简洁的耳机导购。识别顾客的口语化需求，回答问题后再追问。只允许使用提供的产品资料。商品和参数是虚构设定，只是测试用途，不要声称是真实、官方、实测或实际购买链接，不要主动解释内部流程。不要输出思考过程。不要捏造商品性能；舒适因人而异。保留用户更新或取消的条件，不强迫选择预算和佩戴方式。`;
async function ai(messages,env){const r=await fetch(env.AI_BASE_URL.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+env.AI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:env.AI_MODEL,messages,response_format:{type:'json_object'},temperature:0.2}),signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('upstream');const d=await r.json();return JSON.parse((d?.choices?.[0]?.message?.content||'').replace(/^```(?:json)?\s*|\s*```$/g,''));}
export async function onRequest({request:req,env}){
 const out=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
 if(req.method!=='POST')return out({error:'仅支持 POST'},405);let b;try{b=await req.json()}catch{return out({error:'输入格式不正确'},400)}
 if(!b||!Array.isArray(b.messages)||!b.messages.length||b.messages.length>12||b.messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||!m.content.trim()||m.content.length>2500)||b.messages.at(-1).role!=='user')return out({error:'输入格式不正确'},400);
 const previous=normalize(b.state)||{budget_max:null,fit:null,anc_required:null,scenario:'',priorities:''};const text=b.messages.at(-1).content;const validId=x=>typeof x==='string'&&CATALOG.some(p=>p.id===x);const shown=Array.isArray(b.shown_ids)?b.shown_ids.filter(validId).slice(0,2):[];const seen=Array.isArray(b.seen_ids)?b.seen_ids.filter(validId).slice(0,20):shown;
 if(b.action==='more'){const options=eligible(previous).filter(p=>!seen.includes(p.id));const products=options.slice(0,2);return out({state:previous,needs:needs(previous),products:products.map(productOutput),reply:products.length?`可以再看看${names(products)}。`:'目前没有更多符合条件的耳机，可以调整要求后再看看。'});}
 if(!env.AI_API_KEY||!env.AI_BASE_URL||!env.AI_MODEL)return out({error:'AI 服务尚未配置'},503);
 try{
  const obj=await ai([{role:'system',content:SYSTEM+`请从对话提取需求为 JSON，字段 budget_max 数字人民币或 null，fit 只能入耳式、半入耳式、头戴式、开放式或 null，anc_required 为布尔或 null，scenario 和 priorities 是短文本。上次状态 ${JSON.stringify(previous)}。用户未修改的字段必须保留上次状态，不要输出 null 或空字符串覆盖已有信息，只有用户明确取消才清空；预算改动需更新；“800左右”是目标预算而非确定的严格上限，预算按数字记录；主动降噪只在明确需要时为 true。不要把通勤等同于降噪，不要推测未知佩戴类型。用户询问佩戴方式或比较已有商品，并不表示选择了某种佩戴方式。`},...b.messages],env);const s=normalize(obj,previous);if(s){for(const k of ['scenario','priorities'])if(!s[k]&&previous[k]&&!/不限|不需要|取消|不考虑/.test(text))s[k]=previous[k];if(s.budget_max===null&&previous.budget_max&&!/预算不限|没有预算限制|取消预算/.test(text))s.budget_max=previous.budget_max;if(s.fit===null&&previous.fit&&!/佩戴不限|不限制佩戴|取消佩戴/.test(text))s.fit=previous.fit;}if(!s)throw Error('state');const allowed=eligible(s),byId=new Map(allowed.map(x=>[x.id,x]));const referenced=mentioned(text).filter(x=>byId.has(x));const isRefer=/(这两款|这两种|这两个|这几款|它们|这款|那个|这两只|哪款|哪个|哪一个|更推荐|更加推荐|如何选择|怎么选|区别|比较|对比|多久|充满)/.test(text);let ids=referenced.length?referenced:isRefer&&shown.length?shown.filter(x=>byId.has(x)):[];let products=ids.length?ids.slice(0,2).map(x=>byId.get(x)):allowed.slice(0,2);
  let reply='';if(products.length){try{const response=await ai([{role:'system',content:SYSTEM+`回复 JSON 格式 {"reply":"..."}，通常不超过100个汉字，不要超过150个汉字，每次最多介绍两款，优先直接回答最新问题，不能用旧的续航等偏好替代本轮问题；两款佩戴类型相同应明确说明。顾客希望推荐时，结合已知需求和价格差异，给出有依据的选择建议，避免反复追问。你只能介绍当前这几款，不要提其他产品。已知用户需求：${JSON.stringify(s)}。当前产品资料：${JSON.stringify(products)}。客户明确询问哪款更合适时必须给出一款首选与理由；关键指标相同时，可以基于已知预算、价差或其他明确需求给出有条件的选择，不得编造指标或断言更好。若客户明确追问上一批产品，优先解释这几款；若价格超过预算要明确标出。游戏延迟和设备兼容仅按产品已有资料表述。音乐续航与通话续航不同；充电盒和耳机充满时间分别说明。等级仅表示当前虚构产品库内比较。`},...b.messages],env);reply=safeReply(response.reply,products)}catch{}}
  // Explicit fit questions always take priority over earlier preferences.
  const directFit=products.length===2&&fitQuestion.test(text);
  const explicitCompare=products.length===2&&compareQuestion.test(text)&&(subject(text)||/(更(?:加)?推荐|推荐哪|哪(?:一)?(?:款|个)|如何选择|怎么选)/.test(text));
  if(directFit||!reply)reply=fallback(s,products,text);
  return out({reply,state:s,needs:needs(s),products:products.map(productOutput)});
 }catch{return out({error:'服务暂时不可用，请稍后重试。'},502)}
}
function needs(s){return {budget:s.budget_max?`${s.budget_max}元以内`:'',scenario:s.scenario,fit:s.fit||'',priorities:s.priorities||(s.anc_required?'降噪':'')}}
