/*! ASMA PILL REGISTRY (section #rp-names)
 * Markup pills:  [data-rp=name-prev|name-next|name-rand]  → bind() capture
 * Nearby pills:  button[data-asma-near][data-asma-to]     → #rp-name-nearby delegate
 * FAQ pills:     button.asma-faq-q                         → #rp-name-faq delegate
 * Media:         #asma-media-select                        → change + quiet pointer events
 * Read āyah:     a[href] in #rp-name-ayat                  → native navigation
 * Sources:       a[href] in #rp-name-links                 → native navigation
 * Architecture: single paint() owner ClarityAsmaShell; peak defers name-*; no MutationObserver
 */
/*! companion-asma-shell-v1 · MEDIA-CALM · educational only — not a fatwa */
/*! companion-asma-shell-v1.js · package · educational only — not a fatwa */
/*! companion-asma-deep-v1 · Falah-depth Asmāʾ card · educational only — not a fatwa
 * Upgrades #rp-names without removing path/adhkār foundations.
 * Original educational reflections; structure inspired by open study pages.
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_ASMA_DEEP_V1__ = "20261220ASMA-SECTION-FINAL";
  w.__COMPANION_ASMA_SHELL_V1__ = "20261220ASMA-SECTION-FINAL";

  var KEY = "clarity_asma_idx_v1";
var BANK = [
{n:1,ar:"الرَّحْمَٰنُ",tr:"Ar-Raḥmān",en:"The Most Merciful",deep:"Ar-Raḥmān — The Most Merciful. This Name points to mercy that reaches creation widely. Hope in Allah’s mercy, and practice mercy toward people without claiming to possess His attribute. Educational reflection only — not a fatwa.",deed:"Begin one act today by saying Bismillāh with presence.",live:"Respond to Ar-Raḥmān with one sincere action today — not slogans."},
{n:2,ar:"الرَّحِيمُ",tr:"Ar-Raḥīm",en:"The Especially Merciful",deep:"Ar-Raḥīm — The Especially Merciful. Ar-Raḥīm highlights mercy that is near and special for those who turn to Him. Pair hope in forgiveness with a real step of return. Educational reflection only — not a fatwa.",deed:"Make one sincere duʿāʾ for yourself and someone else.",live:"Respond to Ar-Raḥīm with one sincere action today — not slogans."},
{n:3,ar:"الْمَلِكُ",tr:"Al-Malik",en:"The King",deep:"Al-Malik — The King. Al-Malik reminds the heart that kingship and control belong to Allah alone. Submit preference to His command and loosen the grip on outcomes you cannot rule. Educational reflection only — not a fatwa.",deed:"Submit one preference to Allah’s command today, willingly.",live:"Respond to Al-Malik with one sincere action today — not slogans."},
{n:4,ar:"الْقُدُّوسُ",tr:"Al-Quddūs",en:"The Most Holy",deep:"Al-Quddūs — The Most Holy. Al-Quddūs is free of every flaw. Remembering His holiness invites outward and inward cleanliness — of place, speech, and intention. Educational reflection only — not a fatwa.",deed:"Clean one small area of your space as outward adab.",live:"Respond to Al-Quddūs with one sincere action today — not slogans."},
{n:5,ar:"السَّلَامُ",tr:"As-Salām",en:"The Source of Peace",deep:"As-Salām — The Source of Peace. As-Salām is the source of peace and safety. Seeking peace with people, when it does not compromise truth, is a path of living near this Name. Educational reflection only — not a fatwa.",deed:"Offer salām sincerely to someone you meet or message.",live:"Respond to As-Salām with one sincere action today — not slogans."},
{n:6,ar:"الْمُؤْمِنُ",tr:"Al-Muʾmin",en:"The Granter of Security",deep:"Al-Muʾmin — The Granter of Security. Al-Muʾmin grants security and affirms īmān. Speak in ways that steady hearts rather than scatter them. Educational reflection only — not a fatwa.",deed:"Speak one truth that calms, not inflames.",live:"Respond to Al-Muʾmin with one sincere action today — not slogans."},
{n:7,ar:"الْمُهَيْمِنُ",tr:"Al-Muhaymin",en:"The Guardian",deep:"Al-Muhaymin — The Guardian. Al-Muhaymin watches over and guards. Entrust one fear to His guardianship instead of rehearsing it endlessly. Educational reflection only — not a fatwa.",deed:"Trust Allah with one fear you keep rehearsing.",live:"Respond to Al-Muhaymin with one sincere action today — not slogans."},
{n:8,ar:"الْعَزِيزُ",tr:"Al-ʿAzīz",en:"The Almighty",deep:"Al-ʿAzīz — The Almighty. Al-ʿAzīz is mighty and never overcome. Strength with adab means standing on principle without arrogance. Educational reflection only — not a fatwa.",deed:"Stand firm on one small principle without arrogance.",live:"Respond to Al-ʿAzīz with one sincere action today — not slogans."},
{n:9,ar:"الْجَبَّارُ",tr:"Al-Jabbār",en:"The Compeller",deep:"Al-Jabbār — The Compeller. Al-Jabbār mends what is broken and enforces what He wills. Ask Him to mend one habit that keeps fracturing your consistency. Educational reflection only — not a fatwa.",deed:"Ask Allah to mend one broken habit.",live:"Respond to Al-Jabbār with one sincere action today — not slogans."},
{n:10,ar:"الْمُتَكَبِّرُ",tr:"Al-Mutakabbir",en:"The Supreme",deep:"Al-Mutakabbir — The Supreme. Al-Mutakabbir alone has true greatness. When pride rises, answer it with al-ḥamdu lillāh and a lowered gaze of the heart. Educational reflection only — not a fatwa.",deed:"Replace one boastful thought with al-ḥamdu lillāh.",live:"Respond to Al-Mutakabbir with one sincere action today — not slogans."},
{n:11,ar:"الْخَالِقُ",tr:"Al-Khāliq",en:"The Creator",deep:"Al-Khāliq — The Creator. Al-Khāliq — The Creator. Reflect on how this Name corrects the heart: Creates from nothing with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Notice one created detail outdoors or at a window.",live:"Respond to Al-Khāliq with one sincere action today — not slogans."},
{n:12,ar:"الْبَارِئُ",tr:"Al-Bāriʾ",en:"The Originator",deep:"Al-Bāriʾ — The Originator. Al-Bāriʾ — The Originator. Reflect on how this Name corrects the heart: Forms creation in perfect proportion. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Thank Allah for one ability of your body.",live:"Respond to Al-Bāriʾ with one sincere action today — not slogans."},
{n:13,ar:"الْمُصَوِّرُ",tr:"Al-Muṣawwir",en:"The Fashioner",deep:"Al-Muṣawwir — The Fashioner. Al-Muṣawwir — The Fashioner. Reflect on how this Name corrects the heart: Gives each form its unique shape. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Avoid mocking anyone’s appearance today.",live:"Respond to Al-Muṣawwir with one sincere action today — not slogans."},
{n:14,ar:"الْغَفَّارُ",tr:"Al-Ghaffār",en:"The Constant Forgiver",deep:"Al-Ghaffār — The Constant Forgiver. Al-Ghaffār — The Constant Forgiver. Reflect on how this Name corrects the heart: Covers and forgives again and again. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Make istighfār ten times with presence.",live:"Respond to Al-Ghaffār with one sincere action today — not slogans."},
{n:15,ar:"الْقَهَّارُ",tr:"Al-Qahhār",en:"The Subduer",deep:"Al-Qahhār — The Subduer. Al-Qahhār — The Subduer. Reflect on how this Name corrects the heart: Overpowers every force. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Surrender one argument you do not need to win.",live:"Respond to Al-Qahhār with one sincere action today — not slogans."},
{n:16,ar:"الْوَهَّابُ",tr:"Al-Wahhāb",en:"The Bestower",deep:"Al-Wahhāb — The Bestower. Al-Wahhāb — The Bestower. Reflect on how this Name corrects the heart: Gives freely without need. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Give one small gift or help without announcing it.",live:"Respond to Al-Wahhāb with one sincere action today — not slogans."},
{n:17,ar:"الرَّزَّاقُ",tr:"Ar-Razzāq",en:"The Provider",deep:"Ar-Razzāq — The Provider. Ar-Razzāq — The Provider. Reflect on how this Name corrects the heart: Provision is from Him alone. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Work honestly for one hour as an act of tawakkul.",live:"Respond to Ar-Razzāq with one sincere action today — not slogans."},
{n:18,ar:"الْفَتَّاحُ",tr:"Al-Fattāḥ",en:"The Opener",deep:"Al-Fattāḥ — The Opener. Al-Fattāḥ — The Opener. Reflect on how this Name corrects the heart: Opens closed doors and hearts. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask Allah to open one difficulty you face.",live:"Respond to Al-Fattāḥ with one sincere action today — not slogans."},
{n:19,ar:"الْعَلِيمُ",tr:"Al-ʿAlīm",en:"The All-Knowing",deep:"Al-ʿAlīm — The All-Knowing. Al-ʿAlīm — The All-Knowing. Reflect on how this Name corrects the heart: Knowledge without limit or forgetfulness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Read one āyah slowly and ask for beneficial ʿilm.",live:"Respond to Al-ʿAlīm with one sincere action today — not slogans."},
{n:20,ar:"الْقَابِضُ",tr:"Al-Qābiḍ",en:"The Withholder",deep:"Al-Qābiḍ — The Withholder. Al-Qābiḍ — The Withholder. Reflect on how this Name corrects the heart: Withholds with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Accept one delay without complaint.",live:"Respond to Al-Qābiḍ with one sincere action today — not slogans."},
{n:21,ar:"الْبَاسِطُ",tr:"Al-Bāsiṭ",en:"The Expander",deep:"Al-Bāsiṭ — The Expander. Al-Bāsiṭ — The Expander. Reflect on how this Name corrects the heart: Expands provision and chests. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Thank Allah when something feels easy today.",live:"Respond to Al-Bāsiṭ with one sincere action today — not slogans."},
{n:22,ar:"الْخَافِضُ",tr:"Al-Khāfiḍ",en:"The Abaser",deep:"Al-Khāfiḍ — The Abaser. Al-Khāfiḍ — The Abaser. Reflect on how this Name corrects the heart: Lowers whom He wills in justice. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Drop one status-seeking comparison.",live:"Respond to Al-Khāfiḍ with one sincere action today — not slogans."},
{n:23,ar:"الرَّافِعُ",tr:"Ar-Rāfiʿ",en:"The Exalter",deep:"Ar-Rāfiʿ — The Exalter. Ar-Rāfiʿ — The Exalter. Reflect on how this Name corrects the heart: Raises in rank whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Seek honor only through obedience, not display.",live:"Respond to Ar-Rāfiʿ with one sincere action today — not slogans."},
{n:24,ar:"الْمُعِزُّ",tr:"Al-Muʿizz",en:"The Honourer",deep:"Al-Muʿizz — The Honourer. Al-Muʿizz — The Honourer. Reflect on how this Name corrects the heart: Gives ʿizzah to whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Honor someone overlooked with a kind word.",live:"Respond to Al-Muʿizz with one sincere action today — not slogans."},
{n:25,ar:"الْمُذِلُّ",tr:"Al-Mudhill",en:"The Dishonourer",deep:"Al-Mudhill — The Dishonourer. Al-Mudhill — The Dishonourer. Reflect on how this Name corrects the heart: Humiliates tyranny and arrogance. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Check your heart for arrogance once today.",live:"Respond to Al-Mudhill with one sincere action today — not slogans."},
{n:26,ar:"السَّمِيعُ",tr:"As-Samīʿ",en:"The All-Hearing",deep:"As-Samīʿ — The All-Hearing. As-Samīʿ — The All-Hearing. Reflect on how this Name corrects the heart: Hears every word and whisper. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Make one private duʿāʾ knowing you are heard.",live:"Respond to As-Samīʿ with one sincere action today — not slogans."},
{n:27,ar:"الْبَصِيرُ",tr:"Al-Baṣīr",en:"The All-Seeing",deep:"Al-Baṣīr — The All-Seeing. Nothing of your outward acts or inward states is hidden from Him. Refine one private deed knowing you are seen; sincerity grows when the audience is Allah alone. Educational reflection only — not a fatwa.",deed:"Do one good deed with no audience but Allah.",live:"Live Al-Baṣīr by purifying one private moment of worship."},
{n:28,ar:"الْحَكَمُ",tr:"Al-Ḥakam",en:"The Judge",deep:"Al-Ḥakam — The Judge. Al-Ḥakam — The Judge. Reflect on how this Name corrects the heart: Judgment is His with perfect justice. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Leave one dispute’s verdict to Allah.",live:"Respond to Al-Ḥakam with one sincere action today — not slogans."},
{n:29,ar:"الْعَدْلُ",tr:"Al-ʿAdl",en:"The Just",deep:"Al-ʿAdl — The Just. Al-ʿAdl — The Just. Reflect on how this Name corrects the heart: Never wrongs anyone. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Be fair in one small dealing today.",live:"Respond to Al-ʿAdl with one sincere action today — not slogans."},
{n:30,ar:"اللَّطِيفُ",tr:"Al-Laṭīf",en:"The Subtle",deep:"Al-Laṭīf — The Subtle. Al-Laṭīf — The Subtle. Reflect on how this Name corrects the heart: Kind in ways we do not see. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Look for one subtle mercy in your day.",live:"Respond to Al-Laṭīf with one sincere action today — not slogans."},
{n:31,ar:"الْخَبِيرُ",tr:"Al-Khabīr",en:"The All-Aware",deep:"Al-Khabīr — The All-Aware. Al-Khabīr — The All-Aware. Reflect on how this Name corrects the heart: Aware of inner and outer realities. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Align one private intention with your public face.",live:"Respond to Al-Khabīr with one sincere action today — not slogans."},
{n:32,ar:"الْحَلِيمُ",tr:"Al-Ḥalīm",en:"The Forbearing",deep:"Al-Ḥalīm — The Forbearing. Al-Ḥalīm — The Forbearing. Reflect on how this Name corrects the heart: Does not rush to punish. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Respond to one irritation with ḥilm.",live:"Respond to Al-Ḥalīm with one sincere action today — not slogans."},
{n:33,ar:"الْعَظِيمُ",tr:"Al-ʿAẓīm",en:"The Magnificent",deep:"Al-ʿAẓīm — The Magnificent. Al-ʿAẓīm — The Magnificent. Reflect on how this Name corrects the heart: Beyond all measure. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Say Subḥānallāh once with the greatness of Allah in mind.",live:"Respond to Al-ʿAẓīm with one sincere action today — not slogans."},
{n:34,ar:"الْغَفُورُ",tr:"Al-Ghafūr",en:"The Oft-Forgiving",deep:"Al-Ghafūr — The Oft-Forgiving. Al-Ghafūr — The Oft-Forgiving. Reflect on how this Name corrects the heart: Forgives much. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Seek forgiveness, then forgive one small slight.",live:"Respond to Al-Ghafūr with one sincere action today — not slogans."},
{n:35,ar:"الشَّكُورُ",tr:"Ash-Shakūr",en:"The Appreciative",deep:"Ash-Shakūr — The Appreciative. Ash-Shakūr — The Appreciative. Reflect on how this Name corrects the heart: Rewards little with much. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Thank someone who helped you recently.",live:"Respond to Ash-Shakūr with one sincere action today — not slogans."},
{n:36,ar:"الْعَلِيُّ",tr:"Al-ʿAliyy",en:"The Most High",deep:"Al-ʿAliyy — The Most High. Al-ʿAliyy — The Most High. Reflect on how this Name corrects the heart: Above every limitation. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Raise your hands once in humble duʿāʾ.",live:"Respond to Al-ʿAliyy with one sincere action today — not slogans."},
{n:37,ar:"الْكَبِيرُ",tr:"Al-Kabīr",en:"The Most Great",deep:"Al-Kabīr — The Most Great. Al-Kabīr — The Most Great. Reflect on how this Name corrects the heart: Greater than all we magnify. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Say Allāhu akbar with meaning, not habit only.",live:"Respond to Al-Kabīr with one sincere action today — not slogans."},
{n:38,ar:"الْحَفِيظُ",tr:"Al-Ḥafīẓ",en:"The Preserver",deep:"Al-Ḥafīẓ — The Preserver. Al-Ḥafīẓ — The Preserver. Reflect on how this Name corrects the heart: Guards and preserves. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Guard one trust (word, secret, or duty).",live:"Respond to Al-Ḥafīẓ with one sincere action today — not slogans."},
{n:39,ar:"الْمُقِيتُ",tr:"Al-Muqīt",en:"The Sustainer",deep:"Al-Muqīt — The Sustainer. Al-Muqīt — The Sustainer. Reflect on how this Name corrects the heart: Gives each creation what it needs. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Share one meal portion or feed someone.",live:"Respond to Al-Muqīt with one sincere action today — not slogans."},
{n:40,ar:"الْحَسِيبُ",tr:"Al-Ḥasīb",en:"The Reckoner",deep:"Al-Ḥasīb — The Reckoner. Al-Ḥasīb — The Reckoner. Reflect on how this Name corrects the heart: Sufficient as accountant of deeds. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Review one day’s deeds before sleep.",live:"Respond to Al-Ḥasīb with one sincere action today — not slogans."},
{n:41,ar:"الْجَلِيلُ",tr:"Al-Jalīl",en:"The Majestic",deep:"Al-Jalīl — The Majestic. Al-Jalīl — The Majestic. Reflect on how this Name corrects the heart: Majesty that awes the heart. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Sit a moment in quiet before ṣalāh.",live:"Respond to Al-Jalīl with one sincere action today — not slogans."},
{n:42,ar:"الْكَرِيمُ",tr:"Al-Karīm",en:"The Generous",deep:"Al-Karīm — The Generous. Al-Karīm — The Generous. Reflect on how this Name corrects the heart: Generosity without limit. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Give more than the minimum once today.",live:"Respond to Al-Karīm with one sincere action today — not slogans."},
{n:43,ar:"الرَّقِيبُ",tr:"Ar-Raqīb",en:"The Watchful",deep:"Ar-Raqīb — The Watchful. Ar-Raqīb — The Watchful. Reflect on how this Name corrects the heart: Watches every moment. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Remember you are seen in one private choice.",live:"Respond to Ar-Raqīb with one sincere action today — not slogans."},
{n:44,ar:"الْمُجِيبُ",tr:"Al-Mujīb",en:"The Responsive",deep:"Al-Mujīb — The Responsive. Al-Mujīb — The Responsive. Reflect on how this Name corrects the heart: Answers the caller. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Call on Allah by name in one focused duʿāʾ.",live:"Respond to Al-Mujīb with one sincere action today — not slogans."},
{n:45,ar:"الْوَاسِعُ",tr:"Al-Wāsiʿ",en:"The Vast",deep:"Al-Wāsiʿ — The Vast. Al-Wāsiʿ — The Vast. Reflect on how this Name corrects the heart: Mercy and knowledge without shore. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Do not restrict Allah’s mercy in your thoughts of others.",live:"Respond to Al-Wāsiʿ with one sincere action today — not slogans."},
{n:46,ar:"الْحَكِيمُ",tr:"Al-Ḥakīm",en:"The Wise",deep:"Al-Ḥakīm — The Wise. Al-Ḥakīm — The Wise. Reflect on how this Name corrects the heart: Wisdom in every decree. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask for ḥikmah before one decision.",live:"Respond to Al-Ḥakīm with one sincere action today — not slogans."},
{n:47,ar:"الْوَدُودُ",tr:"Al-Wadūd",en:"The Loving",deep:"Al-Wadūd — The Loving. Al-Wadūd — The Loving. Reflect on how this Name corrects the heart: Gives and receives love. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Do one quiet act of love for family for Allah’s sake.",live:"Respond to Al-Wadūd with one sincere action today — not slogans."},
{n:48,ar:"الْمَجِيدُ",tr:"Al-Majīd",en:"The Glorious",deep:"Al-Majīd — The Glorious. Al-Majīd — The Glorious. Reflect on how this Name corrects the heart: Glory with nobility. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Send ṣalāh on the Prophet ﷺ once with presence.",live:"Respond to Al-Majīd with one sincere action today — not slogans."},
{n:49,ar:"الْبَاعِثُ",tr:"Al-Bāʿith",en:"The Resurrector",deep:"Al-Bāʿith — The Resurrector. Al-Bāʿith — The Resurrector. Reflect on how this Name corrects the heart: Raises the dead and the heedless. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Wake for one prayer you usually delay.",live:"Respond to Al-Bāʿith with one sincere action today — not slogans."},
{n:50,ar:"الشَّهِيدُ",tr:"Ash-Shahīd",en:"The Witness",deep:"Ash-Shahīd — The Witness. Ash-Shahīd — The Witness. Reflect on how this Name corrects the heart: Witness to all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Avoid one false statement.",live:"Respond to Ash-Shahīd with one sincere action today — not slogans."},
{n:51,ar:"الْحَقُّ",tr:"Al-Ḥaqq",en:"The Truth",deep:"Al-Ḥaqq — The Truth. Al-Ḥaqq — The Truth. Reflect on how this Name corrects the heart: Reality itself. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Choose one true word over a convenient soft lie.",live:"Respond to Al-Ḥaqq with one sincere action today — not slogans."},
{n:52,ar:"الْوَكِيلُ",tr:"Al-Wakīl",en:"The Trustee",deep:"Al-Wakīl — The Trustee. Al-Wakīl — The Trustee. Reflect on how this Name corrects the heart: The best to rely upon. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"After effort, leave one outcome to Allah.",live:"Respond to Al-Wakīl with one sincere action today — not slogans."},
{n:53,ar:"الْقَوِيُّ",tr:"Al-Qawiyy",en:"The Strong",deep:"Al-Qawiyy — The Strong. Al-Qawiyy — The Strong. Reflect on how this Name corrects the heart: Strength without weakness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Use strength to help, not to harm.",live:"Respond to Al-Qawiyy with one sincere action today — not slogans."},
{n:54,ar:"الْمَتِينُ",tr:"Al-Matīn",en:"The Firm",deep:"Al-Matīn — The Firm. Al-Matīn — The Firm. Reflect on how this Name corrects the heart: Firmness that does not fatigue. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Stay consistent on one small daily deed.",live:"Respond to Al-Matīn with one sincere action today — not slogans."},
{n:55,ar:"الْوَلِيُّ",tr:"Al-Waliyy",en:"The Protecting Friend",deep:"Al-Waliyy — The Protecting Friend. Al-Waliyy — The Protecting Friend. Reflect on how this Name corrects the heart: Near ally of the believers. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Seek friendship that helps you toward Allah.",live:"Respond to Al-Waliyy with one sincere action today — not slogans."},
{n:56,ar:"الْحَمِيدُ",tr:"Al-Ḥamīd",en:"The Praiseworthy",deep:"Al-Ḥamīd — The Praiseworthy. Al-Ḥamīd — The Praiseworthy. Reflect on how this Name corrects the heart: Worthy of all praise. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Say al-ḥamdu lillāh for one specific blessing.",live:"Respond to Al-Ḥamīd with one sincere action today — not slogans."},
{n:57,ar:"الْمُحْصِي",tr:"Al-Muḥṣī",en:"The Counter",deep:"Al-Muḥṣī — The Counter. Al-Muḥṣī — The Counter. Reflect on how this Name corrects the heart: Counts every deed. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Do not belittle a small good or small sin.",live:"Respond to Al-Muḥṣī with one sincere action today — not slogans."},
{n:58,ar:"الْمُبْدِئُ",tr:"Al-Mubdiʾ",en:"The Initiator",deep:"Al-Mubdiʾ — The Initiator. Al-Mubdiʾ — The Initiator. Reflect on how this Name corrects the heart: Begins creation. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Start one good habit today, even tiny.",live:"Respond to Al-Mubdiʾ with one sincere action today — not slogans."},
{n:59,ar:"الْمُعِيدُ",tr:"Al-Muʿīd",en:"The Restorer",deep:"Al-Muʿīd — The Restorer. Al-Muʿīd — The Restorer. Reflect on how this Name corrects the heart: Brings back after end. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Return to a good deed you dropped.",live:"Respond to Al-Muʿīd with one sincere action today — not slogans."},
{n:60,ar:"الْمُحْيِي",tr:"Al-Muḥyī",en:"The Giver of Life",deep:"Al-Muḥyī — The Giver of Life. Al-Muḥyī — The Giver of Life. Reflect on how this Name corrects the heart: Gives life to bodies and hearts. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Revive one sunnah smile or kindness.",live:"Respond to Al-Muḥyī with one sincere action today — not slogans."},
{n:61,ar:"الْمُمِيتُ",tr:"Al-Mumīt",en:"The Taker of Life",deep:"Al-Mumīt — The Taker of Life. Al-Mumīt — The Taker of Life. Reflect on how this Name corrects the heart: Death is by His leave. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Remember death once; tidy one worldly excess.",live:"Respond to Al-Mumīt with one sincere action today — not slogans."},
{n:62,ar:"الْحَيُّ",tr:"Al-Ḥayy",en:"The Ever-Living",deep:"Al-Ḥayy — The Ever-Living. Al-Ḥayy — The Ever-Living. Reflect on how this Name corrects the heart: Never dies. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Call on Al-Ḥayy when you feel weak.",live:"Respond to Al-Ḥayy with one sincere action today — not slogans."},
{n:63,ar:"الْقَيُّومُ",tr:"Al-Qayyūm",en:"The Self-Subsisting",deep:"Al-Qayyūm — The Self-Subsisting. Al-Qayyūm — The Self-Subsisting. Reflect on how this Name corrects the heart: Upholds all existence. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Stand in prayer with reliance, not self-power.",live:"Respond to Al-Qayyūm with one sincere action today — not slogans."},
{n:64,ar:"الْوَاجِدُ",tr:"Al-Wājid",en:"The Finder",deep:"Al-Wājid — The Finder. Al-Wājid — The Finder. Reflect on how this Name corrects the heart: Finds and is never lacking. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Trust Allah finds a way in one tight matter.",live:"Respond to Al-Wājid with one sincere action today — not slogans."},
{n:65,ar:"الْمَاجِدُ",tr:"Al-Mājid",en:"The Noble",deep:"Al-Mājid — The Noble. Al-Mājid — The Noble. Reflect on how this Name corrects the heart: Nobility and glory. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Choose noble speech in one tense moment.",live:"Respond to Al-Mājid with one sincere action today — not slogans."},
{n:66,ar:"الْوَاحِدُ",tr:"Al-Wāḥid",en:"The One",deep:"Al-Wāḥid — The One. Al-Wāḥid — The One. Reflect on how this Name corrects the heart: One without partner. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Renew tawḥīd: no one shares His rights.",live:"Respond to Al-Wāḥid with one sincere action today — not slogans."},
{n:67,ar:"الْأَحَدُ",tr:"Al-Aḥad",en:"The Unique",deep:"Al-Aḥad — The Unique. Al-Aḥad — The Unique. Reflect on how this Name corrects the heart: Absolutely unique. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Recite or recall Sūrah al-Ikhlāṣ once.",live:"Respond to Al-Aḥad with one sincere action today — not slogans."},
{n:68,ar:"الصَّمَدُ",tr:"Aṣ-Ṣamad",en:"The Eternal Refuge",deep:"Aṣ-Ṣamad — The Eternal Refuge. Aṣ-Ṣamad — The Eternal Refuge. Reflect on how this Name corrects the heart: All turn to Him; He needs none. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Take one need only to Allah first.",live:"Respond to Aṣ-Ṣamad with one sincere action today — not slogans."},
{n:69,ar:"الْقَادِرُ",tr:"Al-Qādir",en:"The Able",deep:"Al-Qādir — The Able. Al-Qādir — The Able. Reflect on how this Name corrects the heart: Able over all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask Allah for capacity you lack.",live:"Respond to Al-Qādir with one sincere action today — not slogans."},
{n:70,ar:"الْمُقْتَدِرُ",tr:"Al-Muqtadir",en:"The Powerful",deep:"Al-Muqtadir — The Powerful. Al-Muqtadir — The Powerful. Reflect on how this Name corrects the heart: Power in perfect measure. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Stop one anxious spiral with tawakkul.",live:"Respond to Al-Muqtadir with one sincere action today — not slogans."},
{n:71,ar:"الْمُقَدِّمُ",tr:"Al-Muqaddim",en:"The Advancer",deep:"Al-Muqaddim — The Advancer. Al-Muqaddim — The Advancer. Reflect on how this Name corrects the heart: Brings forward whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Advance one delayed good deed.",live:"Respond to Al-Muqaddim with one sincere action today — not slogans."},
{n:72,ar:"الْمُؤَخِّرُ",tr:"Al-Muʾakhkhir",en:"The Delayer",deep:"Al-Muʾakhkhir — The Delayer. Al-Muʾakhkhir — The Delayer. Reflect on how this Name corrects the heart: Delays with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Accept one divine delay gracefully.",live:"Respond to Al-Muʾakhkhir with one sincere action today — not slogans."},
{n:73,ar:"الْأَوَّلُ",tr:"Al-Awwal",en:"The First",deep:"Al-Awwal — The First. Al-Awwal — The First. Reflect on how this Name corrects the heart: Before all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Begin the day with dhikr before the phone.",live:"Respond to Al-Awwal with one sincere action today — not slogans."},
{n:74,ar:"الْآخِرُ",tr:"Al-Ākhir",en:"The Last",deep:"Al-Ākhir — The Last. Al-Ākhir — The Last. Reflect on how this Name corrects the heart: After all things. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"End the day with istighfār.",live:"Respond to Al-Ākhir with one sincere action today — not slogans."},
{n:75,ar:"الظَّاهِرُ",tr:"Aẓ-Ẓāhir",en:"The Manifest",deep:"Aẓ-Ẓāhir — The Manifest. Aẓ-Ẓāhir — The Manifest. Reflect on how this Name corrects the heart: Evident through signs. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Spot one sign of Allah in nature or order.",live:"Respond to Aẓ-Ẓāhir with one sincere action today — not slogans."},
{n:76,ar:"الْبَاطِنُ",tr:"Al-Bāṭin",en:"The Hidden",deep:"Al-Bāṭin — The Hidden. Al-Bāṭin — The Hidden. Reflect on how this Name corrects the heart: Hidden yet nearer than we know. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Make one silent dhikr in the heart.",live:"Respond to Al-Bāṭin with one sincere action today — not slogans."},
{n:77,ar:"الْوَالِي",tr:"Al-Wālī",en:"The Governor",deep:"Al-Wālī — The Governor. Al-Wālī — The Governor. Reflect on how this Name corrects the heart: Takes charge of affairs. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Hand one confusing affair to His management.",live:"Respond to Al-Wālī with one sincere action today — not slogans."},
{n:78,ar:"الْمُتَعَالِي",tr:"Al-Mutaʿālī",en:"The Most Exalted",deep:"Al-Mutaʿālī — The Most Exalted. Al-Mutaʿālī — The Most Exalted. Reflect on how this Name corrects the heart: Exalted above every deficiency. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Avoid one joke that cheapens the sacred.",live:"Respond to Al-Mutaʿālī with one sincere action today — not slogans."},
{n:79,ar:"الْبَرُّ",tr:"Al-Barr",en:"The Kind",deep:"Al-Barr — The Kind. Al-Barr — The Kind. Reflect on how this Name corrects the heart: Vast kindness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Do one kind act for parents or elders.",live:"Respond to Al-Barr with one sincere action today — not slogans."},
{n:80,ar:"التَّوَّابُ",tr:"At-Tawwāb",en:"The Accepter of Repentance",deep:"At-Tawwāb — The Accepter of Repentance. At-Tawwāb — The Accepter of Repentance. Reflect on how this Name corrects the heart: Turns to the one who turns. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Make tawbah for one specific fault.",live:"Respond to At-Tawwāb with one sincere action today — not slogans."},
{n:81,ar:"الْمُنْتَقِمُ",tr:"Al-Muntaqim",en:"The Avenger",deep:"Al-Muntaqim — The Avenger. Al-Muntaqim — The Avenger. Reflect on how this Name corrects the heart: Justice against oppression. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Do not take personal revenge; leave injustice to Allah.",live:"Respond to Al-Muntaqim with one sincere action today — not slogans."},
{n:82,ar:"الْعَفُوُّ",tr:"Al-ʿAfuww",en:"The Pardoner",deep:"Al-ʿAfuww — The Pardoner. Al-ʿAfuww — The Pardoner. Reflect on how this Name corrects the heart: Effaces sins. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask for ʿafw and pardon someone.",live:"Respond to Al-ʿAfuww with one sincere action today — not slogans."},
{n:83,ar:"الرَّؤُوفُ",tr:"Ar-Raʾūf",en:"The Compassionate",deep:"Ar-Raʾūf — The Compassionate. Ar-Raʾūf — The Compassionate. Reflect on how this Name corrects the heart: Gentle pity and care. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Speak gently to someone stressed.",live:"Respond to Ar-Raʾūf with one sincere action today — not slogans."},
{n:84,ar:"مَالِكُ الْمُلْكِ",tr:"Mālik-ul-Mulk",en:"Master of Dominion",deep:"Mālik-ul-Mulk — Master of Dominion. Mālik-ul-Mulk — Master of Dominion. Reflect on how this Name corrects the heart: Owns all sovereignty. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Remember status is a trust, not a throne.",live:"Respond to Mālik-ul-Mulk with one sincere action today — not slogans."},
{n:85,ar:"ذُو الْجَلَالِ وَالْإِكْرَامِ",tr:"Dhūl-Jalāli wal-Ikrām",en:"Lord of Majesty and Honour",deep:"Dhūl-Jalāli wal-Ikrām — Lord of Majesty and Honour. Dhūl-Jalāli wal-Ikrām — Lord of Majesty and Honour. Reflect on how this Name corrects the heart: Majesty and generosity together. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Combine awe and hope in one duʿāʾ.",live:"Respond to Dhūl-Jalāli wal-Ikrām with one sincere action today — not slogans."},
{n:86,ar:"الْمُقْسِطُ",tr:"Al-Muqsiṭ",en:"The Equitable",deep:"Al-Muqsiṭ — The Equitable. Al-Muqsiṭ — The Equitable. Reflect on how this Name corrects the heart: Establishes fairness. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Be equitable between two people you influence.",live:"Respond to Al-Muqsiṭ with one sincere action today — not slogans."},
{n:87,ar:"الْجَامِعُ",tr:"Al-Jāmiʿ",en:"The Gatherer",deep:"Al-Jāmiʿ — The Gatherer. Al-Jāmiʿ — The Gatherer. Reflect on how this Name corrects the heart: Gathers creation for the meeting. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Reconcile one small rift if you can.",live:"Respond to Al-Jāmiʿ with one sincere action today — not slogans."},
{n:88,ar:"الْغَنِيُّ",tr:"Al-Ghaniyy",en:"The Self-Sufficient",deep:"Al-Ghaniyy — The Self-Sufficient. Al-Ghaniyy — The Self-Sufficient. Reflect on how this Name corrects the heart: Needs no one. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask without demanding; He is free of need.",live:"Respond to Al-Ghaniyy with one sincere action today — not slogans."},
{n:89,ar:"الْمُغْنِي",tr:"Al-Mughnī",en:"The Enricher",deep:"Al-Mughnī — The Enricher. Al-Mughnī — The Enricher. Reflect on how this Name corrects the heart: Enriches hearts and hands. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Seek richness of contentment, not only wealth.",live:"Respond to Al-Mughnī with one sincere action today — not slogans."},
{n:90,ar:"الْمَانِعُ",tr:"Al-Māniʿ",en:"The Preventer",deep:"Al-Māniʿ — The Preventer. Al-Māniʿ — The Preventer. Reflect on how this Name corrects the heart: Prevents harm with wisdom. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Thank Allah for a harm that did not reach you.",live:"Respond to Al-Māniʿ with one sincere action today — not slogans."},
{n:91,ar:"الضَّارُّ",tr:"Aḍ-Ḍārr",en:"The Distresser",deep:"Aḍ-Ḍārr — The Distresser. Aḍ-Ḍārr — The Distresser. Reflect on how this Name corrects the heart: Harm occurs only by His leave. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"When hurt, ask: what patience is being taught?",live:"Respond to Aḍ-Ḍārr with one sincere action today — not slogans."},
{n:92,ar:"النَّافِعُ",tr:"An-Nāfiʿ",en:"The Benefactor",deep:"An-Nāfiʿ — The Benefactor. An-Nāfiʿ — The Benefactor. Reflect on how this Name corrects the heart: Benefit comes from Him. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Seek beneficial knowledge or help once.",live:"Respond to An-Nāfiʿ with one sincere action today — not slogans."},
{n:93,ar:"النُّورُ",tr:"An-Nūr",en:"The Light",deep:"An-Nūr — The Light. An-Nūr — The Light. Reflect on how this Name corrects the heart: Light of the heavens and earth. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Light one path: share one useful reminder gently.",live:"Respond to An-Nūr with one sincere action today — not slogans."},
{n:94,ar:"الْهَادِي",tr:"Al-Hādī",en:"The Guide",deep:"Al-Hādī — The Guide. Al-Hādī — The Guide. Reflect on how this Name corrects the heart: Guides whom He wills. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask for hidāyah before one choice.",live:"Respond to Al-Hādī with one sincere action today — not slogans."},
{n:95,ar:"الْبَدِيعُ",tr:"Al-Badīʿ",en:"The Incomparable Originator",deep:"Al-Badīʿ — The Incomparable Originator. Al-Badīʿ — The Incomparable Originator. Reflect on how this Name corrects the heart: Originates without model. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Marvel at one unique design in creation.",live:"Respond to Al-Badīʿ with one sincere action today — not slogans."},
{n:96,ar:"الْبَاقِي",tr:"Al-Bāqī",en:"The Everlasting",deep:"Al-Bāqī — The Everlasting. Al-Bāqī — The Everlasting. Reflect on how this Name corrects the heart: Remains when all else passes. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Invest one deed for what remains after you.",live:"Respond to Al-Bāqī with one sincere action today — not slogans."},
{n:97,ar:"الْوَارِثُ",tr:"Al-Wārith",en:"The Inheritor",deep:"Al-Wārith — The Inheritor. Al-Wārith — The Inheritor. Reflect on how this Name corrects the heart: Inherits the earth after all. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Hold property lightly; it returns to Allah.",live:"Respond to Al-Wārith with one sincere action today — not slogans."},
{n:98,ar:"الرَّشِيدُ",tr:"Ar-Rashīd",en:"The Guide to Rightness",deep:"Ar-Rashīd — The Guide to Rightness. Ar-Rashīd — The Guide to Rightness. Reflect on how this Name corrects the heart: Guides to mature right conduct. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Ask for rushd in one relationship decision.",live:"Respond to Ar-Rashīd with one sincere action today — not slogans."},
{n:99,ar:"الصَّبُورُ",tr:"Aṣ-Ṣabūr",en:"The Patient",deep:"Aṣ-Ṣabūr — The Patient. Aṣ-Ṣabūr — The Patient. Reflect on how this Name corrects the heart: Patience without haste in injustice. Live it with one sincere deed, not slogans. Educational reflection only — not a fatwa. Educational reflection only — not a fatwa.",deed:"Meet one frustration with ṣabr, not complaint.",live:"Respond to Aṣ-Ṣabūr with one sincere action today — not slogans."}
  ];

  /* Extra depth overlays by n — original educational wording */
  var EXTRA = {
    1: {
      root: "r-ḥ-m (mercy / womb)",
      pair: "Ar-Raḥmān and Ar-Raḥīm open the Qurʾān together. Scholars distinguish wide mercy that reaches creation from near mercy for those who turn to Him. Educational note only — not a fatwa.",
      ayat: [
        { ref: "Al-Fātiḥah 1:3", ar: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", en: "The Entirely Merciful, the Especially Merciful", url: "https://quran.com/1/3" },
        { ref: "Ṭā-Hā 20:5", ar: "ٱلرَّحْمَٰنُ عَلَى ٱلْعَرْشِ ٱسْتَوَىٰ", en: "The Most Merciful [who is] above the Throne established", url: "https://quran.com/20/5" },
        { ref: "Ar-Raḥmān 55:1", ar: "ٱلرَّحْمَٰنُ", en: "The Most Merciful", url: "https://quran.com/55/1" }
      ],
      faq: [
        { q: "What does Ar-Raḥmān mean?", a: "It points to Allah’s vast mercy. Like other Beautiful Names, it describes an attribute of Allah — not a human title we claim." },
        { q: "How do I call upon Allah with this Name?", a: "Address Him with Ya Raḥmān in duʿāʾ, asking for mercy that reforms the heart and softens dealings with people — educational adab, not a fixed formula ruling." },
        { q: "Is this Name in the Qurʾān?", a: "Yes. Study the verses linked below on Quran.com. Educational only — verify with the Arabic text." }
      ]
    },
    2: {
      root: "r-ḥ-m",
      pair: "Paired with Ar-Raḥmān in the basmalah — near, responsive mercy for those who return.",
      ayat: [
        { ref: "Al-Fātiḥah 1:3", ar: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", en: "The Entirely Merciful, the Especially Merciful", url: "https://quran.com/1/3" },
        { ref: "Al-Baqarah 2:163", ar: "وَإِلَٰهُكُمْ إِلَٰهٌ وَٰحِدٌ", en: "And your god is one God…", url: "https://quran.com/2/163" }
      ],
      faq: [
        { q: "How is Ar-Raḥīm distinct?", a: "Many teachers describe it as mercy that is close and special for the believers who turn back — educational summary, not a fatwa." }
      ]
    },
    3: {
      ayat: [{ ref: "An-Nās 114:2", ar: "مَلِكِ ٱلنَّاسِ", en: "The King of mankind", url: "https://quran.com/114/2" }],
      faq: [{ q: "What does Al-Malik teach?", a: "Kingship belongs to Allah. Soften the need to control outcomes you were never given." }]
    }
  };

  function idx() {
    try {
      var n = parseInt(localStorage.getItem(KEY) || "0", 10);
      if (isNaN(n) || n < 0) n = 0;
      return n % BANK.length;
    } catch (e) {
      return 0;
    }
  }
  function save(i) {
    try {
      localStorage.setItem(KEY, String(i % BANK.length));
    } catch (e) {}
  }

  function ensureStructure() {
    var root = d.getElementById("rp-names");
    if (!root) return null;
    if (!d.getElementById("rp-name-root")) {
      var deep = d.getElementById("rp-name-deep");
      if (deep && deep.parentNode) {
        var rootNote = d.createElement("p");
        rootNote.id = "rp-name-root";
        rootNote.className = "asma-note-list";
        rootNote.style.marginTop = "0.35rem";
        deep.parentNode.appendChild(rootNote);
      }
    }
    if (!d.getElementById("rp-name-pair")) {
      var live = d.querySelector(".asma-live") || d.getElementById("rp-name-live");
      var pair = d.createElement("div");
      pair.className = "asma-section";
      pair.id = "rp-name-pair-wrap";
      pair.innerHTML =
        '<span class="asma-section-label">Paired understanding</span><p id="rp-name-pair" style="margin:0"></p>';
      if (live && live.parentNode) live.parentNode.insertBefore(pair, live);
      else root.appendChild(pair);
    }
    if (!d.getElementById("rp-name-ayat")) {
      var box = d.createElement("div");
      box.className = "asma-section";
      box.innerHTML =
        '<span class="asma-section-label">In the Qurʾān</span><div class="asma-ayat" id="rp-name-ayat"></div>';
      var deed = d.getElementById("rp-name-deed");
      if (deed && deed.parentNode) deed.parentNode.insertBefore(box, deed);
      else root.appendChild(box);
    }
    if (!d.getElementById("rp-name-faq")) {
      var faq = d.createElement("div");
      faq.className = "asma-section asma-faq";
      faq.innerHTML =
        '<span class="asma-section-label">Questions about this Name</span><div id="rp-name-faq"></div>';
      var links = d.getElementById("rp-name-links");
      if (links && links.parentNode) links.parentNode.insertBefore(faq, links);
      else root.appendChild(faq);
    }
    if (!d.getElementById("rp-name-media")) {
      var media = d.createElement("div");
      media.className = "asma-media asma-media-isolate"; media.style.contain = "layout style";
      media.id = "rp-name-media";
      media.innerHTML =
        '<span class="asma-section-label">Study · lecture embeds</span>' +
        '<label for="asma-media-select">Choose a series (plays in-card · educational only)</label>' +
        '<select id="asma-media-select">' +
        '<option value="">— Select to load —</option>' +
        '<option value="list:PLQ02IYL5pmhH0KWBrGxxR-lCCwlTFIVbm">Yaqeen · Allah’s Names (Dr. Omar Suleiman)</option>' +
        '<option value="video:DKMW5YcjsDs">Yaqeen · Ep. 1 — How Merciful is Allah to Me?</option>' +
        '<option value="video:Lcv5vA_5Cn4">Mufti Menk · Learn the 99 Names of Allah</option>' +
        '<option value="list:PLzd7j-uV0vwF4pHh3-o8t7LYrSRAnJ9N3">99 Names of Allah (playlist)</option>' +
        '</select>' +
        '<div class="asma-media-frame" id="asma-media-frame" hidden></div>' +
        '<p class="asma-media-note">Same streams as Companion Reality lectures · verify with Qurʾān &amp; Sunnah · <a class="asma-ext" href="https://yaqeeninstitute.org" target="_blank" rel="noopener noreferrer">Yaqeen</a> · educational only — not a fatwa.</p>';
      var near = d.getElementById("rp-name-nearby");
      var row = root.querySelector(".rp-row");
      if (near && near.parentNode) near.parentNode.insertBefore(media, near);
      else if (row && row.parentNode) row.parentNode.insertBefore(media, row);
      else root.appendChild(media);
      var sel = d.getElementById("asma-media-select");
      if (sel && !sel.__asmaMediaBound) {
        sel.__asmaMediaBound = true;
        var quietEvt = function (ev) {
          try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (e) {}
        };
        ["pointerdown", "mousedown", "touchstart", "click", "focus"].forEach(function (type) {
          sel.addEventListener(type, quietEvt, true);
        });
        sel.addEventListener("change", function (ev) {
          quietEvt(ev);
          try {
            w.__ASMA_MEDIA_LOADING__ = true;
            if (w.ClarityAsmaDeep && w.ClarityAsmaDeep.loadMedia) w.ClarityAsmaDeep.loadMedia(sel.value);
          } catch (em) {}
          setTimeout(function () { w.__ASMA_MEDIA_LOADING__ = false; }, 800);
        });
      }
    }
    if (!d.getElementById("rp-name-nearby")) {
      var nb = d.createElement("div");
      nb.className = "asma-section";
      nb.innerHTML =
        '<span class="asma-section-label">Nearby in the list</span><div class="asma-nearby" id="rp-name-nearby"></div>' +
        '<p class="asma-note-list">The well-known count of ninety-nine is reported in Ṣaḥīḥ collections; specific order is a scholarly arrangement for study — educational only, not a revealed closed roster.</p>';
      var row = root.querySelector(".rp-row");
      if (row && row.parentNode) row.parentNode.insertBefore(nb, row);
      else root.appendChild(nb);
    }
    return root;
  }

  function set(id, text) {
    var el = d.getElementById(id);
    if (el) el.textContent = text || "";
  }

  function paint(i) {
    if (!BANK.length) return;
    if (w.__ASMA_PAINTING__) return;
    w.__ASMA_PAINTING__ = true;
    try {

    i = ((i % BANK.length) + BANK.length) % BANK.length;
    save(i);
    ensureStructure();
    try {
      var selKeep = d.getElementById("asma-media-select");
      if (selKeep && w.__ASMA_MEDIA_VAL__) selKeep.value = w.__ASMA_MEDIA_VAL__;
    } catch (ePres) {}
    var item = BANK[i];
    var extra = EXTRA[item.n] || {};
    set("rp-name-num", String(item.n).padStart(2, "0") + " / 99");
    set("rp-name-ar", item.ar);
    set("rp-name-en", item.tr);
    set("rp-name-mean", item.en);
    set("rp-name-meta-ar", item.ar);
    set("rp-name-meta-tr", item.tr);
    set("rp-name-meta-pos", "Name " + item.n + " of 99");
    set("rp-name-deep", item.deep || "");
    set("rp-name-live", item.live || "");
    var deed = d.getElementById("rp-name-deed");
    if (deed) {
      deed.innerHTML =
        "<strong>One way to act — not a ruling:</strong> " +
        (item.deed || "Remember Allah sincerely once right now.");
    }
    set("rp-name-root", extra.root ? "Root note (study): " + extra.root : "");
    set("rp-name-pair", extra.pair || "");
    var pairWrap = d.getElementById("rp-name-pair-wrap");
    if (pairWrap) pairWrap.style.display = extra.pair ? "" : "none";

    var ayatBox = d.getElementById("rp-name-ayat");
    if (ayatBox) {
      var ayat = extra.ayat || [];
      if (!ayat.length) {
        ayatBox.innerHTML =
          '<p class="asma-note-list">Open Qurʾān 7:180 and 59:22–24 to study how Allah teaches His Names. Verify Arabic on Quran.com — educational only.</p>';
      } else {
        ayatBox.innerHTML = ayat
          .map(function (a) {
            return (
              '<div class="asma-ayat-card">' +
              '<p class="ay-ar" lang="ar" dir="rtl">' +
              (a.ar || "") +
              "</p>" +
              '<p class="ay-en">' +
              (a.en || "") +
              "</p>" +
              '<div class="ay-ref"><span>' +
              (a.ref || "") +
              '</span><a href="' +
              (a.url || "https://quran.com") +
              '" target="_blank" rel="noopener noreferrer">Read āyah →</a></div></div>'
            );
          })
          .join("");
      }
    }

    var faqBox = d.getElementById("rp-name-faq");
    if (faqBox) {
      var faq = extra.faq || [
        {
          q: "How should I approach this Name?",
          a: "Learn the meaning, remember Allah with humility, and take one small deed that matches the attribute — without claiming the Name for yourself."
        },
        {
          q: "Is this a fatwa?",
          a: "No. Companion is educational only. For rulings, ask a qualified local teacher."
        }
      ];
      /* CALM: delegated FAQ toggle — one listener for the section lifetime */
      if (!faqBox.__asmaFaqDelegated) {
        faqBox.__asmaFaqDelegated = true;
        faqBox.addEventListener(
          "click",
          function (ev) {
            var btn = ev.target && ev.target.closest ? ev.target.closest(".asma-faq-q") : null;
            if (!btn || !faqBox.contains(btn)) return;
            try {
              ev.preventDefault();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              else ev.stopPropagation();
            } catch (e0) {}
            var item = btn.parentNode;
            var ans = item && item.querySelector(".asma-faq-a");
            var open = btn.getAttribute("aria-expanded") === "true";
            faqBox.querySelectorAll(".asma-faq-item").forEach(function (it) {
              var b = it.querySelector(".asma-faq-q");
              var a = it.querySelector(".asma-faq-a");
              if (b) b.setAttribute("aria-expanded", "false");
              if (a) {
                a.hidden = true;
                a.style.display = "none";
              }
              try { it.classList.remove("is-open"); } catch (e1) {}
            });
            if (!open && ans) {
              btn.setAttribute("aria-expanded", "true");
              ans.hidden = false;
              ans.style.display = "block";
              try { item.classList.add("is-open"); } catch (e2) {}
            }
          },
          true
        );
      }
      var items = faqBox.querySelectorAll(".asma-faq-item");
      if (items.length === faq.length) {
        faq.forEach(function (f, fi) {
          var qEl = items[fi].querySelector(".asma-faq-q");
          var aEl = items[fi].querySelector(".asma-faq-a");
          if (qEl) {
            qEl.textContent = f.q;
            qEl.setAttribute("aria-expanded", "false");
          }
          if (aEl) {
            aEl.textContent = f.a;
            aEl.hidden = true;
            aEl.style.display = "none";
          }
          try { items[fi].classList.remove("is-open"); } catch (e3) {}
        });
      } else {
        faqBox.innerHTML = faq
          .map(function (f, fi) {
            return (
              '<div class="asma-faq-item" data-faq-i="' +
              fi +
              '">' +
              '<button type="button" class="asma-faq-q" aria-expanded="false">' +
              f.q +
              "</button>" +
              '<div class="asma-faq-a" hidden>' +
              f.a +
              "</div></div>"
            );
          })
          .join("");
      }
    }

    var nb = d.getElementById("rp-name-nearby");
    if (nb) {
      var prev = BANK[(i - 1 + BANK.length) % BANK.length];
      var next = BANK[(i + 1) % BANK.length];
      var specs = [
        { label: prev.tr, to: String(i - 1) },
        { label: next.tr, to: String(i + 1) },
        { label: "Random", to: "rand" }
      ];
      /* CALM: one delegated listener — never rebind per paint */
      if (!nb.__asmaNearBound) {
        nb.__asmaNearBound = true;
        nb.addEventListener(
          "click",
          function (ev) {
            var b = ev.target && ev.target.closest ? ev.target.closest("button[data-asma-near]") : null;
            if (!b || !nb.contains(b)) return;
            try {
              ev.preventDefault();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              else ev.stopPropagation();
            } catch (e0) {}
            if (w.__ASMA_PAINTING__) return;
            var to = b.getAttribute("data-asma-to");
            if (to === "rand") paint(Math.floor(Math.random() * BANK.length));
            else paint(parseInt(to, 10) || 0);
          },
          true
        );
      }
      var buttons = nb.querySelectorAll("button[data-asma-near]");
      if (buttons.length === specs.length) {
        /* reuse nodes — only update labels/targets (no innerHTML wipe) */
        specs.forEach(function (x, xi) {
          buttons[xi].textContent = x.label;
          buttons[xi].setAttribute("data-asma-to", x.to);
        });
      } else {
        nb.textContent = "";
        specs.forEach(function (x) {
          var b = d.createElement("button");
          b.type = "button";
          b.setAttribute("data-asma-near", "1");
          b.setAttribute("data-asma-to", x.to);
          b.textContent = x.label;
          nb.appendChild(b);
        });
      }
    }

    var links = d.getElementById("rp-name-links");
    if (links) {
      links.className = "asma-sources asma-sources-hard";
      links.innerHTML =
        '<a class="asma-ext asma-pill" href="https://quran.com/7/180" target="_blank" rel="noopener noreferrer nofollow" title="Qurʾān 7:180 — call upon Allah by His Names">📖 Qurʾān 7:180</a>' +
        '<a class="asma-ext asma-pill" href="https://quran.com/59/22-24" target="_blank" rel="noopener noreferrer nofollow" title="Qurʾān 59:22–24 — Names in Al-Ḥashr">📖 Ḥashr 59:22–24</a>' +
        '<a class="asma-ext asma-pill" href="https://sunnah.com/search?q=names%20of%20Allah" target="_blank" rel="noopener noreferrer nofollow" title="Search ḥadīth on the Beautiful Names">✦ Sunnah · Names</a>' +
        '<a class="asma-ext asma-pill" href="https://falah.io/en/names-of-allah/" target="_blank" rel="noopener noreferrer nofollow" title="Falah.io — open study of the Names">✦ Falah · 99 Names</a>' +
        '<a class="asma-ext asma-pill" href="https://falah.io/en/names-of-allah/ar-rahman/" target="_blank" rel="noopener noreferrer nofollow" title="Falah deep page · Ar-Raḥmān">✦ Falah · Ar-Raḥmān</a>';
      links.querySelectorAll("a.asma-ext").forEach(function (a) {
        a.addEventListener("click", function (ev) {
          var href = a.getAttribute("href") || "";
          if (href.indexOf("https://") !== 0) {
            try { ev.preventDefault(); } catch (e1) {}
            return;
          }
          /* ensure new tab even if shell intercepts */
          try {
            ev.preventDefault();
            w.open(href, "_blank", "noopener,noreferrer");
          } catch (e2) {
            /* fall through to default */
          }
        });
      });
    }
    /* harden ayat Read links too */
    var ayatRoot = d.getElementById("rp-name-ayat");
    if (ayatRoot) {
      ayatRoot.querySelectorAll("a").forEach(function (a) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer nofollow");
        a.classList.add("asma-ext");
        a.addEventListener("click", function (ev) {
          var href = a.getAttribute("href") || "";
          if (href.indexOf("https://") !== 0) {
            try { ev.preventDefault(); } catch (e3) {}
            return;
          }
          try {
            ev.preventDefault();
            w.open(href, "_blank", "noopener,noreferrer");
          } catch (e4) {}
        });
      });
    }
    var st = d.getElementById("rp-name-status");
    if (st) st.textContent = "Studying " + item.tr + " · educational only";
    } finally {
      w.__ASMA_PAINTING__ = false;
    }
  }

  function bind() {
    function wire(sel, fn) {
      d.querySelectorAll(sel).forEach(function (b) {
        if (b.getAttribute("data-asma-bound") === "1") return;
        b.setAttribute("data-asma-bound", "1");
        b.addEventListener(
          "click",
          function (ev) {
            try {
              ev.preventDefault();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              else ev.stopPropagation();
            } catch (e) {}
            fn(ev);
          },
          true
        );
      });
    }
    wire("[data-rp='name-next']", function () { paint(idx() + 1); });
    wire("[data-rp='name-prev']", function () { paint(idx() - 1); });
    wire("[data-rp='name-rand']", function () { paint(Math.floor(Math.random() * BANK.length)); });
  }

  function boot() {
    if (!d.getElementById("rp-names")) return false;
    bind();
    paint(idx());
    return true;
  }

  function tryBoot() {
    if (w.__ASMA_MEDIA_LOADING__) return false;
    try {
      if (boot()) return true;
    } catch (e) {
      try { console.warn("[asma-shell]", e); } catch (e2) {}
    }
    return false;
  }

  
  function schedule() {
    tryBoot();
    setTimeout(tryBoot, 150);
  }
  function observe() { /* calm: no MutationObserver on #cs-mount */ }
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || ""); } catch (e) {}
    if (!t || t === "reminder") schedule();
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();

