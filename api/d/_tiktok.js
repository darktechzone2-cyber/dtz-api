const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const url=req.query.url;if(!url)return fail(res,400,"Parameter url is required");
try{const r=await fetch("https://www.tikwm.com/api/?url="+encodeURIComponent(url),{headers:{"User-Agent":"Mozilla/5.0"}});const j=await r.json();
if(j.code!==0||!j.data)return fail(res,502,"TikTok download failed: "+(j.msg||"unknown"));
const d=j.data;send(res,200,{id:d.id,title:d.title,author:d.author&&d.author.unique_id,cover:d.cover,video:d.play,video_hd:d.hdplay||null,video_watermark:d.wmplay,music:d.music,duration:d.duration,views:d.play_count,likes:d.digg_count,comments:d.comment_count,shares:d.share_count});}
catch(e){fail(res,502,"TikTok upstream error: "+e.message);}};
