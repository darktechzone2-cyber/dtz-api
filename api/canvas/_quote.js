const { esc, sendSvg } = require("../_lib");
function card(title,lines,accent){const L=lines.map((x,i)=>'<text x="60" y="'+(210+i*52)+'" font-family="Arial,sans-serif" font-size="34" fill="#e8f6ff">'+esc(x)+'</text>').join("");
return '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#02040a"/><stop offset="1" stop-color="#0a1a2f"/></linearGradient></defs><rect width="1000" height="500" fill="url(#g)"/><circle cx="880" cy="90" r="120" fill="none" stroke="'+accent+'" stroke-width="3" opacity="0.6"/><circle cx="880" cy="90" r="85" fill="none" stroke="#ff2e88" stroke-width="2" opacity="0.5"/><text x="60" y="110" font-family="Arial,sans-serif" font-size="58" font-weight="bold" fill="'+accent+'">'+esc(title)+'</text>'+L+'<text x="60" y="455" font-family="Arial,sans-serif" font-size="24" fill="#7fb8d8">DARK TECH ZONE - Learn. Build. Secure.</text></svg>';}
module.exports=async(req,res)=>{const text=req.query.text||"Learn. Build. Secure.";const author=req.query.author||"Dark Tech Zone";
const words=String(text).split(" ");const lines=[];let cur="";
for(const wd of words){if((cur+" "+wd).length>38){lines.push(cur);cur=wd;}else cur=cur?cur+" "+wd:wd;}if(cur)lines.push(cur);
sendSvg(res,card("Quote",lines.slice(0,4).concat(["- "+author]),"#ff2e88"))};
