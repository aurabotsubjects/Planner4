/* ---- planner4 export: Print + Copy to OneNote in the watercolour design ----
   Headers, banner and chips are drawn to pictures (canvas) so they print in colour and paste
   into OneNote exactly as designed. Body text stays real, editable text with inline styles. */
(function(){
 const COL={navy:'#1f3d63',gold:'#c98a05',blue:'#21669a',green:'#2e6a2c',purple:'#6a2f8a',mauve:'#9a4f78',teal:'#106a6a',sage:'#5f8f4e'};
 const CREAM='#fcf1d8',INK='#2b2b2b',MUTED='#6b5f4a';
 const BF="font-family:Calibri,'Segoe UI',Arial,sans-serif;";
 const HF="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:bold;";
 const SERIF='Georgia,"Times New Roman",serif';
 const IM={},CACHE={};
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let ready=null;
 function loadImgs(){ if(ready)return ready;
  ready=Promise.all(Object.keys(window.ON_IMG||{}).map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=()=>r();i.src=window.ON_IMG[k]}))); return ready}
 function cv(w,h){const c=document.createElement('canvas');c.width=Math.round(w*2);c.height=Math.round(h*2);const x=c.getContext('2d');x.scale(2,2);return[c,x]}
 function shText(x,t,px,py,col,off){x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=3;x.shadowOffsetX=off||1;x.shadowOffsetY=off||1;x.fillStyle=col||'#fff';x.fillText(t,px,py);x.restore()}
 function fitFont(x,t,maxw,size,min,w){let s=size;do{x.font=`italic ${w||'bold'} ${s}px ${SERIF}`;s-=1}while(x.measureText(t).width>maxw&&s>min);return s+1}
 function iconDraw(x,name,hh,px,H){const ic=IM['ic_'+name];if(!ic)return 0;const h=hh,w=ic.width*h/ic.height;x.drawImage(ic,px,(H-h)/2,w,h);return w}
 const img=(c,w,h,alt)=>`<img src="${c.toDataURL('image/jpeg',0.86)}" width="${w}" height="${h}" alt="${esc(alt||'')}" style="display:block;border:0;width:${w}px;height:${h}px">`;
 function header(strip,icon,title,w,sub,H){H=H||46;const key=['h',strip,icon,title,w,sub,H].join('|');if(CACHE[key])return CACHE[key];
  const[c,x]=cv(w,H);x.fillStyle='#fff';x.fillRect(0,0,w,H);x.drawImage(IM['st_'+strip]||IM.st_navy,0,0,w,H);
  const iw=iconDraw(x,icon,Math.min(34,H-10),10,H);const tx=10+iw+10;
  x.textBaseline='middle';const maxw=w-tx-(sub?40:26);const fs=fitFont(x,title,sub?maxw*0.62:maxw,H>50?26:21,11);
  shText(x,title,tx,H/2+1,'#fff');
  if(sub){const tw=x.measureText(title).width;x.font=`italic 13px ${SERIF}`;let st=sub;while(x.measureText(st).width>maxw-tw-14&&st.length>8)st=st.slice(0,-2);if(st!==sub)st=st.trim()+'…';shText(x,st,tx+tw+14,H/2+2,'rgba(255,244,214,.95)')}
  return CACHE[key]=img(c,w,H,title)}
 function chipImg(kind,icon,label,w){const H=48,key=['c',kind,icon,label,w].join('|');if(CACHE[key])return CACHE[key];
  const[c,x]=cv(w,H);x.fillStyle='#fff';x.fillRect(0,0,w,H);x.drawImage(IM['chip_'+kind],0,0,w,H);const iw=iconDraw(x,icon,30,12,H);
  x.textBaseline='middle';fitFont(x,label,w-iw-40,19,10);x.fillStyle='#1f3a4d';x.fillText(label,12+iw+8,H/2+1);return CACHE[key]=img(c,w,H,label)}
 function banner(l1,l2){const key=['b',l1,l2].join('|');if(CACHE[key])return CACHE[key];
  const W=900,H=Math.round(W*IM.banner.height/IM.banner.width);const[c,x]=cv(W,H);x.drawImage(IM.banner,0,0,W,H);
  x.textBaseline='alphabetic';const mw=W*0.40;
  let s1=fitFont(x,l1,mw,50,22);shText(x,l1,W*0.232,H*0.36,'#fff',2);
  let s2=fitFont(x,l2,mw,50,20);shText(x,l2,W*0.232,H*0.36+Math.min(s1,s2)+8,'#fff',2);
  x.font=`italic 14px ${SERIF}`;shText(x,'Aroha · Mōhio · Manaaki · Pānga  |  Soli Deo Gloria',W*0.053,H*0.89,'#fff4d6',1);
  return CACHE[key]=`<img src="${c.toDataURL('image/jpeg',0.9)}" width="${W}" height="${H}" alt="${esc(l1+' '+l2)}" style="display:block;border:0;width:${W}px;height:${H}px">`}
 const sp=(h)=>`<div style="height:${h||10}px;font-size:1px;line-height:${h||10}px">&nbsp;</div>`;

 /* ---------- body converter: DOM -> inline-styled HTML ---------- */
 let FS='font-size:13.5px;line-height:1.45;';
 function conv(n){
  if(n.nodeType===3)return esc(n.nodeValue);if(n.nodeType!==1)return'';
  const cl=n.classList,t=n.tagName;
  if(cl.contains('noprint')||/^(SCRIPT|STYLE|SELECT|INPUT)$/.test(t))return'';
  if(t==='BUTTON'){
   if(cl.contains('uchip'))return cl.contains('on')?`<span style="background:${COL.navy};color:#fff;border-radius:10px;padding:2px 9px;font-size:12px;${BF}">${esc(n.textContent)}</span> `:`<span style="color:#8a7d62;border:1px solid #cdb7a0;border-radius:10px;padding:1px 8px;font-size:12px;${BF}">${esc(n.textContent)}</span> `;
   if(cl.contains('upweek'))return`<b style="color:${COL.purple}">${esc(n.textContent)}</b>`;
   return'';}
  if(t==='I'){if(cl.contains('uic'))return'';return`<i>${kids(n)}</i>`}
  const k=()=>kids(n);
  switch(t){
   case'B':case'STRONG':return`<b>${k()}</b>`;
   case'U':return`<u>${k()}</u>`;case'BR':return'<br>';
   case'P':return`<p style="margin:0 0 6px;${BF}${FS}color:${INK}">${k()}</p>`;
   case'H4':return`<div style="${HF}color:${COL.blue};font-size:14px;margin:8px 0 2px">${k()}</div>`;
   case'UL':case'OL':return`<${t.toLowerCase()} style="margin:3px 0 5px 22px;padding:0;${BF}${FS}color:${INK}">${k()}</${t.toLowerCase()}>`;
   case'LI':return`<li style="margin:2px 0">${k()}</li>`;
   case'A':return k();
   case'SMALL':return`<span style="font-size:10.5px;color:${MUTED};${cl.length?'':''}">${k()}</span>`;
   case'TABLE':return tbl(n);
   case'TBODY':case'THEAD':return k();
   case'TR':return`<tr>${k()}</tr>`;
   case'TH':case'TD':return cell(n);
   case'EM':if(n.closest('.mtab'))return`<div style="font-size:10px;font-style:italic;color:#9a4f78">${k()}</div>`;return`<i>${k()}</i>`;
  }
  if(t==='SPAN'&&n.parentNode&&n.parentNode.tagName==='TH')return`<div style="font-size:10px;font-weight:normal;color:${MUTED}">${k()}</div>`;
  if(cl.contains('mi'))return`<div style="margin:0 0 3px;${BF}">${k()}</div>`;
  if(cl.contains('upsub'))return`<div style="${HF}color:${COL.gold};font-size:12px;letter-spacing:.5px;text-transform:uppercase;margin:8px 0 3px">${k()}</div>`;
  if(cl.contains('usmall')||cl.contains('lt-small'))return`<div style="font-size:11px;color:${MUTED};${BF}margin:2px 0 4px">${k()}</div>`;
  if(cl.contains('upill'))return`<div style="font-size:10.5px;font-weight:bold;color:${COL.gold};text-transform:uppercase">${k()}</div>`;
  if(cl.contains('lt-chip')){const o=cl.contains('lt-chip')&&n.querySelector('b')?`<div style="margin:3px 0;padding:4px 8px;background:#f6e6b8;border-left:3px solid ${COL.gold};${BF}font-size:12.5px">${k()}</div>`:`<span style="background:#f6e6b8;border:1px solid ${COL.gold};border-radius:10px;padding:1px 9px;font-size:12px;font-weight:bold;color:${COL.navy};${BF}">${k()}</span> `;return o}
  if(cl.contains('lt-md-h1'))return`<div style="${HF}color:${COL.navy};font-size:17px;margin:8px 0 4px">${k()}</div>`;
  if(cl.contains('pl-lab')||cl.contains('lp-tag'))return`<span style="font-size:10.5px;font-weight:bold;letter-spacing:.6px;text-transform:uppercase;color:${COL.navy};background:#f6e6b8;border-radius:9px;padding:1px 8px">${k()}</span> `;
  if(cl.contains('lt-list'))return`<ul style="margin:3px 0 5px 22px;padding:0;${BF}${FS}">${k()}</ul>`;
  if(t==='DIV'||t==='SECTION'||t==='ARTICLE')return`<div style="${BF}${FS}color:${INK}">${k()}</div>`;
  return`<span>${k()}</span>`;
 }
 function kids(n){return[...n.childNodes].map(conv).join('')}
 function tbl(n){
  const seq=n.classList.contains('lt-seq'),prog=n.classList.contains('uprog'),kv=n.classList.contains('ukv')||n.classList.contains('lt-tbl');
  return`<table width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin:2px 0 4px;${BF}${FS}" data-k="${seq?'seq':prog?'prog':kv?'kv':'x'}">${kids(n)}</table>`}
 function cell(n){const tb=n.closest('table'),tag=n.tagName.toLowerCase(),th=tag==='th',head=!!n.closest('thead');
  const seq=tb&&tb.classList.contains('lt-seq'),prog=tb&&tb.classList.contains('uprog');
  if(tb&&tb.classList.contains('mtab')){const bg=n.style.background||(th?'#f6e6b8':'');return`<${tag} style="padding:5px 6px;vertical-align:top;border:1px solid #d9c48f;${bg?`background:${bg};`:`background:${CREAM};`}${th?`color:${COL.navy};font-weight:bold;text-align:left;`:'color:'+INK+';'}${BF}font-size:${tb.classList.contains('mwk')?'10.5':'11.5'}px;line-height:1.3">${kids(n)}</${tag}>`}
  let st=`padding:6px 8px;vertical-align:top;border-bottom:1px solid #e3cf9a;${BF}${FS}color:${INK};`;
  if(head)st=`padding:7px 8px;background:#e9dcf2;color:${COL.purple};font-weight:bold;border-bottom:1px solid #cdb7de;text-align:left;${BF}font-size:13px;`;
  else if(th&&prog)st=`padding:7px 8px;width:150px;vertical-align:top;background:#f3eaf8;border-bottom:1px solid #cdb7de;border-right:1px solid #cdb7de;${BF}${FS}text-align:left;`;
  else if(prog)st=`padding:6px 7px;vertical-align:top;border-bottom:1px solid #cdb7de;border-left:1px solid #e0d2ea;${BF}font-size:12.5px;line-height:1.35;`;
  else if(th)st=`padding:6px 9px;width:150px;vertical-align:top;background:#f6e6b8;color:${COL.navy};font-weight:bold;border-bottom:1px solid #e3cf9a;text-align:left;${BF}font-size:13px;`;
  else if(seq)st=`padding:6px 8px;vertical-align:top;border-bottom:1px solid #cdb7de;${BF}font-size:13px;`+(n.classList.contains('lt-t')?`font-weight:bold;color:${COL.purple};width:48px;background:#f3eaf8;`:'');
  else if(tb&&tb.classList.contains('ukv')&&!th)st+=`border-left:1px solid #e3cf9a;`;
  return`<${tag} style="${st}"${n.colSpan>1?` colspan="${n.colSpan}"`:''}>${kids(n)}</${tag}>`}

 /* ---------- containers ---------- */
 function box(strip,icon,title,w,body,sub){
  return`<table width="${w}" cellspacing="0" cellpadding="0" style="width:${w}px;border-collapse:collapse"><tr><td style="padding:0;line-height:0;font-size:0">${header(strip,icon,title,w,sub)}</td></tr><tr><td style="background:${CREAM};border:2px solid ${COL[strip]||COL.navy};border-top:0;padding:8px 12px 10px;vertical-align:top">${body}</td></tr></table>`}
 function row(cells,widths,gap){gap=gap||10;let o='';cells.forEach((c,i)=>{if(i)o+=`<td width="${gap}" style="width:${gap}px;padding:0">&nbsp;</td>`;o+=`<td width="${widths[i]}" valign="top" style="width:${widths[i]}px;padding:0;vertical-align:top">${c}</td>`});
  return`<table cellspacing="0" cellpadding="0" style="border-collapse:collapse"><tr>${o}</tr></table>`}
 const ICON_OF={'Subject/s':'book','Year Level':'people','Duration':'calendar','Term':'pencil'};

 function unitDoc(el){
  const name=el.dataset.unit||'',out=[];
  out.push(banner('Unit','Plan'),sp(8),`<div style="${HF}font-size:22px;color:${COL.navy};margin:0 0 4px">${esc(name)}</div>`,sp(4));
  [...el.children].forEach(c=>{
   const cl=c.classList;
   if(cl.contains('up-chips')){const cs=[...c.querySelectorAll('.up-chip')];const w=217;
    out.push(row(cs.map((ch,i)=>{const lab=ch.querySelector('small').textContent,val=ch.querySelector('b').textContent;
     return`<table width="${w}" cellspacing="0" cellpadding="0" style="width:${w}px;border-collapse:collapse"><tr><td style="padding:0;line-height:0;font-size:0">${chipImg(i%2?'blue2':'blue1',ICON_OF[lab]||'book',lab,w)}</td></tr><tr><td style="border-bottom:2px solid ${COL.blue};padding:4px 10px;font-size:15px;font-weight:bold;color:#1f3a4d;${BF}">${esc(val)}</td></tr></table>`}),[w,w,w,w],10),sp(12))}
   else if(cl.contains('up-part')){out.push(`<table width="900" cellspacing="0" cellpadding="0" style="width:900px;border-collapse:collapse"><tr><td style="padding:0;line-height:0;font-size:0">${header(c.dataset.c,{navy:'target',gold:'calendar',purple:'layers',teal:'pencil'}[c.dataset.c]||'book',c.querySelector('b').textContent,900,c.querySelector('span').textContent,54)}</td></tr></table>`,sp(10))}
   else if(cl.contains('up-row')){const bs=[...c.querySelectorAll(':scope>.upc')];const W=bs.length===2?[445,445]:bs.length===3?[293,294,293]:[900];
    out.push(row(bs.map((b,i)=>upc(b,W[i])),W,10),sp(10))}
   else if(cl.contains('upc')){out.push(upc(c,900),sp(10))}
   else if(cl.contains('up-note')){out.push(`<div style="font-size:11px;color:${MUTED};${BF}margin-top:4px">${kids(c)}</div>`)}
  });return out.join('')}
 function upc(b,w){const ic=(b.querySelector('.uic')||{className:''}).className.replace(/.*uic-/,'')||'book';
  return box(b.dataset.c,ic,b.querySelector('.upc-h span').textContent,w,kids(b.querySelector('.upc-b')))}

 const KW=[[/sequence/i,'play','purple'],[/vocab/i,'layers','blue'],[/assess|reflect|check/i,'chart','teal'],[/resource|prepar|equip/i,'box','mauve'],[/different|support|extension|next step/i,'people','sage'],[/bible|scripture|devotion|verse|prayer/i,'book','green'],[/intention|criteria|goal/i,'check','gold'],[/overview|focus|big idea/i,'target','navy'],[/question|discuss|think/i,'bulb','blue'],[/homework|task|activity|practice/i,'pencil','teal']];
 function lessonDoc(card,opt){opt=opt||{};
  const tag=(card.querySelector('.lp-tag')||{}).textContent||'',path=(card.querySelector('.lp-path')||{}).textContent||'',h=(card.querySelector('.lp-h')||{}).textContent||'';
  const out=opt.inWeek?[]:[banner('Lesson','Plan'),sp(8)];
  if(!opt.inWeek)out.push(`<div style="font-size:11px;color:${MUTED};${BF}letter-spacing:.4px">${tag?`<span style="font-weight:bold;color:${COL.navy};text-transform:uppercase">${esc(tag)}</span> &nbsp;`:''}${esc(path)}</div>`,
   `<div style="${HF}font-size:22px;color:${COL.navy};margin:2px 0 8px">${esc(h)}</div>`);
  const brief=card.querySelector('.lp-brief');
  if(brief)out.push(`<table width="900" cellspacing="0" cellpadding="0" style="width:900px;border-collapse:collapse"><tr><td style="background:#f6e6b8;border-left:4px solid ${COL.gold};padding:8px 12px;${BF}font-size:14px;color:${INK}">${kids(brief)}</td></tr></table>`,sp(10));
  const doc=card.querySelector('.lt-doc');
  if(doc){let n=0;[...doc.children].forEach(g=>{
    if(g.classList.contains('lt-group')){const hd=g.querySelector(':scope>.lt-section-head'),title=hd?hd.textContent.trim():'';
     let ic='target',st=(hd&&(hd.className.match(/lt-bg-(\w+)/)||[])[1])||'navy';const m=KW.find(k=>k[0].test(title));if(m){ic=m[1];st=m[2]}
     const body=[...g.children].filter(x=>x!==hd).map(conv).join('');out.push(box(st,ic,title,900,body),sp(10));n++}
    else out.push(conv(g))});}
  else{const rest=[...card.children].filter(x=>!x.matches('.lp-top,.lp-h,.lp-brief,.noprint,.row')).map(conv).join('');out.push(box('navy','target','Lesson',900,rest),sp(10))}
  return out.join('')}

 function mapDoc(){const t=document.querySelector('.main .mtab');if(!t)return null;const wk=t.classList.contains('mwk'),W=wk?1000:900;
  const h3=document.querySelector('.main h3'),title=wk&&h3?h3.firstChild.textContent.trim():'Whole year',sub=wk&&h3&&h3.querySelector('.small')?h3.querySelector('.small').textContent:'';
  const old=FS;FS='font-size:11.5px;line-height:1.3;';let body;try{body=`<table width="${W}" cellspacing="0" cellpadding="0" style="width:${W}px;border-collapse:collapse;table-layout:${wk?'fixed':'auto'}">${kids(t.querySelector('tbody')||t)}</table>`}finally{FS=old}
  return{title:'Study Map — '+title,landscape:wk,html:[banner('Study','Map'),sp(8),`<table width="${W}" cellspacing="0" cellpadding="0" style="width:${W}px;border-collapse:collapse"><tr><td style="padding:0;line-height:0;font-size:0">${header('purple','magnify',title,W,sub,54)}</td></tr></table>`,sp(6),body].join('')}}
 function build(){const u=document.querySelector('.main .up');if(u)return{kind:'unit',title:u.dataset.unit||'Unit plan',html:unitDoc(u)};
  const c=document.querySelector('.main .lp-card');if(c)return{kind:'lesson',title:(c.querySelector('.lp-h')||{}).textContent||'Lesson plan',html:lessonDoc(c)};return null}


 const toast=m=>{try{window.toast?window.toast(m):alert(m)}catch(e){}};
 async function prep(){await loadImgs();if(!IM.banner)throw new Error('assets');}
 function copyHTML(html){
  const t=document.createElement('div');t.style.cssText='position:fixed;left:-12000px;top:0;width:900px;background:#fff';t.innerHTML=`<div style="width:900px">${html}</div>`;document.body.appendChild(t);
  const r=document.createRange();r.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(r);let ok=false;try{ok=document.execCommand('copy')}catch(e){}s.removeAllRanges();t.remove();
  toast(ok?'Copied in its design. Paste it into OneNote (Cmd+V).':'Could not copy. Try again.')}
 function printHTML(title,html,land){
  const css=`@page{size:A4${land?' landscape':''};margin:9mm}html,body{margin:0;background:#fff}body{-webkit-print-color-adjust:exact;print-color-adjust:exact;color:#2b2b2b}.pg{width:900px;margin:0 auto}tr{page-break-inside:avoid}.day{page-break-before:always}.day:first-of-type{page-break-before:auto}img{-webkit-print-color-adjust:exact;print-color-adjust:exact}@media print{.pg{zoom:${land?1:.78};margin:0}.bar{display:none}}.bar{padding:10px;background:#efe6d0;font:14px Calibri,Arial}.bar button{font-size:14px;padding:6px 14px}`;
  const doc=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body><div class="bar"><button onclick="print()">Print</button> &nbsp; Tick <b>Background graphics</b> in the print dialog if it is offered.</div><div class="pg" style="${land?'width:1000px':''}">${html}</div></body></html>`;
  const w=window.open('','_blank');
  if(w){w.document.open();w.document.write(doc);w.document.close();const go=()=>{try{w.focus();w.print()}catch(e){}};if(w.document.readyState==='complete')setTimeout(go,600);else w.onload=()=>setTimeout(go,600)}
  else{const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);f.srcdoc=doc;f.onload=()=>{try{f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),4000)}}}
 const run=(mode,fn)=>async function(...a){try{await prep();const d=fn(...a);if(!d)return toast('Nothing to export here.');mode==='copy'?copyHTML(d.html):printHTML(d.title,d.html,d.landscape)}catch(e){toast('Could not build the export: '+e.message)}};

 /* whole week of lesson cards (detached DOM cards built by the app) */
 function cardsDoc(cards,week){
  const out=[banner('Lesson','Plans'),sp(8),`<div style="${HF}font-size:22px;color:${COL.navy};margin:0 0 8px">${esc(week)}</div>`];
  cards.forEach((c,i)=>{const h=(c.querySelector('.lp-h')||{}).textContent||'Lesson';const pal=['navy','blue','green','purple','teal'][i%5];
   out.push(`<div class="day">`,`<table width="900" cellspacing="0" cellpadding="0" style="width:900px;border-collapse:collapse"><tr><td style="padding:0;line-height:0;font-size:0">${header(pal,'calendar',h,900,null,54)}</td></tr></table>`,sp(8),lessonDoc(c,{inWeek:true}),`</div>`,sp(14))});
  return{title:week,html:out.join('')}}

 /* weekly schedule page */
 function weekDoc(d){
  const out=[banner('This','Week'),sp(8),`<div style="${HF}font-size:22px;color:${COL.navy};margin:0 0 4px">${esc(d.title)}</div>`];
  if(d.focus)out.push(`<table width="900" cellspacing="0" cellpadding="0" style="width:900px;border-collapse:collapse"><tr><td style="background:#f6e6b8;border-left:4px solid ${COL.gold};padding:7px 12px;${BF}font-size:14px"><b style="color:${COL.navy}">Week focus:</b> ${esc(d.focus)}</td></tr></table>`);
  out.push(sp(10));
  const W=172,G=10,pal=['navy','blue','green','purple','teal'];
  const cols=d.days.map((dy,i)=>{
   let b=`<table width="${W}" cellspacing="0" cellpadding="0" style="width:${W}px;border-collapse:collapse"><tr><td style="padding:0;line-height:0;font-size:0">${header(pal[i%5],'calendar',dy.name,W,dy.date,46)}</td></tr>`;
   b+=`<tr><td style="border:2px solid ${COL[pal[i%5]]};border-top:0;background:${CREAM};padding:5px">`;
   if(dy.off)b+=`<div style="background:#e3d9ec;padding:6px 8px;font-weight:bold;${BF}font-size:12px;margin-bottom:5px">${esc(dy.off)}</div>`;
   dy.events.forEach(e=>{b+=`<div style="background:#d9ecff;border:1px dashed #8bb5e0;padding:4px 7px;${BF}font-size:11.5px;font-weight:bold;margin-bottom:5px">${esc(e)}</div>`});
   dy.blocks.forEach(k=>{b+=`<table width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;margin-bottom:5px"><tr><td style="background:${k.hex};border-left:4px solid ${k.dark};padding:5px 7px;${BF}font-size:12px;vertical-align:top"><div style="font-weight:bold;font-size:12.5px;color:#1f3a4d">${esc(k.t)} <span style="font-weight:normal;font-size:10.5px;color:#5a5a5a">${esc(k.time)}</span></div>${k.label?`<div style="font-size:11.5px;margin-top:1px">${esc(k.label)}</div>`:''}${k.body||''}${k.note?`<div style="font-size:10.5px;font-style:italic;margin-top:3px;color:#5a5a5a">${esc(k.note)}</div>`:''}</td></tr></table>`});
   return b+`</td></tr></table>`});
  out.push(row(cols,cols.map(()=>W),G));
  return{title:d.title,html:out.join('')}}

 const dark=h=>{const n=parseInt(h.slice(1),16),f=.62;return'#'+[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.round(v*f).toString(16).padStart(2,'0')).join('')};
 window.p4Dark=dark;
 window.p4MapCopy=run('copy',mapDoc);window.p4MapPrint=run('print',mapDoc);window.p4Map=async function(){await prep();return mapDoc()};
 window.p4ExportCopy=run('copy',build);
 window.p4ExportPrint=run('print',build);
 window.p4CardsCopy=run('copy',cardsDoc);window.p4CardsPrint=run('print',cardsDoc);
 window.p4WeekCopy=run('copy',weekDoc);window.p4WeekPrint=run('print',weekDoc);
 window.p4Build=async function(){await prep();return build()};
 window.p4Cards=async function(c,w){await prep();return cardsDoc(c,w)};
 window.p4Week=async function(d){await prep();return weekDoc(d)};
})();
