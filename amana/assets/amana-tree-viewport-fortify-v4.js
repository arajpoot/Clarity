/*! amana-tree-viewport-fortify-v4 · AMANA-TREE-FARAID-GRAPH-20261225
 * Directory top search · farāʾiḍ graph inference · safe delete · persist
 */
(function(w,d){
"use strict";
if(w.__AMANA_TREE_VP_FORTIFY_V4__==="20261225")return;
w.__AMANA_TREE_VP_FORTIFY_V4__="20261225";

var TREE_KEY="clarity_uft_tree_v1", LEGACY_KEY="clarity_user_family_tree_v1";
var REG_KEY="clarity_uft_registry_v1", LOADED_KEY="clarity_uft_member_cards_v1", LAYOUT_KEY="clarity_uft_layout_v1";
var FIQH_KEY="clarity_amana_fiqh_outline_v1", HEIRS_KEY="clarity_amana_heirs_v1";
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
  if(/dead|deceas|passed|late|marhum|وفاة|متوف/.test(living))living="deceased";
  else if(/live|alive|hayy|حي|living/.test(living))living="living";
  else if(living!=="deceased"&&living!=="living")living="unknown";
  return{
    name:String(m.name||m.fullname||m.n||"").trim(),
    role:String(m.role||m.relation||m.gen||"").trim().toLowerCase(),
    gender:String(m.gender||m.sex||"").trim().toLowerCase(),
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
  o.edges=buildEdgeList(); // graph layer for farāʾiḍ
  o.heirMap=buildHeirMap();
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
    btn.type="button";btn.className="card-del";btn.textContent="Remove";
    btn.title="Remove from slot (card back only)";
    function doDelete(e){
      e.preventDefault();e.stopPropagation();
      if(e.stopImmediatePropagation)e.stopImmediatePropagation();
      if(!w.confirm("Remove “"+name+"” from pedigree"+(meta?" ("+meta+")":"")+"?"))return;
      var slot=SLOT_META[meta]||null;
      if(!slot){
        FIELD_IDS.forEach(function(id){
          var el=$(id);if(!el)return;
          if(splitNames(el.value).indexOf(name)>=0)removeNameFromField(id,name);
        });
      } else removeNameFromField(slot,name);
      persistAll("card delete");repaint();
      status("Removed "+name+" · saved.");
    }
    btn.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();});
    btn.addEventListener("click",doDelete);
    var back=card.querySelector(".face.back");
    if(back){back.style.position="relative";back.appendChild(btn);}
  });
}
function repaint(){
  if(w.ClarityAmanaTreeFlip&&typeof w.ClarityAmanaTreeFlip.paint==="function"){
    try{w.ClarityAmanaTreeFlip.paint();}catch(e){}
  } else if($("uft-paint"))$("uft-paint").click();
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();paintHeirCard();},60);
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},180);
}
function setField(id,val){var el=$(id);if(el&&val!=null)el.value=val;}

