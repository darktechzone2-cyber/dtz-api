const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const u=req.query.username;if(!u)return fail(res,400,"Parameter username is required");
try{const s=await(await fetch("https://users.roblox.com/v1/users/search?keyword="+encodeURIComponent(u)+"&limit=10")).json();
const hit=(s.data||[]).find(x=>x.name.toLowerCase()===String(u).toLowerCase())||(s.data||[])[0];
if(!hit)return fail(res,404,"Roblox user not found");
const d=await(await fetch("https://users.roblox.com/v1/users/"+hit.id)).json();
const f=await(await fetch("https://friends.roblox.com/v1/users/"+hit.id+"/followers/count")).json().catch(()=>({}));
send(res,200,{id:hit.id,username:hit.name,display_name:hit.displayName,verified:hit.hasVerifiedBadge,description:d.description||"",created:d.created,followers:f.count??null,profile:"https://www.roblox.com/users/"+hit.id+"/profile"});}
catch(e){fail(res,502,"Roblox upstream error: "+e.message);}};
