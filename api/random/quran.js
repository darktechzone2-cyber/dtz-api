const { send, fail } = require("../_lib");
module.exports=async(req,res)=>{try{const j=await(await fetch("https://api.alquran.cloud/v1/ayah/random/editions/quran-uthmani,en.asad,ur.jalandhry")).json();
if(j.code!==200)return fail(res,502,"Quran upstream error");
const a=j.data;send(res,200,{surah:a[0].surah.englishName,surah_number:a[0].surah.number,ayah:a[0].numberInSurah,arabic:a[0].text,english:a[1]&&a[1].text,urdu:a[2]&&a[2].text});}
catch(e){fail(res,502,"Quran upstream error: "+e.message);}};
