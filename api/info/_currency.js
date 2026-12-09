const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const from=(req.query.from||"USD").toUpperCase();const to=(req.query.to||"PKR").toUpperCase();const amount=parseFloat(req.query.amount||"1");
try{const j=await(await fetch("https://open.er-api.com/v6/latest/"+from)).json();
if(j.result!=="success"||!j.rates[to])return fail(res,502,"Currency lookup failed");
send(res,200,{from,to,amount,rate:j.rates[to],converted:+(amount*j.rates[to]).toFixed(4),updated:j.time_last_update_utc});}
catch(e){fail(res,502,"Currency upstream error: "+e.message);}};
