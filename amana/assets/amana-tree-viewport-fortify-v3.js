/*! amana-tree-viewport-fortify-v3 · AMANA-TREE-AUTO-20261225
 * Safe delete (back-face only) · visible directory build · auto genealogy engine
 * Patches live amana-tree-flip-v1
 */
(function(w,d){
"use strict";
if(w.__AMANA_TREE_VP_FORTIFY_V3__==="20261225")return;
w.__AMANA_TREE_VP_FORTIFY_V3__="20261225";

var TREE_KEY="clarity_uft_tree_v1", LEGACY_KEY="clarity_user_family_tree_v1";
var REG_KEY="clarity_uft_registry_v1", LOADED_KEY="clarity_uft_member_cards_v1", LAYOUT_KEY="clarity_uft_layout_v1";
var FIELD_IDS=["uft-self","uft-spouse","uft-father","uft-mother","uft-pgf","uft-pgm","uft-mgf","uft-mgm","uft-siblings","uft-children","uft-grandchildren"];
var SLOT_META={
  "Focus":"uft-self","Spouse":"uft-spouse","Father":"uft-father","Mother":"uft-mother",
  "Father's father":"uft-pgf","Father's mother":"uft-pgm","Mother's father":"uft-mgf","Mother's mother":"uft-mgm",
  "Sibling":"uft-siblings","Child":"uft-children","Grandchild":"uft-grandchildren",
  "Paternal GF":"uft-pgf","Maternal GF":"uft-mgf","Paternal GM":"uft-pgm","Maternal GM":"uft-mgm"
};

function $(id){return d.getElementById(id);}
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function splitNames(s){return String(s||"").split(/[\n,;]+/).map(function(x){return x.trim();}).filter(Boolean);}
function status(t){var el=$("uft-status");if(el)el.textContent=t||"";}
function persistNote(t){var el=$("uft-persist-note");if(el)el.textContent=t||"";}

function norm(m){
  m=m||{};
  var living=String(m.living||m.status||m.vital||"unknown").toLowerCase();
  if(/dead|deceas|passed|late|marhum/.test(living))living="deceased";
  else if(/live|alive|hayy|living/.test(living))living="living";
  else if(living!=="deceased"&&living!=="living")living="unknown";
  return{
    name:String(m.name||m.fullname||m.n||"").trim(),
    role:String(m.role||m.relation||m.gen||"").trim().toLowerCase(),
    gender:String(m.gender||"").trim().toLowerCase(),
    phone:String(m.phone||"").trim(),email:String(m.email||"").trim(),
    city:String(m.city||"").trim(),note:String(m.note||"").trim(),
    age:String(m.age||m.year||m.yob||"").trim(),living:living
  };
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
    else Object.assign(map[k],m);
  });
  out.sort(function(a,b){return a.name.localeCompare(b.name);});
  return out;
}

function collectFields(){var o={};FIELD_IDS.forEach(function(id){var el=$(id);o[id]=el?el.value:"";});return o;}
function currentLayout(){
  var v=$("lay-v");if(v&&v.classList.contains("is-on"))return"v";
  try{var s=localStorage.getItem(LAYOUT_KEY);if(s==="v"||s==="h")return s;}catch(e){}
  return"h";
}
function persistAll(reason){
  var o=collectFields();
  o.savedAt=new Date().toISOString();o.layout=currentLayout();o.registry=loadReg();
  try{
    localStorage.setItem(TREE_KEY,JSON.stringify(o));
    localStorage.setItem(LEGACY_KEY,JSON.stringify(o));
    localStorage.setItem(LAYOUT_KEY,o.layout);
  }catch(e){persistNote("Save failed");return false;}
  persistNote("Saved · "+(o.layout==="v"?"vertical":"horizontal")+" · "+(reason||"auto"));
  return true;
}
var _saveTimer=null;
function persistDebounced(reason){clearTimeout(_saveTimer);_saveTimer=setTimeout(function(){persistAll(reason||"edit");},350);}

