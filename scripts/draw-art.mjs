// Draws the characters and the woven cloth pattern into public/art. Run: node scripts/draw-art.mjs
// The characters are invented. They are not customers and must not be shown as testimonials.
import { writeFileSync } from "node:fs";
const F='#005f4b',L='#9fe870',M='#c2dcd0',D='#10231d',W='#fff',G='#0a7d63';
const skin=['#6b3f2a','#8a5638','#4e2c1e','#a46a45','#5b3423'];
// Geometric portrait on a transparent ground. s = skin tone, top = clothes, hair = hair or headwear.
function face(o){const sk=skin[o.s],dk='rgba(0,0,0,.18)';let back='',front='';
 const h=o.hc||D;
 if(o.hair=='gele'){back=`<path d="M38 84C20 40 62 2 104 14c44-20 86 24 60 72-18-22-104-26-126-2z" fill="${o.g}"/><path d="M52 74C44 40 76 18 108 26M74 66c-2-26 30-44 62-30M104 62c6-20 28-28 50-18" stroke="${o.g2}" stroke-width="7" fill="none" stroke-linecap="round"/>`;front=`<path d="M56 84c14-26 74-28 90-1-26-12-64-12-90 1z" fill="${o.g2}"/>`}
 if(o.hair=='fila'){front=`<path d="M58 78c-4-32 4-50 26-52 30-4 66 0 64 22-1 12-4 20-6 30-26-9-58-9-84 0z" fill="${o.g}"/><path d="M58 78c26-9 58-9 84 0l1-10c-28-9-58-9-86 0z" fill="${o.g2}"/>`}
 if(o.hair=='afro'){back=`<circle cx="100" cy="74" r="62" fill="${h}"/>`;front=`<path d="M60 82c6-26 74-26 80 0 4-30-14-42-40-42s-44 12-40 42z" fill="${h}"/>`}
 if(o.hair=='fade'){front=`<path d="M59 84c-5-36 14-50 41-50s46 14 41 50c-4-18-12-24-41-24s-37 6-41 24z" fill="${h}"/>`}
 if(o.hair=='braids'){back=`<path d="M52 90c-6-50 20-64 48-64s54 14 48 64l6 74h-22V90H68v74H46z" fill="${h}"/><path d="M50 120h20M48 142h20M130 120h22M130 142h23" stroke="${o.g||L}" stroke-width="6"/>`;front=`<path d="M60 84c0-28 16-40 40-40s40 12 40 40c-14-20-26-24-40-34-14 10-26 14-40 34z" fill="${h}"/>`}
 if(o.hair=='hijab'){back=`<path d="M100 18c-42 0-56 34-54 70 2 40-14 64-22 84h152c-8-20-24-44-22-84 2-36-12-70-54-70z" fill="${o.g}"/>`;front=`<path d="M100 32c-34 0-46 26-44 60 2 34 22 52 44 52s42-18 44-52c2-34-10-60-44-60zm0 18c24 0 33 18 32 42-1 26-15 42-32 42s-31-16-32-42c-1-24 8-42 32-42z" fill="${o.g}"/>`}
 if(o.hair=='bun'){back=`<circle cx="100" cy="24" r="22" fill="${h}"/>`;front=`<path d="M59 86c-4-36 15-52 41-52s45 16 41 52c-6-22-18-30-41-30s-35 8-41 30z" fill="${h}"/>`}
 const body=`<path d="M14 210c2-42 32-56 62-60h48c30 4 60 18 62 60z" fill="${o.top}"/>`+(o.neck=='v'?`<path d="M80 149l20 34 20-34z" fill="${sk}"/><path d="M76 150l24 40 24-40" fill="none" stroke="${o.t2||L}" stroke-width="7"/>`:`<path d="M74 151c6 20 46 20 52 0z" fill="${sk}"/><path d="M72 152c6 24 50 24 56 0" fill="none" stroke="${o.t2||L}" stroke-width="7"/>`);
 const f=`<rect x="84" y="118" width="32" height="42" rx="14" fill="${sk}"/><path d="M84 134c8 12 24 12 32 0v8c-8 10-24 10-32 0z" fill="${dk}"/>${o.hair=='hijab'?'':`<circle cx="60" cy="96" r="9" fill="${sk}"/><circle cx="140" cy="96" r="9" fill="${sk}"/>`}<path d="M60 84c0-30 16-44 40-44s40 14 40 44c0 34-16 54-40 54S60 118 60 84z" fill="${sk}"/>`;
 const beard=o.beard?`<path d="M61 96c2 30 16 46 39 46s37-16 39-46c-8 16-18 14-39 14s-31 2-39-14z" fill="${h}"/>`:'';
 const eyes=o.closed?`<path d="M76 90q7 7 14 0M110 90q7 7 14 0" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round"/>`:`<circle cx="83" cy="90" r="4.5" fill="${D}"/><circle cx="117" cy="90" r="4.5" fill="${D}"/><path d="M74 78q9-6 17-1M109 77q9-5 17 1" stroke="${D}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
 const mouth=`<path d="M85 113q15 15 30 0z" fill="${o.lips||W}"/>${o.lips?`<path d="M100 104c-6-3-17 0-21 7 8 1 15 0 21-3 6 3 13 4 21 3-4-7-15-10-21-7z" fill="${o.hc}"/>`:""}`;
 const gl=o.glasses?`<g fill="none" stroke="${o.glasses}" stroke-width="4.5"><circle cx="82" cy="90" r="14"/><circle cx="118" cy="90" r="14"/><path d="M96 89h8"/></g>`:'';
 const ear=o.ear?`<circle cx="58" cy="110" r="6" fill="${o.ear}"/><circle cx="142" cy="110" r="6" fill="${o.ear}"/>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">${back}${body}${f}${beard}<path d="M100 94v9" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>${eyes}${mouth}${front}${gl}${ear}</svg>`}
// Woven strip cloth, inspired by aso-oke: narrow strips with blocks, diamonds, steps
function cloth(w,h,seed,cols,strip=60){let s='',r=seed;const R=()=>(r=(r*16807)%2147483647)/2147483647,pick=()=>cols[Math.floor(R()*cols.length)];
 for(let x=0;x<w;x+=strip){let y=-R()*80;const base=[F,D,G][Math.floor(R()*3)];s+=`<rect x="${x}" y="0" width="${strip}" height="${h}" fill="${base}"/>`;for(const q of[6,12])s+=`<rect x="${x+q}" y="0" width="2" height="${h}" fill="${cols[1]}" opacity=".5"/><rect x="${x+strip-q-2}" y="0" width="2" height="${h}" fill="${cols[1]}" opacity=".5"/>`;
 while(y<h){const k=Math.floor(R()*4),c=pick(),c2=pick(),H=60;if(k==0){s+=`<rect x="${x}" y="${y}" width="${strip}" height="${H}" fill="${c}"/><path d="M${x+strip/2} ${y+6}L${x+strip-6} ${y+H/2}L${x+strip/2} ${y+H-6}L${x+6} ${y+H/2}z" fill="${c2}"/><path d="M${x+strip/2} ${y+20}L${x+strip-20} ${y+H/2}L${x+strip/2} ${y+H-20}L${x+20} ${y+H/2}z" fill="${c}"/>`}
 if(k==1)for(let i=0;i<5;i++)s+=`<rect x="${x}" y="${y+i*12}" width="${strip}" height="6" fill="${c}"/>`;
 if(k==2)s+=`<path d="M${x} ${y}h${strip}l-${strip/2} ${H/2}zM${x} ${y+H}h${strip}l-${strip/2} -${H/2}z" fill="${c}"/>`;
 y+=H+(k==3?30:0)}}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`}

const people = {
  amaka: {s:0,hair:'gele',g:F,g2:G,top:D,ear:W,closed:1},
  bayo: {s:1,hair:'fade',beard:1,top:F,neck:'v'},
  chidi: {s:0,hair:'fade',top:W,t2:F,glasses:L},
  dayo: {s:2,hair:'fila',g:D,g2:F,top:W,t2:F,beard:1,hc:'#c9d1cb',lips:'#4a1d18',closed:1},
  efe: {s:2,hair:'afro',top:L,t2:W,ear:L},
  funmi: {s:4,hair:'gele',g:M,g2:L,top:F,ear:L},
  gozie: {s:1,hair:'fila',g:L,g2:F,top:M,t2:F},
  halima: {s:3,hair:'hijab',g:F,top:F},
  ife: {s:4,hair:'braids',g:L,top:D,t2:L,glasses:W},
  jide: {s:3,hair:'fade',beard:1,top:M,t2:D,closed:1},
  sade: {s:3,hair:'bun',top:W,t2:F,ear:F},
  tobi: {s:1,hair:'afro',top:F,t2:W,glasses:W},
};
for (const [name, look] of Object.entries(people)) {
  writeFileSync(`public/art/faces/${name}.svg`, face(look));
  // The same person with their eyes the other way, shown for a moment when they blink or look up.
  writeFileSync(`public/art/faces/${name}-blink.svg`, face({ ...look, closed: !look.closed }));
}
// Taller versions for the back row of a crowd, so their clothes continue behind the people in front.
for (const name of ["bayo", "halima", "dayo"]) writeFileSync(`public/art/faces/${name}-tall.svg`, face(people[name]).replace('viewBox="0 0 200 200" width="200" height="200"', 'viewBox="0 0 200 300" width="200" height="300"').replace(/<path d="M14 210/, `<rect x="14" y="205" width="172" height="95" fill="${people[name].top}"/>$&`));
writeFileSync("public/art/cloth.svg", cloth(1280, 640, 77, [F, L, D, M, G], 64));