function loadMedia(val) {
    var frame = d.getElementById("asma-media-frame");
    if (!frame) return;
    val = String(val || "");
    if (!val) {
      frame.hidden = true;
      try {
        var old = frame.querySelector("iframe");
        if (old) old.src = "about:blank";
      } catch (e0) {}
      frame.innerHTML = "";
      frame.setAttribute("data-asma-media", "");
      try { w.__ASMA_MEDIA_VAL__ = ""; } catch (e1) {}
      return;
    }
    var srcUrl = "";
    if (val.indexOf("video:") === 0) {
      srcUrl = "https://www.youtube-nocookie.com/embed/" + val.slice(6) + "?rel=0";
    } else if (val.indexOf("list:") === 0) {
      srcUrl = "https://www.youtube-nocookie.com/embed/videoseries?list=" + val.slice(5) + "&rel=0";
    } else return;
    if (frame.getAttribute("data-asma-media") === val && frame.querySelector("iframe")) {
      frame.hidden = false;
      return;
    }
    try { w.__ASMA_MEDIA_VAL__ = val; } catch (eV) {}
    frame.setAttribute("data-asma-media", val);
    frame.hidden = false;
    var iframe = frame.querySelector("iframe");
    if (!iframe) {
      iframe = d.createElement("iframe");
      iframe.title = "Asmāʾ lecture · educational only";
      iframe.loading = "lazy";
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      frame.appendChild(iframe);
    }
    iframe.src = srcUrl;
  }

  w.ClarityAsmaDeep = {
    version: "20261220ASMA-SECTION-FINAL",
    paint: paint,
    bind: bind,
    boot: boot,
    tryBoot: tryBoot,
    schedule: schedule,
    loadMedia: loadMedia,
    bank: BANK,
    idx: idx
  };
  w.ClarityAsmaShell = w.ClarityAsmaDeep;
  if (w.ClarityAsmaEnrich) {
    try {
      w.ClarityAsmaEnrich.paint = paint;
      w.ClarityAsmaEnrich.version = "20261220ASMA-SECTION-FINAL-shell";
    } catch (e) {}
  }
})(window, document);
