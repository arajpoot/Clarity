/*! amana-fiqh-enrich-v1 · study calculator + scenarios + tree pull · educational only */
(function(w,d){
"use strict";
if(w.__AMANA_FIQH_ENRICH_V1__)return;w.__AMANA_FIQH_ENRICH_V1__=true;
var STORE="clarity_amana_faraid_calc_v3";
var FIQH_OUT="clarity_amana_fiqh_outline_v1";
var TREE="clarity_uft_tree_v1";
var LEGACY="clarity_user_family_tree_v1";
var DAYN="clarity_dayn_ledger_v1";
function $(id){return d.getElementById(id);}
function money(n){var x=Number(n);return isFinite(x)?(Math.round(x*100)/100).toFixed(2):"0.00";}
function msg(t){var el=$("fc-msg");if(el)el.textContent=t||"";}
function load(){try{return JSON.parse(localStorage.getItem(STORE)||"{}");}catch(e){return{};}}
function save(o){try{localStorage.setItem(STORE,JSON.stringify(o));}catch(e){}}
function net(){
  var e=Number(($("fc-estate")||{}).value||0);
  var f=Number(($("fc-funeral")||{}).value||0);
  var deb=Number(($("fc-debts")||{}).value||0);
  var was=Number(($("fc-wasiyyah")||{}).value||0);
  var n=e-f-deb-was; if(n<0)n=0;
  if($("fc-net"))$("fc-net").textContent=money(n);
  return n;
}
function pullDaynDebts(){
  try{
    var data=JSON.parse(localStorage.getItem(DAYN)||"{}");
    var sum=0;
    (data.lines||[]).forEach(function(l){
      if(l.status==="settled")return;
      if(l.direction==="owed_to_me")return;
      var paid=0;(data.repayments||[]).forEach(function(r){if(r.lineId===l.id)paid+=Number(r.amount)||0;});
      var rem=(Number(l.amount)||0)-paid; if(rem>0)sum+=rem;
    });
    if($("fc-debts"))$("fc-debts").value=sum?String(sum):($("fc-debts").value||"");
    net(); msg("Dayn liabilities summed into debts field (study aid).");
  }catch(e){msg("No Dayn data found.");}
}
function pullTree(){
  var outline=null;
  try{outline=JSON.parse(localStorage.getItem(FIQH_OUT)||"null");}catch(e){}
  if(!outline){
    try{
      var t=JSON.parse(localStorage.getItem(TREE)||localStorage.getItem(LEGACY)||"{}");
      outline={
        focus:t["uft-self"]||t.self||"",
        spouse:t["uft-spouse"]||t.spouse||"",
        father:t["uft-father"]||t.father||"",
        mother:t["uft-mother"]||t.mother||"",
        children:String(t["uft-children"]||"").split(/[\n,;]+/).map(function(x){return x.trim();}).filter(Boolean),
        siblings:String(t["uft-siblings"]||"").split(/[\n,;]+/).map(function(x){return x.trim();}).filter(Boolean)
      };
    }catch(e2){outline={};}
  }
  var heirs=[];
  function add(name,rel,gender){name=String(name||"").trim();if(!name)return;heirs.push({name:name,rel:rel,gender:gender||""});}
  if(outline.spouse)add(outline.spouse,"spouse","");
  (outline.children||[]).forEach(function(n){add(n,"child","");});
  if(outline.father)add(outline.father,"father","male");
  if(outline.mother)add(outline.mother,"mother","female");
  (outline.siblings||[]).forEach(function(n){add(n,"sibling","");});
  if($("fc-deceased")&&outline.focus)$("fc-deceased").value=outline.focus;
  var host=$("fc-heirs");
  if(host){
    host.innerHTML=heirs.map(function(h,i){
      return "<tr><td>"+h.name+"</td><td>"+h.rel+"</td><td>"+(h.gender||"—")+"</td><td><input data-share='"+i+"' type='number' min='0' step='0.01' placeholder='% or amount' style='width:6.5rem'/></td></tr>";
    }).join("")||"<tr><td colspan='4'>No outline yet — open Tree hub and Send outline.</td></tr>";
  }
  var st=load(); st.heirs=heirs; st.deceased=outline.focus||""; save(st);
  msg("Pulled "+heirs.length+" heir candidate(s) from tree/outline · assign study shares below.");
}
function calculate(){
  var n=net();
  var cur=(($("fc-currency")||{}).value||"").trim();
  var rows=d.querySelectorAll("#fc-heirs [data-share]");
  var parts=[]; var sum=0;
  rows.forEach(function(inp){
    var tr=inp.closest("tr"); if(!tr)return;
    var name=tr.cells[0]?tr.cells[0].textContent:"";
    var rel=tr.cells[1]?tr.cells[1].textContent:"";
    var v=Number(inp.value||0); if(!(v>0))return;
    parts.push({name:name,rel:rel,value:v}); sum+=v;
  });
  var box=$("fc-result"); if(!box)return;
  var html="<p class='amana-disc'>Study result only — <strong>not a fatwa · not a court order</strong>. Fixed Qurʾānic shares and ʿaṣabah rules require a qualified scholar for real estates.</p>";
  html+="<p>Net after funeral / debts / wasiyyah note: <strong>"+money(n)+" "+cur+"</strong></p>";
  if(!parts.length){html+="<p>Enter study shares (% or amounts) beside each person, or leave blank and take the outline to a teacher.</p>";}
  else{
    html+="<table class='am'><thead><tr><th>Person</th><th>Relation</th><th>Study input</th><th>If % of net</th></tr></thead><tbody>";
    parts.forEach(function(p){
      var asAmt=p.value<=100&&sum<=100?(n*p.value/100):p.value;
      html+="<tr><td>"+p.name+"</td><td>"+p.rel+"</td><td>"+p.value+"</td><td>"+money(asAmt)+" "+cur+"</td></tr>";
    });
    html+="</tbody></table>";
    if(sum>0&&sum<=100)html+="<p>Sum of % inputs: "+sum+"%</p>";
  }
  html+="<p class='status'>References for study: Qurʾān 4:7, 4:11, 4:12, 4:176 · confirm with a local scholar.</p>";
  box.innerHTML=html;
  var st=load(); st.net=n; st.parts=parts; st.at=new Date().toISOString(); save(st);
  msg("Study calculation shown · verify with a scholar.");
}
function pushWasi(){
  net();
  var st=load();
  st.estate=($("fc-estate")||{}).value; st.funeral=($("fc-funeral")||{}).value;
  st.debts=($("fc-debts")||{}).value; st.wasiyyah=($("fc-wasiyyah")||{}).value;
  st.currency=($("fc-currency")||{}).value; save(st);
  try{
    var w0=JSON.parse(localStorage.getItem("clarity_amana_wasiyyah_v1")||"{}");
    w0.fromFaraid={estate:st.estate,funeral:st.funeral,debts:st.debts,wasiyyah:st.wasiyyah,currency:st.currency,at:new Date().toISOString()};
    localStorage.setItem("clarity_amana_wasiyyah_v1",JSON.stringify(w0));
  }catch(e){}
  msg("Figures stored for Wasiyyah chamber.");
}
function showScenario(id){
  var map={
    spouse_kids:"Spouse + children: classical teaching discusses fixed shares for a spouse and for children, with remainder patterns in the Sunnah. Exact portions depend on who survives — ask a teacher for any real estate.",
    parents_only:"Parents with no children: parents have defined shares in the Qurʾān depending on who else is present. Do not apply a website chart to a real case without qualified guidance.",
    spouse_parents:"Spouse + parents: fixed shares interact carefully. A teacher walks the case; this page only holds study notes.",
    kalala:"Kalāla (no child/parent): see Qurʾān 4:176 and scholarly commentary — complex; educational pointer only.",
    debts_first:"Rights before shares: funeral, debts, then wasiyyah (often ≤⅓ for non-heirs), then farāʾiḍ residual. Dayn desk can feed the debts field."
  };
  var el=$("fc-scenario-body"); if(el)el.textContent=map[id]||map.debts_first;
}
function wire(){
  ["fc-estate","fc-funeral","fc-debts","fc-wasiyyah"].forEach(function(id){var el=$(id);if(el)el.addEventListener("input",net);});
  $("fc-pull")&&$("fc-pull").addEventListener("click",pullTree);
  $("fc-dayn")&&$("fc-dayn").addEventListener("click",pullDaynDebts);
  $("fc-calc")&&$("fc-calc").addEventListener("click",calculate);
  $("fc-push-wasi")&&$("fc-push-wasi").addEventListener("click",pushWasi);
  $("fc-clear")&&$("fc-clear").addEventListener("click",function(){
    ["fc-estate","fc-funeral","fc-debts","fc-wasiyyah","fc-deceased"].forEach(function(id){var el=$(id);if(el)el.value="";});
    if($("fc-heirs"))$("fc-heirs").innerHTML=""; if($("fc-result"))$("fc-result").innerHTML=""; net(); msg("Cleared study fields.");
  });
  d.querySelectorAll("[data-scenario]").forEach(function(btn){
    btn.addEventListener("click",function(){showScenario(btn.getAttribute("data-scenario"));});
  });
  var st=load();
  if(st.estate&&$("fc-estate"))$("fc-estate").value=st.estate;
  if(st.funeral&&$("fc-funeral"))$("fc-funeral").value=st.funeral;
  if(st.debts&&$("fc-debts"))$("fc-debts").value=st.debts;
  if(st.wasiyyah&&$("fc-wasiyyah"))$("fc-wasiyyah").value=st.wasiyyah;
  if(st.currency&&$("fc-currency"))$("fc-currency").value=st.currency;
  if(st.deceased&&$("fc-deceased"))$("fc-deceased").value=st.deceased;
  net();
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",wire);else wire();
})(window,document);
