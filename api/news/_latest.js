const { send, fail } = require("../_lib");
const FEEDS={dawn:"https://www.dawn.com/feeds/home",bbcurdu:"https://feeds.bbci.co.uk/urdu/rss.xml",bbc:"https://feeds.bbci.co.uk/news/rss.xml"};
module.exports=async(req,res)=>{let src=(req.query.source||"dawn").toLowerCase();let feed=FEEDS[src];
if(!feed)return fail(res,400,"source must be dawn, bbcurdu or bbc");
try{let xml=await(await fetch(feed,{headers:{"User-Agent":"Mozilla/5.0 DTZ-API"}})).text();
if(!xml.includes("<item")&&src!=="bbc"){src="bbc";xml=await(await fetch(FEEDS.bbc,{headers:{"User-Agent":"Mozilla/5.0 DTZ-API"}})).text();}
const items=[...xml.matchAll(/<item[^>]*>([\s\S]*?)<\/item>/g)].slice(0,15).map(m=>{const b=m[1];
const pick=t=>{const x=b.match(new RegExp("<"+t+">(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</"+t+">"));return x?x[1].trim():"";};
return{title:pick("title"),link:pick("link"),published:pick("pubDate"),description:pick("description").replace(/<[^>]+>/g,"").slice(0,250)};});
if(!items.length)return fail(res,502,"News feed empty");
send(res,200,{source:src,count:items.length,items});}
catch(e){fail(res,502,"News upstream error: "+e.message);}};
