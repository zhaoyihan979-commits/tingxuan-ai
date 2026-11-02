const CATALOG = [
  {id:'redmi-buds-8',name:'REDMI Buds 8',fit:'入耳式',anc:true,price:229,detail:'入耳式，支持主动降噪。',url:'https://www.mi.com/global/support/faq/details/KA-705042/',priceUrl:'https://www.mi.com/shop'},
  {id:'redmi-6s',name:'REDMI Buds 6S',fit:'半入耳式',anc:true,price:199,detail:'半入耳式，支持主动降噪。',url:'https://m.mi.com/mfbs/dghd/m_universal?_rt=rn&pageid=14282',priceUrl:'https://m.mi.com/mfbs/dghd/m_universal?_rt=rn&pageid=14282'},
  {id:'redmi-headphones',name:'REDMI 头戴降噪耳机',fit:'头戴式',anc:true,price:279,detail:'头戴式，支持主动降噪。',url:'https://www.mi.com/prod/redmi-headphones-neo',priceUrl:'https://www.mi.com/shop'},
  {id:'huawei-freebuds-7',name:'HUAWEI FreeBuds 7',fit:'半入耳式',anc:true,price:999,detail:'半入耳式，支持主动降噪。',url:'https://consumer.huawei.com/cn/headphones/freebuds7/',priceUrl:'https://consumer.huawei.com/cn/headphones/freebuds7/'}
];
const FITS=['入耳式','半入耳式','头戴式','开放式'];
const clean=s=>typeof s==='string'?s.replace(/<(think|thinking|analysis|reasoning)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'').replace(/<(think|thinking|analysis|reasoning)\b[^>]*>[\s\S]*$/gi,'').trim().slice(0,100):'';
function normalize(v){
 if(!v||typeof v!=='object'||Array.isArray(v))return null;
 const budget=typeof v.budget_max==='number' && Number.isFinite(v.budget_max)&&v.budget_max>0&&v.budget_max<=100000?v.budget_max:null;
 return {budget_max:budget,fit:FITS.includes(v.fit)?v.fit:null,anc_required:typeof v.anc_required==='boolean'?v.anc_required:null,scenario:clean(v.scenario),priorities:clean(v.priorities)};
}
function select(n){return CATALOG.filter(p=>(n.budget_max===null||p.price<=n.budget_max)&&(!n.fit||p.fit===n.fit)&&(n.anc_required!==true||p.anc)).slice(0,3)}
function respond(n,products){
 if(!n.budget_max) return '你心里的预算上限大概是多少？';
 if(!n.fit) return '了解了。你更喜欢入耳式、半入耳式，还是头戴式？';
 if(!products.length)return '按目前已收录的商品和参考价格，暂时没有可确认匹配的耳机。你愿意调整预算或佩戴方式吗？';
 return '根据你目前确认的条件，我找到了以下可参考的耳机。价格来自公开页面的历史展示，可能变动，请在购买前核对。';
}
export default async req=>{
 const out=(v,s=200)=>new Response(JSON.stringify(v),{status:s,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
 if(req.method!=='POST')return out({error:'仅支持 POST'},405);
 if(!process.env.AI_API_KEY||!process.env.AI_BASE_URL||!process.env.AI_MODEL)return out({error:'AI 服务尚未配置。'},503);
 let b;try{b=await req.json()}catch{return out({error:'输入格式不正确'},400)}
 if(!b||!Array.isArray(b.messages)||!b.messages.length||b.messages.length>12||b.messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||!m.content.trim()||m.content.length>2500)||b.messages.at(-1).role!=='user')return out({error:'输入格式不正确'},400);
 const prior=normalize(b.state)||{budget_max:null,fit:null,anc_required:null,scenario:'',priorities:''};
 const prompt=`从用户对话提取已确认的耳机需求，返回 JSON 对象。字段 budget_max 为数字人民币上限或 null，fit 只能是入耳式、半入耳式、头戴式、开放式或 null，anc_required 为布尔值或 null，scenario 和 priorities 为简短字符串。旧状态：${JSON.stringify(prior)}。依据最新用户发言更新，明确改预算时覆盖旧预算；用户未说明的保持旧状态。只在明确表达主动降噪或需要降噪时设置 anc_required=true；通勤不自动等于降噪；不推测型号或价格，不输出推理。预算不确定则 budget_max=null。必须输出 JSON。`;
 try{
  let n=null;
  for(let i=0;i<2&&!n;i++){
   const response=await fetch(process.env.AI_BASE_URL.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+process.env.AI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.AI_MODEL,messages:[{role:'system',content:prompt},...b.messages],response_format:{type:'json_object'},temperature:0.1}),signal:AbortSignal.timeout(20000)});
   if(!response.ok)return out({error:'AI 服务暂不可用，请稍后重试。'},502);
   const data=await response.json();let obj;try{obj=JSON.parse((data?.choices?.[0]?.message?.content||'').replace(/^```(?:json)?\s*|\s*```$/g,''))}catch{}n=normalize(obj);
  }
  if(!n)return out({error:'暂时无法整理需求，请重试。'},502);
  const products=n.budget_max&&n.fit?select(n):[];
  return out({reply:respond(n,products),needs:{budget:n.budget_max?`${n.budget_max} 元以内`:'',scenario:n.scenario,fit:n.fit||'',priorities:n.priorities||(n.anc_required?'降噪':'')},state:n,products:products.map(p=>({...p,priceNote:'历史页面参考价，实际价格请核对',reason:[n.fit===p.fit?`符合${p.fit}偏好`:null,n.anc_required&&p.anc?'支持主动降噪':null].filter(Boolean).join('；')}))});
 }catch{return out({error:'网络或服务异常，请稍后重试。'},502)}
};
export const config={path:'/.netlify/functions/chat',rateLimit:{windowLimit:20,windowSize:60,aggregateBy:['ip']}};
