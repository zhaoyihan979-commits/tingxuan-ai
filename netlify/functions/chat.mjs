const catalog = [
  {id:'sony-ch720',name:'Sony WH-CH720N',fit:'头戴式',anc:true,price:null,details:'头戴式无线降噪耳机；价格及库存待确认。',url:'https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/wh-ch720n/specifications'},
  {id:'sony-c700',name:'Sony WF-C700N',fit:'入耳式',anc:true,price:null,details:'入耳式无线降噪耳机；价格及库存待确认。',url:'https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/wf-c700n/specifications'},
  {id:'sony-c710',name:'Sony WF-C710N',fit:'入耳式',anc:true,price:null,details:'入耳式无线降噪耳机；价格及库存待确认。',url:'https://www.sony.com/electronics/support/wireless-headphones-bluetooth-headphones/wf-c710n/specifications'}
];

// Only the final content is processed: provider reasoning_content is never sent to the browser.
function cleanText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/<(think|thinking|analysis|reasoning)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<(think|thinking|analysis|reasoning)\b[^>]*>[\s\S]*$/gi, '').trim();
}

function parseResult(content) {
  const text = cleanText(content).replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '').trim();
  try { return JSON.parse(text); } catch { return null; }
}

function normalize(result) {
  if (!result || typeof result !== 'object' || Array.isArray(result)) return null;
  const reply = cleanText(result.reply);
  if (!reply || reply.length > 1500 || /<(?:think|thinking|analysis|reasoning)\b/i.test(reply)) return null;
  const needs = {};
  const source = result.needs && typeof result.needs === 'object' && !Array.isArray(result.needs) ? result.needs : {};
  for (const key of ['budget','scenario','fit','priorities']) {
    const value = Array.isArray(source[key]) ? source[key].filter(x => typeof x === 'string').join('、') : source[key];
    needs[key] = cleanText(value).slice(0, 120);
  }
  return {reply, needs, ids: Array.isArray(result.product_ids) ? result.product_ids.filter(x => typeof x === 'string') : []};
}

export default async (req) => {
  const out = (value, status=200) => new Response(JSON.stringify(value), {status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
  if (req.method !== 'POST') return out({error:'仅支持 POST'},405);
  if (!process.env.AI_API_KEY || !process.env.AI_BASE_URL || !process.env.AI_MODEL) return out({error:'AI 服务尚未配置。'},503);
  let body;
  try { body = await req.json(); } catch { return out({error:'输入格式不正确'},400); }
  if (!body || !Array.isArray(body.messages) || !body.messages.length || body.messages.length > 12 ||
      body.messages.some(x => !x || !['user','assistant'].includes(x.role) || typeof x.content !== 'string' || !x.content.trim() || x.content.length > 2500) ||
      body.messages.at(-1).role !== 'user') return out({error:'输入格式不正确'},400);
  const system = `你是中文耳机导购。面向顾客只展示自然简洁的最终答复，不输出思考过程、分析、推理、草稿或 think 标签。只依据提供的商品数据回答，不编造参数、价格、体验或库存。价格未知时不能称商品符合预算。有预算但价格未知时不得推荐该商品，可说明资料不足。需求不明时追问，每次最多两问。返回 JSON 对象，字段 reply（面向顾客的最终答复）、needs（budget、scenario、fit、priorities，值为字符串，未知为空）、product_ids（商品 id 数组）。商品库：${JSON.stringify(catalog)}。有明确预算时价格未知的商品不能出现在 product_ids。不得推荐用户排斥的类型。`;
  try {
    let result = null;
    for (let attempt = 0; attempt < 2 && !result; attempt++) {
      const response = await fetch(process.env.AI_BASE_URL.replace(/\/$/,'')+'/chat/completions', {
        method:'POST', headers:{Authorization:'Bearer '+process.env.AI_API_KEY,'Content-Type':'application/json'},
        body:JSON.stringify({model:process.env.AI_MODEL,messages:[{role:'system',content:system},...body.messages,...(attempt ? [{role:'system',content:'请重新输出完整有效的 JSON 对象，reply 只写给顾客看的最终答复。'}] : [])],response_format:{type:'json_object'},temperature:0.2}),
        signal:AbortSignal.timeout(25000)
      });
      if (!response.ok) return out({error:'AI 服务暂不可用，请检查配置或稍后重试。'},502);
      const raw = await response.json();
      result = normalize(parseResult(raw?.choices?.[0]?.message?.content));
    }
    if (!result) return out({error:'暂时无法整理回答，请重试。'},502);
    // A detected budget excludes items whose price is unknown, even if the model returned their IDs.
    const userText = body.messages.filter(m=>m.role==='user').map(m=>m.content).join(' ');
    const hasBudget = Boolean(result.needs.budget) || /(?:预算|价格|价位|元|块|以内|以下|不超过)/.test(userText);
    const products = catalog.filter(x => result.ids.includes(x.id) && (!hasBudget || x.price !== null)).slice(0,3);
    return out({reply:result.reply,needs:result.needs,products});
  } catch {
    return out({error:'网络或服务异常，请稍后重试。'},502);
  }
};
export const config={path:'/.netlify/functions/chat',rateLimit:{windowLimit:20,windowSize:60,aggregateBy:['ip']}};
