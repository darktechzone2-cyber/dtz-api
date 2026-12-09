const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{const amount=Math.min(parseInt(req.query.amount||"1"),10);
try{const r=await fetch("https://opentdb.com/api.php?amount="+amount);const j=await r.json();
if(!j.results||!j.results.length)return fail(res,502,"Trivia upstream empty");
const dec=s=>String(s).replace(/&quot;/g,'"').replace(/&#039;/g,"'").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">");
send(res,200,j.results.map(x=>({category:dec(x.category),difficulty:x.difficulty,question:dec(x.question),correct_answer:dec(x.correct_answer),incorrect_answers:x.incorrect_answers.map(dec)})));}
catch(e){fail(res,502,"Trivia upstream error: "+e.message);}};
