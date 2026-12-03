/*! companion-notes-meme-callig-v1 */
(function
(w,d){
  /* Calligraphy DOM removed from Notes — skip callig paths */
  var __NOTES_NO_CALLIG__ = true;

"use strict";
if(w.__COMPANION_NOTES_MEME_CALLIG_V1__)return;
w.__COMPANION_NOTES_MEME_CALLIG_V1__="20261202MC1";
;
w.memeState=memeState;
var memeGreetIdx=0;
var MEME_URDU_GREETINGS=w.MEME_URDU_GREETINGS||[];
try{MEME_URDU_GREETINGS=[
{kind:'morning',top:'اسلام علیکم',mid:'صبح بخیر',bottom:'سدا آباد رہیں سلامت رہیں مسکراتے رہیں',ameen:'آمین یا رب العالمین',en:'Assalamu alaikum · Good morning · May you stay prosperous, safe, and smiling'},
{kind:'morning',top:'السلام علیکم ورحمۃ اللہ',mid:'صبح بخیر',bottom:'اللہ آپ کے دن کو خیروبرکت سے بھر دے',ameen:'آمین',en:'May Allah fill your day with goodness and barakah'},
{kind:'morning',top:'اسلام علیکم',mid:'صبح بخیر',bottom:'اللہ آپ کی حفاظت کرے اور روزی میں برکت دے',ameen:'آمین یا اللہ',en:'May Allah protect you and bless your provision'},
{kind:'morning',top:'السلام علیکم',mid:'نیک صبح',bottom:'اللہ دل کو سکون اور راستے کو روشن رکھے',ameen:'آمین',en:'May Allah grant the heart peace and light the path'},
{kind:'morning',top:'اسلام علیکم',mid:'صبح بخیر',bottom:'شکر کے ساتھ نیا دن — اللہ مدد فرمائے',ameen:'آمین',en:'A new day with gratitude — may Allah help you'},
{kind:'morning',top:'السلام علیکم',mid:'صبح بخیر و دعا',bottom:'اَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ',ameen:'رب العالمین',en:'We have entered morning and the dominion belongs to Allah'},
{kind:'evening',top:'اسلام علیکم',mid:'شب بخیر',bottom:'اللہ آپ کو سکون والی رات دے',ameen:'آمین',en:'May Allah grant you a peaceful night'},
{kind:'evening',top:'السلام علیکم',mid:'شب بخیر',bottom:'ہمارے اور آپ کے گناہ معاف فرما',ameen:'آمین یا رب',en:'May He forgive us and you'},
{kind:'salam',top:'السلام علیکم ورحمۃ اللہ وبرکاتہ',mid:'دعا گو',bottom:'اللہ آپ کو خوش رکھے',ameen:'آمین',en:'Peace and mercy — may Allah keep you happy'},
{kind:'salam',top:'اسلام علیکم',mid:'اللہ حافظ',bottom:'اللہ کی امان میں',ameen:'آمین',en:'Fi amanillah'}
];
var memeGreetIdx=0;; if(typeof MEME_URDU_GREETINGS!=="undefined")w.MEME_URDU_GREETINGS=MEME_URDU_GREETINGS;}catch(e){}
function calligFont(){
  var s=calligState.script||'naskh';
  if(s==='kufi') return "700 120px 'Reem Kufi', sans-serif";
  if(s==='ruqaa') return "700 120px 'Aref Ruqaa', serif";
  if(s==='thuluth') return "700 130px 'Lateef', serif";
  return "700 120px 'Amiri', 'Scheherazade New', serif";
}
w.calligFont=calligFont;
function calligGetCtx(){
  var c=document.getElementById('callig-canvas'); if(!c) return null;
  return c.getContext('2d');
}
w.calligGetCtx=calligGetCtx;
function calligDrawGuide(){
  var c=document.getElementById('callig-canvas'); if(!c) return;
  var ctx=c.getContext('2d');
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle='#f7f3eb';
  ctx.fillRect(0,0,c.width,c.height);
  /* baseline grid */
  ctx.strokeStyle='rgba(13,79,60,0.12)';
  ctx.lineWidth=1;
  for(var y=40;y<c.height;y+=40){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(c.width,y); ctx.stroke(); }
  if(calligState.guide){
    ctx.save();
    ctx.fillStyle='rgba(13,79,60,0.14)';
    ctx.font=calligFont();
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.direction='rtl';
    ctx.fillText(calligState.glyph||'ا', c.width/2, c.height/2);
    ctx.restore();
  }
  /* redraw strokes */
  (calligState.strokes||[]).forEach(function(st){
    if(!st||st.length<2) return;
    ctx.strokeStyle=st.ink||calligState.ink;
    ctx.lineWidth=st.size||calligState.size;
    ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(st[0].x, st[0].y);
    for(var i=1;i<st.length;i++) ctx.lineTo(st[i].x, st[i].y);
    ctx.stroke();
  });
}
w.calligDrawGuide=calligDrawGuide;
function calligPos(ev,c){
  var r=c.getBoundingClientRect();
  var t=(ev.touches&&ev.touches[0])||(ev.changedTouches&&ev.changedTouches[0])||ev;
  var x=(t.clientX-r.left)*(c.width/r.width);
  var y=(t.clientY-r.top)*(c.height/r.height);
  return {x:x,y:y};
}
w.calligPos=calligPos;
function calligStart(ev){
  var c=document.getElementById('callig-canvas'); if(!c) return;
  ev.preventDefault();
  calligState.drawing=true;
  var p=calligPos(ev,c);
  calligState.cur=[{x:p.x,y:p.y}];
  calligState.cur.ink=calligState.ink;
  calligState.cur.size=calligState.size;
}
w.calligStart=calligStart;
function calligMove(ev){
  if(!calligState.drawing) return;
  var c=document.getElementById('callig-canvas'); if(!c) return;
  ev.preventDefault();
  var p=calligPos(ev,c);
  var cur=calligState.cur; if(!cur) return;
  cur.push(p);
  var ctx=c.getContext('2d');
  ctx.strokeStyle=calligState.ink;
  ctx.lineWidth=calligState.size;
  ctx.lineCap='round'; ctx.lineJoin='round';
  var n=cur.length;
  if(n>=2){
    ctx.beginPath();
    ctx.moveTo(cur[n-2].x, cur[n-2].y);
    ctx.lineTo(cur[n-1].x, cur[n-1].y);
    ctx.stroke();
  }
}
w.calligMove=calligMove;
function calligEnd(ev){
  if(!calligState.drawing) return;
  calligState.drawing=false;
  if(calligState.cur && calligState.cur.length>1){
    calligState.strokes.push(calligState.cur);
  }
  calligState.cur=null;
}
w.calligEnd=calligEnd;
function calligClear(){ calligState.strokes=[]; calligDrawGuide(); }
w.calligClear=calligClear;
function calligUndo(){ calligState.strokes.pop(); calligDrawGuide(); }
w.calligUndo=calligUndo;
function calligToggleGuide(){ calligState.guide=!calligState.guide; calligDrawGuide(); }
w.calligToggleGuide=calligToggleGuide;
function calligSetScript(v){ calligState.script=v||'naskh'; calligDrawGuide(); }
w.calligSetScript=calligSetScript;
function calligSetGlyph(v){ calligState.glyph=v||'ا'; calligDrawGuide(); }
w.calligSetGlyph=calligSetGlyph;
function calligSurprise(){
  var glyphs=['ا','ب','ت','ك','ل','م','ن','ه','و','ي','الله','رحمن','رحيم','محمد','صبر','شكر'];
  var scripts=['naskh','kufi','ruqaa','thuluth'];
  calligState.glyph=glyphs[Math.floor(Math.random()*glyphs.length)];
  calligState.script=scripts[Math.floor(Math.random()*scripts.length)];
  var ge=document.getElementById('callig-glyph'); if(ge) ge.value=calligState.glyph.length<=2?calligState.glyph:'ا';
  var se=document.getElementById('callig-script'); if(se) se.value=calligState.script;
  calligState.strokes=[];
  calligDrawGuide();
}
w.calligSurprise=calligSurprise;
function calligInit(){
  var c=document.getElementById('callig-canvas'); if(!c) return;
  calligDrawGuide();
  c.onmousedown=calligStart; c.onmousemove=calligMove; c.onmouseup=calligEnd; c.onmouseleave=calligEnd;
  c.ontouchstart=calligStart; c.ontouchmove=calligMove; c.ontouchend=calligEnd;
}
w.calligInit=calligInit;
function memeDraw(){const canvas=memeGetCanvas();if(!canvas)return;const ctx=canvas.getContext('2d');const w=canvas.width;const h=canvas.height;ctx.clearRect(0,0,w,h);if(memeState.img){const iw=memeState.img.width;const ih=memeState.img.height;const scale=Math.max(w/iw,h/ih);const dw=iw*scale;const dh=ih*scale;const dx=(w-dw)/2;const dy=(h-dh)/2;ctx.drawImage(memeState.img,dx,dy,dw,dh);}else{const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,memeState.blankColor1||'#0f4c3a');g.addColorStop(1,memeState.blankColor2||'#1a2a22');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);if(!(memeState.top||memeState.mid||memeState.bottom||(document.getElementById('meme-top-input')||{}).value)){const light=/^#([fFeE]|[a-fA-F0-9][fFeE])/.test(memeState.blankColor1||'');ctx.fillStyle=light?'rgba(0,0,0,0.25)':'rgba(255,255,255,0.18)';ctx.font='600 20px Inter, system-ui, sans-serif';ctx.textAlign='center';ctx.fillText('Blank background — pick a color or add text',w/2,h/2);}}function drawCaption(text,yRatio,lineSize){const raw=(text||'').trim();if(!raw)return;const style=memeState.style||'outline';const outline=style==='none'?0:(style==='soft'?Math.max(1,memeState.outline*0.5):memeState.outline);const maxWidth=w*0.92;const baseSize=(lineSize!=null?lineSize:memeState.fontSize)||42;const paragraphs=raw.split(/\n+/).map(p=>p.trim()).filter(Boolean);const lines=[];paragraphs.forEach(para=>{const isArabic=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(para);const isRef=/^Qur[’']an\s+\d+/i.test(para)||/^\d+:\d+/.test(para)||/Bukhari|Muslim|Tirmidhi|Abu Dawud|Qur’an/i.test(para);const upper=!(isArabic||isRef||memeState.font==='serif'||memeState.font==='sans');const t=upper?para.toUpperCase():para;const fontSize=isRef?Math.max(14,Math.round(baseSize*0.55)):(isArabic?Math.max(baseSize,Math.round(baseSize*1.05)):baseSize);const stack=memeFontStack(memeState.font,isArabic);ctx.font=(isRef?'600 ':'700 ')+fontSize+'px '+stack;const words=t.split(/\s+/);let line='';words.forEach(word=>{const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push({text:line,fontSize:fontSize,arabic:isArabic,ref:isRef,stack:stack});line=word;}else{line=test;}});if(line)lines.push({text:line,fontSize:fontSize,arabic:isArabic,ref:isRef,stack:stack});});let blockH=0;lines.forEach(ln=>{blockH+=ln.fontSize*1.18;});let y=yRatio*h-blockH/2;lines.forEach(ln=>{const lh=ln.fontSize*1.18;y+=lh/2;ctx.font=(ln.ref?'600 ':'700 ')+ln.fontSize+'px '+ln.stack;ctx.direction=ln.arabic?'rtl':'ltr';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';let fill='#fff';let stroke='#000';if(style==='gold'){fill='#f5e6a8';stroke='#3d2a0a';}else if(style==='ink'){fill='#1a1a1a';stroke='rgba(255,255,255,0.35)';}else if(style==='soft'){fill='#fff';stroke='rgba(0,0,0,0.45)';}else if(style==='glass'){fill='rgba(255,255,255,0.92)';stroke='rgba(0,0,0,0.25)';}if(ln.ref&&style!=='ink')fill='rgba(255,255,220,0.95)';if(outline>0||style==='soft'){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1.5,outline*(ln.ref?1.1:2));if(style==='soft'){ctx.shadowColor='rgba(0,0,0,0.55)';ctx.shadowBlur=8;ctx.shadowOffsetY=3;}ctx.strokeText(ln.text,w/2,y);}ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.fillStyle=fill;ctx.fillText(ln.text,w/2,y);y+=lh/2;});}if(typeof memeApplyGrade==='function')memeApplyGrade(ctx,w,h);
drawCaption(memeState.top,memeState.topY,memeState.topSize||memeState.fontSize);drawCaption(memeState.mid,memeState.midY,memeState.midSize||memeState.fontSize);drawCaption(memeState.bottom,memeState.bottomY,memeState.bottomSize||memeState.fontSize);
if(Number(memeState.vignette)>0){var vig=Number(memeState.vignette);var vg=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*0.2,w/2,h/2,Math.max(w,h)*0.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,'+(0.12+vig*0.65)+')');ctx.fillStyle=vg;ctx.fillRect(0,0,w,h);}

try{memePaintWatermark(ctx,w,h);}catch(e){}
try{memeUpdateWmLink()}catch(e){}
}
w.memeDraw=memeDraw;
function memeDownload(){
  /* Pure file download only */
  var canvas = memeGetCanvas();
  if(!canvas){ alert('Canvas not ready'); return; }
  try{ memeDraw(); }catch(e){}
  var filename = 'clarity-meme-' + Date.now() + '.png';

  function forceAnchorDownload(href, name){
    var a = document.createElement('a');
    a.href = href;
    a.download = name;
    a.target = '_blank';
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ try{ document.body.removeChild(a); }catch(e){} }, 1500);
  }

  function fromDataUrl(){
    try{
      var data = canvas.toDataURL('image/png');
      forceAnchorDownload(data, filename);
    }catch(e){
      alert('Download failed. Use 📤 Share, or open this page in Chrome/Safari (not an in-app browser).');
    }
  }

  try{
    if(canvas.toBlob){
      canvas.toBlob(function(blob){
        if(!blob){ fromDataUrl(); return; }
        try{
          var url = URL.createObjectURL(blob);
          forceAnchorDownload(url, filename);
          setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} }, 4000);
        }catch(e){ fromDataUrl(); }
      }, 'image/png');
      return;
    }
  }catch(e){}
  fromDataUrl();
}
w.memeDownload=memeDownload;
function memeSurpriseMe(){
  try{
    var ratios=['4:5','1:1','9:16','4:3','16:9'];
    var grades=['night','warm','mist','parchment','none'];
    var styles=['gold','outline','glass','soft','ink'];
    var fonts=['serif','impact','arabic','sans'];
    var r=ratios[Math.floor(Math.random()*ratios.length)];
    var g=grades[Math.floor(Math.random()*grades.length)];
    var s=styles[Math.floor(Math.random()*styles.length)];
    var f=fonts[Math.floor(Math.random()*fonts.length)];
    memeState.ratio=r;memeState.grade=g;memeState.style=s;memeState.font=f;
    var base=Math.max(30, Math.min(44, (memeState.fontSize||36)));
    memeState.fontSize=base;
    memeState.topSize=base;
    memeState.midSize=base;
    memeState.bottomSize=Math.max(20, Math.round(base*0.82));
    memeState.outline=Math.max(3, memeState.outline||4);
    memeState.topY=0.16;memeState.midY=0.48;memeState.bottomY=0.80;
    try{
      ['top','mid','bottom'].forEach(function(k){
        var el=document.getElementById('meme-size-'+k);
        var lab=document.getElementById('meme-size-'+k+'-val');
        var n=memeState[k+'Size'];
        if(el)el.value=n; if(lab)lab.textContent=String(n);
      });
      var sizeEl=document.getElementById('meme-size'); if(sizeEl)sizeEl.value=base;
      var lab=document.getElementById('meme-size-val'); if(lab)lab.textContent=String(base);
      var outEl=document.getElementById('meme-outline'); if(outEl)outEl.value=memeState.outline;
      var ol=document.getElementById('meme-outline-val'); if(ol)ol.textContent=String(memeState.outline);
    }catch(e){}
    var re=document.getElementById('meme-ratio'); if(re)re.value=r;
    var ge=document.getElementById('meme-grade'); if(ge)ge.value=g;
    var se=document.getElementById('meme-style'); if(se)se.value=s;
    var fe=document.getElementById('meme-font'); if(fe){try{fe.value=f;}catch(e){}}
    try{ if(typeof memeSetRatio==='function') memeSetRatio(r); }catch(e){}
    try{ if(typeof memeSetGrade==='function') memeSetGrade(g); }catch(e){}
    try{ if(typeof memeSetFont==='function') memeSetFont(f); }catch(e){ memeState.font=f; }
    try{ if(typeof memeSetStyle==='function') memeSetStyle(s); }catch(e){ memeState.style=s; }
    var packs=[
      {top:'If I die tonight…',mid:'What light have I sent ahead?',bottom:'— Clarity'},
      {top:'The grave is a long stay',mid:'Send light before you arrive',bottom:'Qur’an · Sunnah'},
      {top:'Speak good — or remain silent',mid:'Whoever believes in Allah and the Last Day',bottom:'Bukhari · Muslim'},
      {top:'Hasbiyallāhu wa niʿmal-wakīl',mid:'Allah is sufficient for us',bottom:'Qur’an 3:173'},
      {top:'A small deed, done always',mid:'Is more beloved than a burst that dies',bottom:'Bukhari · Muslim'},
      {top:'Lower the wing of mercy',mid:'To your parents — even if it is hard',bottom:'Qur’an 17:24'},
      {top:'Remember the destroyer of pleasures',mid:'Then do one sincere deed now',bottom:'— Hadith'},
      {top:'Rabbana atina fid-dunya hasanah',mid:'Wa fil-akhirati hasanah wa qina adhaban-nar',bottom:'Qur’an 2:201'}
    ];
    var pick=packs[Math.floor(Math.random()*packs.length)];
    memeState.top=pick.top; memeState.mid=pick.mid; memeState.bottom=pick.bottom;
    var t=document.getElementById('meme-top-input'); if(t)t.value=pick.top;
    var m=document.getElementById('meme-mid-input'); if(m)m.value=pick.mid;
    var b=document.getElementById('meme-bottom-input'); if(b)b.value=pick.bottom;

    function finish(){
      try{ if(typeof memePositionBoxes==='function') memePositionBoxes(); }catch(e){}
      try{ if(typeof memeAutoFitSizes==='function') memeAutoFitSizes(); }catch(e){}
      try{ memeDraw(); }catch(e){}
      try{ memeUpdateWmLink(); }catch(e){}
      try{
        /* Only keys that exist in MEME_BG_POOLS */
        if(typeof memeFetchBg==='function' && Math.random()>0.30){
          var cats=['nature','flowers','holy','spirit'];
          memeFetchBg(cats[Math.floor(Math.random()*cats.length)]);
        } else if(typeof memeSetBlankColor==='function'){
          var pairs=[['#0f4c3a','#1a2a22'],['#1a2830','#0c1410'],['#3d2a0a','#1a1208'],['#0d2137','#1a3a4a']];
          var p=pairs[Math.floor(Math.random()*pairs.length)];
          memeState.blankColor1=p[0]; memeState.blankColor2=p[1];
          memeState.img=null; memeDraw();
        }
      }catch(e){}
    }

    /* Optional live verse — silent if Journey not loaded (no alert during Surprise) */
    try{
      var hasVerse = (typeof currentJourneyVerse!=='undefined' && currentJourneyVerse && currentJourneyVerse.en);
      if(hasVerse && typeof memeFillFromJourneyVerse==='function' && Math.random()>0.50){
        var p1=memeFillFromJourneyVerse(true);
        if(p1 && typeof p1.then==='function'){ p1.then(finish).catch(finish); }
        else { setTimeout(finish, 400); }
      } else {
        finish();
      }
    }catch(e){ finish(); }
  }catch(err){
    console.warn('memeSurpriseMe', err);
    try{ memeDraw(); }catch(e2){}
  }
}
w.memeSurpriseMe=memeSurpriseMe;
function memeFetchBg(kind){if(kind==='blank'){memeShowBlankPalette();return;}const pal=document.getElementById('meme-palette');if(pal)pal.style.display='none';const pool=MEME_BG_POOLS[kind];if(!pool||!pool.length)return;const btnIds={nature:'meme-nature-btn',flowers:'meme-flowers-btn',holy:'meme-holy-btn',spirit:'meme-spirit-btn',dynamic:'meme-dynamicbg-btn',night:'meme-night-btn',water:'meme-water-btn'};const btn=document.getElementById(btnIds[kind]||'');const labels={nature:'🌿 Nature',flowers:'🌸 Flowers',holy:'🕌 Holy places',spirit:'✨ Spiritual',dynamic:'🎬 Dynamic',night:'🌙 Night',water:'🌊 Water'};memeLastBgKind=kind;if(btn){btn.disabled=true;btn.textContent='Fetching…';}memeBgIdx[kind]=(memeBgIdx[kind]+1)%pool.length;const base=pool[memeBgIdx[kind]];const url=base+(base.indexOf('?')>=0?'&':'?')+'cb='+Date.now();const img=new Image();img.crossOrigin='anonymous';img.onload=function(){memeState.img=img;memeDraw();memeBumpUse(kind);if(btn){btn.disabled=false;btn.innerHTML=labels[kind]+' <span class="meme-use-count" id="meme-cnt-'+kind+'">'+(memeGetUses()[kind]||0)+'</span>';}};img.onerror=function(){memeLoadImageFromUrl(base,'Could not fetch image. Try again or pick another category.');memeBumpUse(kind);if(btn){btn.disabled=false;btn.innerHTML=labels[kind]+' <span class="meme-use-count" id="meme-cnt-'+kind+'">'+(memeGetUses()[kind]||0)+'</span>';}};img.src=url;}
w.memeFetchBg=memeFetchBg;
function memeGetCanvas(){return document.getElementById('meme-canvas');}
w.memeGetCanvas=memeGetCanvas;
function memeFitCanvasToStage(){const canvas=memeGetCanvas();const stage=document.getElementById('meme-stage');if(!canvas||!stage)return;const targetW=800;const targetH=600;if(canvas.width!==targetW||canvas.height!==targetH){canvas.width=targetW;canvas.height=targetH;}memePositionBoxes();memeDraw();}
w.memeFitCanvasToStage=memeFitCanvasToStage;
function memeFontStack(font, isArabic){
  var f = font || 'arabic';
  if(f==='impact') return 'Impact, Haettenschweiler, Arial Black, sans-serif';
  if(f==='sans') return 'Inter, system-ui, sans-serif';
  if(f==='serif') return "'Cormorant Garamond', Georgia, serif";
  if(f==='kufi') return "'Reem Kufi', 'Scheherazade New', sans-serif";
  if(f==='ruqaa') return "'Aref Ruqaa', 'Amiri', serif";
  if(f==='thuluth') return "'Lateef', 'Scheherazade New', serif";
  if(f==='diwani') return "'Cairo', 'Amiri', sans-serif";
  if(f==='naskh') return "'Amiri', 'Noto Naskh Arabic', serif";
  /* default arabic / naskh */
  return "'Scheherazade New', 'Amiri', 'Noto Naskh Arabic', serif";
}
w.memeFontStack=memeFontStack;
function memeNightQuote(){
  memeState.grade='night';
  memeState.style='gold';
  memeState.ratio='4:5';
  memeState.topY=0.22;memeState.midY=0.5;memeState.bottomY=0.82;memeState.topSize=36;memeState.midSize=32;memeState.bottomSize=22;memeState.fontSize=32;try{['top','mid','bottom'].forEach(function(k){var el=document.getElementById('meme-size-'+k);var lab=document.getElementById('meme-size-'+k+'-val');var n=memeState[k+'Size'];if(el)el.value=n;if(lab)lab.textContent=String(n);});}catch(e){}
  var ge=document.getElementById('meme-grade');if(ge)ge.value='night';
  var se=document.getElementById('meme-style');if(se)se.value='gold';
  var re=document.getElementById('meme-ratio');if(re)re.value='4:5';
  if(typeof memeSetRatio==='function')memeSetRatio('4:5');
  var nightLines=[
    ['If I die tonight…','What light did I send ahead?','— Clarity'],
    ['The grave is a long stay.','Send light before you arrive.','Qur’an · Sunnah'],
    ['Remember the destroyer of pleasures.','Then do one deed now.','— Hadith'],
    ['Hasbiyallāhu wa niʿmal-wakīl','Allah is sufficient for us.','Qur’an 3:173']
  ];
  var pick=nightLines[Math.floor(Math.random()*nightLines.length)];
  memeState.top=pick[0];memeState.mid=pick[1];memeState.bottom=pick[2];
  var t=document.getElementById('meme-top-input');if(t)t.value=pick[0];
  var m=document.getElementById('meme-mid-input');if(m)m.value=pick[1];
  var b=document.getElementById('meme-bottom-input');if(b)b.value=pick[2];
  memePositionBoxes&&memePositionBoxes();
  memeDraw();
}
w.memeNightQuote=memeNightQuote;
async function memeSharePng(){
  /* Explicit share button path */
  var canvas=memeGetCanvas(); if(!canvas) return;
  try{ memeDraw(); }catch(e){}
  try{
    var blob=await memeCanvasToBlob(canvas);
    var filename='clarity-meme-'+Date.now()+'.png';
    var file=null;
    try{ file=new File([blob], filename, {type:'image/png'}); }catch(e){}
    if(navigator.share){
      if(file && navigator.canShare && navigator.canShare({files:[file]})){
        await navigator.share({ files:[file], title:'Clarity meme', text:'See more: clarity-dawah.fyi' });
        return;
      }
      await navigator.share({ title:'Clarity meme', text:'clarity-dawah.fyi', url:(location.origin||'https://clarity-dawah.fyi')+'/#meme' });
      return;
    }
  }catch(e){ if(e && e.name==='AbortError') return; }
  return memeDownload();
}
w.memeSharePng=memeSharePng;
async function memeCopyPng(){
  var canvas=memeGetCanvas(); if(!canvas) return;
  try{ memeDraw(); }catch(e){}
  try{
    var blob=await memeCanvasToBlob(canvas);
    if(navigator.clipboard&&window.ClipboardItem){
      await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);
      alert('PNG copied — paste into WhatsApp, Telegram, or a post.');
      return;
    }
  }catch(e){}
  try{
    await memeDownload();
  }catch(e2){
    alert('Could not copy or download in this browser. Use Share, or open in Safari/Chrome.');
  }
}
w.memeCopyPng=memeCopyPng;
function memeSetRatio(r){
  try{
    var st=document.getElementById('meme-stage');
    if(st){
      var ar={'4:3':'4/3','1:1':'1/1','4:5':'4/5','9:16':'9/16','16:9':'16/9'};
      st.style.aspectRatio=(ar[r]||ar['4:3']);
    }
  }catch(e){}

  memeState.ratio=r||'4:3';
  var canvas=memeGetCanvas();if(!canvas)return;
  var base=720;
  var map={'4:3':[720,540],'1:1':[720,720],'4:5':[720,900],'9:16':[720,1280],'16:9':[960,540]};
  var dim=map[memeState.ratio]||map['4:3'];
  canvas.width=dim[0];canvas.height=dim[1];
  memePositionBoxes&&memePositionBoxes();
  memeDraw();
}
w.memeSetRatio=memeSetRatio;
function memeSetFont(v){memeState.font=v||'impact';memeDraw();}
w.memeSetFont=memeSetFont;
function memeSetStyle(v){memeState.style=v||'outline';if(v==='none')memeState.outline=0;else if(v==='outline'&&memeState.outline<2)memeState.outline=4;const outEl=document.getElementById('meme-outline');if(outEl)outEl.value=memeState.outline;const lab=document.getElementById('meme-outline-val');if(lab)lab.textContent=String(memeState.outline);memeDraw();}
w.memeSetStyle=memeSetStyle;
function memePositionBoxes(){const map=[['meme-box-top',memeState.topY],['meme-box-mid',memeState.midY],['meme-box-bottom',memeState.bottomY]];map.forEach(function(pair){const box=document.getElementById(pair[0]);if(!box)return;box.style.top=(pair[1]*100)+'%';box.style.bottom='auto';box.style.transform='translate(-50%, -50%)';});}
w.memePositionBoxes=memePositionBoxes;
function memeUpdateWmLink(){
  var site = 'https://clarity-dawah.fyi/';
  try{
    if(location.protocol.indexOf('http')===0 && location.host){
      site = location.origin + '/';
    }
  }catch(e){}
  var el = document.getElementById('meme-wm-link');
  if(!el) return;
  el.href = site;
  el.target = '_blank';
  el.rel = 'noopener noreferrer';
  el.title = 'Open ' + site;
  el.setAttribute('aria-label', 'Open Clarity website');
  el.style.zIndex = '200';
  el.style.pointerEvents = 'auto';
  el.onclick = null;
  el.ontouchend = null;
  var lab = el.querySelector('.wm-hit-label');
  if(lab) lab.textContent = (location.host || 'clarity-dawah.fyi');
  var noteA = document.querySelector('.meme-wm-note a');
  if(noteA){
    noteA.href = site;
    noteA.target = '_blank';
    noteA.rel = 'noopener noreferrer';
    noteA.textContent = 'Open site ↗';
    noteA.onclick = null;
  }
}
w.memeUpdateWmLink=memeUpdateWmLink;
function memeInitDrag(){const stage=document.getElementById('meme-stage');if(!stage)return;const idMap={top:'meme-box-top',mid:'meme-box-mid',bottom:'meme-box-bottom'};function startDrag(which,clientY){memeState.dragging=which;const box=document.getElementById(idMap[which]);if(box)box.classList.add('dragging');moveDrag(clientY);}function moveDrag(clientY){if(!memeState.dragging)return;const rect=stage.getBoundingClientRect();let y=(clientY-rect.top)/rect.height;y=Math.max(0.06,Math.min(0.86,y));if(memeState.dragging==='top')memeState.topY=y;else if(memeState.dragging==='mid')memeState.midY=y;else memeState.bottomY=y;memePositionBoxes();memeDraw();}function endDrag(){if(!memeState.dragging)return;const box=document.getElementById(idMap[memeState.dragging]);if(box)box.classList.remove('dragging');memeState.dragging=null;}['top','mid','bottom'].forEach(which=>{const box=document.getElementById(idMap[which]);if(!box)return;const handle=box.querySelector('.meme-drag-handle');if(!handle)return;handle.addEventListener('pointerdown',(e)=>{e.preventDefault();handle.setPointerCapture(e.pointerId);startDrag(which,e.clientY);});handle.addEventListener('pointermove',(e)=>{if(memeState.dragging===which)moveDrag(e.clientY);});handle.addEventListener('pointerup',endDrag);handle.addEventListener('pointercancel',endDrag);});}
w.memeInitDrag=memeInitDrag;
function memeApplyGreetingToCanvas(d,withFlowers){
  if(!d)return;
  memeState.font='arabic';
  memeState.style='gold';
  memeState.grade=withFlowers?'none':'night';
  memeState.ratio='4:5';
  memeState.fontSize=36;
  memeState.topSize=40;memeState.midSize=44;memeState.bottomSize=28;
  memeState.outline=3;
  memeState.topY=0.14;memeState.midY=0.28;memeState.bottomY=0.78;
  var top=d.top||'اسلام علیکم';
  var mid=d.mid||'صبح بخیر';
  var bot=(d.bottom||'')+(d.ameen?'\n'+d.ameen:'');
  memeState.top=top;memeState.mid=mid;memeState.bottom=bot;
  var t=document.getElementById('meme-top-input');if(t)t.value=top;
  var m=document.getElementById('meme-mid-input');if(m)m.value=mid;
  var b=document.getElementById('meme-bottom-input');if(b)b.value=bot;
  var re=document.getElementById('meme-ratio');if(re)re.value='4:5';
  var fe=document.getElementById('meme-font');if(fe){try{fe.value='arabic';}catch(e){}}
  var se=document.getElementById('meme-style');if(se){try{se.value='gold';}catch(e){}}
  try{if(typeof memeSetRatio==='function')memeSetRatio('4:5');}catch(e){}
  try{if(typeof memeSetFont==='function')memeSetFont('arabic');}catch(e){}
  try{if(typeof memeSetStyle==='function')memeSetStyle('gold');}catch(e){}
  try{if(typeof memePositionBoxes==='function')memePositionBoxes();}catch(e){}
  function drawNow(){try{memeDraw();}catch(e){}try{memeUpdateWmLink();}catch(e){}}
  if(withFlowers){
    try{
      if(typeof memeFetchBg==='function'){
        memeFetchBg('flowers');
        setTimeout(drawNow,700);
      } else {
        memeState.img=null;
        memeState.blankColor1='#0a0a0a';memeState.blankColor2='#1a1210';
        drawNow();
      }
    }catch(e){memeState.blankColor1='#0a0a0a';memeState.blankColor2='#1a1210';memeState.img=null;drawNow();}
  } else {
    memeState.img=null;
    memeState.blankColor1='#050505';memeState.blankColor2='#121212';
    memeState.grade='none';
    drawNow();
  }
  try{
    var prev=document.getElementById('meme-urdu-preview');
    if(prev)prev.innerHTML='<div style="direction:rtl;text-align:right;font-family:Scheherazade New,Amiri,serif;line-height:1.7"><div style="font-size:1.15rem">'+top+'</div><div style="font-size:1.35rem;color:var(--accent);font-weight:700">'+mid+'</div><div style="font-size:.95rem">'+bot.replace(/\n/g,'<br>')+'</div><div style="font-size:.8rem;opacity:.8;margin-top:.35rem;direction:ltr;text-align:left">'+(d.en||'')+'</div></div>';
  }catch(e){}
}
w.memeApplyGreetingToCanvas=memeApplyGreetingToCanvas;
function memeUrduMorningGreeting(){
  var d=memePickGreeting('morning');
  if(!d){alert('Greeting pack missing');return;}
  memeApplyGreetingToCanvas(d,true);
}
w.memeUrduMorningGreeting=memeUrduMorningGreeting;
function memeUrduEveningGreeting(){
  var d=memePickGreeting('evening');
  if(!d)d=memePickGreeting('salam');
  memeApplyGreetingToCanvas(d,false);
}
w.memeUrduEveningGreeting=memeUrduEveningGreeting;
function memeUrduSalamGreeting(){
  var d=memePickGreeting('salam');
  if(!d)d=memePickGreeting('morning');
  memeApplyGreetingToCanvas(d,true);
}
w.memeUrduSalamGreeting=memeUrduSalamGreeting;
function memePickGreeting(kind){
  var pool=(typeof MEME_URDU_GREETINGS!=='undefined'?MEME_URDU_GREETINGS:[]).filter(function(x){return !kind||x.kind===kind||(kind==='morning'&&x.kind==='morning');});
  if(!pool.length&&typeof MEME_URDU_GREETINGS!=='undefined')pool=MEME_URDU_GREETINGS.slice();
  if(!pool.length)return null;
  var d=pool[memeGreetIdx%pool.length];
  memeGreetIdx++;
  return d;
}
w.memePickGreeting=memePickGreeting;
function memeCanvasToBlob(canvas){
  return new Promise(function(resolve, reject){
    try{
      if(canvas.toBlob){
        canvas.toBlob(function(b){ if(b) resolve(b); else reject(new Error('toBlob empty')); }, 'image/png');
      } else {
        var data=canvas.toDataURL('image/png');
        var arr=data.split(','); var mime=(arr[0].match(/:(.*?);/)||[])[1]||'image/png';
        var bin=atob(arr[1]); var u=new Uint8Array(bin.length);
        for(var i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
        resolve(new Blob([u],{type:mime}));
      }
    }catch(e){ reject(e); }
  });
}
w.memeCanvasToBlob=memeCanvasToBlob;
function memeIsInAppBrowser(){
  var ua=(navigator.userAgent||'').toLowerCase();
  return /twitter|x\.com|fbav|fban|instagram|line\//i.test(ua) ||
    (/iphone|ipad|ipod|android/i.test(ua) && !/safari/i.test(ua) && /applewebkit/i.test(ua) && /crios|fxios|edgios|opios|linkedin|tiktok/i.test(ua));
}
w.memeIsInAppBrowser=memeIsInAppBrowser;
function memeLoadImageFromUrl(url,onFailMsg){if(!url){memeState.img=null;memeDraw();return;}const img=new Image();img.crossOrigin='anonymous';img.onload=function(){memeState.img=img;memeDraw();};img.onerror=function(){if(onFailMsg)alert(onFailMsg);else alert('Could not load image. Try another background option.');};img.src=url;}
w.memeLoadImageFromUrl=memeLoadImageFromUrl;
function memeApplyGrade(ctx,w,h){
  var g=memeState.grade||'none';
  if(g==='none')return;
  ctx.save();
  if(g==='warm'){
    ctx.fillStyle='rgba(180,100,40,0.18)';ctx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='soft-light';
    ctx.fillStyle='rgba(255,200,120,0.12)';ctx.fillRect(0,0,w,h);
  } else if(g==='night'){
    ctx.fillStyle='rgba(10,40,30,0.35)';ctx.fillRect(0,0,w,h);
    var grd=ctx.createRadialGradient(w*0.5,h*0.35,20,w*0.5,h*0.5,w*0.7);
    grd.addColorStop(0,'rgba(60,120,90,0.12)');grd.addColorStop(1,'rgba(0,0,0,0.45)');
    ctx.fillStyle=grd;ctx.fillRect(0,0,w,h);
  } else if(g==='parchment'){
    ctx.fillStyle='rgba(240,220,180,0.22)';ctx.fillRect(0,0,w,h);
  } else if(g==='mist'){
    var v=ctx.createRadialGradient(w/2,h/2,h*0.2,w/2,h/2,h*0.75);
    v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.42)');
    ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='rgba(200,220,210,0.08)';ctx.fillRect(0,0,w,h);
  }
  ctx.restore();
}
w.memeApplyGrade=memeApplyGrade;
function memeAutoFitSizes(){
  /* Scale top/mid/bottom font sizes from text length so full translations fit */
  function fit(text, base, min){
    var t=String(text||'').trim(); if(!t) return base;
    var len=t.length;
    var lines=Math.max(1, (t.match(/\n/g)||[]).length+1);
    var n=base;
    if(len>40) n=Math.min(n, base-2);
    if(len>70) n=Math.min(n, base-6);
    if(len>110) n=Math.min(n, base-10);
    if(len>160) n=Math.min(n, base-14);
    if(len>220) n=Math.min(n, base-18);
    if(lines>=3) n=Math.min(n, n-2);
    if(lines>=5) n=Math.min(n, n-4);
    return Math.max(min||16, Math.round(n));
  }
  var top=memeState.top||''; var mid=memeState.mid||''; var bot=memeState.bottom||'';
  var ts=fit(top, /[\u0600-\u06FF]/.test(top)?36:32, 18);
  var ms=fit(mid, 28, 16);
  var bs=fit(bot, 24, 15);
  memeState.topSize=ts; memeState.midSize=ms; memeState.bottomSize=bs; memeState.fontSize=ms;
  try{
    [['top',ts],['mid',ms],['bottom',bs]].forEach(function(p){
      var el=document.getElementById('meme-size-'+p[0]);
      var lab=document.getElementById('meme-size-'+p[0]+'-val');
      if(el)el.value=p[1]; if(lab)lab.textContent=String(p[1]);
    });
    var sizeEl=document.getElementById('meme-size'); if(sizeEl)sizeEl.value=ms;
  }catch(e){}
}
w.memeAutoFitSizes=memeAutoFitSizes;
function memeFetchNature(){memeFetchBg('nature');}
w.memeFetchNature=memeFetchNature;

function notesMemeCalligBoot(){
  try{ if(typeof calligInit==="function") calligInit(); }catch(e){}
  try{
    if(typeof memeFitCanvasToStage==="function") memeFitCanvasToStage();
    if(typeof memeDraw==="function") memeDraw();
    if(typeof memeInitDrag==="function") memeInitDrag();
  }catch(e2){}
}
d.addEventListener("clarity:tab-mounted", function(ev){
  var t=(ev.detail&&ev.detail.tab)||"";
  if(!t||t==="notes") setTimeout(notesMemeCalligBoot, 100);
});
if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(notesMemeCalligBoot, 250); });
else setTimeout(notesMemeCalligBoot, 250);
w.ClarityNotesMemeCallig={version:"20261202MC1", boot:notesMemeCalligBoot};
})(window, document);
