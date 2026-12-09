const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const u=req.query.username;if(!u)return fail(res,400,"Parameter username is required");
try{const r=await fetch("https://api.github.com/users/"+encodeURIComponent(u),{headers:{"User-Agent":"DTZ-API"}});
if(r.status===404)return fail(res,404,"GitHub user not found");if(!r.ok)return fail(res,502,"GitHub upstream "+r.status);
const j=await r.json();send(res,200,{username:j.login,name:j.name,avatar:j.avatar_url,bio:j.bio,public_repos:j.public_repos,followers:j.followers,following:j.following,location:j.location,created_at:j.created_at,profile:j.html_url});}
catch(e){fail(res,502,"GitHub upstream error: "+e.message);}};
