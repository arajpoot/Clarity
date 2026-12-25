/*! amana-tree-parity-v1 · AMANA-TREE-PARITY-20261225 */
(function(w,d){
"use strict";
if(w.__AMANA_TREE_PARITY_V1__==="20261225")return;w.__AMANA_TREE_PARITY_V1__="20261225";
var TREE_KEY="clarity_uft_tree_v1",REG_KEY="clarity_uft_registry_v1",LOADED_KEY="clarity_uft_member_cards_v1";
var LEGACY_KEY="clarity_user_family_tree_v1",HEIRS_KEY="clarity_amana_heirs_v1",FIQH_KEY="clarity_amana_fiqh_outline_v1";
var zoom=1,layout="h";
var FIELD_IDS=["uft-self","uft-spouse","uft-father","uft-mother","uft-pgf","uft-pgm","uft-mgf","uft-mgm","uft-siblings","uft-children","uft-grandchildren"];
var SEL_MAP={"uft-self":"sel-self","uft-spouse":"sel-spouse","uft-father":"sel-father","uft-mother":"sel-mother","uft-pgf":"sel-pgf","uft-pgm":"sel-pgm","uft-mgf":"sel-mgf","uft-mgm":"sel-mgm"};
var MULTI=["sel-siblings","sel-children","sel-grandchildren"];
function $(id){return d.getElementById(id);}
function status(t){var el=$("uft-status");if(el)el.textContent=t||"";}
function ioStatus(t){var el=$("io-status");if(el)el.textContent=t||"";}
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function splitNames(s){return String(s||"").split(/[\n,;]+/).map(function(x){return x.trim();}).filter(Boolean);}
function initials(name){var p=String(name||"").trim().split(/\s+/).filter(Boolean);if(!p.length)return"?";if(p.length===1)return p[0].slice(0,2).toUpperCase();return(p[0][0]+p[p.length-1][0]).toUpperCase();}
function normLiving(v){v=String(v||"").toLowerCase().trim();if(/dead|deceas|passed|late|marhum|وفاة/.test(v))return"deceased";if(/live|alive|hayy|living/.test(v))return"living";if(v==="deceased"||v==="living")return v;return"unknown";}
function normalizeMember(m){m=m||{};return{name:String(m.name||m.fullname||m.n||"").trim(),role:String(m.role||m.relation||m.gen||"").trim(),gender:String(m.gender||"").trim().toLowerCase(),phone:String(m.phone||"").trim(),email:String(m.email||"").trim(),city:String(m.city||"").trim(),note:String(m.note||"").trim(),age:String(m.age||m.year||m.yob||"").trim(),living:normLiving(m.living||m.status||m.vital||"unknown")};}
function loadReg(){try{var raw=localStorage.getItem(REG_KEY);if(raw){var o=JSON.parse(raw);return(Array.isArray(o)?o:(o.members||[])).map(normalizeMember).filter(function(m){return m.name;});}}catch(e){}return[];}
function saveReg(list){try{localStorage.setItem(REG_KEY,JSON.stringify(list));return true;}catch(e){return false;}}
function loadLoaded(){try{var raw=localStorage.getItem(LOADED_KEY);if(!raw)return[];var o=JSON.parse(raw);return(Array.isArray(o)?o:(o.cards||o.members||[])).map(normalizeMember).filter(function(m){return m.name;});}catch(e){return[];}}
function saveLoaded(list){try{localStorage.setItem(LOADED_KEY,JSON.stringify(list));return true;}catch(e){return false;}}
function directory(){var map={},out=[];loadReg().concat(loadLoaded()).forEach(function(m){var k=(m.name||"").toLowerCase();if(!k)return;if(!map[k]){map[k]=Object.assign({},m);out.push(map[k]);}else{map[k]=Object.assign({},map[k],m);for(var i=0;i<out.length;i++){if(out[i].name.toLowerCase()===k){out[i]=map[k];break;}}}});out.sort(function(a,b){return a.name.localeCompare(b.name);});return out;}
function regIndex(){var map={};directory().forEach(function(m){map[m.name.toLowerCase()]=m;});return map;}
function loadTree(){try{var raw=localStorage.getItem(TREE_KEY)||localStorage.getItem(LEGACY_KEY);if(raw)return JSON.parse(raw);}catch(e){}return{};}
function treeState(){var o=loadTree()||{},t={};FIELD_IDS.forEach(function(id){t[id]=o[id]||"";});if(!t["uft-self"]&&(o.self||o.focus))t["uft-self"]=o.self||o.focus;return t;}
function saveTreeState(t){var o=Object.assign({},loadTree(),t);o.savedAt=new Date().toISOString();o.registry=loadReg();o.layout=layout;try{localStorage.setItem(TREE_KEY,JSON.stringify(o));localStorage.setItem(LEGACY_KEY,JSON.stringify(o));return true;}catch(e){return false;}}

function flipCard(name,meta,cls){
  if(!name)return '<div class="ghost">—</div>';
  var m=regIndex()[String(name).toLowerCase()]||{},living=m.living||"unknown",dead=living==="deceased"?" deceased":"",icons="";
  if(living==="living")icons+="💚"; if(living==="deceased")icons+="🖤"; if(m.age)icons+=" 🎂 "+esc(m.age);
  var back='<div style="font-weight:700;color:#e8d5a3;margin-bottom:.2rem">'+esc(name)+'</div><div>Role: '+esc(meta||m.role||"—")+'</div><div>Status: '+esc(living)+'</div><div>Gender: '+esc(m.gender||"—")+'</div><div>Age/year: '+esc(m.age||"—")+'</div><div>Phone: '+esc(m.phone||"—")+'</div><div>Email: '+esc(m.email||"—")+'</div><div>City: '+esc(m.city||"—")+'</div>'+(m.note?'<div>Note: '+esc(m.note)+'</div>':'')+'<div style="margin-top:auto;opacity:.65;font-size:.62rem;text-align:center">tap to flip back</div>';
  return '<div class="flip '+(cls||"")+dead+'" data-flip-card="1" role="button" tabindex="0"><div class="flip-inner"><div class="face front"><div class="av">'+esc(initials(name))+'</div><div class="nm">'+esc(name)+'</div>'+(meta?'<div class="meta">'+esc(meta)+'</div>':'')+(icons?'<div class="icons">'+icons+'</div>':'')+'</div><div class="face back">'+back+'</div></div></div>';
}
function applyZoom(){var world=$("uft-world");if(world)world.style.transform="scale("+zoom+")";}
function paint(){
  var t=treeState(),self=(t["uft-self"]||"").trim()||"You",host=$("uft-pedigree");if(!host)return;
  host.className="pedigree layout-"+layout;
  var gp='<div class="gen"><div class="gen-label">Paternal / Maternal GP</div>'+flipCard(t["uft-pgf"],"Father's father","pat")+flipCard(t["uft-pgm"],"Father's mother","pat")+flipCard(t["uft-mgf"],"Mother's father","mat")+flipCard(t["uft-mgm"],"Mother's mother","mat")+"</div>";
  var parents='<div class="gen"><div class="gen-label">Parents</div>'+flipCard(t["uft-father"],"Father","pat")+flipCard(t["uft-mother"],"Mother","mat")+"</div>";
  var focus='<div class="gen"><div class="gen-label">Youngest · You</div>'+flipCard(self,"Focus","focus")+flipCard(t["uft-spouse"],"Spouse","")+"</div>";
  var hh='<div class="hh gen"><div class="gen-label">Household</div>'+splitNames(t["uft-siblings"]).slice(0,10).map(function(n){return flipCard(n,"Sibling","");}).join("")+splitNames(t["uft-children"]).slice(0,12).map(function(n){return flipCard(n,"Child","");}).join("")+splitNames(t["uft-grandchildren"]).slice(0,10).map(function(n){return flipCard(n,"Grandchild","");}).join("")+"</div>";
  host.innerHTML=gp+parents+focus+hh;applyZoom();
  var dir=directory();if($("uft-meta"))$("uft-meta").textContent=dir.length+" unique member(s) in directory · layout "+(layout==="v"?"vertical":"horizontal");
  status("Pedigree painted · zoom "+Math.round(zoom*100)+"% · drag to pan · tap cards to flip.");
}
function fillSelect(sel,multi){if(!sel)return;var dir=directory(),prev=multi?Array.prototype.map.call(sel.selectedOptions,function(o){return o.value;}):[sel.value];sel.innerHTML=multi?"":'<option value="">Select…</option>';dir.forEach(function(m){var opt=d.createElement("option");opt.value=m.name;opt.textContent=m.name+(m.role?" · "+m.role:"");sel.appendChild(opt);});if(multi)Array.prototype.forEach.call(sel.options,function(o){o.selected=prev.indexOf(o.value)>=0;});else if(prev[0])sel.value=prev[0];}
function refreshDirectoryUI(){
  Object.keys(SEL_MAP).forEach(function(tid){fillSelect($(SEL_MAP[tid]),false);});
  MULTI.forEach(function(id){fillSelect($(id),true);});
  var dir=directory();
  if($("dir-count"))$("dir-count").textContent=dir.length?dir.length+" people available to map":"Directory empty — import JSON or add registry rows.";
  if($("loaded-status"))$("loaded-status").textContent=loadLoaded().length+" loaded card(s)";
  var chips=$("dir-chips");if(chips)chips.innerHTML=dir.slice(0,120).map(function(m){return '<button type="button" class="chip" data-chip="'+esc(m.name)+'">'+esc(m.name)+(m.role?" · "+esc(m.role):"")+'</button>';}).join("");
}
function wireSearch(inputId,resId,selectId){
  var inp=$(inputId),res=$(resId),sel=$(selectId);if(!inp||!res||!sel)return;
  function run(){var q=(inp.value||"").trim().toLowerCase();var dir=directory().filter(function(m){if(!q)return true;return(m.name+" "+m.role+" "+m.city).toLowerCase().indexOf(q)>=0;}).slice(0,40);if(!q){res.style.display="none";res.innerHTML="";return;}res.innerHTML=dir.map(function(m){return '<button type="button" data-pick="'+esc(m.name)+'">'+esc(m.name)+(m.role?" · "+esc(m.role):"")+'</button>';}).join("")||'<button type="button" disabled>No matches</button>';res.style.display="block";}
  inp.addEventListener("input",run);inp.addEventListener("focus",run);
  res.addEventListener("click",function(e){var b=e.target.closest("[data-pick]");if(!b)return;sel.value=b.getAttribute("data-pick");inp.value=b.getAttribute("data-pick");res.style.display="none";});
  d.addEventListener("click",function(e){if(!res.contains(e.target)&&e.target!==inp)res.style.display="none";});
}
function applyBuild(){
  var t=treeState();Object.keys(SEL_MAP).forEach(function(tid){var sel=$(SEL_MAP[tid]);if(sel&&sel.value)t[tid]=sel.value;});
  function multiVal(id){var sel=$(id);if(!sel)return"";return Array.prototype.map.call(sel.selectedOptions,function(o){return o.value;}).filter(Boolean).join(", ");}
  t["uft-siblings"]=multiVal("sel-siblings")||t["uft-siblings"];t["uft-children"]=multiVal("sel-children")||t["uft-children"];t["uft-grandchildren"]=multiVal("sel-grandchildren")||t["uft-grandchildren"];
  saveTreeState(t);paint();status("Applied directory selections → pedigree.");
}
function autoRoles(){
  var dir=directory(),t=treeState();
  function findRole(roles){roles=roles.map(function(r){return r.toLowerCase();});for(var i=0;i<dir.length;i++){var r=(dir[i].role||"").toLowerCase();if(roles.indexOf(r)>=0)return dir[i].name;}return"";}
  t["uft-self"]=t["uft-self"]||findRole(["focus","self"])||(dir[0]&&dir[0].name)||"";
  t["uft-spouse"]=t["uft-spouse"]||findRole(["spouse"]);t["uft-father"]=t["uft-father"]||findRole(["father"]);t["uft-mother"]=t["uft-mother"]||findRole(["mother"]);
  t["uft-pgf"]=t["uft-pgf"]||findRole(["paternal grandfather","pgf"]);t["uft-pgm"]=t["uft-pgm"]||findRole(["paternal grandmother","pgm"]);
  t["uft-mgf"]=t["uft-mgf"]||findRole(["maternal grandfather","mgf"]);t["uft-mgm"]=t["uft-mgm"]||findRole(["maternal grandmother","mgm"]);
  var sibs=dir.filter(function(m){return/sibling|brother|sister/.test((m.role||"").toLowerCase());}).map(function(m){return m.name;});
  var kids=dir.filter(function(m){return/child|son|daughter/.test((m.role||"").toLowerCase())&&!/grand/.test((m.role||"").toLowerCase());}).map(function(m){return m.name;});
  var gkids=dir.filter(function(m){return/grandchild|grandson|granddaughter/.test((m.role||"").toLowerCase());}).map(function(m){return m.name;});
  if(sibs.length)t["uft-siblings"]=sibs.join(", ");if(kids.length)t["uft-children"]=kids.join(", ");if(gkids.length)t["uft-grandchildren"]=gkids.join(", ");
  saveTreeState(t);Object.keys(SEL_MAP).forEach(function(tid){var sel=$(SEL_MAP[tid]);if(sel&&t[tid])sel.value=t[tid];});paint();status("Auto-suggested from registry roles · review then Save.");
}

function filteredReg(){var q=(($("flt-q")||{}).value||"").trim().toLowerCase(),role=(($("flt-role")||{}).value||"").trim().toLowerCase(),living=(($("flt-living")||{}).value||"").trim().toLowerCase();return loadReg().filter(function(m){if(role&&String(m.role||"").toLowerCase()!==role)return false;if(living&&m.living!==living)return false;if(!q)return true;return[m.name,m.role,m.phone,m.email,m.city,m.note,m.age,m.gender].join(" ").toLowerCase().indexOf(q)>=0;});}
function paintReg(){
  var roles={},sel=$("flt-role"),cur=sel?sel.value:"";loadReg().forEach(function(m){if(m.role)roles[m.role]=true;});
  if(sel){sel.innerHTML='<option value="">All roles</option>';Object.keys(roles).sort().forEach(function(r){sel.innerHTML+='<option value="'+esc(r)+'">'+esc(r)+'</option>';});sel.value=cur;}
  var host=$("reg-table-host");if(!host)return;var list=filteredReg();
  if(!list.length){host.innerHTML="<p class='hint'>No registry contacts yet. Add a person above, or pull names from the tree.</p>";return;}
  var html="<table class='am'><thead><tr><th></th><th>Name</th><th>Relation</th><th>Gender</th><th>Vital</th><th>Age</th><th>Phone</th><th>City</th><th></th></tr></thead><tbody>";
  list.forEach(function(m){var ic=(m.living==="living"?"💚":m.living==="deceased"?"🖤":"⚪")+(m.age?" 🎂":"");html+="<tr><td>"+ic+"</td><td>"+esc(m.name)+"</td><td>"+esc(m.role)+"</td><td>"+esc(m.gender)+"</td><td>"+esc(m.living)+"</td><td>"+esc(m.age)+"</td><td>"+esc(m.phone)+"</td><td>"+esc(m.city)+"</td><td><button type='button' class='btn soft' data-reg-del='"+esc(m.name)+"|"+esc(m.role)+"'>Remove</button></td></tr>";});
  html+="</tbody></table>";host.innerHTML=html;
}
function upsertMember(m){m=normalizeMember(m);if(!m.name)return;var cur=loadReg(),key=(m.name+"|"+(m.role||"")).toLowerCase(),found=-1;for(var i=0;i<cur.length;i++){if((cur[i].name+"|"+(cur[i].role||"")).toLowerCase()===key){found=i;break;}}if(found>=0)cur[found]=Object.assign({},cur[found],m);else cur.push(m);saveReg(cur);paintReg();refreshDirectoryUI();paint();}
function mergeLoaded(list){var cur=loadLoaded();(list||[]).forEach(function(m){m=normalizeMember(m);if(!m.name)return;var k=m.name.toLowerCase(),found=-1;for(var i=0;i<cur.length;i++){if(cur[i].name.toLowerCase()===k){found=i;break;}}if(found>=0)cur[found]=Object.assign({},cur[found],m);else cur.push(m);});saveLoaded(cur);}
function importJsonFile(file,asLoaded){if(!file)return;var reader=new FileReader();reader.onload=function(){try{var data=JSON.parse(String(reader.result||"{}"));var tree=data.tree||data;var reg=data.registry||data.members||data.cards||tree.registry||[];if(Array.isArray(reg)){if(asLoaded)mergeLoaded(reg);else reg.forEach(upsertMember);}if(tree&&(tree["uft-self"]||tree.self||tree.focus||tree["uft-father"])){var t=treeState();FIELD_IDS.forEach(function(id){if(tree[id]!=null)t[id]=tree[id];});if(tree.self)t["uft-self"]=tree.self;if(tree.focus)t["uft-self"]=tree.focus;saveTreeState(t);}refreshDirectoryUI();paintReg();paint();ioStatus("Imported "+(file.name||"JSON")+(asLoaded?" into loaded cards":""));}catch(e){ioStatus("Invalid JSON");}};reader.readAsText(file);}
function exportPack(full){var payload=full?{version:2,kind:"clarity-uft-pack",at:new Date().toISOString(),tree:treeState(),registry:loadReg(),loaded:loadLoaded(),layout:layout}:{registry:loadReg(),at:new Date().toISOString()};var a=d.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));a.download=full?"clarity-family-tree-pack.json":"clarity-registry-only.json";a.click();ioStatus("Exported "+a.download);}
function exportCsv(){var rows=[["section","name","role","gender","living","age","phone","email","city","note"]];loadReg().forEach(function(m){rows.push(["registry",m.name,m.role,m.gender,m.living,m.age,m.phone,m.email,m.city,m.note]);});var csv="\ufeff"+rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"';}).join(",");}).join("\n");var a=d.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="clarity-registry.csv";a.click();}
function scanDupes(){var cur=loadLoaded(),seen={},out=[],removed=0;cur.forEach(function(m){var k=(m.name||"").toLowerCase();if(!k)return;if(seen[k]){removed++;return;}seen[k]=1;out.push(m);});saveLoaded(out);refreshDirectoryUI();ioStatus("Scan complete · removed "+removed+" duplicate name(s) ("+out.length+" cards).");}
function syncLoadedToReg(){loadLoaded().forEach(function(m){upsertMember(m);});ioStatus("Synced loaded cards → registry.");}
function sendFiqh(){var t=treeState();var outline={at:new Date().toISOString(),focus:t["uft-self"]||"",spouse:t["uft-spouse"]||"",father:t["uft-father"]||"",mother:t["uft-mother"]||"",children:splitNames(t["uft-children"]),siblings:splitNames(t["uft-siblings"]),paternal_grandparents:[t["uft-pgf"],t["uft-pgm"]].filter(Boolean),maternal_grandparents:[t["uft-mgf"],t["uft-mgm"]].filter(Boolean),grandchildren:splitNames(t["uft-grandchildren"]),registry:loadReg()};try{localStorage.setItem(FIQH_KEY,JSON.stringify(outline));}catch(e){}try{var h=JSON.parse(localStorage.getItem(HEIRS_KEY)||"{}");if(outline.spouse)h["ahr-spouse"]=outline.spouse;if(outline.children.length)h["ahr-children"]=outline.children.join(", ");var parents=[outline.father,outline.mother].filter(Boolean).join(", ");if(parents)h["ahr-parents"]=parents;if(outline.siblings.length)h["ahr-siblings"]=outline.siblings.join(", ");if(outline.focus)h["ahr-fullname"]=h["ahr-fullname"]||outline.focus;localStorage.setItem(HEIRS_KEY,JSON.stringify(h));}catch(e2){}status("Outline sent for Farāʾiḍ study + Heirs.");ioStatus("Outline for Farāʾiḍ study saved on this device.");}
function centerFocus(){var vp=$("uft-viewport"),focus=vp&&vp.querySelector(".flip.focus");if(!vp||!focus)return;var fr=focus.getBoundingClientRect(),vr=vp.getBoundingClientRect();vp.scrollLeft+=fr.left+fr.width/2-(vr.left+vr.width/2);vp.scrollTop+=fr.top+fr.height/2-(vr.top+vr.height/2);}
function wirePan(){var vp=$("uft-viewport");if(!vp||vp.__pan)return;vp.__pan=true;var dragging=false,sx=0,sy=0,sl=0,st=0;vp.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("[data-flip-card]"))return;dragging=true;sx=e.clientX;sy=e.clientY;sl=vp.scrollLeft;st=vp.scrollTop;try{vp.setPointerCapture(e.pointerId);}catch(err){}});vp.addEventListener("pointermove",function(e){if(!dragging)return;vp.scrollLeft=sl-(e.clientX-sx);vp.scrollTop=st-(e.clientY-sy);});function end(){dragging=false;}vp.addEventListener("pointerup",end);vp.addEventListener("pointercancel",end);}
function wireFlips(){var host=$("uft-pedigree");if(!host||host.__flip)return;host.__flip=true;host.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest("[data-flip-card]");if(!c)return;c.classList.toggle("is-flipped");});}

