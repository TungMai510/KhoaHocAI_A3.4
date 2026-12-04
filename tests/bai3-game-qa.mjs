import fs from 'node:fs/promises';

// Bài 3 · "Sóc và Phòng thiết kế ý tưởng AI" (luồng Đợt 6: Bảng ghép ý tưởng, Phần A/B/C).
// Run with HTTP 8340 and a separate Chrome CDP session on 9340. Run suites one at a time: they share one Chrome tab.
//
// Đợt 6 bỏ các kiểm tra của luồng cũ không còn tồn tại (xem bai-3/README.md, mục "Test"):
//   5 điểm chạm và yêu cầu 3/5 nơi · Màn 1 xáo trộn cho 5 tình huống · deck 4 bộ thẻ, khay 1/2, kéo thả, phím 1/2 ·
//   hiệu ứng bay vào khay, title/aria-label thẻ trong khay, phản hồi dưới deck · ô #i0-problem và thẻ câu mở đầu Màn 3 ·
//   form 5 ô của Màn 4 bước 2 (ô bắt buộc "Người sử dụng").
// Kiểm tra tương đương cho luồng mới: A1 ba câu xáo trộn; A2 chạm thẻ (thẻ ✘ không được tính); B0 chọn chỗ trên tranh;
//   khung câu + thẻ gợi ý + tự gõ ở B1–B3 và C2–C3; chặn khi thiếu lời của em / trùng vấn đề; hỏi lại khi dữ liệu không
//   liên quan / có thông tin riêng; bảng ghép sáng lên và đọc "Đã ghép miếng …"; mọi tổ hợp thẻ ghép thành câu tự nhiên.
await fs.mkdir('.preview', {recursive:true});
await fs.mkdir('.preview/bai3-redesign', {recursive:true});
const base='http://127.0.0.1:8340/';
const game='bai-3/phong-y-tuong/index.html';
const tabs=await (await fetch('http://127.0.0.1:9340/json')).json();
const target=tabs.find(t=>t.type==='page'&&t.url.startsWith(base))||tabs.find(t=>t.type==='page');
const socket=new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
let id=0;
const pending=new Map(),errors=[],reports=[];
socket.onmessage=({data})=>{
  const m=JSON.parse(data);
  if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}
  else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+' '+(m.params.exceptionDetails.exception?.description||''));
  else if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')errors.push(m.params.entry.text+' '+(m.params.entry.url||''));
};
function c(method,params={}){return new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}));});}
async function e(expression){if(process.env.QA_VERBOSE)console.log('eval',expression.slice(0,120));const r=await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
async function check(condition,message){if(!await e(`(async()=>(${condition}))()`))throw Error(message);reports.push(message);if(process.env.QA_VERBOSE)console.log('ok',message);}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(expression){for(let i=0;i<100;i++){try{if(await e(expression))return;}catch{}await pause(50);}throw Error('Timeout: '+expression);}
async function nav(path){await c('Page.navigate',{url:base+path});await until(`document.readyState==='complete'&&location.href.startsWith(${JSON.stringify(base+path)})`);await pause(80);}
async function click(selector){await check(`(()=>{const b=document.querySelector(${JSON.stringify(selector)});return !!b&&!!b.getClientRects().length&&!b.disabled;})()`,'Can operate '+selector);await e(`document.querySelector(${JSON.stringify(selector)}).click()`);await pause(50);}
async function fill(selector,value){await e(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});el.focus();el.value=${JSON.stringify(value)};el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));})()`);}
const keyInfo={Enter:{code:'Enter',text:'\r',vk:13},Tab:{code:'Tab',vk:9},' ':{code:'Space',text:' ',vk:32}};
async function press(key){const k=keyInfo[key];await c('Input.dispatchKeyEvent',{type:k.text?'keyDown':'rawKeyDown',key,code:k.code,text:k.text,unmodifiedText:k.text,windowsVirtualKeyCode:k.vk});await c('Input.dispatchKeyEvent',{type:'keyUp',key,code:k.code,windowsVirtualKeyCode:k.vk});await pause(50);}
async function keyboardActivate(selector,key='Enter'){await e(`document.querySelector(${JSON.stringify(selector)}).focus()`);await press(key);}
async function screenshot(name){await pause(650);const r=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await fs.writeFile('.preview/'+name+'.png',Buffer.from(r.data,'base64'));}
async function clipboardDenied(){await e(`Object.defineProperty(navigator.clipboard,'writeText',{configurable:true,value:async()=>{throw new Error('Denied for QA')}})`);}
async function clipboardRestore(){await e('delete navigator.clipboard.writeText');}
async function noOverflow(label){await check('document.documentElement.scrollWidth<=innerWidth',`${label}: page has no horizontal overflow`);}
async function contrastOK(label,selector,min=4.5){await check(`(()=>{const lum=c=>{const [r,g,b]=c.match(/[0-9.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};const el=document.querySelector(${JSON.stringify(selector)});const a=lum(getComputedStyle(el).color),b=lum(getComputedStyle(document.body).backgroundColor);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=${min};})()`,`${label}: ${selector} contrast ≥ ${min}:1 on the scene background`);}
// Motion preference is set explicitly: the QA machine may report reduced motion.
const media=(type='',reduce=false)=>c('Emulation.setEmulatedMedia',{media:type,features:[{name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]});
// Đếm tiếng hiển thị ở trạng thái mở cảnh: cảnh đang hiện + bong bóng lời Sóc. Không đếm chữ học sinh nhập,
// bảng ghép (giống thanh tiến độ), phần phiếu ở Hồ sơ, "Xem thêm" đang thu gọn, chữ chỉ cho trình đọc màn hình, hình trang trí.
const WORDS_FN=`(()=>{const skip='textarea,input,.sr,[data-nocount],[aria-hidden="true"]:not(.face),svg,#profile-cards,#board,#l4-pick,.opt.flipped .front,.opt:not(.flipped) .back';
const roots=[document.querySelector('.view:not([hidden])'),document.querySelector('#soc-say')];const out=[];
for(const root of roots){if(!root)continue;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode()){const t=w.currentNode,p=t.parentElement;if(!p||p.closest(skip)||!p.getClientRects().length)continue;const cd=p.closest('details:not([open])');if(cd&&!p.closest('summary'))continue;if(getComputedStyle(p).visibility==='hidden')continue;for(const tok of t.textContent.split(/\\s+/))if(/[\\p{L}\\p{N}]/u.test(tok))out.push(tok);}}
return JSON.stringify({n:out.length,text:out.join(' ')});})()`;
// Cảnh tương ứng của luồng Đợt 5 (cùng hàm đếm, 1366×900) để so sánh.
const WORDS_DOT5={'Màn chào':39,'A1 · Ai gặp khó?':45,'A2 · Máy xem gì?':41,'A4 · Thử thách thêm':44,'B0 · Chọn chỗ':43,'C4 · Người dùng hỏi':43,'Hồ sơ (Q5)':40,'Hồ sơ (Q5 + Q6)':45};
const SCENES=['Màn chào','A1 · Ai gặp khó?','A2 · Máy xem gì?','A3 · Máy giúp gì?','A4 · Thử thách thêm','B0 · Chọn chỗ','B0 · Ý tưởng 2','B1 · Ý tưởng 2','B1 · Đồ thất lạc','B2 · Đồ thất lạc','B3 · Đồ thất lạc','B1 · Kệ sách','B2 · Kệ sách','B3 · Kệ sách','B1 · Bạn Y Linh','B2 · Bạn Y Linh','B3 · Bạn Y Linh','B1 · Em tự nghĩ','B2 · Em tự nghĩ','B3 · Em tự nghĩ','B4 · Đọc lại','Hồ sơ (Q5)','C1 · Ý nào?','C2 · Ai dùng?','C3 · Dùng thế nào?','C4 · Người dùng hỏi','Hồ sơ (Q5 + Q6)'];
const sceneWords={};
async function wordsOK(scene){const r=JSON.parse(await e(WORDS_FN));sceneWords[scene]=r.n;if(r.n>50)throw Error(scene+': '+r.n+' tiếng > 50 | '+r.text);reports.push(scene+': '+r.n+' tiếng hiển thị (≤ 50)');}
const bubbleInView=`(()=>{const b=document.querySelector('#soc-say');if(!b.textContent.trim())return true;const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth;})()`;
const visible=selector=>`(()=>{const el=document.querySelector(${JSON.stringify(selector)});return !!el&&!el.hidden&&!!el.getClientRects().length;})()`;
// Học sinh thấy/nghe "miếng ghép", không thấy chữ "ô" (trừ "ô tô"): chữ hiển thị và nhãn aria của trang.
const NO_O=`(()=>{const re=/(^|[^\\p{L}])[ôÔ](?! tô)(?=[^\\p{L}]|$)/u;const texts=[document.body.innerText,...[...document.querySelectorAll('[aria-label],[title],[placeholder]')].map(n=>(n.getAttribute('aria-label')||'')+' '+(n.getAttribute('title')||'')+' '+(n.getAttribute('placeholder')||'')),document.querySelector('#board-live')?.textContent||''];return !texts.some(t=>re.test(t));})()`;
const HARD_WORDS=['giải pháp','thu hẹp','kí hiệu','nhan đề','người sử dụng','phổ thông','vấn đề','kết quả','hỗ trợ'];
const PAGE_TEXTS=`[document.body.innerText,...[...document.querySelectorAll('[aria-label],[title],[placeholder]')].map(n=>(n.getAttribute('aria-label')||'')+' '+(n.getAttribute('title')||'')+' '+(n.getAttribute('placeholder')||'')),document.querySelector('#board-live')?.textContent||''].join(' ').toLowerCase()`;
const NO_HARD=`(()=>{const t=${PAGE_TEXTS};return ${JSON.stringify(HARD_WORDS)}.filter(w=>t.includes(w));})()`;
async function noO(label){await check(NO_O,label+': pupils see “miếng ghép”, never “ô”');const found=await e(NO_HARD);if(found.length)throw Error(label+': hard words on screen: '+found.join(', '));reports.push(label+': no hard words ('+HARD_WORDS.join(', ')+')');}
const NO_DATA_WORD=`(()=>{const t=[document.body.innerText,...[...document.querySelectorAll('[aria-label],[title],[placeholder]')].filter(n=>n.getClientRects().length).map(n=>(n.getAttribute('aria-label')||'')+' '+(n.getAttribute('title')||'')+' '+(n.getAttribute('placeholder')||''))].join(' ').toLowerCase();return !t.includes('dữ liệu');})()`;
const slotText=key=>`(document.querySelector('#board [data-slot="${key}"] .slot-text')?.textContent||'')`;
const slotFilled=key=>`!!document.querySelector('#board [data-slot="${key}"].filled')`;
async function startGame(){await until(visible('#intro'));await click('#start');await until(visible('#a1'));}
async function freshGame(){await nav(game);await e(`localStorage.removeItem('ai4.bai3game.v1');localStorage.removeItem('ai4.idea.v1')`);await nav(game);await until(visible('#intro'));}

// Answers come from data.js, the single content source.
const idxA1=kind=>e(`String(PHONG_Y_TUONG_DATA.partA.a1.choices.findIndex(c=>${kind?`c.kind===${JSON.stringify(kind)}`:'c.correct'}))`);
const idxA3=()=>e(`String(PHONG_Y_TUONG_DATA.partA.a3.choices.findIndex(c=>c.correct))`);
async function playA(trap='skip'){
  await click(`[data-a1="${await idxA1()}"]`);await click('#a1-next');
  for(const id of await e(`PHONG_Y_TUONG_DATA.partA.a2.cards.filter(c=>c.fit).map(c=>c.id)`))await click(`[data-a2="${id}"]`);
  await click('#a2-next');await click(`[data-a3="${await idxA3()}"]`);await click('#a3-next');
  if(trap==='skip')await click('#a4-skip');else{await click(`[data-trap="${trap}"]`);await click('#a4-next');}
  await until(visible('#b0'));
}
// Một chỗ trống: số = chạm thẻ gợi ý thứ n, chữ = tự gõ.
async function setBlank(key,v){if(typeof v==='number'){await e(`document.querySelector('#blank-${key}').focus()`);await click(`[data-chip-for="${key}"][data-chip="${v}"]`);}else await fill('#blank-'+key,v);}
async function nextOf(scene){await click(`#${scene}-next`);if(await e(visible('#b-nudge')))await click('#b-keep');}
async function buildIdea(place,{who,hard,data,support}){
  await click(`[data-place="${place}"]`);await until(visible('#b1'));
  await setBlank('who',who);await setBlank('hard',hard);await nextOf('b1');await until(visible('#b2'));
  await setBlank('data',data);await nextOf('b2');await until(visible('#b3'));
  await setBlank('support',support);await nextOf('b3');await until(visible('#b4'));
  await click('#b4-done');
}
async function playCore(){
  if(await e(visible('#intro')))await click('#start');
  await playA();
  await buildIdea('do',{who:0,hard:'xếp đồ thất lạc rất lâu',data:0,support:0});
  await buildIdea('sach',{who:0,hard:1,data:0,support:'gợi ý ngăn sách cho bạn'});
  await until(visible('#profile-view'));
}

try {
await c('Page.enable');await c('Runtime.enable');await c('Log.enable');await c('Network.enable');await c('Network.setCacheDisabled',{cacheDisabled:true});await c('Page.bringToFront');await c('Emulation.setFocusEmulationEnabled',{enabled:true});await c('Browser.grantPermissions',{origin:base,permissions:['clipboardReadWrite','clipboardSanitizedWrite']});
await media();

for(const [label,width,height] of [['desktop',1366,900],['mobile',390,844]]){
  const desk=label==='desktop';
  await c('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:!desk});
  // Catalog and old Lesson 3 page link to the game without changing their first links.
  await nav('khoa_hoc.html');
  await check(`(()=>{const card=document.querySelector('[data-lesson="3"]');const btns=[...card.querySelectorAll('a.btn')];return btns.length===2&&btns[0].getAttribute('href')==='bai-3/phong-y-tuong/index.html'&&btns[0].textContent==='Chơi Phòng thiết kế ý tưởng →'&&!btns[0].classList.contains('secondary')&&btns[1].getAttribute('href')==='bai3_y_tuong.html'&&btns[1].classList.contains('secondary')&&btns[1].textContent.includes('Hoạt động thay thế')&&card.querySelector('p').textContent==='Ai gặp khó? AI học từ gì? AI giúp gì? Ghép 2 ý tưởng của em.';})()`,label+': catalog card: main button opens the game, secondary button the alternative activity, description matches the lesson');
  await check(`(async()=>{const buf=await (await fetch('/bai-3/index.html',{cache:'no-store'})).arrayBuffer();let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(buf);}catch{return false;}const d=new DOMParser().parseFromString(t,'text/html');return /<meta charset="utf-8">/i.test(t)&&d.title==='Em thiết kế trợ lý AI cho lớp mình'&&!/[a-zà-ỹ]\\?[a-zà-ỹ ]/i.test(d.title+d.body.textContent)&&d.querySelector('#hoc-lieu').getAttribute('href')==='phong-y-tuong/index.html'&&d.querySelector('a[href="../bai3_y_tuong.html"]').textContent.includes('Hoạt động thay thế');})()`,label+': bai-3/index.html is valid UTF-8 (title “Em thiết kế trợ lý AI cho lớp mình”), opens the game, links the alternative activity');
  await c('Page.navigate',{url:base+'bai-3/?lop=4a#h1'});
  await until(`location.pathname.endsWith('/bai-3/phong-y-tuong/index.html')&&location.search==='?lop=4a'&&location.hash==='#h1'&&!!document.querySelector('#part-a')`);reports.push(label+': bai-3/ keeps its URL and now opens the game (query and hash kept)');
  await nav('khoa_hoc.html');
  await click('[data-lesson="3"] a[href="bai-3/phong-y-tuong/index.html"]');
  await until(`location.pathname.endsWith('/bai-3/phong-y-tuong/index.html')&&!!document.querySelector('#part-a')`);
  await nav('bai3_y_tuong.html');await check(`!!document.querySelector('a[href="bai-3/phong-y-tuong/index.html"]')&&!!document.querySelector('#q5-next')`,label+': old Lesson 3 page links to the game and keeps its flow');

  /* ---------- Màn chào: đích đến + bảng 3 miếng trống ---------- */
  await freshGame();
  if(desk)await wordsOK('Màn chào');
  await check(`document.querySelectorAll('#intro button:not(.speak),#intro a').length===1&&document.querySelector('#intro #start').textContent.includes('Bắt đầu')&&document.querySelector('#intro-title em').textContent.replace(/ /g,' ')==='nhà thiết kế'&&document.querySelector('#intro-title').textContent.replace(/ /g,' ').startsWith('Hôm nay em là')&&!!document.querySelector('.soc .soc-art')`,label+': welcome says “Hôm nay em là nhà thiết kế”, one start button, Sóc');
  await check(`document.querySelector('#intro-lead').textContent==='Máy giống một bạn mới: phải cho xem ví dụ mới biết làm. Ý tưởng của em có 3 miếng ghép.'&&document.querySelector('#intro-goal').textContent==='Em sẽ ghép 2 ý tưởng của riêng em.'&&!document.querySelector('#intro .fine')`,label+': welcome: “Máy giống một bạn mới…”, 3 pieces, goal of 2 own ideas');
  await check(NO_DATA_WORD,label+': the word “dữ liệu” is not used on the welcome screen (it is introduced at A2)');
  await check(visible('#board')+`&&[...document.querySelectorAll('#board-slots .slot')].map(s=>s.querySelector('.slot-label').textContent).join('|')==='Ai gặp khó?|Máy học từ gì?|Máy giúp gì?'&&!document.querySelector('#board .slot.filled')&&document.querySelector('#board-title').textContent==='Bảng ghép ý tưởng'`,label+': welcome shows the idea board with three empty pieces');
  await check(`(()=>{const b=document.querySelector('#sound');return b.getAttribute('aria-pressed')==='false'&&b.textContent.includes('Tắt');})()`,label+': sound is off by default');
  await click('#sound');
  await check(`document.querySelector('#sound').getAttribute('aria-pressed')==='true'&&document.querySelector('#sound').textContent.includes('Bật')&&JSON.parse(localStorage.getItem('ai4.bai3game.v1')).sound===true`,label+': sound can be switched on and is remembered');
  await click('#sound');
  await check(`getComputedStyle(document.querySelector('.soc-eyes')).animationName==='blink'&&getComputedStyle(document.querySelector('.soc-art')).animationName==='bob'`,label+': Sóc blinks and bobs (CSS only)');
  await noOverflow(label+' welcome');await noO(label+' welcome');
  await check(`document.querySelector('#intro-title').textContent.includes('nhà thiết kế')&&getComputedStyle(document.querySelector('.footer')).borderTopStyle==='none'`,label+': compound words in the big title cannot split; no stray rule at the bottom');
  await check(`(()=>{const has=speechSynthesis.getVoices().some(v=>/^vi([-_]|$)/i.test(v.lang));window.__vi=has;return document.querySelectorAll('.speak').length>=12&&[...document.querySelectorAll('.speak')].every(b=>b.hidden===!has);})()`,label+': read-aloud button shows only when a Vietnamese voice exists');
  if(desk)reports.push('Read-aloud: '+(await e('window.__vi')?'vi-VN voice found, 🔊 shown':'no vi-VN voice on this machine, 🔊 hidden'));
  await check(`[...document.querySelectorAll('details.more')].length===3&&[...document.querySelectorAll('details.more')].every(d=>!d.open&&d.querySelectorAll('li').length>0)`,label+': extra explanations sit in collapsed “Xem thêm” boxes (one per part)');
  await check(`(()=>{const v=document.querySelector('#intro').getBoundingClientRect(),b=document.querySelector('#board').getBoundingClientRect(),bar=document.querySelector('.topbar').getBoundingClientRect();const top=Math.min(v.top,b.top),bottom=Math.max(v.bottom,b.bottom);return Math.abs((top+bottom)/2-(bar.bottom+innerHeight)/2)<90;})()`,label+': welcome content and board are centred vertically');
  if(desk)await check(`(()=>{const s=document.querySelector('.soc').getBoundingClientRect(),st=document.querySelector('#stage').getBoundingClientRect();return s.left-st.right>=0&&s.left-st.right<=48&&s.right<=innerWidth;})()`,label+': Sóc and the speech bubble stand next to the content column');
  if(desk){
    await screenshot('bai3-redesign/dot6-chao-1366');
    const rules=await e(`(()=>{const D=PHONG_Y_TUONG_DATA;const sents=t=>String(t).split(/(?<=[.!?])\\s+/).map(x=>x.trim()).filter(Boolean);const words=x=>String(x).split(/\\s+/).filter(w=>/[\\p{L}\\p{N}]/u.test(w)).length;
      const items=[];const add=(where,text)=>{if(text)sents(text).forEach(x=>items.push({where,n:words(x),x}));};
      Object.entries(D.soc).forEach(([k,v])=>add('soc.'+k,v));
      Object.entries(D.scenes).forEach(([k,v])=>Object.entries(v).forEach(([f,x])=>add('scenes.'+k+'.'+f,x)));
      ['right','wrong','whyNot','tooShort','pickFieldFirst','sameAsBefore','copied','copyManual','storageBlocked','storageBroken','syncFail'].forEach(k=>add('ui.'+k,D.ui[k]));
      Object.entries(D.more).forEach(([k,v])=>v.forEach((x,i)=>add('more.'+k+'.'+i,x)));
      const P=D.partA;add('a1.situation',P.a1.situation);P.a1.choices.forEach(c=>add('a1.'+c.kind+'.why',c.why));P.a2.cards.forEach(c=>add(c.id+'.why',c.why));P.a3.choices.forEach((c,i)=>add('a3.'+i+'.why',c.why));
      ['title','situation','takeaway','more'].forEach(k=>add('trap.'+k,P.trap[k]));P.trap.options.forEach(o=>add('trap.'+o.id+'.why',o.why));
      D.partB.places.forEach(p=>{add(p.id+'.situation',p.situation);(p.chips?.data||[]).filter(c=>!c.fit).forEach(c=>add(p.id+'.data.why',c.why));});
      Object.entries(D.partB.messages).forEach(([k,v])=>add('partB.'+k,v));D.partC.askCards.forEach((v,i)=>add('ask.'+i,v));add('profile.submit',D.profile.submit);add('profile.bridge',D.profile.bridge);add('board.live',D.board.live);
      const long=items.filter(i=>i.n>12&&i.where!=='scenes.intro.lead');const approvedLong=items.filter(i=>i.where==='scenes.intro.lead'&&i.n>12).map(i=>i.n);
      const socMulti=Object.entries(D.soc).filter(([k,v])=>sents(v).length>1||words(v)>12).map(([k])=>k);
      const whys=[...P.a1.choices.map(c=>({where:'a1.'+c.kind,x:c.why})),...P.a2.cards.map(c=>({where:c.id,x:c.why})),...P.a3.choices.map((c,i)=>({where:'a3.'+i,x:c.why})),...P.trap.options.map(o=>({where:'trap.'+o.id,x:o.why}))];
      const multi=whys.filter(w=>sents(w.x).length>1);
      const wrongWhyOK=P.a1.choices.filter(c=>!c.correct).every(c=>/ai gặp khó|khó ở đâu/.test(c.why)&&!/chỉ kể/.test(c.why));
      const libraryOK=!JSON.stringify(D).includes('thủ thư')&&JSON.stringify(D).includes('Bạn trực thư viện');
      const trapOK=/hình dán riêng/.test(P.trap.options.find(o=>o.id==='data').text)&&!/tên chủ/.test(JSON.stringify(P.trap))&&P.trap.takeaway==='Muốn máy làm việc gì, phải cho máy xem đúng thứ đó.';
      const pupil=[];const walkP=(v,k)=>{if(['review','copy','dataWords','privacyWords'].includes(k)||/^copy/.test(k||''))return;if(typeof v==='string')pupil.push(v);else if(v&&typeof v==='object')Object.entries(v).forEach(([kk,vv])=>walkP(vv,kk));};walkP(D);
      const hardData=pupil.filter(x=>['giải pháp','thu hẹp','kí hiệu','nhan đề','người sử dụng','phổ thông','vấn đề','kết quả','hỗ trợ'].some(w=>x.toLowerCase().includes(w)));
      const before=[D.scenes.intro,D.scenes.a1,D.partA.a1,D.soc['0'],D.board.slots.map(x=>x.label+x.short),D.board.titles,D.scenes.a2.task];const dataLate=!JSON.stringify(before).toLowerCase().includes('dữ liệu')&&D.scenes.a2.term==='Những thứ cho máy xem gọi là dữ liệu.';
      const colonMsg=pupil.filter(x=>/^[^:?]{2,20}: \\p{Ll}/u.test(x)&&!/^Máy giống một bạn mới:|^Đọc lại:/.test(x));
      const privacyOK=D.more.a.includes('Tên, mặt, điểm số của bạn là thông tin riêng.')&&D.partA.a2.cards.find(c=>c.id==='a-ten').why==='Tên, mặt, điểm số của bạn là thông tin riêng.';
      const fillOK=[P.a1.fill,P.a2.fill,P.a3.fill].every(x=>words(x)<=9);
      const whyOK=['a1','a2','a3','a4','b0','b1','b2','b3','c1','c2','c3','c4'].every(k=>D.scenes[k].why&&document.querySelector('[data-why="'+k+'"]')?.textContent===D.scenes[k].why);
      const tasks=[...document.querySelectorAll('.lead-text.task')].map(l=>l.textContent);
      const leadOK=tasks.length>=11&&tasks.every(l=>sents(l).length<=2&&words(l)<=20&&(/^(Chạm|Chọn|Điền|Đọc|Ghép|Viết)\\s/u.test(l)||/\\?$/.test(l)));
      const labels=[...document.querySelectorAll('.btn')].map(b=>b.textContent.trim()).filter(Boolean).concat(['reset','resetArm'].map(k=>D.ui[k]));
      const labelOK=labels.every(x=>words(x)<=4);
      const smallOK=[...document.querySelectorAll('.eyebrow,.fine,.board-title')].every(x=>words(x.textContent)<=6)&&document.querySelector('.sim-note').textContent==='Trò chơi tập làm · Không chấm điểm';
      const re=/(^|[^\\p{L}])[ôÔ](?! tô)(?=[^\\p{L}]|$)/u;const strings=[];const walk=v=>{if(typeof v==='string')strings.push(v);else if(v&&typeof v==='object')Object.values(v).forEach(walk);};walk(D);
      const noO=strings.filter(x=>re.test(x));
      const a1Task=D.scenes.a1.task==='Câu nào nói rõ ai gặp khó, khó ở đâu?'&&D.partA.a1.situation==='Bạn trực nhật không biết bỏ vỏ vào thùng nào.'&&D.partA.a1.choices.find(c=>c.kind==='generic').why==='Câu này nói cách làm, chưa nói ai gặp khó.';
      return JSON.stringify({hardData,dataLate,colonMsg,privacyOK,total:items.length,long,approvedLong,socMulti,multi,wrongWhyOK,libraryOK,trapOK,fillOK,whyOK,leadOK,tasks:tasks.length,labelOK,smallOK,noO,a1Task,badLabels:labels.filter(x=>words(x)>4)});})()`);
    const r=JSON.parse(rules);
    if(r.long.length)throw Error('Sentences over 12 tiếng: '+JSON.stringify(r.long));
    reports.push('Sentences over 12 tiếng: 0 of '+r.total+(r.approvedLong.length?' (approved exception: the welcome sentence “Máy giống một bạn mới: …”, '+r.approvedLong.join()+' tiếng, worded by the designer)':''));
    if(r.hardData.length)throw Error('Hard words left in pupil text: '+JSON.stringify(r.hardData));reports.push('No pupil text in data.js uses “giải pháp, thu hẹp, kí hiệu, nhan đề, người sử dụng, phổ thông, vấn đề, kết quả, hỗ trợ” (official names stay only in the copied sheet and the teacher page)');
    if(!r.dataLate)throw Error('“dữ liệu” is used before its A2 introduction');reports.push('“dữ liệu” is not used before the A2 sentence “Những thứ cho máy xem gọi là dữ liệu.”');
    if(r.colonMsg.length)throw Error('Text-message style with a colon: '+JSON.stringify(r.colonMsg));reports.push('No text-message style “Label: …” sentences (except the two approved ones)');
    if(!r.privacyOK)throw Error('“thông tin riêng” is not explained');reports.push('“Thông tin riêng” is explained: “Tên, mặt, điểm số của bạn là thông tin riêng.”');
    if(r.socMulti.join()!=='vuon')throw Error('Sóc lines over one sentence (only “vuon” is approved): '+r.socMulti);
    reports.push('Every Sóc line is one sentence of ≤ 12 tiếng, except the approved 2-sentence garden line (soc.vuon)');
    if(r.multi.length)throw Error('Multi-sentence reasons: '+JSON.stringify(r.multi));reports.push('Every reason is one sentence (feedback = verdict + reason)');
    if(!r.wrongWhyOK)throw Error('A1 wrong reasons must name “ai gặp khó, khó ở đâu”');reports.push('A1 wrong reasons name the criterion “ai gặp khó / khó ở đâu”');
    if(!r.a1Task)throw Error('A1 wording changed');reports.push('A1: “Bạn trực nhật không biết bỏ vỏ vào thùng nào.” · “Câu nào nói rõ ai gặp khó, khó ở đâu?” · cách làm ≠ ai gặp khó');
    if(!r.libraryOK)throw Error('“thủ thư” still used');reports.push('“Bạn trực thư viện”, never “thủ thư”');
    if(!r.trapOK)throw Error('Trap wording');reports.push('Ruler challenge: “hình dán riêng của chủ”, “Chỉ nhờ máy đoán đó là đồ gì.”, “Muốn máy làm việc gì, phải cho máy xem đúng thứ đó.”');
    if(!r.fillOK)throw Error('A sample piece is over 9 tiếng');reports.push('Each sample board piece (Phần A) is ≤ 9 tiếng');
    if(!r.whyOK)throw Error('A scene lacks its “Vì sao?” line');reports.push('Every scene A1–C4 has a small “Vì sao?” line from data.js');
    if(!r.leadOK)throw Error('A task line is too long or does not start with a verb');reports.push('Task lines ('+r.tasks+'): ≤ 2 sentences, ≤ 20 tiếng, start with a verb');
    if(!r.labelOK)throw Error('Button label over 4 tiếng: '+JSON.stringify(r.badLabels));reports.push('Button labels ≤ 4 tiếng');
    if(!r.smallOK)throw Error('Eyebrow or small note over 6 tiếng / footer text');reports.push('Eyebrows, board title and small notes ≤ 6 tiếng; footer “Trò chơi tập làm · Không chấm điểm”');
    if(r.noO.length)throw Error('Data uses “ô”: '+JSON.stringify(r.noO));reports.push('No pupil text in data.js uses “ô” (only “miếng ghép”)');
  }

  /* ---------- PHẦN A · A1 ---------- */
  await startGame();
  if(desk)await wordsOK('A1 · Ai gặp khó?');
  await check(`document.querySelector('#progress-label').textContent.includes('Phần A')&&document.querySelector('#progress-label').textContent.includes('Bước 1/3')&&document.querySelector('[data-goto="a"]').getAttribute('aria-current')==='step'&&document.querySelector('[data-goto="b"]').disabled&&document.querySelector('[data-goto="c"]').disabled`,label+': progress shows Phần A · Bước 1/3 with paw A current; B and C locked (progress, not a score)');
  await check(`(()=>{const top=document.querySelector('.topbar').getBoundingClientRect();const b=document.querySelector('#board').getBoundingClientRect();return getComputedStyle(document.querySelector('.topbar')).position==='sticky'&&b.top>=top.bottom;})()`,label+': progress bar does not cover the board');
  await check(`document.querySelector('#board-title').textContent==='Ý tưởng mẫu của Sóc'&&!document.querySelector('#board .slot.filled')`,label+': part A board is “Ý tưởng mẫu của Sóc”, still empty');
  await check(`document.querySelector('.sim-note').textContent==='Trò chơi tập làm · Không chấm điểm'`,label+': footer says “Trò chơi tập làm · Không chấm điểm”');
  await check(NO_DATA_WORD,label+': the word “dữ liệu” is not used at A1 (before its A2 introduction)');
  await check(`!/điểm số:|score/i.test(document.body.innerText)&&!document.querySelector('[class*=timer],[id*=timer],[class*=score]')`,label+': no score, leaderboard or timer');
  await noOverflow(label+' A1');await noO(label+' A1');
  await contrastOK(label+' A1','#a1-task');await contrastOK(label+' A1','.why');
  await check(`PHONG_Y_TUONG_DATA.partA.a1.choices.length===3&&['generic','problem','vague'].every(k=>PHONG_Y_TUONG_DATA.partA.a1.choices.filter(c=>c.kind===k).length===1)&&PHONG_Y_TUONG_DATA.partA.a1.choices.find(c=>c.correct).kind==='problem'`,label+': A1 has one clear problem, one generic solution, one description');
  await check(`(()=>{const l=PHONG_Y_TUONG_DATA.partA.a1.choices.map(c=>c.text.length);return l[PHONG_Y_TUONG_DATA.partA.a1.choices.findIndex(c=>c.correct)]<Math.max(...l);})()`,label+': the right A1 answer is not the longest');
  const orders=new Set();
  for(let i=0;i<12;i++){await click('#a1 [data-back]');await click('#start');orders.add(await e(`[...document.querySelectorAll('#a1-choices [data-a1]')].map(b=>b.dataset.a1).join()`));}
  if(orders.size<2)throw Error('A1 options are not shuffled');reports.push(label+': A1 option order is shuffled when the scene opens');
  await check(`document.querySelector('#a1-next').hidden`,label+': no Next button before answering');
  const generic=await idxA1('generic');
  await click(`[data-a1="${generic}"]`);
  await check(`document.querySelector('#a1-feedback').classList.contains('wrong')&&document.querySelector('#a1-feedback').textContent.includes('Câu này nói cách làm, chưa nói ai gặp khó.')&&document.querySelector('#a1-next').hidden&&!${slotFilled('problem')}`,label+': “cách làm” option is explained; Next and the board piece stay empty');
  await check(`(()=>{const b=document.querySelector('[data-a1="${generic}"]');return b.classList.contains('flipped')&&b.querySelector('.back .orig').textContent===PHONG_Y_TUONG_DATA.partA.a1.choices[${generic}].text&&b.querySelector('.back .reason').textContent.startsWith('Chưa phải đâu.');})()`,label+': chosen card flips to show the sentence with the reason below');
  await keyboardActivate(`[data-a1="${await idxA1('vague')}"]`);
  await check(`document.querySelector('#a1-feedback').textContent.includes('chưa nói ai gặp khó, khó ở đâu')&&!${slotFilled('problem')}`,label+': description-only option (chosen with Enter) gets its own explanation');
  await keyboardActivate(`[data-a1="${await idxA1()}"]`,' ');
  await check(`!document.querySelector('#a1-feedback').classList.contains('wrong')&&!document.querySelector('#a1-next').hidden&&document.querySelector('#a1-next').textContent.includes('Tiếp theo')`,label+': the clear problem (Space key) is accepted; Next appears only now');
  await check(`${slotFilled('problem')}&&${slotText('problem')}===PHONG_Y_TUONG_DATA.partA.a1.fill&&document.querySelector('#board [data-slot="problem"]').classList.contains('lit')&&document.querySelector('#board-live').textContent==='Đã ghép miếng Ai gặp khó.'`,label+': piece “Ai gặp khó?” fills, lights up and is announced “Đã ghép miếng Ai gặp khó.”');
  await check(`(()=>{const w=[...document.querySelectorAll('#a1-choices .opt.flipped.is-wrong')];return w.length===2&&w.every(b=>b.querySelector('.back .reason').textContent.startsWith('Vì sao chưa đúng?'));})()`,label+': after the right answer, wrong cards turn neutral (“Vì sao chưa đúng? …”)');
  if(desk)await screenshot('bai3-redesign/dot6-a1-1366');
  await click('#a1-next');

  /* ---------- A2 ---------- */
  await until(visible('#a2'));
  if(desk)await wordsOK('A2 · Máy xem gì?');
  await check(`document.querySelector('#a2-task').textContent==='Chạm những thứ nên cho máy xem để học.'&&document.querySelector('#a2-term').textContent==='Những thứ cho máy xem gọi là dữ liệu.'&&!!document.querySelector('#a2-term').getClientRects().length`,label+': A2 introduces the word once: “Những thứ cho máy xem gọi là dữ liệu.”');
  await check(`document.querySelectorAll('#a2-cards [data-a2]').length===5&&PHONG_Y_TUONG_DATA.partA.a2.cards.filter(c=>c.fit).length===3&&PHONG_Y_TUONG_DATA.partA.a2.cards.every(c=>c.why)&&document.querySelector('#a2-count').textContent.includes('0/3')&&document.querySelector('#a2-next').hidden`,label+': A2 shows five data cards (3 helpful), counter 0/3, no Next');
  await click('[data-a2="a-oto"]');
  await check(`document.querySelector('#a2-feedback').textContent.includes('Xe đồ chơi không phải chai hay lon')&&document.querySelector('[data-a2="a-oto"]').classList.contains('is-wrong')&&document.querySelector('#a2-count').textContent.includes('0/3')`,label+': unhelpful card flips to its reason and is not counted');
  await click('[data-a2="a-ten"]');
  await check(`document.querySelector('#a2-feedback').textContent.includes('thông tin riêng')`,label+': “Danh sách tên các bạn” is explained as private information');
  await e(`document.querySelector('#a2-title').focus()`);await press('Tab');
  await check(`document.activeElement.matches('#a2-cards [data-a2]')`,label+': Tab from the title reaches a card');
  await e(`document.querySelector('[data-a2="a-chai"]').focus()`);await press('Enter');
  await check(`document.querySelector('#a2-count').textContent.includes('1/3')&&document.querySelector('#a2-count .sr').textContent==='Đã chọn 1/3'&&!${slotFilled('data')}`,label+': Enter picks a helpful card; board waits for all three');
  await click('[data-a2="a-lon"]');await click('[data-a2="a-bep"]');
  await check(`${slotFilled('data')}&&${slotText('data')}===PHONG_Y_TUONG_DATA.partA.a2.fill&&document.querySelector('#board-live').textContent==='Đã ghép miếng Máy học từ gì.'&&!document.querySelector('#a2-next').hidden`,label+': three helpful cards fill piece “Máy học từ gì?”; Next appears');
  await noOverflow(label+' A2');
  await screenshot(`bai3-redesign/dot6-a2-${desk?'1366':'390'}`);
  if(!desk){
    // 390px: dải bảng luôn hiện nhãn ngắn và ✓; bấm vào mới mở đủ chữ.
    await check(`(()=>{const s=document.querySelector('#board-strip');const items=[...s.querySelectorAll('.strip-item')];return getComputedStyle(s).display!=='none'&&items.map(i=>i.firstChild.textContent).join('|')==='Ai khó?|Học gì?|Giúp gì?'&&items.filter(i=>i.classList.contains('done')&&i.textContent.includes('✓')).length===2&&!document.querySelector('#board-body').getClientRects().length&&s.getAttribute('aria-expanded')==='false'&&s.getBoundingClientRect().height>=44;})()`,label+': board strip shows short labels with ✓ for finished pieces; texts stay folded');
    await click('#board-strip');
    await check(`document.querySelector('#board-strip').getAttribute('aria-expanded')==='true'&&!!document.querySelector('#board-body').getClientRects().length&&${slotText('data')}===PHONG_Y_TUONG_DATA.partA.a2.fill`,label+': tapping the strip opens the full board text');
    await screenshot('bai3-redesign/dot6-a2-390-open');
    await click('#board-strip');
  }
  await click('#a2-next');

  /* ---------- A3 ---------- */
  await until(visible('#a3'));
  if(desk)await wordsOK('A3 · Máy giúp gì?');
  await check(`document.querySelector('#a3-task').textContent==='Học xong, máy giúp được việc gì?'`,label+': A3 asks “Học xong, máy giúp được việc gì?”');
  await click(`[data-a3="${await e(`String(PHONG_Y_TUONG_DATA.partA.a3.choices.findIndex(c=>!c.correct))`)}"]`);
  await check(`document.querySelector('#a3-feedback').classList.contains('wrong')&&document.querySelector('#a3-whole').hidden&&document.querySelector('#a3-next').hidden`,label+': wrong A3 choice is explained and does not finish the idea');
  await click(`[data-a3="${await idxA3()}"]`);
  await check(`${slotFilled('support')}&&!document.querySelector('#a3-whole').hidden&&document.querySelector('#a3-whole-text').textContent===[PHONG_Y_TUONG_DATA.partA.a1.fill,PHONG_Y_TUONG_DATA.partA.a2.fill,PHONG_Y_TUONG_DATA.partA.a3.fill].join(' ')&&document.querySelector('#soc-say').textContent==='Đủ ba miếng ghép là thành một ý tưởng!'&&!document.querySelector('#a3-next').hidden`,label+': third piece completes the sample; Sóc reads the whole idea as sentences');
  await check(`!document.querySelector('[data-goto="b"]').disabled&&!document.querySelector('[data-goto="a"] .star').hidden`,label+': finishing the sample unlocks Phần B and marks paw A');
  await click('#a3-next');

  /* ---------- A4 · Thử thách thêm (không bắt buộc) ---------- */
  await until(visible('#a4'));
  if(desk)await wordsOK('A4 · Thử thách thêm');
  await check(`!document.querySelector('#a4-skip').hidden&&document.querySelector('#a4-next').hidden&&document.querySelector('#progress-label').textContent.includes('Thử thách thêm')`,label+': the ruler challenge is optional: “Bỏ qua” is there from the start');
  await click('[data-trap="keep"]');
  await check(`document.querySelector('#a4-feedback').classList.contains('wrong')&&document.querySelector('#a4-takeaway').hidden`,label+': keeping mismatched data is explained and refused');
  const fix=desk?'narrow':'data';
  await click(`[data-trap="${fix}"]`);
  await check(`!document.querySelector('#a4-takeaway').hidden&&document.querySelector('#a4-takeaway').textContent==='Muốn máy làm việc gì, phải cho máy xem đúng thứ đó.'&&!document.querySelector('#a4-next').hidden&&document.querySelector('#a4-skip').hidden&&JSON.parse(localStorage.getItem('ai4.bai3game.v1')).a.trap===${JSON.stringify(fix)}`,label+': both fixes are accepted and saved; Next replaces “Bỏ qua”');
  if(desk)await screenshot('bai3-redesign/dot6-a4-1366');
  await click('#a4-next');

  /* ---------- PHẦN B · B0 chọn chỗ ---------- */
  await until(visible('#b0'));
  if(desk)await wordsOK('B0 · Chọn chỗ');
  await check(`document.querySelectorAll('#places [data-place]').length===5&&document.querySelector('#progress-label').textContent.includes('Ý tưởng 1/2')&&document.querySelector('#board-title').textContent==='Ý tưởng 1 của em'&&!document.querySelector('#board .slot.filled')&&document.querySelector('#soc-say').textContent==='Giờ đến lượt em tự ghép nhé!'`,label+': B0 offers five places; the board now reads “Ý tưởng 1 của em”, empty');
  await click('[data-place="vuon"]');
  await check(`document.querySelector('#soc-say').textContent==='Việc này chỉ cần lịch tưới, không cần AI. Chọn chỗ khác nhé!'&&!!document.querySelector('#b0:not([hidden])')&&document.querySelector('[data-place="vuon"]').classList.contains('no-ai')`,label+': choosing the garden: Sóc says a watering schedule is enough, choose another place');
  await noOverflow(label+' B0');await contrastOK(label+' B0','#b0-task');await noO(label+' B0');
  await screenshot(`bai3-redesign/dot6-b0-vuon-${desk?'1366':'390'}`);
  if(desk){
    // Mỗi chỗ: B1–B3 lúc mở đều ≤ 50 tiếng (thẻ gợi ý dài nhất ở chỗ đó).
    for(const [place,name] of [['do','Đồ thất lạc'],['sach','Kệ sách'],['vungcao','Bạn Y Linh'],['tunghi','Em tự nghĩ']]){
      await click(`[data-place="${place}"]`);await until(visible('#b1'));await wordsOK('B1 · '+name);
      await setBlank('who',0);await setBlank('hard',0);await click('#b1-next');await until(visible('#b2'));await wordsOK('B2 · '+name);
      await setBlank('data',0);await click('#b2-next');await until(visible('#b3'));await wordsOK('B3 · '+name);
      if(place==='sach'){await setBlank('support',0);await click('#b3-next');await check(visible('#b4')+`&&document.querySelector('#b3-feedback').textContent===''&&document.querySelector('#b3-fix').hidden`,'Idea 1 (“cùng làm”): only chip phrases is accepted, B3 does not block');await click('#b4 [data-back]');}
      for(const s of ['b3','b2','b1'])await click(`#${s} [data-back]`);
      await until(visible('#b0'));
      await check(`!document.querySelector('#board .slot.filled')&&[...document.querySelectorAll('#board .slot-text')].every(t=>t.textContent==='Chưa ghép')&&!document.querySelector('#board .strip-item.done')`,'Back at B0 the board is empty again (dashed, “Chưa ghép”) although the blanks keep their words');
    }
  }

  /* ---------- B1 ---------- */
  await click('[data-place="do"]');await until(visible('#b1'));
  await check(`!document.querySelector('#board .slot.filled')&&document.querySelector('#b1-task').textContent==='Chạm thẻ hoặc tự gõ vào chỗ trống.'`,label+': starting idea 1 at B1: the board is empty; task “Chạm thẻ hoặc tự gõ vào chỗ trống.”');
  await check(`document.querySelector('#b1-situation').textContent==='Hộp đồ thất lạc đầy ắp, bạn trực lớp xếp mãi.'&&document.querySelector('#b1-next').hidden&&document.querySelector('#blank-who').getAttribute('aria-label')==='Bạn nào gặp khó?'&&document.querySelector('#blank-who').placeholder.includes('đừng ghi tên thật')`,label+': B1 shows the situation, a sentence frame with labelled blanks, no Next yet');
  await check(`(()=>{const chips=[...document.querySelectorAll('#b1-chips .chip')];return chips.length===3&&chips.every(c=>c.dataset.chipFor==='who'&&!/…|\\.\\.\\./.test(c.textContent));})()`,label+': only the chips for the active blank are shown (3 full phrases, no “…”)');
  await click('[data-chip-for="who"][data-chip="0"]');
  await check(`document.querySelector('#blank-who').value==='trực lớp'&&[...document.querySelectorAll('#b1-chips .chip')].every(c=>c.dataset.chipFor==='hard')&&document.activeElement.id==='blank-hard'&&!${slotFilled('problem')}&&document.querySelector('#b1-next').hidden`,label+': a chip fills its blank and moves on to the next blank');
  await check(`document.querySelector('[data-own-for="who"]').hidden`,label+': a chip phrase gets no “✎ lời em” mark');
  await fill('#blank-who','bạn trực lớp');await fill('#blank-hard','xếp đồ <b>đậm</b> vào hộp');
  await check(`document.querySelector('[data-own-for="who"]').hidden&&!document.querySelector('[data-own-for="hard"]').hidden&&document.querySelector('[data-own-for="hard"]').textContent==='✎ lời em'&&(()=>{const m=document.querySelector('[data-own-for="hard"]').getBoundingClientRect(),i=document.querySelector('#blank-hard').getBoundingClientRect();return m.width>0&&m.left>=i.left-1&&m.right<=i.right+1;})()`,label+': words that differ from every chip show a small “✎ lời em” on that blank (“bạn trực lớp” = chip, no mark)');
  await check(`${slotText('problem')}==='Bạn trực lớp gặp khó khi xếp đồ <b>đậm</b> vào hộp.'&&!document.querySelector('#board b')&&document.querySelector('#board-live').textContent==='Đã ghép miếng Ai gặp khó.'&&!document.querySelector('#b1-next').hidden`,label+': typed words fill the piece as text (no “Bạn bạn”, HTML shown as text); Next appears');
  await check(`document.activeElement.id==='blank-hard'`,label+': typing keeps the focus in the blank');
  await press('Enter');
  await until(visible('#b2'));reports.push(label+': Enter in the last blank presses Next');

  /* ---------- B2 ---------- */
  await check(`[...document.querySelectorAll('#b2-chips .chip')].length===3&&document.querySelector('#b2-next').hidden`,label+': B2 offers three data chips');
  await click('[data-chip-for="data"][data-chip="2"]');
  await check(`document.querySelector('#blank-data').value===''&&document.querySelector('[data-chip-for="data"][data-chip="2"]').classList.contains('no')&&document.querySelector('#b2-feedback').textContent.includes('Điểm số là thông tin riêng và không cho thấy đồ vật.')&&document.querySelector('#b2-next').hidden`,label+': an unhelpful data chip shows its reason and is not filled in');
  await fill('#blank-data','những điều bạn ấy thích');
  await click('#b2-next');
  await check(visible('#b-nudge')+`&&document.querySelector('#b-nudge-list').textContent==='Máy nhìn hoặc nghe gì để biết điều đó?'&&!!document.querySelector('#b2:not([hidden])')`,label+': data with nothing to see or hear: Sóc asks again (does not block)');
  await click('#b-revise');
  await check(`document.querySelector('#b-nudge').hidden&&document.activeElement.id==='blank-data'`,label+': “Sửa lại” returns to the blank');
  await click('[data-chip-for="data"][data-chip="0"]');
  await check(`${slotText('data')}==='Máy học từ ảnh bút, thước, áo có ghi tên.'`,label+': piece “Máy học từ gì?” reads as a sentence');
  await click('#b2 [data-back]');
  await check(`${slotFilled('problem')}&&!${slotFilled('data')}&&!${slotFilled('support')}`,label+': at B1 the board shows only the pieces up to this step');
  await e(`document.querySelector('#board-live').textContent=''`);await click('#b1-next');
  await check(`${slotFilled('data')}&&document.querySelector('#board-live').textContent===''`,label+': moving on shows the piece already made, without announcing it again');
  await click('#b2-next');await until(visible('#b3'));

  /* ---------- B3 → B4 ---------- */
  await check(`[...document.querySelectorAll('#b3-chips .chip')].length===3&&document.querySelector('#b3-next').hidden`,label+': B3 offers three help chips');
  await fill('#blank-support','gợi ý nhóm đồ cho bạn trực lớp');
  await click('#b3-next');await until(visible('#b4'));
  if(desk)await wordsOK('B4 · Đọc lại');
  await check(`document.querySelector('#b4-text').textContent==='Bạn trực lớp gặp khó khi xếp đồ <b>đậm</b> vào hộp. Máy học từ ảnh bút, thước, áo có ghi tên. Máy giúp gợi ý nhóm đồ cho bạn trực lớp.'&&document.querySelector('#b4-check').textContent==='Đọc lại: máy học như vậy thì giúp được không?'&&document.querySelector('#b4-done').textContent==='Có, xong rồi'&&document.querySelector('#b4-redo').textContent==='Sửa lại'`,label+': B4 shows the whole idea with the self-check question and “Có, xong rồi / Sửa lại”');
  if(desk)await screenshot('bai3-redesign/dot6-b4-1366');
  await click('#b4-redo');
  await check(visible('#b1')+`&&document.querySelector('#blank-who').value==='bạn trực lớp'&&document.querySelector('#blank-hard').value.includes('đậm')`,label+': “Sửa lại” goes back to B1 and keeps what was written (self-check does not block)');
  await check(`['problem','data','support'].every(k=>document.querySelector('#board [data-slot="'+k+'"].filled'))`,label+': after “Sửa lại” the board shows all three pieces at B1');
  await click('#b1-next');await click('#b2-next');await click('#b3-next');await until(visible('#b4'));
  await click('#b4-done');
  await until(visible('#b0'));
  await check(`document.querySelector('#progress-label').textContent.includes('Ý tưởng 2/2')&&document.querySelector('[data-place="do"]').disabled&&document.querySelector('[data-place="do"] .done').textContent==='✓'&&document.querySelector('[data-place="do"]').textContent.includes('đã dùng cho ý tưởng 1')&&!document.querySelector('[data-place="tunghi"]').disabled&&document.querySelector('#soc-say').textContent==='Ở ý tưởng 2, em tự viết ít nhất một chỗ nhé!'&&document.querySelector('#board-title').textContent==='Ý tưởng 2 của em'&&!document.querySelector('#board .slot.filled')`,label+': idea 2 at B0: Sóc says “Ở ý tưởng 2, em tự viết ít nhất một chỗ nhé!”; board empty; the place of idea 1 is locked (✓)');
  if(desk)await wordsOK('B0 · Ý tưởng 2');

  /* ---------- Ý tưởng 2: trùng vấn đề, dữ liệu lạ, thông tin riêng ---------- */
  await click('[data-place="tunghi"]');await until(visible('#b1'));
  await check(`document.querySelector('#b1-situation').textContent==='Em nghĩ về một bạn ở trường đang gặp khó.'&&document.querySelector('#b1-task').textContent==='Chạm thẻ, rồi sửa bằng lời em.'&&!document.querySelector('#board .slot.filled')`,label+': idea 2 B1: own situation, task “Chạm thẻ, rồi sửa bằng lời em.”, empty board');
  if(desk)await wordsOK('B1 · Ý tưởng 2');
  await setBlank('who','trực lớp');await setBlank('hard','xếp đồ <b>đậm</b> vào hộp');
  await click('#b1-next');
  await check(`document.querySelector('#b1-feedback').textContent==='Hai ý tưởng đang nói cùng một khó khăn. Em chọn khó khăn khác nhé.'&&!!document.querySelector('#b1:not([hidden])')&&document.querySelector('#blank-hard').getAttribute('aria-invalid')==='true'`,label+': the same problem twice is blocked');
  await setBlank('hard',2);
  await click('#b1-next');await until(visible('#b2'));
  await check(`document.querySelector('#b2-task').textContent==='Chạm thẻ, rồi sửa bằng lời em.'`,label+': idea 2 B2 task asks to edit chips in own words');
  await setBlank('data',0);await click('#b2-next');await until(visible('#b3'));
  await check(`document.querySelector('#b3-task').textContent==='Chạm thẻ, rồi sửa bằng lời em.'`,label+': idea 2 B3 task asks to edit chips in own words');
  await setBlank('support',2);await click('#b3-next');
  await check(`document.querySelector('#b3-feedback').textContent==='Em hãy sửa một chỗ bằng lời mình. Ví dụ, em thêm vài chữ.'&&!document.querySelector('#b3-fix').hidden&&[...document.querySelectorAll('#b3-fix button')].map(b=>b.textContent).join('|')==='Sửa “Bạn…”|Sửa “gặp khó khi…”|Sửa “Máy học từ…”|Sửa “Máy giúp…”'&&[...document.querySelectorAll('#b3-fix button')].every(b=>b.getBoundingClientRect().height>=44)&&!!document.querySelector('#b3:not([hidden])')`,label+': idea 2 (“tự làm”) with chips only is blocked with an example and four “Sửa: …” buttons');
  if(desk)await screenshot('bai3-redesign/dot7-b3-chan-1366');
  await click('[data-fix="hard"]');
  await check(visible('#b1')+`&&document.activeElement.id==='blank-hard'&&document.activeElement.selectionStart===document.activeElement.value.length&&document.activeElement.value.length>0&&['problem','data','support'].every(k=>document.querySelector('#board [data-slot="'+k+'"].filled'))`,label+': “Sửa “gặp khó khi…”” jumps to that blank with the cursor at the end (board shows the whole idea)');
  await click('#b1-next');await until(visible('#b2'));
  await click('#b2-next');await click('#b3-next');
  await click('[data-fix="data"]');
  await check(visible('#b2')+`&&document.activeElement.id==='blank-data'&&document.activeElement.selectionStart===document.activeElement.value.length`,label+': “Sửa “Máy học từ…”” jumps to B2 with the cursor at the end');
  await fill('#blank-data','khuôn mặt các bạn để điểm danh');
  await check(`!document.querySelector('[data-own-for="data"]').hidden`,label+': the edited blank shows “✎ lời em”');
  await click('#b2-next');
  await check(visible('#b-nudge'),label+': irrelevant data is questioned again');
  await click('#b-keep');await until(visible('#b3'));
  await click('#b3-next');
  await check(visible('#b-nudge')+`&&document.querySelector('#b-nudge-list').textContent.includes('thông tin riêng')&&document.querySelector('#profile-view').hidden`,label+': private information (face, roll call) opens a reflection question, not a block');
  await click('#b-keep');await until(visible('#b4'));
  await click('#b4-done');await until(visible('#profile-view'));

  /* ---------- Hồ sơ · Phiếu Q5 ---------- */
  await check(`document.querySelector('#board').hidden`,label+': the profile shows the sheets instead of the board');
  await check(`document.querySelector('#q5-text').textContent.includes('<b>đậm</b>')&&!document.querySelector('#q5-text b,#board b,#b4-text b')`,label+': typed HTML is shown as text');
  await check(`(()=>{const cards=[...document.querySelectorAll('#q5-text .idea-card')];const v=(i,k)=>cards[i].querySelector('dd[data-k='+k+']').textContent;const dts=cards.every(c=>[...c.querySelectorAll('dt')].map(d=>d.textContent).join('|')==='Ai gặp khó?|Máy học từ gì?|Máy giúp gì?');return cards.length===2&&dts&&v(0,'problem').startsWith('Bạn trực lớp gặp khó khi xếp đồ')&&v(0,'data')==='Máy học từ ảnh bút, thước, áo có ghi tên.'&&v(1,'problem')==='Bạn trực lớp gặp khó khi đọc chữ nhỏ trên bảng.'&&v(1,'data').includes('khuôn mặt')&&v(1,'support')==='Máy giúp đọc to chữ cho bạn ấy nghe.';})()`,label+': Q5 sheet shows two idea boards with the three pieces');
  await check(`document.querySelector('#profile-name').textContent.replace(/ /g,' ')==='Thám tử dữ liệu'&&document.querySelectorAll('#badges li.earned').length===3&&document.querySelector('#badges [data-badge=q6]').classList.contains('locked')&&!/điểm số:|[0-9]+ ?điểm/.test(document.querySelector('#profile-view').innerText)`,label+': profile title and badges (titles, not scores)');
  await contrastOK(label+' profile','#profile-view .eyebrow');
  if(desk){await e('scrollTo(0,0)');await check(`document.querySelector('#profile-view').getBoundingClientRect().bottom<=innerHeight`,label+': Q5 profile fits one 1366×900 screen');await wordsOK('Hồ sơ (Q5)');await check(bubbleInView,label+': Sóc’s bubble is fully inside the viewport (profile Q5)');}
  await check(`(()=>{const r=JSON.parse(localStorage.getItem('ai4.idea.v1'));return r.version===1&&r.source==='Q5'&&r.problem.includes('xếp đồ')&&r.data.includes('ảnh bút')&&r.support.includes('nhóm đồ')&&r.ideas.length===2&&r.expanded===null;})()`,label+': ai4.idea.v1 written with the Lesson 3 schema');
  await check(`!document.querySelector('[data-goto="b"] .star').hidden&&!document.querySelector('[data-goto="c"]').disabled`,label+': core badge shown and Phần C unlocked');
  await check(`document.querySelector('#submit-note').textContent.includes('Moodle')&&document.querySelector('#submit-note').textContent.includes('Q5')&&document.querySelector('#q5-to-bai4').getAttribute('href')==='../../bai4_cai_tien.html'&&document.querySelector('#q5-to-q6').textContent==='Làm tiếp Phần C'`,label+': Q5 sheet reminds Moodle submission and links to Lesson 4');
  await click('#q5-copy');
  await check(`(async()=>{const t=await navigator.clipboard.readText();return t.includes('PHIẾU Q5')&&t.includes('• Vấn đề (Ai gặp khó?): Bạn trực lớp gặp khó khi xếp đồ <b>đậm</b> vào hộp.')&&t.includes('• Dữ liệu (Máy học từ gì?): Máy học từ khuôn mặt')&&!/(^|[^\\p{L}])Ô /u.test(t);})()`,label+': Q5 copy contains both ideas with official names plus the question (“Vấn đề (Ai gặp khó?)”)');
  await clipboardDenied();await click('#q5-copy');
  await check(visible('#q5-manual')+`&&document.querySelector('#q5-manual-text').value.includes('PHIẾU Q5')&&document.activeElement.id==='q5-manual-text'&&(()=>{const a=document.querySelector('#q5-manual-text'),col=document.querySelector('#profile-view').getBoundingClientRect(),r=a.getBoundingClientRect(),lh=parseFloat(getComputedStyle(a).lineHeight);return Math.abs(r.width-col.width)<=2&&a.clientHeight>=8*lh;})()`,label+': blocked clipboard shows a manual copy box as wide as the content column and at least 8 lines tall');
  await clipboardRestore();
  await e(`window.print=()=>{window.__printed=true}`);await click('#q5-print');
  await check('window.__printed===true',label+': print button calls the browser print');
  await noOverflow(label+' Q5 sheet');await noO(label+' Q5 sheet');
  await screenshot(`bai3-redesign/dot6-hoso-q5-${desk?'1366':'390'}`);

  await click('#q5-edit');await until(visible('#b4'));
  await check(`document.querySelector('#progress-label').textContent.includes('Ý tưởng 1/2')&&['problem','data','support'].every(k=>document.querySelector('#board [data-slot="'+k+'"].filled'))`,label+': “Sửa” on the profile opens “Đọc lại” of idea 1 with the full board');
  await click('#b4-redo');await until(visible('#b1'));
  await check(`['problem','data','support'].every(k=>document.querySelector('#board [data-slot="'+k+'"].filled'))`,label+': … and “Sửa lại” keeps the full board at B1');
  await click('[data-goto="b"]');await until(visible('#profile-view'));

  // Lesson 4 reads the compatible record.
  await nav('bai4_cai_tien.html');
  await check(visible('#l4-prior-idea')+`&&document.querySelector('#l4-prior-content').textContent.includes('xếp đồ <b>đậm</b> vào hộp')&&!document.querySelector('#l4-prior-content b')`,label+': Lesson 4 shows the Q5 idea from ai4.idea.v1');
  await nav(game);await until(visible('#profile-view'));
  await check(`document.querySelector('#q5-text').textContent.includes('đọc chữ nhỏ trên bảng')`,label+': game resumes at the Q5 sheet');

  /* ---------- PHẦN C ---------- */
  await click('#q5-to-q6');await until(visible('#c1'));
  if(desk)await wordsOK('C1 · Ý nào?');
  await contrastOK(label+' C1','#c1-task');
  await check(`document.querySelectorAll('#l4-sample-list .sample').length===2&&document.querySelector('#l4-sample-list').textContent.includes('Bài mẫu')&&document.querySelector('#l4-samples summary').textContent==='Xem 2 bài mẫu'&&!document.querySelector('#l4-samples').open`,label+': two illustrative sample sheets, folded');
  await check(`document.querySelector('#board').classList.contains('four')&&[...document.querySelectorAll('#board-slots .slot-label')].map(s=>s.textContent).join('|')==='Ai gặp khó?|Máy học từ gì?|Máy giúp gì?|Ai dùng?'&&!document.querySelector('#board-usage').hidden&&document.querySelector('#board-usage .slot-label').textContent==='Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?'`,label+': Phần C board adds piece 4 “Ai dùng?” and the line “Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?”');
  await click('[data-c-idea="1"]');await until(visible('#c2'));
  if(desk)await wordsOK('C2 · Ai dùng?');
  await check(`${slotText('problem')}==='Bạn trực lớp gặp khó khi đọc chữ nhỏ trên bảng.'&&${slotText('data')}.includes('khuôn mặt')&&!${slotFilled('user')}&&document.querySelector('#c2-next').hidden&&[...document.querySelectorAll('#c2-chips .chip')].map(c=>c.textContent).join('|')==='Bạn gặp khó|Thầy cô|Cả lớp'`,label+': the chosen idea fills pieces 1–3; piece 4 waits; chips follow the idea’s place');
  await click('[data-chip-for="user"][data-chip="0"]');
  await check(`${slotText('user')}==='Bạn gặp khó'&&document.querySelector('#board-live').textContent==='Đã ghép miếng Ai dùng.'&&!document.querySelector('#c2-next').hidden`,label+': piece “Ai dùng?” fills and is announced');
  await fill('#blank-user','Bạn mới và cô giáo');
  await click('#c2-next');await until(visible('#c3'));
  if(desk)await wordsOK('C3 · Dùng thế nào?');
  await setBlank('use',0);
  await check(`document.querySelector('#c3-next').hidden&&!${slotFilled('usage')}`,label+': usage line needs both blanks');
  await fill('#blank-wrong','cô giáo kiểm tra lại');
  await check(`${slotText('usage')}==='Bạn ấy xem gợi ý rồi tự quyết định. Nếu máy sai, cô giáo kiểm tra lại.'&&document.querySelector('#c3 .frame').textContent.startsWith('Bạn ấy')&&document.querySelector('#c2 .frame').textContent.trim().endsWith('dùng lời máy gợi ý.')&&!document.querySelector('#c3-next').hidden`,label+': the usage line reads as two sentences');
  await screenshot(`bai3-redesign/dot6-c3-${desk?'1366':'390'}`);
  await click('#c3-next');await until(visible('#c4'));
  if(desk)await wordsOK('C4 · Người dùng hỏi');
  const firstQuestion=await e(`document.querySelector('#l4-question').textContent`);
  await click('#l4-draw');
  await check(`document.querySelector('#l4-question').textContent!==${JSON.stringify(firstQuestion)}&&document.querySelector('#l4-question').textContent.length>5`,label+': Sóc can draw another question card');
  await check(`[...document.querySelectorAll('#l4-pick button')].map(b=>b.textContent).join('|')==='Ai gặp khó?|Máy học từ gì?|Máy giúp gì?|Ai dùng?|Cách dùng'`,label+': the five pieces to revise are named by their questions');
  await click('[data-l4-field="data"]');
  await check(visible('#l4-edit')+`&&document.querySelector('#l4-before').textContent.includes('khuôn mặt')`,label+': chosen piece shows its first version');
  await check(`getComputedStyle(document.querySelector('#l4-before')).textDecorationLine==='none'&&document.querySelector('#l4-edit .before .tag').textContent==='Bản đầu'&&document.querySelector('#l4-edit .after .tag').textContent==='Bản rõ hơn'`,label+': first version is shown calmly (no strike-through) as “Bản đầu” → “Bản rõ hơn”');
  await click('#l4-save');
  await check(`document.querySelector('#l4-ask-feedback').textContent.includes('giống bản đầu')`,label+': unchanged revision is not accepted');
  await fill('#l4-edit-text','Bản rõ hơn: '.padEnd(199,'chữ dài ')+'.');
  await check(`(()=>{const a=document.querySelector('#l4-edit-text'),lh=parseFloat(getComputedStyle(a).lineHeight);return a.clientHeight>=4*lh&&a.scrollHeight<=a.clientHeight+1&&a.value.length===200;})()`,label+': “Bản rõ hơn” box is at least 4 lines and shows 200 characters without an inner scrollbar');
  await noO(label+' C4');
  await fill('#l4-edit-text','Câu nói tiếng dân tộc kèm câu tiếng phổ thông cùng nghĩa');
  await screenshot(`bai3-redesign/dot6-c4-${desk?'1366':'390'}`);
  await click('#l4-save');await until(visible('#q6-card'));
  await check(`(()=>{const v=k=>document.querySelector('#q6-text dd[data-k='+k+']').textContent;return document.querySelectorAll('#q6-text dd').length===5&&v('problem').startsWith('Bạn trực lớp gặp khó khi đọc')&&v('user')==='Bạn mới và cô giáo'&&v('usage').startsWith('Bạn ấy xem gợi ý')&&[...document.querySelectorAll('#q6-text dt')].map(d=>d.textContent).join('|')==='Ai gặp khó?|Máy học từ gì?|Máy giúp gì?|Ai dùng?|Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?';})()`,label+': Q6 card on the profile uses the pupil questions for the four pieces and the usage line');
  await check(`document.querySelector('#q6-rev-field').textContent==='Miếng “Máy học từ gì?”'&&document.querySelector('#q6-rev-title').textContent==='Miếng “Máy học từ gì?” em đã sửa sau khi nghe bạn hỏi'&&document.querySelector('#q6-rev-before').textContent==='Máy học từ khuôn mặt các bạn để điểm danh.'&&document.querySelector('#q6-rev-after').textContent.startsWith('Câu nói tiếng dân tộc')&&document.querySelector('#profile-name').textContent.replace(/ /g,' ')==='Nhà thiết kế lắng nghe'&&document.querySelectorAll('#badges li.earned').length===4`,label+': edited piece shown as before → after; fourth title unlocked');
  await check(`getComputedStyle(document.querySelector('#q6-rev-before')).textDecorationLine==='none'&&[...document.querySelectorAll('#q6-card .rev .tag')].map(t=>t.textContent).join('|')==='Bản đầu|Bản rõ hơn'`,label+': profile shows “Bản đầu” → “Bản rõ hơn” without strike-through');
  if(desk){await e('scrollTo(0,0)');await wordsOK('Hồ sơ (Q5 + Q6)');await check(bubbleInView,label+': Sóc’s bubble is fully inside the viewport (profile Q6)');}
  {await c('DOM.enable');await c('CSS.enable');const {root}=await c('DOM.getDocument',{depth:1});const {nodeId}=await c('DOM.querySelector',{nodeId:root.nodeId,selector:'#profile-name'});const {fonts}=await c('CSS.getPlatformFontsForNode',{nodeId});
   if(!fonts.length||fonts.some(f=>/georgia/i.test(f.familyName)))throw Error('Emphasis title rendered with '+JSON.stringify(fonts));reports.push(label+': “Nhà thiết kế lắng nghe” renders with '+fonts.map(f=>f.familyName).join('+')+' (not Georgia, which splits Vietnamese stacked marks)');await c('CSS.disable');await c('DOM.disable');}
  await check(`(()=>{const r=JSON.parse(localStorage.getItem('ai4.idea.v1'));return r.version===1&&r.source==='Q6'&&r.data.startsWith('Câu nói')&&r.support.includes('đọc to chữ')&&r.expanded.index===1&&r.expanded.user==='Bạn mới và cô giáo';})()`,label+': ai4.idea.v1 updated from Q6');
  await check(`(()=>{const r=JSON.parse(localStorage.getItem('ai4.bai3game.v1')).q6.revision;return r.field==='data'&&r.before.includes('khuôn mặt')&&r.after.startsWith('Câu nói');})()`,label+': revision before and after are saved');
  await check(`!document.querySelector('[data-goto="c"] .star').hidden&&document.querySelector('.bridge').textContent.includes('Sang Bài 4')`,label+': extension badge and bridge to Lesson 4');
  await clipboardDenied();await click('#q6-copy');
  await check(visible('#q6-manual')+`&&document.querySelector('#q6-manual-text').value.includes('Sửa ở mục Dữ liệu (Máy học từ gì?): bản đầu “Máy học từ khuôn mặt các bạn để điểm danh.” → bản rõ hơn “Câu nói tiếng dân tộc')&&document.querySelector('#q6-manual-text').value.includes('• Cách dùng (Bạn ấy dùng lời máy gợi ý thế nào? Máy sai thì ai xem lại?): Bạn ấy xem gợi ý')&&document.querySelector('#q6-manual-text').value.includes('• Người sử dụng (Ai dùng?): Bạn mới và cô giáo')&&(()=>{const a=document.querySelector('#q6-manual-text'),col=document.querySelector('#profile-view').getBoundingClientRect(),lh=parseFloat(getComputedStyle(a).lineHeight);return Math.abs(a.getBoundingClientRect().width-col.width)<=2&&a.clientHeight>=8*lh;})()`,label+': Q6 manual copy works when clipboard is blocked');
  await clipboardRestore();
  await noOverflow(label+' Q6 sheet');
  await screenshot(`bai3-redesign/dot6-hoso-q6-${desk?'1366':'390'}`);
  if(!desk){
    // 390px, Phần C: dải bảng hiện 4 nhãn ngắn.
    await click('#q6-edit');await until(visible('#c2'));
    await check(`[...document.querySelectorAll('#board-strip .strip-item')].map(i=>i.firstChild.textContent).join('|')==='Ai khó?|Học gì?|Giúp gì?|Ai dùng?'&&document.querySelectorAll('#board-strip .strip-item.done').length===4`,label+': Phần C strip shows four short labels, all ✓');
    await click('[data-goto="c"]');await until(visible('#profile-view'));
  }

  /* ---------- Bản in giấy theo cấu trúc mới ---------- */
  await nav('bai-3/phong-y-tuong/in-the-giay.html');
  await until(`document.querySelectorAll('#a-cards .cut').length>0`);
  const expected=await e(`(()=>{const D=PHONG_Y_TUONG_DATA;const B=D.partB.places.filter(p=>p.chips);return {a:2+D.partA.a1.choices.length+D.partA.a2.cards.length+D.partA.a3.choices.length+1+D.partA.trap.options.length,places:D.partB.places.length,chips:B.reduce((n,p)=>n+['who','hard','data','support'].reduce((m,k)=>m+p.chips[k].length,0),0)}})()`);
  await check(`document.querySelectorAll('#a-cards .cut').length===${expected.a}&&document.querySelectorAll('#b-places .cut').length===${expected.places}&&document.querySelectorAll('#b-chips .cut.chip-card').length===${expected.chips}&&document.querySelectorAll('#ask-cards .cut').length===PHONG_Y_TUONG_DATA.partC.askCards.length`,label+': paper version prints every card of parts A, B and C');
  await check(`document.querySelectorAll('#board-paper .pslot').length===4&&document.querySelector('#board-paper').textContent.includes('Bạn ……… gặp khó khi')&&document.querySelector('#board-paper').textContent.includes('Máy sai thì ai xem lại?')&&document.querySelector('#board-paper').textContent.includes('Máy học từ ………')&&document.querySelector('#a-cards').textContent.includes('Những thứ cho máy xem gọi là dữ liệu.')&&document.querySelectorAll('#q5-blank .pboard').length===2&&document.querySelector('#q6-blank').textContent.includes('Bản đầu')&&document.querySelector('#q6-blank').textContent.includes('Bản rõ hơn')`,label+': printable board with sentence frames; Q5 = two blank boards; Q6 board with before/after');
  await check(`document.querySelector('#b-places').textContent.includes('Việc này chỉ cần lịch tưới, không cần AI.')`,label+': paper garden card carries Sóc’s reason');
  await check(`document.querySelector('#page-guide').textContent.includes('Ý tưởng 1 (cùng làm): có thể ghép toàn bằng thẻ gợi ý.')&&document.querySelector('#page-guide').textContent.includes('Ý tưởng 2 (tự làm): em tự viết ít nhất một chỗ')&&document.querySelector('#page-key').textContent.includes('Em hãy sửa một chỗ bằng lời mình.')&&document.querySelector('#page-key').textContent.includes('Máy học từ gì? → Dữ liệu (Máy học từ gì?)')`,label+': paper guide explains idea 1 (chips allowed) and idea 2 (own words)');
  await check(`(()=>{const re=/(^|[^\\p{L}])[ôÔ](?! tô)(?=[^\\p{L}]|$)/u;const t=[...document.querySelectorAll('.page:not(.teacher-only):not([data-teacher])')].map(p=>p.innerText).join(' ');return !re.test(t)&&!['giải pháp','thu hẹp','kí hiệu','nhan đề','người sử dụng','phổ thông','vấn đề','kết quả','hỗ trợ'].some(w=>t.toLowerCase().includes(w));})()`,label+': paper pupil pages say “miếng”, never “ô”, and use no hard words');
  await check(`document.querySelector('#page-key .teacher-banner').textContent.includes('Dành cho giáo viên – không phát cho học sinh')&&document.querySelector('#page-key').classList.contains('teacher-only')`,label+': answer key is a separate teacher-only page');
  await click('#with-key');
  await check(`document.body.classList.contains('no-key')`,label+': teacher can print the pupil set without the answer key');
  await media('print');
  await check(`getComputedStyle(document.querySelector('#page-key')).display==='none'&&getComputedStyle(document.querySelector('#page-q6')).display!=='none'`,label+': print without key hides only the teacher page');
  await media();
  await click('#with-key');
  await media('print');
  await check(`getComputedStyle(document.querySelector('#page-key')).display!=='none'&&getComputedStyle(document.querySelector('#page-key')).breakBefore==='page'`,label+': printed answer key starts on its own page');
  await media();
  await noOverflow(label+' paper version');
}

await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
/* ---------- Mọi tổ hợp thẻ gợi ý ghép thành câu tự nhiên ---------- */
await nav(game);
const combos=JSON.parse(await e(`(()=>{const D=PHONG_Y_TUONG_DATA,K=PHONG_Y_TUONG_COMPOSE;const SUBJ=['bạn','thầy','cô','cả','các','bố','mẹ','người'];
  const words=s=>s.split(/\\s+/).filter(w=>/[\\p{L}\\p{N}]/u.test(w));const low=s=>words(s).map(w=>w.toLowerCase().replace(/[.,!?“”"]/g,''));
  const bad=[];let n=0,maxProblem=0,maxOther=0;
  const test=(kind,s)=>{n++;const sents=s.split(/(?<=[.!?])\\s+/);const w=low(s);
    if(/\\bbạn bạn\\b/i.test(s)||/(^|\\s)(\\S+) \\2(\\s|[.,]|$)/iu.test(s))bad.push(kind+': lặp từ: '+s);
    sents.forEach(x=>{const ww=low(x);const bi=ww.slice(1).map((y,i)=>ww[i]+' '+y);if(new Set(bi).size!==bi.length)bad.push(kind+': lặp cụm từ trong câu: '+x);});
    if(!/[.]$/.test(s))bad.push(kind+': thiếu dấu chấm: '+s);
    if(kind==='problem'){maxProblem=Math.max(maxProblem,words(s).length);if(words(s).length>15)bad.push('problem > 15 tiếng: '+s);}
    else sents.forEach(x=>{maxOther=Math.max(maxOther,words(x).length);if(words(x).length>12)bad.push(kind+' > 12 tiếng: '+x);});
    if(kind==='usage'){const second=sents[1]||'';const subj=low(second.replace(/^Nếu máy sai,\\s*/,''))[0];if(!SUBJ.includes(subj))bad.push('usage thiếu chủ ngữ: '+s);}
  };
  const places=D.partB.places.filter(p=>p.chips);const chipText=c=>typeof c==='string'?c:c.text;
  const shapeOK=places.every(p=>['who','hard','data','support','user','wrong'].every(k=>p.chips[k].length>=3&&p.chips[k].length<=4&&p.chips[k].every(c=>!/…|\\.\\.\\./.test(chipText(c)))))&&D.partB.useChips.length>=3&&D.partB.useChips.length<=4;
  places.forEach(p=>{const C=p.chips;
    C.who.forEach(who=>C.hard.forEach(hard=>{const s=K.compose('problem',{who,hard});if(!s.startsWith('Bạn ')||/^Bạn bạn/i.test(s))bad.push('problem: '+s);test('problem',s);}));
    C.data.filter(c=>c.fit).forEach(c=>{const s=K.compose('data',{data:c.text});if(!s.startsWith('Máy học từ ')||/học từ (AI|học|máy)/i.test(s))bad.push('data: '+s);test('data',s);});
    C.support.forEach(x=>{const s=K.compose('support',{support:x});if(/^Máy giúp (AI|giúp|máy)/i.test(s))bad.push('support: '+s);test('support',s);});
    C.user.forEach(u=>{const s=K.compose('user',{user:u})+' dùng lời máy gợi ý.';if(!SUBJ.includes(low(s)[0]))bad.push('user thiếu chủ ngữ: '+s);test('user',s);});
    D.partB.useChips.forEach(use=>C.wrong.forEach(wrong=>test('usage',K.compose('usage',{use,wrong}))));
  });
  // Em gõ trùng khung câu vẫn ra câu đúng.
  const typed=[K.compose('problem',{who:'bạn trực lớp',hard:'gặp khó khi xếp đồ.'}),K.compose('data',{data:'AI học từ ảnh bút'}),K.compose('support',{support:'giúp gợi ý tên đồ'}),K.compose('usage',{use:'bạn ấy xem gợi ý',wrong:'Nếu máy sai, cô kiểm tra'})];
  const typedOK=typed.join('|')==='Bạn trực lớp gặp khó khi xếp đồ.|Máy học từ ảnh bút.|Máy giúp gợi ý tên đồ.|Bạn ấy xem gợi ý. Nếu máy sai, cô kiểm tra.';
  return JSON.stringify({n,bad,shapeOK,typedOK,typed,maxProblem,maxOther});})()`));
if(!combos.shapeOK)throw Error('Each blank needs 3–4 full-phrase chips (no “…”)');reports.push('Every blank has 3–4 chips written as full phrases (no “…”)');
if(combos.bad.length)throw Error('Unnatural chip sentences: '+combos.bad.slice(0,12).join(' | '));
reports.push(`All ${combos.n} chip combinations make natural sentences: subject present, no “Bạn bạn”, no repeated word or phrase (longest Vấn đề sentence ${combos.maxProblem} tiếng; other sentences ≤ ${combos.maxOther} tiếng)`);
if(!combos.typedOK)throw Error('Typed frame words are not de-duplicated: '+combos.typed.join(' | '));reports.push('Typing the frame words again (“bạn …”, “AI học từ …”, “bạn ấy …”, “Nếu máy sai, …”) does not repeat them');

// Content must not reuse Lesson 4 Q7c options (labels read from the Lesson 4 page itself).
await nav('bai4_cai_tien.html');
const q7c=await e(`[...document.querySelectorAll('[data-improvement]')].map(b=>b.textContent.trim())`);
if(q7c.length!==3)throw Error('Could not read Lesson 4 Q7c options');
await nav(game);
await check(`(()=>{const fold=t=>t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d');const q7c=${JSON.stringify(q7c)}.map(fold);const D=PHONG_Y_TUONG_DATA;const texts=[...D.partA.a2.cards.map(c=>c.text),...D.partB.places.filter(p=>p.chips).flatMap(p=>p.chips.data.map(c=>c.text))].map(fold);return texts.every(t=>!q7c.some(q=>q.includes(t)||t.includes(q)))&&texts.every(t=>!['nhieu goc','thoi khoa bieu','mau xanh','mau nen'].some(w=>t.includes(w)));})()`,'No data card or chip repeats a Lesson 4 Q7c option');
await check(`(()=>{const p=PHONG_Y_TUONG_DATA.partB.places.find(x=>x.id==='vungcao');return p.situation.includes('giỏi tiếng Ê-đê')&&!/chưa hiểu/.test(JSON.stringify(p))&&PHONG_Y_TUONG_DATA.partC.samples[1].data.toLowerCase().includes('giọng nói và chữ viết')&&!/phổ thông/.test(JSON.stringify(p));})()`,'Highland case is written positively and keeps the 4.D1.MR1 voice-and-text example');
// Reduced motion: cards do not flip in 3D, Sóc stays still, scene change is a short fade, the lit piece keeps only its outline.
await media('',true);
await nav(game);await e(`localStorage.removeItem('ai4.bai3game.v1')`);await nav(game);await click('#start');
const g=await idxA1('generic');await click(`[data-a1="${g}"]`);
await check(`(()=>{const b=document.querySelector('[data-a1="${g}"]');return getComputedStyle(b.querySelector('.flip-inner')).transform==='none'&&getComputedStyle(b.querySelector('.back')).visibility==='visible'&&getComputedStyle(b.querySelector('.front')).visibility==='hidden';})()`,'Reduced motion: reason is shown without a 3D flip');
await click(`[data-a1="${await idxA1()}"]`);
await check(`(()=>{const s=document.querySelector('#board [data-slot="problem"]');const cs=getComputedStyle(s);return s.classList.contains('lit')&&parseFloat(cs.animationDuration)<0.01&&cs.boxShadow!=='none';})()`,'Reduced motion: the new piece is marked by its outline, without the bounce');
await check(`getComputedStyle(document.querySelector('.soc-art')).animationName==='none'&&getComputedStyle(document.querySelector('.soc-eyes')).animationName==='none'`,'Reduced motion: Sóc does not move');
await click('#a1-next');
await check(`getComputedStyle(document.querySelector('#wipe')).animationName==='fade'`,'Reduced motion: scene change is a quick fade, not a sweep');
await media();
await click('#a2 [data-back]');
await click('#a1-next');
await check(`getComputedStyle(document.querySelector('#wipe')).animationName==='wipe'`,'Normal motion: scene change sweeps a colour band');
// Corrupt storage.
await nav(game);await e(`localStorage.setItem('ai4.bai3game.v1','{bad')`);await nav(game);
await check(visible('#intro')+`&&document.querySelector('#storage-status').textContent==='Bài lưu cũ bị hỏng nên Sóc mở lại từ đầu.'`,'Corrupt saved state restarts gently at the welcome screen');
await e(`localStorage.setItem('ai4.bai3game.v1',JSON.stringify({v:1,view:'q6',m1:{solved:['x']},q5Done:true,ideas:'oops'}))`);await nav(game);
await check(visible('#intro')+`&&document.querySelector('[data-goto="b"]').disabled`,'Inconsistent saved state falls back to an unlocked screen');
// Bản lưu cũ (v1, luồng 4 màn) chuyển sang luồng mới, giữ phiếu Q5/Q6 đã làm.
await e(`localStorage.setItem('ai4.bai3game.v1',JSON.stringify({v:1,view:'q6',sound:false,m1:{solved:['rac','do','sach']},m2:{done:['rac','do','sach','vungcao'],trapFix:'data'},ideas:[{problem:'Ý cũ một: bạn trực nhật bỏ nhầm',data:'AI học từ ảnh chai lon',support:'AI gợi ý thùng'},{problem:'Ý cũ hai: bạn trực lớp xếp đồ lâu',data:'AI học từ ảnh bút thước',support:'AI gợi ý nhóm đồ'}],q5Done:true,q6:{index:0,problem:'Ý cũ một: bạn trực nhật bỏ nhầm',data:'AI học từ ảnh chai lon',result:'AI gợi ý thùng',user:'Bạn trực nhật',usage:'Bạn bỏ đúng thùng. Cô kiểm tra.',askIndex:1,revision:{field:'user',question:'Ai sẽ dùng?',before:'Bạn',after:'Bạn trực nhật'},done:true}}))`);await nav(game);
await check(visible('#profile-view')+`&&document.querySelector('#q5-text').textContent.includes('Ý cũ hai')&&!document.querySelector('#q6-card').hidden&&document.querySelectorAll('#badges li.earned').length===4&&JSON.parse(localStorage.getItem('ai4.bai3game.v1')).v===2&&JSON.parse(localStorage.getItem('ai4.bai3game.v1')).ideas[0].place==='cu'`,'A saved game from the old 4-level flow (v1) opens at the profile with its Q5/Q6 sheets kept');

// Blocked storage: whole core path still works.
const blocked=await c('Page.addScriptToEvaluateOnNewDocument',{source:`Object.defineProperty(window,'localStorage',{configurable:true,get(){throw new DOMException('Blocked for QA','SecurityError')}});`});
await nav(game);
await check(visible('#intro')+`&&document.querySelector('#storage-status').textContent==='Máy này chưa lưu được bài. Em nhớ chép phiếu nhé.'`,'Blocked storage shows a calm notice');
await playCore();
await check(`document.querySelector('#q5-text').textContent.includes('xếp đồ thất lạc rất lâu')`,'Core path completes with blocked storage');
await c('Page.removeScriptToEvaluateOnNewDocument',{identifier:blocked.identifier});

// SCORM 1.2 mock: completed only after Phần B (Q5), never any score.
const mock=await c('Page.addScriptToEvaluateOnNewDocument',{source:`window.__scorm={sets:[],calls:[]};const store={'cmi.core.lesson_mode':'normal','cmi.core.lesson_status':'not attempted','cmi.suspend_data':''};window.API={LMSInitialize(){__scorm.calls.push('init');return 'true'},LMSGetValue(k){return store[k]??''},LMSSetValue(k,v){__scorm.sets.push([k,String(v)]);store[k]=String(v);return 'true'},LMSCommit(){__scorm.calls.push('commit');return 'true'},LMSFinish(){__scorm.calls.push('finish');return 'true'},LMSGetLastError(){return '0'},LMSGetErrorString(){return ''},LMSGetDiagnostic(){return ''}};`});
await nav(game);await e(`localStorage.removeItem('ai4.bai3game.v1')`);await nav(game);await startGame();
await check(`__scorm.calls[0]==='init'&&document.documentElement.classList.contains('in-lms')&&!document.querySelector('#home-link').getClientRects().length`,'SCORM API found; links leaving the package hidden');
await playA();
await buildIdea('do',{who:0,hard:'xếp đồ thất lạc rất lâu',data:0,support:0});
await click('[data-place="sach"]');await setBlank('who',0);await setBlank('hard',1);await nextOf('b1');await setBlank('data',0);await nextOf('b2');await setBlank('support','gợi ý ngăn sách cho bạn');await nextOf('b3');await until(visible('#b4'));
await check(`__scorm.sets.length>0&&!__scorm.sets.some(([k,v])=>k==='cmi.core.lesson_status'&&v==='completed')&&[...__scorm.sets].reverse().find(([k])=>k==='cmi.core.lesson_location')[1]==='man-b'`,'SCORM stays incomplete until the second idea is confirmed (location man-b)');
await click('#b4-done');await until(visible('#profile-view'));
await check(`(()=>{const last=k=>[...__scorm.sets].reverse().find(([key])=>key===k)?.[1];return last('cmi.core.lesson_status')==='completed'&&last('cmi.objectives.0.status')==='completed'&&last('cmi.objectives.1.status')==='not attempted'&&last('cmi.core.lesson_location')==='man-ho-so'&&__scorm.calls.includes('commit');})()`,'SCORM reports completed after Phần B (Q5)');
await check(`document.querySelector('#q5-to-bai4').href==='https://tungmai510.github.io/KhoaHocAI_A3.4/bai4_cai_tien.html'&&document.querySelector('#q5-to-bai4').target==='_blank'`,'In LMS, Lesson 4 opens in a new tab so the SCORM session stays');
async function playC(user,use,wrong,edit){await click('#q5-to-q6');await click('[data-c-idea="0"]');await setBlank('user',user);await click('#c2-next');await setBlank('use',use);await setBlank('wrong',wrong);await click('#c3-next');await click('[data-l4-field="user"]');await fill('#l4-edit-text',edit);await click('#l4-save');await until(visible('#q6-card'));}
await playC(0,0,1,'Bạn trực lớp và cô chủ nhiệm');
await check(`(()=>{const last=k=>[...__scorm.sets].reverse().find(([key])=>key===k)?.[1];return last('cmi.objectives.1.id')==='Q6-mo-rong'&&last('cmi.objectives.1.status')==='completed'&&last('cmi.core.lesson_status')==='completed';})()`,'Q6 extension recorded separately as objective 1');
await check(`!__scorm.sets.some(([k])=>/score/i.test(k))`,'SCORM never sends any score');
await check(`(()=>{const s=JSON.parse([...__scorm.sets].reverse().find(([k])=>k==='cmi.suspend_data')[1]);return s.v===2&&s.q6.done===true&&s.ideas.length===2&&JSON.stringify(s).length<=4000;})()`,'suspend_data keeps resumable progress under 4000 characters');
await c('Page.removeScriptToEvaluateOnNewDocument',{identifier:mock.identifier});

// suspend_data limit: long answers are clipped only in the LMS copy; ideas and completion survive a reload from the LMS.
const persistentLms=run=>`(()=>{const K='__lms_${'${run}'}';const store=JSON.parse(sessionStorage.getItem(K)||'null')||{'cmi.core.lesson_mode':'normal','cmi.core.lesson_status':'not attempted','cmi.suspend_data':''};const save=()=>sessionStorage.setItem(K,JSON.stringify(store));window.__lmsStore=store;window.API={LMSInitialize(){return 'true'},LMSGetValue(k){return store[k]??''},LMSSetValue(k,v){store[k]=String(v);save();return 'true'},LMSCommit(){return 'true'},LMSFinish(){return 'true'},LMSGetLastError(){return '0'},LMSGetErrorString(){return ''},LMSGetDiagnostic(){return ''}};})();`.replace('${run}',run);
async function playToQ5(ideas){await playA();await buildIdea('do',ideas[0]);await buildIdea('tunghi',ideas[1]);await until(visible('#profile-view'));}
async function withLms(run,body){
  await nav(game);await e(`localStorage.removeItem('ai4.bai3game.v1')`);
  const script=await c('Page.addScriptToEvaluateOnNewDocument',{source:persistentLms(run+Date.now())});
  try{await nav(game);await startGame();await body();}
  finally{await c('Page.removeScriptToEvaluateOnNewDocument',{identifier:script.identifier});}
}
const fitN=(text,pad,n)=>text.padEnd(n-1,pad).slice(0,n-1)+'x'; // exactly n characters
await withLms('a',async()=>{
  const ideas=[{who:fitN('trực nhật lớp Bốn',' và',40),hard:fitN('bỏ nhầm chai lon',' và còn nữa',120),data:fitN('ảnh chai lon có tên',' và còn nữa',140),support:fitN('gợi ý thùng đúng',' và còn nữa',140)},{who:fitN('trực lớp Bốn',' và',40),hard:fitN('xếp đồ rất lâu',' và còn nữa',120),data:fitN('ảnh bút thước áo',' và còn nữa',140),support:fitN('gợi ý nhóm đồ',' và còn nữa',140)}];
  await playToQ5(ideas);
  await check(`(()=>{const raw=__lmsStore['cmi.suspend_data'];const s=JSON.parse(raw);return raw.length<=4000&&s.q5Done===true&&s.ideas[0].problem.length===MAX_P&&s.ideas[1].support.length>=140;})()`.replace('MAX_P',String(Math.min(200,`Bạn ${ideas[0].who} gặp khó khi ${ideas[0].hard}.`.length))),'Long answers fit suspend_data without clipping');
  await e(`localStorage.removeItem('ai4.bai3game.v1')`);await nav(game);await until(visible('#profile-view'));
  await check(`document.querySelector('#q5-text').textContent.includes(${JSON.stringify(ideas[0].who.slice(0,30))})&&__lmsStore['cmi.core.lesson_status']==='completed'`,'Q5 sheet restored from suspend_data alone, still completed');
});
await withLms('b',async()=>{
  const q=(text,n)=>fitN(text+' ','"',n);
  await playToQ5([{who:q('trực nhật',40),hard:q('chai lon',120),data:q('ảnh chai và lon',140),support:q('gợi ý thùng đúng',140)},{who:q('trực lớp',40),hard:q('đồ thất lạc',120),data:q('ảnh bút và thước',140),support:q('gợi ý nhóm đồ',140)}]);
  await playC(q('Bạn trực nhật',60),q('xem gợi ý',90),q('cô kiểm tra',90),q('Bạn trực nhật và cô giáo',200));
  await check(`JSON.stringify(JSON.parse(localStorage.getItem('ai4.bai3game.v1'))).length>4000`,'Quote-heavy answers really exceed 4000 characters as JSON');
  await check(`(()=>{const raw=__lmsStore['cmi.suspend_data'];const s=JSON.parse(raw);return raw.length<=4000&&s.q5Done===true&&s.q6.done===true&&s.ideas.every(a=>a.problem&&a.data&&a.support)&&s.ideas[0].problem.startsWith('Bạn trực nhật')&&s.ideas[0].problem.length<JSON.parse(localStorage.getItem('ai4.bai3game.v1')).ideas[0].problem.length;})()`,'Over-long suspend_data is clipped field by field, keeping ideas and completion');
  await check(`JSON.parse(localStorage.getItem('ai4.bai3game.v1')).ideas[0].problem.length===178&&JSON.parse(localStorage.getItem('ai4.bai3game.v1')).ideas[0].parts.hard.length===120`,'Local copy keeps the full answers');
  await e(`localStorage.removeItem('ai4.bai3game.v1')`);await nav(game);await until(visible('#q6-card'));
  await check(`document.querySelector('#q6-text').textContent.includes('Bạn trực nhật')&&__lmsStore['cmi.core.lesson_status']==='completed'&&__lmsStore['cmi.objectives.1.status']==='completed'`,'Q6 sheet restored from clipped suspend_data, statuses kept');
  await check(`document.querySelector('#q5-text').textContent.includes('Bạn trực nhật')&&document.querySelector('#q5-text').textContent.includes('Bạn trực lớp')`,'Q5 sheet still shows both clipped ideas');
});

// No LMS: game still runs as a normal page and resumes saved progress.
await nav(game);
await check(`!document.documentElement.classList.contains('in-lms')&&!!document.querySelector('#home-link').getClientRects().length`,'Without LMS the game runs as a normal web page');
// Moodle iframe size 1000×540: no horizontal overflow in any part; C4 revision box tall enough, Save visible after scrolling.
await c('Emulation.setDeviceMetricsOverride',{width:1000,height:540,deviceScaleFactor:1,mobile:false});
await nav(game);
for(const step of ['a','b','c']){await click(`[data-goto="${step}"]`);await noOverflow('1000×540 part '+step.toUpperCase());}
await nav(game);await click('[data-goto="c"]');await until(visible('#profile-view'));await click('#q6-edit');
await until(visible('#c2'));await screenshot('bai3-redesign/dot6-c2-1000x540');
await click('#c2-next');await click('#c3-next');await until(visible('#c4'));await click('[data-l4-field="data"]');await e('scrollTo(0,0)');
await fill('#l4-edit-text','Bản rõ hơn: '.padEnd(199,'chữ dài ')+'.');
await check(`(()=>{const a=document.querySelector('#l4-edit-text'),lh=parseFloat(getComputedStyle(a).lineHeight);return a.clientHeight>=4*lh&&a.scrollHeight<=a.clientHeight+1&&a.value.length===200;})()`,'1000×540: “Bản rõ hơn” box is at least 4 lines with no inner scrollbar (page may scroll)');
await pause(300);
await check(`getComputedStyle(document.documentElement).scrollbarGutter==='stable'&&(()=>{const t=document.querySelector('#l4-edit-text');return t.scrollHeight<=t.clientHeight+1;})()`,'1000×540: page keeps a stable scrollbar gutter, so the grown box still has no inner scrollbar a moment later');
await check(`(()=>{const b=document.querySelector('#l4-save');b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1&&b.getClientRects().length>0;})()`,'1000×540: the Save button is visible after scrolling');
await e('scrollTo(0,0)');
await screenshot('bai3-redesign/dot6-c4-1000x540');
await check(bubbleInView,'1000×540: Sóc’s bubble is fully inside the frame (C4)');
// Narrowest supported width: every screen fits 320px.
await c('Emulation.setDeviceMetricsOverride',{width:320,height:640,deviceScaleFactor:1,mobile:true});
await nav(game);await click('[data-goto="c"]');await until(visible('#profile-view'));
await noOverflow('320px profile');
for(const step of ['a','b','c']){await click(`[data-goto="${step}"]`);await noOverflow('320px part '+step.toUpperCase());}
await click('#q5-edit');await until(visible('#b4'));await click('#b4-redo');await until(visible('#b1'));await noOverflow('320px B1 frame');
await click('#b1 [data-back]');await noOverflow('320px B0');
await screenshot('bai3-320-b0');
// 1000×540, lượt chơi mới: bảng trống khi bắt đầu ý tưởng (ảnh dot7-b1-1000x540).
await c('Emulation.setDeviceMetricsOverride',{width:1000,height:540,deviceScaleFactor:1,mobile:false});
await nav(game);await e(`localStorage.removeItem('ai4.bai3game.v1')`);await nav(game);await startGame();
await noOverflow('1000×540 A1');await screenshot('bai3-redesign/dot7-a1-1000x540');
await playA();await noOverflow('1000×540 B0');await check(`!document.querySelector('#board .slot.filled')`,'1000×540: B0 of idea 1 starts with an empty board');await screenshot('bai3-redesign/dot7-b0-1000x540');
await click('[data-place="do"]');await until(visible('#b1'));await noOverflow('1000×540 B1');
await check(`document.querySelector('#progress-label').textContent.includes('Bước 1/3')&&!document.querySelector('#board .slot.filled')&&[...document.querySelectorAll('#board .slot')].every(s=>getComputedStyle(s).borderTopStyle==='dashed')`,'1000×540: B1 (Bước 1/3) of a new idea shows an empty dashed board, no ✓');
await screenshot('bai3-redesign/dot7-b1-1000x540');
await setBlank('who',0);await setBlank('hard',0);
await check(`${slotFilled('problem')}&&!${slotFilled('data')}&&!${slotFilled('support')}`,'1000×540: filling B1 adds only the “Vấn đề” piece');
await screenshot('bai3-redesign/dot7-b1-ghep-1000x540');

if(errors.length)throw Error(errors.join(';'));
const missing=SCENES.filter(k=>typeof sceneWords[k]!=='number');
if(missing.length)throw Error('Scenes not measured: '+missing.join(', '));
const wordTable=SCENES.map(k=>({scene:k,dot5:WORDS_DOT5[k]??null,after:sceneWords[k]}));
console.log('\nSố tiếng hiển thị mỗi cảnh (1366×900, lúc mở cảnh)\n| Cảnh | Đợt 5 (cảnh tương ứng) | Đợt 6 |\n| --- | ---: | ---: |\n'+wordTable.map(r=>'| '+r.scene+' | '+(r.dot5??'—')+' | '+r.after+' |').join('\n')+'\n');
await fs.writeFile('.preview/bai3-game-test-results.json',JSON.stringify({checks:reports.length,errors,wordTable,combos:{n:combos.n,maxProblem:combos.maxProblem,maxOther:combos.maxOther},reports},null,2));
console.log(JSON.stringify({checks:reports.length,errors}));
} catch(error) {
  await fs.writeFile('.preview/bai3-game-test-results.json',JSON.stringify({failed:String(error.message||error),checks:reports.length,errors,reports},null,2)).catch(()=>{});
  throw error;
} finally {socket.close();}
