/*! amana-tree-viewport-fortify-v2 · AMANA-TREE-PERSIST-20261225
 * Persist layout+tree+registry · delete on pedigree cards · directory build · tutorial
 * Patches live amana-tree-flip-v1 — does not replace core
 */
(function(w,d){
"use strict";
if(w.__AMANA_TREE_VP_FORTIFY_V2__==="20261225")return;
w.__AMANA_TREE_VP_FORTIFY_V2__="20261225";

var TREE_KEY="clarity_uft_tree_v1", LEGACY_KEY="clarity_user_family_tree_v1";
var REG_KEY="clarity_uft_registry_v1", LOADED_KEY="clarity_uft_member_cards_v1";
var LAYOUT_KEY="clarity_uft_layout_v1";
var FIELD_IDS=["uft-self","uft-spouse","uft-father","uft-mother","uft-pgf","uft-pgm","uft-mgf","uft-mgm","uft-siblings","uft-children","uft-grandchildren"];
var SLOT_META={
  "Focus":"uft-self","Spouse":"uft-spouse","Father":"uft-father","Mother":"uft-mother",
  "Father's father":"uft-pgf","Father's mother":"uft-pgm","Mother's father":"uft-mgf","Mother's mother":"uft-mgm",
  "Sibling":"uft-siblings","Child":"uft-children","Grandchild":"uft-grandchildren"
};

function $(id){return d.getElementById(id);}
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function splitNames(s){return String(s||"").split(/[\n,;]+/).map(function(x){return x.trim();}).filter(Boolean);}
function status(t){var el=$("uft-status");if(el)el.textContent=t||"";}
function persistNote(t){var el=$("uft-persist-note");if(el)el.textContent=t||"";}

function norm(m){
  m=m||{};
  return{name:String(m.name||m.fullname||m.n||"").trim(),role:String(m.role||m.relation||m.gen||"").trim(),
    gender:String(m.gender||"").trim(),phone:String(m.phone||"").trim(),email:String(m.email||"").trim(),
    city:String(m.city||"").trim(),note:String(m.note||"").trim(),age:String(m.age||m.year||"").trim(),
    living:String(m.living||m.status||"unknown").toLowerCase()};
}
function loadReg(){
  try{var raw=localStorage.getItem(REG_KEY);if(!raw)return[];var o=JSON.parse(raw);
    return(Array.isArray(o)?o:(o.members||[])).map(norm).filter(function(m){return m.name;});}catch(e){return[];}
}
function saveReg(list){try{localStorage.setItem(REG_KEY,JSON.stringify(list));return true;}catch(e){return false;}}
function loadLoaded(){
  try{var raw=localStorage.getItem(LOADED_KEY);if(!raw)return[];var o=JSON.parse(raw);
    return(Array.isArray(o)?o:(o.cards||o.members||[])).map(norm).filter(function(m){return m.name;});}catch(e){return[];}
}
function directory(){
  var map={},out=[];
  loadReg().concat(loadLoaded()).forEach(function(m){
    var k=m.name.toLowerCase();if(!k)return;
    if(!map[k]){map[k]=Object.assign({},m);out.push(map[k]);}
    else{Object.assign(map[k],m);}
  });
  out.sort(function(a,b){return a.name.localeCompare(b.name);});
  return out;
}

/* —— persist —— */
function collectFields(){
  var o={};
  FIELD_IDS.forEach(function(id){var el=$(id);o[id]=el?el.value:"";});
  return o;
}
function currentLayout(){
  var v=$("lay-v");
  if(v&&v.classList.contains("is-on"))return"v";
  try{var s=localStorage.getItem(LAYOUT_KEY);if(s==="v"||s==="h")return s;}catch(e){}
  return"h";
}
function persistAll(reason){
  var o=collectFields();
  o.savedAt=new Date().toISOString();
  o.layout=currentLayout();
  o.registry=loadReg();
  try{
    localStorage.setItem(TREE_KEY,JSON.stringify(o));
    localStorage.setItem(LEGACY_KEY,JSON.stringify(o));
    localStorage.setItem(LAYOUT_KEY,o.layout);
  }catch(e){persistNote("Could not save (storage full?)");return false;}
  persistNote("Saved · layout "+(o.layout==="v"?"vertical":"horizontal")+" · "+(reason||"auto"));
  return true;
}
var _saveTimer=null;
function persistDebounced(reason){
  clearTimeout(_saveTimer);
  _saveTimer=setTimeout(function(){persistAll(reason||"edit");},350);
}

function restoreOnBoot(){
  var o=null;
  try{o=JSON.parse(localStorage.getItem(TREE_KEY)||"null");}catch(e){}
  if(!o){try{o=JSON.parse(localStorage.getItem(LEGACY_KEY)||"null");}catch(e2){}}
  // layout first
  var lay="h";
  try{var lk=localStorage.getItem(LAYOUT_KEY);if(lk==="v"||lk==="h")lay=lk;}catch(e3){}
  if(o&&(o.layout==="v"||o.layout==="h"))lay=o.layout;
  var bh=$("lay-h"),bv=$("lay-v");
  if(bh)bh.classList.toggle("is-on",lay==="h");
  if(bv)bv.classList.toggle("is-on",lay==="v");
  // merge registry embedded in tree pack so refresh does not drop contacts
  if(o&&Array.isArray(o.registry)&&o.registry.length){
    var cur=loadReg(), map={};
    cur.forEach(function(m){map[(m.name+"|"+(m.role||"")).toLowerCase()]=m;});
    o.registry.forEach(function(m){
      m=norm(m);if(!m.name)return;
      var k=(m.name+"|"+(m.role||"")).toLowerCase();
      map[k]=Object.assign({},map[k]||{},m);
    });
    saveReg(Object.keys(map).map(function(k){return map[k];}));
  }
  // ensure fields filled if core boot missed
  if(o){
    FIELD_IDS.forEach(function(id){
      var el=$(id);if(!el)return;
      if((!el.value||!String(el.value).trim())&&o[id])el.value=o[id];
    });
  }
  persistNote("Restored · layout "+(lay==="v"?"vertical":"horizontal")+" · registry "+loadReg().length);
}

/* —— viewport scale metrics —— */
function readZoom(){
  var world=$("uft-world");if(!world)return 1;
  var m=(world.style.transform||"").match(/scale\(([^)]+)\)/);
  return m?Math.max(0.3,parseFloat(m[1])||1):1;
}
function fortifyScrollMetrics(){
  var vp=$("uft-viewport"),world=$("uft-world"),ped=$("uft-pedigree");
  if(!vp||!world||!ped)return;
  vp.classList.add("uft-vp-fortified");world.classList.add("uft-world-fortified");
  world.style.transformOrigin="0 0";
  var zoom=readZoom(),bw=ped.offsetWidth||0,bh=ped.offsetHeight||0;
  world.style.marginRight=Math.ceil(Math.max(0,bw*(zoom-1))+48)+"px";
  world.style.marginBottom=Math.ceil(Math.max(0,bh*(zoom-1))+48)+"px";
  world.style.minWidth=Math.ceil(bw+32)+"px";
  world.style.minHeight=Math.ceil(bh+32)+"px";
}

/* —— delete on cards —— */
function removeNameFromField(fieldId,name){
  var el=$(fieldId);if(!el)return;
  var multi=/siblings|children|grandchildren/.test(fieldId);
  if(!multi){if(String(el.value).trim()===name)el.value="";return;}
  el.value=splitNames(el.value).filter(function(n){return n!==name;}).join(", ");
}
function injectDeleteButtons(){
  var host=$("uft-pedigree");if(!host)return;
  host.querySelectorAll("[data-flip-card]").forEach(function(card){
    if(card.querySelector(".card-del"))return;
    var nameEl=card.querySelector(".nm");
    var metaEl=card.querySelector(".meta");
    var name=nameEl?nameEl.textContent.trim():"";
    var meta=metaEl?metaEl.textContent.trim():"";
    if(!name||name==="—"||name==="You"&&meta==="Focus"){/* still allow delete focus */}
    var btn=d.createElement("button");
    btn.type="button";btn.className="card-del";btn.title="Remove from pedigree slot";
    btn.setAttribute("aria-label","Remove "+name+" from tree");
    btn.textContent="×";
    btn.addEventListener("click",function(e){
      e.preventDefault();e.stopPropagation();
      var slot=SLOT_META[meta]||null;
      if(!slot){
        // try match by scanning fields
        FIELD_IDS.forEach(function(id){
          var el=$(id);if(!el)return;
          if(String(el.value).indexOf(name)>=0)removeNameFromField(id,name);
        });
      } else removeNameFromField(slot,name);
      persistAll("card delete");
      if(w.ClarityAmanaTreeFlip&&typeof w.ClarityAmanaTreeFlip.paint==="function"){
        try{w.ClarityAmanaTreeFlip.paint();}catch(err){}
      } else if($("uft-paint"))$("uft-paint").click();
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},60);
      status("Removed "+name+" from pedigree · saved.");
    });
    // attach to front face
    var front=card.querySelector(".face.front")||card;
    front.style.position=front.style.position||"relative";
    front.appendChild(btn);
  });
}

