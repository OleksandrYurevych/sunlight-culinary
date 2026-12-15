/* Daily dish card: local PNG, PDF, share and clipboard. */
(()=>{'use strict';
const $=id=>document.getElementById(id),root=$('dailyDish');
if(!root||$('dailyDishExports'))return;
const URL_HOME='https://oleksandryurevych.github.io/sunlight-culinary/';
const QR=[
'00000000000000000000000000000000000000000',
'00000000000000000000000000000000000000000',
'00000000000000000000000000000000000000000',
'00000000000000000000000000000000000000000',
'00001111111001001100110110010011111110000',
'00001000001000010111001011100010000010000',
'00001011101011010101100011111010111010000',
'00001011101011101011111010101010111010000',
'00001011101010001101001111011010111010000',
'00001000001011001001110001001010000010000',
'00001111111010101010101010101011111110000',
'00000000000010000001001101100000000000000',
'00001011111001010111110000100011111000000',
'00000011100101110010110111010011011010000',
'00001100001010011001110000000110101100000',
'00000011100101011011000101111010111010000',
'00001110011011010000001010110101110110000',
'00001111010001101011111110110010000110000',
'00000000111010001010001010101110011100000',
'00001000010110111010100001001110011000000',
'00001010011111000010010010111101100010000',
'00000011010110001100111111010011011010000',
'00000111111101001001110011100111101000000',
'00000010110011010100111011100001111010000',
'00000001001001111111100000101100110000000',
'00001000110101000101001111010010010010000',
'00001011111001101011111001100110110100000',
'00001010110101000001000111010111001010000',
'00001010001100000111010110101111100100000',
'00000000000011101010101110101000101010000',
'00001111111000001001001011111010101100000',
'00001000001011000100100001011000111100000',
'00001011101011100010001100101111110100000',
'00001011101010111111110111001100110110000',
'00001011101010111000001010010011010000000',
'00001000001000001000101001000010111000000',
'00001111111011000100011110111101010100000',
'00000000000000000000000000000000000000000',
'00000000000000000000000000000000000000000',
'00000000000000000000000000000000000000000',
'00000000000000000000000000000000000000000'];
const langs='en ru uk pl ro de fr es it pt nl cs sk hu bg sr hr el tr sv da nb fi et lv lt ka hy az ar he fa zh ja ko hi id vi th kk'.split(' ');
const shareWords='Share|Поделиться|Поділитися|Udostępnij|Distribuie|Teilen|Partager|Compartir|Condividi|Partilhar|Delen|Sdílet|Zdieľať|Megosztás|Сподели|Подели|Podijeli|Κοινοποίηση|Paylaş|Dela|Del|Del|Jaa|Jaga|Kopīgot|Dalintis|გაზიარება|Կիսվել|Paylaş|مشاركة|שיתוף|اشتراک‌گذاری|分享|共有|공유|साझा करें|Bagikan|Chia sẻ|แชร์|Бөлісу'.split('|');
const copyWords='Copy|Копировать|Копіювати|Kopiuj|Copiază|Kopieren|Copier|Copiar|Copia|Copiar|Kopiëren|Kopírovat|Kopírovať|Másolás|Копирай|Копирај|Kopiraj|Αντιγραφή|Kopyala|Kopiera|Kopiér|Kopier|Kopioi|Kopeeri|Kopēt|Kopijuoti|კოპირება|Պատճենել|Kopyala|نسخ|העתקה|کپی|复制|コピー|복사|कॉपी करें|Salin|Sao chép|คัดลอก|Көшіру'.split('|');
const prepWords='Preparation|Приготовление|Приготування|Przygotowanie|Preparare|Zubereitung|Préparation|Preparación|Preparazione|Preparação|Bereiding|Příprava|Príprava|Elkészítés|Приготвяне|Припрема|Priprema|Εκτέλεση|Hazırlanışı|Tillagning|Tilberedning|Tilberedning|Valmistus|Valmistamine|Pagatavošana|Gaminimas|მომზადება|Պատրաստում|Hazırlanması|التحضير|הכנה|آماده‌سازی|做法|作り方|조리법|विधि|Cara membuat|Cách làm|วิธีทำ|Дайындау'.split('|');
const downWords='Download|Скачать|Завантажити|Pobierz|Descarcă|Herunterladen|Télécharger|Descargar|Scarica|Descarregar|Downloaden|Stáhnout|Stiahnuť|Letöltés|Изтегли|Преузми|Preuzmi|Λήψη|İndir|Ladda ner|Download|Last ned|Lataa|Laadi alla|Lejupielādēt|Atsisiųsti|ჩამოტვირთვა|Ներբեռնել|Endir|تنزيل|הורדה|دانلود|下载|ダウンロード|다운로드|डाउनलोड|Unduh|Tải xuống|ดาวน์โหลด|Жүктеу'.split('|');
const rtl=['ar','he','fa'];
const lang=()=>langs.includes($('lang')?.value)?$('lang').value:'en',idx=()=>langs.indexOf(lang());
const local=(en,ru,uk)=>({ru,uk}[lang()]||en);
const bar=document.createElement('div');bar.id='dailyDishExports';bar.hidden=true;bar.setAttribute('role','group');
const icons=['<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>','<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-4m-6 8 6 4"/>','<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 15h6m-3-3v6"/>','<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H4v13h4"/>'];
const buttons=['png','share','pdf','copy'].map((action,i)=>{const b=document.createElement('button');b.type='button';b.dataset.action=action;b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[i]+'</svg><span></span>';bar.append(b);return b});
const status=document.createElement('div');status.id='dailyDishExportStatus';status.setAttribute('role','status');status.hidden=true;
root.append(bar,status);
const css=document.createElement('style');css.textContent='#dailyDishExports{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:12px;max-width:540px}#dailyDishExports button{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;min-height:36px;padding:5px 6px;background:#302117;color:#f4ce7b;border:1px solid #d9b66c;border-radius:8px;font:600 12px/1.2 system-ui;cursor:pointer;box-shadow:0 0 6px #efbd6130}#dailyDishExports button svg{flex:0 0 16px}#dailyDishExports button span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#dailyDishExports button:disabled{opacity:.45;cursor:wait}#dailyDishExportStatus{margin-top:6px;font-size:12px;color:#f4ce7b;overflow-wrap:anywhere}@media(max-width:420px){#dailyDishExports{gap:4px}#dailyDishExports button{padding:5px 3px;font-size:11px;gap:3px}}';document.head.append(css);
function snapshot(){if($('dailyDishRecipe')?.hidden)return null;const name=$('dailyDishName')?.textContent?.trim();if(!name||name==='…')return null;return {lang:lang(),title:$('dailyDishTitle').textContent.replace(/^🍽️\s*/u,''),name,meta:$('dailyDishMeta').textContent,ingredientsTitle:$('dailyDishIngredients').textContent,ingredients:[...$('dailyDishList').querySelectorAll('li')].map(x=>x.textContent),prepTitle:prepWords[idx()],prep:$('dailyDishPrep').textContent,src:$('dailyDishArt').querySelector('img')?.src||''};}
function lineWrap(ctx,text,width,locale){const out=[];for(const para of String(text).split('\n')){let line='';const parts=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(locale,{granularity:'word'}).segment(para)].map(x=>x.segment):para.split(/(\s+)/);for(const part of parts){if(ctx.measureText(line+part).width<=width){line+=part;continue}if(line.trim())out.push(line.trim());line='';if(ctx.measureText(part).width<=width){line=part.trimStart();continue}for(const ch of Array.from(part)){if(ctx.measureText(line+ch).width>width&&line){out.push(line);line=''}line+=ch}}if(line.trim())out.push(line.trim())}return out.length?out:['']}
const font='system-ui, Arial, sans-serif';
function renderCard(s,img){
const W=1080,M=70,TW=W-2*M;const canvas=document.createElement('canvas');canvas.width=W;const measure=canvas.getContext('2d');const blocks=[];
function block(text,size,color,bold,gap){measure.font=(bold?'700 ':'400 ')+size+'px '+font;const lines=lineWrap(measure,text,TW,s.lang);blocks.push({lines,size,color,bold,gap,lh:Math.ceil(size*1.38)});}
block(s.title,30,'#edc984',true,16);block(s.name,44,'#fff1db',true,12);block(s.meta,27,'#e7cba0',false,26);
const head=blocks.reduce((a,b)=>a+b.lines.length*b.lh+b.gap,0),photoH=img?540:0;
const split=blocks.length;block(s.ingredientsTitle,32,'#edc984',true,12);for(const x of s.ingredients)block('• '+x,29,'#fff1db',false,5);block(s.prepTitle,32,'#edc984',true,10);block(s.prep,30,'#fff1db',false,22);
const body=blocks.slice(split).reduce((a,b)=>a+b.lines.length*b.lh+b.gap,0);const H=70+head+photoH+(photoH?34:0)+body+285;canvas.height=H;const ctx=canvas.getContext('2d');const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#39271b');bg.addColorStop(1,'#130e0b');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.strokeStyle='#e5bc72';ctx.lineWidth=4;ctx.strokeRect(22,22,W-44,H-44);ctx.strokeStyle='#8e6c3b';ctx.lineWidth=1;ctx.strokeRect(33,33,W-66,H-66);
const right=rtl.includes(s.lang);ctx.direction=right?'rtl':'ltr';ctx.textAlign=right?'right':'left';ctx.textBaseline='top';let y=70;
function drawBlock(b){ctx.font=(b.bold?'700 ':'400 ')+b.size+'px '+font;ctx.fillStyle=b.color;for(const l of b.lines){ctx.fillText(l,right?W-M:M,y);y+=b.lh}y+=b.gap}
blocks.slice(0,split).forEach(drawBlock);
if(img){const scale=Math.max(TW/img.naturalWidth,photoH/img.naturalHeight),dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;ctx.save();ctx.beginPath();ctx.rect(M,y,TW,photoH);ctx.clip();ctx.drawImage(img,M+(TW-dw)/2,y+(photoH-dh)/2,dw,dh);ctx.restore();ctx.strokeStyle='#d9b66c';ctx.lineWidth=2;ctx.strokeRect(M,y,TW,photoH);y+=photoH+34;}
blocks.slice(split).forEach(drawBlock);
const fy=H-244;ctx.strokeStyle='#b38d52';ctx.beginPath();ctx.moveTo(M,fy-19);ctx.lineTo(W-M,fy-19);ctx.stroke();
ctx.direction='ltr';ctx.textAlign='left';ctx.font='700 40px '+font;ctx.fillStyle='#f4ce7b';ctx.fillText('☀ Light of the Sun',M,fy+21);ctx.font='500 29px '+font;ctx.fillStyle='#fff1db';ctx.fillText('SUNLIGHT CULINARY',M,fy+81);ctx.font='400 19px '+font;ctx.fillText('oleksandryurevych.github.io/sunlight-culinary/',M,fy+132);
const cell=5,qx=W-M-QR.length*cell,qy=fy;ctx.fillStyle='#fff';ctx.fillRect(qx,qy,QR.length*cell,QR.length*cell);ctx.fillStyle='#111';QR.forEach((r,j)=>Array.from(r).forEach((bit,i)=>{if(bit==='1')ctx.fillRect(qx+i*cell,qy+j*cell,cell,cell)}));return canvas;
}
function blobOf(c,type='image/png',quality){return new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error('Canvas export failed')),type,quality))}
async function loadPhoto(src){if(!src)return null;const current=$('dailyDishArt').querySelector('img');if(current?.src===src&&current.complete&&current.naturalWidth)return current;const img=new Image();img.src=src;try{await img.decode();return img.naturalWidth?img:null}catch{return null}}
let cache=null,seq=0;
async function refresh(){const s=snapshot();bar.hidden=!s;const i=idx(),labels=['PNG',shareWords[i],'PDF',copyWords[i]],tips=[downWords[i]+' PNG',shareWords[i],downWords[i]+' PDF',copyWords[i]+' PNG'];bar.setAttribute('aria-label',s?.title||'Recipe');buttons.forEach((b,j)=>{b.querySelector('span').textContent=labels[j];b.title=tips[j];b.setAttribute('aria-label',tips[j])});if(!s){cache=null;return}const key=JSON.stringify(s);if(cache?.key===key)return;const ticket=++seq;const pending=(async()=>{const img=await loadPhoto(s.src);const canvas=renderCard(s,img);const png=await blobOf(canvas);return {s,canvas,png,file:new File([png],'sunlight-recipe.png',{type:'image/png'})}})();cache={key,pending,ready:null};buttons.forEach(b=>b.disabled=true);try{const ready=await pending;if(ticket===seq){cache.ready=ready;buttons.forEach(b=>b.disabled=false)}}catch(e){if(ticket===seq){cache=null;message(local('Export unavailable','Экспорт недоступен','Експорт недоступний'));buttons.forEach(b=>b.disabled=false)}}}
function message(s){status.textContent=s;status.hidden=!s;}
function save(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
function textRecipe(s){return [s.title,s.name,s.meta,'',s.ingredientsTitle,...s.ingredients,'',s.prepTitle,s.prep,'','Light of the Sun · Sunlight Culinary',URL_HOME].join('\n')}
async function pdfOf(canvas){
const jpg=new Uint8Array(await (await blobOf(canvas,'image/jpeg',.92)).arrayBuffer());
const enc=new TextEncoder(),chunks=[],offsets=[0];let length=0;function push(v){const b=typeof v==='string'?enc.encode(v):v;chunks.push(b);length+=b.length}function obj(n,body){offsets[n]=length;push(n+' 0 obj\n');body();push('\nendobj\n')}
const pageW=595.28,pageH=841.89,scale=Math.min((pageW-28)/canvas.width,(pageH-28)/canvas.height),w=canvas.width*scale,h=canvas.height*scale;const draw='q\n'+w.toFixed(3)+' 0 0 '+h.toFixed(3)+' '+((pageW-w)/2).toFixed(3)+' '+((pageH-h)/2).toFixed(3)+' cm\n/Im0 Do\nQ\n';
push('%PDF-1.4\n%Sunlight Culinary\n');obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));obj(3,()=>push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pageW+' '+pageH+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>'));obj(4,()=>{push('<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');push(jpg);push('\nendstream')});obj(5,()=>push('<< /Length '+enc.encode(draw).length+' >>\nstream\n'+draw+'endstream'));const xref=length;push('xref\n0 6\n0000000000 65535 f \n');for(let n=1;n<=5;n++)push(String(offsets[n]).padStart(10,'0')+' 00000 n \n');push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(chunks,{type:'application/pdf'})
}
async function copyText(text){if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return}const a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity='0';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)throw Error('Clipboard unavailable')}
bar.addEventListener('click',async e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;const ready=cache?.ready,s=snapshot();if(!ready||!s||cache.key!==JSON.stringify(s)){refresh();return}const {canvas,png,file}=ready;const action=b.dataset.action;message('');try{
if(action==='png'){save(png,'sunlight-recipe.png');return}
if(action==='pdf'){save(await pdfOf(canvas),'sunlight-recipe.pdf');return}
if(action==='share'){if(navigator.share){if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:s.name});return}await navigator.share({title:s.name,text:textRecipe(s)});return}save(png,'sunlight-recipe.png');message(local('Image saved for sharing','Картинка сохранена для отправки','Картинку збережено для поширення'));return}
if(action==='copy'){if(navigator.clipboard?.write&&typeof ClipboardItem!=='undefined'){try{await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);message(local('Image copied ✓','Картинка скопирована ✓','Картинку скопійовано ✓'));return}catch{}}await copyText(textRecipe(s));message(local('Recipe text copied ✓','Текст рецепта скопирован ✓','Текст рецепта скопійовано ✓'));}
}catch(err){if(err?.name!=='AbortError')message(local('Action unavailable in this browser. Use PNG download.','Действие недоступно в этом браузере. Скачайте PNG.','Дія недоступна в цьому браузері. Завантажте PNG.'))}});
const observer=new MutationObserver(refresh);observer.observe(root.querySelector('.daily-dish-body'),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','src']});document.addEventListener('change',e=>{if(e.target?.id==='lang')queueMicrotask(refresh)});refresh();
})();