function restoreOnBoot(){
  var o=null;
  try{o=JSON.parse(localStorage.getItem(TREE_KEY)||"null");}catch(e){}
  if(!o){try{o=JSON.parse(localStorage.getItem(LEGACY_KEY)||"null");}catch(e2){}}
  var lay="h";
  try{var lk=localStorage.getItem(LAYOUT_KEY);if(lk==="v"||lk==="h")lay=lk;}catch(e3){}
  if(o&&(o.layout==="v"||o.layout==="h"))lay=o.layout;
  var bh=$("lay-h"),bv=$("lay-v");
  if(bh)bh.classList.toggle("is-on",lay==="h");
  if(bv)bv.classList.toggle("is-on",lay==="v");
  if(o&&Array.isArray(o.registry)&&o.registry.length){
    var cur=loadReg(),map={};
    cur.forEach(function(m){map[(m.name+"|"+(m.role||"")).toLowerCase()]=m;});
    o.registry.forEach(function(m){m=norm(m);if(!m.name)return;var k=(m.name+"|"+(m.role||"")).toLowerCase();map[k]=Object.assign({},map[k]||{},m);});
    saveReg(Object.keys(map).map(function(k){return map[k];}));
  }
  if(o)FIELD_IDS.forEach(function(id){var el=$(id);if(!el)return;if((!el.value||!String(el.value).trim())&&o[id])el.value=o[id];});
  persistNote("Restored · layout "+(lay==="v"?"vertical":"horizontal")+" · registry "+loadReg().length);
}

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

/* SAFE DELETE — only on flipped (back) face, with confirm */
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
    if(!name)return;
    var btn=d.createElement("button");
    btn.type="button";btn.className="card-del";
    btn.textContent="Remove";
    btn.title="Remove from this pedigree slot (only on card back)";
    btn.setAttribute("aria-label","Remove "+name);
    function doDelete(e){
      e.preventDefault();e.stopPropagation();
      if(e.stopImmediatePropagation)e.stopImmediatePropagation();
      if(!w.confirm("Remove “"+name+"” from the pedigree slot"+(meta?" ("+meta+")":"")+"?"))return;
      var slot=SLOT_META[meta]||null;
      if(!slot){
        FIELD_IDS.forEach(function(id){
          var el=$(id);if(!el)return;
          if(String(el.value).split(/[\n,;]+/).map(function(x){return x.trim();}).indexOf(name)>=0)
            removeNameFromField(id,name);
        });
      } else removeNameFromField(slot,name);
      persistAll("card delete");
      repaint();
      status("Removed "+name+" · saved.");
    }
    // capture on pointerdown AND click so pan/flip never steal
    btn.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();});
    btn.addEventListener("click",doDelete);
    var back=card.querySelector(".face.back");
    if(back){
      back.style.position="relative";
      back.appendChild(btn);
    }
  });
}

function repaint(){
  if(w.ClarityAmanaTreeFlip&&typeof w.ClarityAmanaTreeFlip.paint==="function"){
    try{w.ClarityAmanaTreeFlip.paint();}catch(e){}
  } else if($("uft-paint"))$("uft-paint").click();
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},60);
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},180);
}

/* —— AUTO GENEALOGY ENGINE ——
 * Scans directory roles/vitals and builds a pedigree map.
 * Role aliases from classic UFT + generational tags (g1/g2/g3).
 */