/* —— patch core —— */
function patchCore(){
  var api=w.ClarityAmanaTreeFlip;
  if(api&&typeof api.paint==="function"&&!api.__persistPatched){
    var orig=api.paint;
    api.paint=function(){
      var r=orig.apply(this,arguments);
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},40);
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},150);
      return r;
    };
    api.__persistPatched=true;
  }
  // layout buttons: persist immediately
  function hookLayout(id,mode){
    var el=$(id);if(!el||el.__persistLay)return;el.__persistLay=true;
    el.addEventListener("click",function(){
      try{localStorage.setItem(LAYOUT_KEY,mode);}catch(e){}
      setTimeout(function(){persistAll("layout "+mode);fortifyScrollMetrics();},80);
    });
  }
  hookLayout("lay-h","h");hookLayout("lay-v","v");
  ["uft-zoom-in","uft-zoom-out","uft-zoom-reset","uft-paint","uft-save"].forEach(function(id){
    var el=$(id);if(!el||el.__persistZ)return;el.__persistZ=true;
    el.addEventListener("click",function(){
      setTimeout(fortifyScrollMetrics,40);
      if(id==="uft-save")setTimeout(function(){persistAll("manual save");},50);
    });
  });
  // field edits auto-save
  FIELD_IDS.forEach(function(id){
    var el=$(id);if(!el||el.__persistF)return;el.__persistF=true;
    el.addEventListener("change",function(){persistDebounced("field");});
    el.addEventListener("blur",function(){persistDebounced("field");});
  });
  // world style observer
  var world=$("uft-world");
  if(world&&w.MutationObserver&&!world.__persistObs){
    world.__persistObs=true;
    new MutationObserver(function(){setTimeout(fortifyScrollMetrics,20);}).observe(world,{attributes:true,attributeFilter:["style","class"]});
  }
  // intercept Clear if it wipes registry without confirm is already there - after clear still merge layout key
}

