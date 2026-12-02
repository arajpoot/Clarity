/*! companion-asma-enrich-v1 · Reminder Asmāʾ card
 * Owns #rp-names fully when data-asma-enrich=1 (peak paintName skipped)
 * Educational only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_ASMA_ENRICH_V1__ = "20261201ASMA2";

  var KEY = "clarity_asma_idx_v1";
  var BANK = [
{n:1,ar:"الرَّحْمَٰنُ",tr:"Ar-Raḥmān",en:"The Most Merciful",deep:"Ar-Raḥmān points to vast mercy that reaches every creature. Believers are called to hope in that mercy and to show mercy to others without claiming to match Allah’s attribute.",deed:"Begin one act today by saying Bismillāh with presence."},
{n:2,ar:"الرَّحِيمُ",tr:"Ar-Raḥīm",en:"The Especially Merciful",deep:"Ar-Raḥīm highlights mercy that is near and special for those who turn to Him. Pair hope in forgiveness with a real step of return.",deed:"Make one sincere duʿāʾ for yourself and someone else."},
{n:3,ar:"الْمَلِكُ",tr:"Al-Malik",en:"The King",deep:"Al-Malik reminds the heart that kingship and control belong to Allah alone. Submit preference to His command and loosen the grip on outcomes you cannot rule.",deed:"Submit one preference to Allah’s command today, willingly."},
{n:4,ar:"الْقُدُّوسُ",tr:"Al-Quddūs",en:"The Most Holy",deep:"Al-Quddūs is free of every flaw. Remembering His holiness invites outward and inward cleanliness — of place, speech, and intention.",deed:"Clean one small area of your space as outward adab."},
{n:5,ar:"السَّلَامُ",tr:"As-Salām",en:"The Source of Peace",deep:"As-Salām is the source of peace and safety. Seeking peace with people, when it does not compromise truth, is a path of living near this Name.",deed:"Offer salām sincerely to someone you meet or message."},
{n:6,ar:"الْمُؤْمِنُ",tr:"Al-Muʾmin",en:"The Granter of Security",deep:"Al-Muʾmin grants security and affirms īmān. Speak in ways that steady hearts rather than scatter them.",deed:"Speak one truth that calms, not inflames."},
{n:7,ar:"الْمُهَيْمِنُ",tr:"Al-Muhaymin",en:"The Guardian",deep:"Al-Muhaymin watches over and guards. Entrust one fear to His guardianship instead of rehearsing it endlessly.",deed:"Trust Allah with one fear you keep rehearsing."},
{n:8,ar:"الْعَزِيزُ",tr:"Al-ʿAzīz",en:"The Almighty",deep:"Al-ʿAzīz is mighty and never overcome. Strength with adab means standing on principle without arrogance.",deed:"Stand firm on one small principle without arrogance."},
{n:9,ar:"الْجَبَّارُ",tr:"Al-Jabbār",en:"The Compeller",deep:"Al-Jabbār mends what is broken and enforces what He wills. Ask Him to mend one habit that keeps fracturing your consistency.",deed:"Ask Allah to mend one broken habit."},
{n:10,ar:"الْمُتَكَبِّرُ",tr:"Al-Mutakabbir",en:"The Supreme",deep:"Al-Mutakabbir alone has true greatness. When pride rises, answer it with al-ḥamdu lillāh and a lowered gaze of the heart.",deed:"Replace one boastful thought with al-ḥamdu lillāh."},
{n:11,ar:"الْخَالِقُ",tr:"Al-Khāliq",en:"The Creator",deep:"Al-Khāliq — The Creator. Reflect on how this Name corrects the heart: Creates from nothing with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Notice one created detail outdoors or at a window."},
{n:12,ar:"الْبَارِئُ",tr:"Al-Bāriʾ",en:"The Originator",deep:"Al-Bāriʾ — The Originator. Reflect on how this Name corrects the heart: Forms creation in perfect proportion. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Thank Allah for one ability of your body."},
{n:13,ar:"الْمُصَوِّرُ",tr:"Al-Muṣawwir",en:"The Fashioner",deep:"Al-Muṣawwir — The Fashioner. Reflect on how this Name corrects the heart: Gives each form its unique shape. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Avoid mocking anyone’s appearance today."},
{n:14,ar:"الْغَفَّارُ",tr:"Al-Ghaffār",en:"The Constant Forgiver",deep:"Al-Ghaffār — The Constant Forgiver. Reflect on how this Name corrects the heart: Covers and forgives again and again. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Make istighfār ten times with presence."},
{n:15,ar:"الْقَهَّارُ",tr:"Al-Qahhār",en:"The Subduer",deep:"Al-Qahhār — The Subduer. Reflect on how this Name corrects the heart: Overpowers every force. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Surrender one argument you do not need to win."},
{n:16,ar:"الْوَهَّابُ",tr:"Al-Wahhāb",en:"The Bestower",deep:"Al-Wahhāb — The Bestower. Reflect on how this Name corrects the heart: Gives freely without need. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Give one small gift or help without announcing it."},
{n:17,ar:"الرَّزَّاقُ",tr:"Ar-Razzāq",en:"The Provider",deep:"Ar-Razzāq — The Provider. Reflect on how this Name corrects the heart: Provision is from Him alone. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Work honestly for one hour as an act of tawakkul."},
{n:18,ar:"الْفَتَّاحُ",tr:"Al-Fattāḥ",en:"The Opener",deep:"Al-Fattāḥ — The Opener. Reflect on how this Name corrects the heart: Opens closed doors and hearts. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask Allah to open one difficulty you face."},
{n:19,ar:"الْعَلِيمُ",tr:"Al-ʿAlīm",en:"The All-Knowing",deep:"Al-ʿAlīm — The All-Knowing. Reflect on how this Name corrects the heart: Knowledge without limit or forgetfulness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Read one āyah slowly and ask for beneficial ʿilm."},
{n:20,ar:"الْقَابِضُ",tr:"Al-Qābiḍ",en:"The Withholder",deep:"Al-Qābiḍ — The Withholder. Reflect on how this Name corrects the heart: Withholds with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Accept one delay without complaint."},
{n:21,ar:"الْبَاسِطُ",tr:"Al-Bāsiṭ",en:"The Expander",deep:"Al-Bāsiṭ — The Expander. Reflect on how this Name corrects the heart: Expands provision and chests. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Thank Allah when something feels easy today."},
{n:22,ar:"الْخَافِضُ",tr:"Al-Khāfiḍ",en:"The Abaser",deep:"Al-Khāfiḍ — The Abaser. Reflect on how this Name corrects the heart: Lowers whom He wills in justice. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Drop one status-seeking comparison."},
{n:23,ar:"الرَّافِعُ",tr:"Ar-Rāfiʿ",en:"The Exalter",deep:"Ar-Rāfiʿ — The Exalter. Reflect on how this Name corrects the heart: Raises in rank whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Seek honor only through obedience, not display."},
{n:24,ar:"الْمُعِزُّ",tr:"Al-Muʿizz",en:"The Honourer",deep:"Al-Muʿizz — The Honourer. Reflect on how this Name corrects the heart: Gives ʿizzah to whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Honor someone overlooked with a kind word."},
{n:25,ar:"الْمُذِلُّ",tr:"Al-Mudhill",en:"The Dishonourer",deep:"Al-Mudhill — The Dishonourer. Reflect on how this Name corrects the heart: Humiliates tyranny and arrogance. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Check your heart for arrogance once today."},
{n:26,ar:"السَّمِيعُ",tr:"As-Samīʿ",en:"The All-Hearing",deep:"As-Samīʿ — The All-Hearing. Reflect on how this Name corrects the heart: Hears every word and whisper. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Make one private duʿāʾ knowing you are heard."},
{n:27,ar:"الْبَصِيرُ",tr:"Al-Baṣīr",en:"The All-Seeing",deep:"Al-Baṣīr — The All-Seeing. Reflect on how this Name corrects the heart: Sees every action and state. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Do one good deed with no audience."},
{n:28,ar:"الْحَكَمُ",tr:"Al-Ḥakam",en:"The Judge",deep:"Al-Ḥakam — The Judge. Reflect on how this Name corrects the heart: Judgment is His with perfect justice. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Leave one dispute’s verdict to Allah."},
{n:29,ar:"الْعَدْلُ",tr:"Al-ʿAdl",en:"The Just",deep:"Al-ʿAdl — The Just. Reflect on how this Name corrects the heart: Never wrongs anyone. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Be fair in one small dealing today."},
{n:30,ar:"اللَّطِيفُ",tr:"Al-Laṭīf",en:"The Subtle",deep:"Al-Laṭīf — The Subtle. Reflect on how this Name corrects the heart: Kind in ways we do not see. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Look for one subtle mercy in your day."},
{n:31,ar:"الْخَبِيرُ",tr:"Al-Khabīr",en:"The All-Aware",deep:"Al-Khabīr — The All-Aware. Reflect on how this Name corrects the heart: Aware of inner and outer realities. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Align one private intention with your public face."},
{n:32,ar:"الْحَلِيمُ",tr:"Al-Ḥalīm",en:"The Forbearing",deep:"Al-Ḥalīm — The Forbearing. Reflect on how this Name corrects the heart: Does not rush to punish. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Respond to one irritation with ḥilm."},
{n:33,ar:"الْعَظِيمُ",tr:"Al-ʿAẓīm",en:"The Magnificent",deep:"Al-ʿAẓīm — The Magnificent. Reflect on how this Name corrects the heart: Beyond all measure. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Say Subḥānallāh once with the greatness of Allah in mind."},
{n:34,ar:"الْغَفُورُ",tr:"Al-Ghafūr",en:"The Oft-Forgiving",deep:"Al-Ghafūr — The Oft-Forgiving. Reflect on how this Name corrects the heart: Forgives much. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Seek forgiveness, then forgive one small slight."},
{n:35,ar:"الشَّكُورُ",tr:"Ash-Shakūr",en:"The Appreciative",deep:"Ash-Shakūr — The Appreciative. Reflect on how this Name corrects the heart: Rewards little with much. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Thank someone who helped you recently."},
{n:36,ar:"الْعَلِيُّ",tr:"Al-ʿAliyy",en:"The Most High",deep:"Al-ʿAliyy — The Most High. Reflect on how this Name corrects the heart: Above every limitation. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Raise your hands once in humble duʿāʾ."},
{n:37,ar:"الْكَبِيرُ",tr:"Al-Kabīr",en:"The Most Great",deep:"Al-Kabīr — The Most Great. Reflect on how this Name corrects the heart: Greater than all we magnify. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Say Allāhu akbar with meaning, not habit only."},
{n:38,ar:"الْحَفِيظُ",tr:"Al-Ḥafīẓ",en:"The Preserver",deep:"Al-Ḥafīẓ — The Preserver. Reflect on how this Name corrects the heart: Guards and preserves. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Guard one trust (word, secret, or duty)."},
{n:39,ar:"الْمُقِيتُ",tr:"Al-Muqīt",en:"The Sustainer",deep:"Al-Muqīt — The Sustainer. Reflect on how this Name corrects the heart: Gives each creation what it needs. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Share one meal portion or feed someone."},
{n:40,ar:"الْحَسِيبُ",tr:"Al-Ḥasīb",en:"The Reckoner",deep:"Al-Ḥasīb — The Reckoner. Reflect on how this Name corrects the heart: Sufficient as accountant of deeds. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Review one day’s deeds before sleep."},
{n:41,ar:"الْجَلِيلُ",tr:"Al-Jalīl",en:"The Majestic",deep:"Al-Jalīl — The Majestic. Reflect on how this Name corrects the heart: Majesty that awes the heart. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Sit a moment in quiet before ṣalāh."},
{n:42,ar:"الْكَرِيمُ",tr:"Al-Karīm",en:"The Generous",deep:"Al-Karīm — The Generous. Reflect on how this Name corrects the heart: Generosity without limit. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Give more than the minimum once today."},
{n:43,ar:"الرَّقِيبُ",tr:"Ar-Raqīb",en:"The Watchful",deep:"Ar-Raqīb — The Watchful. Reflect on how this Name corrects the heart: Watches every moment. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Remember you are seen in one private choice."},
{n:44,ar:"الْمُجِيبُ",tr:"Al-Mujīb",en:"The Responsive",deep:"Al-Mujīb — The Responsive. Reflect on how this Name corrects the heart: Answers the caller. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Call on Allah by name in one focused duʿāʾ."},
{n:45,ar:"الْوَاسِعُ",tr:"Al-Wāsiʿ",en:"The Vast",deep:"Al-Wāsiʿ — The Vast. Reflect on how this Name corrects the heart: Mercy and knowledge without shore. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Do not restrict Allah’s mercy in your thoughts of others."},
{n:46,ar:"الْحَكِيمُ",tr:"Al-Ḥakīm",en:"The Wise",deep:"Al-Ḥakīm — The Wise. Reflect on how this Name corrects the heart: Wisdom in every decree. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask for ḥikmah before one decision."},
{n:47,ar:"الْوَدُودُ",tr:"Al-Wadūd",en:"The Loving",deep:"Al-Wadūd — The Loving. Reflect on how this Name corrects the heart: Gives and receives love. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Do one quiet act of love for family for Allah’s sake."},
{n:48,ar:"الْمَجِيدُ",tr:"Al-Majīd",en:"The Glorious",deep:"Al-Majīd — The Glorious. Reflect on how this Name corrects the heart: Glory with nobility. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Send ṣalāh on the Prophet ﷺ once with presence."},
{n:49,ar:"الْبَاعِثُ",tr:"Al-Bāʿith",en:"The Resurrector",deep:"Al-Bāʿith — The Resurrector. Reflect on how this Name corrects the heart: Raises the dead and the heedless. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Wake for one prayer you usually delay."},
{n:50,ar:"الشَّهِيدُ",tr:"Ash-Shahīd",en:"The Witness",deep:"Ash-Shahīd — The Witness. Reflect on how this Name corrects the heart: Witness to all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Avoid one false statement."},
{n:51,ar:"الْحَقُّ",tr:"Al-Ḥaqq",en:"The Truth",deep:"Al-Ḥaqq — The Truth. Reflect on how this Name corrects the heart: Reality itself. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Choose one true word over a convenient soft lie."},
{n:52,ar:"الْوَكِيلُ",tr:"Al-Wakīl",en:"The Trustee",deep:"Al-Wakīl — The Trustee. Reflect on how this Name corrects the heart: The best to rely upon. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"After effort, leave one outcome to Allah."},
{n:53,ar:"الْقَوِيُّ",tr:"Al-Qawiyy",en:"The Strong",deep:"Al-Qawiyy — The Strong. Reflect on how this Name corrects the heart: Strength without weakness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Use strength to help, not to harm."},
{n:54,ar:"الْمَتِينُ",tr:"Al-Matīn",en:"The Firm",deep:"Al-Matīn — The Firm. Reflect on how this Name corrects the heart: Firmness that does not fatigue. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Stay consistent on one small daily deed."},
{n:55,ar:"الْوَلِيُّ",tr:"Al-Waliyy",en:"The Protecting Friend",deep:"Al-Waliyy — The Protecting Friend. Reflect on how this Name corrects the heart: Near ally of the believers. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Seek friendship that helps you toward Allah."},
{n:56,ar:"الْحَمِيدُ",tr:"Al-Ḥamīd",en:"The Praiseworthy",deep:"Al-Ḥamīd — The Praiseworthy. Reflect on how this Name corrects the heart: Worthy of all praise. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Say al-ḥamdu lillāh for one specific blessing."},
{n:57,ar:"الْمُحْصِي",tr:"Al-Muḥṣī",en:"The Counter",deep:"Al-Muḥṣī — The Counter. Reflect on how this Name corrects the heart: Counts every deed. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Do not belittle a small good or small sin."},
{n:58,ar:"الْمُبْدِئُ",tr:"Al-Mubdiʾ",en:"The Initiator",deep:"Al-Mubdiʾ — The Initiator. Reflect on how this Name corrects the heart: Begins creation. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Start one good habit today, even tiny."},
{n:59,ar:"الْمُعِيدُ",tr:"Al-Muʿīd",en:"The Restorer",deep:"Al-Muʿīd — The Restorer. Reflect on how this Name corrects the heart: Brings back after end. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Return to a good deed you dropped."},
{n:60,ar:"الْمُحْيِي",tr:"Al-Muḥyī",en:"The Giver of Life",deep:"Al-Muḥyī — The Giver of Life. Reflect on how this Name corrects the heart: Gives life to bodies and hearts. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Revive one sunnah smile or kindness."},
{n:61,ar:"الْمُمِيتُ",tr:"Al-Mumīt",en:"The Taker of Life",deep:"Al-Mumīt — The Taker of Life. Reflect on how this Name corrects the heart: Death is by His leave. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Remember death once; tidy one worldly excess."},
{n:62,ar:"الْحَيُّ",tr:"Al-Ḥayy",en:"The Ever-Living",deep:"Al-Ḥayy — The Ever-Living. Reflect on how this Name corrects the heart: Never dies. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Call on Al-Ḥayy when you feel weak."},
{n:63,ar:"الْقَيُّومُ",tr:"Al-Qayyūm",en:"The Self-Subsisting",deep:"Al-Qayyūm — The Self-Subsisting. Reflect on how this Name corrects the heart: Upholds all existence. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Stand in prayer with reliance, not self-power."},
{n:64,ar:"الْوَاجِدُ",tr:"Al-Wājid",en:"The Finder",deep:"Al-Wājid — The Finder. Reflect on how this Name corrects the heart: Finds and is never lacking. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Trust Allah finds a way in one tight matter."},
{n:65,ar:"الْمَاجِدُ",tr:"Al-Mājid",en:"The Noble",deep:"Al-Mājid — The Noble. Reflect on how this Name corrects the heart: Nobility and glory. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Choose noble speech in one tense moment."},
{n:66,ar:"الْوَاحِدُ",tr:"Al-Wāḥid",en:"The One",deep:"Al-Wāḥid — The One. Reflect on how this Name corrects the heart: One without partner. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Renew tawḥīd: no one shares His rights."},
{n:67,ar:"الْأَحَدُ",tr:"Al-Aḥad",en:"The Unique",deep:"Al-Aḥad — The Unique. Reflect on how this Name corrects the heart: Absolutely unique. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Recite or recall Sūrah al-Ikhlāṣ once."},
{n:68,ar:"الصَّمَدُ",tr:"Aṣ-Ṣamad",en:"The Eternal Refuge",deep:"Aṣ-Ṣamad — The Eternal Refuge. Reflect on how this Name corrects the heart: All turn to Him; He needs none. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Take one need only to Allah first."},
{n:69,ar:"الْقَادِرُ",tr:"Al-Qādir",en:"The Able",deep:"Al-Qādir — The Able. Reflect on how this Name corrects the heart: Able over all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask Allah for capacity you lack."},
{n:70,ar:"الْمُقْتَدِرُ",tr:"Al-Muqtadir",en:"The Powerful",deep:"Al-Muqtadir — The Powerful. Reflect on how this Name corrects the heart: Power in perfect measure. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Stop one anxious spiral with tawakkul."},
{n:71,ar:"الْمُقَدِّمُ",tr:"Al-Muqaddim",en:"The Advancer",deep:"Al-Muqaddim — The Advancer. Reflect on how this Name corrects the heart: Brings forward whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Advance one delayed good deed."},
{n:72,ar:"الْمُؤَخِّرُ",tr:"Al-Muʾakhkhir",en:"The Delayer",deep:"Al-Muʾakhkhir — The Delayer. Reflect on how this Name corrects the heart: Delays with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Accept one divine delay gracefully."},
{n:73,ar:"الْأَوَّلُ",tr:"Al-Awwal",en:"The First",deep:"Al-Awwal — The First. Reflect on how this Name corrects the heart: Before all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Begin the day with dhikr before the phone."},
{n:74,ar:"الْآخِرُ",tr:"Al-Ākhir",en:"The Last",deep:"Al-Ākhir — The Last. Reflect on how this Name corrects the heart: After all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"End the day with istighfār."},
{n:75,ar:"الظَّاهِرُ",tr:"Aẓ-Ẓāhir",en:"The Manifest",deep:"Aẓ-Ẓāhir — The Manifest. Reflect on how this Name corrects the heart: Evident through signs. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Spot one sign of Allah in nature or order."},
{n:76,ar:"الْبَاطِنُ",tr:"Al-Bāṭin",en:"The Hidden",deep:"Al-Bāṭin — The Hidden. Reflect on how this Name corrects the heart: Hidden yet nearer than we know. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Make one silent dhikr in the heart."},
{n:77,ar:"الْوَالِي",tr:"Al-Wālī",en:"The Governor",deep:"Al-Wālī — The Governor. Reflect on how this Name corrects the heart: Takes charge of affairs. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Hand one confusing affair to His management."},
{n:78,ar:"الْمُتَعَالِي",tr:"Al-Mutaʿālī",en:"The Most Exalted",deep:"Al-Mutaʿālī — The Most Exalted. Reflect on how this Name corrects the heart: Exalted above every deficiency. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Avoid one joke that cheapens the sacred."},
{n:79,ar:"الْبَرُّ",tr:"Al-Barr",en:"The Kind",deep:"Al-Barr — The Kind. Reflect on how this Name corrects the heart: Vast kindness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Do one kind act for parents or elders."},
{n:80,ar:"التَّوَّابُ",tr:"At-Tawwāb",en:"The Accepter of Repentance",deep:"At-Tawwāb — The Accepter of Repentance. Reflect on how this Name corrects the heart: Turns to the one who turns. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Make tawbah for one specific fault."},
{n:81,ar:"الْمُنْتَقِمُ",tr:"Al-Muntaqim",en:"The Avenger",deep:"Al-Muntaqim — The Avenger. Reflect on how this Name corrects the heart: Justice against oppression. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Do not take personal revenge; leave injustice to Allah."},
{n:82,ar:"الْعَفُوُّ",tr:"Al-ʿAfuww",en:"The Pardoner",deep:"Al-ʿAfuww — The Pardoner. Reflect on how this Name corrects the heart: Effaces sins. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask for ʿafw and pardon someone."},
{n:83,ar:"الرَّؤُوفُ",tr:"Ar-Raʾūf",en:"The Compassionate",deep:"Ar-Raʾūf — The Compassionate. Reflect on how this Name corrects the heart: Gentle pity and care. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Speak gently to someone stressed."},
{n:84,ar:"مَالِكُ الْمُلْكِ",tr:"Mālik-ul-Mulk",en:"Master of Dominion",deep:"Mālik-ul-Mulk — Master of Dominion. Reflect on how this Name corrects the heart: Owns all sovereignty. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Remember status is a trust, not a throne."},
{n:85,ar:"ذُو الْجَلَالِ وَالْإِكْرَامِ",tr:"Dhūl-Jalāli wal-Ikrām",en:"Lord of Majesty and Honour",deep:"Dhūl-Jalāli wal-Ikrām — Lord of Majesty and Honour. Reflect on how this Name corrects the heart: Majesty and generosity together. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Combine awe and hope in one duʿāʾ."},
{n:86,ar:"الْمُقْسِطُ",tr:"Al-Muqsiṭ",en:"The Equitable",deep:"Al-Muqsiṭ — The Equitable. Reflect on how this Name corrects the heart: Establishes fairness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Be equitable between two people you influence."},
{n:87,ar:"الْجَامِعُ",tr:"Al-Jāmiʿ",en:"The Gatherer",deep:"Al-Jāmiʿ — The Gatherer. Reflect on how this Name corrects the heart: Gathers creation for the meeting. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Reconcile one small rift if you can."},
{n:88,ar:"الْغَنِيُّ",tr:"Al-Ghaniyy",en:"The Self-Sufficient",deep:"Al-Ghaniyy — The Self-Sufficient. Reflect on how this Name corrects the heart: Needs no one. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask without demanding; He is free of need."},
{n:89,ar:"الْمُغْنِي",tr:"Al-Mughnī",en:"The Enricher",deep:"Al-Mughnī — The Enricher. Reflect on how this Name corrects the heart: Enriches hearts and hands. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Seek richness of contentment, not only wealth."},
{n:90,ar:"الْمَانِعُ",tr:"Al-Māniʿ",en:"The Preventer",deep:"Al-Māniʿ — The Preventer. Reflect on how this Name corrects the heart: Prevents harm with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Thank Allah for a harm that did not reach you."},
{n:91,ar:"الضَّارُّ",tr:"Aḍ-Ḍārr",en:"The Distresser",deep:"Aḍ-Ḍārr — The Distresser. Reflect on how this Name corrects the heart: Harm occurs only by His leave. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"When hurt, ask: what patience is being taught?"},
{n:92,ar:"النَّافِعُ",tr:"An-Nāfiʿ",en:"The Benefactor",deep:"An-Nāfiʿ — The Benefactor. Reflect on how this Name corrects the heart: Benefit comes from Him. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Seek beneficial knowledge or help once."},
{n:93,ar:"النُّورُ",tr:"An-Nūr",en:"The Light",deep:"An-Nūr — The Light. Reflect on how this Name corrects the heart: Light of the heavens and earth. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Light one path: share one useful reminder gently."},
{n:94,ar:"الْهَادِي",tr:"Al-Hādī",en:"The Guide",deep:"Al-Hādī — The Guide. Reflect on how this Name corrects the heart: Guides whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask for hidāyah before one choice."},
{n:95,ar:"الْبَدِيعُ",tr:"Al-Badīʿ",en:"The Incomparable Originator",deep:"Al-Badīʿ — The Incomparable Originator. Reflect on how this Name corrects the heart: Originates without model. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Marvel at one unique design in creation."},
{n:96,ar:"الْبَاقِي",tr:"Al-Bāqī",en:"The Everlasting",deep:"Al-Bāqī — The Everlasting. Reflect on how this Name corrects the heart: Remains when all else passes. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Invest one deed for what remains after you."},
{n:97,ar:"الْوَارِثُ",tr:"Al-Wārith",en:"The Inheritor",deep:"Al-Wārith — The Inheritor. Reflect on how this Name corrects the heart: Inherits the earth after all. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Hold property lightly; it returns to Allah."},
{n:98,ar:"الرَّشِيدُ",tr:"Ar-Rashīd",en:"The Guide to Rightness",deep:"Ar-Rashīd — The Guide to Rightness. Reflect on how this Name corrects the heart: Guides to mature right conduct. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Ask for rushd in one relationship decision."},
{n:99,ar:"الصَّبُورُ",tr:"Aṣ-Ṣabūr",en:"The Patient",deep:"Aṣ-Ṣabūr — The Patient. Reflect on how this Name corrects the heart: Patience without haste in injustice. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa.",deed:"Meet one frustration with ṣabr, not complaint."}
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
    try { localStorage.setItem(KEY, String(i)); } catch (e) {}
    return i;
  }

  function paint(i) {
    i = setIdx(i);
    var item = BANK[i];
    if (!item) return;
    var root = $("rp-names");
    if (root) {
      root.setAttribute("data-asma-enrich", "1");
      root.setAttribute("data-asma-n", String(item.n));
    }
    function set(id, val) {
      var el = $(id);
      if (el) el.textContent = val;
    }
    set("rp-name-num", String(item.n).padStart(2, "0") + " / 99");
    set("rp-name-ar", item.ar);
    set("rp-name-en", item.tr);
    set("rp-name-mean", item.en);
    set("rp-name-deep", item.deep);
    var deed = $("rp-name-deed");
    if (deed) {
      deed.innerHTML = "<strong>One way to act — not a ruling:</strong> " + item.deed;
    }
    var st = $("rp-name-status");
    if (st) st.textContent = "Name " + item.n + " / 99 · on this device";
    /* workable study links for this name */
    var box = $("rp-name-links");
    if (box) {
      var q = encodeURIComponent(item.tr.replace(/[ʾʿ]/g, ""));
      box.innerHTML =
        '<a href="https://quran.com/7/180" target="_blank" rel="noopener noreferrer">Qurʾān 7:180</a>' +
        '<a href="https://quran.com/59/22-24" target="_blank" rel="noopener noreferrer">Qurʾān 59:22–24</a>' +
        '<a href="https://sunnah.com/search?q=' + encodeURIComponent("ninety nine names") + '" target="_blank" rel="noopener noreferrer">Sunnah.com</a>' +
        '<a href="https://quran.com/search?q=' + q + '" target="_blank" rel="noopener noreferrer">Qurʾān search · ' + item.tr + "</a>" +
        '<a href="https://falah.io/en/names-of-allah/" target="_blank" rel="noopener noreferrer">Further study · Falah</a>';
    }
  }

  function bind() {
    [
      ["name-next", 1],
      ["name-prev", -1]
    ].forEach(function (pair) {
      d.querySelectorAll("[data-rp='" + pair[0] + "']").forEach(function (b) {
        b.onclick = function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          paint(idx() + pair[1]);
        };
      });
    });
    d.querySelectorAll("[data-rp='name-rand']").forEach(function (b) {
      b.onclick = function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        paint(Math.floor(Math.random() * BANK.length));
      };
    });
  }

  function boot() {
    bind();
    paint(idx());
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = (ev.detail && ev.detail.tab) || "";
    if (!t || t === "reminder") {
      setTimeout(boot, 20);
      setTimeout(boot, 150);
    }
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityAsmaEnrich = { paint: paint, bank: BANK, version: "20261201ASMA2" };
})(window, document);
