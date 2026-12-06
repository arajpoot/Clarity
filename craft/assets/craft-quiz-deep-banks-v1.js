/*! craft-quiz-deep-banks-v1 · deep learning banks for Sharia IQ
 * ʿAqīdah · Qurʾān literacy · Prophets · Ḥadīth adab · Sīrah · Pillars map · Akhlāq · Knowledge adab
 * Merges into ClarityShariaIQ.BANKS · Educational only — not a fatwa · not a grade of īmān
 * Inspired by broad Islamic knowledge-quest UX (levels · categories) — original Clarity content
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_QUIZ_DEEP_BANKS_V1__) return;
  w.__CRAFT_QUIZ_DEEP_BANKS_V1__ = true;

  function card(id, title, teach, citation, q, opts, a) {
    return { id: id, title: title, teach: teach, citation: citation, q: q, opts: opts, a: a };
  }
  function Q(ref, text, url) {
    return { type: "quran", ref: ref, text: text, url: url };
  }
  function H(collection, number, grade, url) {
    return { type: "hadith", collection: collection, number: String(number), grade: grade || "", url: url || "" };
  }
  function N(ref, text) {
    return { type: "note", ref: ref, text: text };
  }

  var DEEP = {
    aqidah: {
      id: "aqidah",
      title: "Īmān literacy",
      topic: "Belief",
      cards: [
        card("aq1", "Six pillars of īmān", "Classical teaching lists belief in Allāh, His angels, His books, His messengers, the Last Day, and divine decree (qadar) — good and bad. This is literacy, not a sectarian test.", N("ʿAqīdah literacy", "Six articles of faith — educational outline."), "Which set is classically taught as the six pillars of īmān?", ["Prayer, fasting, zakāh only", "Allāh, angels, books, messengers, Last Day, qadar", "Only belief in scholars", "Wealth, status, lineage"], 1),
        card("aq2", "Tawḥīd — oneness", "Tawḥīd is to single out Allāh in Lordship, worship, and His names & attributes without likening Him to creation. Details of schools belong with teachers.", Q("Qur’an 112:1", "Say, He is Allāh, [who is] One.", "https://quran.com/112/1"), "Sūrat al-Ikhlāṣ primarily affirms…", ["Many gods in ranks", "The absolute oneness of Allāh", "That prophets are divine", "That the Qur’an needs no belief"], 1),
        card("aq3", "Worship is for Allāh alone", "Duʿāʾ, sacrifice, and ultimate reliance are acts of worship directed to Allāh alone. Seeking help through ordinary means is not the same as worshipping other than Allāh — ask a teacher for edge cases.", Q("Qur’an 1:5", "It is You we worship and You we ask for help.", "https://quran.com/1/5"), "Al-Fātiḥah’s “You alone we worship” points to…", ["Worship directed to Allāh alone", "Worship of the self", "Worship of nature only", "Abandoning all help"], 0),
        card("aq4", "Angels are real", "Belief in angels is part of īmān. They are honored servants who do not disobey Allāh’s command. Names and roles are taught in Qur’an and Sunnah.", Q("Qur’an 66:6", "…angels stern and severe; they do not disobey Allāh…", "https://quran.com/66/6"), "In mainstream Islamic belief, angels are…", ["Myths only", "Created servants of Allāh who obey Him", "Partners in divinity", "Human souls after death"], 1),
        card("aq5", "Books revealed", "Allāh sent revelations. Muslims believe in the Qur’an as the final preserved revelation, and that earlier scriptures were revealed though later altered in human hands — details with scholars.", Q("Qur’an 2:136", "…we believe in Allāh and what has been revealed to us…", "https://quran.com/2/136"), "Belief in Allāh’s revealed books includes…", ["Rejecting all revelation", "Affirming revelation sent to messengers, with the Qur’an as final", "Only poetry anthologies", "Only local custom"], 1),
        card("aq6", "Qadar — decree", "Belief in qadar means Allāh knows, writes, wills, and creates; humans still choose and are accountable. Deep disputes need patient study with teachers — not quiz scores.", H("Ṣaḥīḥ Muslim", "8", "Ṣaḥīḥ", "https://sunnah.com/muslim:8"), "A balanced literacy of qadar includes…", ["Denying human choice entirely as a slogan", "Allāh’s knowledge and will with human responsibility", "That random chance rules alone", "That prophets had no mission"], 1)
      ]
    },
    "quran-literacy": {
      id: "quran-literacy",
      title: "Qurʾān literacy",
      topic: "Revelation",
      cards: [
        card("qr1", "The Qur’an is revelation", "Muslims believe the Qur’an is the speech of Allāh revealed to Prophet Muhammad ﷺ through Jibrīl. Recitation and reflection are acts of worship.", Q("Qur’an 26:192-193", "And indeed, it is the revelation of the Lord of the worlds. The Trustworthy Spirit has brought it down.", "https://quran.com/26/192"), "The Qur’an is described as…", ["Only a history textbook", "Revelation from the Lord of the worlds", "Human poetry only", "A closed private diary"], 1),
        card("qr2", "Recite as it was taught", "Tajwīd and measured recitation protect meaning. Learning with a teacher is the prophetic path; apps assist, they do not replace transmission.", Q("Qur’an 73:4", "…and recite the Qur’an with measured recitation.", "https://quran.com/73/4"), "Qur’an 73:4 encourages…", ["Measured, careful recitation", "Racing without understanding", "Abandoning Arabic entirely", "Only silent reading forever"], 0),
        card("qr3", "Reflect — tadabbur", "The Qur’an invites reflection. Reading without any attempt to understand is missing a purpose of revelation — still, tafsīr is taken from qualified sources.", Q("Qur’an 47:24", "Then do they not reflect upon the Qur’an…", "https://quran.com/47/24"), "Tadabbur means roughly…", ["Reflecting thoughtfully on the Qur’an", "Ignoring the text", "Only collecting manuscripts", "Debating for pride"], 0),
        card("qr4", "Preservation", "Allāh promised to preserve the Reminder. The oral and written transmission of the Qur’an is a central Islamic claim — study is encouraged with humility.", Q("Qur’an 15:9", "Indeed, it is We who sent down the Qur’an and indeed, We will be its guardian.", "https://quran.com/15/9"), "Qur’an 15:9 is classically linked to…", ["Preservation of the revelation", "Cancelling prayer", "Ending charity", "Hiding the text from people"], 0),
        card("qr5", "Arabic and meaning", "The Qur’an was revealed in clear Arabic. Translations help, but they are human efforts — not a replacement for the Arabic text in ritual recitation.", Q("Qur’an 12:2", "Indeed, We have sent it down as an Arabic Qur’an…", "https://quran.com/12/2"), "For ṣalāh recitation, the ritual text is…", ["Any translation only", "The Arabic Qur’an as revealed", "Only poetry in any language", "Silence with no words"], 1),
        card("qr6", "Seeking refuge before recitation", "A common adab is seeking refuge from Shayṭān before reciting, as taught in the Qur’an — a small door to sincerity.", Q("Qur’an 16:98", "So when you recite the Qur’an, seek refuge in Allāh from Satan the expelled.", "https://quran.com/16/98"), "Before reciting, the Qur’an teaches to…", ["Seek refuge in Allāh from Satan", "Boast about memory", "Skip all adab", "Argue first"], 0)
      ]
    },
    prophets: {
      id: "prophets",
      title: "Prophets & messengers",
      topic: "Belief",
      cards: [
        card("pr1", "Belief in all messengers", "Muslims believe in all prophets Allāh sent, without distinguishing in the sense of rejecting some. Muhammad ﷺ is the final messenger.", Q("Qur’an 2:285", "The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers…", "https://quran.com/2/285"), "A core literacy point is that Muslims…", ["Reject all earlier prophets", "Believe in Allāh’s messengers, with Muhammad ﷺ as the last", "Worship the prophets", "Follow only local myths"], 1),
        card("pr2", "Seal of the prophets", "The Prophet Muhammad ﷺ is described as the Seal of the Prophets — no prophet after him. This is foundational creed literacy.", Q("Qur’an 33:40", "…but he is the Messenger of Allāh and last of the prophets.", "https://quran.com/33/40"), "“Seal of the prophets” means…", ["There is a prophet after him every century as a rule of creed", "He is the last prophet; no prophet after him", "Prophethood is elective", "Only poets remain"], 1),
        card("pr3", "Mercy to the worlds", "His mission is described as mercy to the worlds — a moral horizon for daʿwah and character, not a license for harshness in his name.", Q("Qur’an 21:107", "And We have not sent you, [O Muhammad], except as a mercy to the worlds.", "https://quran.com/21/107"), "Qur’an 21:107 frames the prophetic mission as…", ["Mercy to the worlds", "A call to cruelty", "Only for one tribe’s pride", "Ending all mercy"], 0),
        card("pr4", "Stories for lessons", "Qur’anic stories of Nūḥ, Ibrāhīm, Mūsā, ʿĪsā and others are for lesson and steadfastness — not entertainment alone.", Q("Qur’an 12:111", "There was certainly in their stories a lesson for those of understanding.", "https://quran.com/12/111"), "Prophetic stories in the Qur’an are primarily for…", ["Lesson and understanding", "Idle gossip", "Nationalism only", "Abandoning law"], 0),
        card("pr5", "Obey Allāh and the Messenger", "Obedience to the Messenger ﷺ in what he conveyed is part of obeying Allāh — a pillar of practice literacy.", Q("Qur’an 4:59", "O you who believe, obey Allāh and obey the Messenger…", "https://quran.com/4/59"), "Qur’an 4:59 links obedience to Allāh with…", ["Obedience to the Messenger", "Obedience to desires only", "Rejecting all leadership", "Abandoning prayer"], 0),
        card("pr6", "Following the Sunnah", "The Sunnah explains and embodies the Qur’an. Authentic reports are sought through known sciences of ḥadīth — apps are helpers, not isnād.", H("Ṣaḥīḥ al-Bukhārī", "1", "Ṣaḥīḥ", "https://sunnah.com/bukhari:1"), "Sunnah literacy emphasizes…", ["Ignoring the Prophet’s teaching", "Taking prophetic guidance seriously via authentic transmission", "Replacing Qur’an with tweets", "Only dream interpretation"], 1)
      ]
    },
    "hadith-adab": {
      id: "hadith-adab",
      title: "Ḥadīth & adab of knowledge",
      topic: "Knowledge",
      cards: [
        card("hd1", "Actions by intentions", "The famous opening of many collections: actions are by intentions. Intention turns habits into worship or empty motion.", H("Ṣaḥīḥ al-Bukhārī", "1", "Ṣaḥīḥ", "https://sunnah.com/bukhari:1"), "“Actions are by intentions” teaches that…", ["Intention matters for the weight of deeds", "Intention is irrelevant", "Only public image matters", "Knowledge is forbidden"], 0),
        card("hd2", "Religion is sincerity", "Dīn is naṣīḥah — sincere good counsel for Allāh, His Book, His Messenger, the leaders, and the people. Sincerity is a backbone of adab.", H("Ṣaḥīḥ Muslim", "55", "Ṣaḥīḥ", "https://sunnah.com/muslim:55"), "“Religion is sincerity” points to…", ["Sincere counsel and integrity in the dīn", "Harshness as a duty", "Leaving the community always", "Abandoning advice"], 0),
        card("hd3", "Verify before spreading", "Spreading everything one hears is enough as a sin. Digital age makes this urgent: verify before forward.", H("Ṣaḥīḥ Muslim", "5", "Ṣaḥīḥ", "https://sunnah.com/muslim:5"), "A prophetic warning relevant to sharing posts is…", ["It is enough falsehood to narrate all one hears", "Share everything instantly", "Never learn ḥadīth", "Ignore all news"], 0),
        card("hd4", "Leave what does not concern you", "A sign of good Islam is leaving what does not concern you — including idle digs into others’ faults.", H("Sunan al-Tirmidhī", "2317", "Ḥasan", "https://sunnah.com/tirmidhi:2317"), "Leaving what does not concern you is described as…", ["From the excellence of one’s Islam", "A sign of hypocrisy only", "Forbidden always", "Only for monks"], 0),
        card("hd5", "Gentle words", "Allāh is gentle and loves gentleness in all matters. Knowledge without gentleness becomes a weapon.", H("Ṣaḥīḥ al-Bukhārī", "6927", "Ṣaḥīḥ", "https://sunnah.com/bukhari:6927"), "Gentleness in prophetic teaching is…", ["Loved in all matters", "Always weakness", "Only for children", "Forbidden in daʿwah"], 0),
        card("hd6", "Do not get angry", "A man asked for advice and was told: do not get angry. Managing anger is worship of the heart.", H("Ṣaḥīḥ al-Bukhārī", "6116", "Ṣaḥīḥ", "https://sunnah.com/bukhari:6116"), "A short prophetic advice repeated to a companion was…", ["Do not get angry", "Always argue", "Never forgive", "Seek fame"], 0)
      ]
    },
    sirah: {
      id: "sirah",
      title: "Sīrah milestones",
      topic: "History",
      cards: [
        card("sr1", "Birthplace of the message", "The Prophet ﷺ was born in Makkah; revelation began there. Sīrah literacy starts with place and time under Allāh’s plan.", N("Sīrah outline", "Makkah — birth and early revelation period."), "Early revelation is associated with…", ["Makkah", "Rome only", "A modern capital only", "No place at all"], 0),
        card("sr2", "Iqraʾ — read", "The first words revealed began with “Read” — linking the ummah to knowledge, not ignorance.", Q("Qur’an 96:1", "Read in the name of your Lord who created.", "https://quran.com/96/1"), "The first revealed word famously begins with…", ["Read / Recite", "Conquer", "Ignore", "Sleep"], 0),
        card("sr3", "Hijrah", "The migration to Madīnah marks a new phase of community life under prophetic leadership. The Islamic calendar remembers this turn.", N("Sīrah outline", "Hijrah — migration to Madīnah."), "The Hijrah was migration to…", ["Madīnah", "Rome", "A random desert with no people", "Abandoning all community"], 0),
        card("sr4", "Brotherhood in Madīnah", "Al-muʾākhāh — bonding Muhājirūn and Anṣār — is a social model of sacrifice and welcome.", N("Sīrah outline", "Brotherhood between Muhājirūn and Anṣār."), "A key Madīnah social lesson is…", ["Brotherhood and mutual support", "Tribal mockery as law", "Abandoning the poor", "Ending charity"], 0),
        card("sr5", "Character as proof", "Āʾishah رضي الله عنها described his character as the Qur’an — sīrah is lived ethics, not only dates.", H("Ṣaḥīḥ Muslim", "746", "Ṣaḥīḥ", "https://sunnah.com/muslim:746"), "His character was described as…", ["The Qur’an (embodied)", "Harshness only", "Indifference", "Contradiction of revelation"], 0),
        card("sr6", "Farewell meanings", "The Farewell Ḥajj emphasized sanctity of blood, property, and the trust of the message — rights and responsibilities.", N("Sīrah outline", "Farewell sermon themes — sanctity and trust."), "A theme of the Farewell period is…", ["Sanctity of life and rights among believers", "Canceling all ethics", "Pride in lineage above taqwā", "Ending the Qur’an"], 0)
      ]
    },
    "pillars-map": {
      id: "pillars-map",
      title: "Five pillars map",
      topic: "Fiqh",
      cards: [
        card("pl1", "Islam is built on five", "The famous ḥadīth lists five: shahādah, ṣalāh, zakāh, fasting Ramaḍān, ḥajj for those who can. This is a map — details are fiqh with teachers.", H("Ṣaḥīḥ al-Bukhārī", "8", "Ṣaḥīḥ", "https://sunnah.com/bukhari:8"), "Islam is built on how many foundational pillars in the famous ḥadīth?", ["Five", "Two only", "Fifty", "None"], 0),
        card("pl2", "Shahādah", "The testimony of faith enters a person into Islam when fulfilled with knowledge and acceptance — not a slogan alone.", N("Pillars literacy", "Shahādah — testimony of faith."), "The first pillar is…", ["The testimony of faith (shahādah)", "Optional poetry", "Paying any tax", "Travel only"], 0),
        card("pl3", "Ṣalāh", "Prayer is the daily vertical connection. Neglect is serious; perfection is a lifelong path with teachers.", Q("Qur’an 2:3", "…who establish prayer…", "https://quran.com/2/3"), "Establishing prayer is…", ["A central mark of belief in the Qur’an’s opening descriptions", "Optional decoration only", "Replaced by intention alone always", "Only for Ramaḍān"], 0),
        card("pl4", "Zakāh", "Zakāh purifies wealth and shares with the entitled. Rates and categories are fiqh — this card is only the map.", Q("Qur’an 9:60", "Zakāh expenditures are only for the poor and for the needy…", "https://quran.com/9/60"), "Zakāh is best introduced as…", ["Obligatory alms with defined wisdom and recipients", "Random tips only", "A bribe", "Optional always with no texts"], 0),
        card("pl5", "Ṣawm Ramaḍān", "Fasting Ramaḍān is prescribed so that believers may attain taqwā — God-consciousness.", Q("Qur’an 2:183", "O you who believe, fasting is prescribed for you… that you may become righteous.", "https://quran.com/2/183"), "A stated wisdom of fasting in 2:183 is…", ["That you may attain taqwā", "That you may show off hunger", "That you abandon prayer", "That you avoid all knowledge"], 0),
        card("pl6", "Ḥajj if able", "Ḥajj is upon those who can find a way — ability includes safety and means. Details of rites need teachers and reliable guides.", Q("Qur’an 3:97", "…And [due] to Allāh from the people is a pilgrimage to the House — for whoever is able to find thereto a way.", "https://quran.com/3/97"), "Ḥajj is obligated with the condition of…", ["Ability / means to undertake it", "Every child instantly", "Wealth without any rules", "Abandoning ṣalāh"], 0)
      ]
    },
    akhlaq: {
      id: "akhlaq",
      title: "Akhlāq · character",
      topic: "Daily",
      cards: [
        card("ak1", "Best in character", "The Prophet ﷺ was sent to perfect good character. Knowledge without character is incomplete.", H("Musnad Aḥmad", "8952", "Ḥasan", "https://sunnah.com/ahmad:8952"), "A famous prophetic purpose mentioned regarding character is…", ["To perfect good character", "To end all manners", "To promote arrogance", "To cancel honesty"], 0),
        card("ak2", "Modesty is part of faith", "Ḥayāʾ (modesty/shame that restrains from wrong) is part of faith — a social and spiritual brake.", H("Ṣaḥīḥ al-Bukhārī", "24", "Ṣaḥīḥ", "https://sunnah.com/bukhari:24"), "Ḥayāʾ is described as…", ["Part of faith", "Always hypocrisy", "Forbidden", "Only for one gender in all schools without nuance"], 0),
        card("ak3", "Smile is charity", "Your smiling in the face of your brother is charity — small kindness counts.", H("Sunan al-Tirmidhī", "1956", "Ḥasan", "https://sunnah.com/tirmidhi:1956"), "A smile to your brother is described as…", ["Charity", "A sin", "Useless", "Only for leaders"], 0),
        card("ak4", "Remove harm from the road", "Faith has branches; removing harm from the path is one — civic adab is worship.", H("Ṣaḥīḥ Muslim", "35", "Ṣaḥīḥ", "https://sunnah.com/muslim:35"), "Removing something harmful from the road is…", ["A branch of faith", "Irrelevant to faith", "Only a modern idea", "Forbidden"], 0),
        card("ak5", "Parents", "Kindness to parents is paired with worship of Allāh in the Qur’an — a lifelong adab.", Q("Qur’an 17:23", "…And do good to parents…", "https://quran.com/17/23"), "Qur’an 17:23 emphasizes…", ["Excellence to parents", "Abandoning parents always", "Only wealth goals", "Ignoring elders"], 0),
        card("ak6", "Trustworthiness", "The Prophet ﷺ was known as al-Amīn before revelation — character preceded authority.", N("Sīrah / akhlāq", "Trustworthiness as a mark of prophetic character."), "Being trustworthy (amānah) is…", ["Central to prophetic character and Muslim ethics", "Optional for public life", "Only for trade without ethics", "A modern invention only"], 0)
      ]
    },
    "knowledge-adab": {
      id: "knowledge-adab",
      title: "Adab of seeking knowledge",
      topic: "Knowledge",
      cards: [
        card("kn1", "Seeking knowledge is a path", "Whoever travels a path seeking knowledge, Allāh makes easy a path to Paradise — intention and humility matter.", H("Ṣaḥīḥ Muslim", "2699", "Ṣaḥīḥ", "https://sunnah.com/muslim:2699"), "Seeking knowledge is linked in a famous ḥadīth to…", ["A path made easy to Paradise", "Guaranteed wealth", "Pride over teachers", "Abandoning practice"], 0),
        card("kn2", "Say Allāhu aʿlam", "When unsure, “Allāh knows best” is scholarly humility. Quizzes never complete the library of the dīn.", N("Adab", "Humility when uncertain — Allāhu aʿlam."), "When evidence is unclear to you, adab includes…", ["Admitting limits and asking the people of knowledge", "Inventing a confident fatwa online", "Mocking questioners", "Deleting the Qur’an"], 0),
        card("kn3", "This quiz is not a fatwa", "Sharia IQ cards are educational self-checks. Personal rulings need a qualified local scholar who hears your case.", N("Clarity governance", "Educational only — not a fatwa."), "A personal life ruling should be sought from…", ["A qualified local scholar", "Only a streak score", "Random comment sections", "The highest quiz rank"], 0),
        card("kn4", "Verify primary texts", "Citation chips point to Qur’an.com / Sunnah.com style references so you can open the source — verify, don’t stop at the card.", N("Adab", "Return to primary texts and trusted teachers."), "After a teach card, a good next step is…", ["Open the cited text and learn further with humility", "Never read sources", "Argue without reading", "Delete the journal"], 0),
        card("kn5", "Act on what you learn", "Knowledge that is not practiced becomes a case against the self. Small consistent practice beats hoarding facts.", N("Adab", "Practice what you learn in small steps."), "The fruit of learning worship literacy is…", ["Acting upon it with sincerity", "Only collecting certificates", "Debating for ego", "Leaving ṣalāh"], 0),
        card("kn6", "Teachers before trends", "Isnād-minded learning prefers living teachers and known books over viral clips. Trends expire; chains of study endure.", N("Adab", "Prefer structured learning with teachers."), "A safer path for deeper fiqh is…", ["Studying with qualified teachers and known curricula", "Only short videos with no references", "Anonymous chats as final authority", "Ignoring all books"], 0)
      ]
    }
  };

  var COLORS = {
    aqidah: "#5b4b8a",
    "quran-literacy": "#1b6b4a",
    prophets: "#8a4b2f",
    "hadith-adab": "#2f5f8a",
    sirah: "#6a5a2f",
    "pillars-map": "#1e7d5e",
    akhlaq: "#8a2f5a",
    "knowledge-adab": "#4a6a7a"
  };

  function merge() {
    var api = w.ClarityShariaIQ;
    if (!api || !api.BANKS) {
      setTimeout(merge, 120);
      return;
    }
    Object.keys(DEEP).forEach(function (id) {
      api.BANKS[id] = DEEP[id];
    });
    w.__SIQ_DEEP_COLORS__ = COLORS;
    injectBankButtons();
    injectTopicChips();
    try {
      if (typeof api.setBank === "function") {
        /* repaint meters if path paint is internal — click path host refresh via custom event */
      }
    } catch (e) {}
    var meters = d.getElementById("siq-path-meters");
    if (meters) {
      /* trigger a soft repaint by dispatching storage-like refresh if available */
      try {
        var ev = new Event("siq-banks-updated");
        w.dispatchEvent(ev);
      } catch (e2) {}
    }
    status("Deep banks loaded · 8 knowledge paths · educational only — not a fatwa");
  }

  function status(msg) {
    var el = d.getElementById("siq-deep-status") || d.getElementById("gov-quiz-note");
    if (el && msg) {
      if (el.id === "siq-deep-status") el.textContent = msg;
    }
  }

  function injectBankButtons() {
    var row = d.querySelector(".siq-bank-row");
    if (!row || row.getAttribute("data-deep") === "1") return;
    row.setAttribute("data-deep", "1");
    Object.keys(DEEP).forEach(function (id) {
      if (row.querySelector('[data-bank="' + id + '"]')) return;
      var b = d.createElement("button");
      b.type = "button";
      b.className = "siq-bank";
      b.setAttribute("data-bank", id);
      b.textContent = DEEP[id].title + " (" + DEEP[id].cards.length + ")";
      b.addEventListener("click", function () {
        row.querySelectorAll(".siq-bank").forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        if (w.ClarityShariaIQ && typeof w.ClarityShariaIQ.setBank === "function") {
          w.ClarityShariaIQ.setBank(id);
        }
      });
      row.appendChild(b);
    });
  }

  function injectTopicChips() {
    var row = d.querySelector(".siq-topic-row");
    if (!row || row.getAttribute("data-deep") === "1") return;
    row.setAttribute("data-deep", "1");
    [
      ["Belief", "☪ Belief"],
      ["Revelation", "📖 Revelation"],
      ["History", "🏛 History"],
      ["Knowledge", "📚 Knowledge"]
    ].forEach(function (pair) {
      if (row.querySelector('[data-topic="' + pair[0] + '"]')) return;
      var b = d.createElement("button");
      b.type = "button";
      b.className = "siq-topic";
      b.setAttribute("data-topic", pair[0]);
      b.textContent = pair[1];
      b.addEventListener("click", function () {
        row.querySelectorAll(".siq-topic").forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        /* curriculum listens to data-topic clicks on original nodes — synthesize */
        try {
          if (w.ClarityShariaIQ && w.ClarityShariaIQ.BANKS) {
            var ids = Object.keys(w.ClarityShariaIQ.BANKS).filter(function (id) {
              return w.ClarityShariaIQ.BANKS[id].topic === pair[0];
            });
            if (ids.length && typeof w.ClarityShariaIQ.setBank === "function") {
              w.ClarityShariaIQ.setBank(ids[0]);
            }
          }
        } catch (e) {}
      });
      row.appendChild(b);
    });
  }

  function boot() {
    merge();
    setTimeout(merge, 400);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 60);
  w.addEventListener("load", function () { setTimeout(merge, 300); });
})(window, document);