/* —— Farāʾiḍ graph layer —— */
var ROLE_MAP={
  self:["self","focus","you","me"],
  spouse:["spouse","wife","husband","zawj","zawja"],
  father:["father","dad","abu","walid"],
  mother:["mother","mom","ummi","walida"],
  pgf:["paternal grandfather","pgf","father's father","dada"],
  pgm:["paternal grandmother","pgm","father's mother","dadi"],
  mgf:["maternal grandfather","mgf","mother's father","nana"],
  mgm:["maternal grandmother","mgm","mother's mother","nani"],
  sibling:["sibling","brother","sister","bhai","behn"],
  child:["child","son","daughter","beta","beti"],
  grandchild:["grandchild","grandson","granddaughter"]
};
function roleBucket(role){
  role=String(role||"").toLowerCase().trim();
  if(!role)return null;
  if(role==="g1"||role==="g2"||role==="g3")return "lineage_"+role;
  for(var k in ROLE_MAP){
    for(var i=0;i<ROLE_MAP[k].length;i++){
      if(role===ROLE_MAP[k][i]||role.indexOf(ROLE_MAP[k][i])>=0)return k;
    }
  }
  return null;
}
function buildEdgeList(){
  var t=collectFields();
  var edges=[];
  var self=(t["uft-self"]||"").trim();
  function add(type,from,to){if(from&&to)edges.push({type:type,from:from,to:to});}
  if(self){
    add("spouse",self,t["uft-spouse"]);
    add("parent",t["uft-father"],self);
    add("parent",t["uft-mother"],self);
    add("parent",t["uft-pgf"],t["uft-father"]);
    add("parent",t["uft-pgm"],t["uft-father"]);
    add("parent",t["uft-mgf"],t["uft-mother"]);
    add("parent",t["uft-mgm"],t["uft-mother"]);
    splitNames(t["uft-siblings"]).forEach(function(n){add("sibling",self,n);});
    splitNames(t["uft-children"]).forEach(function(n){add("parent",self,n);});
    splitNames(t["uft-grandchildren"]).forEach(function(n){add("descendant",self,n);});
  }
  return edges;
}
function livingOf(name){
  if(!name)return"unknown";
  var dir=directory();
  for(var i=0;i<dir.length;i++)if(dir[i].name===name)return dir[i].living||"unknown";
  return"unknown";
}
function genderOf(name){
  var dir=directory();
  for(var i=0;i<dir.length;i++)if(dir[i].name===name)return dir[i].gender||"";
  return"";
}
/** Farāʾiḍ-oriented heir map: prefer living; classify by classical near-heir buckets */
function buildHeirMap(){
  var t=collectFields();
  var focus=(t["uft-self"]||"").trim();
  function pack(name,cls){
    if(!name)return null;
    return{name:name,class:cls,living:livingOf(name),gender:genderOf(name)};
  }
  var children=splitNames(t["uft-children"]).map(function(n){return pack(n,"child");}).filter(Boolean);
  var siblings=splitNames(t["uft-siblings"]).map(function(n){return pack(n,"sibling");}).filter(Boolean);
  var map={
    focus:pack(focus,"focus"),
    spouse:pack(t["uft-spouse"],"spouse"),
    father:pack(t["uft-father"],"father"),
    mother:pack(t["uft-mother"],"mother"),
    children:children,
    siblings:siblings,
    paternal_grandparents:[pack(t["uft-pgf"],"pgf"),pack(t["uft-pgm"],"pgm")].filter(Boolean),
    maternal_grandparents:[pack(t["uft-mgf"],"mgf"),pack(t["uft-mgm"],"mgm")].filter(Boolean),
    grandchildren:splitNames(t["uft-grandchildren"]).map(function(n){return pack(n,"grandchild");}).filter(Boolean),
    /* classical priority hints for study (not a fatwa) */
    primary_living_heirs:[]
  };
  function pushLiving(list){
    (list||[]).forEach(function(p){
      if(p&&p.living==="living")map.primary_living_heirs.push(p);
      else if(p&&p.living==="unknown"&&p.name)map.primary_living_heirs.push(p);
    });
  }
  // educational order often checked first: spouse, children, parents, then siblings (context-dependent)
  if(map.spouse)pushLiving([map.spouse]);
  pushLiving(children);
  pushLiving([map.father,map.mother]);
  pushLiving(siblings);
  return map;
}
function pushFiqhOutline(){
  var hm=buildHeirMap();
  var outline={
    at:new Date().toISOString(),
    source:"amana-tree-faraid-graph-v4",
    focus:hm.focus&&hm.focus.name||"",
    spouse:hm.spouse&&hm.spouse.name||"",
    father:hm.father&&hm.father.name||"",
    mother:hm.mother&&hm.mother.name||"",
    children:(hm.children||[]).map(function(p){return p.name;}),
    siblings:(hm.siblings||[]).map(function(p){return p.name;}),
    paternal_grandparents:(hm.paternal_grandparents||[]).map(function(p){return p.name;}),
    maternal_grandparents:(hm.maternal_grandparents||[]).map(function(p){return p.name;}),
    grandchildren:(hm.grandchildren||[]).map(function(p){return p.name;}),
    living_flags:{
      spouse:hm.spouse&&hm.spouse.living,
      father:hm.father&&hm.father.living,
      mother:hm.mother&&hm.mother.living,
      children:(hm.children||[]).map(function(p){return{name:p.name,living:p.living,gender:p.gender};}),
      siblings:(hm.siblings||[]).map(function(p){return{name:p.name,living:p.living,gender:p.gender};})
    },
    primary_living_heirs:hm.primary_living_heirs,
    edges:buildEdgeList(),
    disclaimer:"Educational outline only — not a fatwa. Confirm with a qualified scholar."
  };
  try{localStorage.setItem(FIQH_KEY,JSON.stringify(outline));}catch(e){}
  try{
    var h=JSON.parse(localStorage.getItem(HEIRS_KEY)||"{}");
    if(outline.spouse)h["ahr-spouse"]=outline.spouse;
    if(outline.children.length)h["ahr-children"]=outline.children.join(", ");
    var parents=[outline.father,outline.mother].filter(Boolean).join(", ");
    if(parents)h["ahr-parents"]=parents;
    if(outline.siblings.length)h["ahr-siblings"]=outline.siblings.join(", ");
    if(outline.focus)h["ahr-fullname"]=h["ahr-fullname"]||outline.focus;
    localStorage.setItem(HEIRS_KEY,JSON.stringify(h));
  }catch(e2){}
  return outline;
}

