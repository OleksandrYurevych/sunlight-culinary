(()=>{'use strict';
const $=id=>document.getElementById(id),select=$('lang'),rows=window.SUNLIGHT_HONEY||[];
const labels={en:['Honey','Explore honey varieties, bees, textures and safe use.','Never give honey to infants under 12 months. Honey is a free sugar; use in moderation.','All','Varieties','Texture','Nutrition and quality','Bees','Download image','Share','Copy','Copied','Could not complete action','Sources','English articles — translation in progress.','← Home preserves'],ru:['Мёд','Сорта мёда, пчёлы, консистенция и безопасное употребление.','Не давайте мёд детям младше 12 месяцев. Мёд относится к свободным сахарам: употребляйте умеренно.','Все','Сорта','Консистенция','Польза и качество','Пчёлы','Скачать картинку','Поделиться','Скопировать','Скопировано','Не удалось выполнить действие','Источники','Статьи на английском — перевод в процессе.','← Домашние заготовки'],uk:['Мед','Сорти меду, бджоли, консистенція та безпечне споживання.','Не давайте мед дітям до 12 місяців. Мед належить до вільних цукрів: споживайте помірно.','Усі','Сорти','Консистенція','Користь і якість','Бджоли','Завантажити картинку','Поділитися','Копіювати','Скопійовано','Не вдалося виконати дію','Джерела','Статті англійською — переклад триває.','← Домашні заготовки']};
const extra=window.SUNLIGHT_HONEY_LOCALES||{};for(const [lang,data] of Object.entries(extra)){if(data.ui?.length===16&&rows.every(r=>data.articles?.[r[0]]?.length===2))labels[lang]=data.ui;}
const category=['all','sort','texture','science','bee'];let current='all';
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function art(row){
 const [id,cat,color,icon]=row;
 const plant={acacia:['#fff9dc','#769b56'],linden:['#e6da78','#86a761'],buckwheat:['#f5d4d8','#759052'],sunflower:['#f5c431','#4f753d'],rapeseed:['#f7d737','#6a9040'],clover:['#d9a3bf','#538d50'],lavender:['#a28bd0','#688660'],chestnut:['#f2e6a7','#668447'],heather:['#b880b5','#648354'],manuka:['#fff0e5','#637d4e'],wildflower:['#dc96ab','#789344'],honeydew:['#9aa66a','#456044']}[id]||['#f1d58e','#77924c'];
 const flower=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0Q-12 52 -5 100" stroke="'+plant[1]+'" stroke-width="6" fill="none"/><path d="M-4 52Q-44 26 -47 57Q-23 76 -4 52M-3 74Q30 36 43 60Q27 81 -3 74" fill="'+plant[1]+'"/>'+Array.from({length:id==='sunflower'?12:6},(_,i)=>'<ellipse cx="0" cy="-23" rx="13" ry="24" transform="rotate('+(i*360/(id==='sunflower'?12:6))+')" fill="'+plant[0]+'"/>').join('')+'<circle r="13" fill="#8c5827"/></g>';
 const bee=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="-4" cy="-15" rx="28" ry="10" transform="rotate(-30)" fill="#fff7df" opacity=".77"/><ellipse cx="6" cy="-15" rx="28" ry="10" transform="rotate(30)" fill="#fff7df" opacity=".77"/><ellipse rx="27" ry="15" fill="#dfab48"/><path d="M-11 -14v28M2 -15v30M15 -12v24" stroke="#593923" stroke-width="8"/><circle cx="-27" r="11" fill="#3d2a1b"/><path d="M-31 -8l-8 -13M-23 -8l2 -13" stroke="#3d2a1b" stroke-width="2"/></g>';
 const jar=(x,y,s,c)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="199" rx="139" ry="23" fill="#1b110d" opacity=".55"/><path d="M-103 -140Q-137 -114 -137 -70V153Q-137 190 0 193Q137 190 137 153V-70Q137 -114 103 -140Z" fill="url(#glass)" stroke="#f5d68b" stroke-width="4"/><path d="M-126 -58Q0 -37 126 -58V151Q126 177 0 179Q-126 177 -126 151Z" fill="'+c+'" stroke="#ba823e" stroke-width="2"/><path d="M-120 -52Q0 -28 120 -52" fill="none" stroke="#ffe1a1" stroke-width="5" opacity=".7"/><path d="M-112 -95V140M107 -93V141" stroke="#fff5c2" stroke-width="10" stroke-linecap="round" opacity=".35"/><rect x="-108" y="-168" width="216" height="42" rx="11" fill="url(#lid)" stroke="#e8b960" stroke-width="3"/><path d="M-95 -157H95M-95 -145H95" stroke="#83531f" stroke-width="3" opacity=".6"/>'+((id==='crystallization'||id==='cream'||id==='rapeseed')?Array.from({length:38},(_,i)=>'<circle cx="'+(-110+(i*37)%220)+'" cy="'+(-32+(i*31)%180)+'" r="'+(3+i%5)+'" fill="#fff2c5" opacity=".35"/>').join(''):'')+'</g>';
 const comb=Array.from({length:24},(_,i)=>{const x=64+(i%6)*33,y=395+Math.floor(i/6)*29+(i%2)*14;return '<path d="M'+x+' '+(y-15)+'l13 -8 13 8v15l-13 8-13-8Z" fill="#d7952b" stroke="#ffce6b" stroke-width="3"/>'}).join('');
 let scene=jar(465,335,.92,color)+flower(140,290,1.2)+flower(740,330,1.25)+flower(805,260,.78)+bee(258,190,.84)+bee(695,175,.7)+comb;
 if(id==='crystallization')scene=jar(310,330,.7,'#c88023')+jar(650,330,.7,'#f0dca6')+bee(480,160,.7);
 if(cat==='bee')scene=comb+'<g transform="translate(630 340)"><path d="M-145 -110L0 -190L145 -110Z" fill="#b98240" stroke="#f4cb7c" stroke-width="4"/><rect x="-122" y="-110" width="244" height="205" rx="8" fill="#bd8b49" stroke="#edc17b" stroke-width="4"/><path d="M-120 -53H120M-120 8H120M-120 69H120" stroke="#79502a" stroke-width="7"/><rect x="-37" y="74" width="74" height="20" rx="4" fill="#503422"/></g>'+flower(200,290,1.2)+bee(290,170,1.6)+bee(490,155,.8)+bee(440,320,.75);
 if(id==='comb')scene=comb+jar(590,330,.85,color)+bee(300,240,1.2)+flower(800,300,1);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600"><defs><radialGradient id="bg"><stop stop-color="#96632d"/><stop offset="1" stop-color="#28170c"/></radialGradient><linearGradient id="glass"><stop stop-color="#c29d65" stop-opacity=".45"/><stop offset=".5" stop-color="#fff1bd" stop-opacity=".18"/><stop offset="1" stop-color="#dcb775" stop-opacity=".55"/></linearGradient><linearGradient id="lid" x2="0" y2="1"><stop stop-color="#ffe4a0"/><stop offset="1" stop-color="#b68138"/></linearGradient></defs><rect width="960" height="600" fill="url(#bg)"/><rect x="16" y="16" width="928" height="568" rx="20" fill="none" stroke="#d5af69" stroke-width="2"/><path d="M18 490Q480 440 942 490V582H18Z" fill="#6b4425" opacity=".75"/>'+scene+'<text x="480" y="77" font-family="Georgia,serif" font-size="37" letter-spacing="3" text-anchor="middle" fill="#fff0ba">LIGHT OF THE SUN</text><path d="M210 96H750" stroke="#dbb673" stroke-width="1"/></svg>';
}
const photoIds=new Set(rows.map(r=>r[0]));
function imgUrl(r){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art(r))}
function photoUrl(r){return './'+r[0]+'.jpg?v=3'}
function attachImage(im,r){im.onerror=()=>{im.onerror=null;im.src=imgUrl(r)};im.src=photoIds.has(r[0])?photoUrl(r):imgUrl(r)}
const imageCache=new Map();
function copy(text){if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(text);const a=el('textarea',text);a.style.position='fixed';a.style.opacity='0';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();return ok?Promise.resolve():Promise.reject(Error('copy'));}
function cardLines(ctx,text,maxWidth,locale){
 const segment=(str,granularity)=>{try{return Array.from(new Intl.Segmenter(locale,{granularity}).segment(str),part=>part.segment)}catch{return granularity==='grapheme'?Array.from(str):str.match(/\s+|[^\s]+/gu)||[]}};
 const lines=[];
 for(const paragraph of String(text).split(/\r?\n/)){
  let line='';
  const push=()=>{if(line.trim())lines.push(line.trimEnd());line=''};
  for(const token of segment(paragraph,'word')){
   if(!line&&/^\s+$/u.test(token))continue;
   if(ctx.measureText(line+token).width<=maxWidth){line+=token;continue}
   push();
   if(/^\s+$/u.test(token))continue;
   if(ctx.measureText(token).width<=maxWidth){line=token;continue}
   for(const part of segment(token,'grapheme')){
    if(line&&ctx.measureText(line+part).width>maxWidth)push();
    line+=part;
   }
  }
  push();if(!paragraph.trim())lines.push('');
 }
 return lines.length?lines:[''];
}
function imageBlob(r,displayed,locale,title,body){
 const src=displayed?.currentSrc||displayed?.src||imgUrl(r),key=JSON.stringify([src,locale,title,body]);
 if(imageCache.has(key))return imageCache.get(key);
 const task=new Promise((resolve,reject)=>{
  const im=new Image();let fallback=false;
  im.onerror=()=>{if(!fallback){fallback=true;im.src=imgUrl(r)}else reject(Error('image'))};
  im.onload=()=>{
   try{
    const c=document.createElement('canvas'),W=1080,pad=64,contentW=W-2*pad;
    c.width=W;const ctx=c.getContext('2d');if(!ctx)throw Error('canvas');
    const rtl=['ar','he','fa','ur'].includes(locale);
    const fonts='system-ui, "Noto Sans", "Noto Sans Arabic", "Noto Sans Devanagari", "Noto Sans CJK", Arial, sans-serif';
    const titleFont='700 58px '+fonts,bodyFont='400 44px '+fonts;
    ctx.font=titleFont;const titleLines=cardLines(ctx,title,contentW,locale);
    ctx.font=bodyFont;const bodyLines=cardLines(ctx,body,contentW,locale);
    const titleTop=126,titleStep=76,titleH=titleLines.length*titleStep;
    const imageTop=titleTop+titleH+24;
    const scale=Math.min(contentW/im.naturalWidth,1500/im.naturalHeight);
    const iw=Math.max(1,Math.round(im.naturalWidth*scale)),ih=Math.max(1,Math.round(im.naturalHeight*scale));
    const ix=Math.round((W-iw)/2),bodyTop=imageTop+ih+52,bodyStep=66;
    const footerTop=bodyTop+bodyLines.length*bodyStep+24;
    c.height=footerTop+100;
    const g=ctx.createLinearGradient(0,0,W,c.height);g.addColorStop(0,'#382518');g.addColorStop(1,'#17110d');ctx.fillStyle=g;ctx.fillRect(0,0,W,c.height);
    ctx.strokeStyle='#cda96b';ctx.lineWidth=3;ctx.strokeRect(22,22,W-44,c.height-44);
    ctx.textBaseline='top';ctx.direction='ltr';ctx.textAlign='center';ctx.fillStyle='#e9c27e';ctx.font='600 31px '+fonts;ctx.fillText('LIGHT OF THE SUN',W/2,58);
    ctx.direction=rtl?'rtl':'ltr';ctx.textAlign='center';ctx.fillStyle='#ffe1a0';ctx.font=titleFont;
    titleLines.forEach((line,i)=>ctx.fillText(line,W/2,titleTop+i*titleStep));
    ctx.fillStyle='#201710';ctx.fillRect(pad,imageTop,contentW,ih);
    ctx.drawImage(im,ix,imageTop,iw,ih);
    ctx.strokeStyle='#cda96b';ctx.lineWidth=2;ctx.strokeRect(ix,imageTop,iw,ih);
    ctx.font=bodyFont;ctx.fillStyle='#fff1db';ctx.textAlign=rtl?'right':'left';
    bodyLines.forEach((line,i)=>ctx.fillText(line,rtl?W-pad:pad,bodyTop+i*bodyStep));
    ctx.strokeStyle='#a9824c';ctx.beginPath();ctx.moveTo(pad,footerTop);ctx.lineTo(W-pad,footerTop);ctx.stroke();
    ctx.direction='ltr';ctx.textAlign='center';ctx.fillStyle='#e9c27e';ctx.font='600 27px '+fonts;ctx.fillText('SUNLIGHT CULINARY',W/2,footerTop+28);
    c.toBlob(b=>b?resolve(b):reject(Error('image')),'image/png');
   }catch(e){reject(e)}
  };
  im.src=src;
 });
 imageCache.set(key,task);task.catch(()=>imageCache.delete(key));
 while(imageCache.size>12)imageCache.delete(imageCache.keys().next().value);
 return task;
}
async function copyCard(r,im,full,locale,title,body){if(navigator.clipboard?.write&&typeof ClipboardItem!=='undefined'){try{await navigator.clipboard.write([new ClipboardItem({'image/png':imageBlob(r,im,locale,title,body),'text/plain':new Blob([full],{type:'text/plain'})})]);return}catch{}}await copy(full)}
function render(){const locale=labels[select.value]?select.value:'en',l=labels[locale],i=['en','ru','uk'].indexOf(locale);
document.documentElement.lang=select.value;document.documentElement.dir=['ar','he','fa','ur'].includes(select.value)?'rtl':'ltr';$('title').textContent='🍯 '+l[0];$('intro').textContent=l[1];$('warning').textContent=l[2];$('translation').textContent=labels[select.value]?'':l[14];$('back').textContent=l[15];$('sourceTitle').textContent=l[13];const hero=$('honeyHero');const fallback=rows.find(r=>r[0]==='wildflower')||rows[0];hero.removeAttribute('data-cover-fallback');hero.onerror=()=>{hero.setAttribute('data-cover-fallback','');hero.onerror=()=>{attachImage(hero,fallback)};hero.src='./cover.jpg?v=3';};hero.src='./honey-cover-wide.jpg?v=1';$('filters').replaceChildren();category.forEach((key,j)=>{const b=el('button',l[3+j]);b.type='button';b.setAttribute('aria-pressed',String(current===key));b.onclick=()=>{current=key;render()};$('filters').append(b)});
$('honeyGrid').replaceChildren();rows.forEach(r=>{const [id,cat,, ,baseTitles,baseBody]=r;const translated=extra[locale]?.articles?.[id];const titles=translated?{[i]:translated[0]}:baseTitles,body=translated?{[i]:translated[1]}:baseBody;if(current!=='all'&&cat!==current)return;const a=el('article',undefined,'honey-article');a.id='honey-'+id;a.dataset.favoriteKey='honey:'+id;a.lang=locale;const title=el('h3',titles[i],'honey-title'),im=el('img');im.alt=titles[i];im.loading='lazy';im.decoding='async';attachImage(im,r);const p=el('p',body[i],'honey-body'),actions=el('div',undefined,'honey-actions'),status=el('p','','status');status.setAttribute('role','status');const link=new URL('./honey.html',location.href);link.searchParams.set('lang',select.value);link.hash=a.id;const full=titles[i]+'\n\n'+body[i]+'\n\nLIGHT OF THE SUN\n'+link.href;
const button=(label,handler)=>{const b=el('button',label);b.type='button';b.onclick=async()=>{try{await handler();}catch(e){if(e.name!=='AbortError')status.textContent=l[12]}};actions.append(b)};
button(l[8],async()=>{const blob=await imageBlob(r,im,locale,titles[i],body[i]),u=URL.createObjectURL(blob),d=el('a');d.href=u;d.download='light-of-the-sun-honey-'+id+'-'+locale+'.png';document.body.append(d);d.click();d.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)});
button(l[9],async()=>{if(navigator.share){const f=new File([await imageBlob(r,im,locale,titles[i],body[i])],'light-of-the-sun-honey-'+id+'-'+locale+'.png',{type:'image/png'});const data={title:titles[i],text:body[i],url:link.href};if(navigator.canShare?.({files:[f]}))data.files=[f];await navigator.share(data)}else{await copyCard(r,im,full,locale,titles[i],body[i]);status.textContent=l[11]}});
button(l[10],async()=>{await copyCard(r,im,full,locale,titles[i],body[i]);status.textContent=l[11]});a.append(title,im,p,actions,status);$('honeyGrid').append(a)});
}
let requested=new URLSearchParams(location.search).get('lang');try{requested=requested||localStorage.getItem('sunlight.culinary.language')}catch{}if(requested&&[...select.options].some(o=>o.value===requested))select.value=requested;
select.addEventListener('change',()=>{try{localStorage.setItem('sunlight.culinary.language',select.value)}catch{}render()});render();function openArticle(){if(!location.hash)return;current='all';render();let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}document.getElementById(id)?.scrollIntoView({block:'start'})}openArticle();window.addEventListener('hashchange',openArticle);
})();