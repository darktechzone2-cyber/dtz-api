const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const q=req.query.q;if(!q)return fail(res,400,"Parameter q is required");
try{const r=await fetch("https://api.jikan.moe/v4/anime?q="+encodeURIComponent(q)+"&limit=10",{headers:{"User-Agent":"DTZ-API"},signal:AbortSignal.timeout(12000)});
if(!r.ok)return fail(res,502,"Anime upstream "+r.status);
const j=await r.json();send(res,200,(j.data||[]).map(a=>({id:a.mal_id,title:a.title,score:a.score,episodes:a.episodes,status:a.status,year:a.year,image:a.images&&a.images.jpg&&a.images.jpg.image_url,synopsis:(a.synopsis||"").slice(0,300),url:a.url})));}
catch(e){fail(res,502,"Anime upstream error: "+e.message);}};
