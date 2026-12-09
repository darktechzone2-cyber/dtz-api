const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const city=req.query.city;if(!city)return fail(res,400,"Parameter city is required");
try{const g=await(await fetch("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(city)+"&count=1")).json();
if(!g.results||!g.results.length)return fail(res,404,"City not found");
const p=g.results[0];
const w=await(await fetch("https://api.open-meteo.com/v1/forecast?latitude="+p.latitude+"&longitude="+p.longitude+"&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto")).json();
send(res,200,{city:p.name,country:p.country,timezone:w.timezone,current:{temperature_c:w.current.temperature_2m,humidity_percent:w.current.relative_humidity_2m,wind_kmh:w.current.wind_speed_10m,weather_code:w.current.weather_code,time:w.current.time},daily_max_c:w.daily.temperature_2m_max,daily_min_c:w.daily.temperature_2m_min});}
catch(e){fail(res,502,"Weather upstream error: "+e.message);}};
