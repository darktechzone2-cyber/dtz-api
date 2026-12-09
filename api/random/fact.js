const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{try{const j=await(await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random")).json();
send(res,200,{fact:j.text,source:j.source});}catch(e){fail(res,502,"Fact upstream error: "+e.message);}};