function autoBuildTree(){
  var dir=directory();
  var buckets={};
  Object.keys(ROLE_MAP).forEach(function(k){buckets[k]=[];});
  dir.forEach(function(m){
    var b=roleBucket(m.role);
    if(b&&buckets[b])buckets[b].push(m);
  });
  function first(list){
    if(!list||!list.length)return"";
    var living=list.filter(function(m){return m.living==="living";});
    return(living[0]||list[0]).name;
  }
  function names(list){return(list||[]).map(function(m){return m.name;}).filter(Boolean);}
  var map={
    "uft-self":first(buckets.self)||"",
    "uft-spouse":first(buckets.spouse),
    "uft-father":first(buckets.father),
    "uft-mother":first(buckets.mother),
    "uft-pgf":first(buckets.pgf),
    "uft-pgm":first(buckets.pgm),
    "uft-mgf":first(buckets.mgf),
    "uft-mgm":first(buckets.mgm),
    "uft-siblings":names(buckets.sibling).join(", "),
    "uft-children":names(buckets.child).join(", "),
    "uft-grandchildren":names(buckets.grandchild).join(", ")
  };
  Object.keys(map).forEach(function(id){if(map[id])setField(id,map[id]);});
  ["dir-self","dir-spouse","dir-father","dir-mother","dir-pgf","dir-pgm","dir-mgf","dir-mgm"].forEach(function(id){
    var key="uft-"+id.replace("dir-","");
    if(id==="dir-self")key="uft-self";
    if($(id)&&map[key])$(id).value=map[key];
  });
  persistAll("auto genealogy");
  pushFiqhOutline();
  repaint();
  var st=$("dir-status");
  if(st)st.textContent="Auto-built · edges "+buildEdgeList().length+" · living-heir hints ready for Farāʾiḍ.";
  status("Auto genealogy + farāʾiḍ outline saved.");
  return map;
}

