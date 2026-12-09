const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const q=req.query.q;if(!q)return fail(res,400,"Parameter q is required");
try{const r=await fetch("https://api.jikan.moe/v4/anime?q="+encodeURIComponent(q)+"&limit=10",{headers:{"User-Agent":"DTZ-API"},signal:AbortSignal.timeout(12000)});
if(!r.ok)throw new Error("jikan "+r.status);
const j=await r.json();return send(res,200,(j.data||[]).map(a=>({id:a.mal_id,title:a.title,score:a.score,episodes:a.episodes,status:a.status,year:a.year,image:a.images&&a.images.jpg&&a.images.jpg.image_url,synopsis:(a.synopsis||"").slice(0,300),url:a.url})));}
catch(e){
try{const r=await fetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(12000),body:JSON.stringify({query:"query($s:String){Page(perPage:10){media(search:$s,type:ANIME){id title{romaji english} averageScore episodes status seasonYear coverImage{large} description(asHtml:false) siteUrl}}}",variables:{s:q}})});
const j=await r.json();const list=(j.data&&j.data.Page&&j.data.Page.media)||[];
if(!list.length)return fail(res,502,"Anime upstream error: "+e.message);
return send(res,200,list.map(a=>({id:a.id,title:(a.title&&(a.title.english||a.title.romaji))||"",score:a.averageScore?a.averageScore/10:null,episodes:a.episodes,status:a.status,year:a.seasonYear,image:a.coverImage&&a.coverImage.large,synopsis:(a.description||"").replace(/<[^>]+>/g,"").slice(0,300),url:a.siteUrl})));}
catch(e2){return fail(res,502,"Anime upstream error: "+e2.message);}}};
