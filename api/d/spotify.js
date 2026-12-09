const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const url=req.query.url;if(!url)return fail(res,400,"Parameter url is required");
try{const r=await fetch("https://open.spotify.com/oembed?url="+encodeURIComponent(url));if(!r.ok)return fail(res,502,"Spotify lookup failed: "+r.status);
const j=await r.json();send(res,200,{title:j.title,thumbnail:j.thumbnail_url,embed_html:j.html,note:"Metadata + embed only. Spotify audio download is not available via free public routes."});}
catch(e){fail(res,502,"Spotify upstream error: "+e.message);}};
