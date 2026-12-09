const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{try{const j=await(await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode")).json();
if(j.error)return fail(res,502,"Joke upstream error");
send(res,200,j.type==="twopart"?{category:j.category,setup:j.setup,delivery:j.delivery}:{category:j.category,joke:j.joke});}
catch(e){fail(res,502,"Joke upstream error: "+e.message);}};
