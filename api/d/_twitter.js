const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const url=req.query.url;if(!url)return fail(res,400,"Parameter url is required");
const m=String(url).match(/status\/(\d+)/);if(!m)return fail(res,400,"Invalid Twitter/X status URL");
try{let j=null;for(let i=0;i<3&&!j;i++){try{const r=await fetch("https://api.fxtwitter.com/status/"+m[1],{headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36","Accept":"application/json"},signal:AbortSignal.timeout(12000)});j=await r.json();}catch(e){if(i===2)throw e;}}
if(j.code!==200||!j.tweet)return fail(res,502,"Twitter download failed");
const t=j.tweet;const media=(t.media&&t.media.all||[]).map(x=>({type:x.type,url:x.url,thumbnail:x.thumbnail_url||null}));
send(res,200,{id:t.id,text:t.text,author:t.author&&t.author.screen_name,likes:t.likes,retweets:t.retweets,replies:t.replies,media});}
catch(e){fail(res,502,"Twitter upstream error: "+e.message);}};
