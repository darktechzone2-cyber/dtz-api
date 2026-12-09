const { esc, sendSvg } = require("../_lib");
module.exports=async(req,res)=>{const text=req.query.text||"DARK TECH ZONE";const style=(req.query.style||"neon").toLowerCase();
const styles={neon:["#00e5ff","#02040a"],fire:["#ff7a00","#1a0500"],gold:["#ffd700","#141000"],pink:["#ff2e88","#16020d"],green:["#00ff88","#02140a"]};
const s=styles[style]||styles.neon;
sendSvg(res,'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400"><rect width="1200" height="400" fill="'+s[1]+'"/><defs><filter id="glow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><text x="600" y="225" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="84" font-weight="900" fill="'+s[0]+'" filter="url(#glow)">'+esc(text)+'</text><text x="600" y="320" text-anchor="middle" font-family="Arial,sans-serif" font-size="26" fill="#ffffff" opacity="0.75">darktechzon.site</text></svg>')};
