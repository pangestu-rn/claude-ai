// Pustaka gambar: tokoh gunting kertas, label, latar, watermark.
const C={navy:'#16324f',teal:'#1f9e8f',cream:'#fbf3e0',orange:'#f4862f',yellow:'#ffc93c',red:'#d9433f',ink:'#13202e'};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>1-Math.pow(1-clamp(x),3);
const pop=x=>{x=clamp(x);return x===0?0:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
// lengan: [sudut bahu, sudut siku] derajat; 0 = lurus ke bawah, positif = ke luar
const POSE={diam:[8,4],tunjuk:[82,88],angkat:[150,170],pusing:[120,215],pinggang:[42,-48],jelas:[45,100]};
function tokoh({x,y,s=1,baju=C.orange,kiri=POSE.diam,kanan=POSE.diam,t=0,bicara=0,sedih=0}){
  const b=Math.sin(t*2.4)*3, blink=(t%3.1)<.12;
  const arm=(side,[a,e])=>{const r=Math.PI/180,sx=side*50,sy=-318+b,ex=sx+side*Math.sin(a*r)*74,ey=sy+Math.cos(a*r)*74,hx=ex+side*Math.sin(e*r)*70,hy=ey+Math.cos(e*r)*70;return{p:`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`,hx,hy}};
  const L=arm(-1,kiri),R=arm(1,kanan);
  const layer=o=>{const w=o?16:0,k=c=>o?'#fff':c,st=`stroke="${o?'#fff':'none'}" stroke-width="${w}" stroke-linejoin="round"`;
    const line=(d,c,n)=>`<path d="${d}" fill="none" stroke="${k(c)}" stroke-width="${n+w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return line('M-26 -180L-28 -22',C.navy,42)+line('M26 -180L28 -22',C.navy,42)
     +`<path d="M-54 0q0-26 30-26h18v26zM54 0q0-26-30-26h-18v26z" fill="${k('#eee')}" ${st}/>`
     +line('M0 -350L0 -380','#c98a5e',30)
     +`<path d="M-62 ${-318+b}q0-32 34-32h56q34 0 34 32l-8 154h-108z" fill="${k(baju)}" ${st}/>`
     +line(L.p,baju,30)+line(R.p,baju,30)
     +`<circle cx="${L.hx}" cy="${L.hy}" r="17" fill="${k('#d99a6c')}" ${st}/><circle cx="${R.hx}" cy="${R.hy}" r="17" fill="${k('#d99a6c')}" ${st}/>`
     +`<g transform="translate(0 ${b*1.3})"><rect x="-50" y="-478" width="100" height="112" rx="46" fill="${k('#d99a6c')}" ${st}/>
       <path d="M-54 -424q-8-74 54-76q66 0 54 76q-10-32-34-36q-40 10-58 0q-12 10-16 36z" fill="${k('#24180f')}" ${st}/></g>`};
  const m=bicara?5+9*Math.abs(Math.sin(t*15)):0;
  const face=`<g transform="translate(0 ${b*1.3})"><ellipse cx="-19" cy="-418" rx="6" ry="${blink?1:8}" fill="${C.ink}"/><ellipse cx="19" cy="-418" rx="6" ry="${blink?1:8}" fill="${C.ink}"/>
   <path d="M-29 ${-436-sedih*3}L-10 ${-437-sedih*8}M29 ${-436-sedih*3}L10 ${-437-sedih*8}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
   ${m?`<ellipse cx="0" cy="-388" rx="12" ry="${m}" fill="#7a2323"/>`:`<path d="M-13 -388q13 ${sedih?-12:12} 26 0" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#bayang)">${layer(1)}${layer(0)}${face}</g>`;
}
function label(txt,x,y,k,{bg=C.cream,fg=C.ink,size=54,rot=-2}={}){ if(k<=0)return'';
  const w=txt.length*size*.76+76,h=size*1.75;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${pop(k)})" filter="url(#bayang)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="${bg}"/><text y="${size*.35}" font-size="${size}" text-anchor="middle" fill="${fg}">${txt}</text></g>`}
function sobek(y,c,seed=1){let d=`M0 ${y}`,e=`M0 ${y-24}`;for(let i=1;i<=32;i++){const n=Math.sin(i*12.9*seed)*22;d+=`L${i*60} ${y+n}`;e+=`L${i*60} ${y-26+n+Math.sin(i*7.7)*9}`}
  return `<path d="${e}V1080H0z" fill="#fff"/><path d="${d}V1080H0z" fill="${c}"/>`}
function kamar(){return `<rect width="1920" height="1080" fill="#3f7f86"/><rect y="880" width="1920" height="200" fill="#5b3a2e"/><rect y="880" width="1920" height="14" fill="#452a21"/>
 <rect x="150" y="150" width="360" height="290" fill="#fff"/><rect x="168" y="168" width="156" height="254" fill="#a9dcf0"/><rect x="336" y="168" width="156" height="254" fill="#a9dcf0"/>
 <g transform="translate(1430 200)"><rect width="340" height="230" fill="#452a21"/>${[0,1].map(r=>[...Array(11)].map((_,i)=>`<rect x="${16+i*28}" y="${16+r*106+(i*7%3)*6}" width="22" height="${86-(i*7%3)*6}" fill="${[C.orange,C.cream,C.yellow,C.red][(i+r)%4]}"/>`).join('')).join('')}</g>`}
const watermark=`<g opacity=".85"><rect x="1430" y="34" width="450" height="62" rx="31" fill="#000" opacity=".5"/><text x="1655" y="76" font-size="30" text-anchor="middle" fill="#fff">© Pangestu Rahmat N</text></g>`;