var ROLE_MAP={
  self:["self","focus","you","me"],
  spouse:["spouse","wife","husband","partner"],
  father:["father","dad","abu","walid"],
  mother:["mother","mom","ummi","walida"],
  pgf:["paternal grandfather","pgf","father's father","dada","grandfather paternal"],
  pgm:["paternal grandmother","pgm","father's mother","dadi","grandmother paternal"],
  mgf:["maternal grandfather","mgf","mother's father","nana","grandfather maternal"],
  mgm:["maternal grandmother","mgm","mother's mother","nani","grandmother maternal"],
  sibling:["sibling","brother","sister","bhai","behn"],
  child:["child","son","daughter","beta","beti"],
  grandchild:["grandchild","grandson","granddaughter","pota","poti","nawasa"]
};
function roleBucket(role){
  role=String(role||"").toLowerCase().trim();
  if(!role)return null;
  // generational shorthand often used in this family pack
  if(role==="g1")return"ancestor_g1"; // often great-grand / lineage elder
  if(role==="g2")return"ancestor_g2";
  if(role==="g3")return"ancestor_g3";
  for(var k in ROLE_MAP){
    if(ROLE_MAP[k].indexOf(role)>=0)return k;
    for(var i=0;i<ROLE_MAP[k].length;i++){
      if(role.indexOf(ROLE_MAP[k][i])>=0||ROLE_MAP[k][i].indexOf(role)>=0)return k;
    }
  }
  return null;
}
function autoBuildTree(opts){
  opts=opts||{};
  var dir=directory();
  var buckets={self:[],spouse:[],father:[],mother:[],pgf:[],pgm:[],mgf:[],mgm:[],sibling:[],child:[],grandchild:[],ancestor_g1:[],ancestor_g2:[],ancestor_g3:[],other:[]};
  dir.forEach(function(m){
    var b=roleBucket(m.role);
    if(!b){buckets.other.push(m);return;}
    buckets[b].push(m);
  });
  function first(list){return list&&list[0]?list[0].name:"";}
  function names(list){return(list||[]).map(function(m){return m.name;}).filter(Boolean);}

  var map={
    "uft-self": first(buckets.self) || first(dir.filter(function(m){return/self|focus/i.test(m.role);})) || "",
    "uft-spouse": first(buckets.spouse),
    "uft-father": first(buckets.father),
    "uft-mother": first(buckets.mother),
    "uft-pgf": first(buckets.pgf),
    "uft-pgm": first(buckets.pgm),
    "uft-mgf": first(buckets.mgf),
    "uft-mgm": first(buckets.mgm),
    "uft-siblings": names(buckets.sibling).join(", "),
    "uft-children": names(buckets.child).join(", "),
    "uft-grandchildren": names(buckets.grandchild).join(", ")
  };

  // If parents missing but g2/g3 present, gently suggest without overwriting solid roles
  // Common pattern in this user's data: g1 oldest male line, g2 next, focus is younger
  if(!map["uft-father"] && buckets.ancestor_g2.length){
    // only if clearly male-ish role tag was g2 and no father — leave optional
  }

  // Prefer living focus if multiple "self"
  if(buckets.self.length>1){
    var living=buckets.self.filter(function(m){return m.living==="living";});
    if(living.length)map["uft-self"]=living[0].name;
  }

  // Apply to form fields
  Object.keys(map).forEach(function(id){
    if(map[id])setField(id,map[id]);
  });

  // Sync directory selectors UI if present
  if($("dir-self")&&map["uft-self"])$("dir-self").value=map["uft-self"];
  if($("dir-spouse")&&map["uft-spouse"])$("dir-spouse").value=map["uft-spouse"];
  if($("dir-father")&&map["uft-father"])$("dir-father").value=map["uft-father"];
  if($("dir-mother")&&map["uft-mother"])$("dir-mother").value=map["uft-mother"];
  if($("dir-pgf")&&map["uft-pgf"])$("dir-pgf").value=map["uft-pgf"];
  if($("dir-pgm")&&map["uft-pgm"])$("dir-pgm").value=map["uft-pgm"];
  if($("dir-mgf")&&map["uft-mgf"])$("dir-mgf").value=map["uft-mgf"];
  if($("dir-mgm")&&map["uft-mgm"])$("dir-mgm").value=map["uft-mgm"];

  persistAll("auto genealogy");
  repaint();

  var report=[];
  report.push("Focus: "+(map["uft-self"]||"—"));
  report.push("Parents: "+[map["uft-father"],map["uft-mother"]].filter(Boolean).join(" · ")||"—");
  report.push("GP: "+[map["uft-pgf"],map["uft-pgm"],map["uft-mgf"],map["uft-mgm"]].filter(Boolean).join(" · ")||"—");
  report.push("Siblings: "+(splitNames(map["uft-siblings"]).length));
  report.push("Children: "+(splitNames(map["uft-children"]).length));
  var st=$("dir-status");
  if(st)st.textContent="Auto-built from "+dir.length+" directory rows · "+report.join(" · ");
  status("Auto genealogy applied · review × confirm · saved.");
  return map;
}

function setField(id,val){var el=$(id);if(el&&val!=null)el.value=val;}

