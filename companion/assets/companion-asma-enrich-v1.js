/*! companion-asma-enrich-v1.js
 * Reminder · Asmāʾ ul-Ḥusnā card enrichment
 * UX modeled after clear name-study layouts (number · Arabic · layers · deed)
 * Content: original educational glosses — not a fatwa · not a grade of īmān
 * Source list: classical Asmāʾ tradition; study with Qurʾān 7:180
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_ASMA_ENRICH_V1__) return;
  w.__COMPANION_ASMA_ENRICH_V1__ = "20261201ASMA";

  var KEY = "clarity_asma_idx_v1";
  var BANK = [
{n:1,ar:"الرَّحْمَٰنُ",tr:"Ar-Raḥmān",en:"The Most Merciful",deep:"Mercy that embraces all creation.",deed:"Begin one act today by saying Bismillāh with presence."},
{n:2,ar:"الرَّحِيمُ",tr:"Ar-Raḥīm",en:"The Especially Merciful",deep:"Special mercy for those who turn to Him.",deed:"Make one sincere duʿāʾ for yourself and someone else."},
{n:3,ar:"الْمَلِكُ",tr:"Al-Malik",en:"The King",deep:"True dominion belongs to Allah alone.",deed:"Release one worry you cannot control into His kingship."},
{n:4,ar:"الْقُدُّوسُ",tr:"Al-Quddūs",en:"The Most Holy",deep:"Free of every imperfection.",deed:"Clean one small area of your space as outward adab."},
{n:5,ar:"السَّلَامُ",tr:"As-Salām",en:"The Source of Peace",deep:"Peace itself; the One who grants safety.",deed:"Offer salām sincerely to someone you meet or message."},
{n:6,ar:"الْمُؤْمِنُ",tr:"Al-Muʾmin",en:"The Granter of Security",deep:"Gives īmān and safety to hearts.",deed:"Speak one truth that calms, not inflames."},
{n:7,ar:"الْمُهَيْمِنُ",tr:"Al-Muhaymin",en:"The Guardian",deep:"Watches over and protects.",deed:"Trust Allah with one fear you keep rehearsing."},
{n:8,ar:"الْعَزِيزُ",tr:"Al-ʿAzīz",en:"The Almighty",deep:"Might with honor; never defeated.",deed:"Stand firm on one small principle without arrogance."},
{n:9,ar:"الْجَبَّارُ",tr:"Al-Jabbār",en:"The Compeller",deep:"Mends the broken and enforces what He wills.",deed:"Ask Allah to mend one broken habit."},
{n:10,ar:"الْمُتَكَبِّرُ",tr:"Al-Mutakabbir",en:"The Supreme",deep:"Greatness belongs only to Him.",deed:"Replace one boastful thought with al-ḥamdu lillāh."},
{n:11,ar:"الْخَالِقُ",tr:"Al-Khāliq",en:"The Creator",deep:"Creates from nothing with wisdom.",deed:"Notice one created detail outdoors or at a window."},
{n:12,ar:"الْبَارِئُ",tr:"Al-Bāriʾ",en:"The Originator",deep:"Forms creation in perfect proportion.",deed:"Thank Allah for one ability of your body."},
{n:13,ar:"الْمُصَوِّرُ",tr:"Al-Muṣawwir",en:"The Fashioner",deep:"Gives each form its unique shape.",deed:"Avoid mocking anyone’s appearance today."},
{n:14,ar:"الْغَفَّارُ",tr:"Al-Ghaffār",en:"The Constant Forgiver",deep:"Covers and forgives again and again.",deed:"Make istighfār ten times with presence."},
{n:15,ar:"الْقَهَّارُ",tr:"Al-Qahhār",en:"The Subduer",deep:"Overpowers every force.",deed:"Surrender one argument you do not need to win."},
{n:16,ar:"الْوَهَّابُ",tr:"Al-Wahhāb",en:"The Bestower",deep:"Gives freely without need.",deed:"Give one small gift or help without announcing it."},
{n:17,ar:"الرَّزَّاقُ",tr:"Ar-Razzāq",en:"The Provider",deep:"Provision is from Him alone.",deed:"Work honestly for one hour as an act of tawakkul."},
{n:18,ar:"الْفَتَّاحُ",tr:"Al-Fattāḥ",en:"The Opener",deep:"Opens closed doors and hearts.",deed:"Ask Allah to open one difficulty you face."},
{n:19,ar:"الْعَلِيمُ",tr:"Al-ʿAlīm",en:"The All-Knowing",deep:"Knowledge without limit or forgetfulness.",deed:"Read one āyah slowly and ask for beneficial ʿilm."},
{n:20,ar:"الْقَابِضُ",tr:"Al-Qābiḍ",en:"The Withholder",deep:"Withholds with wisdom.",deed:"Accept one delay without complaint."},
{n:21,ar:"الْبَاسِطُ",tr:"Al-Bāsiṭ",en:"The Expander",deep:"Expands provision and chests.",deed:"Thank Allah when something feels easy today."},
{n:22,ar:"الْخَافِضُ",tr:"Al-Khāfiḍ",en:"The Abaser",deep:"Lowers whom He wills in justice.",deed:"Drop one status-seeking comparison."},
{n:23,ar:"الرَّافِعُ",tr:"Ar-Rāfiʿ",en:"The Exalter",deep:"Raises in rank whom He wills.",deed:"Seek honor only through obedience, not display."},
{n:24,ar:"الْمُعِزُّ",tr:"Al-Muʿizz",en:"The Honourer",deep:"Gives ʿizzah to whom He wills.",deed:"Honor someone overlooked with a kind word."},
{n:25,ar:"الْمُذِلُّ",tr:"Al-Mudhill",en:"The Dishonourer",deep:"Humiliates tyranny and arrogance.",deed:"Check your heart for arrogance once today."},
{n:26,ar:"السَّمِيعُ",tr:"As-Samīʿ",en:"The All-Hearing",deep:"Hears every word and whisper.",deed:"Make one private duʿāʾ knowing you are heard."},
{n:27,ar:"الْبَصِيرُ",tr:"Al-Baṣīr",en:"The All-Seeing",deep:"Sees every action and state.",deed:"Do one good deed with no audience."},
{n:28,ar:"الْحَكَمُ",tr:"Al-Ḥakam",en:"The Judge",deep:"Judgment is His with perfect justice.",deed:"Leave one dispute’s verdict to Allah."},
{n:29,ar:"الْعَدْلُ",tr:"Al-ʿAdl",en:"The Just",deep:"Never wrongs anyone.",deed:"Be fair in one small dealing today."},
{n:30,ar:"اللَّطِيفُ",tr:"Al-Laṭīf",en:"The Subtle",deep:"Kind in ways we do not see.",deed:"Look for one subtle mercy in your day."},
{n:31,ar:"الْخَبِيرُ",tr:"Al-Khabīr",en:"The All-Aware",deep:"Aware of inner and outer realities.",deed:"Align one private intention with your public face."},
{n:32,ar:"الْحَلِيمُ",tr:"Al-Ḥalīm",en:"The Forbearing",deep:"Does not rush to punish.",deed:"Respond to one irritation with ḥilm."},
{n:33,ar:"الْعَظِيمُ",tr:"Al-ʿAẓīm",en:"The Magnificent",deep:"Beyond all measure.",deed:"Say Subḥānallāh once with the greatness of Allah in mind."},
{n:34,ar:"الْغَفُورُ",tr:"Al-Ghafūr",en:"The Oft-Forgiving",deep:"Forgives much.",deed:"Seek forgiveness, then forgive one small slight."},
{n:35,ar:"الشَّكُورُ",tr:"Ash-Shakūr",en:"The Appreciative",deep:"Rewards little with much.",deed:"Thank someone who helped you recently."},
{n:36,ar:"الْعَلِيُّ",tr:"Al-ʿAliyy",en:"The Most High",deep:"Above every limitation.",deed:"Raise your hands once in humble duʿāʾ."},
{n:37,ar:"الْكَبِيرُ",tr:"Al-Kabīr",en:"The Most Great",deep:"Greater than all we magnify.",deed:"Say Allāhu akbar with meaning, not habit only."},
{n:38,ar:"الْحَفِيظُ",tr:"Al-Ḥafīẓ",en:"The Preserver",deep:"Guards and preserves.",deed:"Guard one trust (word, secret, or duty)."},
{n:39,ar:"الْمُقِيتُ",tr:"Al-Muqīt",en:"The Sustainer",deep:"Gives each creation what it needs.",deed:"Share one meal portion or feed someone."},
{n:40,ar:"الْحَسِيبُ",tr:"Al-Ḥasīb",en:"The Reckoner",deep:"Sufficient as accountant of deeds.",deed:"Review one day’s deeds before sleep."},
{n:41,ar:"الْجَلِيلُ",tr:"Al-Jalīl",en:"The Majestic",deep:"Majesty that awes the heart.",deed:"Sit a moment in quiet before ṣalāh."},
{n:42,ar:"الْكَرِيمُ",tr:"Al-Karīm",en:"The Generous",deep:"Generosity without limit.",deed:"Give more than the minimum once today."},
{n:43,ar:"الرَّقِيبُ",tr:"Ar-Raqīb",en:"The Watchful",deep:"Watches every moment.",deed:"Remember you are seen in one private choice."},
{n:44,ar:"الْمُجِيبُ",tr:"Al-Mujīb",en:"The Responsive",deep:"Answers the caller.",deed:"Call on Allah by name in one focused duʿāʾ."},
{n:45,ar:"الْوَاسِعُ",tr:"Al-Wāsiʿ",en:"The Vast",deep:"Mercy and knowledge without shore.",deed:"Do not restrict Allah’s mercy in your thoughts of others."},
{n:46,ar:"الْحَكِيمُ",tr:"Al-Ḥakīm",en:"The Wise",deep:"Wisdom in every decree.",deed:"Ask for ḥikmah before one decision."},
{n:47,ar:"الْوَدُودُ",tr:"Al-Wadūd",en:"The Loving",deep:"Gives and receives love.",deed:"Do one quiet act of love for family for Allah’s sake."},
{n:48,ar:"الْمَجِيدُ",tr:"Al-Majīd",en:"The Glorious",deep:"Glory with nobility.",deed:"Send ṣalāh on the Prophet ﷺ once with presence."},
{n:49,ar:"الْبَاعِثُ",tr:"Al-Bāʿith",en:"The Resurrector",deep:"Raises the dead and the heedless.",deed:"Wake for one prayer you usually delay."},
{n:50,ar:"الشَّهِيدُ",tr:"Ash-Shahīd",en:"The Witness",deep:"Witness to all things.",deed:"Avoid one false statement."},
{n:51,ar:"الْحَقُّ",tr:"Al-Ḥaqq",en:"The Truth",deep:"Reality itself.",deed:"Choose one true word over a convenient soft lie."},
{n:52,ar:"الْوَكِيلُ",tr:"Al-Wakīl",en:"The Trustee",deep:"The best to rely upon.",deed:"After effort, leave one outcome to Allah."},
{n:53,ar:"الْقَوِيُّ",tr:"Al-Qawiyy",en:"The Strong",deep:"Strength without weakness.",deed:"Use strength to help, not to harm."},
{n:54,ar:"الْمَتِينُ",tr:"Al-Matīn",en:"The Firm",deep:"Firmness that does not fatigue.",deed:"Stay consistent on one small daily deed."},
{n:55,ar:"الْوَلِيُّ",tr:"Al-Waliyy",en:"The Protecting Friend",deep:"Near ally of the believers.",deed:"Seek friendship that helps you toward Allah."},
{n:56,ar:"الْحَمِيدُ",tr:"Al-Ḥamīd",en:"The Praiseworthy",deep:"Worthy of all praise.",deed:"Say al-ḥamdu lillāh for one specific blessing."},
{n:57,ar:"الْمُحْصِي",tr:"Al-Muḥṣī",en:"The Counter",deep:"Counts every deed.",deed:"Do not belittle a small good or small sin."},
{n:58,ar:"الْمُبْدِئُ",tr:"Al-Mubdiʾ",en:"The Initiator",deep:"Begins creation.",deed:"Start one good habit today, even tiny."},
{n:59,ar:"الْمُعِيدُ",tr:"Al-Muʿīd",en:"The Restorer",deep:"Brings back after end.",deed:"Return to a good deed you dropped."},
{n:60,ar:"الْمُحْيِي",tr:"Al-Muḥyī",en:"The Giver of Life",deep:"Gives life to bodies and hearts.",deed:"Revive one sunnah smile or kindness."},
{n:61,ar:"الْمُمِيتُ",tr:"Al-Mumīt",en:"The Taker of Life",deep:"Death is by His leave.",deed:"Remember death once; tidy one worldly excess."},
{n:62,ar:"الْحَيُّ",tr:"Al-Ḥayy",en:"The Ever-Living",deep:"Never dies.",deed:"Call on Al-Ḥayy when you feel weak."},
{n:63,ar:"الْقَيُّومُ",tr:"Al-Qayyūm",en:"The Self-Subsisting",deep:"Upholds all existence.",deed:"Stand in prayer with reliance, not self-power."},
{n:64,ar:"الْوَاجِدُ",tr:"Al-Wājid",en:"The Finder",deep:"Finds and is never lacking.",deed:"Trust Allah finds a way in one tight matter."},
{n:65,ar:"الْمَاجِدُ",tr:"Al-Mājid",en:"The Noble",deep:"Nobility and glory.",deed:"Choose noble speech in one tense moment."},
{n:66,ar:"الْوَاحِدُ",tr:"Al-Wāḥid",en:"The One",deep:"One without partner.",deed:"Renew tawḥīd: no one shares His rights."},
{n:67,ar:"الْأَحَدُ",tr:"Al-Aḥad",en:"The Unique",deep:"Absolutely unique.",deed:"Recite or recall Sūrah al-Ikhlāṣ once."},
{n:68,ar:"الصَّمَدُ",tr:"Aṣ-Ṣamad",en:"The Eternal Refuge",deep:"All turn to Him; He needs none.",deed:"Take one need only to Allah first."},
{n:69,ar:"الْقَادِرُ",tr:"Al-Qādir",en:"The Able",deep:"Able over all things.",deed:"Ask Allah for capacity you lack."},
{n:70,ar:"الْمُقْتَدِرُ",tr:"Al-Muqtadir",en:"The Powerful",deep:"Power in perfect measure.",deed:"Stop one anxious spiral with tawakkul."},
{n:71,ar:"الْمُقَدِّمُ",tr:"Al-Muqaddim",en:"The Advancer",deep:"Brings forward whom He wills.",deed:"Advance one delayed good deed."},
{n:72,ar:"الْمُؤَخِّرُ",tr:"Al-Muʾakhkhir",en:"The Delayer",deep:"Delays with wisdom.",deed:"Accept one divine delay gracefully."},
{n:73,ar:"الْأَوَّلُ",tr:"Al-Awwal",en:"The First",deep:"Before all things.",deed:"Begin the day with dhikr before the phone."},
{n:74,ar:"الْآخِرُ",tr:"Al-Ākhir",en:"The Last",deep:"After all things.",deed:"End the day with istighfār."},
{n:75,ar:"الظَّاهِرُ",tr:"Aẓ-Ẓāhir",en:"The Manifest",deep:"Evident through signs.",deed:"Spot one sign of Allah in nature or order."},
{n:76,ar:"الْبَاطِنُ",tr:"Al-Bāṭin",en:"The Hidden",deep:"Hidden yet nearer than we know.",deed:"Make one silent dhikr in the heart."},
{n:77,ar:"الْوَالِي",tr:"Al-Wālī",en:"The Governor",deep:"Takes charge of affairs.",deed:"Hand one confusing affair to His management."},
{n:78,ar:"الْمُتَعَالِي",tr:"Al-Mutaʿālī",en:"The Most Exalted",deep:"Exalted above every deficiency.",deed:"Avoid one joke that cheapens the sacred."},
{n:79,ar:"الْبَرُّ",tr:"Al-Barr",en:"The Kind",deep:"Vast kindness.",deed:"Do one kind act for parents or elders."},
{n:80,ar:"التَّوَّابُ",tr:"At-Tawwāb",en:"The Accepter of Repentance",deep:"Turns to the one who turns.",deed:"Make tawbah for one specific fault."},
{n:81,ar:"الْمُنْتَقِمُ",tr:"Al-Muntaqim",en:"The Avenger",deep:"Justice against oppression.",deed:"Do not take personal revenge; leave injustice to Allah."},
{n:82,ar:"الْعَفُوُّ",tr:"Al-ʿAfuww",en:"The Pardoner",deep:"Effaces sins.",deed:"Ask for ʿafw and pardon someone."},
{n:83,ar:"الرَّؤُوفُ",tr:"Ar-Raʾūf",en:"The Compassionate",deep:"Gentle pity and care.",deed:"Speak gently to someone stressed."},
{n:84,ar:"مَالِكُ الْمُلْكِ",tr:"Mālik-ul-Mulk",en:"Master of Dominion",deep:"Owns all sovereignty.",deed:"Remember status is a trust, not a throne."},
{n:85,ar:"ذُو الْجَلَالِ وَالْإِكْرَامِ",tr:"Dhūl-Jalāli wal-Ikrām",en:"Lord of Majesty and Honour",deep:"Majesty and generosity together.",deed:"Combine awe and hope in one duʿāʾ."},
{n:86,ar:"الْمُقْسِطُ",tr:"Al-Muqsiṭ",en:"The Equitable",deep:"Establishes fairness.",deed:"Be equitable between two people you influence."},
{n:87,ar:"الْجَامِعُ",tr:"Al-Jāmiʿ",en:"The Gatherer",deep:"Gathers creation for the meeting.",deed:"Reconcile one small rift if you can."},
{n:88,ar:"الْغَنِيُّ",tr:"Al-Ghaniyy",en:"The Self-Sufficient",deep:"Needs no one.",deed:"Ask without demanding; He is free of need."},
{n:89,ar:"الْمُغْنِي",tr:"Al-Mughnī",en:"The Enricher",deep:"Enriches hearts and hands.",deed:"Seek richness of contentment, not only wealth."},
{n:90,ar:"الْمَانِعُ",tr:"Al-Māniʿ",en:"The Preventer",deep:"Prevents harm with wisdom.",deed:"Thank Allah for a harm that did not reach you."},
{n:91,ar:"الضَّارُّ",tr:"Aḍ-Ḍārr",en:"The Distresser",deep:"Harm occurs only by His leave.",deed:"When hurt, ask: what patience is being taught?"},
{n:92,ar:"النَّافِعُ",tr:"An-Nāfiʿ",en:"The Benefactor",deep:"Benefit comes from Him.",deed:"Seek beneficial knowledge or help once."},
{n:93,ar:"النُّورُ",tr:"An-Nūr",en:"The Light",deep:"Light of the heavens and earth.",deed:"Light one path: share one useful reminder gently."},
{n:94,ar:"الْهَادِي",tr:"Al-Hādī",en:"The Guide",deep:"Guides whom He wills.",deed:"Ask for hidāyah before one choice."},
{n:95,ar:"الْبَدِيعُ",tr:"Al-Badīʿ",en:"The Incomparable Originator",deep:"Originates without model.",deed:"Marvel at one unique design in creation."},
{n:96,ar:"الْبَاقِي",tr:"Al-Bāqī",en:"The Everlasting",deep:"Remains when all else passes.",deed:"Invest one deed for what remains after you."},
{n:97,ar:"الْوَارِثُ",tr:"Al-Wārith",en:"The Inheritor",deep:"Inherits the earth after all.",deed:"Hold property lightly; it returns to Allah."},
{n:98,ar:"الرَّشِيدُ",tr:"Ar-Rashīd",en:"The Guide to Rightness",deep:"Guides to mature right conduct.",deed:"Ask for rushd in one relationship decision."},
{n:99,ar:"الصَّبُورُ",tr:"Aṣ-Ṣabūr",en:"The Patient",deep:"Patience without haste in injustice.",deed:"Meet one frustration with ṣabr, not complaint."}
  ];

  function $(id) { return d.getElementById(id); }

  function idx() {
    try {
      var n = parseInt(localStorage.getItem(KEY) || "0", 10);
      if (isNaN(n) || n < 0) n = 0;
      return n % BANK.length;
    } catch (e) {
      return 0;
    }
  }
  function setIdx(i) {
    i = ((i % BANK.length) + BANK.length) % BANK.length;
    try {
      localStorage.setItem(KEY, String(i));
    } catch (e) {}
    return i;
  }

  function paint(i) {
    i = setIdx(i);
    var item = BANK[i];
    if (!item) return;
    var root = $("rp-names");
    if (root) root.setAttribute("data-asma-n", String(item.n));
    var el;
    el = $("rp-name-num"); if (el) el.textContent = String(item.n).padStart(2, "0") + " / 99";
    el = $("rp-name-ar"); if (el) el.textContent = item.ar;
    el = $("rp-name-en"); if (el) el.textContent = item.tr;
    el = $("rp-name-mean"); if (el) el.textContent = item.en;
    el = $("rp-name-deep"); if (el) el.textContent = item.deep;
    el = $("rp-name-deed"); if (el) el.innerHTML = "<strong>One way to act — not a ruling:</strong> " + item.deed;
    el = $("rp-name-status"); if (el) el.textContent = "Name " + item.n + " · on this device";
  }

  function bind() {
    d.querySelectorAll("[data-rp='name-next']").forEach(function (b) {
      if (b.__asma) return;
      b.__asma = true;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        paint(idx() + 1);
      });
    });
    d.querySelectorAll("[data-rp='name-prev']").forEach(function (b) {
      if (b.__asma) return;
      b.__asma = true;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        paint(idx() - 1);
      });
    });
    d.querySelectorAll("[data-rp='name-rand']").forEach(function (b) {
      if (b.__asma) return;
      b.__asma = true;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        paint(Math.floor(Math.random() * BANK.length));
      });
    });
  }

  function boot() {
    bind();
    paint(idx());
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = (ev.detail && ev.detail.tab) || "";
    if (!t || t === "reminder") setTimeout(boot, 40);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAsmaEnrich = { paint: paint, bank: BANK, version: "20261201ASMA" };
})(window, document);
