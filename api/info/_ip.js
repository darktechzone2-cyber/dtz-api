const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const ip=req.query.ip||"";
try{const j=await(await fetch("http://ip-api.com/json/"+encodeURIComponent(ip))).json();
if(j.status!=="success")return fail(res,502,"IP lookup failed: "+(j.message||""));
send(res,200,{ip:j.query,country:j.country,country_code:j.countryCode,region:j.regionName,city:j.city,zip:j.zip,lat:j.lat,lon:j.lon,timezone:j.timezone,isp:j.isp,org:j.org});}
catch(e){fail(res,502,"IP upstream error: "+e.message);}};