function patchCore(){
  var api=w.ClarityAmanaTreeFlip;
  if(api&&typeof api.paint==="function"&&!api.__autoPatched){
    var orig=api.paint;
    api.paint=function(){
      var r=orig.apply(this,arguments);
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},40);
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},160);
      return r;
    };
    api.__autoPatched=true;
  }
  function hookLayout(id,mode){
    var el=$(id);if(!el||el.__autoLay)return;el.__autoLay=true;
    el.addEventListener("click",function(){
      try{localStorage.setItem(LAYOUT_KEY,mode);}catch(e){}
      setTimeout(function(){persistAll("layout "+mode);fortifyScrollMetrics();},80);
    });
  }
  hookLayout("lay-h","h");hookLayout("lay-v","v");
  ["uft-zoom-in","uft-zoom-out","uft-zoom-reset","uft-paint","uft-save"].forEach(function(id){
    var el=$(id);if(!el||el.__autoZ)return;el.__autoZ=true;
    el.addEventListener("click",function(){
      setTimeout(fortifyScrollMetrics,40);
      if(id==="uft-save")setTimeout(function(){persistAll("manual save");},50);
    });
  });
  FIELD_IDS.forEach(function(id){
    var el=$(id);if(!el||el.__autoF)return;el.__autoF=true;
    el.addEventListener("change",function(){persistDebounced("field");});
    el.addEventListener("blur",function(){persistDebounced("field");});
  });
  var world=$("uft-world");
  if(world&&w.MutationObserver&&!world.__autoObs){
    world.__autoObs=true;
    new MutationObserver(function(){setTimeout(fortifyScrollMetrics,20);}).observe(world,{attributes:true,attributeFilter:["style","class"]});
  }
}

