/* Sunlight Culinary – branded local menu export. No external libraries or upload of personal data. */
(()=>{'use strict';
const labels={"png":"Download PNG|Скачать картинкой|Завантажити картинкою|Pobierz PNG|Descarcă PNG|PNG herunterladen|Télécharger PNG|Descargar PNG|Scarica PNG|Descarregar PNG|PNG downloaden|Stáhnout PNG|Stiahnuť PNG|PNG letöltése|Изтегли PNG|Преузми PNG|Preuzmi PNG|Λήψη PNG|PNG indir|Ladda ner PNG|Download PNG|Last ned PNG|Lataa PNG|Laadi PNG alla|Lejupielādēt PNG|Atsisiųsti PNG|PNG ჩამოტვირთვა|Ներբեռնել PNG|PNG yüklə|تنزيل PNG|הורדת PNG|دانلود PNG|下载 PNG|PNGをダウンロード|PNG 다운로드|PNG डाउनलोड करें|Unduh PNG|Tải PNG|ดาวน์โหลด PNG|PNG жүктеу","pdf":"Download PDF|Скачать PDF|Завантажити PDF|Pobierz PDF|Descarcă PDF|PDF herunterladen|Télécharger PDF|Descargar PDF|Scarica PDF|Descarregar PDF|PDF downloaden|Stáhnout PDF|Stiahnuť PDF|PDF letöltése|Изтегли PDF|Преузми PDF|Preuzmi PDF|Λήψη PDF|PDF indir|Ladda ner PDF|Download PDF|Last ned PDF|Lataa PDF|Laadi PDF alla|Lejupielādēt PDF|Atsisiųsti PDF|PDF ჩამოტვირთვა|Ներբեռնել PDF|PDF yüklə|تنزيل PDF|הורדת PDF|دانلود PDF|下载 PDF|PDFをダウンロード|PDF 다운로드|PDF डाउनलोड करें|Unduh PDF|Tải PDF|ดาวน์โหลด PDF|PDF жүктеу","busy":"Preparing file…|Подготовка файла…|Підготовка файлу…|Przygotowywanie pliku…|Se pregătește fișierul…|Datei wird vorbereitet…|Préparation du fichier…|Preparando archivo…|Preparazione del file…|A preparar ficheiro…|Bestand voorbereiden…|Příprava souboru…|Príprava súboru…|Fájl előkészítése…|Подготовка на файла…|Припрема датотеке…|Priprema datoteke…|Προετοιμασία αρχείου…|Dosya hazırlanıyor…|Förbereder fil…|Forbereder fil…|Forbereder fil…|Valmistellaan tiedostoa…|Faili ettevalmistamine…|Faila sagatavošana…|Ruošiamas failas…|ფაილი მზადდება…|Ֆայլը պատրաստվում է…|Fayl hazırlanır…|جارٍ تجهيز الملف…|מכין קובץ…|در حال آماده‌سازی فایل…|正在准备文件…|ファイルを準備中…|파일 준비 중…|फ़ाइल तैयार हो रही है…|Menyiapkan berkas…|Đang chuẩn bị tệp…|กำลังเตรียมไฟล์…|Файл дайындалуда…","ready":"File ready|Файл готов|Файл готовий|Plik gotowy|Fișier gata|Datei bereit|Fichier prêt|Archivo listo|File pronto|Ficheiro pronto|Bestand gereed|Soubor připraven|Súbor pripravený|A fájl kész|Файлът е готов|Датотека је спремна|Datoteka je spremna|Το αρχείο είναι έτοιμο|Dosya hazır|Filen är klar|Filen er klar|Filen er klar|Tiedosto valmis|Fail valmis|Fails gatavs|Failas paruoštas|ფაილი მზადაა|Ֆայլը պատրաստ է|Fayl hazırdır|الملف جاهز|הקובץ מוכן|فایل آماده است|文件已准备好|ファイルの準備完了|파일 준비 완료|फ़ाइल तैयार है|Berkas siap|Tệp đã sẵn sàng|ไฟล์พร้อมแล้ว|Файл дайын","error":"Could not create file|Не удалось создать файл|Не вдалося створити файл|Nie udało się utworzyć pliku|Fișierul nu a putut fi creat|Datei konnte nicht erstellt werden|Impossible de créer le fichier|No se pudo crear el archivo|Impossibile creare il file|Não foi possível criar o ficheiro|Bestand maken mislukt|Soubor se nepodařilo vytvořit|Súbor sa nepodarilo vytvoriť|Nem sikerült létrehozni a fájlt|Файлът не можа да бъде създаден|Датотека није креирана|Datoteka nije izrađena|Αδυναμία δημιουργίας αρχείου|Dosya oluşturulamadı|Filen kunde inte skapas|Filen kunne ikke oprettes|Filen kunne ikke opprettes|Tiedostoa ei voitu luoda|Faili ei õnnestunud luua|Neizdevās izveidot failu|Nepavyko sukurti failo|ფაილის შექმნა ვერ მოხერხდა|Չհաջողվեց ստեղծել ֆայլը|Fayl yaradıla bilmədi|تعذر إنشاء الملف|יצירת הקובץ נכשלה|ایجاد فایل ممکن نشد|无法创建文件|ファイルを作成できませんでした|파일을 만들 수 없습니다|फ़ाइल नहीं बन सकी|Gagal membuat berkas|Không thể tạo tệp|ไม่สามารถสร้างไฟล์ได้|Файл жасау мүмкін болмады"},qr=["000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000","000011111110011100110011001001101011111110000","000010000010110011100011000010100010000010000","000010111010100000100001110100011010111010000","000010111010101110001101111111011010111010000","000010111010011111001011100101101010111010000","000010000010010100010010000000100010000010000","000011111110101010101010101010101011111110000","000000000000111010101001100110111000000000000","000010000010110001000011101011100110011100000","000010101100110101000100110110010101110100000","000011111111110110000100101011011101000110000","000011011001011100111000000110000100010010000","000001001111100111101011100110011011010010000","000000100101101111111111000100111001010000000","000010000010101000111100011000011011110010000","000010110001001001101111101010101001011010000","000001110111011000101000001101110110101110000","000000011101101111100110100101011101000100000","000010000111001001010000100101110001000010000","000000010000000001000001101000101011110010000","000001001110100011010101001001110110101000000","000000110100110101010001011101010000101100000","000001111111011100010010111010111001110110000","000011011101111000001000101100010111110010000","000011010010100011101111000110011111000100000","000010001100001110001000010100011001010000000","000010101011111011000110110010111111000110000","000010001100111110110000100100000110011100000","000010011111110100100100101101101111111110000","000000000000110000011101111100111000100000000","000011111110000011011001110101101010100010000","000010000010010101011110000000111000100100000","000010111010011010101001010011111111101110000","000010111010011101001010001100110110010010000","000010111010001110111001011011011000010110000","000010000010011011000001100100001100110010000","000011111110111110111000100010001001010010000","000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000"];
const locales='en ru uk pl ro de fr es it pt nl cs sk hu bg sr hr el tr sv da nb fi et lv lt ka hy az ar he fa zh ja ko hi id vi th kk'.split(' ');
const url='https://oleksandryurevych.github.io/sunlight-culinary/meal-planner.html';
const $=id=>document.getElementById(id),lang=$('lang'),png=$('downloadImage'),pdf=$('downloadPdf'),status=$('menuStatus');
if(!lang||!png||!pdf||!status)return;
const tr=k=>labels[k].split('|')[Math.max(0,locales.indexOf(lang.value))];
let busy=false;
const quick=$('quickResult');
function sync(){
 png.textContent='🖼️ '+tr('png');pdf.textContent='📄 '+tr('pdf');png.disabled=pdf.disabled=busy;
 for(const [id,source,icon] of [['quickCopy','copyMenu','📋 '],['quickPrint','printMenu','🖨️ '],['quickPng','downloadImage',''],['quickPdf','downloadPdf','']]){
  const el=$(id);if(el){el.textContent=icon+$(source).textContent;el.disabled=busy;}
 }
}
lang.addEventListener('change',sync);sync();
const W=900,H=1273,M=50,BOTTOM=1195;
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const clean=x=>(x?.textContent||'').trim();
function snapshot(kind='menu'){
 if(kind==='dish')return snapshotDish();
 const root=$('plan');if(!root||$('summary').hidden||!root.children.length)throw Error('No menu');
 const stats=[...$('summary').querySelectorAll('.stat')].map(e=>[clean(e.querySelector('small')),clean(e.querySelector('strong'))].join(': '));
 const notes=[...$('summary').querySelectorAll(':scope > small')].map(clean).filter(Boolean);
 const days=[...root.children].map(day=>({heading:clean(day.querySelector('h2')),meta:[clean(day.querySelector(':scope > p')),clean(day.querySelector(':scope > small'))].filter(Boolean),meals:[...day.querySelectorAll('.day-grid > article')].map(card=>({heading:clean(card.querySelector('h3')),name:clean(card.querySelector('h4')),meta:[clean(card.querySelector('.macros')),clean(card.querySelector(':scope > small'))].filter(Boolean),items:[...card.querySelectorAll('ul li')].map(clean),recipeTitle:clean(card.querySelector('details summary')),recipe:clean(card.querySelector('details p')),image:card.querySelector('img')?.currentSrc||card.querySelector('img')?.src||''}))}));
 const shopping=[...$('shopping').querySelectorAll('label')].map(clean);
 return {lang:lang.value,title:clean(document.querySelector('main h1'))||'Meal planner',stats,notes,days,shopping,shoppingTitle:clean($('shoppingPanel').querySelector('h2')),shoppingNote:clean($('shoppingPanel').querySelector('p small'))};
}
function snapshotDish(){
 if(!quick||quick.hidden||!quick.querySelector('h3'))throw Error('No dish');
 const mode=$('quickHigh').getAttribute('aria-pressed')==='true'?'quickHigh':'quickLow';
 const title=clean($(mode).querySelector('span'))||clean(document.querySelector('main h1'));
 const image=quick.querySelector('img');
 const meal={heading:clean(quick.querySelector('.quick-energy')),name:clean(quick.querySelector('h3')),meta:[...quick.querySelectorAll(':scope > .macros')].map(clean),items:[...quick.querySelectorAll(':scope > ul li')].map(clean),recipeTitle:clean(quick.querySelector(':scope > h4')),recipe:clean(quick.querySelector(':scope > h4 + p')),image:image?.currentSrc||image?.src||''};
 return {kind:'dish',lang:lang.value,title,stats:[],notes:[...quick.querySelectorAll(':scope > small')].map(clean).filter(Boolean),days:[{heading:'',meta:[],meals:[meal]}],shopping:[],shoppingTitle:'',shoppingNote:''};
}
function drawQR(ctx,x,y){ctx.fillStyle='#fff';ctx.fillRect(x,y,135,135);ctx.fillStyle='#1b1b1b';qr.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1')ctx.fillRect(x+i*3,y+j*3,3,3)});}
function wrap(ctx,value,width){const out=[];for(const paragraph of String(value).split('\n')){let line='';let words=paragraph.match(/\S+\s*/gu)||[''];for(let w of words){if(ctx.measureText(line+w).width<=width){line+=w;continue}if(line.trim())out.push(line.trim());line='';if(ctx.measureText(w).width<=width){line=w;continue}for(const char of Array.from(w)){if(line&&ctx.measureText(line+char).width>width){out.push(line.trim());line=''}line+=char}}if(line.trim()||!out.length)out.push(line.trim())}return out}
async function render(data){
 if(document.fonts?.ready)await document.fonts.ready.catch(()=>{});
 const pages=[];let c,ctx,y;
 const rtl=['ar','he','fa'].includes(data.lang);
 const font=(size,bold=false)=>{ctx.font=(bold?'bold ':'')+size+'px system-ui, Arial, sans-serif';ctx.direction=rtl?'rtl':'ltr';ctx.textAlign=rtl?'right':'left';ctx.textBaseline='top'};
 function page(){c=canvas(W,H);ctx=c.getContext('2d');pages.push(c);ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#bd964b';ctx.lineWidth=3;ctx.strokeRect(18,18,W-36,H-36);
 ctx.fillStyle='#322417';ctx.fillRect(22,22,W-44,153);drawQR(ctx,W-185,31);font(32,true);ctx.direction='ltr';ctx.textAlign='left';ctx.fillStyle='#f5d48e';ctx.fillText('Sunlight Culinary',M,43);font(24,true);ctx.fillStyle='#fff8e7';let lines=wrap(ctx,data.title,605);lines.slice(0,2).forEach((s,i)=>ctx.fillText(s,rtl?650:M,87+i*28));font(16);ctx.direction='ltr';ctx.textAlign='left';ctx.fillStyle='#e5d4b7';ctx.fillText(new Intl.DateTimeFormat(data.lang,{dateStyle:'medium'}).format(new Date()),M,143);y=195;}
 function ensure(n){if(!ctx||y+n>BOTTOM)page()}
 function block(value,{size=22,bold=false,color='#332719',indent=0,gap=7,shade=false}={}){if(!value)return;ensure(size+gap+6);font(size,bold);const lines=wrap(ctx,value,W-2*M-indent);for(const line of lines){ensure(size+7);font(size,bold);if(shade){ctx.fillStyle='#f1e5ce';ctx.fillRect(M-7,y-3,W-2*M+14,size+9)}ctx.fillStyle=color;ctx.fillText(line,rtl?W-M-indent:M+indent,y);y+=size+6}y+=gap}
 function rule(){ensure(16);ctx.strokeStyle='#d9bf91';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(M,y+3);ctx.lineTo(W-M,y+3);ctx.stroke();y+=16}
 function loadImage(src){return new Promise(resolve=>{if(!src){resolve(null);return}let done=false;const img=new Image();const finish=v=>{if(done)return;done=true;clearTimeout(timer);resolve(v)};const timer=setTimeout(()=>finish(null),2500);img.onload=()=>finish(img);img.onerror=()=>finish(null);img.src=src;})}
 page();
 // Load only the generated menu's own same-origin illustrations.
 const images=await Promise.all(data.days.flatMap(d=>d.meals).map(m=>{try{const u=new URL(m.image,location.href);return m.image&&(u.origin===location.origin||/^data:image\/(?:svg\+xml|png|jpeg|webp)[;,]/i.test(m.image))?loadImage(u.href):Promise.resolve(null)}catch{return Promise.resolve(null)}}));
 let idx=0;
 data.stats.forEach(s=>block(s,{size:24,bold:true,color:'#79541b',gap:5}));
 if(data.kind!=='dish'){data.notes.forEach(s=>block(s,{size:16,color:'#685d4c',gap:4}));rule();}
 for(const day of data.days){ensure(145);block(day.heading,{size:29,bold:true,color:'#78501b',shade:true});day.meta.forEach(s=>block(s,{size:19,gap:3}));
  for(const meal of day.meals){const img=images[idx++];ensure(img?320:155);block(meal.heading,{size:23,bold:true,color:'#805a24'});block(meal.name,{size:24,bold:true});if(img){ensure(196);const iw=data.kind==='dish'?440:250,ih=data.kind==='dish'?240:180;const ratio=Math.min(iw/img.width,ih/img.height);const dw=img.width*ratio,dh=img.height*ratio;ctx.drawImage(img,rtl?W-M-dw:M,y,dw,dh);y+=dh+10}
   meal.meta.forEach(s=>block(s,{size:18,gap:3}));meal.items.forEach(s=>block('• '+s,{size:19,indent:12,gap:2}));if(meal.recipe){block(meal.recipeTitle,{size:18,bold:true,gap:2});block(meal.recipe,{size:19,gap:6})}rule();
  }
 }
 if(data.kind==='dish')data.notes.forEach(s=>block(s,{size:16,color:'#685d4c',gap:4}));
 if(data.shopping.length){ensure(120);block(data.shoppingTitle,{size:29,bold:true,color:'#78501b',shade:true});data.shopping.forEach(s=>block('• '+s,{size:19,indent:12,gap:2}));block(data.shoppingNote,{size:16,color:'#685d4c'});}
 pages.forEach((p,i)=>{const g=p.getContext('2d');g.fillStyle='#d9bf91';g.fillRect(M,1210,W-2*M,1);g.font='14px system-ui,Arial,sans-serif';g.direction='ltr';g.textAlign='left';g.textBaseline='top';g.fillStyle='#66543b';g.fillText(url,M,1223);g.textAlign='right';g.fillText((i+1)+' / '+pages.length,W-M,1241);});
 return pages;
}
const toBlob=(c,type,quality)=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('Canvas export failed')),type,quality));
async function pngBlob(pages){const scale=Math.min(1,14000/(H*pages.length),Math.sqrt(12000000/(W*H*pages.length)));const w=Math.max(1,Math.floor(W*scale)),h=Math.max(1,Math.floor(H*scale));const out=canvas(w,h*pages.length),g=out.getContext('2d');pages.forEach((p,i)=>g.drawImage(p,0,i*h,w,h));return toBlob(out,'image/png')}
async function pdfBlob(pages){
 const enc=new TextEncoder(),parts=[],offsets=[0];let length=0;const add=v=>{const a=typeof v==='string'?enc.encode(v):v;parts.push(a);length+=a.byteLength};const obj=(id,body)=>{offsets[id]=length;add(id+' 0 obj\n');add(body);add('\nendobj\n')};
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>');
 for(let i=0;i<pages.length;i++){const p=pages[i],id=3+3*i;const jpg=new Uint8Array(await (await toBlob(p,'image/jpeg',.9)).arrayBuffer());const stream='q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');offsets[id+1]=length;add((id+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+p.width+' /Height '+p.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');add(jpg);add('\nendstream\nendobj\n');obj(id+2,'<< /Length '+enc.encode(stream).length+' >>\nstream\n'+stream+'endstream');}
 const start=length;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});
}
function brandStrip(host){
 if(!host||host.querySelector('.sunlight-share-brand'))return;
 const wrap=document.createElement('div');wrap.className='sunlight-share-brand';
 const words=document.createElement('div'),strong=document.createElement('strong'),link=document.createElement('a');
 strong.textContent='☀ Sunlight Culinary';link.href=url;link.textContent=url;link.target='_blank';link.rel='noopener';words.append(strong,link);
 const qrCanvas=canvas(135,135);drawQR(qrCanvas.getContext('2d'),0,0);qrCanvas.setAttribute('role','img');qrCanvas.setAttribute('aria-label','Sunlight Culinary QR');
 wrap.append(words,qrCanvas);host.append(wrap);
}
function mountQuick(){
 if(!quick||quick.hidden||!quick.querySelector('h3'))return;
 if(!quick.querySelector('#quickCopy')){
  const actions=document.createElement('div');actions.className='menu-actions quick-share-actions';
  for(const id of ['quickCopy','quickPrint','quickPng','quickPdf']){const b=document.createElement('button');b.type='button';b.id=id;actions.append(b)}
  const state=document.createElement('span');state.id='quickShareStatus';state.setAttribute('role','status');actions.append(state);quick.append(actions);
  $('quickCopy').addEventListener('click',()=>copy('dish'));
  $('quickPrint').addEventListener('click',()=>download('print','dish'));
  $('quickPng').addEventListener('click',()=>download('png','dish'));
  $('quickPdf').addEventListener('click',()=>download('pdf','dish'));
 }
 brandStrip(quick);sync();
}
const summary=$('summary');brandStrip(summary);
if(quick){new MutationObserver(mountQuick).observe(quick,{childList:true,attributes:true,attributeFilter:['hidden']});mountQuick();}
function report(kind,key){const el=kind==='dish'?$('quickShareStatus'):status;if(el)el.textContent=tr(key)}
function copiedText(data){
 const lines=['☀ Sunlight Culinary',data.title,...data.stats,...data.notes];
 for(const day of data.days){lines.push('',day.heading,...day.meta);for(const meal of day.meals)lines.push('',meal.name,meal.heading,...meal.meta,...meal.items,meal.recipeTitle,meal.recipe)}
 if(data.shopping.length)lines.push('',data.shoppingTitle,...data.shopping,data.shoppingNote);
 lines.push('',url);return lines.filter(v=>v!==undefined&&v!==null).join('\n');
}
async function copy(kind){try{const value=copiedText(snapshot(kind));if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value)}else{const t=document.createElement('textarea');t.value=value;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('Copy unavailable')}report(kind,'ready')}catch(e){console.error(e);report(kind,'error')}}
async function printPages(pages){
 const previous=$('sunlight-print-export');previous?.remove();
 const root=document.createElement('div');root.id='sunlight-print-export';
 const imgs=pages.map(p=>{const img=document.createElement('img');img.src=p.toDataURL('image/png');img.alt='Sunlight Culinary';root.append(img);return img});
 document.body.append(root);
 try{await Promise.all(imgs.map(img=>img.decode?img.decode():Promise.resolve()));document.body.classList.add('sunlight-printing');const cleanup=()=>{document.body.classList.remove('sunlight-printing');root.remove()};window.addEventListener('afterprint',cleanup,{once:true});window.print();}catch(e){root.remove();document.body.classList.remove('sunlight-printing');throw e}
}
async function download(type,kind='menu'){
 if(busy)return;busy=true;sync();report(kind,'busy');let pages=[];
 try{
  const data=snapshot(kind);pages=await render(data);
  if(type==='print'){await printPages(pages);report(kind,'ready');return}
  const blob=type==='png'?await pngBlob(pages):await pdfBlob(pages),href=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=href;a.download='Sunlight-Culinary-'+kind+'-'+new Date().toISOString().slice(0,10)+'.'+type;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);report(kind,'ready')
 }catch(e){console.error('Sunlight export:',e);report(kind,'error')}finally{pages.forEach(p=>{p.width=1;p.height=1});busy=false;sync()}
}
png.addEventListener('click',()=>download('png'));pdf.addEventListener('click',()=>download('pdf'));
$('copyMenu').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();copy('menu')},true);
$('printMenu').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();download('print')},true);
})();