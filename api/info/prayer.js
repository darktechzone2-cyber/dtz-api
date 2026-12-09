const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const city=req.query.city||"Karachi";const country=req.query.country||"Pakistan";
try{const r=await fetch("https://api.aladhan.com/v1/timingsByCity?city="+encodeURIComponent(city)+"&country="+encodeURIComponent(country));
const j=await r.json();if(j.code!==200)return fail(res,502,"Prayer times lookup failed");
send(res,200,{city,country,date:j.data.date.readable,hijri:j.data.date.hijri.date+" "+j.data.date.hijri.month.en+" "+j.data.date.hijri.year,timings:j.data.timings,method:j.data.meta.method.name});}
catch(e){fail(res,502,"Prayer upstream error: "+e.message);}};
