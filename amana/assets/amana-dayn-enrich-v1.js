/*! amana-dayn-enrich-v1 · Qard ḥasan desk · educational only */
(function(w,d){
"use strict";
if(w.__AMANA_DAYN_ENRICH_V1__)return;w.__AMANA_DAYN_ENRICH_V1__=true;
var KEY="clarity_dayn_ledger_v1";
function $(id){return d.getElementById(id);}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||"{}");if(!o.lines)o.lines=[];if(!o.repayments)o.repayments=[];return o;}catch(e){return{lines:[],repayments:[]};}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true;}catch(e){return false;}}
function money(n){var x=Number(n);return isFinite(x)?(Math.round(x*100)/100).toFixed(2):"0.00";}
function remaining(line,data){var paid=0;(data.repayments||[]).forEach(function(r){if(r.lineId===line.id)paid+=Number(r.amount)||0;});var rem=(Number(line.amount)||0)-paid;return rem>0?rem:0;}
function uid(){return "d"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function msg(t){var el=$("dayn-msg");if(el)el.textContent=t||"";}
function paint(){
  var data=load(), host=$("dayn-list"); if(!host)return;
  var open=data.lines.filter(function(l){return l.status!=="settled"&&remaining(l,data)>0;});
  if(!open.length){host.innerHTML="<p class='status'>No open lines. Add a Qard ḥasan entry below.</p>";return;}
  var html="<table class='am'><thead><tr><th>Who</th><th>Dir</th><th>Remain</th><th>Due</th><th></th></tr></thead><tbody>";
  open.forEach(function(l){
    var rem=remaining(l,data);
    html+="<tr><td>"+esc(l.who)+"</td><td>"+(l.direction==="owed_to_me"?"Owed to me":"I owe")+"</td><td>"+money(rem)+" "+esc(l.currency||"")+"</td><td>"+esc(l.due||"—")+"</td><td><button type='button' class='btn soft' data-settle='"+l.id+"'>Settle</button></td></tr>";
  });
  html+="</tbody></table>"; host.innerHTML=html;
  var owe=0,recv=0;
  open.forEach(function(l){var r=remaining(l,data);if(l.direction==="owed_to_me")recv+=r;else owe+=r;});
  var sum=$("dayn-summary");
  if(sum)sum.textContent="Open · I owe: "+money(owe)+" · Owed to me: "+money(recv)+" · Educational only";
}
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function add(){
  var who=($("dayn-who")||{}).value||""; who=who.trim();
  if(!who){msg("Enter a name.");return;}
  var amt=Number(($("dayn-amt")||{}).value||0);
  if(!(amt>0)){msg("Enter a positive amount.");return;}
  var data=load();
  data.lines.push({
    id:uid(), who:who, amount:amt,
    currency:(($("dayn-cur")||{}).value||"").trim(),
    direction:(($("dayn-dir")||{}).value||"i_owe"),
    due:(($("dayn-due")||{}).value||"").trim(),
    note:(($("dayn-note")||{}).value||"").trim(),
    status:"open", at:new Date().toISOString()
  });
  save(data); paint(); msg("Saved on this device · principal only · no interest.");
  ["dayn-who","dayn-amt","dayn-due","dayn-note"].forEach(function(id){var el=$(id);if(el)el.value="";});
}
function settle(id){
  var data=load();
  data.lines.forEach(function(l){if(l.id===id)l.status="settled";});
  save(data); paint(); msg("Marked settled · Alḥamdulillāh.");
}
function exportCsv(){
  var data=load(), rows=[["id","who","direction","amount","currency","due","note","status"]];
  data.lines.forEach(function(l){
    rows.push([l.id,l.who,l.direction,l.amount,l.currency||"",l.due||"",l.note||"",l.status||""]);
  });
  var csv="\ufeff"+rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"';}).join(",");}).join("\n");
  var a=d.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="clarity-dayn.csv"; a.click();
  msg("CSV downloaded.");
}
function pushHeirs(){
  var data=load(), lines=[];
  data.lines.forEach(function(l){
    if(l.status==="settled")return;
    var rem=remaining(l,data); if(rem<=0)return;
    lines.push("- "+l.who+": "+money(rem)+" "+(l.currency||"")+" ("+(l.direction==="owed_to_me"?"owed to me":"I owe")+")");
  });
  try{
    var h=JSON.parse(localStorage.getItem("clarity_amana_heirs_v1")||"{}");
    var block="\n— Dayn open lines · "+new Date().toLocaleDateString()+" —\n"+lines.join("\n");
    h["ahr-debts"]=(h["ahr-debts"]||"")+block;
    localStorage.setItem("clarity_amana_heirs_v1",JSON.stringify(h));
    msg("Appended open lines to Heirs debts field.");
  }catch(e){msg("Could not write Heirs store.");}
}
function wire(){
  $("dayn-add")&&$("dayn-add").addEventListener("click",add);
  $("dayn-csv")&&$("dayn-csv").addEventListener("click",exportCsv);
  $("dayn-heirs")&&$("dayn-heirs").addEventListener("click",pushHeirs);
  d.addEventListener("click",function(e){
    var t=e.target; if(!t||!t.getAttribute)return;
    var id=t.getAttribute("data-settle"); if(id)settle(id);
  });
}
function boot(){paint();wire();}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
})(window,document);