/* —— directory panel —— */
function panelHtml(){
  return '<div class="uft-dir-panel" id="uft-dir-panel" data-build-seal="AMANA-TREE-PERSIST-20261225">'+
    '<p class="kicker">Build tree from member directory</p>'+
    '<h2>Search · assign · apply to pedigree</h2>'+
    '<p style="font-size:.78rem;line-height:1.45;padding:.45rem .6rem;border-radius:10px;border-left:3px solid rgba(212,180,90,.55);background:rgba(0,0,0,.22)">Uses registry + loaded member cards. Changes auto-save so a refresh keeps orientation and names.</p>'+
    '<div class="uft-dir-grid">'+
    field("dir-self","Focus *")+field("dir-spouse","Spouse")+
    field("dir-father","Father")+field("dir-mother","Mother")+
    field("dir-pgf","Paternal grandfather")+field("dir-pgm","Paternal grandmother")+
    field("dir-mgf","Maternal grandfather")+field("dir-mgm","Maternal grandmother")+
    '</div>'+
    '<label for="dir-siblings" style="display:block;font-size:.76rem;margin:.35rem 0 .1rem">Siblings (multi)</label>'+
    '<select id="dir-siblings" multiple size="3" style="width:100%;padding:.35rem;border-radius:8px;border:1px solid rgba(212,180,90,.3);background:#0c1c16;color:inherit"></select>'+
    '<label for="dir-children" style="display:block;font-size:.76rem;margin:.35rem 0 .1rem">Children (multi)</label>'+
    '<select id="dir-children" multiple size="3" style="width:100%;padding:.35rem;border-radius:8px;border:1px solid rgba(212,180,90,.3);background:#0c1c16;color:inherit"></select>'+
    '<div style="display:flex;flex-wrap:wrap;gap:.4rem;margin:.5rem 0">'+
    '<button type="button" id="dir-apply" style="padding:.38rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(212,180,90,.22);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">Apply → pedigree</button>'+
    '<button type="button" id="dir-auto" style="padding:.38rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(0,0,0,.28);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">Auto from roles</button>'+
    '<button type="button" id="dir-refresh" style="padding:.38rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(0,0,0,.28);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">↻ Refresh</button>'+
    '<label style="display:inline-block;cursor:pointer;margin:0;padding:.38rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(0,0,0,.28);font-weight:700;font-size:.76rem">Import JSON<input type="file" id="dir-import" accept="application/json,.json" hidden/></label>'+
    '</div><p id="dir-status" style="font-size:.76rem;opacity:.9"></p><div class="uft-chips" id="dir-chips"></div></div>';
}
function field(id,label){
  return '<div class="uft-search-wrap"><label for="'+id+'" style="display:block;font-size:.76rem;margin:.2rem 0 .08rem">'+label+'</label>'+
    '<input type="search" id="'+id+'-q" placeholder="Search…" style="width:100%;padding:.35rem .45rem;border-radius:8px;border:1px solid rgba(212,180,90,.3);background:#0c1c16;color:inherit;margin-bottom:.2rem"/>'+
    '<div class="uft-search-res" id="'+id+'-res"></div>'+
    '<select id="'+id+'" style="width:100%;padding:.35rem;border-radius:8px;border:1px solid rgba(212,180,90,.3);background:#0c1c16;color:inherit"><option value="">Select…</option></select></div>';
}
function fillSelect(sel,multi){
  if(!sel)return;
  var dir=directory(),prev=multi?Array.prototype.map.call(sel.selectedOptions||[],function(o){return o.value;}):[sel.value];
  sel.innerHTML=multi?"":'<option value="">Select…</option>';
  dir.forEach(function(m){var opt=d.createElement("option");opt.value=m.name;opt.textContent=m.name+(m.role?" · "+m.role:"");sel.appendChild(opt);});
  if(multi)Array.prototype.forEach.call(sel.options,function(o){o.selected=prev.indexOf(o.value)>=0;});
  else if(prev[0])sel.value=prev[0];
}
function refreshDir(){
  ["dir-self","dir-spouse","dir-father","dir-mother","dir-pgf","dir-pgm","dir-mgf","dir-mgm"].forEach(function(id){fillSelect($(id),false);});
  fillSelect($("dir-siblings"),true);fillSelect($("dir-children"),true);
  var dir=directory(),st=$("dir-status");
  if(st)st.textContent=dir.length?dir.length+" people in directory":"Directory empty — import JSON or use registry below.";
  var chips=$("dir-chips");
  if(chips)chips.innerHTML=dir.slice(0,100).map(function(m){
    return '<button type="button" class="uft-chip" data-dir-chip="'+esc(m.name)+'">'+esc(m.name)+(m.role?" · "+esc(m.role):"")+"</button>";
  }).join("");
}
function wireSearch(base){
  var inp=$(base+"-q"),res=$(base+"-res"),sel=$(base);if(!inp||!res||!sel)return;
  function run(){
    var q=(inp.value||"").trim().toLowerCase();if(!q){res.style.display="none";return;}
    var hits=directory().filter(function(m){return(m.name+" "+m.role).toLowerCase().indexOf(q)>=0;}).slice(0,30);
    res.innerHTML=hits.map(function(m){return '<button type="button" data-pick="'+esc(m.name)+'">'+esc(m.name)+(m.role?" · "+esc(m.role):"")+"</button>";}).join("")||'<button type="button" disabled>No matches</button>';
    res.style.display="block";
  }
  inp.addEventListener("input",run);inp.addEventListener("focus",run);
  res.addEventListener("click",function(e){var b=e.target.closest("[data-pick]");if(!b)return;sel.value=b.getAttribute("data-pick");inp.value=b.getAttribute("data-pick");res.style.display="none";});
  d.addEventListener("click",function(e){if(!res.contains(e.target)&&e.target!==inp)res.style.display="none";});
}
function setField(id,val){var el=$(id);if(el&&val!=null)el.value=val;}
function applyToTree(){
  setField("uft-self",($("dir-self")||{}).value);
  setField("uft-spouse",($("dir-spouse")||{}).value);
  setField("uft-father",($("dir-father")||{}).value);
  setField("uft-mother",($("dir-mother")||{}).value);
  setField("uft-pgf",($("dir-pgf")||{}).value);
  setField("uft-pgm",($("dir-pgm")||{}).value);
  setField("uft-mgf",($("dir-mgf")||{}).value);
  setField("uft-mgm",($("dir-mgm")||{}).value);
  function multi(id){var sel=$(id);if(!sel)return"";return Array.prototype.map.call(sel.selectedOptions,function(o){return o.value;}).filter(Boolean).join(", ");}
  var sib=multi("dir-siblings"),kids=multi("dir-children");
  if(sib)setField("uft-siblings",sib);if(kids)setField("uft-children",kids);
  persistAll("directory apply");
  if(w.ClarityAmanaTreeFlip&&typeof w.ClarityAmanaTreeFlip.paint==="function"){try{w.ClarityAmanaTreeFlip.paint();}catch(e){}}
  else if($("uft-paint"))$("uft-paint").click();
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},80);
  var st=$("dir-status");if(st)st.textContent="Applied · pedigree updated · saved on this device.";
}
function autoRoles(){
  var dir=directory();
  function find(roles){roles=roles.map(function(r){return r.toLowerCase();});for(var i=0;i<dir.length;i++){if(roles.indexOf((dir[i].role||"").toLowerCase())>=0)return dir[i].name;}return"";}
  function setSel(id,val){var el=$(id);if(el&&val)el.value=val;}
  setSel("dir-self",find(["focus","self"])||(dir[0]&&dir[0].name));
  setSel("dir-spouse",find(["spouse"]));setSel("dir-father",find(["father"]));setSel("dir-mother",find(["mother"]));
  setSel("dir-pgf",find(["paternal grandfather","pgf"]));setSel("dir-pgm",find(["paternal grandmother","pgm"]));
  setSel("dir-mgf",find(["maternal grandfather","mgf"]));setSel("dir-mgm",find(["maternal grandmother","mgm"]));
  var sibs=dir.filter(function(m){return/sibling|brother|sister/.test((m.role||"").toLowerCase());});
  var kids=dir.filter(function(m){return/child|son|daughter/.test((m.role||"").toLowerCase())&&!/grand/.test((m.role||"").toLowerCase());});
  var ss=$("dir-siblings"),cs=$("dir-children");
  if(ss)Array.prototype.forEach.call(ss.options,function(o){o.selected=sibs.some(function(m){return m.name===o.value;});});
  if(cs)Array.prototype.forEach.call(cs.options,function(o){o.selected=kids.some(function(m){return m.name===o.value;});});
  applyToTree();
}
function importCards(file){
  if(!file)return;
  var reader=new FileReader();
  reader.onload=function(){
    try{
      var data=JSON.parse(String(reader.result||"{}"));
      var list=data.registry||data.members||data.cards||(data.tree&&data.tree.registry)||(Array.isArray(data)?data:[]);
      if(!Array.isArray(list))list=[];
      var cur=loadLoaded();
      list.forEach(function(m){m=norm(m);if(!m.name)return;var k=m.name.toLowerCase(),found=-1;for(var i=0;i<cur.length;i++)if(cur[i].name.toLowerCase()===k){found=i;break;}if(found>=0)cur[found]=Object.assign({},cur[found],m);else cur.push(m);});
      localStorage.setItem(LOADED_KEY,JSON.stringify(cur));
      // also merge into registry for durability
      var reg=loadReg();
      list.forEach(function(m){m=norm(m);if(!m.name)return;var key=(m.name+"|"+(m.role||"")).toLowerCase(),found=-1;for(var i=0;i<reg.length;i++)if((reg[i].name+"|"+(reg[i].role||"")).toLowerCase()===key){found=i;break;}if(found>=0)reg[found]=Object.assign({},reg[found],m);else reg.push(m);});
      saveReg(reg);persistAll("import");refreshDir();
      if(w.ClarityAmanaTreeFlip&&typeof w.ClarityAmanaTreeFlip.paintReg==="function"){try{w.ClarityAmanaTreeFlip.paintReg();}catch(e){}}
      var st=$("dir-status");if(st)st.textContent="Imported "+list.length+" · registry "+reg.length+" · saved.";
    }catch(e){var st2=$("dir-status");if(st2)st2.textContent="Invalid JSON.";}
  };
  reader.readAsText(file);
}
function injectPanel(){
  if($("uft-dir-panel"))return;
  var anchor=$("uft-edit")||$("uft-registry")||$("uft-workspace");
  if(!anchor)return;
  var wrap=d.createElement("div");wrap.innerHTML=panelHtml();
  var node=wrap.firstChild;
  if(anchor.id==="uft-workspace")anchor.insertAdjacentElement("afterend",node);
  else anchor.insertAdjacentElement("beforebegin",node);
  refreshDir();
  ["dir-self","dir-spouse","dir-father","dir-mother","dir-pgf","dir-pgm","dir-mgf","dir-mgm"].forEach(wireSearch);
  $("dir-apply")&&$("dir-apply").addEventListener("click",applyToTree);
  $("dir-auto")&&$("dir-auto").addEventListener("click",autoRoles);
  $("dir-refresh")&&$("dir-refresh").addEventListener("click",refreshDir);
  $("dir-import")&&$("dir-import").addEventListener("change",function(ev){importCards(ev.target.files&&ev.target.files[0]);ev.target.value="";});
  d.addEventListener("click",function(e){
    var t=e.target;if(!t||!t.getAttribute)return;
    var chip=t.getAttribute("data-dir-chip");
    if(chip&&$("dir-self")){$("dir-self").value=chip;var st=$("dir-status");if(st)st.textContent="Selected "+chip+" — set roles then Apply.";}
  });
}
function injectTutorial(){
  if($("uft-tutorial"))return;
  var banner=d.querySelector(".banner")||d.querySelector("header");
  if(!banner)return;
  var det=d.createElement("details");
  det.className="uft-tutorial";det.id="uft-tutorial";det.open=true;
  det.innerHTML='<summary>📖 How to use · family tree</summary><ol>'+
    '<li><strong>Registry</strong> — add people (or Import JSON). Changes auto-save on this device.</li>'+
    '<li><strong>Build from directory</strong> — search / pick focus &amp; kin → Apply → pedigree (or Auto from roles).</li>'+
    '<li><strong>Viewport</strong> — Horizontal / Vertical (remembered after refresh) · zoom · drag to pan · tap card to flip vitals.</li>'+
    '<li><strong>Delete on card</strong> — press × on a pedigree card to clear that slot.</li>'+
    '<li><strong>Farāʾiḍ</strong> — Outline for study when the map is ready.</li>'+
    '</ol>';
  banner.insertAdjacentElement("afterend",det);
}
function injectPersistNote(){
  if($("uft-persist-note"))return;
  var chrome=d.querySelector("#uft-workspace .chrome")||$("uft-workspace");
  if(!chrome)return;
  var p=d.createElement("p");p.id="uft-persist-note";p.className="uft-persist-pill";
  p.textContent="Persistence ready";
  chrome.insertAdjacentElement("afterend",p);
}

function boot(){
  restoreOnBoot();
  injectTutorial();
  injectPersistNote();
  injectPanel();
  patchCore();
  fortifyScrollMetrics();
  injectDeleteButtons();
  // re-paint after restore so orientation sticks
  if(w.ClarityAmanaTreeFlip&&typeof w.ClarityAmanaTreeFlip.paint==="function"){
    try{w.ClarityAmanaTreeFlip.paint();}catch(e){}
  } else if($("uft-paint"))$("uft-paint").click();
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},200);
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},800);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
setTimeout(boot,400);setTimeout(boot,1000);

w.ClarityAmanaTreeVpFortify={persistAll:persistAll,fortifyScrollMetrics:fortifyScrollMetrics,refreshDir:refreshDir,seal:"AMANA-TREE-PERSIST-20261225"};
})(window,document);
