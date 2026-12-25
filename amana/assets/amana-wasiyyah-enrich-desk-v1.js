/*! amana-wasiyyah-enrich-desk-v1 · notes + one-third + pull from faraid/heirs */
(function(w,d){
"use strict";
if(w.__AMANA_WASI_ENRICH_DESK_V1__)return;w.__AMANA_WASI_ENRICH_DESK_V1__=true;
var KEY="clarity_amana_wasiyyah_v1";
var HEIRS="clarity_amana_heirs_v1";
var FARAID="clarity_amana_faraid_calc_v3";
function $(id){return d.getElementById(id);}
function msg(t){var el=$("we-msg");if(el)el.textContent=t||"";}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}");}catch(e){return{};}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true;}catch(e){return false;}}
function hydrate(){
  var o=load();
  ["we-executor","we-debts","we-funeral","we-bequests","we-family","we-other"].forEach(function(id){
    var el=$(id); if(el&&o[id]!=null)el.value=o[id];
  });
  if(o.fromFaraid&&$("we-faraid-note")){
    var f=o.fromFaraid;
    $("we-faraid-note").textContent="From Farāʾiḍ study: estate "+(f.estate||"—")+" · funeral "+(f.funeral||"—")+" · debts "+(f.debts||"—")+" · wasiyyah note "+(f.wasiyyah||"—")+" "+(f.currency||"");
  }
}
function collect(){
  var o=load();
  ["we-executor","we-debts","we-funeral","we-bequests","we-family","we-other"].forEach(function(id){
    var el=$(id); if(el)o[id]=el.value;
  });
  o.at=new Date().toISOString();
  return o;
}
function pullHeirs(){
  try{
    var h=JSON.parse(localStorage.getItem(HEIRS)||"{}");
    if(h["ahr-wasi"]&&$("we-executor"))$("we-executor").value=h["ahr-wasi"];
    if(h["ahr-debts"]&&$("we-debts"))$("we-debts").value=h["ahr-debts"];
    var fam=[];
    ["ahr-spouse","ahr-children","ahr-parents","ahr-siblings"].forEach(function(k){if(h[k])fam.push(h[k]);});
    if(fam.length&&$("we-family"))$("we-family").value=fam.join(" · ");
    msg("Pulled executor / debts / family notes from Heirs.");
  }catch(e){msg("No Heirs data.");}
}
function pullFaraid(){
  try{
    var f=JSON.parse(localStorage.getItem(FARAID)||"{}");
    if(f.debts&&$("we-debts")&&!$("we-debts").value)$("we-debts").value=String(f.debts);
    if(f.funeral&&$("we-funeral"))$("we-funeral").value=String(f.funeral);
    if(f.wasiyyah&&$("we-bequests")&&!$("we-bequests").value)$("we-bequests").value="Study wasiyyah amount noted: "+f.wasiyyah+" "+(f.currency||"");
    var o=load(); o.fromFaraid={estate:f.estate,funeral:f.funeral,debts:f.debts,wasiyyah:f.wasiyyah,currency:f.currency,at:new Date().toISOString()}; save(o); hydrate();
    msg("Pulled Farāʾiḍ study figures.");
  }catch(e){msg("No Farāʾiḍ study data.");}
}
function draft(){
  var o=collect();
  var lines=[
    "بسم الله الرحمن الرحيم",
    "Wasiyyah notes — EDUCATIONAL DRAFT ONLY",
    "Not a signed deed · not a fatwa · not legal advice.",
    "",
    "Wasī / executor: "+(o["we-executor"]||"—"),
    "Funeral notes: "+(o["we-funeral"]||"—"),
    "Debts / trusts: "+(o["we-debts"]||"—"),
    "Bequest notes (≤⅓ classical reminder for non-heirs): "+(o["we-bequests"]||"—"),
    "Family outline: "+(o["we-family"]||"—"),
    "Other: "+(o["we-other"]||"—"),
    "",
    "Generated on-device by Clarity Amānah · review with a qualified local scholar and counsel."
  ];
  var text=lines.join("\n");
  if($("we-out"))$("we-out").value=text;
  o.draft=text; save(o);
  msg("Draft built · saved on this device.");
  return text;
}
function download(){
  var text=($("we-out")&&$("we-out").value)||draft();
  var a=d.createElement("a");
  a.href=URL.createObjectURL(new Blob([text],{type:"text/plain"}));
  a.download="clarity-wasiyyah-notes.txt"; a.click();
  msg("Downloaded draft.txt");
}
function wire(){
  hydrate();
  $("we-save")&&$("we-save").addEventListener("click",function(){save(collect());msg("Saved on this device.");});
  $("we-pull-heirs")&&$("we-pull-heirs").addEventListener("click",pullHeirs);
  $("we-pull-faraid")&&$("we-pull-faraid").addEventListener("click",pullFaraid);
  $("we-draft")&&$("we-draft").addEventListener("click",draft);
  $("we-dl")&&$("we-dl").addEventListener("click",download);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",wire);else wire();
})(window,document);
