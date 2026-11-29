import fs from 'fs';
import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
let fails = 0;
const ok = m => console.log(' ✓', m);
const fail = m => { console.log(' ✗', m); fails++; };

const tab = path.join(__dirname, 'companion/tabs/reminder/index.html');
const frag = path.join(__dirname, 'companion/tabs/reminder/fragment.html');
const js = path.join(__dirname, 'companion/modules/reminder/companion-reminder-untangle-v1.js');

console.log('=== C1 files ===');
[tab, frag, js].forEach(p => { if (fs.existsSync(p)) ok(path.basename(p)); else fail('missing '+p); });
try { execSync('node --check '+JSON.stringify(js)); ok('js syntax'); } catch { fail('js syntax'); }

console.log('=== C2 tab structure ===');
const html = fs.readFileSync(tab, 'utf8');
const fragment = fs.readFileSync(frag, 'utf8');
if ((html.match(/<!DOCTYPE/g)||[]).length === 1) ok('single doctype'); else fail('doctype');
if ((html.match(/<html/g)||[]).length === 1) ok('single html'); else fail('html');
const order = ['reminder-content-map','cs-tab-hero','commands-card','samina-verse-card','prophetic-spark-card','prophet-name-section','tafseer-studio-card','fiqh-quiz-card'];
let last = -1;
order.forEach(id => {
  const i = fragment.indexOf('id="'+id+'"');
  if (i < 0) fail('missing '+id);
  else if (i < last) fail('order '+id);
  else { ok('order '+id); last = i; }
});
if (fragment.indexOf('quiz-moved-pointer') < 0) ok('no quiz-moved pointer'); else fail('quiz-moved remains');
if (fragment.indexOf('ledger-return') < 0) ok('no notes ledger leak'); else fail('ledger leak');
if ((fragment.match(/id="fiqh-quiz-card"/g)||[]).length === 1) ok('single SIQ'); else fail('siq count');

console.log('=== C3 untangle module ===');
const src = fs.readFileSync(js,'utf8');
['flatten','reorder','bindTafseer','tafseer-studio-card','quiz-moved-pointer','not a fatwa'].forEach(s=>{
  if (src.includes(s)) ok(s); else fail(s);
});

console.log('=== RESULT ===');
if (fails) { console.log('RED', fails); process.exit(1); }
console.log('GREEN UNTANGLE');