/* Directory search + panel */
var _dirFilter="";
function fillSelect(sel,multi){
  if(!sel)return;
  var dir=directory(),q=_dirFilter,prev=multi?Array.prototype.map.call(sel.selectedOptions||[],function(o){return o.value;}):[sel.value];
  sel.innerHTML=multi?"":'<option value="">Select…</option>';
  dir.forEach(function(m){
    if(q){
      var hay=(m.name+" "+m.role+" "+m.city+" "+m.living).toLowerCase();
      if(hay.indexOf(q)<0)return;
    }
    var opt=d.createElement("option");
    opt.value=m.name;
    opt.textContent=m.name+(m.role?" · "+m.role:"")+(m.living==="deceased"?" · 🖤":m.living==="living"?" · 💚":"");
    sel.appendChild(opt);
  });
  if(multi)Array.prototype.forEach.call(sel.options,function(o){o.selected=prev.indexOf(o.value)>=0;});
  else if(prev[0])sel.value=prev[0];
}
function refreshDir(){
  ["dir-self","dir-spouse","dir-father","dir-mother","dir-pgf","dir-pgm","dir-mgf","dir-mgm"].forEach(function(id){fillSelect($(id),false);});
  fillSelect($("dir-siblings"),true);fillSelect($("dir-children"),true);
  var dir=directory(),st=$("dir-status"),q=_dirFilter;
  var shown=dir.filter(function(m){if(!q)return true;return(m.name+" "+m.role+" "+m.city).toLowerCase().indexOf(q)>=0;});
  if(st)st.textContent=(q?shown.length+" / ":"")+dir.length+" in directory"+(q?" (filtered)":"")+" · type above to search all lists";
  var chips=$("dir-chips");
  if(chips){
    chips.innerHTML=dir.map(function(m){
      var hide=q&&(m.name+" "+m.role+" "+m.city).toLowerCase().indexOf(q)<0;
      return '<button type="button" class="uft-chip'+(hide?" is-hide":"")+'" data-dir-chip="'+esc(m.name)+'">'+esc(m.name)+(m.role?" · "+esc(m.role):"")+"</button>";
    }).join("");
  }
}
function wireSearch(base){
  var inp=$(base+"-q"),res=$(base+"-res"),sel=$(base);if(!inp||!res||!sel)return;
  function run(){
    var q=(inp.value||"").trim().toLowerCase();if(!q){res.style.display="none";return;}
    var hits=directory().filter(function(m){
      return(m.name+" "+m.role+" "+m.city+" "+m.living).toLowerCase().indexOf(q)>=0;
    }).slice(0,40);
    res.innerHTML=hits.map(function(m){
      return '<button type="button" data-pick="'+esc(m.name)+'">'+esc(m.name)+(m.role?" · "+esc(m.role):"")+(m.living==="living"?" 💚":m.living==="deceased"?" 🖤":"")+"</button>";
    }).join("")||'<button type="button" disabled>No matches</button>';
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
  persistAll("directory apply");pushFiqhOutline();repaint();
  var st=$("dir-status");if(st)st.textContent="Applied · farāʾiḍ outline updated.";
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
function paintHeirCard(){
  var host=$("uft-heir-card");if(!host)return;
  var hm=buildHeirMap();
  function line(label,p){
    if(!p)return"";
    var ic=p.living==="living"?"💚":p.living==="deceased"?"🖤":"⚪";
    return '<span class="tag">'+ic+" "+esc(label)+": "+esc(p.name)+"</span>";
  }
  var html='<h3>Farāʾiḍ study map · from pedigree graph</h3>';
  html+='<p style="opacity:.85;margin:0 0 .35rem">Educational near-heir snapshot (living preferred). Not a fatwa.</p>';
  html+=line("Focus",hm.focus)+line("Spouse",hm.spouse)+line("Father",hm.father)+line("Mother",hm.mother);
  (hm.children||[]).forEach(function(p){html+=line("Child",p);});
  (hm.siblings||[]).forEach(function(p){html+=line("Sibling",p);});
  html+='<div class="uft-auto-bar" style="margin-top:.45rem">';
  html+='<button type="button" id="heir-push-fiqh" style="padding:.4rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.5);background:rgba(30,125,94,.4);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">Send outline → Farāʾiḍ</button>';
  html+='<a href="/amana/fiqh/" style="padding:.4rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.35);background:rgba(0,0,0,.28);color:inherit;font-weight:700;font-size:.76rem;text-decoration:none">Open Farāʾiḍ →</a>';
  html+="</div>";
  host.innerHTML=html;
  var b=$("heir-push-fiqh");
  if(b)b.addEventListener("click",function(){
    pushFiqhOutline();
    status("Farāʾiḍ outline + living flags saved on device.");
    persistNote("Outline pushed with living/gender flags");
  });
}
function panelHtml(){
  return '<div class="uft-dir-panel" id="uft-dir-panel" data-build-seal="AMANA-TREE-FARAID-GRAPH-20261225">'+
    '<p class="kicker">Build tree from member directory</p>'+
    '<h2>Search whole directory · assign · auto-construct</h2>'+
    '<input type="search" class="uft-dir-search" id="dir-global-q" placeholder="🔍 Search all members (name, role, city)…" autocomplete="off" enterkeyhint="search"/>'+
    '<p style="font-size:.78rem;line-height:1.45;padding:.45rem .6rem;border-radius:10px;border-left:3px solid rgba(212,180,90,.55);background:rgba(0,0,0,.22)">Graph edges + living flags feed Farāʾiḍ outline accuracy. Auto-build maps roles; mark living/deceased in registry for better heir hints.</p>'+
    '<div class="uft-auto-bar">'+
    '<button type="button" id="dir-autobuild" style="padding:.45rem .9rem;border-radius:999px;border:1px solid rgba(212,180,90,.6);background:rgba(212,180,90,.28);color:#f6e7b2;font-weight:800;cursor:pointer;font-size:.8rem">⚡ Auto-build tree</button>'+
    '<button type="button" id="dir-apply" style="padding:.4rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.45);background:rgba(30,125,94,.4);color:inherit;font-weight:700;cursor:pointer;font-size:.76rem">Apply selections</button>'+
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
    '<div class="uft-chips" id="dir-chips"></div>'+
    '<div class="uft-heir-card" id="uft-heir-card"></div>'+
    '</div>';
}
function field(id,label){
  return '<div class="uft-search-wrap"><label for="'+id+'" style="display:block;font-size:.76rem;margin:.2rem 0 .08rem">'+label+'</label>'+
    '<input type="search" id="'+id+'-q" placeholder="Search…" style="width:100%;padding:.35rem .45rem;border-radius:8px;border:1px solid rgba(212,180,90,.3);background:#0c1c16;color:inherit;margin-bottom:.2rem"/>'+
    '<div class="uft-search-res" id="'+id+'-res"></div>'+
    '<select id="'+id+'" style="width:100%;padding:.35rem;border-radius:8px;border:1px solid rgba(212,180,90,.3);background:#0c1c16;color:inherit"><option value="">Select…</option></select></div>';
}
function injectPanel(){
  if($("uft-dir-panel")&&$("dir-global-q")){refreshDir();paintHeirCard();return;}
  // replace old panel if present without global search
  var old=$("uft-dir-panel");
  if(old)old.remove();
  var anchor=$("uft-edit")||$("uft-registry")||$("uft-workspace");
  if(!anchor)return;
  var wrap=d.createElement("div");wrap.innerHTML=panelHtml();
  var node=wrap.firstChild;
  if(anchor.id==="uft-workspace")anchor.insertAdjacentElement("afterend",node);
  else anchor.insertAdjacentElement("beforebegin",node);
  refreshDir();paintHeirCard();
  var gq=$("dir-global-q");
  if(gq){
    gq.addEventListener("input",function(){
      _dirFilter=(gq.value||"").trim().toLowerCase();
      refreshDir();
    });
  }
  ["dir-self","dir-spouse","dir-father","dir-mother","dir-pgf","dir-pgm","dir-mgf","dir-mgm"].forEach(wireSearch);
  $("dir-autobuild")&&$("dir-autobuild").addEventListener("click",autoBuildTree);
  $("dir-apply")&&$("dir-apply").addEventListener("click",applySelections);
  $("dir-refresh")&&$("dir-refresh").addEventListener("click",function(){_dirFilter="";if($("dir-global-q"))$("dir-global-q").value="";refreshDir();});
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
  det.innerHTML='<summary>📖 How to use · family tree + Farāʾiḍ graph</summary><ol>'+
    '<li><strong>Search directory</strong> — use the top search box to filter all dropdowns and chips (name, role, city).</li>'+
    '<li><strong>Registry vitals</strong> — set Living / Deceased (and gender) so heir hints prefer living relatives.</li>'+
    '<li><strong>Auto-build</strong> — maps roles into pedigree and writes graph edges + Farāʾiḍ outline.</li>'+
    '<li><strong>Farāʾiḍ study map</strong> — review living flags, then Send outline → Farāʾiḍ.</li>'+
    '<li><strong>Cards</strong> — tap to flip; Remove only on the back with confirm.</li></ol>';
  banner.insertAdjacentElement("afterend",det);
}
function injectPersistNote(){
  if($("uft-persist-note"))return;
  var chrome=d.querySelector("#uft-workspace .chrome")||$("uft-workspace");
  if(!chrome)return;
  var p=d.createElement("p");p.id="uft-persist-note";p.className="uft-persist-pill";p.textContent="Persistence ready";
  chrome.insertAdjacentElement("afterend",p);
}
function patchCore(){
  var api=w.ClarityAmanaTreeFlip;
  if(api&&typeof api.paint==="function"&&!api.__fgPatched){
    var orig=api.paint;
    api.paint=function(){
      var r=orig.apply(this,arguments);
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();paintHeirCard();},40);
      setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},160);
      return r;
    };
    api.__fgPatched=true;
  }
  function hookLayout(id,mode){
    var el=$(id);if(!el||el.__fgLay)return;el.__fgLay=true;
    el.addEventListener("click",function(){try{localStorage.setItem(LAYOUT_KEY,mode);}catch(e){}setTimeout(function(){persistAll("layout");fortifyScrollMetrics();},80);});
  }
  hookLayout("lay-h","h");hookLayout("lay-v","v");
  ["uft-zoom-in","uft-zoom-out","uft-zoom-reset","uft-paint","uft-save"].forEach(function(id){
    var el=$(id);if(!el||el.__fgZ)return;el.__fgZ=true;
    el.addEventListener("click",function(){setTimeout(fortifyScrollMetrics,40);if(id==="uft-save")setTimeout(function(){persistAll("manual");},50);});
  });
  FIELD_IDS.forEach(function(id){
    var el=$(id);if(!el||el.__fgF)return;el.__fgF=true;
    el.addEventListener("change",function(){persistDebounced("field");});
    el.addEventListener("blur",function(){persistDebounced("field");});
  });
  // Hook existing "Send outline" if present
  var so=$("uft-to-fiqh");
  if(so&&!so.__fg){so.__fg=true;so.addEventListener("click",function(){pushFiqhOutline();});}
  var world=$("uft-world");
  if(world&&w.MutationObserver&&!world.__fgObs){
    world.__fgObs=true;
    new MutationObserver(function(){setTimeout(fortifyScrollMetrics,20);}).observe(world,{attributes:true,attributeFilter:["style","class"]});
  }
}
function boot(){
  restoreOnBoot();injectTutorial();injectPersistNote();injectPanel();patchCore();
  fortifyScrollMetrics();injectDeleteButtons();paintHeirCard();repaint();
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();paintHeirCard();},500);
  setTimeout(function(){fortifyScrollMetrics();injectDeleteButtons();},1200);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
setTimeout(boot,400);setTimeout(boot,1100);
w.ClarityAmanaTreeVpFortify={
  persistAll:persistAll,autoBuildTree:autoBuildTree,buildHeirMap:buildHeirMap,pushFiqhOutline:pushFiqhOutline,
  fortifyScrollMetrics:fortifyScrollMetrics,refreshDir:refreshDir,seal:"AMANA-TREE-FARAID-GRAPH-20261225"
};
})(window,document);
