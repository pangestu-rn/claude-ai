// gambar(t): isi SVG pada detik t. at(frasa): detik saat frasa itu diucapkan.
const S2=at('Sering kali')-.15,S3=at('Sekarang')-.15,END=W.end.at(-1)+.5,TOTAL=END+2.5;
const k=(p,d=.35,n)=>(NOW-at(p,n))/d; let NOW=0;
function koin(x,y,n){let s='';for(let i=0;i<n;i++)s+=`<ellipse cx="${x}" cy="${y-i*26}" rx="74" ry="24" fill="#d99a1c"/><ellipse cx="${x}" cy="${y-8-i*26}" rx="74" ry="24" fill="${C.yellow}"/>`;return `<g filter="url(#bayang)">${s}</g>`}
function gambar(t){NOW=t;const bicara=W.start.some((s,i)=>/\S/.test(W.text[i])&&t>=s&&t<W.end[i])&&t<END;
 let g='',local;
 if(t<S2){local=t;const h=ease(k('saldonya',.6));
  g=kamar()+tokoh({x:620,y:960,s:1.25,t,bicara,sedih:h,baju:C.orange,kiri:mix(POSE.diam,POSE.pusing,h),kanan:mix(mix(POSE.diam,POSE.angkat,ease(k('niat'))),POSE.diam,h)})
  +koin(1180,930,Math.max(0,Math.round(8*ease(t/.6)*(1-clamp((t-at('Tapi'))/(at('habis')-at('Tapi')))))))
  +(t<at('Tapi')?label('NIAT NABUNG',1180,560,k('niat'),{bg:C.yellow}):label('TANGGAL 20',1180,520,k('tanggal')))+label('SALDO HABIS',1180,680,k('habis'),{bg:C.red,fg:'#fff',rot:3});
 }else if(t<S3){local=t-S2;const p=ease(k('menabung dari'));
  g=`<rect width="1920" height="1080" fill="${C.navy}"/>`+[...Array(9)].map((_,i)=>`<circle cx="${(i*251+t*12)%2100-90}" cy="${140+(i*173)%480}" r="${50+i*13%70}" fill="#fff" opacity=".05"/>`).join('')+sobek(760,C.teal)
  +tokoh({x:520,y:985,s:1.25,t,bicara,baju:C.yellow,kiri:POSE.pinggang,kanan:mix(POSE.diam,POSE.tunjuk,p)})
  +label('KARENA BOROS?',1230,300,k('bukan')).replace('</g>',k('boros')>0?`<path d="M-300 0H300" stroke="${C.red}" stroke-width="16" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="${600*(1-ease(k('boros')))}"/></g>`:'</g>')
  +label('NABUNG DARI SISA',1230,560,k('menabung dari'),{bg:C.orange,fg:'#fff',size:68,rot:2});
 }else if(t<END){local=t-S3;const a=ease(k('sisihkan')),r=ease(k('sisanya')),full=ease(k('Begitu',.5)),w=1040*full,cut=104*full;
  g=`<rect width="1920" height="1080" fill="#f0dfb8"/>`+sobek(800,C.orange,1.7)
  +tokoh({x:360,y:985,s:1.25,t,bicara,baju:C.teal,kiri:POSE.diam,kanan:mix(POSE.jelas,POSE.tunjuk,a)})
  +(t<at('Begitu')?label('DIBALIK!',1180,430,k('dibalik'),{bg:C.red,fg:'#fff',size:90}):'')
  +(full?`<g filter="url(#bayang)"><rect x="${700+a*60}" y="480" width="${w-cut}" height="130" fill="${C.navy}" transform="translate(${cut} 0)"/><rect x="700" y="${480-a*40}" width="${cut}" height="130" fill="${C.teal}"/></g>`:'')
  +label('GAJI',1220,360,full&&a<.1?k('Begitu'):0)
  +label('10% TABUNGAN',900,340,k('sepuluh'),{bg:C.teal,fg:'#fff'})+label('90% DIPAKAI',1400,700,r?k('sisanya'):0);
 }else{const q=(t-END)/.4;return `<rect width="1920" height="1080" fill="${C.navy}"/>`+sobek(790,C.orange)+`<text x="960" y="430" font-size="44" text-anchor="middle" fill="${C.cream}" opacity="${ease(q)}">DIBUAT OLEH</text>`+label('PANGESTU RAHMAT N',960,570,q,{bg:C.yellow,size:84,rot:-1})}
 // geser masuk antaradegan
 const m=S2&&t>=S2?(1-ease(local/.35))*160:0;
 return `<g transform="translate(0 ${-m})">${g}</g>`+(m>0?`<rect y="${1080-m}" width="1920" height="${m}" fill="${C.ink}"/>`:'')+watermark}
