// node render.js <folder> [detik,detik,...]: video penuh, atau cuplikan gambar pada detik tertentu.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const dir=path.resolve(process.argv[2]),R=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),FPS=30;
const font=fs.readFileSync(path.join(__dirname,'node_modules/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2')).toString('base64');
const js=`const W=${fs.readFileSync(path.join(dir,'waktu.json'))};
function at(p){const i=W.text.indexOf(p);if(i<0)throw Error('frasa tidak ada: '+p);return W.start[i]}
${R('tokoh.js')}\n${fs.readFileSync(path.join(dir,'adegan.js'))}
window.TOTAL=TOTAL;const el=document.getElementById('g');window.draw=t=>{el.innerHTML=gambar(t)};`;
const html=`<style>@font-face{font-family:AB;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block;font-family:AB}</style>
<svg width="1920" height="1080" viewBox="0 0 1920 1080"><defs><filter id="bayang" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="5" dy="8" stdDeviation="5" flood-opacity=".3"/></filter></defs><g id="g"></g></svg>`;
(async()=>{const fr=path.join(dir,'frames');fs.rmSync(fr,{recursive:true,force:true});fs.mkdirSync(fr);
 const N=Math.min(6,Math.max(1,os.cpus().length));const b=await chromium.launch();
 const pages=await Promise.all([...Array(N)].map(async()=>{const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.setContent(html);await p.addScriptTag({content:js});await p.evaluate(()=>document.fonts.load('40px AB'));return p}));
 const total=await pages[0].evaluate(()=>window.TOTAL);
 const times=process.argv[3]?process.argv[3].split(',').map(Number):[...Array(Math.ceil(total*FPS))].map((_,i)=>i/FPS);
 let n=0;await Promise.all(pages.map(async p=>{while(n<times.length){const i=n++;await p.evaluate(t=>window.draw(t),times[i]);await p.screenshot({path:path.join(fr,String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:93})}}));
 await b.close();console.log('durasi',total,'gambar',times.length);
 if(!process.argv[3]){execFileSync('ffmpeg',['-v','error','-y','-framerate',FPS,'-i',path.join(fr,'%05d.jpg'),'-i',path.join(dir,'suara.mp3'),'-af','loudnorm=I=-16:TP=-1.5,apad','-t',total,'-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-ar','44100','-b:a','160k','-movflags','+faststart',path.join(dir,'video.mp4')]);fs.rmSync(fr,{recursive:true})}
})();