/* Directory panel */
function panelHtml(){
  return '<div class="uft-dir-panel" id="uft-dir-panel" data-build-seal="AMANA-TREE-AUTO-20261225">'+
    '<p class="kicker">Build tree from member directory</p>'+
    '<h2>Search · assign · auto-construct pedigree</h2>'+
    '<p style="font-size:.78rem;line-height:1.45;padding:.45rem .6rem;border-radius:10px;border-left:3px solid rgba(212,180,90,.55);background:rgba(0,0,0,.22)">Scans registry + loaded cards (roles like father, pgf, sibling, child). <strong>Auto-build tree</strong> maps vitals into the viewport. Changes auto-save.</p>'+
    '<div class="uft-auto-bar">'+
    '<button type="button" id="dir-autobuild" style="padding:.45rem .9rem;border-radius:999px;border:1px solid rgba(212,180,90,.6);background:rgba(212,180,90,.28);color:#f6e7b2;font-weight:800;cursor:pointer;font-size:.8rem">⚡ Auto-build tree from directory</button>'+
    '<button type="button" id="dir-apply" style="padding:.4rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.45);background:rgba(30,125,94,.4);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">Apply selections → pedigree</button>'+
    '<button type="button" id="dir-refresh" style="padding:.4rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.35);background:rgba(0,0,0,.28);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">↻ Refresh</button>'+
    '<label style="display:inline-block;cursor:pointer;margin:0;padding:.4rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.35);background:rgba(0,0,0,.28);font-weight:700;font-size:.76rem">Import JSON<input type="file" id="dir-import" accept="application/json,.json" hidden/></label>'+
    '</div>'+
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
    '<p id="dir-status" style="font-size:.76rem;opacity:.9;margin:.4rem 0"></p>'+
    '<div class="uft-chips" id="dir-chips"></div></div>';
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
  if(st)st.textContent=dir.length?dir.length+" people in directory — try Auto-build tree":"Directory empty — import JSON or fill registry.";
  var chips=$("dir-chips");
  if(chips)chips.innerHTML=dir.slice(0,120).map(function(m){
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
function applySelections(){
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
  persistAll("directory apply");repaint();
  var st=$("dir-status");if(st)st.textContent="Selections applied · saved.";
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
      var reg=loadReg();
      list.forEach(function(m){m=norm(m);if(!m.name)return;var key=(m.name+"|"+(m.role||"")).toLowerCase(),found=-1;for(var i=0;i<reg.length;i++)if((reg[i].name+"|"+(reg[i].role||"")).toLowerCase()===key){found=i;break;}if(found>=0)reg[found]=Object.assign({},reg[found],m);else reg.push(m);});
      saveReg(reg);persistAll("import");refreshDir();
      var st=$("dir-status");if(st)st.textContent="Imported "+list.length+" · registry "+reg.length+".";
    }catch(e){var st2=$("dir-status");if(st2)st2.textContent="Invalid JSON.";}
  };
  reader.readAsText(file);
}
function injectPanel(){
  if($("uft-dir-panel")){
    // ensure autobuild button exists even if old panel present
    if(!$("dir-autobuild")){
      var bar=d.createElement("div");bar.className="uft-auto-bar";
      bar.innerHTML='<button type="button" id="dir-autobuild" style="padding:.45rem .9rem;border-radius:999px;border:1px solid rgba(212,180,90,.6);background:rgba(212,180,90,.28);color:#f6e7b2;font-weight:800;cursor:pointer;font-size:.8rem">⚡ Auto-build tree from directory</button>';
      $("uft-dir-panel").insertBefore(bar,$("uft-dir-panel").querySelector(".uft-dir-grid")||$("uft-dir-panel").firstChild);
      $("dir-autobuild").addEventListener("click",function(){autoBuildTree();});
    }
    return;
  }
  var anchor=$("uft-edit")||$("uft-registry")||$("uft-workspace");
  if(!anchor)return;
  var wrap=d.createElement("div");wrap.innerHTML=panelHtml();
  var node=wrap.firstChild;
  if(anchor.id==="uft-workspace")anchor.insertAdjacentElement("afterend",node);
  else anchor.insertAdjacentElement("beforebegin",node);
  refreshDir();
  ["dir-self","dir-spouse","dir-father","dir-mother","dir-pgf","dir-pgm","dir-mgf","dir-mgm"].forEach(wireSearch);
  $("dir-autobuild")&&$("dir-autobuild").addEventListener("click",function(){autoBuildTree();});
  $("dir-apply")&&$("dir-apply").addEventListener("click",applySelections);
  $("dir-refresh")&&$("dir-refresh").addEventListener("click",refreshDir);
  $("dir-import")&&$("dir-import").addEventListener("change",function(ev){importCards(ev.target.files&&ev.target.files[0]);ev.target.value="";});
  d.addEventListener("click",function(e){
    var t=e.target;if(!t||!t.getAttribute)return;
    var chip=t.getAttribute("data-dir-chip");
    if(chip&&$("dir-self")){$("dir-self").value=chip;var st=$("dir-status");if(st)st.textContent="Selected "+chip;}
  });
}
function injectTutorial(){
  if($("uft-tutorial"))return;
  var banner=d.querySelector(".banner")||d.querySelector("header");
  if(!banner)return;
  var det=d.createElement("details");det.className="uft-tutorial";det.id="uft-tutorial";det.open=true;
  det.innerHTML='<summary>📖 How to use · family tree</summary><ol>'+
    '<li><strong>Registry</strong> — add people (or Import JSON). Auto-saves on this device.</li>'+
    '<li><strong>Auto-build tree</strong> — one tap maps directory roles (father, mother, pgf, sibling, child…) into the pedigree.</li>'+
    '<li><strong>Manual build</strong> — search / select kin → Apply selections.</li>'+
    '<li><strong>Viewport</strong> — H/V remembered · zoom · drag pan · <em>tap to flip</em> · <em>Remove</em> only on the card back (with confirm).</li>'+
    '<li><strong>Farāʾiḍ</strong> — send outline when ready.</li></ol>';
  banner.insertAdjacentElement("afterend",det);
}
function injectPersistNote(){
  if($("uft-persist-note"))return;
  var chrome=d.querySelector("#uft-workspace .chrome")||$("uft-workspace");
  if(!chrome)return;
  var p=d.createElement("p");p.id="uft-persist-note";p.className="uft-persist-pill";p.textContent="Persistence ready";
  chrome.insertAdjacentElement("afterend",p);
}
function maybeOfferAuto(){
  var self=($("uft-self")||{}).value||"";
  var father=($("uft-father")||{}).value||"";
  var dir=directory();
  if(dir.length>=5 && !father && (!self || self==="You" || self==="")){
    var st=$("dir-status");
    if(st)st.textContent="Directory has "+dir.length+" people · pedigree still sparse — try ⚡ Auto-build tree.";
  }
}

function boot(){
  restoreOnBoot();
  injectTutorial();
  injectPersistNote();
  injectPanel();
  patchCore();
  fortifyScrollMetrics();
  injectDeleteButtons();
  maybeOfferAuto();
  repaint();
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();maybeOfferAuto();},500);
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},1200);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
setTimeout(boot,400);setTimeout(boot,1100);

w.ClarityAmanaTreeVpFortify={
  persistAll:persistAll,autoBuildTree:autoBuildTree,fortifyScrollMetrics:fortifyScrollMetrics,
  refreshDir:refreshDir,seal:"AMANA-TREE-AUTO-20261225"
};
})(window,document);