function wire(){
  $("uft-paint")&&$("uft-paint").addEventListener("click",paint);
  $("uft-save")&&$("uft-save").addEventListener("click",function(){saveTreeState(treeState());paint();status("Saved on this device.");});
  $("lay-h")&&$("lay-h").addEventListener("click",function(){layout="h";$("lay-h").classList.add("is-on");$("lay-v").classList.remove("is-on");paint();});
  $("lay-v")&&$("lay-v").addEventListener("click",function(){layout="v";$("lay-v").classList.add("is-on");$("lay-h").classList.remove("is-on");paint();});
  $("uft-zoom-in")&&$("uft-zoom-in").addEventListener("click",function(){zoom=Math.min(2.4,+(zoom+0.1).toFixed(2));applyZoom();});
  $("uft-zoom-out")&&$("uft-zoom-out").addEventListener("click",function(){zoom=Math.max(0.45,+(zoom-0.1).toFixed(2));applyZoom();});
  $("uft-zoom-reset")&&$("uft-zoom-reset").addEventListener("click",function(){zoom=1;applyZoom();});
  $("uft-fit")&&$("uft-fit").addEventListener("click",function(){zoom=0.85;applyZoom();centerFocus();});
  $("uft-center")&&$("uft-center").addEventListener("click",centerFocus);
  d.querySelectorAll("[data-zoom]").forEach(function(b){b.addEventListener("click",function(){zoom=Number(b.getAttribute("data-zoom"))||1;applyZoom();});});
  $("apply-build")&&$("apply-build").addEventListener("click",applyBuild);
  $("auto-roles")&&$("auto-roles").addEventListener("click",autoRoles);
  $("clear-sels")&&$("clear-sels").addEventListener("click",function(){Object.keys(SEL_MAP).forEach(function(tid){var s=$(SEL_MAP[tid]);if(s)s.value="";});MULTI.forEach(function(id){var s=$(id);if(!s)return;Array.prototype.forEach.call(s.options,function(o){o.selected=false;});});});
  $("refresh-dir")&&$("refresh-dir").addEventListener("click",function(){refreshDirectoryUI();status("Directory refreshed.");});
  wireSearch("sel-self-q","sel-self-res","sel-self");wireSearch("sel-spouse-q","sel-spouse-res","sel-spouse");wireSearch("sel-father-q","sel-father-res","sel-father");wireSearch("sel-mother-q","sel-mother-res","sel-mother");
  $("load-json")&&$("load-json").addEventListener("change",function(ev){importJsonFile(ev.target.files&&ev.target.files[0],true);ev.target.value="";});
  $("imp-json")&&$("imp-json").addEventListener("change",function(ev){importJsonFile(ev.target.files&&ev.target.files[0],false);ev.target.value="";});
  $("scan-dupes")&&$("scan-dupes").addEventListener("click",scanDupes);
  $("sync-reg")&&$("sync-reg").addEventListener("click",syncLoadedToReg);
  $("clear-loaded")&&$("clear-loaded").addEventListener("click",function(){if(w.confirm("Clear loaded cards?")){saveLoaded([]);refreshDirectoryUI();ioStatus("Loaded cards cleared.");}});
  $("dl-pack")&&$("dl-pack").addEventListener("click",function(){exportPack(true);});
  $("dl-reg")&&$("dl-reg").addEventListener("click",function(){exportPack(false);});
  $("dl-csv")&&$("dl-csv").addEventListener("click",exportCsv);
  $("uft-to-fiqh")&&$("uft-to-fiqh").addEventListener("click",sendFiqh);
  $("reg-save")&&$("reg-save").addEventListener("click",function(){var name=(($("reg-name")||{}).value||"").trim();if(!name){status("Enter a name.");return;}upsertMember({name:name,role:(($("reg-role")||{}).value||"").trim(),gender:(($("reg-gender")||{}).value||"").trim(),living:(($("reg-living")||{}).value||"unknown"),age:(($("reg-age")||{}).value||"").trim(),phone:(($("reg-phone")||{}).value||"").trim(),email:(($("reg-email")||{}).value||"").trim(),city:(($("reg-city")||{}).value||"").trim(),note:(($("reg-note")||{}).value||"").trim()});status("Saved to registry.");});
  $("reg-pull")&&$("reg-pull").addEventListener("click",function(){var t=treeState(),n=0;function add(name,role){if(!name)return;upsertMember({name:name,role:role,living:"unknown"});n++;}add(t["uft-self"],"focus");add(t["uft-spouse"],"spouse");add(t["uft-father"],"father");add(t["uft-mother"],"mother");add(t["uft-pgf"],"paternal grandfather");add(t["uft-pgm"],"paternal grandmother");add(t["uft-mgf"],"maternal grandfather");add(t["uft-mgm"],"maternal grandmother");splitNames(t["uft-siblings"]).forEach(function(x){add(x,"sibling");});splitNames(t["uft-children"]).forEach(function(x){add(x,"child");});splitNames(t["uft-grandchildren"]).forEach(function(x){add(x,"grandchild");});status("Pulled "+n+" name(s) from tree → registry.");});
  $("reg-clear-form")&&$("reg-clear-form").addEventListener("click",function(){["reg-name","reg-age","reg-phone","reg-email","reg-city","reg-note"].forEach(function(id){var el=$(id);if(el)el.value="";});if($("reg-role"))$("reg-role").value="";if($("reg-gender"))$("reg-gender").value="";if($("reg-living"))$("reg-living").value="unknown";});
  ["flt-q","flt-role","flt-living"].forEach(function(id){var el=$(id);if(el){el.addEventListener("input",paintReg);el.addEventListener("change",paintReg);}});
  $("flt-clear")&&$("flt-clear").addEventListener("click",function(){if($("flt-q"))$("flt-q").value="";if($("flt-role"))$("flt-role").value="";if($("flt-living"))$("flt-living").value="";paintReg();});
  d.addEventListener("click",function(e){var t=e.target;if(!t||!t.getAttribute)return;var del=t.getAttribute("data-reg-del");if(del){var parts=del.split("|");saveReg(loadReg().filter(function(m){return!((m.name||"")===parts[0]&&(m.role||"")===(parts[1]||""));}));paintReg();refreshDirectoryUI();paint();return;}var chip=t.getAttribute("data-chip");if(chip&&$("sel-self")){$("sel-self").value=chip;status("Selected "+chip+" — set selectors then Apply.");}});
  d.querySelectorAll("[data-step]").forEach(function(b){b.addEventListener("click",function(){d.querySelectorAll("[data-step]").forEach(function(x){x.classList.remove("is-on");});b.classList.add("is-on");var step=b.getAttribute("data-step");var map={1:"uft-registry",2:"uft-build",3:"uft-loaded",4:"uft-build",5:"uft-registry"};var el=$(map[step]||"uft-build");if(el)el.scrollIntoView({behavior:"smooth",block:"start"});});});
  wirePan();wireFlips();
}
function boot(){var o=loadTree();if(o&&o.layout)layout=o.layout==="v"?"v":"h";if($("lay-h"))$("lay-h").classList.toggle("is-on",layout==="h");if($("lay-v"))$("lay-v").classList.toggle("is-on",layout==="v");refreshDirectoryUI();paintReg();paint();wire();status("Tree parity ready · registry · loaded cards · build · flip · Farāʾiḍ outline.");}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
w.ClarityAmanaTreeParity={paint:paint,autoRoles:autoRoles,directory:directory,seal:"AMANA-TREE-PARITY-20261225"};
})(window,document);
