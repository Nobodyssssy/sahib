'use strict';

/* ═══════════════════════════════════════════════════════════
   99 Names of Allah — Asma al-Husna
   The names and order of M. R. al-Nabulsi's lesson series (lessons 002-100):
   names found in the Quran or the Sunnah.
   id is permanent (saved progress and audio files use it); no is the lesson order.
   Each name: Arabic + transliteration + English meaning +
   Arabic tafsir + English tafsir.
   videoUrl: optional, null for now.
   ═══════════════════════════════════════════════════════════ */

const ASMA_NAMES = [

  /* ─── 1 ─── */
  {
    "id": 100,
    "no": 1,
    "ar": "الْأَكْرَم",
    "transliteration": "Al-Akram",
    "meaningEn": "The Most Generous",
    "tafsirAr": "الأكرم: الذي لا يوازي كرمَه كرم، يعطي قبل السؤال ويعفو مع القدرة.",
    "tafsirEn": "Al-Akram: The One whose generosity nothing equals; He gives before being asked and pardons while able to punish.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-Alaq",
        "ayah": 3,
        "arabic": "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ",
        "translation": "Read, and your Lord is the most generous,"
      }
    ],
    "videoUrl": null
  },

  /* ─── 2 ─── */
  {
    "id": 101,
    "no": 2,
    "ar": "الرَّبّ",
    "transliteration": "Ar-Rabb",
    "meaningEn": "The Lord",
    "tafsirAr": "الرب: المالك المدبر الذي يربي خلقه بنعمه ويصلح شؤونهم.",
    "tafsirEn": "Ar-Rabb: The Owner and Sustainer who nurtures His creation with His blessings and manages their affairs.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-Faatiha",
        "ayah": 2,
        "arabic": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        "translation": "All praise belongs to Allah, Lord of all the worlds,"
      },
      {
        "surah": "Yaseen",
        "ayah": 58,
        "arabic": "سَلَامٌ قَوْلًا مِنْ رَبٍّ رَحِيمٍ",
        "translation": "‘Peace!’—a watchword from the all-merciful Lord."
      }
    ],
    "videoUrl": null
  },

  /* ─── 3 ─── */
  {
    "id": 102,
    "no": 3,
    "ar": "الْمَوْلَى",
    "transliteration": "Al-Mawla",
    "meaningEn": "The Protecting Master",
    "tafsirAr": "المولى: السيد الناصر الذي يتولى أمور عباده المؤمنين بالحفظ والنصرة.",
    "tafsirEn": "Al-Mawla: The Master who takes charge of His believing servants, protecting and supporting them.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-Anfaal",
        "ayah": 40,
        "arabic": "وَإِنْ تَوَلَّوْا فَاعْلَمُوا أَنَّ اللَّهَ مَوْلَاكُمْ ۚ نِعْمَ الْمَوْلَىٰ وَنِعْمَ النَّصِيرُ",
        "translation": "But if they turn away, then know that Allah is your master: an excellent master and an excellent helper!"
      }
    ],
    "videoUrl": null
  },

  /* ─── 4 ─── */
  {
    "id": 103,
    "no": 4,
    "ar": "النَّصِير",
    "transliteration": "An-Nasir",
    "meaningEn": "The Helper",
    "tafsirAr": "النصير: الذي ينصر أولياءه ويؤيدهم، فلا غالب لمن نصره.",
    "tafsirEn": "An-Nasir: The One who helps and supports His allies; none can overcome whom He helps.",
    "noAudio": true,
    "quran": [
      {
        "surah": "An-Nisaa",
        "ayah": 45,
        "arabic": "وَاللَّهُ أَعْلَمُ بِأَعْدَائِكُمْ ۚ وَكَفَىٰ بِاللَّهِ وَلِيًّا وَكَفَىٰ بِاللَّهِ نَصِيرًا",
        "translation": "But Allah knows your enemies better, and Allah suffices as guardian, and Allah suffices as helper."
      },
      {
        "surah": "Al-Anfaal",
        "ayah": 40,
        "arabic": "وَإِنْ تَوَلَّوْا فَاعْلَمُوا أَنَّ اللَّهَ مَوْلَاكُمْ ۚ نِعْمَ الْمَوْلَىٰ وَنِعْمَ النَّصِيرُ",
        "translation": "But if they turn away, then know that Allah is your master: an excellent master and an excellent helper!"
      }
    ],
    "videoUrl": null
  },

  /* ─── 5 ─── */
  {
    "id": 104,
    "no": 5,
    "ar": "الرَّفِيق",
    "transliteration": "Ar-Rafiq",
    "meaningEn": "The Gentle",
    "tafsirAr": "الرفيق: اللطيف في أفعاله وشرعه، الذي يحب الرفق ويأخذ عباده بالتدرج واليسر.",
    "tafsirEn": "Ar-Rafiq: The One who is gentle in His actions and law, who loves gentleness and treats His servants with ease.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله رفيق يحب الرفق» (صحيح مسلم ٢٥٩٣).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is Gentle and loves gentleness” (Sahih Muslim 2593).",
    "videoUrl": null
  },

  /* ─── 6 ─── */
  {
    id: 17,
    no: 6,
    ar: 'الرَّزَّاق',
    transliteration: 'Ar-Razzaq',
    meaningEn: 'The Provider',
    tafsirAr: 'الرزاق: الذي يرزق كل مخلوق، ويوصل إليه رزقه، لا ينساه ولا ينساه رزقه أبدًا.',
    tafsirEn: 'Ar-Razzaq: The One who provides for every creature, delivering their sustenance — none is ever forgotten.',
        about: "Al-Razzaq is the One Who creates all types of sustenance, Who extends His favour to cover making such sustenance attainable to His creatures, Who provides means for getting them to attain their sustenance. He sustains all His creation by whatever means needed to keep them alive. He sustains the minds with knowledge, the hearts with understanding, the souls with manifestations, the bodies with food, and so on. Only He can do so. Anyone who realizes this fact will recognize the fact that his own sustenance, and that of everyone and everything else, is controlled by none other than Allah.",
        aboutAr: "الرزاق هو الذي يخلق أنواع الرزق جميعًا، ويُفيض فضله فيجعل أرزاق خلقه ميسرة لهم، ويُهيئ لهم سبل تحصيلها. وهو يرزق جميع خلقه بكل ما يحتاجون إليه لبقائهم أحياء. يرزق العقول بالعلم، والقلوب بالفهم، والأرواح بالتجليات، والأبدان بالغذاء، وهكذا. ولا يقدر على ذلك إلا هو. ومن أدرك هذه الحقيقة علم أن رزقه ورزق كل شيء إنما هو بيد الله وحده لا شريك له.",
    quran: [
      { surah: "Adh-Dhaariyat", ayah: 58, arabic: "إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ", translation: "Indeed it is Allah who is the All-provider, Powerful and All-strong." },
      { surah: "Adh-Dhaariyat", ayah: 22, arabic: "وَفِي السَّمَاءِ رِزْقُكُمْ وَمَا تُوعَدُونَ", translation: "And in the sky is your provision and what you are promised." },
      { surah: "Al-Baqara", ayah: 212, arabic: "زُيِّنَ لِلَّذِينَ كَفَرُوا الْحَيَاةُ الدُّنْيَا وَيَسْخَرُونَ مِنَ الَّذِينَ آمَنُوا ۘ وَالَّذِينَ اتَّقَوْا فَوْقَهُمْ يَوْمَ الْقِيَامَةِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ", translation: "Worldly life has been glamorized for the faithless, and they ridicule the faithful. But those who are Godwary shall be above them on the Day of Resurrection, and Allah provides for whomever He wishes without any reckoning." },
      { surah: "Ash-Shura", ayah: 19, arabic: "اللَّهُ لَطِيفٌ بِعِبَادِهِ يَرْزُقُ مَنْ يَشَاءُ ۖ وَهُوَ الْقَوِيُّ الْعَزِيزُ", translation: "Allah is all-attentive to His servants. He provides for whomever He wishes, and He is the All-strong, the All-mighty." },
      { surah: "At-Talaaq", ayah: 2, arabic: "فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ فَارِقُوهُنَّ بِمَعْرُوفٍ وَأَشْهِدُوا ذَوَيْ عَدْلٍ مِنْكُمْ وَأَقِيمُوا الشَّهَادَةَ لِلَّهِ ۚ ذَٰلِكُمْ يُوعَظُ بِهِ مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا", translation: "Then, when they have completed their term, either retain them honourably or separate from them honourably, and take the witness of two honest men from among yourselves, and bear witness for the sake of Allah. Whoever believes in Allah and the Last Day is advised to [comply with] this. Whoever is wary of Allah, He shall make for him a way out [of the adversities of the world and the Hereafter]" },
      { surah: "Al-Anfaal", ayah: 74, arabic: "وَالَّذِينَ آمَنُوا وَهَاجَرُوا وَجَاهَدُوا فِي سَبِيلِ اللَّهِ وَالَّذِينَ آوَوْا وَنَصَرُوا أُولَٰئِكَ هُمُ الْمُؤْمِنُونَ حَقًّا ۚ لَهُمْ مَغْفِرَةٌ وَرِزْقٌ كَرِيمٌ", translation: "Those who have believed, migrated, and waged jihad in the way of Allah, and those who gave them shelter and help, it is they who are truly the faithful. For them shall be forgiveness and a noble provision." },
      { surah: "Taa-Haa", ayah: 131, arabic: "وَلَا تَمُدَّنَّ عَيْنَيْكَ إِلَىٰ مَا مَتَّعْنَا بِهِ أَزْوَاجًا مِنْهُمْ زَهْرَةَ الْحَيَاةِ الدُّنْيَا لِنَفْتِنَهُمْ فِيهِ ۚ وَرِزْقُ رَبِّكَ خَيْرٌ وَأَبْقَىٰ", translation: "Do not extend your glance toward what We have provided certain groups of them as a glitter of the life of this world, so that We may test them thereby. The provision of your Lord is better and more lasting." },
      { surah: "Saad", ayah: 54, arabic: "إِنَّ هَٰذَا لَرِزْقُنَا مَا لَهُ مِنْ نَفَادٍ", translation: "This is Our provision, which will never be exhausted." },
      { surah: "Al-Jumu'a", ayah: 11, arabic: "وَإِذَا رَأَوْا تِجَارَةً أَوْ لَهْوًا انْفَضُّوا إِلَيْهَا وَتَرَكُوكَ قَائِمًا ۚ قُلْ مَا عِنْدَ اللَّهِ خَيْرٌ مِنَ اللَّهْوِ وَمِنَ التِّجَارَةِ ۚ وَاللَّهُ خَيْرُ الرَّازِقِينَ", translation: "When they sight a deal or a diversion, they scatter off towards it and leave you standing! Say, ‘What is with Allah is better than diversion and dealing, and Allah is the best of providers.’" },
      { surah: "Al-Ankaboot", ayah: 17, arabic: "إِنَّمَا تَعْبُدُونَ مِنْ دُونِ اللَّهِ أَوْثَانًا وَتَخْلُقُونَ إِفْكًا ۚ إِنَّ الَّذِينَ تَعْبُدُونَ مِنْ دُونِ اللَّهِ لَا يَمْلِكُونَ لَكُمْ رِزْقًا فَابْتَغُوا عِنْدَ اللَّهِ الرِّزْقَ وَاعْبُدُوهُ وَاشْكُرُوا لَهُ ۖ إِلَيْهِ تُرْجَعُونَ", translation: "What you worship instead of Allah are mere idols, and you invent a lie. Indeed those whom you worship besides Allah have no control over your provision. So seek all [your] provision from Allah, and worship Him and thank Him, and to Him you shall be brought back.’" },
      { surah: "Hud", ayah: 6, arabic: "وَمَا مِنْ دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا وَيَعْلَمُ مُسْتَقَرَّهَا وَمُسْتَوْدَعَهَا ۚ كُلٌّ فِي كِتَابٍ مُبِينٍ", translation: "There is no animal on the earth, but that its sustenance lies with Allah, and He knows its [enduring] abode and its temporary place of lodging. Everything is in a manifest Book." },
      { surah: "Al-Furqaan", ayah: 67, arabic: "وَالَّذِينَ إِذَا أَنْفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا", translation: "Those who are neither wasteful nor tightfisted when spending, but balanced between these [two extremes]." },
      { surah: "Al-Israa", ayah: 29, arabic: "وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَىٰ عُنُقِكَ وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ فَتَقْعُدَ مَلُومًا مَحْسُورًا", translation: "Do not keep your hand chained to your neck, nor open it altogether, or you will sit blameworthy and regretful." }
    ],
    videoUrl: null
  },

  /* ─── 7 ─── */
  {
    "id": 105,
    "no": 7,
    "ar": "الشَّاكِر",
    "transliteration": "Ash-Shakir",
    "meaningEn": "The Appreciative",
    "tafsirAr": "الشاكر: الذي يقبل العمل القليل من عباده ويثيبهم عليه الثواب الكثير.",
    "tafsirEn": "Ash-Shakir: The One who accepts even small deeds from His servants and rewards them greatly.",
    "noAudio": true,
    "quran": [
      {
        "surah": "An-Nisaa",
        "ayah": 147,
        "arabic": "مَا يَفْعَلُ اللَّهُ بِعَذَابِكُمْ إِنْ شَكَرْتُمْ وَآمَنْتُمْ ۚ وَكَانَ اللَّهُ شَاكِرًا عَلِيمًا",
        "translation": "Why should Allah punish you if you give thanks and be faithful? And Allah is appreciative, all-knowing."
      }
    ],
    "videoUrl": null
  },

  /* ─── 8 ─── */
  {
    "id": 106,
    "no": 8,
    "ar": "السِّتِّير",
    "transliteration": "As-Sittir",
    "meaningEn": "The Concealer of Faults",
    "tafsirAr": "الستير: الذي يستر عيوب عباده ولا يفضحهم، ويحب من عباده الستر.",
    "tafsirEn": "As-Sittir: The One who covers the faults of His servants and loves that they cover one another.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله عز وجل حيي ستير يحب الحياء والستر» (سنن أبي داود ٤٠١٢).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is Modest and Concealing; He loves modesty and concealment” (Sunan Abi Dawud 4012).",
    "videoUrl": null
  },

  /* ─── 9 ─── */
  {
    "id": 107,
    "no": 9,
    "ar": "الْجَمِيل",
    "transliteration": "Al-Jamil",
    "meaningEn": "The Beautiful",
    "tafsirAr": "الجميل: الذي له الجمال المطلق في ذاته وأسمائه وصفاته وأفعاله.",
    "tafsirEn": "Al-Jamil: The One who has absolute beauty in His essence, names, attributes and actions.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله جميل يحب الجمال» (صحيح مسلم ٩١).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is Beautiful and loves beauty” (Sahih Muslim 91).",
    "videoUrl": null
  },

  /* ─── 10 ─── */
  {
    "id": 108,
    "no": 10,
    "ar": "الْمُعْطِي",
    "transliteration": "Al-Muti",
    "meaningEn": "The Giver",
    "tafsirAr": "المعطي: الذي يعطي من يشاء ما يشاء، لا مانع لعطائه.",
    "tafsirEn": "Al-Muti: The One who gives whatever He wills to whom He wills; none can withhold His gift.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «والله المعطي وأنا القاسم» (صحيح البخاري ٣١١٦).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is the Giver and I am the distributor” (Sahih al-Bukhari 3116).",
    "videoUrl": null
  },

  /* ─── 11 ─── */
  {
    "id": 109,
    "no": 11,
    "ar": "الدَّيَّان",
    "transliteration": "Ad-Dayyan",
    "meaningEn": "The Judge and Requiter",
    "tafsirAr": "الديان: الذي يحاسب العباد ويجازيهم على أعمالهم يوم القيامة بالعدل.",
    "tafsirEn": "Ad-Dayyan: The One who calls His servants to account and justly repays their deeds on the Day of Judgment.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «أنا الملك، أنا الديان» (مسند أحمد، وذكره البخاري تعليقًا).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “(Allah will say:) I am the King, I am the Requiter” (Musnad Ahmad; cited by al-Bukhari without a full chain).",
    "videoUrl": null
  },

  /* ─── 12 ─── */
  {
    "id": 110,
    "no": 12,
    "ar": "الْمُحْسِن",
    "transliteration": "Al-Muhsin",
    "meaningEn": "The Doer of Good",
    "tafsirAr": "المحسن: الذي أحسن كل شيء خلقه، وعمّ إحسانه جميع خلقه.",
    "tafsirEn": "Al-Muhsin: The One who perfected all He created and whose goodness reaches all creation.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله محسن يحب الإحسان» (المعجم الأوسط للطبراني).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is the Doer of Good and loves excellence” (al-Tabarani, al-Mu‘jam al-Awsat).",
    "videoUrl": null
  },

  /* ─── 13 ─── */
  {
    "id": 111,
    "no": 13,
    "ar": "الشَّافِي",
    "transliteration": "Ash-Shafi",
    "meaningEn": "The Healer",
    "tafsirAr": "الشافي: الذي يشفي من أمراض الأبدان والقلوب، لا شفاء إلا شفاؤه.",
    "tafsirEn": "Ash-Shafi: The One who heals diseases of body and heart; there is no cure but His.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «اشف وأنت الشافي، لا شفاء إلا شفاؤك» (صحيح البخاري ٥٦٧٥، صحيح مسلم ٢١٩١).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Heal, for You are the Healer; there is no healing but Yours” (Sahih al-Bukhari 5675, Sahih Muslim 2191).",
    "videoUrl": null
  },

  /* ─── 14 ─── */
  {
    "id": 112,
    "no": 14,
    "ar": "الْمُبِين",
    "transliteration": "Al-Mubin",
    "meaningEn": "The Manifest, Who Makes Clear",
    "tafsirAr": "المبين: الظاهر أمره بالأدلة، الذي يبين لعباده طريق الحق.",
    "tafsirEn": "Al-Mubin: The One whose reality is evident and who makes the path of truth clear to His servants.",
    "noAudio": true,
    "quran": [
      {
        "surah": "An-Noor",
        "ayah": 25,
        "arabic": "يَوْمَئِذٍ يُوَفِّيهِمُ اللَّهُ دِينَهُمُ الْحَقَّ وَيَعْلَمُونَ أَنَّ اللَّهَ هُوَ الْحَقُّ الْمُبِينُ",
        "translation": "On that day, Allah will pay them in full their due recompense, and they shall know that Allah is the Manifest Reality."
      }
    ],
    "videoUrl": null
  },

  /* ─── 15 ─── */
  {
    "id": 113,
    "no": 15,
    "ar": "الْقَرِيب",
    "transliteration": "Al-Qarib",
    "meaningEn": "The Near",
    "tafsirAr": "القريب: القريب من عباده بعلمه وإجابته، يسمع دعاءهم ويستجيب لهم.",
    "tafsirEn": "Al-Qarib: The One who is near His servants in knowledge and response; He hears and answers them.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Hud",
        "ayah": 61,
        "arabic": "وَإِلَىٰ ثَمُودَ أَخَاهُمْ صَالِحًا ۚ قَالَ يَا قَوْمِ اعْبُدُوا اللَّهَ مَا لَكُمْ مِنْ إِلَٰهٍ غَيْرُهُ ۖ هُوَ أَنْشَأَكُمْ مِنَ الْأَرْضِ وَاسْتَعْمَرَكُمْ فِيهَا فَاسْتَغْفِرُوهُ ثُمَّ تُوبُوا إِلَيْهِ ۚ إِنَّ رَبِّي قَرِيبٌ مُجِيبٌ",
        "translation": "And to Thamud [We sent] Salih, their brother. He said, ‘O my people! Worship Allah. You have no other god besides Him. He brought you forth from the earth and made it your habitation. So plead with Him for forgiveness, then turn to Him penitently. My Lord is indeed nearmost [and] responsive.’"
      }
    ],
    "videoUrl": null
  },

  /* ─── 16 ─── */
  {
    "id": 114,
    "no": 16,
    "ar": "الْجَوَاد",
    "transliteration": "Al-Jawad",
    "meaningEn": "The Bountiful",
    "tafsirAr": "الجواد: الكثير العطاء، الذي عمّ جوده جميع الكائنات.",
    "tafsirEn": "Al-Jawad: The One of abundant giving, whose bounty covers all beings.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله جواد يحب الجود» (سنن الترمذي ٢٧٩٩).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is Bountiful and loves bounty” (Jami‘ al-Tirmidhi 2799).",
    "videoUrl": null
  },

  /* ─── 17 ─── */
  {
    "id": 115,
    "no": 17,
    "ar": "الْحَيِيّ",
    "transliteration": "Al-Hayiyy",
    "meaningEn": "The Modest",
    "tafsirAr": "الحيي: الذي يستحيي من عبده إذا رفع يديه إليه أن يردهما خائبتين.",
    "tafsirEn": "Al-Hayiyy: The One who, out of generous modesty, does not turn away empty the hands raised to Him.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن ربكم تبارك وتعالى حيي كريم، يستحيي من عبده إذا رفع يديه إليه أن يردهما صفرًا» (سنن أبي داود ١٤٨٨).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Your Lord is Modest and Generous; when His servant raises his hands to Him, He is shy to return them empty” (Sunan Abi Dawud 1488).",
    "videoUrl": null
  },

  /* ─── 18 ─── */
  {
    "id": 116,
    "no": 18,
    "ar": "الْخَلَّاق",
    "transliteration": "Al-Khallaq",
    "meaningEn": "The Ever-Creating",
    "tafsirAr": "الخلاق: الكثير الخلق، الذي يخلق ما يشاء خلقًا بعد خلق على أتم وجه.",
    "tafsirEn": "Al-Khallaq: The One who creates again and again, whatever He wills, in the most complete way.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-Hijr",
        "ayah": 86,
        "arabic": "إِنَّ رَبَّكَ هُوَ الْخَلَّاقُ الْعَلِيمُ",
        "translation": "Indeed your Lord is the All-creator, the All-knowing."
      },
      {
        "surah": "Yaseen",
        "ayah": 81,
        "arabic": "أَوَلَيْسَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِقَادِرٍ عَلَىٰ أَنْ يَخْلُقَ مِثْلَهُمْ ۚ بَلَىٰ وَهُوَ الْخَلَّاقُ الْعَلِيمُ",
        "translation": "Is not He who created the heavens and the earth able to create the like of them? Yes indeed! He is the All-creator, the All-knowing."
      }
    ],
    "videoUrl": null
  },

  /* ─── 19 ─── */
  {
    "id": 117,
    "no": 19,
    "ar": "الْقَدِير",
    "transliteration": "Al-Qadir",
    "meaningEn": "The All-Powerful",
    "tafsirAr": "القدير: التام القدرة، الذي لا يعجزه شيء.",
    "tafsirEn": "Al-Qadir: The One of complete power, whom nothing can frustrate.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Ar-Room",
        "ayah": 54,
        "arabic": "اللَّهُ الَّذِي خَلَقَكُمْ مِنْ ضَعْفٍ ثُمَّ جَعَلَ مِنْ بَعْدِ ضَعْفٍ قُوَّةً ثُمَّ جَعَلَ مِنْ بَعْدِ قُوَّةٍ ضَعْفًا وَشَيْبَةً ۚ يَخْلُقُ مَا يَشَاءُ ۖ وَهُوَ الْعَلِيمُ الْقَدِيرُ",
        "translation": "It is Allah who created you from [a state of] weakness, then He gave you power after weakness. Then, after power, He ordained weakness and old age: He creates whatever He wishes, and He is the All-knowing, the All-powerful."
      }
    ],
    "videoUrl": null
  },

  /* ─── 20 ─── */
  {
    "id": 118,
    "no": 20,
    "ar": "الْقَاهِر",
    "transliteration": "Al-Qahir",
    "meaningEn": "The Dominant",
    "tafsirAr": "القاهر: الغالب على جميع خلقه، الذي خضع كل شيء لسلطانه.",
    "tafsirEn": "Al-Qahir: The One who prevails over all creation; everything submits to His authority.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-An'aam",
        "ayah": 18,
        "arabic": "وَهُوَ الْقَاهِرُ فَوْقَ عِبَادِهِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ",
        "translation": "And He is the All-dominant over His servants, and He is the All-wise, the All-aware."
      }
    ],
    "videoUrl": null
  },

  /* ─── 21 ─── */
  {
    "id": 119,
    "no": 21,
    "ar": "الْأَعْلَى",
    "transliteration": "Al-Ala",
    "meaningEn": "The Most High",
    "tafsirAr": "الأعلى: الذي له العلو المطلق على كل شيء ذاتًا وقدرًا وقهرًا.",
    "tafsirEn": "Al-Ala: The One who is absolutely above all things in essence, rank and power.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-A'laa",
        "ayah": 1,
        "arabic": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى",
        "translation": "Celebrate the Name of your Lord, the Most Exalted,"
      }
    ],
    "videoUrl": null
  },

  /* ─── 22 ─── */
  {
    "id": 120,
    "no": 22,
    "ar": "الطَّيِّب",
    "transliteration": "At-Tayyib",
    "meaningEn": "The Pure and Good",
    "tafsirAr": "الطيب: المنزه عن النقائص، الذي لا يقبل من العمل والمال إلا الطيب.",
    "tafsirEn": "At-Tayyib: The One free of all flaws, who accepts only what is pure in deeds and wealth.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله طيب لا يقبل إلا طيبًا» (صحيح مسلم ١٠١٥).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is Pure and accepts only what is pure” (Sahih Muslim 1015).",
    "videoUrl": null
  },

  /* ─── 23 ─── */
  {
    "id": 121,
    "no": 23,
    "ar": "الْإِلَٰه",
    "transliteration": "Al-Ilah",
    "meaningEn": "The One God Worthy of Worship",
    "tafsirAr": "الإله: المعبود بحق، الذي تتعلق به القلوب محبةً وتعظيمًا، ولا يستحق العبادة سواه.",
    "tafsirEn": "Al-Ilah: The only One truly worthy of worship, loved and revered by hearts.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-Baqara",
        "ayah": 163,
        "arabic": "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
        "translation": "Your god is the One God; there is no god except Him, the All-beneficent, the All-merciful."
      }
    ],
    "videoUrl": null
  },

  /* ─── 24 ─── */
  {
    "id": 122,
    "no": 24,
    "ar": "الْمَلِيك",
    "transliteration": "Al-Malik (Malīk)",
    "meaningEn": "The Sovereign King",
    "tafsirAr": "المليك: صيغة مبالغة من الملك، أي العظيم الملك الذي له الملك كله.",
    "tafsirEn": "Al-Malik (Malīk): An intensive form of King: the One whose sovereignty is complete and immense.",
    "noAudio": true,
    "quran": [
      {
        "surah": "Al-Qamar",
        "ayah": 55,
        "arabic": "فِي مَقْعَدِ صِدْقٍ عِنْدَ مَلِيكٍ مُقْتَدِرٍ",
        "translation": "in the abode of truthfulness with an omnipotent King."
      }
    ],
    "videoUrl": null
  },

  /* ─── 25 ─── */
  {
    id: 67,
    no: 25,
    ar: 'الْأَحَد',
    transliteration: 'Al-Ahad',
    meaningEn: 'The Unique, The Indivisible',
    tafsirAr: 'الأحد: الفرد الذي لا شريك له في ربوبيته وألوهيته، لا يصح أن يشارك في أسمائه وصفاته.',
    tafsirEn: 'Al-Ahad: The Unique who has no partner in His lordship or divinity — none shares His names or attributes.',
        about: "Al-Ahad is the One who is unique in both His essence and attributes. There is no one or notihng like Him and He was, is and will forever be the unequalled amid indivisible Only One!",
        aboutAr: "الأحد هو المتفرد بذاته وصفاته. ليس كمثله شيء، وكان ولا يزال وسيبقى أبدًا الواحد الأحد الذي لا نظير له ولا ينقسم!",
    quran: [
      { surah: "Al-Ikhlaas", ayah: 1, arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Say, ‘He is Allah, the One." }
    ],
    videoUrl: null
  },

  /* ─── 26 ─── */
  {
    "id": 123,
    "no": 26,
    "ar": "السُّبُّوح",
    "transliteration": "As-Subbuh",
    "meaningEn": "The All-Glorified",
    "tafsirAr": "السبوح: المنزه عن كل نقص، الذي يسبحه كل شيء.",
    "tafsirEn": "As-Subbuh: The One far above every imperfection, whom all things glorify.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «سبوح قدوس رب الملائكة والروح» (صحيح مسلم ٤٨٧).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “All-Glorified, All-Holy, Lord of the angels and the Spirit” (Sahih Muslim 487).",
    "videoUrl": null
  },

  /* ─── 27 ─── */
  {
    "id": 124,
    "no": 27,
    "ar": "الْوِتْر",
    "transliteration": "Al-Witr",
    "meaningEn": "The One Without Equal",
    "tafsirAr": "الوتر: الفرد الذي لا شريك له ولا نظير.",
    "tafsirEn": "Al-Witr: The Single One who has no partner and no equal.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «وإن الله وتر يحب الوتر» (صحيح البخاري ٦٤١٠، صحيح مسلم ٢٦٧٧).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is One and loves what is odd-numbered” (Sahih al-Bukhari 6410, Sahih Muslim 2677).",
    "videoUrl": null
  },

  /* ─── 28 ─── */
  {
    "id": 125,
    "no": 28,
    "ar": "الْمَنَّان",
    "transliteration": "Al-Mannan",
    "meaningEn": "The Great Bestower",
    "tafsirAr": "المنان: العظيم العطاء، الذي يبدأ بالنعم قبل السؤال.",
    "tafsirEn": "Al-Mannan: The One of immense favour, who begins with blessings before being asked.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «اللهم إني أسألك بأن لك الحمد، لا إله إلا أنت المنان» (سنن أبي داود ١٤٩٥).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “O Allah, I ask You, for all praise is Yours; there is no god but You, the Bestower” (Sunan Abi Dawud 1495).",
    "videoUrl": null
  },

  /* ─── 29 ─── */
  {
    "id": 126,
    "no": 29,
    "ar": "الْمُسَعِّر",
    "transliteration": "Al-Musair",
    "meaningEn": "The Setter of Prices",
    "tafsirAr": "المسعر: الذي يرخص الأشياء ويغليها بحكمته وتدبيره.",
    "tafsirEn": "Al-Musair: The One who, by His wisdom, makes things cheap or dear.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله هو المسعر القابض الباسط الرازق» (سنن أبي داود ٣٤٥١، سنن الترمذي ١٣١٤).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is the One who sets prices, who withholds, gives amply and provides” (Sunan Abi Dawud 3451, Jami‘ al-Tirmidhi 1314).",
    "videoUrl": null
  },

  /* ─── 30 ─── */
  {
    "id": 127,
    "no": 30,
    "ar": "السَّيِّد",
    "transliteration": "As-Sayyid",
    "meaningEn": "The Supreme Master",
    "tafsirAr": "السيد: الذي كمل في سؤدده، وله السيادة المطلقة على خلقه.",
    "tafsirEn": "As-Sayyid: The One perfect in mastery, with absolute authority over His creation.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «السيد الله تبارك وتعالى» (سنن أبي داود ٤٨٠٦).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “The Master is Allah, Blessed and Exalted” (Sunan Abi Dawud 4806).",
    "videoUrl": null
  },

  /* ─── 31 ─── */
  {
    id: 6,
    no: 31,
    ar: 'الْمُؤْمِن',
    transliteration: 'Al-Mu\'min',
    meaningEn: 'The Granter of Security',
    tafsirAr: 'المؤمن: الذي يؤمّن خلقه من الظلم، ويصدق وعده، وهو مصدر الأمن والاطمئنان.',
    tafsirEn: 'Al-Mu\'min: The One who grants security to His creation, fulfils His promises, and is the source of all safety and tranquility.',
        about: "\"Al-Mu'min\" means: the One to Whom peace and security are rendered: He provides the means of their attainment, blocking all the avenues of fear. There is no peace nor security in this life against the causes of disease and perdition, nor in the life hereafter against the torment and the Wrath, except that He provides the means to attain it. If we say that the Almighty grants His servants security against anything they dread, we must be understood in the light of the circumstances of the life in this world and in the hereafter. As regarding the life in this world, the removal of the cause of fear is not reasonably accepted except when a precarious situation has actually taken place. Fear cannot be removed when the possibility of loss of life is present, and nobody can remove such a possibility except Allah. Nobody can bring about peace and security other than He. A blind person is apprehensive of perishing on account of his inability to see the area from which death may overtake him. Sound vision grants him security against being annihilated. One whose arm is amputated fears the situation when he cannot defend himself except through the use of his arm. His healthy arm, then, is the cause of his feeling of security. The same can be said about all our senses and bodily parts. The One Who created all these parts is the same One Who has removed from man the causes of fear by granting him such parts. The One Who has created delicious food for man as well as good medicines and taught him how to make useful tools, thus sparing himself a lot of trouble, is surely the same One Who grants him security against all such dangers. The Messenger of Allah has said, \"Anyone who believes in Allah and the Last Day should bring security to his neighbor against his own misdeeds.\"",
        aboutAr: "«المؤمن» يعني: الذي يُنسَب إليه الأمن والأمان، فهو الذي يوفر أسباب تحصيلهما ويسد أبواب الخوف كلها. ولا أمن في هذه الحياة من أسباب المرض والهلاك، ولا في الآخرة من العذاب والغضب، إلا وهو الذي يوفر أسباب تحصيله. وإذا قلنا إن الله تعالى يؤمِّن عباده مما يخافون، فإن ذلك يُفهم في ضوء أحوال الحياة الدنيا والآخرة. أما في الدنيا، فإن إزالة سبب الخوف لا تُقبل عقلًا إلا إذا وقع الخطر فعلًا. والخوف لا يزول مع بقاء إمكان فقدان الحياة، ولا يقدر على إزالة هذا الإمكان إلا الله. ولا أحد يُحْدِث أمنًا وسلامًا غيره. فالأعمى يخشى الهلاك لعجزه عن رؤية الجهة التي قد يأتيه منها الموت، والبصر الصحيح يؤمِّنه من ذلك. ومن قُطعت ذراعه يخاف الموقف الذي لا يقدر فيه على الدفاع عن نفسه إلا بذراعه، فذراعه السليمة إذن هي سبب شعوره بالأمان. وكذلك يُقال في جميع حواسنا وأعضائنا. فالذي خلق هذه الأعضاء هو الذي أزال عن الإنسان أسباب الخوف بمنحه إياها. والذي خلق للإنسان الطعام الطيب والدواء النافع، وعلَّمه صنع الأدوات النافعة فوفَّر عليه كثيرًا من العناء، هو الذي يؤمِّنه من تلك الأخطار جميعًا. قال رسول الله ﷺ: «من كان يؤمن بالله واليوم الآخر فليؤمِّن جاره بوائقه».",
    quran: [
      { surah: "Al-Hashr", ayah: 23, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah—there is no god except Him—the Sovereign, the All-holy, the All-benign, the Securer, the All-conserver, the All-mighty, the All-compeller, and the All-magnanimous. Clear is Allah of any partners that they may ascribe [to Him]!" },
      { surah: "Yusuf", ayah: 17, arabic: "قَالُوا يَا أَبَانَا إِنَّا ذَهَبْنَا نَسْتَبِقُ وَتَرَكْنَا يُوسُفَ عِنْدَ مَتَاعِنَا فَأَكَلَهُ الذِّئْبُ ۖ وَمَا أَنْتَ بِمُؤْمِنٍ لَنَا وَلَوْ كُنَّا صَادِقِينَ", translation: "They said, ‘Father! We had gone racing and left Joseph with our things, whereat the wolf ate him. But you will not believe us even if we spoke truly.’" },
      { surah: "Quraish", ayah: 4, arabic: "الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ", translation: "who has fed them [and saved them] from hunger, and secured them from fear." }
    ],
    videoUrl: null
  },

  /* ─── 32 ─── */
  {
    id: 3,
    no: 32,
    ar: 'الْمَلِك',
    transliteration: 'Al-Malik',
    meaningEn: 'The King, The Sovereign',
    tafsirAr: 'الملك: المالك المتصرف في ملكه كيف يشاء، لا يُنازع في ملكه، وكل شيء تحت قهره وتصرفه.',
    tafsirEn: 'Al-Malik: The absolute sovereign who disposes of His kingdom as He wills — none shares His dominion, and all things are under His command.',
        about: "\"Al-Malik\" conveys the meaning of \"One Who is free, by virtue of His Own merits and characteristics, from depending on anything in existence, while everything in existence depends on Him.\" Nothing in existence can do without Him, whereas everything that exists derives its existence from Him or because of Him. Everything/everyone is His. Among the Attributes of Allah Almighty, the word \"al-Malik\" has occurred independently, whereas the word \"Malik\" is always added to something else, such as \"Maliki yawmid-Deen,\" Master of the Day of Judgment; therefore, the first Attribute has to be more revered.",
        aboutAr: "«الملك» يفيد معنى: المستغني بذاته وصفاته عن كل ما في الوجود، بينما كل ما في الوجود مفتقرٌ إليه. فليس في الوجود شيء يستغني عنه، وكل موجود إنما يستمد وجوده منه أو بسببه. وكل شيء وكل أحد ملكٌ له. ومن صفات الله تعالى أن لفظ «الملك» ورد مستقلًا بذاته، بينما لفظ «مالك» يُضاف دائمًا إلى شيء آخر، نحو «مالك يوم الدين»؛ ولذلك فإن الصفة الأولى أعظم توقيرًا وإجلالًا.",
    quran: [
      { surah: "Al-Muminoon", ayah: 116, arabic: "فَتَعَالَى اللَّهُ الْمَلِكُ الْحَقُّ ۖ لَا إِلَٰهَ إِلَّا هُوَ رَبُّ الْعَرْشِ الْكَرِيمِ", translation: "So exalted is Allah, the True Sovereign, there is no god except Him, the Lord of the Noble Throne." },
      { surah: "Al-Faatiha", ayah: 4, arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Master of the Day of Retribution." },
      { surah: "Al-Qamar", ayah: 55, arabic: "فِي مَقْعَدِ صِدْقٍ عِنْدَ مَلِيكٍ مُقْتَدِرٍ", translation: "In the abode of truthfulness with an omnipotent King." },
      { surah: "Aal-i-Imraan", ayah: 26, arabic: "قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation: "Say, ‘O Allah, Master of all sovereignty! You give sovereignty to whomever You wish, and strip of sovereignty whomever You wish; You make mighty whomever You wish, and You degrade whomever You wish; all choice is in Your hand. Indeed You have power over all things.’" },
      { surah: "Yaseen", ayah: 83, arabic: "فَسُبْحَانَ الَّذِي بِيَدِهِ مَلَكُوتُ كُلِّ شَيْءٍ وَإِلَيْهِ تُرْجَعُونَ", translation: "So immaculate is He in whose hand is the dominion of all things, and to whom you shall be brought back." }
    ],
    videoUrl: null
  },

  /* ─── 33 ─── */
  {
    id: 8,
    no: 33,
    ar: 'الْعَزِيز',
    transliteration: 'Al-Aziz',
    meaningEn: 'The Almighty',
    tafsirAr: 'العزيز: القوي الذي لا يُغلب، الغالب على أمره، لا يعجزه شيء في الأرض ولا في السماء.',
    tafsirEn: 'Al-Aziz: The invincible Almighty who cannot be overcome — nothing in the heavens or earth can thwart His will.',
        about: "The root word of this Attribute is `izz, might, power, strength, victory, elevation, non-submission. Al-`Aziz is the One Who Alone has all honour; He is never humiliated, nor is He ever wronged; neither imagination nor intellect can ever conceive Him. He is the One Who cannot be overcome or in any way harmed, the One Who has no peer nor a similitude, Who is very much needed, Who is victorious and is never vanquished, the Mighty, the Omnipotent Who can never be reached. The Messenger of Allah used to say, \"I seek refuge with Your Honour, for You are the One Who is the One and Only God Who never dies, while the jinns and men die.\"",
        aboutAr: "أصل هذه الصفة «العز»، وهو القوة والغلبة والرفعة والامتناع. والعزيز هو الذي له وحده كل عز، لا يُذَل ولا يُظلم، ولا يُحيط به خيال ولا عقل. وهو الذي لا يُغلب ولا يُضام، ولا نظير له ولا شبيه، وهو الذي يُفتقر إليه، الغالب الذي لا يُغلب، القوي القاهر الذي لا يُنال. وكان رسول الله ﷺ يقول: «أعوذ بعزتك، لا إله إلا أنت الحي الذي لا يموت، والجن والإنس يموتون».",
    quran: [
      { surah: "An-Naml", ayah: 9, arabic: "يَا مُوسَىٰ إِنَّهُ أَنَا اللَّهُ الْعَزِيزُ الْحَكِيمُ", translation: "‘O Moses! Indeed I am Allah, the All-mighty, the All-wise.’" },
      { surah: "Yaseen", ayah: 14, arabic: "إِذْ أَرْسَلْنَا إِلَيْهِمُ اثْنَيْنِ فَكَذَّبُوهُمَا فَعَزَّزْنَا بِثَالِثٍ فَقَالُوا إِنَّا إِلَيْكُمْ مُرْسَلُونَ", translation: "When We sent to them two [apostles], they impugned both of them. Then We reinforced them with a third, and they said, ‘We have indeed been sent to you.’" },
      { surah: "Al-Maaida", ayah: 118, arabic: "إِنْ تُعَذِّبْهُمْ فَإِنَّهُمْ عِبَادُكَ ۖ وَإِنْ تَغْفِرْ لَهُمْ فَإِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ", translation: "If You punish them, they are indeed Your creatures; but if You forgive them, You are indeed the All-mighty, the All-wise.’" },
      { surah: "Al-Jaathiya", ayah: 37, arabic: "وَلَهُ الْكِبْرِيَاءُ فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "To Him belongs all supremacy in the heavens and the earth, and He is the All-mighty, the All-wise." },
      { surah: "Al-Munaafiqoon", ayah: 8, arabic: "يَقُولُونَ لَئِنْ رَجَعْنَا إِلَى الْمَدِينَةِ لَيُخْرِجَنَّ الْأَعَزُّ مِنْهَا الْأَذَلَّ ۚ وَلِلَّهِ الْعِزَّةُ وَلِرَسُولِهِ وَلِلْمُؤْمِنِينَ وَلَٰكِنَّ الْمُنَافِقِينَ لَا يَعْلَمُونَ", translation: "They say, ‘When we return to the city, the mighty will surely expel the weak from it.’ Yet all might belongs to Allah and His Apostle and the faithful, but the hypocrites do not know." },
      { surah: "As-Saaffaat", ayah: 180, arabic: "سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ", translation: "Clear is your Lord, the Lord of Might, of whatever they allege [concerning Him]." },
      { surah: "Saad", ayah: 82, arabic: "قَالَ فَبِعِزَّتِكَ لَأُغْوِيَنَّهُمْ أَجْمَعِينَ", translation: "He said, ‘By Your might, I will surely pervert them," }
    ],
    videoUrl: null
  },

  /* ─── 34 ─── */
  {
    id: 7,
    no: 34,
    ar: 'الْمُهَيْمِن',
    transliteration: 'Al-Muhaymin',
    meaningEn: 'The Guardian, The Protector',
    tafsirAr: 'المهيمن: الرقيب على كل شيء، الحفيظ لكل شيء، لا يعزب عن علمه شيء.',
    tafsirEn: 'Al-Muhaymin: The Watcher over all things, the Preserver of everything — nothing escapes His knowledge.',
        about: "\"Al-Muhaimin\" means that He is the One Who oversees His servants' actions, Who provides them with sustenance, and decrees their life-spans. He does so through His knowledge, control, and protection. Anyone who oversees something is its guardian; so he has full power over it. These Attributes can never be present in their absolute meaning except in Allah. Al-Khalil ibn Ahmed al-Farahidi says that \"al-Mu'min\" means: the One Who ever watches, Who ever protects. It is common in Arabic to describe someone as \"muhaimin\" if he protects someone else or is his guardian. Al-Mibrad explains its meaning as: the One Who is most kind and compassionate. Arabs describe the bird that stretches its wings to protect its young as being \"muhaimin\" over them. Al-Hassan al-Basri says it means the Guardian Who testifies to one's truth. Applied to the Almighty, it may carry one of two meanings: His testimony by word, hence His testimony informing us about His messengers being truthful, and His empowering those messengers to produce miracles, thus testifying to their truthfulness. Al-Muhaimin is the One Who encompasses in His knowledge the management of the affairs of all His creation from the smallest atom to the largest planet in the cosmos.",
        aboutAr: "«المهيمن» يعني: أنه الرقيب على أفعال عباده، الرازق لهم، المقدر لآجالهم. ويفعل ذلك بعلمه وسلطانه وحفظه. وكل من راقب شيئًا فهو مهيمن عليه، له تمام السلطة عليه. وهذه الصفات بمعناها المطلق لا تكون إلا لله. قال الخليل بن أحمد الفراهيدي إن «المهيمن» يعني: الرقيب الذي لا يغفل، الحافظ الذي لا يضيع. ويجري في العربية وصف الرجل بـ«مهيمن» إذا كان حافظًا لغيره أو وليًّا عليه. وشرح المبرد معناه بأنه: البر الرحيم. وتقول العرب للطائر الذي يبسط جناحيه ليحمي فراخه: هو «مهيمن» عليها. وقال الحسن البصري: معناه الحافظ الشهيد على صدق العبد. وإذا أُطلق على الله تعالى احتمل معنيين: شهادته بالقول، أي إخبارُه بصدق رسله، وتمكينُه إياهم من المعجزات شهادةً بصدقهم. والمهيمن هو الذي أحاط علمه بتدبير شؤون خلقه جميعًا، من أصغر ذرة إلى أكبر كوكب في الكون.",
    quran: [
      { surah: "Al-Hashr", ayah: 23, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah—there is no god except Him—the Sovereign, the All-holy, the All-benign, the Securer, the All-conserver, the All-mighty, the All-compeller, and the All-magnanimous. Clear is Allah of any partners that they may ascribe [to Him]!" },
      { surah: "Yunus", ayah: 61, arabic: "وَمَا تَكُونُ فِي شَأْنٍ وَمَا تَتْلُو مِنْهُ مِنْ قُرْآنٍ وَلَا تَعْمَلُونَ مِنْ عَمَلٍ إِلَّا كُنَّا عَلَيْكُمْ شُهُودًا إِذْ تُفِيضُونَ فِيهِ ۚ وَمَا يَعْزُبُ عَنْ رَبِّكَ مِنْ مِثْقَالِ ذَرَّةٍ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَلَا أَصْغَرَ مِنْ ذَٰلِكَ وَلَا أَكْبَرَ إِلَّا فِي كِتَابٍ مُبِينٍ", translation: "You do not engage in any work, neither do you recite any part of the Quran, nor do you perform any deed without Our being witness over you when you are engaged therein. Not an atom’s weight escapes your Lord in the earth or in the sky, nor [is there] anything smaller than that nor bigger, but it is in a manifest Book." }
    ],
    videoUrl: null
  },

  /* ─── 35 ─── */
  {
    id: 11,
    no: 35,
    ar: 'الْخَالِق',
    transliteration: 'Al-Khaliq',
    meaningEn: 'The Creator',
    tafsirAr: 'الخالق: الذي خلق كل شيء وخلقه على غير مثال سابق، المبدع لكل ما سواه.',
    tafsirEn: 'Al-Khaliq: The One who creates everything from nothing, the originator of all that exists.',
        about: "\"Al-Khaliq\" is derived from khalq, creating. Allah, al-Khaliq, the Creator, is the One Who brings things into existence after their non-existence, Who invents and innovates without a prior model. Some scholars say that al-Khaliq is the One Who creates things out of naught then bestows upon them their characteristics of movement and other qualities. Others say that He is the One Who invents whatever the eyes can see, Who perfects their creation. Still others say that He is the One Who determined the measure of all things when they were enshrouded by void, perfecting them by His bounties and goodness, bringing them into existence according to His will, desire and wisdom. Anyone who thinks that there is anyone else besides Him who creates is indeed one who commits kufr, apostasy, blasphemy, disbelief.",
        aboutAr: "«الخالق» مشتق من الخلق. والله الخالق هو الذي يُوجد الأشياء بعد عدمها، ويبدع ويبتدع من غير مثال سابق. قال بعض العلماء: الخالق هو الذي يُوجد الأشياء من العدم ثم يخلع عليها صفات الحركة وغيرها من الصفات. وقال آخرون: هو الذي يبدع كل ما تُبصره العيون ويُتقن خلقه. وقال غيرهم: هو الذي قدَّر مقادير الأشياء حين كانت في طي العدم، وأكملها بنعمه وخيره، وأوجدها وفق إرادته ومشيئته وحكمته. ومن اعتقد أن خالقًا غير الله فهو كافر مرتد.",
    quran: [
      { surah: "Al-Hashr", ayah: 24, arabic: "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "He is Allah, the Creator, the Maker, and the Former. To Him belong the Best Names. Whatever there is in the heavens and the earth glorifies Him and He is the All-mighty, the All-wise." },
      { surah: "Al-An'aam", ayah: 102, arabic: "ذَٰلِكُمُ اللَّهُ رَبُّكُمْ ۖ لَا إِلَٰهَ إِلَّا هُوَ ۖ خَالِقُ كُلِّ شَيْءٍ فَاعْبُدُوهُ ۚ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ وَكِيلٌ", translation: "That is Allah, your Lord, there is no god except Him, the creator of all things; so worship Him. He watches over all things." },
      { surah: "Faatir", ayah: 3, arabic: "يَا أَيُّهَا النَّاسُ اذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ ۚ هَلْ مِنْ خَالِقٍ غَيْرُ اللَّهِ يَرْزُقُكُمْ مِنَ السَّمَاءِ وَالْأَرْضِ ۚ لَا إِلَٰهَ إِلَّا هُوَ ۖ فَأَنَّىٰ تُؤْفَكُونَ", translation: "O mankind! Remember Allah’s blessing upon you! Is there any creator other than Allah who provides for you from the sky and the earth? There is no god except Him. So where do you stray?" },
      { surah: "Yaseen", ayah: 81, arabic: "أَوَلَيْسَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِقَادِرٍ عَلَىٰ أَنْ يَخْلُقَ مِثْلَهُمْ ۚ بَلَىٰ وَهُوَ الْخَلَّاقُ الْعَلِيمُ", translation: "Is not He who created the heavens and the earth able to create the like of them? Yes indeed! He is the All-creator, the All-knowing." },
      { surah: "Al-Muminoon", ayah: 14, arabic: "ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا ثُمَّ أَنْشَأْنَاهُ خَلْقًا آخَرَ ۚ فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ", translation: "Then We created the drop of fluid as a clinging mass. Then We created the clinging mass as a fleshy tissue. Then We created the fleshy tissue as bones. Then We clothed the bones with flesh. Then We produced him as [yet] another creature. So blessed is Allah, the best of creators!" },
      { surah: "Al-A'raaf", ayah: 54, arabic: "إِنَّ رَبَّكُمُ اللَّهُ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ يُغْشِي اللَّيْلَ النَّهَارَ يَطْلُبُهُ حَثِيثًا وَالشَّمْسَ وَالْقَمَرَ وَالنُّجُومَ مُسَخَّرَاتٍ بِأَمْرِهِ ۗ أَلَا لَهُ الْخَلْقُ وَالْأَمْرُ ۗ تَبَارَكَ اللَّهُ رَبُّ الْعَالَمِينَ", translation: "Indeed your Lord is Allah, who created the heavens and the earth in six days, and then settled on the Throne. He draws the night’s cover over the day, which pursues it swiftly, and [He created] the sun, the moon, and the stars, [all of them] disposed by His command. Look! All creation and command belong to Him. Blessed is Allah, the Lord of all the worlds." }
    ],
    videoUrl: null
  },

  /* ─── 36 ─── */
  {
    id: 13,
    no: 36,
    ar: 'الْمُصَوِّر',
    transliteration: 'Al-Musawwir',
    meaningEn: 'The Fashioner of Forms',
    tafsirAr: 'المصور: الذي صوّر كل مخلوق على صورة خاصة، لا يشبهه فيها غيره.',
    tafsirEn: 'Al-Musawwir: The One who shapes each creature in its own unique form, giving every creation its distinct appearance.',
        about: "Al-Musawwir is the One Who fashions, Who gives something its distinctive form and shape. The One Who invents the forms and shapes of whatever He creates, Who beautifies them according to His wisdom, giving everything its own distinctive shape and form. He creates humans in different forms and shapes, making some of them different from others in physique, size, complexion, etc. Whenever the Messenger of Allah prostrated, he used to say, \"Lord! To You have I prostrated, in You have I believed, and to You have I submitted! My countenance has prostrated to the One Who created it and shaped it, Who created hearing and vision for it; so, blessed is Allah, the best of creators!\"",
        aboutAr: "المصوِّر هو الذي يُنشئ الصور ويمنح كل شيء صورته وهيئته المميزة. هو الذي يبتدع صور ما يخلقه وأشكاله، ويُجمِّلها بحكمته، ويجعل لكل شيء صورته الخاصة. يخلق البشر في صور وهيئات مختلفة، ويُميِّز بعضهم عن بعض في البنية والحجم واللون وغير ذلك. وكان رسول الله ﷺ إذا سجد قال: «اللهم لك سجدت، وبك آمنت، ولك أسلمت، سجد وجهي للذي خلقه وصوره، وشق سمعه وبصره، تبارك الله أحسن الخالقين».",
    quran: [
      { surah: "Al-Hashr", ayah: 24, arabic: "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "He is Allah, the Creator, the Maker, and the Former. To Him belong the Best Names. Whatever there is in the heavens and the earth glorifies Him and He is the All-mighty, the All-wise." },
      { surah: "Al-Ghaafir", ayah: 64, arabic: "اللَّهُ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ قَرَارًا وَالسَّمَاءَ بِنَاءً وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ وَرَزَقَكُمْ مِنَ الطَّيِّبَاتِ ۚ ذَٰلِكُمُ اللَّهُ رَبُّكُمْ ۖ فَتَبَارَكَ اللَّهُ رَبُّ الْعَالَمِينَ", translation: "It is Allah who made for you the earth an abode and the sky a canopy. He formed you and perfected your forms, and provided you with all the good things. That is Allah, your Lord! Blessed is Allah, Lord of all the worlds!" },
      { surah: "Al-Infitaar", ayah: 8, arabic: "فِي أَيِّ صُورَةٍ مَا شَاءَ رَكَّبَكَ", translation: "and composed you in any form that He wished?" },
      { surah: "Aal-i-Imraan", ayah: 6, arabic: "هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ", translation: "It is He who forms you in the wombs [of your mothers] however He wishes. There is no god except Him, the All-mighty, the All-wise." },
      { surah: "Ar-Room", ayah: 22, arabic: "وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِلْعَالِمِينَ", translation: "Among His signs is the creation of the heavens and the earth, and the difference of your languages and colours. There are indeed signs in that for those who know." },
      { surah: "Al-Muminoon", ayah: 12, arabic: "وَلَقَدْ خَلَقْنَا الْإِنْسَانَ مِنْ سُلَالَةٍ مِنْ طِينٍ", translation: "Certainly We created man from an extract of clay." },
      { surah: "Al-A'raaf", ayah: 11, arabic: "وَلَقَدْ خَلَقْنَاكُمْ ثُمَّ صَوَّرْنَاكُمْ ثُمَّ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ لَمْ يَكُنْ مِنَ السَّاجِدِينَ", translation: "Certainly We created you, then We formed you, then We said to the angels, ‘Prostrate before Adam.’ So they [all] prostrated, but not Iblis: he was not among those who prostrated." },
      { surah: "At-Taghaabun", ayah: 3, arabic: "خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ وَصَوَّرَكُمْ فَأَحْسَنَ صُوَرَكُمْ ۖ وَإِلَيْهِ الْمَصِيرُ", translation: "He created the heavens and the earth with consummate wisdom, and He formed you and perfected your forms, and toward Him is your destination." },
      { surah: "Al-Infitaar", ayah: 6, arabic: "يَا أَيُّهَا الْإِنْسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ", translation: "O man! What has deceived you about your generous Lord," },
      { surah: "An-Najm", ayah: 45, arabic: "وَأَنَّهُ خَلَقَ الزَّوْجَيْنِ الذَّكَرَ وَالْأُنْثَىٰ", translation: "that it is He who created the mates, the male and the female," }
    ],
    videoUrl: null
  },

  /* ─── 37 ─── */
  {
    id: 12,
    no: 37,
    ar: 'الْبَارِئ',
    transliteration: 'Al-Bari\'',
    meaningEn: 'The Originator',
    tafsirAr: 'البارئ: الذي برأ الخلق أي خلقهم بريئًا من التفاوت والاختلاف على غير مثال.',
    tafsirEn: 'Al-Bari\': The Originator who brings creation into being without any prior model, flaw, or discrepancy.',
        about: "\"Al-Bari\" refers to the One Who brings about something out of nothing, the One Who creates something which was never there before. One who knows the real meaning of \"al-Bari\", therefore, is one whose heart is not affected by events, nor can momentous events overtake him by surprise. It is also said that anyone who comes to know Who al-Bari really is will dissociate himself from claiming to have anything to do with his own form or shape, fearing his Creator's Might, knowing that he is not doing Him a favour by worshipping and obeying Him. It is also said that He is the One Who has dissociated Himself from everyone else, the One Who is never surprised by whatever events take place. It is also said that anyone who recognizes Him as al-Bari will dissociate himself from committing anything prohibitive, seeking refuge with the King, the Most Forgiving One.",
        aboutAr: "«البارئ» هو الذي يُوجد الشيء من العدم، ويخلق ما لم يكن موجودًا من قبل. فمن عرف حقيقة معنى «البارئ» طمأن قلبه ولم تُرَعْه الحوادث ولا تفجؤه الخطوب. وقيل: من عرف حقيقة البارئ تبرأ من ادعاء أن له يدًا في صورته أو هيئته، خائفًا من عزة خالقه، عالمًا أنه لا يتفضل على ربه بعبادته وطاعته. وقيل: هو الذي تبرأ من كل شيء سواه، ولا يفجؤه حادث من الحوادث. وقيل أيضًا: من عرفه بالبارئ تبرأ من ارتكاب كل محظور، مستعيذًا بالملك الغفار.",
    quran: [
      { surah: "Al-Hashr", ayah: 24, arabic: "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "He is Allah, the Creator, the Maker, and the Former. To Him belong the Best Names. Whatever there is in the heavens and the earth glorifies Him and He is the All-mighty, the All-wise." },
      { surah: "Ash-Shu'araa", ayah: 78, arabic: "الَّذِي خَلَقَنِي فَهُوَ يَهْدِينِ", translation: "who created me, it is He who guides me," }
    ],
    videoUrl: null
  },

  /* ─── 38 ─── */
  {
    id: 9,
    no: 38,
    ar: 'الْجَبَّار',
    transliteration: 'Al-Jabbar',
    meaningEn: 'The Compeller, The Restorer',
    tafsirAr: 'الجبار: الذي يجبر الكسير، ويغني الفقير، ويصلح كل شيء بجبروته وقهره.',
    tafsirEn: 'Al-Jabbar: The One who mends every broken thing, enriches the poor, and restores all affairs through His might.',
        about: "\"Al-Jabbar\" is the One Who not only mends what is broken but also enriches the one who is incapacitated by poverty and want. In short, He is the One Who repairs everything broken or impaired. Abdullah ibn `Abbas says that al-Jabbar is the Great King, while Ibn al-Anbari says that al-Jabbar is the One Who is beyond anyone's reach. Others have said that \"al-Jabbar\" means the One Who cannot be harmed by any mighty oppressor, and nobody can dispute with Him about anything. It is said that \"al-Jabbar\" conveys the same meaning conveyed by the Attribute \"al-Mutakabbir,\" the Proud or the Supreme One. Pride and Supremacy are commendable Attributes only when applied to Allah. If applied to anyone else, on the other hand, they become abominable qualities. It is also said that the meaning of \"al-Jabbar\" connotes: the One Who forces His will on others. Nothing can happen in His domain except whatever He pleases, whether His beings like it or not. Or it may mean the One Who repairs, improves, or reforms, as is the analogy with one who mends, say, a broken limb.",
        aboutAr: "«الجبّار» هو الذي لا يجبر الكسر فحسب، بل يُغني من أعجزه الفقر والحاجة. وهو بإيجاز: الذي يُصلح كل مكسور أو معطوب. قال عبد الله بن عباس: الجبار هو الملك العظيم. وقال ابن الأنباري: الجبار هو الذي لا يناله أحد. وقيل: الجبار هو الذي لا يضره جبار عنيد، ولا ينازعه أحد في شيء. وقيل إن «الجبار» يحمل معنى صفة «المتكبر»، أي العظيم الأعلى. والكبرياء والعظمة صفتان محمودتان إذا أُطلقتا على الله وحده، فإذا وُصف بهما غيره صارتا صفتين مذمومتين. وقيل أيضًا إن معنى «الجبار»: الذي يُجبر خلقه على ما يشاء، فلا يقع في ملكه إلا ما أراد، أحبَّ خلقُه أم كرهوا. وقد يعني أيضًا: الذي يُصلح ويُحسِّن ويقوِّم، كما يُقال لمن يُصلح عظمًا مكسورًا.",
    quran: [
      { surah: "Al-Hashr", ayah: 23, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah—there is no god except Him—the Sovereign, the All-holy, the All-benign, the Securer, the All-conserver, the All-mighty, the All-compeller, and the All-magnanimous. Clear is Allah of any partners that they may ascribe [to Him]!" },
      { surah: "Ar-Rahmaan", ayah: 10, arabic: "وَالْأَرْضَ وَضَعَهَا لِلْأَنَامِ", translation: "And the earth—He laid it out for mankind." }
    ],
    videoUrl: null
  },

  /* ─── 39 ─── */
  {
    id: 5,
    no: 39,
    ar: 'السَّلَام',
    transliteration: 'As-Salam',
    meaningEn: 'The Source of Peace',
    tafsirAr: 'السلام: السالم من كل عيب، ومنه السلام لخلقه، أي الناجي بسلامته من كل شر.',
    tafsirEn: 'As-Salam: The One free from every defect, from whom all peace emanates, and in whom every safety is found.',
        about: "\"Al-Salam\" means: the One Who is free from defect and shortcoming, Whose qualities are above deficiency, Whose deeds are free from evil. Since He is as such, there can be neither peace nor security in existence without Him.",
        aboutAr: "«السلام» يعني: المنزه عن كل عيب ونقص، الذي صفاته فوق كل نقص، وأفعاله خالية من كل شر. وبما أنه كذلك، فلا سلام في الوجود ولا أمن إلا به سبحانه.",
    quran: [
      { surah: "Al-Hashr", ayah: 23, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah—there is no god except Him—the Sovereign, the All-holy, the All-benign, the Securer, the All-conserver, the All-mighty, the All-compeller, and the All-magnanimous. Clear is Allah of any partners that they may ascribe [to Him]!" },
      { surah: "Yunus", ayah: 25, arabic: "وَاللَّهُ يَدْعُو إِلَىٰ دَارِ السَّلَامِ وَيَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ", translation: "Allah invites to the abode of peace, and He guides whomever He wishes to a straight path." },
      { surah: "Al-Waaqia", ayah: 90, arabic: "وَأَمَّا إِنْ كَانَ مِنْ أَصْحَابِ الْيَمِينِ", translation: "And if he be of the People of the Right Hand," },
      { surah: "Maryam", ayah: 15, arabic: "وَسَلَامٌ عَلَيْهِ يَوْمَ وُلِدَ وَيَوْمَ يَمُوتُ وَيَوْمَ يُبْعَثُ حَيًّا", translation: "Peace be to him, the day he was born, and the day he dies, and the day he is raised alive!" },
      { surah: "Al-Baqara", ayah: 208, arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ", translation: "O you who have faith! Enter into submission, all together, and do not follow in Satan’s steps; he is indeed your manifest enemy." },
      { surah: "Al-Anfaal", ayah: 61, arabic: "وَإِنْ جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا وَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّهُ هُوَ السَّمِيعُ الْعَلِيمُ", translation: "If they incline toward peace, then you [too] incline toward it, and put your trust in Allah. Indeed He is the All-hearing, the All-knowing." },
      { surah: "Al-Furqaan", ayah: 63, arabic: "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا", translation: "The servants of the All-beneficent are those who walk humbly on the earth, and when the ignorant address them, say, ‘Peace!’" },
      { surah: "Al-An'aam", ayah: 54, arabic: "وَإِذَا جَاءَكَ الَّذِينَ يُؤْمِنُونَ بِآيَاتِنَا فَقُلْ سَلَامٌ عَلَيْكُمْ ۖ كَتَبَ رَبُّكُمْ عَلَىٰ نَفْسِهِ الرَّحْمَةَ ۖ أَنَّهُ مَنْ عَمِلَ مِنْكُمْ سُوءًا بِجَهَالَةٍ ثُمَّ تَابَ مِنْ بَعْدِهِ وَأَصْلَحَ فَأَنَّهُ غَفُورٌ رَحِيمٌ", translation: "When those who have faith in Our signs come to you, say, ‘Peace to you! Your Lord has made mercy incumbent upon Himself: whoever of you commits an evil [deed] out of ignorance and then repents after that and reforms, then He is indeed all-forgiving, all-merciful.’" },
      { surah: "Az-Zukhruf", ayah: 89, arabic: "فَاصْفَحْ عَنْهُمْ وَقُلْ سَلَامٌ ۚ فَسَوْفَ يَعْلَمُونَ", translation: "So disregard them, and say, ‘Peace!’ Soon they will know." },
      { surah: "Al-An'aam", ayah: 127, arabic: "لَهُمْ دَارُ السَّلَامِ عِنْدَ رَبِّهِمْ ۖ وَهُوَ وَلِيُّهُمْ بِمَا كَانُوا يَعْمَلُونَ", translation: "For them shall be the abode of peace near their Lord and He will be their guardian because of what they used to do." },
      { surah: "Al-Ahzaab", ayah: 44, arabic: "تَحِيَّتُهُمْ يَوْمَ يَلْقَوْنَهُ سَلَامٌ ۚ وَأَعَدَّ لَهُمْ أَجْرًا كَرِيمًا", translation: "The day they encounter Him, their greeting will be, ‘Peace,’ and He holds in store for them a noble reward." },
      { surah: "Ar-Ra'd", ayah: 23, arabic: "جَنَّاتُ عَدْنٍ يَدْخُلُونَهَا وَمَنْ صَلَحَ مِنْ آبَائِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ ۖ وَالْمَلَائِكَةُ يَدْخُلُونَ عَلَيْهِمْ مِنْ كُلِّ بَابٍ", translation: "the Gardens of Eden, which they will enter along with whoever is righteous from among their forebears, their spouses, and their descendants, and the angels will call on them from every door:" }
    ],
    videoUrl: null
  },

  /* ─── 40 ─── */
  {
    id: 4,
    no: 40,
    ar: 'الْقُدُّوس',
    transliteration: 'Al-Quddus',
    meaningEn: 'The Most Holy',
    tafsirAr: 'القدوس: المنزّه عن كل عيب ونقص، الموصوف بصفات الكمال والجلال.',
    tafsirEn: 'Al-Quddus: The utterly pure, free from every defect or imperfection, described with the attributes of absolute perfection and majesty.',
        about: "\"Al-Qudoos\" means: the One Whose characteristics cannot be conceived by the senses, nor can He be conceived by imagination, nor can He be realized by any mind or reason or judged by any intellect. Linguistically, it is derived from \"quds,\" purity or cleanness. \"Al-bayt al-muqaddas\" means the Purified House, the one in which people purify themselves from the filth of sins. Al-Qudds is the One Who is above need and Whose Attributes are above being deficient. He is the One Who purifies the souls against sinning, Who takes the wicked by their forelocks, Who is above being limited to space or time.",
        aboutAr: "«القدوس» يعني: الذي لا تُدرك صفاتُه بالحواس، ولا يتصوره الخيال، ولا يُحيط به عقل أو فكر، ولا يقضي عليه حكم عقل. وهو في اللغة مشتق من «القُدس» أي الطهارة والنقاء. و«البيت المقدس» يعني البيت المطهر الذي يتطهر فيه الناس من دنس الذنوب. والقدوس هو المنزه عن الحاجة، الذي صفاته فوق كل نقص. هو الذي يطهر النفوس من المعاصي، ويأخذ الأشقياء بنواصيهم، وهو سبحانه منزه عن أن يُحدَّ بمكان أو زمان.",
    quran: [
      { surah: "Al-Jumu'a", ayah: 1, arabic: "يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ الْمَلِكِ الْقُدُّوسِ الْعَزِيزِ الْحَكِيمِ", translation: "Whatever there is in the heavens and in the earth glorifies Allah, the Sovereign, the All-holy, the All-mighty, the All-wise." },
      { surah: "Al-Hashr", ayah: 23, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah—there is no god except Him—the Sovereign, the All-holy, the All-benign, the Securer, the All-conserver, the All-mighty, the All-compeller, and the All-magnanimous. Clear is Allah of any partners that they may ascribe [to Him]!" }
    ],
    videoUrl: null
  },

  /* ─── 41 ─── */
  {
    id: 73,
    no: 41,
    ar: 'الْأَوَّل',
    transliteration: 'Al-Awwal',
    meaningEn: 'The First',
    tafsirAr: 'الأول: الذي ليس قبله شيء، الأزلي الذي لا بداية له، كان ولا شيء معه.',
    tafsirEn: 'Al-Awwal: The One before whom nothing existed — eternal, without beginning, present when nothing else was.',
        about: "The Attribute \"al-Awwal\" means: the One upon Whom all others rely, the One Who advances all others. Applied to the Almighty, it means: He was never preceded in existence by anyone at all; He does not need anyone else at all; He is Independent of everything and everyone.",
        aboutAr: "صفة «الأول» تعني: الذي يعتمد عليه كل شيء، ويُقدِّم كل شيء. وإذا أُطلقت على الله تعالى فإنها تعني: لم يسبقه في الوجود أحد، ولا يحتاج إلى أحد، وهو الغني عن كل شيء وكل أحد.",
    quran: [
      { surah: "Al-Hadid", ayah: 3, arabic: "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "He is the First and the Last, the Manifest and the Hidden, and He has knowledge of all things." },
      { surah: "Al-Waaqia", ayah: 60, arabic: "نَحْنُ قَدَّرْنَا بَيْنَكُمُ الْمَوْتَ وَمَا نَحْنُ بِمَسْبُوقِينَ", translation: "We have ordained death among you, and We are not to be outmaneuvered" }
    ],
    videoUrl: null
  },

  /* ─── 42 ─── */
  {
    id: 74,
    no: 42,
    ar: 'الْآخِر',
    transliteration: 'Al-Akhir',
    meaningEn: 'The Last',
    tafsirAr: 'الآخر: الذي ليس بعده شيء، الباقي بعد فناء الخلق، لا نهاية له.',
    tafsirEn: 'Al-Akhir: The One after whom nothing exists — remaining after all creation perishes, without end.',
        about: "Al-Akhir is the Last without having to have a first, the Last in His Attribute of eternity and perpetuity; He postpones anything that is to come later. He is the Last by virtue of being above any adjectives whereby He may be described, the Last above extinction. He is the Last without anyone having delayed Him and made Him so, and He is the Last due to His sustaining us. He is the Last according to the rule of necessity: He is the First to grant guidance; He is the Last to look after those whom He guides.",
        aboutAr: "الآخر هو الأخير بلا أول، الآخر بصفة الأبدية والدوام. يُؤخر ما يشاء أن يتأخر. وهو الآخر من حيث تنزيهه عن كل وصف يوصف به، الآخر فوق الفناء. وهو الآخر بلا مُؤخِّر أخَّره، والآخر لقيامه علينا. وهو الآخر بحكم الضرورة: هو الأول في هدايته، والآخر في رعاية من هداه.",
    quran: [
      { surah: "Al-Hadid", ayah: 3, arabic: "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "He is the First and the Last, the Manifest and the Hidden, and He has knowledge of all things." }
    ],
    videoUrl: null
  },

  /* ─── 43 ─── */
  {
    id: 10,
    no: 43,
    ar: 'الْمُتَكَبِّر',
    transliteration: 'Al-Mutakabbir',
    meaningEn: 'The Supreme, The Majestic',
    tafsirAr: 'المتكبر: المتعالي عن صفات الخلق، ذو الكبرياء والعظمة، لا يجوز لأحد أن يتكبر عليه.',
    tafsirEn: 'Al-Mutakabbir: Exalted above all creation, possessor of true greatness and majesty — none may claim supremacy over Him.',
        about: "Al-Mutakabbir is the One Who possesses all greatness, Who is above having any of the qualities of His creatures, Who is above being harmed by the oppressors among His creation, Whose greatness and pride are the super-most. He is too great to be deficient in anything or in need for anyone or anything, the One Who is above having any of the characteristics and attributes of His creatures, the One Who Alone has all greatness and pride. None besides Him is justified to conceive himself as great, or as mighty, or as the sovereign. He is the One Who is too Holy to be afflicted by any calamity; so, no greatness is justified for anyone besides Him; He is the One Who has all might and kingdom. This Attribute means: the One Who has combined in Him, and Who rightly deserves so, all the attributes of greatness, perfection, pride and glory, all at the same time.",
        aboutAr: "المتكبر هو الذي له كل عظمة، المنزه عن صفات خلقه، المتعالي عن أن يضره ظالم من خلقه، الذي عظمته وكبرياؤه في أعلى المراتب. وهو أعظم من أن يلحقه نقص أو يحتاج إلى أحد أو شيء، المنزه عن أن يتصف بشيء من صفات خلقه، الذي له وحده العظمة والكبرياء. ولا يحق لأحد سواه أن يرى نفسه عظيمًا أو عزيزًا أو صاحب سلطان. وهو القدوس الذي لا تصيبه مصيبة، فلا عظمة لأحد غيره، وهو صاحب العزة والملك. وهذه الصفة تعني: الذي اجتمعت فيه صفات العظمة والكمال والكبرياء والمجد كلها، وهو أهلٌ لها جميعًا.",
    quran: [
      { surah: "Al-Hashr", ayah: 23, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ", translation: "He is Allah—there is no god except Him—the Sovereign, the All-holy, the All-benign, the Securer, the All-conserver, the All-mighty, the All-compeller, and the All-magnanimous. Clear is Allah of any partners that they may ascribe [to Him]!" },
      { surah: "Al-Ghaafir", ayah: 15, arabic: "رَفِيعُ الدَّرَجَاتِ ذُو الْعَرْشِ يُلْقِي الرُّوحَ مِنْ أَمْرِهِ عَلَىٰ مَنْ يَشَاءُ مِنْ عِبَادِهِ لِيُنْذِرَ يَوْمَ التَّلَاقِ", translation: "Raiser of ranks, Lord of the Throne, He casts the Spirit of His command upon whomever of His servants that He wishes, that he may warn [people] of the Day of Encounter." },
      { surah: "Al-Jaathiya", ayah: 37, arabic: "وَلَهُ الْكِبْرِيَاءُ فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "To Him belongs all supremacy in the heavens and the earth, and He is the All-mighty, the All-wise." },
      { surah: "Al-Ghaafir", ayah: 35, arabic: "الَّذِينَ يُجَادِلُونَ فِي آيَاتِ اللَّهِ بِغَيْرِ سُلْطَانٍ أَتَاهُمْ ۖ كَبُرَ مَقْتًا عِنْدَ اللَّهِ وَعِنْدَ الَّذِينَ آمَنُوا ۚ كَذَٰلِكَ يَطْبَعُ اللَّهُ عَلَىٰ كُلِّ قَلْبِ مُتَكَبِّرٍ جَبَّارٍ", translation: "Those who dispute the signs of Allah without any authority that may have come to them—[that is] greatly outrageous to Allah and to those who have faith. That is how Allah seals the heart of every arrogant tyrant.’" },
      { surah: "An-Nahl", ayah: 29, arabic: "فَادْخُلُوا أَبْوَابَ جَهَنَّمَ خَالِدِينَ فِيهَا ۖ فَلَبِئْسَ مَثْوَى الْمُتَكَبِّرِينَ", translation: "Enter the gates of hell to remain in it [forever]. Evil is the [final] abode of the arrogant.’" },
      { surah: "Az-Zumar", ayah: 60, arabic: "وَيَوْمَ الْقِيَامَةِ تَرَى الَّذِينَ كَذَبُوا عَلَى اللَّهِ وُجُوهُهُمْ مُسْوَدَّةٌ ۚ أَلَيْسَ فِي جَهَنَّمَ مَثْوًى لِلْمُتَكَبِّرِينَ", translation: "On the Day of Resurrection you will see those who attributed lies to Allah with their faces blackened. Is not the [final] abode of the arrogant in hell?" },
      { surah: "Al-Hijr", ayah: 47, arabic: "وَنَزَعْنَا مَا فِي صُدُورِهِمْ مِنْ غِلٍّ إِخْوَانًا عَلَىٰ سُرُرٍ مُتَقَابِلِينَ", translation: "We will remove whatever rancour there is in their breasts; [intimate like] brothers, [they will be reclining] on couches, facing one another." }
    ],
    videoUrl: null
  },

  /* ─── 44 ─── */
  {
    id: 27,
    no: 44,
    ar: 'الْبَصِير',
    transliteration: 'Al-Basir',
    meaningEn: 'The All-Seeing',
    tafsirAr: 'البصير: الذي يرى كل شيء، ولو دقّ وخفي، فيرى أعمال العباد وأحوالهم جميعًا.',
    tafsirEn: 'Al-Basir: The One who sees all things, even the smallest and most hidden — He sees all deeds and states.',
        about: "Al-Baseer sees everything, the apparent and the hidden, without using the faculty of vision. When applied to the Almighty, Glory to Him, vision receives the perfection whereby the qualities of anything that can be seen are realized. Al-Baseer fully knows every visible thing, and to Him the truth in their regard is apparent, evident. He knows where vision trespasses and what the breasts conceal. He sees and oversees; nothing in the high heavens nor in the earth, nor in what is between them both, nor what is under the ground, can ever be concealed from His vision, and He is the ever-Present Who is never absent.",
        aboutAr: "البصير يرى كل شيء، ظاهرًا كان أو باطنًا، من غير جارحة بصر. والبصر إذا أُطلق على الله سبحانه وتعالى نال كمالًا يدرك به صفات كل مبصر. والبصير يعلم كل مرئي علمًا تامًا، والحقيقة عنده ظاهرة جلية. يعلم خائنة الأعين وما تُخفي الصدور. يرى ويراقب، ولا يخفى على بصره شيء في السماوات العلا ولا في الأرض ولا فيما بينهما ولا تحت الثرى، وهو الحاضر الذي لا يغيب.",
    quran: [
      { surah: "Al-Hadid", ayah: 4, arabic: "هُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ ۚ يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا وَمَا يَنْزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا ۖ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ", translation: "It is He who created the heavens and the earth in six days; then settled on the Throne. He knows whatever enters the earth and whatever emerges from it and whatever descends from the sky and whatever ascends to it, and He is with you wherever you may be, and Allah watches what you do." }
    ],
    videoUrl: null
  },

  /* ─── 45 ─── */
  {
    id: 76,
    no: 45,
    ar: 'الْبَاطِن',
    transliteration: 'Al-Batin',
    meaningEn: 'The Hidden',
    tafsirAr: 'الباطن: العالم بكل خفي، القريب من كل شيء، الذي لا تدركه الأبصار ولا تحيط به العقول.',
    tafsirEn: 'Al-Batin: The One aware of every hidden thing, near to all, whom eyes cannot perceive nor minds encompass.',
        about: "\"Al-Batin\" means: the One Who is obscured from the eyes of His creatures due to the intensity of His appearance, the Hidden One due to His Essence that defies the minds and intellects.",
        aboutAr: "«الباطن» يعني: الذي احتجب عن أبصار خلقه لشدة ظهوره، والخفي بذاته التي تعجز عن إدراكها العقول والأفهام.",
    quran: [
      { surah: "Al-Hadid", ayah: 3, arabic: "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "He is the First and the Last, the Manifest and the Hidden, and He has knowledge of all things." },
      { surah: "Luqman", ayah: 20, arabic: "أَلَمْ تَرَوْا أَنَّ اللَّهَ سَخَّرَ لَكُمْ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ وَأَسْبَغَ عَلَيْكُمْ نِعَمَهُ ظَاهِرَةً وَبَاطِنَةً ۗ وَمِنَ النَّاسِ مَنْ يُجَادِلُ فِي اللَّهِ بِغَيْرِ عِلْمٍ وَلَا هُدًى وَلَا كِتَابٍ مُنِيرٍ", translation: "Do you not see that Allah has disposed for you whatever there is in the heavens and whatever there is in the earth and He has showered upon you His blessings, the outward, and the inward? Yet among the people are those who dispute concerning Allah without any knowledge or guidance or an illuminating scripture." },
      { surah: "An-Nahl", ayah: 18, arabic: "وَإِنْ تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا ۗ إِنَّ اللَّهَ لَغَفُورٌ رَحِيمٌ", translation: "If you enumerate Allah’s blessings, you will not be able to count them. Indeed Allah is all-forgiving, all-merciful," },
      { surah: "Ibrahim", ayah: 34, arabic: "وَآتَاكُمْ مِنْ كُلِّ مَا سَأَلْتُمُوهُ ۚ وَإِنْ تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا ۗ إِنَّ الْإِنْسَانَ لَظَلُومٌ كَفَّارٌ", translation: "and He gave you all that you had asked Him. If you enumerate Allah’s blessings, you will not be able to count them. Indeed man is most unfair and ungrateful!" }
    ],
    videoUrl: null
  },

  /* ─── 46 ─── */
  {
    id: 75,
    no: 46,
    ar: 'الظَّاهِر',
    transliteration: 'Az-Zahir',
    meaningEn: 'The Manifest',
    tafsirAr: 'الظاهر: الذي ظهر بأدلته وآياته، وظهر فوق كل شيء بعظمته وقدرته.',
    tafsirEn: 'Az-Zahir: The One made manifest through His signs and evidence, evident above all things by His greatness and power.',
        about: "Az-Zhaahir is the One whose existence is demonstrated in all of the creation. He is the One who subdues all He created and He knows all that is apparent and hidden!",
        aboutAr: "الظاهر هو الذي يتجلى وجوده في جميع الخلق. وهو القاهر لكل ما خلق، يعلم كل ظاهر وباطن!",
    quran: [
      { surah: "Al-Jinn", ayah: 26, arabic: "عَالِمُ الْغَيْبِ فَلَا يُظْهِرُ عَلَىٰ غَيْبِهِ أَحَدًا", translation: "Knower of the Unseen, He does not disclose His [knowledge of the] Unseen to anyone," },
      { surah: "As-Saff", ayah: 14, arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا أَنْصَارَ اللَّهِ كَمَا قَالَ عِيسَى ابْنُ مَرْيَمَ لِلْحَوَارِيِّينَ مَنْ أَنْصَارِي إِلَى اللَّهِ ۖ قَالَ الْحَوَارِيُّونَ نَحْنُ أَنْصَارُ اللَّهِ ۖ فَآمَنَتْ طَائِفَةٌ مِنْ بَنِي إِسْرَائِيلَ وَكَفَرَتْ طَائِفَةٌ ۖ فَأَيَّدْنَا الَّذِينَ آمَنُوا عَلَىٰ عَدُوِّهِمْ فَأَصْبَحُوا ظَاهِرِينَ", translation: "O you who have faith! Be Allah’s helpers, just as Jesus son of Mary said to his disciples, ‘Who will be my helpers for Allah’s sake?’ The Disciples said, ‘We will be Allah’s helpers!’ So a group of the Children of Israel believed, and a group disbelieved. Then We strengthened the faithful against their enemies, and they came to prevail [over them]." }
    ],
    videoUrl: null
  },

  /* ─── 47 ─── */
  {
    id: 26,
    no: 47,
    ar: 'السَّمِيع',
    transliteration: 'As-Sami\'',
    meaningEn: 'The All-Hearing',
    tafsirAr: 'السميع: الذي يسمع كل شيء، لا تخفى عليه دعوة داعٍ، ولا صوت نجوى.',
    tafsirEn: 'As-Sami\': The One who hears all things — no call, no secret whisper escapes His hearing.',
        about: "Al-Samee' is the One - and Only One - Who listens to everything in existence without the use of a faculty for hearing or a hearing aid. Allah hears each and every sound and voice even if it is hidden from us. His hearing encompasses everything: He hears the pleas of those who are in distress; He responds to the supplications of those in need; He helps those who are desperate for help; He hears the praising of those who praise Him, so He rewards them for it, and the supplication of those who plead to Him, so He responds to them. He hears the sound of the black ant walking on a solid rock in the darkest night; and He hears what the hearts contemplate and what scruples penetrate the conscience. His response to the supplication of one person does not distract Him from responding to another; He knows where the vision trespasses and what the breasts conceal; He hears every silent plea; He hears you and me. Nothing on earth or in the heavens can ever be hidden from Him.",
        aboutAr: "السميع هو الوحيد الذي يسمع كل شيء في الوجود من غير جارحة سمع ولا أداة. يسمع الله كل صوت ونبرة وإن خفيت عنا. وسمعه محيط بكل شيء: يسمع استغاثة المكروبين، ويجيب دعاء المحتاجين، ويغيث الملهوفين. يسمع حمد الحامدين فيُثيبهم عليه، ودعاء الداعين فيستجيب لهم. يسمع صوت النملة السوداء على الصخرة الصماء في الليلة الظلماء. ويسمع ما تُحدث به القلوب وما يخالج الضمائر. ولا يشغله إجابة داعٍ عن إجابة آخر. يعلم خائنة الأعين وما تُخفي الصدور. يسمع كل نجوى خفية. يسمعك ويسمعني. ولا يخفى عليه شيء في الأرض ولا في السماء.",
    quran: [
      { surah: "Al-An'aam", ayah: 13, arabic: "وَلَهُ مَا سَكَنَ فِي اللَّيْلِ وَالنَّهَارِ ۚ وَهُوَ السَّمِيعُ الْعَلِيمُ", translation: "To Him belongs whatever abides in the night and the day, and He is the All-hearing, the All-knowing." },
      { surah: "Taa-Haa", ayah: 46, arabic: "قَالَ لَا تَخَافَا ۖ إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ", translation: "He said, ‘Do not be afraid, for I will be with the two of you, hearing and seeing [whatever happens]." },
      { surah: "Az-Zukhruf", ayah: 80, arabic: "أَمْ يَحْسَبُونَ أَنَّا لَا نَسْمَعُ سِرَّهُمْ وَنَجْوَاهُمْ ۚ بَلَىٰ وَرُسُلُنَا لَدَيْهِمْ يَكْتُبُونَ", translation: "Do they suppose that We do not hear their secret thoughts and their secret talks? Yes indeed [We do]! And with them are Our messengers, writing down [everything]." },
      { surah: "Al-Mujaadila", ayah: 1, arabic: "قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ وَاللَّهُ يَسْمَعُ تَحَاوُرَكُمَا ۚ إِنَّ اللَّهَ سَمِيعٌ بَصِيرٌ", translation: "Allah has certainly heard the speech of her who pleads with you about her husband and complains to Allah. Allah hears the conversation between the two of you. Indeed Allah is all-hearing, all-seeing." },
      { surah: "Al-Baqara", ayah: 227, arabic: "وَإِنْ عَزَمُوا الطَّلَاقَ فَإِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ", translation: "But if they resolve on divorce, Allah is indeed all-hearing, all-knowing." }
    ],
    videoUrl: null
  },

  /* ─── 48 ─── */
  {
    id: 82,
    no: 48,
    ar: 'الْعَفُوّ',
    transliteration: 'Al-\'Afuww',
    meaningEn: 'The Pardoner',
    tafsirAr: 'العفو: الذي يعفو عن السيئات، ويمحو الذنوب، ولا يعاقب من أناب إليه.',
    tafsirEn: 'Al-\'Afuww: The One who pardons sins, erases errors, and does not punish those who turn to Him.',
        about: "Al-`Afuww wipes out the traces of sins, removing them by the winds of His forgiveness. He wipes out the sins from the records kept by His guardian angels. He even wipes them out from their (angels') memory and the memory of those who committed them. He abandons punishing the sinners, Who does not remind you of your shortcomings; He is Gracious when He forgives. He protects the heart of the doer of evil against loneliness, sparing him the feeling of shame, and He does not remind him of the evil of what he had done.",
        aboutAr: "العفو يمحو آثار الذنوب ويُزيلها برياح مغفرته. يمحو الذنوب من صحف الملائكة الحفظة. بل يمحوها من ذاكرتهم وذاكرة من ارتكبها. يترك عقوبة المذنبين، ولا يُذكِّرك بعيوبك، وهو لطيف إذا عفا. يحفظ قلب المسيء من الوحشة، ويقيه شعور الخجل، ولا يُذكِّره بسوء ما فعل.",
    quran: [
      { surah: "An-Nisaa", ayah: 99, arabic: "فَأُولَٰئِكَ عَسَى اللَّهُ أَنْ يَعْفُوَ عَنْهُمْ ۚ وَكَانَ اللَّهُ عَفُوًّا غَفُورًا", translation: "Maybe Allah will excuse them, for Allah is all-excusing, all-forgiving." },
      { surah: "An-Nisaa", ayah: 43, arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقْرَبُوا الصَّلَاةَ وَأَنْتُمْ سُكَارَىٰ حَتَّىٰ تَعْلَمُوا مَا تَقُولُونَ وَلَا جُنُبًا إِلَّا عَابِرِي سَبِيلٍ حَتَّىٰ تَغْتَسِلُوا ۚ وَإِنْ كُنْتُمْ مَرْضَىٰ أَوْ عَلَىٰ سَفَرٍ أَوْ جَاءَ أَحَدٌ مِنْكُمْ مِنَ الْغَائِطِ أَوْ لَامَسْتُمُ النِّسَاءَ فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُمْ ۗ إِنَّ اللَّهَ كَانَ عَفُوًّا غَفُورًا", translation: "O you who have faith! Do not approach prayer when you are intoxicated, [not] until you know what you are saying, nor [enter mosques] in the state of ritual impurity until you have washed yourselves, except while passing through. But if you are sick or on a journey, or any of you has come from the toilet, or you have touched women, and you cannot find water, then make your ablution on clean ground and wipe a part of your faces and your hands. Indeed Allah is all-excusing, all-forgiving." },
      { surah: "Al-Hajj", ayah: 60, arabic: "ذَٰلِكَ وَمَنْ عَاقَبَ بِمِثْلِ مَا عُوقِبَ بِهِ ثُمَّ بُغِيَ عَلَيْهِ لَيَنْصُرَنَّهُ اللَّهُ ۗ إِنَّ اللَّهَ لَعَفُوٌّ غَفُورٌ", translation: "So will it be; and whoever retaliates with the like of what he has been made to suffer, and is aggressed against [again] thereafter, Allah will surely help him. Indeed Allah is all-excusing, all-forgiving." },
      { surah: "Al-Mujaadila", ayah: 2, arabic: "الَّذِينَ يُظَاهِرُونَ مِنْكُمْ مِنْ نِسَائِهِمْ مَا هُنَّ أُمَّهَاتِهِمْ ۖ إِنْ أُمَّهَاتُهُمْ إِلَّا اللَّائِي وَلَدْنَهُمْ ۚ وَإِنَّهُمْ لَيَقُولُونَ مُنْكَرًا مِنَ الْقَوْلِ وَزُورًا ۚ وَإِنَّ اللَّهَ لَعَفُوٌّ غَفُورٌ", translation: "As for those of you who repudiate their wives by zihar, they are not their mothers; their mothers are only those who bore them, and indeed they utter an outrage and a lie. Indeed Allah is all-excusing, all-forgiving." },
      { surah: "An-Nisaa", ayah: 149, arabic: "إِنْ تُبْدُوا خَيْرًا أَوْ تُخْفُوهُ أَوْ تَعْفُوا عَنْ سُوءٍ فَإِنَّ اللَّهَ كَانَ عَفُوًّا قَدِيرًا", translation: "Whether you disclose a good [deed that you do] or hide it, or excuse an evil [deed], Allah is indeed all-excusing, all-powerful." }
    ],
    videoUrl: null
  },

  /* ─── 49 ─── */
  {
    id: 30,
    no: 49,
    ar: 'اللَّطِيف',
    transliteration: 'Al-Latif',
    meaningEn: 'The Subtle, The Most Gentle',
    tafsirAr: 'اللطيف: الذي يعلم دقائق الأمور، ويلطف بعباده بطرق لا يعلمها العبد، ويوصله إلى الخير.',
    tafsirEn: 'Al-Latif: The One aware of the subtlest matters, who shows gentleness to His servants in ways they do not perceive, guiding them to good.',
        about: "Al-Lateef pleases His servants when He removes the clouds of His wrath away from them, the One Who is compassionate towards His servants even in matters related to His decree; He knows all hidden matters. He is the One Whose knowledge encompasses everything minute regarding all facts. His will is carried out, the will whereby He protects His creatures. He knows the most intricate of details relevant to interests and their obscurities; He gently makes them reach their destinations. He is Most Kind and Compassionate to His servants even when they are not aware of it; He manages their affairs and wishes everything good for His servants. He desires their ease and makes for them the means of righteousness and goodness attainable. He eases everything difficult, Who joins everything broken.",
        aboutAr: "اللطيف يُفرح عباده حين يزيل عنهم سخطه، وهو الرؤوف بعباده حتى فيما يتعلق بقضائه. يعلم كل خفي. وهو الذي أحاط علمه بكل دقيق من الأمور. تمضي إرادته التي يحفظ بها خلقه. يعلم أدق تفاصيل المصالح وخفاياها، ويوصلها بلطف إلى مقاصدها. هو البر الرحيم بعباده وإن لم يشعروا، يدبر أمورهم ويتمنى لهم كل خير. يريد بهم اليسر، وييسر لهم سبل البر والخير. يسهل كل عسير، ويجبر كل كسير.",
    quran: [
      { surah: "Yusuf", ayah: 100, arabic: "وَرَفَعَ أَبَوَيْهِ عَلَى الْعَرْشِ وَخَرُّوا لَهُ سُجَّدًا ۖ وَقَالَ يَا أَبَتِ هَٰذَا تَأْوِيلُ رُؤْيَايَ مِنْ قَبْلُ قَدْ جَعَلَهَا رَبِّي حَقًّا ۖ وَقَدْ أَحْسَنَ بِي إِذْ أَخْرَجَنِي مِنَ السِّجْنِ وَجَاءَ بِكُمْ مِنَ الْبَدْوِ مِنْ بَعْدِ أَنْ نَزَغَ الشَّيْطَانُ بَيْنِي وَبَيْنَ إِخْوَتِي ۚ إِنَّ رَبِّي لَطِيفٌ لِمَا يَشَاءُ ۚ إِنَّهُ هُوَ الْعَلِيمُ الْحَكِيمُ", translation: "And he seated his parents high upon the throne, and they fell down prostrate before him. He said, ‘Father! This is the fulfillment of my dream of long ago, which my Lord has made come true. He was certainly gracious to me when He brought me out of the prison and brought you over from the desert after that Satan had incited ill feeling between me and my brothers. Indeed my Lord is all-attentive in bringing about what He wishes. Indeed He is the All-knowing, the All-wise.’" },
      { surah: "Al-Mulk", ayah: 14, arabic: "أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ", translation: "Would He who has created not know? And He is the All-attentive, the All-aware." }
    ],
    videoUrl: null
  },

  /* ─── 50 ─── */
  {
    id: 31,
    no: 50,
    ar: 'الْخَبِير',
    transliteration: 'Al-Khabir',
    meaningEn: 'The All-Aware',
    tafsirAr: 'الخبير: العالم بحقائق الأمور وبواطنها، لا يعزب عنه خبر في الأرض ولا في السماء.',
    tafsirEn: 'Al-Khabir: The One who knows the inner realities of all things — no news in heaven or earth escapes Him.',
        about: "Al-Khabeer knows the innermost of everything; nothing takes place in His domain without His knowledge; no atom moves nor stands still, nor a soul is upset or eased, except that He knows about it. He is the One from Whose knowledge nothing in the earth or in the heavens is hidden; nothing moves in the heavens or in the earth except that He knows about its final resting point or destination.",
        aboutAr: "الخبير يعلم بواطن الأشياء كلها، ولا يقع في ملكه شيء بغير علمه، ولا تتحرك ذرة ولا تسكن، ولا تضطرب نفس ولا تطمئن، إلا وهو عالم بها. وهو الذي لا يخفى عليه شيء في الأرض ولا في السماء، ولا يتحرك متحرك في السماوات ولا في الأرض إلا وهو يعلم مستقره ومستودعه.",
    quran: [
      { surah: "Al-An'aam", ayah: 103, arabic: "لَا تُدْرِكُهُ الْأَبْصَارُ وَهُوَ يُدْرِكُ الْأَبْصَارَ ۖ وَهُوَ اللَّطِيفُ الْخَبِيرُ", translation: "The sights do not apprehend Him, yet He apprehends the sights, and He is the All-attentive, the All-aware." },
      { surah: "At-Tawba", ayah: 16, arabic: "أَمْ حَسِبْتُمْ أَنْ تُتْرَكُوا وَلَمَّا يَعْلَمِ اللَّهُ الَّذِينَ جَاهَدُوا مِنْكُمْ وَلَمْ يَتَّخِذُوا مِنْ دُونِ اللَّهِ وَلَا رَسُولِهِ وَلَا الْمُؤْمِنِينَ وَلِيجَةً ۚ وَاللَّهُ خَبِيرٌ بِمَا تَعْمَلُونَ", translation: "Do you suppose that you will be let off while Allah has not yet ascertained those of you who wage jihad and those who do not take anyone as [their] confidant besides Allah and His Apostle and the faithful? Allah is well aware of what you do." },
      { surah: "Al-Mulk", ayah: 14, arabic: "أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ", translation: "Would He who has created not know? And He is the All-attentive, the All-aware." }
    ],
    videoUrl: null
  },

  /* ─── 51 ─── */
  {
    id: 37,
    no: 51,
    ar: 'الْكَبِير',
    transliteration: 'Al-Kabir',
    meaningEn: 'The Most Great',
    tafsirAr: 'الكبير: الذي كل شيء دونه صغير، لا يُدرك قدره ولا تُحد عظمته.',
    tafsirEn: 'Al-Kabir: The One beside whom everything is small — His magnitude is beyond comprehension and limit.',
        about: "\"Allahu Akbar!\" is a statement derived from \"al-Kabeer\" and is pronounced to initiate the obligatory prayers, during the time of rukoo`, sujood or qiyam, that is, when bowing, prostrating or standing during the performance of obligatory prayers. It is called takbeer, Glorification of al-Kabeer, the Great One, the Most Great. Takbeer is required on several occasions such as the athan, iqama, prayers, both feasts, funeral prayers, upon seeing the Ka`ba, throwing the stones [during the pilgrimage], and announcing the time for jihad, holy war. The Messenger of Allah is said to initiate anything of significance with \"Allahu Akbar!\" Ibn `Abbas is quoted saying that the Messenger of Allah used to teach his companions a supplication whereby they could shun all ailments and types of fever which said, \"In the Name of Allah al-Kabeer; we seek refuge with Allah al-Azeem from the evil of any feverish vein, and from the inferno of hellfire.\" The Attribute \"al-Kabeer\" is repeated five times throughout the text of the Holy Qur’an.",
        aboutAr: "«الله أكبر» عبارة مشتقة من «الكبير»، تُقال لافتتاح الصلاة المفروضة، وفي الركوع والسجود والقيام. ويُسمَّى ذلك تكبيرًا، وهو تعظيم الكبير جل جلاله. والتكبير مشروع في مواضع عدة: الأذان، والإقامة، والصلاة، والعيدين، وصلاة الجنازة، ورؤية الكعبة، ورمي الجمار في الحج، وعند إعلان الجهاد. وكان رسول الله ﷺ يفتتح كل أمر ذي بال بقوله: «الله أكبر». وعن ابن عباس أن رسول الله ﷺ كان يُعلِّم أصحابه دعاءً يتعوذون به من الحمى والأوجاع: «بسم الله الكبير، أعوذ بالله العظيم من شر كل عرق نعار، ومن شر حر النار». وقد وردت صفة «الكبير» خمس مرات في القرآن الكريم.",
    quran: [
      { surah: "Saba", ayah: 23, arabic: "وَلَا تَنْفَعُ الشَّفَاعَةُ عِنْدَهُ إِلَّا لِمَنْ أَذِنَ لَهُ ۚ حَتَّىٰ إِذَا فُزِّعَ عَنْ قُلُوبِهِمْ قَالُوا مَاذَا قَالَ رَبُّكُمْ ۖ قَالُوا الْحَقَّ ۖ وَهُوَ الْعَلِيُّ الْكَبِيرُ", translation: "Intercession is of no avail with Him, except for those whom He permits. When fear is lifted from their hearts, they say, ‘What did your Lord say?’ They say, ‘The truth, and He is the All-exalted, the All-great.’" },
      { surah: "Al-Ghaafir", ayah: 12, arabic: "ذَٰلِكُمْ بِأَنَّهُ إِذَا دُعِيَ اللَّهُ وَحْدَهُ كَفَرْتُمْ ۖ وَإِنْ يُشْرَكْ بِهِ تُؤْمِنُوا ۚ فَالْحُكْمُ لِلَّهِ الْعَلِيِّ الْكَبِيرِ", translation: "[They will be told,] ‘This [plight of yours] is because, when Allah was invoked alone, you would disbelieve, but if partners were ascribed to Him you would believe. So the judgment belongs to Allah, the All-exalted, the All-great.’" },
      { surah: "Al-Israa", ayah: 111, arabic: "وَقُلِ الْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُنْ لَهُ شَرِيكٌ فِي الْمُلْكِ وَلَمْ يَكُنْ لَهُ وَلِيٌّ مِنَ الذُّلِّ ۖ وَكَبِّرْهُ تَكْبِيرًا", translation: "and say, ‘All praise belongs to Allah, who has neither taken any son, nor has He any partner in sovereignty, nor has He any wali out of weakness,’ and magnify Him with a magnification [worthy of Him]." },
      { surah: "Al-Jaathiya", ayah: 37, arabic: "وَلَهُ الْكِبْرِيَاءُ فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ", translation: "To Him belongs all supremacy in the heavens and the earth, and He is the All-mighty, the All-wise." },
      { surah: "At-Tawba", ayah: 72, arabic: "وَعَدَ اللَّهُ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَمَسَاكِنَ طَيِّبَةً فِي جَنَّاتِ عَدْنٍ ۚ وَرِضْوَانٌ مِنَ اللَّهِ أَكْبَرُ ۚ ذَٰلِكَ هُوَ الْفَوْزُ الْعَظِيمُ", translation: "Allah has promised the faithful, men and women, gardens with streams running in them, to remain in them [forever], and good dwellings in the Gardens of Eden. Yet Allah’s pleasure is greater [than all these]; that is the great success." },
      { surah: "Al-Ankaboot", ayah: 45, arabic: "اتْلُ مَا أُوحِيَ إِلَيْكَ مِنَ الْكِتَابِ وَأَقِمِ الصَّلَاةَ ۖ إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ ۗ وَلَذِكْرُ اللَّهِ أَكْبَرُ ۗ وَاللَّهُ يَعْلَمُ مَا تَصْنَعُونَ", translation: "Recite what has been revealed to you of the Book, and maintain the prayer. Indeed the prayer restrains from indecent and wrongful conduct, and the remembrance of Allah is surely greater. And Allah knows whatever [deeds] you do." }
    ],
    videoUrl: null
  },

  /* ─── 52 ─── */
  {
    id: 62,
    no: 52,
    ar: 'الْحَيُّ',
    transliteration: 'Al-Hayy',
    meaningEn: 'The Ever-Living',
    tafsirAr: 'الحي: الذي له الحياة الكاملة، لا يموت ولا يفنى، حياته ذاتية أبدية سرمدية.',
    tafsirEn: 'Al-Hayy: Possessor of perfect and eternal life — He never dies, never perishes, His life being inherent and everlasting.',
        about: "Al-Hayy is the Doer, the Aware; any deed without an origin or an awareness is dead. The least degrees of awareness is awareness of one's own self. Anything which is not aware by itself is a dead inanimate object. Allah is the Absolute Living One, and everyone and everything that live besides Him is alive according to the extent of its awareness. Anas ibn Malik has said, \"I was once sitting with the Messenger of Allah in our circle when a man was still performing his prayers. After having bowed down, prostrated and made the tashahhud, he supplicated to his Lord saying, `Lord! I plead to You by the very fact that to You is all Praise due; there is no god but You; You are the One Who gives without reminding the takers, Who created the heavens and the earth; O You Who has all the Honour and all the Glory! O ever-Living One, O Sustainer! I plead to You...' whereupon the Prophet said, `He surely has invoked Allah by His Greatest Attribute: He answers favourably when He is asked thereby, and He gives when invoked.'\"",
        aboutAr: "الحي هو الفاعل المدرك، وكل فعل بلا أصل ولا إدراك فهو ميت. وأدنى درجات الإدراك إدراك المرء لنفسه. وكل ما ليس مدركًا بذاته فهو جماد ميت. والله هو الحي المطلق، وكل حي سواه فحياته بقدر إدراكه. قال أنس بن مالك: كنت جالسًا مع رسول الله ﷺ في حلقتنا ورجل يصلي، فلما ركع وسجد وتشهد دعا ربه فقال: «اللهم إني أسألك بأن لك الحمد، لا إله إلا أنت، المنان، بديع السماوات والأرض، يا ذا الجلال والإكرام، يا حي يا قيوم، إني أسألك...» فقال النبي ﷺ: «لقد دعا الله باسمه الأعظم الذي إذا دُعي به أجاب، وإذا سُئل به أعطى».",
    quran: [
      { surah: "Al-Ankaboot", ayah: 64, arabic: "وَمَا هَٰذِهِ الْحَيَاةُ الدُّنْيَا إِلَّا لَهْوٌ وَلَعِبٌ ۚ وَإِنَّ الدَّارَ الْآخِرَةَ لَهِيَ الْحَيَوَانُ ۚ لَوْ كَانُوا يَعْلَمُونَ", translation: "The life of this world is nothing but diversion and play, but the abode of the Hereafter is indeed Life (itself), had they known!" },
      { surah: "Al-Furqaan", ayah: 58, arabic: "وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ وَسَبِّحْ بِحَمْدِهِ ۚ وَكَفَىٰ بِهِ بِذُنُوبِ عِبَادِهِ خَبِيرًا", translation: "Put your trust in the Living One who does not die, and celebrate His praise. He suffices as one all-aware of the sins of His servants." },
      { surah: "Az-Zumar", ayah: 30, arabic: "إِنَّكَ مَيِّتٌ وَإِنَّهُمْ مَيِّتُونَ", translation: "You will die, and they [too] will die." }
    ],
    videoUrl: null
  },

  /* ─── 53 ─── */
  {
    id: 63,
    no: 53,
    ar: 'الْقَيُّوم',
    transliteration: 'Al-Qayyum',
    meaningEn: 'The Self-Subsisting Sustainer',
    tafsirAr: 'القيوم: الذي قام بنفسه، وأقام كل شيء، لا يحتاج إلى غيره، وكل شيء يحتاج إليه.',
    tafsirEn: 'Al-Qayyum: The One who is self-subsisting and sustains all else — He needs none, while all need Him.',
        about: "Al-Qayyum exists absolutely on His own, not through others, while every being exists through Him and because of Him. Nothing, no life whatever, can ever be sustained without Him. Al-Qayyum is the ever-Lasting, the Eternal Who never suffers extinction. He effects justice and equity, Who is self-Sustaining, Who never sleeps. Imam `Ali has said, \"During the Battle of Badr, I participated in the battle for some time, then I came to the Messenger of Allah to see what he was doing, and I found him making sajdah while repeating, `O Hayy! O Qayyum!' So I went back to the battle-field, then I came back to him and I saw that he was still repeating the same words. I kept going there and coming back to him, and he was still doing exactly the same thing till Allah granted us victory.\" Abdullah ibn `Abbas is quoted as saying that the Greatest of all Attributes of Allah is al-Hayy al-Qayyum. Anyone who truly realizes that He, Glory to Him, is the Qa'im, Qayyim, Qiyam and Qayyum will never detach his heart from loving the Creator. ‹ Previous 62 . Al-Hayy All Names Next 64 . Al-Waajid › Quran · Hadith · Duas · 99 Names — daily companions for every seeker.",
        aboutAr: "القيوم قائم بنفسه مطلقًا لا بغيره، وكل موجود قائم به وله. ولا يستقيم شيء ولا حياة بغيره. والقيوم هو الباقي الأزلي الذي لا يلحقه فناء. يُجري العدل والإنصاف، قائم بذاته، لا ينام. قال الإمام علي: في غزوة بدر قاتلتُ ساعة، ثم جئت إلى رسول الله ﷺ أنظر ما يصنع، فوجدته ساجدًا يقول: «يا حي يا قيوم». فرجعت إلى القتال، ثم عدت إليه فوجدته لا يزال يردد ذلك. وجئت ورجعت مرارًا وهو على حاله، حتى فتح الله لنا. وعن عبد الله بن عباس أن أعظم اسم لله هو الحي القيوم. ومن تحقق بأن الله سبحانه هو القائم القيوم لا ينفك قلبه عن محبة الخالق.",
    quran: [],
    videoUrl: null
  },

  /* ─── 54 ─── */
  {
    id: 33,
    no: 54,
    ar: 'الْعَظِيم',
    transliteration: 'Al-\'Adhim',
    meaningEn: 'The Magnificent',
    tafsirAr: 'العظيم: ذو العظمة في ذاته وصفاته، لا يعجز عن شيء، ولا يعجزه شيء.',
    tafsirEn: 'Al-\'Adhim: The possessor of absolute greatness in His essence and attributes — nothing overpowers Him.',
        about: "\"Al-`Azeem\" is a superlative derived from the noun `izam, greatness, magnanimity, dignity, honour, esteem, pride... The Absolute Azeem is the One Whose greatness cannot be grasped by vision; it is beyond all limits, so much so that no human intellect can ever absorb it. One who highly regards the signs of Allah, respects religious rites, holds in high esteem anything related to Allah, is surely held in high esteem by both Allah and His servants. The Messenger of Allah, Muhammad, has conveyed the following glad tidings: \"One who learns then becomes fully knowledgeable then acts upon what he has learned is called great in the kingdom of the heavens.\" Ibn `Abbas quotes the Messenger of Allah saying, \"If someone enters a room to visit a sick person on the brink of death and he repeats seven times the saying of: `I plead to Allah the Great, Lord of the Great Throne, to heal you,' that sick person will be healed by the Will of Allah.\"",
        aboutAr: "«العظيم» صيغة مبالغة مشتقة من العِظَم، وهو الكبر والجلال والكرامة والشرف والرفعة. والعظيم المطلق هو الذي لا يُحيط بعظمته بصر، وهي فوق كل حد، حتى لا يقدر عقل بشري على استيعابها. ومن عظَّم شعائر الله واحترم معالم الدين وأجلَّ كل ما يتعلق بالله، عظَّمه الله وعظَّمه عباده. وقد بشَّر رسول الله محمد ﷺ فقال: «من تعلَّم فعمل بما علم دُعي في ملكوت السماوات عظيمًا». وعن ابن عباس أن رسول الله ﷺ قال: «من عاد مريضًا لم يحضر أجله فقال عنده سبع مرات: أسأل الله العظيم رب العرش العظيم أن يشفيك، إلا عافاه الله من ذلك المرض».",
    quran: [
      { surah: "Al-Waaqia", ayah: 96, arabic: "فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ", translation: "So celebrate the Name of your Lord, the All-supreme!" },
      { surah: "Al-Baqara", ayah: 255, arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", translation: "Allah—there is no god except Him—is the Living One, the All-sustainer. Neither drowsiness befalls Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that may intercede with Him except with His permission? He knows what is before them and what is behind them, and they do not comprehend anything of His knowledge except what He wishes. His seat embraces the heavens and the earth and He is not wearied by their preservation, and He is the All-exalted, the All-supreme." },
      { surah: "Az-Zukhruf", ayah: 31, arabic: "وَقَالُوا لَوْلَا نُزِّلَ هَٰذَا الْقُرْآنُ عَلَىٰ رَجُلٍ مِنَ الْقَرْيَتَيْنِ عَظِيمٍ", translation: "And they said, ‘Why was not this Quran sent down to some great man from the two cities?’" },
      { surah: "Al-Hijr", ayah: 87, arabic: "وَلَقَدْ آتَيْنَاكَ سَبْعًا مِنَ الْمَثَانِي وَالْقُرْآنَ الْعَظِيمَ", translation: "Certainly We have given you [the surah of] the seven oft-repeated verses and the great Quran." },
      { surah: "Luqman", ayah: 28, arabic: "مَا خَلْقُكُمْ وَلَا بَعْثُكُمْ إِلَّا كَنَفْسٍ وَاحِدَةٍ ۗ إِنَّ اللَّهَ سَمِيعٌ بَصِيرٌ", translation: "Your creation and your resurrection are not but as of a single soul. Indeed Allah is all-hearing, all-seeing." },
      { surah: "An-Nahl", ayah: 40, arabic: "إِنَّمَا قَوْلُنَا لِشَيْءٍ إِذَا أَرَدْنَاهُ أَنْ نَقُولَ لَهُ كُنْ فَيَكُونُ", translation: "All that We say to a thing, when We will it, is to say to it ‘Be!’ and it is." },
      { surah: "Al-Hajj", ayah: 32, arabic: "ذَٰلِكَ وَمَنْ يُعَظِّمْ شَعَائِرَ اللَّهِ فَإِنَّهَا مِنْ تَقْوَى الْقُلُوبِ", translation: "That. And whoever venerates the sacraments of Allah—indeed that arises from the Godwariness of hearts." }
    ],
    videoUrl: null
  },

  /* ─── 55 ─── */
  {
    id: 36,
    no: 55,
    ar: 'الْعَلِيّ',
    transliteration: 'Al-\'Aliyy',
    meaningEn: 'The Most High',
    tafsirAr: 'العلي: الذي له العلو المطلق بذاته وقدره وقهره، فوق كل شيء بذاته وصفاته.',
    tafsirEn: 'Al-\'Aliyy: Possessor of absolute elevation in His essence, power, and dominion — above all things.',
        about: "The One Who is al-`Aliyy is above being conceived by any intellect, and Whose Attributes are too great to be described. He is the One in Whose Greatness minds are puzzled, and in trying to realize His Essence the intellects fall short. Among the good manners adorning a believer are: humbleness and submissiveness before the Glory of the Almighty. It is only then that He exalts his status. Al-Qushayri has reported saying that Allah inspired Moses to go near a mountain so that He would address him. Every mountain there vied with the others in the hope of being the one near which such a divine address would take place. Mount Sinai thought very humbly of itself saying, \"Since when do I deserve the honour of being the site worthy of the status of Moses when addressed by his Lord?\" For this reason, Allah inspired Moses to go near Mount Sinai due to the latter's humility. According to Al-Asma' wal sifat, where a qudsi tradition is quoted, the Messenger of Allah heard during the Night of Isra (the night journey to Jerusalem) a praising in the high heavens saying: Subhan al-`Aliyy al-A`la, Subnahu wa Ta`ala, that is, \"Glory to the Most High, Glory to Him and Exaltation.\" Iyas ibn Salmah has quoted his father saying that he had heard the Messenger of Allah starting every supplication by saying, \"Subhana al-A`la al-Wahhab,\" \"Glory to the Most High, the ever-Giving.\"",
        aboutAr: "العلي هو الذي يتعالى عن أن يُحيط به عقل، وصفاته أعظم من أن تُوصف. وهو الذي تحار العقول في عظمته، وتَقصُر الأفهام عن إدراك ذاته. ومن الآداب التي يتحلى بها المؤمن: التواضع والخشوع أمام عزته جل وعلا، وعندئذ يرفع الله مقامه. روى القشيري أن الله أوحى إلى موسى أن يقترب من جبل لكي يكلمه، فتطاولت الجبال كلٌّ يرجو أن يكون هو الموضع الذي يجري عنده الخطاب الإلهي. أما جبل طور سيناء فتواضع وقال: متى أستحق أن أكون موضعًا لكلام ربي لموسى؟ فلهذا أوحى الله إلى موسى أن يأتي طور سيناء لتواضعه. وجاء في «الأسماء والصفات» في حديث قدسي أن رسول الله ﷺ سمع ليلة الإسراء تسبيحًا في السماوات العلى: «سبحان العلي الأعلى، سبحانه وتعالى». وعن إياس بن سلمة عن أبيه أنه سمع رسول الله ﷺ يفتتح كل دعاء بقوله: «سبحان الأعلى الوهاب».",
    quran: [
      { surah: "Al-Hajj", ayah: 61, arabic: "ذَٰلِكَ بِأَنَّ اللَّهَ يُولِجُ اللَّيْلَ فِي النَّهَارِ وَيُولِجُ النَّهَارَ فِي اللَّيْلِ وَأَنَّ اللَّهَ سَمِيعٌ بَصِيرٌ", translation: "So will it be, because Allah makes the night pass into the day and makes the day pass into the night, and because Allah is all-hearing, all-seeing." },
      { surah: "Al-Baqara", ayah: 255, arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", translation: "Allah—there is no god except Him—is the Living One, the All-sustainer. Neither drowsiness befalls Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that may intercede with Him except with His permission? He knows what is before them and what is behind them, and they do not comprehend anything of His knowledge except what He wishes. His seat embraces the heavens and the earth and He is not wearied by their preservation, and He is the All-exalted, the All-supreme." },
      { surah: "Al-Ghaafir", ayah: 12, arabic: "ذَٰلِكُمْ بِأَنَّهُ إِذَا دُعِيَ اللَّهُ وَحْدَهُ كَفَرْتُمْ ۖ وَإِنْ يُشْرَكْ بِهِ تُؤْمِنُوا ۚ فَالْحُكْمُ لِلَّهِ الْعَلِيِّ الْكَبِيرِ", translation: "[They will be told,] ‘This [plight of yours] is because, when Allah was invoked alone, you would disbelieve, but if partners were ascribed to Him you would believe. So the judgment belongs to Allah, the All-exalted, the All-great.’" },
      { surah: "Ar-Ra'd", ayah: 9, arabic: "عَالِمُ الْغَيْبِ وَالشَّهَادَةِ الْكَبِيرُ الْمُتَعَالِ", translation: "the Knower of the sensible and the Unseen, the All-great, the All-sublime." }
    ],
    videoUrl: null
  },

  /* ─── 56 ─── */
  {
    id: 78,
    no: 56,
    ar: 'الْمُتَعَالِي',
    transliteration: 'Al-Muta\'ali',
    meaningEn: 'The Supremely Exalted',
    tafsirAr: 'المتعالي: الذي تنزه عن صفات المخلوقين، وتعالى عن كل نقص وعيب، العلي بذاته وصفاته.',
    tafsirEn: 'Al-Muta\'ali: The One far above the attributes of creation, exalted above every defect — Most High in His essence and attributes.',
        about: "Al-Muta`ali is above the falsehood of the conceited, by necessity is Lofty and Sublime. His rank is the Most High; He has the authority all of it. He is Proud and Great. His Glory is too High to be comprehended or conceived by His creation. One who keeps remembering the Attribute \"al-Muta`ali\" ought to fashion his conduct according to it by his determination to worship none but Allah. One who adorns his manners as such will then remember the persecuted and the downtrodden and does his best to help them, so their condition will hopefully improve. According to one tradition, \"A wretch indeed is a servant of Allah who fancied himself and became conceited, forgetting the Great One, al-Muta`ali.\"",
        aboutAr: "المتعال فوق أباطيل المتكبرين، العالي المتعالي بالضرورة. مقامه أعلى المقامات، وله السلطان كله. هو المتكبر العظيم. ومجده أعلى من أن تُحيط به مخلوقاته أو تدركه. ومن داوم على ذكر صفة «المتعال» فليُقيِّم سلوكه بمقتضاها بعزمه على ألا يعبد إلا الله. ومن تحلى بهذا الأدب ذكر المضطهدين والمظلومين وبذل جهده في إعانتهم، لعل حالهم تتحسن. وفي الحديث: «بئس عبدٌ تخيَّل واختال، ونسي الكبير المتعال».",
    quran: [
      { surah: "Ar-Ra'd", ayah: 9, arabic: "عَالِمُ الْغَيْبِ وَالشَّهَادَةِ الْكَبِيرُ الْمُتَعَالِ", translation: "the Knower of the sensible and the Unseen, the All-great, the All-sublime." }
    ],
    videoUrl: null
  },

  /* ─── 57 ─── */
  {
    id: 66,
    no: 57,
    ar: 'الْوَاحِد',
    transliteration: 'Al-Wahid',
    meaningEn: 'The One',
    tafsirAr: 'الواحد: الذي لا شريك له، ولا نظير، لا يقبل التجزئة ولا التعدد، واحد في ذاته وصفاته.',
    tafsirEn: 'Al-Wahid: The One without partner or equal, indivisible and unique — one in His essence and attributes.',
        about: "Al-Wahid, the One and Only God, protects you, the individual that you are, against the group, a number of individuals, whereas the latter cannot protect you against Him. Al-Wahid cannot be counted. He Alone is the source of all knowledge, the Only One Who reveals what is hidden. His existence has neither a duration nor a limit, nor can anyone carry out a decision against Him, nor can His Essence ever suffer any decrease or increase whatever.",
        aboutAr: "الواحد، الله الأحد، يحميك أنت الفرد ضد الجماعة، والجماعة لا تحميك منه. والواحد لا يُعد. هو وحده مصدر كل علم، والوحيد الذي يكشف ما استتر. ووجوده لا مدة له ولا حد، ولا يقضي عليه أحد، ولا يلحق ذاته نقص ولا زيادة.",
    quran: [
      { surah: "Al-Baqara", ayah: 163, arabic: "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ", translation: "Your god is the One God; there is no god except Him, the All-beneficent, the All-merciful." },
      { surah: "Al-Ikhlaas", ayah: 1, arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Say, ‘He is Allah, the One." }
    ],
    videoUrl: null
  },

  /* ─── 58 ─── */
  {
    id: 15,
    no: 58,
    ar: 'الْقَهَّار',
    transliteration: 'Al-Qahhar',
    meaningEn: 'The Subduer',
    tafsirAr: 'القهار: الذي قهر كل شيء، وخضع له كل شيء، القادر على كل شيء بلا معين.',
    tafsirEn: 'Al-Qahhar: The One who subjugates all things — everything submits to Him, and He is able over all things.',
        about: "Al-Qahhar is the One Whose vengeance nobody can withstand. He humiliates oppressors, splits the spine of kings and emperors. He is the One besides Whose Might all creation is powerless, without Whose Power all beings are helpless. If we submit to Him, He will satisfy our needs, but if we do not, He will make us suffer as we try to achieve our objectives. He is the One Who splits the spine of the tyrants and oppressors from among His foes, subduing them by taking their lives away, and by humiliating them, while there is nothing in existence that can escape His Might and Power: everyone and everything is helpless in His grip. Al-Qahhar effects His will with regard to His creatures, whether they like it or not, whether they are willing or unwilling. He has subdued the souls of the worshippers by instilling in the hearts the fear of His retribution, and the hearts of those who are endowed with knowledge with the Might of nearness to Him, and the souls of those who love Him by unveiling the truth about Him to them. He has subdued all beings by death, so none is safe from Him, not even an angel who enjoys a special status with Him, nor a prophet, nor a messenger. Allah will make even the angel of death, Israel, taste of death; so, when his soul is taken out, the angel of death will say, \"By Your Honour do I swear that had I known the taste of death to be like this, I would never have taken away anyone's soul at all!\"",
        aboutAr: "القهار هو الذي لا يقدر أحد على دفع انتقامه. يُذل الظالمين، ويقصم ظهر الملوك والأباطرة. وهو الذي كل الخلق عاجزون عن عزته، وكل المخلوقات ضعيفة دون قدرته. فإن استسلمنا له قضى حوائجنا، وإن لم نستسلم أشقانا في طلبها. هو الذي يقصم ظهر الجبابرة والظالمين من أعدائه، فيقهرهم بإزهاق أرواحهم وإذلالهم، وليس في الوجود شيء يفلت من عزته وقدرته، فكل شيء وكل أحد في قبضته عاجز. والقهار يُمضي إرادته في خلقه، أحبوا أم كرهوا، طوعًا أو كرهًا. وقد قهر نفوس العابدين بإلقاء خوف عقابه في القلوب، وقلوبَ العلماء بعزة القرب منه، ونفوسَ المحبين بكشف الحقيقة لهم. وقد قهر جميع الخلق بالموت، فلا يأمن منه أحد، لا ملك مقرب ولا نبي ولا رسول. وسيُذيق الله حتى ملك الموت عزرائيل طعمَ الموت، فإذا خرجت روحه قال: وعزتك لو علمت أن طعم الموت هكذا ما قبضت روح أحد أبدًا.",
    quran: [
      { surah: "Ar-Ra'd", ayah: 16, arabic: "قُلْ مَنْ رَبُّ السَّمَاوَاتِ وَالْأَرْضِ قُلِ اللَّهُ ۚ قُلْ أَفَاتَّخَذْتُمْ مِنْ دُونِهِ أَوْلِيَاءَ لَا يَمْلِكُونَ لِأَنْفُسِهِمْ نَفْعًا وَلَا ضَرًّا ۚ قُلْ هَلْ يَسْتَوِي الْأَعْمَىٰ وَالْبَصِيرُ أَمْ هَلْ تَسْتَوِي الظُّلُمَاتُ وَالنُّورُ ۗ أَمْ جَعَلُوا لِلَّهِ شُرَكَاءَ خَلَقُوا كَخَلْقِهِ فَتَشَابَهَ الْخَلْقُ عَلَيْهِمْ ۚ قُلِ اللَّهُ خَالِقُ كُلِّ شَيْءٍ وَهُوَ الْوَاحِدُ الْقَهَّارُ", translation: "Say, ‘Who is the Lord of the heavens and the earth?’ Say, ‘Allah!’ Say, ‘Have you then taken others besides Him for guardians, who have no control over their own benefit or harm?’ Say, ‘Are the blind one and the seer equal? Are darkness and light equal?’ Have they set up for Allah partners who have created like His creation, so that the creations seemed confusable to them? Say, ‘Allah is the creator of all things, and He is the One and the All-paramount.’" },
      { surah: "Yusuf", ayah: 21, arabic: "وَقَالَ الَّذِي اشْتَرَاهُ مِنْ مِصْرَ لِامْرَأَتِهِ أَكْرِمِي مَثْوَاهُ عَسَىٰ أَنْ يَنْفَعَنَا أَوْ نَتَّخِذَهُ وَلَدًا ۚ وَكَذَٰلِكَ مَكَّنَّا لِيُوسُفَ فِي الْأَرْضِ وَلِنُعَلِّمَهُ مِنْ تَأْوِيلِ الْأَحَادِيثِ ۚ وَاللَّهُ غَالِبٌ عَلَىٰ أَمْرِهِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَعْلَمُونَ", translation: "The man from Egypt who had bought him said to his wife, ‘Give him an honourable place [in the household]. Maybe he will be useful to us, or we may adopt him as a son.’ Thus We established Joseph in the land and that We might teach him the interpretation of dreams. Allah has [full] command of His affairs, but most people do not know." },
      { surah: "Al-Ghaafir", ayah: 16, arabic: "يَوْمَ هُمْ بَارِزُونَ ۖ لَا يَخْفَىٰ عَلَى اللَّهِ مِنْهُمْ شَيْءٌ ۚ لِمَنِ الْمُلْكُ الْيَوْمَ ۖ لِلَّهِ الْوَاحِدِ الْقَهَّارِ", translation: "The day when they will emerge [from their graves], nothing about them will be hidden from Allah. ‘To whom does the sovereignty belong today?’ ‘To Allah, the One, the All-paramount!’" }
    ],
    videoUrl: null
  },

  /* ─── 59 ─── */
  {
    id: 51,
    no: 59,
    ar: 'الْحَقّ',
    transliteration: 'Al-Haqq',
    meaningEn: 'The Absolute Truth',
    tafsirAr: 'الحق: الذي وجوده حق، ووعده حق، وكل ما منه حق، لا يزول ولا يتغير.',
    tafsirEn: 'Al-Haqq: The One whose existence is absolute truth, whose promise is truth, and from whom all truth emanates.',
        about: "One of the attributes Allah is \"al-Haqq\", the Truth. His existence is proven to be true and so is His Divinity. He makes the truth manifest by the power of His words, Who supports those whom He loves by His signs. Allah is the Truth, al-Haqq, who is worthy of being adored, Who is always there and Who never disappears, Whose presence is proven to have always been, since time immemorial, and forever - even before time and above time. His presence is a reality standing on its own merits, and there is no existence except through Him, and by Him, and He never moves and is above motion or anything physical or material. He permits the truth to manifest itself. He creates everything as His wisdom dictates. He is present in a way which permits no room for Him to be absent, nor different, nor extinct. Everything that exists is from Him, and to Him is its ultimate end.",
        aboutAr: "من صفات الله «الحق». وجوده ثابت حق، وإلهيته حق. يُظهر الحق بقوة كلمته، ويؤيد من يحب بآياته. والله هو الحق الذي يستحق العبادة، الدائم الذي لا يزول، الذي ثبت وجوده منذ الأزل وإلى الأبد، قبل الزمان وفوقه. وجوده حقيقة قائمة بذاتها، ولا وجود إلا به وله. وهو سبحانه لا يتحرك ولا يتصف بحركة ولا بشيء مادي. يُظهر الحق، ويخلق كل شيء بحكمته. وهو حاضر حضورًا لا يقبل غيبة ولا تغييرًا ولا فناء. وكل موجود فمنه، وإليه مصيره.",
    quran: [
      { surah: "Al-Hajj", ayah: 6, arabic: "ذَٰلِكَ بِأَنَّ اللَّهَ هُوَ الْحَقُّ وَأَنَّهُ يُحْيِي الْمَوْتَىٰ وَأَنَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation: "All that is because Allah is the Reality and it is He who revives the dead, and He has power over all things," },
      { surah: "Al-An'aam", ayah: 62, arabic: "ثُمَّ رُدُّوا إِلَى اللَّهِ مَوْلَاهُمُ الْحَقِّ ۚ أَلَا لَهُ الْحُكْمُ وَهُوَ أَسْرَعُ الْحَاسِبِينَ", translation: "Then they are returned to Allah, their real master. Look! All judgement belongs to Him, and He is the swiftest of reckoners." },
      { surah: "Luqman", ayah: 30, arabic: "ذَٰلِكَ بِأَنَّ اللَّهَ هُوَ الْحَقُّ وَأَنَّ مَا يَدْعُونَ مِنْ دُونِهِ الْبَاطِلُ وَأَنَّ اللَّهَ هُوَ الْعَلِيُّ الْكَبِيرُ", translation: "That is because Allah is the Reality, and whatever they invoke besides Him is nullity, and because Allah is the All-exalted, the All-great." },
      { surah: "Yunus", ayah: 82, arabic: "وَيُحِقُّ اللَّهُ الْحَقَّ بِكَلِمَاتِهِ وَلَوْ كَرِهَ الْمُجْرِمُونَ", translation: "Allah will confirm the truth with His words, though the guilty should be averse.’" },
      { surah: "Luqman", ayah: 33, arabic: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ وَاخْشَوْا يَوْمًا لَا يَجْزِي وَالِدٌ عَنْ وَلَدِهِ وَلَا مَوْلُودٌ هُوَ جَازٍ عَنْ وَالِدِهِ شَيْئًا ۚ إِنَّ وَعْدَ اللَّهِ حَقٌّ ۖ فَلَا تَغُرَّنَّكُمُ الْحَيَاةُ الدُّنْيَا وَلَا يَغُرَّنَّكُمْ بِاللَّهِ الْغَرُورُ", translation: "O mankind! Be wary of your Lord and fear the day when a father will not atone for his child, nor the child will atone for its father in any wise. Indeed Allah’s promise is true. So do not let the life of the world deceive you, nor let the Deceiver deceive you concerning Allah." }
    ],
    videoUrl: null
  },

  /* ─── 60 ─── */
  {
    id: 53,
    no: 60,
    ar: 'الْقَوِيّ',
    transliteration: 'Al-Qawiyy',
    meaningEn: 'The Most Strong',
    tafsirAr: 'القوي: التام القوة، لا يعجزه شيء، ولا يلحقه ضعف ولا تعب.',
    tafsirEn: 'Al-Qawiyy: Possessor of perfect strength — nothing overpowers Him, no weakness or fatigue touches Him.',
        about: "\"Al-Qawiyy\" means: the One Whose strength is unlimited and before Whom the strength of His foe dwarves, and so does the greatness of anyone held as great. Allah has granted the angels a mighty power whereby one angel, for example, can uproot a mountain or turn cities upside down. Yet such an angel, or his like, fears Allah and His Might, shakes in awe for fear of His Greatness.",
        aboutAr: "القوي هو الذي قوته لا حد لها، وتتضاءل أمام قوته قوة أعدائه، وعظمة كل من يُظن أنه عظيم. وقد وهب الله الملائكة قوة عظيمة، حتى إن ملكًا واحدًا يستطيع أن يقتلع جبلًا أو يقلب مدنًا. ومع ذلك يخاف هذا الملك اللهَ وعزته، ويرتجف هيبةً لعظمته.",
    quran: [
      { surah: "Adh-Dhaariyat", ayah: 58, arabic: "إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ", translation: "Indeed it is Allah who is the All-provider, Powerful and All-strong." },
      { surah: "Hud", ayah: 66, arabic: "فَلَمَّا جَاءَ أَمْرُنَا نَجَّيْنَا صَالِحًا وَالَّذِينَ آمَنُوا مَعَهُ بِرَحْمَةٍ مِنَّا وَمِنْ خِزْيِ يَوْمِئِذٍ ۗ إِنَّ رَبَّكَ هُوَ الْقَوِيُّ الْعَزِيزُ", translation: "So when Our edict came, We delivered Salih and the faithful who were with him by a mercy from Us and from the [punishment and] disgrace of that day. Your Lord is indeed the All-strong, the All-mighty." },
      { surah: "Al-Baqara", ayah: 165, arabic: "وَمِنَ النَّاسِ مَنْ يَتَّخِذُ مِنْ دُونِ اللَّهِ أَنْدَادًا يُحِبُّونَهُمْ كَحُبِّ اللَّهِ ۖ وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ ۗ وَلَوْ يَرَى الَّذِينَ ظَلَمُوا إِذْ يَرَوْنَ الْعَذَابَ أَنَّ الْقُوَّةَ لِلَّهِ جَمِيعًا وَأَنَّ اللَّهَ شَدِيدُ الْعَذَابِ", translation: "Among the people are those who set up compeers besides Allah, loving them as if loving Allah—but the faithful have a more ardent love for Allah—though the wrongdoers will see, when they sight the punishment, that power, altogether, belongs to Allah, and that Allah is severe in punishment." },
      { surah: "Al-Kahf", ayah: 39, arabic: "وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ ۚ إِنْ تَرَنِ أَنَا أَقَلَّ مِنْكَ مَالًا وَوَلَدًا", translation: "Why did you not say, when you entered your garden, ‘‘[This is] as Allah has willed! There is no power except by Allah!’’ If you see that I have lesser wealth than you and children," },
      { surah: "Fussilat", ayah: 15, arabic: "فَأَمَّا عَادٌ فَاسْتَكْبَرُوا فِي الْأَرْضِ بِغَيْرِ الْحَقِّ وَقَالُوا مَنْ أَشَدُّ مِنَّا قُوَّةً ۖ أَوَلَمْ يَرَوْا أَنَّ اللَّهَ الَّذِي خَلَقَهُمْ هُوَ أَشَدُّ مِنْهُمْ قُوَّةً ۖ وَكَانُوا بِآيَاتِنَا يَجْحَدُونَ", translation: "As for [the people of] ‘Ad, they acted arrogantly in the earth unduly, and they said, ‘Who is more powerful than us?’ Did they not see that Allah, who created them, is more powerful than them? They used to impugn Our signs;" },
      { surah: "Al-Anfaal", ayah: 52, arabic: "كَدَأْبِ آلِ فِرْعَوْنَ ۙ وَالَّذِينَ مِنْ قَبْلِهِمْ ۚ كَفَرُوا بِآيَاتِ اللَّهِ فَأَخَذَهُمُ اللَّهُ بِذُنُوبِهِمْ ۗ إِنَّ اللَّهَ قَوِيٌّ شَدِيدُ الْعِقَابِ", translation: "Like the precedent of Pharaoh’s clan and those who were before them, who defied Allah’s signs, so Allah seized them for their sins. Indeed Allah is all-strong, severe in retribution." },
      { surah: "Al-Ghaafir", ayah: 22, arabic: "ذَٰلِكَ بِأَنَّهُمْ كَانَتْ تَأْتِيهِمْ رُسُلُهُمْ بِالْبَيِّنَاتِ فَكَفَرُوا فَأَخَذَهُمُ اللَّهُ ۚ إِنَّهُ قَوِيٌّ شَدِيدُ الْعِقَابِ", translation: "That was because their apostles used to bring them manifest proofs, but they defied [them]. So Allah seized them. Indeed He is all-strong, severe in retribution." }
    ],
    videoUrl: null
  },

  /* ─── 61 ─── */
  {
    id: 54,
    no: 61,
    ar: 'الْمَتِين',
    transliteration: 'Al-Matin',
    meaningEn: 'The Firm, The Steadfast',
    tafsirAr: 'المتين: الشديد القوة، الذي لا تنقطع قوته ولا يلحقه خلل، قوته ثابتة لا تتزعزع.',
    tafsirEn: 'Al-Matin: The One of unwavering strength, whose power never fails nor weakens, firm and unshakable.',
        about: "\"Al-Mateen\" is the One with great firmness. He is the owner of all strength and His nature is the utmost firmness and steadfastness. He is the One who can easily overcome anything through supreme firmness and strength of determination!",
        aboutAr: "المتين هو الشديد القوة. هو صاحب القوة كلها، وطبيعته غاية الثبات والرسوخ. وهو الذي يقهر كل شيء بسهولة بتمام قوته وشدة بأسه.",
    quran: [
      { surah: "Adh-Dhaariyat", ayah: 58, arabic: "إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ", translation: "Indeed it is Allah who is the All-provider, Powerful and All-strong." },
      { surah: "Hud", ayah: 66, arabic: "فَلَمَّا جَاءَ أَمْرُنَا نَجَّيْنَا صَالِحًا وَالَّذِينَ آمَنُوا مَعَهُ بِرَحْمَةٍ مِنَّا وَمِنْ خِزْيِ يَوْمِئِذٍ ۗ إِنَّ رَبَّكَ هُوَ الْقَوِيُّ الْعَزِيزُ", translation: "So when Our edict came, We delivered Salih and the faithful who were with him by a mercy from Us and from the [punishment and] disgrace of that day. Your Lord is indeed the All-strong, the All-mighty." },
      { surah: "Al-Baqara", ayah: 165, arabic: "وَمِنَ النَّاسِ مَنْ يَتَّخِذُ مِنْ دُونِ اللَّهِ أَنْدَادًا يُحِبُّونَهُمْ كَحُبِّ اللَّهِ ۖ وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ ۗ وَلَوْ يَرَى الَّذِينَ ظَلَمُوا إِذْ يَرَوْنَ الْعَذَابَ أَنَّ الْقُوَّةَ لِلَّهِ جَمِيعًا وَأَنَّ اللَّهَ شَدِيدُ الْعَذَابِ", translation: "Among the people are those who set up compeers besides Allah, loving them as if loving Allah—but the faithful have a more ardent love for Allah—though the wrongdoers will see, when they sight the punishment, that power, altogether, belongs to Allah, and that Allah is severe in punishment." },
      { surah: "Al-Kahf", ayah: 39, arabic: "وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ ۚ إِنْ تَرَنِ أَنَا أَقَلَّ مِنْكَ مَالًا وَوَلَدًا", translation: "Why did you not say, when you entered your garden, ‘‘[This is] as Allah has willed! There is no power except by Allah!’’ If you see that I have lesser wealth than you and children," },
      { surah: "Fussilat", ayah: 15, arabic: "فَأَمَّا عَادٌ فَاسْتَكْبَرُوا فِي الْأَرْضِ بِغَيْرِ الْحَقِّ وَقَالُوا مَنْ أَشَدُّ مِنَّا قُوَّةً ۖ أَوَلَمْ يَرَوْا أَنَّ اللَّهَ الَّذِي خَلَقَهُمْ هُوَ أَشَدُّ مِنْهُمْ قُوَّةً ۖ وَكَانُوا بِآيَاتِنَا يَجْحَدُونَ", translation: "As for [the people of] ‘Ad, they acted arrogantly in the earth unduly, and they said, ‘Who is more powerful than us?’ Did they not see that Allah, who created them, is more powerful than them? They used to impugn Our signs;" },
      { surah: "Al-Anfaal", ayah: 52, arabic: "كَدَأْبِ آلِ فِرْعَوْنَ ۙ وَالَّذِينَ مِنْ قَبْلِهِمْ ۚ كَفَرُوا بِآيَاتِ اللَّهِ فَأَخَذَهُمُ اللَّهُ بِذُنُوبِهِمْ ۗ إِنَّ اللَّهَ قَوِيٌّ شَدِيدُ الْعِقَابِ", translation: "Like the precedent of Pharaoh’s clan and those who were before them, who defied Allah’s signs, so Allah seized them for their sins. Indeed Allah is all-strong, severe in retribution." },
      { surah: "Al-Ghaafir", ayah: 22, arabic: "ذَٰلِكَ بِأَنَّهُمْ كَانَتْ تَأْتِيهِمْ رُسُلُهُمْ بِالْبَيِّنَاتِ فَكَفَرُوا فَأَخَذَهُمُ اللَّهُ ۚ إِنَّهُ قَوِيٌّ شَدِيدُ الْعِقَابِ", translation: "That was because their apostles used to bring them manifest proofs, but they defied [them]. So Allah seized them. Indeed He is all-strong, severe in retribution." }
    ],
    videoUrl: null
  },

  /* ─── 62 ─── */
  {
    id: 35,
    no: 62,
    ar: 'الشَّكُور',
    transliteration: 'Ash-Shakur',
    meaningEn: 'The Most Appreciative',
    tafsirAr: 'الشكور: الذي يشكر القليل من العمل، ويعطي عليه الجزيل من الثواب.',
    tafsirEn: 'Ash-Shakur: The One who appreciates the smallest deed and rewards it with abundant recompense.',
        about: "Al-Shakoor, Allah, appreciates even the few good deeds His servants do, doubling His rewards for them. His way of thanking them is by giving them of His bounties though He was the One Who enabled them to do such good deeds in the first place. He planted in their hearts the desire to do them, then He provided for them all the means to carry them out. He enables His servants to be grateful for the blessings which He bestows upon them, so He rewards them even for small acts of obedience to Him with an abundance of His good things. He grants for a few days' endeavor a bliss in the hereafter that never ends.",
        aboutAr: "الشكور، الله سبحانه، يُقدِّر لعباده حتى القليل من أعمالهم الصالحة ويُضاعف لهم الثواب. وشكره لهم أن يُعطيهم من نعمه، مع أنه هو الذي مكَّنهم من تلك الأعمال الصالحات أولًا. غرس في قلوبهم الرغبة في فعلها، ثم هيأ لهم سبل القيام بها. ويُعين عباده على شكر نعمه التي أنعم بها عليهم، فيُثيبهم على قليل الطاعة بكثير من فضله. ويجزي على عمل أيام يسيرة نعيمًا في الآخرة لا ينقطع.",
    quran: [
      { surah: "Faatir", ayah: 30, arabic: "لِيُوَفِّيَهُمْ أُجُورَهُمْ وَيَزِيدَهُمْ مِنْ فَضْلِهِ ۚ إِنَّهُ غَفُورٌ شَكُورٌ", translation: "so that He may pay them their full reward and enhance them out of His bounty. Indeed He is all-forgiving, all-appreciative." },
      { surah: "Ash-Shura", ayah: 40, arabic: "وَجَزَاءُ سَيِّئَةٍ سَيِّئَةٌ مِثْلُهَا ۖ فَمَنْ عَفَا وَأَصْلَحَ فَأَجْرُهُ عَلَى اللَّهِ ۚ إِنَّهُ لَا يُحِبُّ الظَّالِمِينَ", translation: "The requital of evil is an evil like it, so whoever excuses and conciliates, his reward lies with Allah. Indeed, He does not like the wrongdoers." },
      { surah: "Ibrahim", ayah: 7, arabic: "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ", translation: "And when your Lord proclaimed, “If you are grateful, I will surely enhance you [in blessing], but if you are ungrateful, My punishment is indeed severe.” ’" },
      { surah: "Al-Baqara", ayah: 158, arabic: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۚ وَمَنْ تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ", translation: "Indeed Safa and Marwah are among Allah’s sacraments. So whoever makes hajj to the House, or performs the ‘umrah, there is no sin upon him to circuit between them. Should anyone do good of his own accord, then Allah is indeed appreciative, all-knowing." },
      { surah: "Al-Baqara", ayah: 152, arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ", translation: "Remember Me and I will remember you, and thank Me, and do not be ungrateful to Me." }
    ],
    videoUrl: null
  },

  /* ─── 63 ─── */
  {
    id: 32,
    no: 63,
    ar: 'الْحَلِيم',
    transliteration: 'Al-Halim',
    meaningEn: 'The Most Forbearing',
    tafsirAr: 'الحليم: الذي لا يعاجل بالعقوبة، يحلم على عباده مع معاصيهم، ويعفو مع قدرته.',
    tafsirEn: 'Al-Halim: The One who does not hasten punishment, forbearing with His servants despite their sins, pardoning while fully able to punish.',
        about: "Al-Haleem does not bring about a swift vengeance; had He intended to effect revenge at a later time, He would have been called spiteful, vengeful, and if He does not intend to seek revenge at all, then surely He is Forgiving. He can also be called al-Haleem if He does not intend to seek revenge at all provided He does not declare His intention. If He does declare it, He then is called Forgiving. Al-Haleem quite often overlooks sins and covers up shortcomings. He forgives after having covered up. He safeguards His affection for His servants. His promise is good. He fulfills His promise. Al-Haleem shields those who indulge in sins with His forgiveness, Who pardons those who violate His laws, Who is not slighted by the rebellion of the rebellious, and no oppression of any oppressor can ever provoke Him. It is narrated that Abraham saw a man committing a sin, so he prayed Allah to cause him to perish, and so it happened. He saw a second and a third, and he repeated his plea, and they, too, perished. Then he saw a fourth and invoked Allah likewise to annihilate him. It was then that Allah inspired him, \"O Abraham! Stop! If We were to annihilate each one of Our servants who commits a sin, then only a small number will survive; but if one sins, We give him a respite; if he repents, We accept his repentance, and if he persists, We postpone his penalty knowing that he cannot escape from Our domain.\" It is also narrated that a young man used to commit many sins, and he used to persist in sinning; nay, he even used to repent and immediately go back to sinning. Having done so quite often, he was addressed by Satan thus, \"For how long will you keep sinning and repenting?\" Satan wished that Allah would cause that man to lose hope in His mercy and become despondent. When night came, the man performed his ablution and offered two reka`ts, then he raised his eyes to the heavens and said, \"O You Who protects the righteous against sinning, Who safeguards those who are protected from sinning, Who makes the righteous what they are! If You neglect me, You will find me losing heart; my forelock is in Your hand; my debts are before You! O You Who changes the hearts! I invoke You to keep my heart firm on following Your creed!\" Allah, thereupon, said to His angels, \"O angels of Mine! Have you all heard his statement? Bear witness, then, that I have forgiven all his past sins and safeguarded him against sinning for the rest of his life.\"",
        aboutAr: "الحليم لا يُعجل بالعقوبة، ولو أراد الانتقام بعد حين لكان حاقدًا منتقمًا، وإن لم يرد الانتقام أصلًا فهو الغفور. ويُسمَّى حليمًا إذا لم يرد الانتقام ولم يُظهر ذلك، فإن أظهره فهو الغفور. والحليم كثير التجاوز عن الذنوب والستر على العيوب، يغفر بعد الستر، ويحفظ مودته لعباده. وعده حسن، وهو يفي بوعده. الحليم يستر العصاة بمغفرته، ويعفو عن المخالفين لشرعه، لا يستفزه تمرّد المتمردين، ولا يستفزه ظلم الظالمين. رُوي أن إبراهيم عليه السلام رأى رجلًا يرتكب ذنبًا فدعا عليه فهلك، ثم رأى ثانيًا وثالثًا فدعا عليهم فهلكوا، ثم رأى رابعًا فدعا عليه، فأوحى الله إليه: يا إبراهيم، مَهْ! لو كنا نُهلك كل عبد أذنب ما بقي إلا قليل، ولكن من أذنب أمهلناه، فإن تاب قبلنا توبته، وإن أصر أخَّرنا عقوبته ونحن نعلم أنه لا يفوتنا. ورُوي أن شابًا كان يكثر الذنوب ويصر عليها، بل كان يتوب ثم يعود فورًا إلى الذنب، فكرر ذلك مرارًا، فخاطبه الشيطان: إلى متى تذنب وتتوب؟ وأراد الشيطان أن يُقنِّطه من رحمة الله. فلما جاء الليل توضأ الشاب وصلى ركعتين، ثم رفع بصره إلى السماء وقال: يا حافظ الصالحين من الذنوب، يا راعي من رُعي من المعاصي، يا من جعل الصالحين صالحين! إن تكلني أجدني خائرًا، ناصيتي بيدك، وديوني بين يديك! يا مقلب القلوب، أسألك أن تثبت قلبي على دينك! فقال الله لملائكته: يا ملائكتي، أسمعتُم قوله؟ اشهدوا أني قد غفرت له ذنوبه السالفة، وعصمته مما بقي من عمره.",
    quran: [
      { surah: "Aal-i-Imraan", ayah: 155, arabic: "إِنَّ الَّذِينَ تَوَلَّوْا مِنْكُمْ يَوْمَ الْتَقَى الْجَمْعَانِ إِنَّمَا اسْتَزَلَّهُمُ الشَّيْطَانُ بِبَعْضِ مَا كَسَبُوا ۖ وَلَقَدْ عَفَا اللَّهُ عَنْهُمْ ۗ إِنَّ اللَّهَ غَفُورٌ حَلِيمٌ", translation: "Those of you who fled on the day when the two hosts met, only Satan had made them stumble because of some of their deeds. Certainly, Allah has excused them, for Allah is all-forgiving, all-forbearing." },
      { surah: "An-Nahl", ayah: 61, arabic: "وَلَوْ يُؤَاخِذُ اللَّهُ النَّاسَ بِظُلْمِهِمْ مَا تَرَكَ عَلَيْهَا مِنْ دَابَّةٍ وَلَٰكِنْ يُؤَخِّرُهُمْ إِلَىٰ أَجَلٍ مُسَمًّى ۖ فَإِذَا جَاءَ أَجَلُهُمْ لَا يَسْتَأْخِرُونَ سَاعَةً ۖ وَلَا يَسْتَقْدِمُونَ", translation: "Were Allah to take mankind to task for their wrongdoing, He would not leave any living being upon it. But He respites them until a specified time; so when their time comes they shall not defer it by a single hour nor shall they advance it." },
      { surah: "At-Tawba", ayah: 114, arabic: "وَمَا كَانَ اسْتِغْفَارُ إِبْرَاهِيمَ لِأَبِيهِ إِلَّا عَنْ مَوْعِدَةٍ وَعَدَهَا إِيَّاهُ فَلَمَّا تَبَيَّنَ لَهُ أَنَّهُ عَدُوٌّ لِلَّهِ تَبَرَّأَ مِنْهُ ۚ إِنَّ إِبْرَاهِيمَ لَأَوَّاهٌ حَلِيمٌ", translation: "Abraham’s pleading forgiveness for his father was only to fulfill a promise he had made him. So when it became manifest to him that he was an enemy of God, he repudiated him. Indeed Abraham was most plaintive and forbearing." },
      { surah: "Hud", ayah: 75, arabic: "إِنَّ إِبْرَاهِيمَ لَحَلِيمٌ أَوَّاهٌ مُنِيبٌ", translation: "Abraham was indeed most forbearing, plaintive, [and] penitent." },
      { surah: "Aal-i-Imraan", ayah: 101, arabic: "وَكَيْفَ تَكْفُرُونَ وَأَنْتُمْ تُتْلَىٰ عَلَيْكُمْ آيَاتُ اللَّهِ وَفِيكُمْ رَسُولُهُ ۗ وَمَنْ يَعْتَصِمْ بِاللَّهِ فَقَدْ هُدِيَ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ", translation: "And how would you be faithless while the signs of Allah are recited to you and His Apostle is in your midst? Whoever takes recourse in Allah is certainly guided to a straight path." },
      { surah: "Al-Baqara", ayah: 225, arabic: "لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ وَلَٰكِنْ يُؤَاخِذُكُمْ بِمَا كَسَبَتْ قُلُوبُكُمْ ۗ وَاللَّهُ غَفُورٌ حَلِيمٌ", translation: "Allah will not take you to task for what is unconsidered in your oaths, but He will take you to task for what your hearts have incurred, and Allah is all-forgiving, all-forbearing." },
      { surah: "Al-Israa", ayah: 44, arabic: "تُسَبِّحُ لَهُ السَّمَاوَاتُ السَّبْعُ وَالْأَرْضُ وَمَنْ فِيهِنَّ ۚ وَإِنْ مِنْ شَيْءٍ إِلَّا يُسَبِّحُ بِحَمْدِهِ وَلَٰكِنْ لَا تَفْقَهُونَ تَسْبِيحَهُمْ ۗ إِنَّهُ كَانَ حَلِيمًا غَفُورًا", translation: "The seven heavens glorify Him, and the earth [too], and whoever is in them. There is not a thing but celebrates His praise, but you do not understand their glorification. Indeed, He is all-forbearing, all-forgiving." }
    ],
    videoUrl: null
  },

  /* ─── 64 ─── */
  {
    id: 80,
    no: 64,
    ar: 'التَّوَّاب',
    transliteration: 'At-Tawwab',
    meaningEn: 'The Ever-Pardoning',
    tafsirAr: 'التواب: الذي يقبل توبة عباده مهما تكررت، ويرجع عليهم برحمته، ويفرح بتوبتهم.',
    tafsirEn: 'At-Tawwab: The One who accepts the repentance of His servants however often they return, turning to them with mercy, rejoicing in their return.',
        about: "Al-Tawwab accepts the repentance of His servants and forgives their sins. He accepts the repentance of one who disobeys Him then returns to obeying Him. And if he commits a sin then returns to Him, He welcomes him back. He forgives the one who slips from the right path then apologizes to Him and overlooks his sin. As long as the servant of Allah seeks tawbah, the Lord remains Forgiving. Anas ibn Malik has said that he had heard the Messenger of Allah quoting his Lord saying, \"O son of Adam! So long as you invoke Me and place all your hope on Me, I shall forgive you, and I do not mind. O son of Adam! Even if your sins were to pile up and reach the skies, then you seek My forgiveness, I shall forgive you. O son of Adam! If you come to Me after having committed as many sins as would fill the earth, believing in Me, associating no partners with Me, I shall grant you their equal in forgiveness.\"",
        aboutAr: "التواب يقبل توبة عباده ويغفر ذنوبهم. يقبل توبة من عصاه ثم رجع إلى طاعته. وإن أذنب ثم رجع إليه استقبله. ويغفر لمن زل عن الصراط ثم اعتذر إليه ويتجاوز عن ذنبه. وما دام العبد يطلب التوبة فالرب غفور. قال أنس بن مالك: سمعت رسول الله ﷺ يروي عن ربه: «يا ابن آدم، إنك ما دعوتني ورجوتني غفرت لك على ما كان منك ولا أبالي. يا ابن آدم، لو بلغت ذنوبك عنان السماء ثم استغفرتني غفرت لك. يا ابن آدم، إنك لو أتيتني بقراب الأرض خطايا ثم لقيتني لا تشرك بي شيئًا لأتيتك بقرابها مغفرة».",
    quran: [
      { surah: "Al-Baqara", ayah: 160, arabic: "إِلَّا الَّذِينَ تَابُوا وَأَصْلَحُوا وَبَيَّنُوا فَأُولَٰئِكَ أَتُوبُ عَلَيْهِمْ ۚ وَأَنَا التَّوَّابُ الرَّحِيمُ", translation: "except such as repent, make amends, and clarify—those I shall pardon, and I am the All-clement, the All-merciful." },
      { surah: "At-Tawba", ayah: 118, arabic: "وَعَلَى الثَّلَاثَةِ الَّذِينَ خُلِّفُوا حَتَّىٰ إِذَا ضَاقَتْ عَلَيْهِمُ الْأَرْضُ بِمَا رَحُبَتْ وَضَاقَتْ عَلَيْهِمْ أَنْفُسُهُمْ وَظَنُّوا أَنْ لَا مَلْجَأَ مِنَ اللَّهِ إِلَّا إِلَيْهِ ثُمَّ تَابَ عَلَيْهِمْ لِيَتُوبُوا ۚ إِنَّ اللَّهَ هُوَ التَّوَّابُ الرَّحِيمُ", translation: "and to the three who were left behind. When the earth became narrow for them with [all] its expanse, and their own souls weighed heavily on them, and they knew that there was no refuge from Allah except in Him, then He turned clemently toward them so that they might be penitent. Indeed Allah is the All-clement, the All-merciful." }
    ],
    videoUrl: null
  },

  /* ─── 65 ─── */
  {
    id: 68,
    no: 65,
    ar: 'الصَّمَد',
    transliteration: 'As-Samad',
    meaningEn: 'The Eternal, The Self-Sufficient',
    tafsirAr: 'الصمد: الذي يُصمد إليه في الحوائج، السيد الذي كمل في سؤدده، لا يقضى دونه أمر.',
    tafsirEn: 'As-Samad: The Eternal upon whom all depend for their needs, the Master of perfect sovereignty — no affair is decided without Him.',
        about: "Al-Samad is an Attribute of Allah whose linguistic meanings include the following: the ultimate goal, the obeyed Master without Whose command nothing can happen, the Support of those who need to be supported, the One to Whom all matters are referred, the One to Whom all issues are rendered and regarding which nobody else decides, the One to Whom pleas are directed. A-Samad is approached to grant the pleas and is pleaded to make wishes come true. He is the Master sought during the time of need. Arabs describe a household as Samad if people go there in the hope of fulfilling their worldly needs. ‹ Previous 67 . Al-Ahad All Names Next 69 . Al-Qaadir › Quran · Hadith · Duas · 99 Names — daily companions for every seeker.",
        aboutAr: "الصمد من صفات الله التي تشمل معانيها اللغوية: المقصد الأخير، والسيد المطاع الذي لا يتم أمر إلا بإذنه، ومُعين من يحتاج إلى العون، والذي تُرجع إليه الأمور كلها، والذي تُرد إليه المسائل ولا يقضي فيها غيره، والذي تُوجه إليه الحاجات. والصمد يُقصد لقضاء الحوائج، ويُستغاث به لتحقيق الأماني. وهو السيد الذي يُلتجأ إليه عند الشدة. وتقول العرب للبيت الذي يقصده الناس لقضاء حوائجهم: بيت صمد.",
    quran: [],
    videoUrl: null
  },

  /* ─── 66 ─── */
  {
    id: 88,
    no: 66,
    ar: 'الْغَنِيّ',
    transliteration: 'Al-Ghaniyy',
    meaningEn: 'The Self-Sufficient',
    tafsirAr: 'الغني: الذي لا يحتاج إلى شيء، وكل شيء يحتاج إليه، غناه ذاتي، وفقر الخلق إليه دائم.',
    tafsirEn: 'Al-Ghaniyy: The One who needs nothing, while all things need Him — His self-sufficiency is inherent, and creation\'s need of Him is constant.',
        about: "Al-Ghaniyy has no need, within Himself or in His Attributes or deeds, for anything or anyone at all. He needs none while everything and everyone need Him. Al-Ghaniyy is the Perfect One due to what He has and what is with Him. Our Lord, the Most Praiseworthy, is referred to as such because need is a deficiency, and the needy person is incapable of attaining what he desires or aspires for. The one who is needed has an advantage, because of what he has, over the one who is in need of him. Deficiency is out of the question in the case of the Absolute al-Ghaniyy, and incapacitation cannot be attributed to Him, Praise to Him, nor can anyone do Him a favour, for everything is His own creation and invention; He formed and created it, and it is totally dependent on Him in everything. Everything is exactly what the Creator wants it to be.",
        aboutAr: "الغني لا حاجة به في ذاته ولا في صفاته ولا في أفعاله إلى شيء ولا إلى أحد. لا يحتاج إلى أحد وكل شيء وكل أحد محتاج إليه. والغني هو الكامل بما له وعنده. وربنا المحمود يُوصف بذلك لأن الحاجة نقص، والمحتاج عاجز عن بلوغ ما يشتهي أو يطمح إليه. والمحتاج إليه له فضل على المحتاج بما عنده. والنقص محال في حق الغني المطلق، والعجز لا يُنسب إليه سبحانه، ولا يتفضل عليه أحد، فكل شيء خلقه وابتدعه، صوَّره وخلقه، وهو مفتقر إليه في كل شيء. وكل شيء على ما أراد الخالق أن يكون.",
    quran: [
      { surah: "Faatir", ayah: 15, arabic: "يَا أَيُّهَا النَّاسُ أَنْتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ", translation: "O mankind! You are the ones who stand in need of Allah, and Allah—He is the All-sufficient, the All-laudable." },
      { surah: "Al-Hajj", ayah: 64, arabic: "لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَإِنَّ اللَّهَ لَهُوَ الْغَنِيُّ الْحَمِيدُ", translation: "To Him belongs whatever is in the heavens and whatever is in the earth, Indeed Allah is the All-sufficient, the All-laudable." },
      { surah: "Ad-Dhuhaa", ayah: 8, arabic: "وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ", translation: "Did He not find you needy, and enrich you?" },
      { surah: "Aal-i-Imraan", ayah: 181, arabic: "لَقَدْ سَمِعَ اللَّهُ قَوْلَ الَّذِينَ قَالُوا إِنَّ اللَّهَ فَقِيرٌ وَنَحْنُ أَغْنِيَاءُ ۘ سَنَكْتُبُ مَا قَالُوا وَقَتْلَهُمُ الْأَنْبِيَاءَ بِغَيْرِ حَقٍّ وَنَقُولُ ذُوقُوا عَذَابَ الْحَرِيقِ", translation: "Allah has certainly heard the remark of those who said, ‘Allah is poor and we are rich.’ We will record what they have said, and their killing of the prophets unjustly, and We shall say, ‘Taste the punishment of the burning." },
      { surah: "Aal-i-Imraan", ayah: 97, arabic: "فِيهِ آيَاتٌ بَيِّنَاتٌ مَقَامُ إِبْرَاهِيمَ ۖ وَمَنْ دَخَلَهُ كَانَ آمِنًا ۗ وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا ۚ وَمَنْ كَفَرَ فَإِنَّ اللَّهَ غَنِيٌّ عَنِ الْعَالَمِينَ", translation: "In it are manifest signs [and] Abraham’s Station, and whoever enters it shall be secure. And it is the duty of mankind toward Allah to make pilgrimage to the House—for those who can afford the journey to it—and should anyone renege [on his obligation], Allah is indeed without need of the creatures." },
      { surah: "Al-Baqara", ayah: 273, arabic: "لِلْفُقَرَاءِ الَّذِينَ أُحْصِرُوا فِي سَبِيلِ اللَّهِ لَا يَسْتَطِيعُونَ ضَرْبًا فِي الْأَرْضِ يَحْسَبُهُمُ الْجَاهِلُ أَغْنِيَاءَ مِنَ التَّعَفُّفِ تَعْرِفُهُمْ بِسِيمَاهُمْ لَا يَسْأَلُونَ النَّاسَ إِلْحَافًا ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ", translation: "[The charities are] for the poor who are straitened in the way of Allah, not capable of moving about in the land [for trade]. The unaware suppose them to be well-off because of their reserve. You recognize them by their mark; they do not ask the people importunately. And whatever wealth you may spend, Allah indeed knows it." }
    ],
    videoUrl: null
  },

  /* ─── 67 ─── */
  {
    id: 44,
    no: 67,
    ar: 'الْمُجِيب',
    transliteration: 'Al-Mujib',
    meaningEn: 'The Responsive',
    tafsirAr: 'المجيب: الذي يجيب دعاء الداعين، ويستجيب لعباده إذا دعوه، ويعطيهم سؤالهم.',
    tafsirEn: 'Al-Mujib: The One who answers the call of those who call upon Him, responding when they ask.',
        about: "Al-Mujeeb, Allah, responds to the plea of those who plead to Him and helps them, Who favourably answers the supplication of those who supplicate to Him, Who removes the need of those in need and gives them sufficiently. He even gives prior to being asked and accepts even prior to being pleaded. He knows the need of those who are in need before they pray Him, and He since eternity knows all their needs, so He has provided them with means to satisfy all their needs: He creates foods and all types of sustenance for them; He creates the tools and the means to get such tools to the hands of those who need them. Al-Mujeeb responds to the pleas of those who plead to Him. Since time immemorial, He knew in advance what they needed. He goes to the rescue of those who are in dire need of help, and He does not disappoint anyone who pleads to Him.",
        aboutAr: "المجيب، الله سبحانه، يستجيب لمن دعاه ويُغيثه، ويجيب دعاء الداعين، ويكشف حاجة المحتاجين ويُعطيهم ما يكفيهم. بل يعطي قبل أن يُسأل، ويقبل قبل أن يُستغاث به. يعلم حاجة المحتاجين قبل أن يدعوه، ويعلم منذ الأزل جميع حاجاتهم، فقد هيأ لهم سبل قضاء حوائجهم: يخلق لهم الأطعمة والأرزاق، ويخلق الأدوات والوسائل لتصل إلى من يحتاجها. والمجيب يستجيب لدعاء الداعين، وقد علم منذ الأزل ما يحتاجون إليه. يغيث الملهوفين، ولا يخيب من دعاه.",
    quran: [
      { surah: "Hud", ayah: 61, arabic: "وَإِلَىٰ ثَمُودَ أَخَاهُمْ صَالِحًا ۚ قَالَ يَا قَوْمِ اعْبُدُوا اللَّهَ مَا لَكُمْ مِنْ إِلَٰهٍ غَيْرُهُ ۖ هُوَ أَنْشَأَكُمْ مِنَ الْأَرْضِ وَاسْتَعْمَرَكُمْ فِيهَا فَاسْتَغْفِرُوهُ ثُمَّ تُوبُوا إِلَيْهِ ۚ إِنَّ رَبِّي قَرِيبٌ مُجِيبٌ", translation: "And to Thamud [We sent] Salih, their brother. He said, ‘O my people! Worship Allah. You have no other god besides Him. He brought you forth from the earth and made it your habitation. So plead with Him for forgiveness, then turn to Him penitently. My Lord is indeed nearmost [and] responsive.’" },
      { surah: "As-Saaffaat", ayah: 75, arabic: "وَلَقَدْ نَادَانَا نُوحٌ فَلَنِعْمَ الْمُجِيبُونَ", translation: "Certainly Noah called out to Us, and how well did We respond!" },
      { surah: "Aal-i-Imraan", ayah: 195, arabic: "فَاسْتَجَابَ لَهُمْ رَبُّهُمْ أَنِّي لَا أُضِيعُ عَمَلَ عَامِلٍ مِنْكُمْ مِنْ ذَكَرٍ أَوْ أُنْثَىٰ ۖ بَعْضُكُمْ مِنْ بَعْضٍ ۖ فَالَّذِينَ هَاجَرُوا وَأُخْرِجُوا مِنْ دِيَارِهِمْ وَأُوذُوا فِي سَبِيلِي وَقَاتَلُوا وَقُتِلُوا لَأُكَفِّرَنَّ عَنْهُمْ سَيِّئَاتِهِمْ وَلَأُدْخِلَنَّهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ثَوَابًا مِنْ عِنْدِ اللَّهِ ۗ وَاللَّهُ عِنْدَهُ حُسْنُ الثَّوَابِ", translation: "Then their Lord answered them, ‘I do not waste the work of any worker among you, whether male or female; you are all on the same footing. So those who migrated and were expelled from their homes, and were tormented in My way, and those who fought and were killed—I will surely absolve them of their misdeeds and I will admit them into gardens with streams running in them, as a reward from Allah, and Allah—with Him is the best of rewards.’" },
      { surah: "Al-Anbiyaa", ayah: 83, arabic: "وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ", translation: "And [remember] Job, when he called out to his Lord, ‘Indeed distress has befallen me, and You are the most merciful of the merciful.’" },
      { surah: "An-Naml", ayah: 62, arabic: "أَمَّنْ يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ وَيَجْعَلُكُمْ خُلَفَاءَ الْأَرْضِ ۗ أَإِلَٰهٌ مَعَ اللَّهِ ۚ قَلِيلًا مَا تَذَكَّرُونَ", translation: "Is He who answers the call of the distressed [person] when he invokes Him and removes his distress, and makes you successors on the earth...? What! Is there a god besides Allah? Little is the admonition that you take." },
      { surah: "Al-Anfaal", ayah: 9, arabic: "إِذْ تَسْتَغِيثُونَ رَبَّكُمْ فَاسْتَجَابَ لَكُمْ أَنِّي مُمِدُّكُمْ بِأَلْفٍ مِنَ الْمَلَائِكَةِ مُرْدِفِينَ", translation: "When you appealed to your Lord for help, He answered you: ‘I will aid you with a thousand angels in a file.’" },
      { surah: "Al-Baqara", ayah: 186, arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ", translation: "When My servants ask you about Me, [tell them that] I am indeed nearmost. I answer the supplicant’s call when he calls Me. So let them respond to Me, and let them have faith in Me, so that they may fare rightly." },
      { surah: "Al-Ghaafir", ayah: 60, arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ۚ إِنَّ الَّذِينَ يَسْتَكْبِرُونَ عَنْ عِبَادَتِي سَيَدْخُلُونَ جَهَنَّمَ دَاخِرِينَ", translation: "Your Lord has said, ‘Call Me, and I will hear you!’ Indeed those who are disdainful of My worship will enter hell in utter humiliation." },
      { surah: "Ar-Ra'd", ayah: 18, arabic: "لِلَّذِينَ اسْتَجَابُوا لِرَبِّهِمُ الْحُسْنَىٰ ۚ وَالَّذِينَ لَمْ يَسْتَجِيبُوا لَهُ لَوْ أَنَّ لَهُمْ مَا فِي الْأَرْضِ جَمِيعًا وَمِثْلَهُ مَعَهُ لَافْتَدَوْا بِهِ ۚ أُولَٰئِكَ لَهُمْ سُوءُ الْحِسَابِ وَمَأْوَاهُمْ جَهَنَّمُ ۖ وَبِئْسَ الْمِهَادُ", translation: "For those who answer [the summons of] their Lord there shall be the best [of rewards]. But those who do not answer Him, even if they possessed all that is on the earth and as much of it besides, they would surely offer it to redeem themselves with it. For such there shall be an adverse reckoning, and their refuge shall be hell, and it is an evil resting place." },
      { surah: "Al-Anfaal", ayah: 24, arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَجِيبُوا لِلَّهِ وَلِلرَّسُولِ إِذَا دَعَاكُمْ لِمَا يُحْيِيكُمْ ۖ وَاعْلَمُوا أَنَّ اللَّهَ يَحُولُ بَيْنَ الْمَرْءِ وَقَلْبِهِ وَأَنَّهُ إِلَيْهِ تُحْشَرُونَ", translation: "O you who have faith! Answer Allah and the Apostle when he summons you to that which will give you life. Know that Allah intervenes between a man and his heart and that toward Him you will be mustered." }
    ],
    videoUrl: null
  },

  /* ─── 68 ─── */
  {
    id: 55,
    no: 68,
    ar: 'الْوَلِيّ',
    transliteration: 'Al-Waliyy',
    meaningEn: 'The Protecting Friend',
    tafsirAr: 'الولي: الذي يتولى عباده المؤمنين بالحفظ والرعاية والنصرة، لا يخذل من تولاه.',
    tafsirEn: 'Al-Waliyy: The One who protects, nurtures, and supports His believing servants — never abandoning those who turn to Him.',
        about: "Al-Waliyy connotes closeness, nearness, one who may be an ally, a neighbor, a guardian, a relative, etc. It also means the supporter, the beloved one. Whoever aspires to be close to the Almighty will find Him willing to be his friend too, and whoever turns away from Allah, Allah will turn away from him, and Satan will welcome him with open arms.",
        aboutAr: "الولي يفيد القرب والدنو، والحليف والجار والولي والقريب. ويعني أيضًا الناصر والمحبوب. ومن أراد القرب من الله وجده وليًا قريبًا، ومن أعرض عن الله أعرض الله عنه، واستقبله الشيطان بذراعيه.",
    quran: [
      { surah: "Al-Baqara", ayah: 257, arabic: "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۖ وَالَّذِينَ كَفَرُوا أَوْلِيَاؤُهُمُ الطَّاغُوتُ يُخْرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ ۗ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ", translation: "Allah is the wali of the faithful: He brings them out of darkness into light. As for the faithless, their awliya are the fake deities, who drive them out of light into darkness. They shall be the inmates of the Fire, and they will remain in it [forever]." },
      { surah: "Yusuf", ayah: 101, arabic: "رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ وَعَلَّمْتَنِي مِنْ تَأْوِيلِ الْأَحَادِيثِ ۚ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنْتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", translation: "‘My Lord! You have granted me a share in the kingdom, and taught me the interpretation of dreams. Originator of the heavens and earth! You are my guardian in this world and the Hereafter! Let my death be in submission [to You], and unite me with the Righteous.’" },
      { surah: "Al-Baqara", ayah: 286, arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", translation: "Allah does not task any soul beyond its capacity. Whatever [good] it earns is to its own benefit, and whatever [evil] it incurs is to its own harm. ‘Our Lord! Take us not to task if we forget or make mistakes! Our Lord! Do not place upon us a burden as You placed on those who were before us! Our Lord! Do not lay upon us what we have no strength to bear! Excuse us, forgive us, and be merciful to us! You are our Master, so help us against the faithless lot!’" },
      { surah: "Al-An'aam", ayah: 62, arabic: "ثُمَّ رُدُّوا إِلَى اللَّهِ مَوْلَاهُمُ الْحَقِّ ۚ أَلَا لَهُ الْحُكْمُ وَهُوَ أَسْرَعُ الْحَاسِبِينَ", translation: "Then they are returned to Allah, their real master. Look! All judgement belongs to Him, and He is the swiftest of reckoners." },
      { surah: "Muhammad", ayah: 11, arabic: "ذَٰلِكَ بِأَنَّ اللَّهَ مَوْلَى الَّذِينَ آمَنُوا وَأَنَّ الْكَافِرِينَ لَا مَوْلَىٰ لَهُمْ", translation: "That is because Allah is the protector of the faithful, and because the faithless have no protector." },
      { surah: "Yunus", ayah: 62, arabic: "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ", translation: "Look! The friends of Allah will indeed have no fear nor will they grieve" },
      { surah: "Al-Qiyaama", ayah: 34, arabic: "أَوْلَىٰ لَكَ فَأَوْلَىٰ", translation: "So, woe to you! Woe to you!" },
      { surah: "Al-Hadid", ayah: 4, arabic: "هُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ ۚ يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا وَمَا يَنْزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا ۖ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ", translation: "It is He who created the heavens and the earth in six days; then settled on the Throne. He knows whatever enters the earth and whatever emerges from it and whatever descends from the sky and whatever ascends to it, and He is with you wherever you may be, and Allah watches what you do." },
      { surah: "Qaaf", ayah: 16, arabic: "وَلَقَدْ خَلَقْنَا الْإِنْسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ", translation: "Certainly We have created man and We know to what his soul tempts him, and We are nearer to him than his jugular vein." },
      { surah: "Al-Mujaadila", ayah: 7, arabic: "أَلَمْ تَرَ أَنَّ اللَّهَ يَعْلَمُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۖ مَا يَكُونُ مِنْ نَجْوَىٰ ثَلَاثَةٍ إِلَّا هُوَ رَابِعُهُمْ وَلَا خَمْسَةٍ إِلَّا هُوَ سَادِسُهُمْ وَلَا أَدْنَىٰ مِنْ ذَٰلِكَ وَلَا أَكْثَرَ إِلَّا هُوَ مَعَهُمْ أَيْنَ مَا كَانُوا ۖ ثُمَّ يُنَبِّئُهُمْ بِمَا عَمِلُوا يَوْمَ الْقِيَامَةِ ۚ إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "Have you not regarded that Allah knows whatever there is in the heavens and whatever there is in the earth? There dost not takes place any secret talk among three, but He is their fourth [companion], nor among five but He is their sixth, nor when they are less than that or more but He is with them wherever they may be. Then He will inform them about what they have done on the Day of Resurrection. Indeed Allah has knowledge of all things." },
      { surah: "At-Tawba", ayah: 71, arabic: "وَالْمُؤْمِنُونَ وَالْمُؤْمِنَاتُ بَعْضُهُمْ أَوْلِيَاءُ بَعْضٍ ۚ يَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ وَيُقِيمُونَ الصَّلَاةَ وَيُؤْتُونَ الزَّكَاةَ وَيُطِيعُونَ اللَّهَ وَرَسُولَهُ ۚ أُولَٰئِكَ سَيَرْحَمُهُمُ اللَّهُ ۗ إِنَّ اللَّهَ عَزِيزٌ حَكِيمٌ", translation: "But the faithful, men and women, are comrades of one another: they bid what is right and forbid what is wrong and maintain the prayer, give the zakat, and obey Allah and His Apostle. It is they to whom Allah will soon grant His mercy. Indeed Allah is all-mighty, all-wise." }
    ],
    videoUrl: null
  },

  /* ─── 69 ─── */
  {
    id: 47,
    no: 69,
    ar: 'الْوَدُود',
    transliteration: 'Al-Wadud',
    meaningEn: 'The Most Loving',
    tafsirAr: 'الودود: الذي يحب أولياءه ويحبونه، ويكون معهم بلطفه ورحمته، ويحب عباده الصالحين.',
    tafsirEn: 'Al-Wadud: The One who loves His allies and is loved by them, drawing near with kindness and mercy, loving His righteous servants.',
        about: "Al-Wadood very much loves His servants, Who tries to be loved even by the sinners through His forgiveness, and by all His creation by sustaining them and granting them sufficiently. Allah's righteous servants love Him due to their knowledge of His perfection and the perfection of His qualities, and due to His readiness to forgive. For all these reasons, al-Wadood is the Loving and the Beloved One. If a servant of Allah dives deeply into the depths of the knowledge of Allah's perfection, the perfection which causes a servant of Allah to love his Lord more and more, his knowledge will be crystallized, and he will find a great deal of contentment while worshipping Him accordingly. His knowledge of Him will then bear good fruits, and he, the servant of Allah, will turn to be the one who loves Him. He may also be understood to be the One Who loves His servants and the love for Whom bears good fruits according to the degree of love in the heart of each one of those who love Him.",
        aboutAr: "الودود يحب عباده حبًا شديدًا، ويتحبب حتى إلى العصاة بمغفرته، وإلى جميع خلقه برزقه وإحسانه الكافي. وعباد الله الصالحون يحبونه لعلمهم بكماله وكمال صفاته، ولسعة مغفرته. ولهذا كله فالودود هو المحب والمحبوب. وإذا غاص العبد في أعماق معرفة كمال الله، ذلك الكمال الذي يزيده حبًا لربه، صفا علمه ووجد قناعة عظيمة في عبادته. فتُثمر معرفته به ثمارًا طيبة، فيصير العبد هو المحب. وقد يُفهم أيضًا أنه الذي يحب عباده، وأن محبته تُثمر ثمارًا حسنة على قدر ما في قلب كل محب من المحبة.",
    quran: [
      { surah: "Al-Burooj", ayah: 14, arabic: "وَهُوَ الْغَفُورُ الْوَدُودُ", translation: "and He is the All-forgiving, the All-affectionate," },
      { surah: "Al-Maaida", ayah: 54, arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا مَنْ يَرْتَدَّ مِنْكُمْ عَنْ دِينِهِ فَسَوْفَ يَأْتِي اللَّهُ بِقَوْمٍ يُحِبُّهُمْ وَيُحِبُّونَهُ أَذِلَّةٍ عَلَى الْمُؤْمِنِينَ أَعِزَّةٍ عَلَى الْكَافِرِينَ يُجَاهِدُونَ فِي سَبِيلِ اللَّهِ وَلَا يَخَافُونَ لَوْمَةَ لَائِمٍ ۚ ذَٰلِكَ فَضْلُ اللَّهِ يُؤْتِيهِ مَنْ يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ", translation: "O you who have faith! Should any of you desert his religion, Allah will soon bring a people whom He loves and who love Him, [who will be] humble towards the faithful, stern towards the faithless, waging jihad in the way of Allah, not fearing the blame of any blamer. That is Allah’s grace, which He grants to whomever He wishes, and Allah is all-bounteous, all-knowing." }
    ],
    videoUrl: null
  },

  /* ─── 70 ─── */
  {
    id: 46,
    no: 70,
    ar: 'الْحَكِيم',
    transliteration: 'Al-Hakim',
    meaningEn: 'The All-Wise',
    tafsirAr: 'الحكيم: الذي يضع كل شيء في موضعه، ويعلم بحقائق الأمور وعواقبها، وحكمه كلها بالغة في الحكمة.',
    tafsirEn: 'Al-Hakim: The One who places everything in its proper place, knowing the truth and outcome of all matters — His wisdom is absolute.',
        about: "Al-Hakeem is free from seeking any self-interest, nor can anyone object to anything He does. Al-Hakeem is adorned with wisdom, and wisdom is knowing the best of things through the best means. The best of everything is Allah; so, He is the Absolute al-Hakeem; He knows everything by the very best means of eternal and everlasting knowledge, the knowledge which nobody can conceive as ever coming to naught, nor can there be any doubt about it, and nobody can be described as such except Allah.",
        aboutAr: "الحكيم منزه عن طلب مصلحة لنفسه، ولا يعترض أحد على شيء من فعله. والحكيم متصف بالحكمة، والحكمة هي معرفة أفضل الأشياء بأفضل الوسائل. وأفضل كل شيء هو الله، فهو الحكيم المطلق. يعلم كل شيء بأفضل وجوه العلم الأزلي الأبدي، الذي لا يتصور أحد فناءه ولا يداخله شك، ولا يوصف بذلك أحد إلا الله.",
    quran: [
      { surah: "Al-Maaida", ayah: 118, arabic: "إِنْ تُعَذِّبْهُمْ فَإِنَّهُمْ عِبَادُكَ ۖ وَإِنْ تَغْفِرْ لَهُمْ فَإِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ", translation: "If You punish them, they are indeed Your creatures; but if You forgive them, You are indeed the All-mighty, the All-wise.’" },
      { surah: "Al-Muminoon", ayah: 115, arabic: "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ", translation: "Did you suppose that We created you aimlessly, and that you will not be brought back to Us?’" },
      { surah: "Al-Baqara", ayah: 269, arabic: "يُؤْتِي الْحِكْمَةَ مَنْ يَشَاءُ ۚ وَمَنْ يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا ۗ وَمَا يَذَّكَّرُ إِلَّا أُولُو الْأَلْبَابِ", translation: "He grants wisdom to whomever He wishes, and he, who is given wisdom, is certainly given an abundant good, and none takes admonition except those who possess intellect." },
      { surah: "Ash-Shu'araa", ayah: 83, arabic: "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", translation: "‘My Lord! Grant me [unerring] judgement, and unite me with the Righteous." },
      { surah: "Saad", ayah: 20, arabic: "وَشَدَدْنَا مُلْكَهُ وَآتَيْنَاهُ الْحِكْمَةَ وَفَصْلَ الْخِطَابِ", translation: "We consolidated his kingdom and gave him wisdom and conclusive speech." },
      { surah: "Aal-i-Imraan", ayah: 164, arabic: "لَقَدْ مَنَّ اللَّهُ عَلَى الْمُؤْمِنِينَ إِذْ بَعَثَ فِيهِمْ رَسُولًا مِنْ أَنْفُسِهِمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَإِنْ كَانُوا مِنْ قَبْلُ لَفِي ضَلَالٍ مُبِينٍ", translation: "Allah certainly favoured the faithful when He raised up among them an apostle from among themselves to recite to them His signs and to purify them and teach them the Book and wisdom, and earlier they had indeed been in manifest error." }
    ],
    videoUrl: null
  },

  /* ─── 71 ─── */
  {
    id: 34,
    no: 71,
    ar: 'الْغَفُور',
    transliteration: 'Al-Ghafur',
    meaningEn: 'The Ever-Forgiving',
    tafsirAr: 'الغفور: الذي يغفر الذنوب، ويستر العيوب، ويقبل التوبة من عباده مهما عظُمت ذنوبهم.',
    tafsirEn: 'Al-Ghafur: The One who forgives sins, covers faults, and accepts repentance from His servants, however great their sins.',
        about: "Al-Ghafoor is the Master Whose power is perfect; He may unconditionally forgive due to the favours He bestows upon His servants, and to His benevolence. The Holy Qur’an has referred quite often to forgiveness, and Allah has diversified it so that the hearts of those who disobey Him may not lose hope of His mercy, and so that no criminal will despond of the mercy of Allah. He forgives the sins and accepts the repentance.",
        aboutAr: "الغفور هو السيد الذي كملت قدرته، وقد يغفر بغير شرط بفضل ما يُنعم به على عباده وبإحسانه. وقد ذكر القرآن الكريم المغفرة كثيرًا، ونوَّع الله فيها لئلا تيأس قلوب العصاة من رحمته، ولئلا يقنط مذنب من رحمة الله. يغفر الذنوب ويقبل التوبة.",
    quran: [
      { surah: "Az-Zumar", ayah: 53, arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ", translation: "Say [that Allah declares,] ‘O My servants who have committed excesses against their own souls, do not despair of the mercy of Allah. Indeed Allah will forgive all sins. Indeed, He is the All-forgiving, the All-merciful." },
      { surah: "Al-Ghaafir", ayah: 3, arabic: "غَافِرِ الذَّنْبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ ۖ لَا إِلَٰهَ إِلَّا هُوَ ۖ إِلَيْهِ الْمَصِيرُ", translation: "forgiver of sins and acceptor of repentance, severe in retribution, [yet] all-bountiful; there is no god except Him, [and] toward Him is the destination." },
      { surah: "Al-A'raaf", ayah: 155, arabic: "وَاخْتَارَ مُوسَىٰ قَوْمَهُ سَبْعِينَ رَجُلًا لِمِيقَاتِنَا ۖ فَلَمَّا أَخَذَتْهُمُ الرَّجْفَةُ قَالَ رَبِّ لَوْ شِئْتَ أَهْلَكْتَهُمْ مِنْ قَبْلُ وَإِيَّايَ ۖ أَتُهْلِكُنَا بِمَا فَعَلَ السُّفَهَاءُ مِنَّا ۖ إِنْ هِيَ إِلَّا فِتْنَتُكَ تُضِلُّ بِهَا مَنْ تَشَاءُ وَتَهْدِي مَنْ تَشَاءُ ۖ أَنْتَ وَلِيُّنَا فَاغْفِرْ لَنَا وَارْحَمْنَا ۖ وَأَنْتَ خَيْرُ الْغَافِرِينَ", translation: "Moses chose seventy men from his people for Our tryst, and when the earthquake seized them, he said, ‘My Lord, had You wished, You would have destroyed them and me before. Will You destroy us because of what the fools amongst us have done? It is only Your test, by which You lead astray whomever You wish and guide whomever You wish. You are our master, so forgive us and have mercy on us, for You are the best of those who forgive." },
      { surah: "Taa-Haa", ayah: 82, arabic: "وَإِنِّي لَغَفَّارٌ لِمَنْ تَابَ وَآمَنَ وَعَمِلَ صَالِحًا ثُمَّ اهْتَدَىٰ", translation: "Indeed I forgive those who repent, become faithful, act righteously, and follow guidance.’" },
      { surah: "Az-Zumar", ayah: 5, arabic: "خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ ۖ يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ وَيُكَوِّرُ النَّهَارَ عَلَى اللَّيْلِ ۖ وَسَخَّرَ الشَّمْسَ وَالْقَمَرَ ۖ كُلٌّ يَجْرِي لِأَجَلٍ مُسَمًّى ۗ أَلَا هُوَ الْعَزِيزُ الْغَفَّارُ", translation: "He created the heavens and the earth with consummate wisdom. He winds the night over the day, and winds the day over the night, and He has disposed the sun and the moon, each moving for a specified term. Indeed, He is the All-mighty, the All-forgiver!" },
      { surah: "Al-Hijr", ayah: 49, arabic: "نَبِّئْ عِبَادِي أَنِّي أَنَا الْغَفُورُ الرَّحِيمُ", translation: "Inform my servants that I am indeed the All-forgiving, the All-merciful," },
      { surah: "An-Noor", ayah: 22, arabic: "وَلَا يَأْتَلِ أُولُو الْفَضْلِ مِنْكُمْ وَالسَّعَةِ أَنْ يُؤْتُوا أُولِي الْقُرْبَىٰ وَالْمَسَاكِينَ وَالْمُهَاجِرِينَ فِي سَبِيلِ اللَّهِ ۖ وَلْيَعْفُوا وَلْيَصْفَحُوا ۗ أَلَا تُحِبُّونَ أَنْ يَغْفِرَ اللَّهُ لَكُمْ ۗ وَاللَّهُ غَفُورٌ رَحِيمٌ", translation: "The well-off and the opulent among you should not vow that they will not give [any longer] to the relatives and the needy, and to those who have migrated in the way of Allah, and let them excuse and forbear. Do you not love that Allah should forgive you? Allah is all-forgiving, all-merciful." }
    ],
    videoUrl: null
  },

  /* ─── 72 ─── */
  {
    id: 56,
    no: 72,
    ar: 'الْحَمِيد',
    transliteration: 'Al-Hamid',
    meaningEn: 'The Praiseworthy',
    tafsirAr: 'الحميد: الذي يُحمد على كل حال، وهو المحمود في ذاته وصفاته وأفعاله.',
    tafsirEn: 'Al-Hamid: The One who is praised in every state — praised in His essence, attributes, and actions.',
        about: "Allah is al-Hameed due to praising His own Self since time immemorial, and also due to His servants praising Him. His qualities, such as His being Glorified and Exalted, are due to the fact that those who mention His Attribute glorify and exalt it. Hamd in this context means enumerating or the attempt to enumerate the qualities of perfection conceived by those who praise Him. Al-Hameed grants you success and compliments you for it; He wipes out your sins and does not embarrass you by exposing them. He is Praised due to His merits.",
        aboutAr: "الله هو الحميد بحمده لنفسه منذ الأزل، وبحمد عباده له. وصفاته، كونه المسبح المتعالي، هي لكون من يذكر صفاته يسبحها ويعليها. والحمد في هذا السياق يعني تعداد صفات الكمال التي يُدركها الحامدون أو محاولة تعدادها. والحميد يوفقك فيُثني عليك بذلك، ويمحو ذنوبك ولا يفضحك بإظهارها. وهو محمود لذاته واستحقاقه.",
    quran: [
      { surah: "Faatir", ayah: 15, arabic: "يَا أَيُّهَا النَّاسُ أَنْتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ", translation: "O mankind! You are the ones who stand in need of Allah, and Allah—He is the All-sufficient, the All-laudable." }
    ],
    videoUrl: null
  },

  /* ─── 73 ─── */
  {
    id: 38,
    no: 73,
    ar: 'الْحَفِيظ',
    transliteration: 'Al-Hafiz',
    meaningEn: 'The Preserver',
    tafsirAr: 'الحفيظ: الذي يحفظ كل شيء، ويحفظ أعمال العباد، ويحفظ أولياءه من كل سوء.',
    tafsirEn: 'Al-Hafiz: The One who preserves all things, records the deeds of His servants, and protects His allies from all harm.',
        about: "Al-Hafeez very much maintains the existence of everything that exists, Who safeguards contradictory elements against overwhelming one another such as what is hot and what is cold, what is moist and what is dry, qualities which Allah has created, making them inherent in our creation as well as in that of all animals and plants. When we say that the Almighty safeguards things, we mean that He knows them in all their quantities and intricacies, and that such knowledge is not altered by diminution, oversight, negligence, or forgetfulness. The other is that al-Hafeez safeguards things against loss: He guards them, and all His characteristics and perfection are above extinction.",
        aboutAr: "الحفيظ هو الذي يحفظ وجود كل موجود، ويحفظ العناصر المتضادة من أن يطغى بعضها على بعض، كالحر والبرد والرطوبة واليبوسة، وهي صفات خلقها الله وجعلها في فطرتنا وفطرة جميع الحيوانات والنباتات. وإذا قلنا إن الله يحفظ الأشياء فإنما نعني أنه يعلمها بمقاديرها ودقائقها، وأن هذا العلم لا يطرأ عليه نقص ولا سهو ولا غفلة ولا نسيان. والمعنى الآخر أن الحفيظ يحفظ الأشياء من الضياع، فهو يكلؤها، وصفاته كلها وكماله منزه عن الفناء.",
    quran: [
      { surah: "Saba", ayah: 21, arabic: "وَمَا كَانَ لَهُ عَلَيْهِمْ مِنْ سُلْطَانٍ إِلَّا لِنَعْلَمَ مَنْ يُؤْمِنُ بِالْآخِرَةِ مِمَّنْ هُوَ مِنْهَا فِي شَكٍّ ۗ وَرَبُّكَ عَلَىٰ كُلِّ شَيْءٍ حَفِيظٌ", translation: "He had no authority over them, but that We may ascertain those who believe in the Hereafter from those who are in doubt about it, and your Lord is watchful over all things." },
      { surah: "Al-Baqara", ayah: 238, arabic: "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ", translation: "Be watchful of your prayers, and [especially] the middle prayer, and stand in obedience to Allah;" },
      { surah: "Al-Baqara", ayah: 255, arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ", translation: "Allah—there is no god except Him—is the Living One, the All-sustainer. Neither drowsiness befalls Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that may intercede with Him except with His permission? He knows what is before them and what is behind them, and they do not comprehend anything of His knowledge except what He wishes. His seat embraces the heavens and the earth and He is not wearied by their preservation, and He is the All-exalted, the All-supreme." },
      { surah: "Al-Hijr", ayah: 9, arabic: "إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ", translation: "Indeed We have sent down the Reminder, and indeed We will preserve it." },
      { surah: "Ash-Shu'araa", ayah: 83, arabic: "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", translation: "‘My Lord! Grant me [unerring] judgement, and unite me with the Righteous." },
      { surah: "Al-Baqara", ayah: 128, arabic: "رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ", translation: "‘Our Lord, make us submissive to You, and [raise] from our progeny a nation submissive to You, and show us our rites [of worship], and turn to us clemently. Indeed You are the All-clement, the All-merciful.’" },
      { surah: "Taa-Haa", ayah: 25, arabic: "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي", translation: "He said, ‘My Lord! Open my breast for me." },
      { surah: "Al-Israa", ayah: 74, arabic: "وَلَوْلَا أَنْ ثَبَّتْنَاكَ لَقَدْ كِدْتَ تَرْكَنُ إِلَيْهِمْ شَيْئًا قَلِيلًا", translation: "And had We not fortified you, certainly you might have inclined toward them a bit." },
      { surah: "Al-Maaida", ayah: 67, arabic: "يَا أَيُّهَا الرَّسُولُ بَلِّغْ مَا أُنْزِلَ إِلَيْكَ مِنْ رَبِّكَ ۖ وَإِنْ لَمْ تَفْعَلْ فَمَا بَلَّغْتَ رِسَالَتَهُ ۚ وَاللَّهُ يَعْصِمُكَ مِنَ النَّاسِ ۗ إِنَّ اللَّهَ لَا يَهْدِي الْقَوْمَ الْكَافِرِينَ", translation: "O Apostle! Communicate that which has been sent down to you from your Lord, and if you do not, you will not have communicated His message, and Allah shall protect you from the people. Indeed Allah does not guide the faithless lot." },
      { surah: "Aal-i-Imraan", ayah: 8, arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ", translation: "[They say,] ‘Our Lord! Do not make our hearts swerve after You have guided us, and bestow Your mercy on us. Indeed, You are the All-munificent." }
    ],
    videoUrl: null
  },

  /* ─── 74 ─── */
  {
    id: 18,
    no: 74,
    ar: 'الْفَتَّاح',
    transliteration: 'Al-Fattah',
    meaningEn: 'The Opener, The Reliever',
    tafsirAr: 'الفتاح: الذي يفتح أبواب الرحمة والرزق، ويفتح المغلقة من الأمور بعلمه وحكمته.',
    tafsirEn: 'Al-Fattah: The One who opens the doors of mercy and provision, and unlocks closed matters through His wisdom.',
        about: "Al-Fattah is the One Who opens deadlocked matters and issues, Who reveals the truth, Who simplifies whatever seems to be complicated, Who controls the affairs of the heavens and the earth. So He is the One Who opens what is closed and Who has the keys to everything, Who widely opens the gates of sustenance and brings down rain whereby He brings life back to dead lands, Who grants victory and support for His prophets whom He sends to various lands so that the light of the truth may shine therein, and so that He may purge their souls from evil intentions. He opens the closed hearts and fills them with His light, so they become tranquil, and they enjoy the feeling of success. The Attribute \"al-Fattah\" inspires good manners which ought to be followed by anyone who correctly grasps the meanings it implies, who deeply contemplates upon it, who sincerely desires to be blessed by it. Among such manners is that one should maintain an attitude of beautiful anticipation of the Grace of Allah, continuously expecting to receive His favours, always looking forward to earning His blessings. He abandons haste, feels satisfied with his lot and with whatever his Lord has decreed for him. \"Contentment is a treasure that never depletes,\" says an Arabic axiom. How true!",
        aboutAr: "الفتاح هو الذي يفتح الأمور المستغلقة والمسائل المستعصية، ويُظهر الحق، وييسر ما يبدو معقدًا، ويدبر أمور السماوات والأرض. فهو الذي يفتح ما أُغلق، وبيده مفاتيح كل شيء، يفتح أبواب الرزق واسعًا، وينزل المطر فيُحيي به الأرض الميتة. وينصر أنبياءه الذين يرسلهم إلى البلدان ليشرق فيها نور الحق، وليُطهِّر نفوسهم من سوء المقاصد. ويفتح القلوب المغلقة فيملؤها بنوره، فتطمئن وتذوق طعم الفلاح. وصفة «الفتاح» تُلهم آدابًا حسنة ينبغي لمن فهم معانيها حق الفهم، وتدبرها بعمق، وأراد بركة التخلق بها أن يتحلى بها. ومن هذه الآداب: حسن الظن بفضل الله، ودوام انتظار نعمه، واستشراف بركاته، وترك العجلة، والرضا بالقسم وما قضى الرب. وقيل: «القناعة كنز لا يفنى»، وصدق من قال ذلك.",
    quran: [
      { surah: "Saba", ayah: 26, arabic: "قُلْ يَجْمَعُ بَيْنَنَا رَبُّنَا ثُمَّ يَفْتَحُ بَيْنَنَا بِالْحَقِّ وَهُوَ الْفَتَّاحُ الْعَلِيمُ", translation: "Say, ‘Our Lord will bring us together, then He will judge between us with justice, and He is the All-knowing Judge.’" },
      { surah: "Al-A'raaf", ayah: 89, arabic: "قَدِ افْتَرَيْنَا عَلَى اللَّهِ كَذِبًا إِنْ عُدْنَا فِي مِلَّتِكُمْ بَعْدَ إِذْ نَجَّانَا اللَّهُ مِنْهَا ۚ وَمَا يَكُونُ لَنَا أَنْ نَعُودَ فِيهَا إِلَّا أَنْ يَشَاءَ اللَّهُ رَبُّنَا ۚ وَسِعَ رَبُّنَا كُلَّ شَيْءٍ عِلْمًا ۚ عَلَى اللَّهِ تَوَكَّلْنَا ۚ رَبَّنَا افْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِالْحَقِّ وَأَنْتَ خَيْرُ الْفَاتِحِينَ", translation: "We would be fabricating a lie against Allah should we revert to your creed after Allah had delivered us from it. It does not behoove us to return to it, unless Allah, our Lord, should wish so. Our Lord embraces all things in [His] knowledge. In Allah we have put our trust.’ ‘Our Lord! Judge justly between us and our people, and You are the best of judges!’" },
      { surah: "Al-Anfaal", ayah: 19, arabic: "إِنْ تَسْتَفْتِحُوا فَقَدْ جَاءَكُمُ الْفَتْحُ ۖ وَإِنْ تَنْتَهُوا فَهُوَ خَيْرٌ لَكُمْ ۖ وَإِنْ تَعُودُوا نَعُدْ وَلَنْ تُغْنِيَ عَنْكُمْ فِئَتُكُمْ شَيْئًا وَلَوْ كَثُرَتْ وَأَنَّ اللَّهَ مَعَ الْمُؤْمِنِينَ", translation: "If you sought a verdict, the verdict has certainly come to you; and if you cease [your belligerence against the Prophet and his followers], it is better for you, but if you resume, We [too] shall return and your troops will never avail you though they should be ever so many, and [know] that Allah is with the faithful." },
      { surah: "Al-An'aam", ayah: 59, arabic: "وَعِنْدَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ وَمَا تَسْقُطُ مِنْ وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ وَلَا رَطْبٍ وَلَا يَابِسٍ إِلَّا فِي كِتَابٍ مُبِينٍ", translation: "With Him are the treasures of the Unseen; no one knows them except Him. He knows whatever there is in land and sea. No leaf falls without His knowing it, nor is there a grain in the darkness of the earth, nor anything fresh or withered but it is in a manifest Book." }
    ],
    videoUrl: null
  },

  /* ─── 75 ─── */
  {
    id: 48,
    no: 75,
    ar: 'الْمَجِيد',
    transliteration: 'Al-Majid',
    meaningEn: 'The Glorious',
    tafsirAr: 'المجيد: ذو الشرف والعز والكرم، واسع الفضل، عظيم الإحسان.',
    tafsirEn: 'Al-Majid: Possessor of honour, might, and generosity — vast in grace, magnificent in benevolence.',
        about: "\"Al-Majeed\" connotes general honour or abundance of wealth. A man who is majeed is extremely generous. Al-Majeed is Glorified to the utmost extent of Glorification due to His own merits, qualities, and actions. He is also Great in His attributes, beautiful in His power and authority. Al-Majeed has the utmost limit of glory; His benevolence is great. Al-Majeed is the great One, the One Whose status is Sublime, Who is most Benevolent.",
        aboutAr: "«المجيد» يفيد الشرف العام أو سعة الفضل. والرجل المجيد هو الكريم للغاية. والمجيد يُمجَّد غاية التمجيد لذاته وصفاته وأفعاله. وهو عظيم في صفاته، جميل في قدرته وسلطانه. والمجيد له منتهى المجد، وإحسانه عظيم. والمجيد هو العظيم، صاحب المقام الأعلى، الأوفر برًا وإحسانًا.",
    quran: [
      { surah: "Hud", ayah: 73, arabic: "قَالُوا أَتَعْجَبِينَ مِنْ أَمْرِ اللَّهِ ۖ رَحْمَتُ اللَّهِ وَبَرَكَاتُهُ عَلَيْكُمْ أَهْلَ الْبَيْتِ ۚ إِنَّهُ حَمِيدٌ مَجِيدٌ", translation: "They said, ‘Are you amazed at Allah’s dispensation? [That is] Allah’s mercy and His blessings upon you, members of the household. Indeed He is all-laudable, all-glorious.’" },
      { surah: "Qaaf", ayah: 1, arabic: "ق ۚ وَالْقُرْآنِ الْمَجِيدِ", translation: "Qaf. By the glorious Quran." }
    ],
    videoUrl: null
  },

  /* ─── 76 ─── */
  {
    id: 45,
    no: 76,
    ar: 'الْوَاسِع',
    transliteration: 'Al-Wasi\'',
    meaningEn: 'The All-Encompassing',
    tafsirAr: 'الواسع: الذي وسع علمه كل شيء، ووسعت رحمته كل شيء، ووسع جوده كل سائل.',
    tafsirEn: 'Al-Wasi\': The One whose knowledge embraces all things, whose mercy encompasses all, and whose generosity reaches every seeker.',
        about: "\"Al-Wasi\" can enrich everyone who is indigent, Whose mercy encompasses everything. His authority never ends; His benevolence is unlimited; His domain is endless. He never stops giving; He is never distracted by knowing something from knowing another, nor by one issue from taking care of another. His knowledge encompasses everything. His knowledge encompasses everything; His might suffices everything. His mercy is spacious; He is independent; His authority is above everything; His knowledge, might, and benevolence are the greatest. He is the One for the meanings of Whose Attributes there can be no limit, Whose knowledge is spacious, and so are His mercy and forgiveness; His domain is tremendous.",
        aboutAr: "الواسع يُغني كل فقير، ورحمته وسعت كل شيء. سلطانه لا ينتهي، وإحسانه غير محدود، وملكه لا حد له. لا يتوقف عطاؤه، ولا يشغله علم شيء عن علم آخر، ولا شأن عن شأن. علمه محيط بكل شيء، وعزته تكفي كل شيء. رحمته واسعة، وهو الغني، وسلطانه فوق كل شيء، وعلمه وعزته وإحسانه أعظم ما يكون. وهو الذي لا حد لمعاني صفاته، وعلمه واسع، وكذلك رحمته ومغفرته، وملكه عظيم.",
    quran: [
      { surah: "Al-Baqara", ayah: 115, arabic: "وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ", translation: "To Allah belong the east and the west: so whichever way you turn, there is the face of Allah! Allah is indeed all-bounteous, all-knowing." },
      { surah: "Al-An'aam", ayah: 80, arabic: "وَحَاجَّهُ قَوْمُهُ ۚ قَالَ أَتُحَاجُّونِّي فِي اللَّهِ وَقَدْ هَدَانِ ۚ وَلَا أَخَافُ مَا تُشْرِكُونَ بِهِ إِلَّا أَنْ يَشَاءَ رَبِّي شَيْئًا ۗ وَسِعَ رَبِّي كُلَّ شَيْءٍ عِلْمًا ۗ أَفَلَا تَتَذَكَّرُونَ", translation: "His people argued with him. He said, ‘Do you argue with me concerning Allah, while He has guided me for certain? I do not fear what you ascribe to Him as [His] partners, excepting anything that my Lord may wish. My Lord embraces all things in [His] knowledge. Will you not then take admonition?" },
      { surah: "Al-A'raaf", ayah: 156, arabic: "وَاكْتُبْ لَنَا فِي هَٰذِهِ الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ إِنَّا هُدْنَا إِلَيْكَ ۚ قَالَ عَذَابِي أُصِيبُ بِهِ مَنْ أَشَاءُ ۖ وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ ۚ فَسَأَكْتُبُهَا لِلَّذِينَ يَتَّقُونَ وَيُؤْتُونَ الزَّكَاةَ وَالَّذِينَ هُمْ بِآيَاتِنَا يُؤْمِنُونَ", translation: "And appoint goodness for us in this world and the Hereafter, for indeed we have come back to You.’ Said He, ‘I visit My punishment on whomever I wish, but My mercy embraces all things. Soon I shall appoint it for those who are Godwary and give the zakat and those who believe in Our signs" },
      { surah: "Taa-Haa", ayah: 98, arabic: "إِنَّمَا إِلَٰهُكُمُ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۚ وَسِعَ كُلَّ شَيْءٍ عِلْمًا", translation: "Indeed your God is Allah. There is no god except Him. He embraces all things in [His] knowledge.’" },
      { surah: "Al-A'raaf", ayah: 89, arabic: "قَدِ افْتَرَيْنَا عَلَى اللَّهِ كَذِبًا إِنْ عُدْنَا فِي مِلَّتِكُمْ بَعْدَ إِذْ نَجَّانَا اللَّهُ مِنْهَا ۚ وَمَا يَكُونُ لَنَا أَنْ نَعُودَ فِيهَا إِلَّا أَنْ يَشَاءَ اللَّهُ رَبُّنَا ۚ وَسِعَ رَبُّنَا كُلَّ شَيْءٍ عِلْمًا ۚ عَلَى اللَّهِ تَوَكَّلْنَا ۚ رَبَّنَا افْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِالْحَقِّ وَأَنْتَ خَيْرُ الْفَاتِحِينَ", translation: "We would be fabricating a lie against Allah should we revert to your creed after Allah had delivered us from it. It does not behoove us to return to it, unless Allah, our Lord, should wish so. Our Lord embraces all things in [His] knowledge. In Allah we have put our trust.’ ‘Our Lord! Judge justly between us and our people, and You are the best of judges!’" },
      { surah: "Al-Ghaafir", ayah: 7, arabic: "الَّذِينَ يَحْمِلُونَ الْعَرْشَ وَمَنْ حَوْلَهُ يُسَبِّحُونَ بِحَمْدِ رَبِّهِمْ وَيُؤْمِنُونَ بِهِ وَيَسْتَغْفِرُونَ لِلَّذِينَ آمَنُوا رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ", translation: "Those who bear the Throne, and those who are around it, celebrate the praise of their Lord and have faith in Him, and they plead for forgiveness for the faithful: ‘Our Lord! You embrace all things in mercy and knowledge. So forgive those who repent and follow Your way and save them from the punishment of hell." },
      { surah: "Adh-Dhaariyat", ayah: 47, arabic: "وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ", translation: "We have built the heaven with might, and indeed it is We who are its expanders." }
    ],
    videoUrl: null
  },

  /* ─── 77 ─── */
  {
    id: 14,
    no: 77,
    ar: 'الْغَفَّار',
    transliteration: 'Al-Ghaffar',
    meaningEn: 'The Ever-Forgiving',
    tafsirAr: 'الغفار: الذي يغفر الذنوب، ويعفو عن العيوب، ويستر الخطايا مهما تكررت.',
    tafsirEn: 'Al-Ghaffar: The One who repeatedly forgives sins, pardons faults, and covers errors no matter how often they occur.',
        about: "Al-Ghaffar is one of Allah's Attributes derived from ghufr and ghufran, which convey the meaning of: veiling, hiding, concealing. Allah's maghifra, forgiveness, is His veiling of one's sins, and His forgiveness by granting him His favour and mercy. He is the One Who forgives sins, veils the shortcomings, wipes out the sins by accepting one's repentance. He accepts His servants' repentance and is pleased thereby, and the One Who forgives the sins and turns them into good deeds by His great favour. He is the One Who forgives the sins though they may be great, and He veils them though they may be numerous. Al-Ghaffar is the One Who very often veils [the sins and faults of His servants], so much so that He does not propagate one's sins in the life of this world nor in the life hereafter. One of the companions of the Messenger of Allah was asked once, \"What did you hear the Messenger of Allah say with regard to one's silent supplication?\" He answered by saying that he had heard the Messenger of Allah say, \"Allah, the most Honoured, the Most Great, will touch His servant who believes in Him with His mercy by veiling his sin from the public in the life of this world, and in the life hereafter He will ask him about each and every sin and fault he had committed. Once he admits all of them and realizes that he is going to perish on their account, the Almighty will say, `I have veiled your sins in the past short life, and in this one I am going to forgive them.' Then he will be handed the book of his good deeds.\" All this happens to those who believe in Him; as regarding those who do not, and the hypocrites, He will deal with them quite differently.",
        aboutAr: "الغفار من صفات الله مشتق من الغفر والغفران، ومعناهما: الستر والإخفاء. ومغفرة الله هي ستره للذنوب وعفوه عنها بفضله ورحمته. هو الذي يغفر الذنوب ويستر العيوب ويمحو الخطايا بقبول التوبة. يقبل توبة عباده ويرضى بها، ويغفر الذنوب ويبدلها حسنات بفضله العظيم. يغفر الذنوب وإن عظمت، ويسترها وإن كثرت. والغفار هو كثير الستر لذنوب عباده وعيوبهم، حتى لا يُشيع ذنوبهم في الدنيا ولا في الآخرة. سُئل أحد أصحاب رسول الله ﷺ: ماذا سمعت رسول الله ﷺ يقول في الدعاء الخفي؟ فقال: سمعت رسول الله ﷺ يقول: «إن الله عز وجل يُدني عبده المؤمن منه يوم القيامة، فيقرره بذنوبه، فيقول: أتذكر ذنب كذا؟ أتذكر ذنب كذا؟ فيقول: رب، أذكر. حتى إذا قرره بذنوبه كلها ورأى في نفسه أنه هلك، قال الله تعالى: سترتها عليك في الدنيا، وأنا أغفرها لك اليوم. فيُعطى كتاب حسناته». وهذا يكون لأهل الإيمان، أما غيرهم والمنافقون فله معهم شأن آخر.",
    quran: [
      { surah: "Taa-Haa", ayah: 82, arabic: "وَإِنِّي لَغَفَّارٌ لِمَنْ تَابَ وَآمَنَ وَعَمِلَ صَالِحًا ثُمَّ اهْتَدَىٰ", translation: "Indeed I forgive those who repent, become faithful, act righteously, and follow guidance.’" },
      { surah: "Al-Ghaafir", ayah: 3, arabic: "غَافِرِ الذَّنْبِ وَقَابِلِ التَّوْبِ شَدِيدِ الْعِقَابِ ذِي الطَّوْلِ ۖ لَا إِلَٰهَ إِلَّا هُوَ ۖ إِلَيْهِ الْمَصِيرُ", translation: "forgiver of sins and acceptor of repentance, severe in retribution, [yet] all-bountiful; there is no god except Him, [and] toward Him is the destination." },
      { surah: "An-Nisaa", ayah: 110, arabic: "وَمَنْ يَعْمَلْ سُوءًا أَوْ يَظْلِمْ نَفْسَهُ ثُمَّ يَسْتَغْفِرِ اللَّهَ يَجِدِ اللَّهَ غَفُورًا رَحِيمًا", translation: "Whoever commits evil or wrongs himself and then pleads to Allah for forgiveness, will find Allah all-forgiving, all-merciful." },
      { surah: "Nooh", ayah: 10, arabic: "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا", translation: "telling [them]: ‘‘Plead to your Lord for forgiveness. Indeed, He is all-forgiving." },
      { surah: "Az-Zumar", ayah: 5, arabic: "خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ ۖ يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ وَيُكَوِّرُ النَّهَارَ عَلَى اللَّيْلِ ۖ وَسَخَّرَ الشَّمْسَ وَالْقَمَرَ ۖ كُلٌّ يَجْرِي لِأَجَلٍ مُسَمًّى ۗ أَلَا هُوَ الْعَزِيزُ الْغَفَّارُ", translation: "He created the heavens and the earth with consummate wisdom. He winds the night over the day, and winds the day over the night, and He has disposed the sun and the moon, each moving for a specified term. Indeed, He is the All-mighty, the All-forgiver!" },
      { surah: "Al-Qasas", ayah: 16, arabic: "قَالَ رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي فَغَفَرَ لَهُ ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ", translation: "He said, ‘My Lord! I have wronged myself. Forgive me!’ So He forgave him. Indeed, He is the All-forgiving, the All-merciful." },
      { surah: "Saad", ayah: 25, arabic: "فَغَفَرْنَا لَهُ ذَٰلِكَ ۖ وَإِنَّ لَهُ عِنْدَنَا لَزُلْفَىٰ وَحُسْنَ مَآبٍ", translation: "So We forgave him that, and indeed he has [a station of] nearness with Us and a good destination." },
      { surah: "Al-Fath", ayah: 2, arabic: "لِيَغْفِرَ لَكَ اللَّهُ مَا تَقَدَّمَ مِنْ ذَنْبِكَ وَمَا تَأَخَّرَ وَيُتِمَّ نِعْمَتَهُ عَلَيْكَ وَيَهْدِيَكَ صِرَاطًا مُسْتَقِيمًا", translation: "that Allah may forgive you what is past of your sin and what is to come, and that He may perfect His blessing upon you and guide you on a straight path," }
    ],
    videoUrl: null
  },

  /* ─── 78 ─── */
  {
    id: 43,
    no: 78,
    ar: 'الرَّقِيب',
    transliteration: 'Ar-Raqib',
    meaningEn: 'The Watchful',
    tafsirAr: 'الرقيب: الذي يراقب كل شيء، لا يغفل عن شيء، ويعلم أحوال العباد جميعًا.',
    tafsirEn: 'Ar-Raqib: The One who watches over all things — never heedless, fully aware of every state of every servant.',
        about: "Al-Raqeeb, that is, the One Who truly ever watches over us, is, of course, Allah. One Who is raqeeb regarding Allah is one who acknowledges that He oversees whatever we do and say, so he observes his duties towards Him. Allah, al-Raqeeb, knows our conditions and counts our breath. Al-Raqeeb never laxes nor forgets, Who is always present and is never absent, Who knows everything and nothing regarding the conditions of His creation can ever escape His knowledge. He manages the affairs of His servants, Who knows what they say, Who watches over His servants, Who observes what they do, Who is familiar with their innermost thoughts.",
        aboutAr: "الرقيب، أي الذي يراقبنا حقًا على الدوام، هو الله. ومن كان رقيبًا في حق الله فهو الذي يقر بأنه سبحانه رقيب على ما نفعل ونقول، فيراعي حقوقه. والله الرقيب يعلم أحوالنا ويحصي أنفاسنا. والرقيب لا يغفل ولا ينسى، حاضر لا يغيب، يعلم كل شيء ولا تخفى عليه أحوال خلقه. يدبر شؤون عباده، ويعلم ما يقولون، ويراقبهم، ويطَّلع على ما يفعلون، ويعلم دخائل نفوسهم.",
    quran: [
      { surah: "An-Nisaa", ayah: 1, arabic: "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ مِنْ نَفْسٍ وَاحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَاءً ۚ وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ ۚ إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا", translation: "O mankind! Be wary of your Lord who created you from a single soul, and created its mate from it, and from the two of them scattered numerous men and women. Be wary of Allah, in whose Name you adjure one another and [of severing ties with] blood relations. Indeed Allah is watchful over you." },
      { surah: "Qaaf", ayah: 18, arabic: "مَا يَلْفِظُ مِنْ قَوْلٍ إِلَّا لَدَيْهِ رَقِيبٌ عَتِيدٌ", translation: "he says no word but that there is a ready observer beside him." },
      { surah: "Al-Maaida", ayah: 117, arabic: "مَا قُلْتُ لَهُمْ إِلَّا مَا أَمَرْتَنِي بِهِ أَنِ اعْبُدُوا اللَّهَ رَبِّي وَرَبَّكُمْ ۚ وَكُنْتُ عَلَيْهِمْ شَهِيدًا مَا دُمْتُ فِيهِمْ ۖ فَلَمَّا تَوَفَّيْتَنِي كُنْتَ أَنْتَ الرَّقِيبَ عَلَيْهِمْ ۚ وَأَنْتَ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ", translation: "I did not say to them [anything] except what You had commanded me [to say]: ‘‘Worship Allah, my Lord and your Lord.’’ And I was a witness to them so long as I was among them. But when You had taken me away, You Yourself were watchful over them, and You are witness to all things." },
      { surah: "Al-Ahzaab", ayah: 52, arabic: "لَا يَحِلُّ لَكَ النِّسَاءُ مِنْ بَعْدُ وَلَا أَنْ تَبَدَّلَ بِهِنَّ مِنْ أَزْوَاجٍ وَلَوْ أَعْجَبَكَ حُسْنُهُنَّ إِلَّا مَا مَلَكَتْ يَمِينُكَ ۗ وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ رَقِيبًا", translation: "Beyond that, women are not lawful for you, nor that you should change them for other wives even though their beauty should impress you, except those whom your right hand owns. Allah is watchful over all things." },
      { surah: "Taa-Haa", ayah: 46, arabic: "قَالَ لَا تَخَافَا ۖ إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ", translation: "He said, ‘Do not be afraid, for I will be with the two of you, hearing and seeing [whatever happens]." },
      { surah: "Ar-Ra'd", ayah: 8, arabic: "اللَّهُ يَعْلَمُ مَا تَحْمِلُ كُلُّ أُنْثَىٰ وَمَا تَغِيضُ الْأَرْحَامُ وَمَا تَزْدَادُ ۖ وَكُلُّ شَيْءٍ عِنْدَهُ بِمِقْدَارٍ", translation: "Allah knows what every female carries [in her womb], and what the wombs reduce and what they increase, and everything is by [precise] measure with Him," },
      { surah: "Al-An'aam", ayah: 59, arabic: "وَعِنْدَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ وَمَا تَسْقُطُ مِنْ وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ وَلَا رَطْبٍ وَلَا يَابِسٍ إِلَّا فِي كِتَابٍ مُبِينٍ", translation: "With Him are the treasures of the Unseen; no one knows them except Him. He knows whatever there is in land and sea. No leaf falls without His knowing it, nor is there a grain in the darkness of the earth, nor anything fresh or withered but it is in a manifest Book." },
      { surah: "Al-Hadid", ayah: 4, arabic: "هُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ فِي سِتَّةِ أَيَّامٍ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ ۚ يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا وَمَا يَنْزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا ۖ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ", translation: "It is He who created the heavens and the earth in six days; then settled on the Throne. He knows whatever enters the earth and whatever emerges from it and whatever descends from the sky and whatever ascends to it, and He is with you wherever you may be, and Allah watches what you do." },
      { surah: "Ad-Dukhaan", ayah: 59, arabic: "فَارْتَقِبْ إِنَّهُمْ مُرْتَقِبُونَ", translation: "So wait! They [too] are waiting." }
    ],
    videoUrl: null
  },

  /* ─── 79 ─── */
  {
    id: 20,
    no: 79,
    ar: 'الْقَابِض',
    transliteration: 'Al-Qabid',
    meaningEn: 'The Withholder',
    tafsirAr: 'القابض: الذي يقبض الرزق والأرواح بحكمته، ويقبض القلوب بسطوته.',
    tafsirEn: 'Al-Qabid: The One who withholds provision and souls by His wisdom, and constricts hearts by His authority.',
        about: "Al-Qabid is the One Who takes hold of the hearts, Who controls them, Who isolates them through their lack of knowledge, through their own oversights. He takes hold of some hearts, so He unveils to them His Greatness and Glory. He pleases other hearts through the means whereby He gets closer to them out of His own Kindness, Munificence, and Beauty. Al-Qabid is the One Who unveils His Glory to you, so He protects you; He is the One Who makes you dread being distanced from Him.",
        aboutAr: "القابض هو الذي يقبض على القلوب ويتصرف فيها، ويُوحشها بجهلها وغفلاتها. يقبض على بعض القلوب فيكشف لها عظمته وجلاله. ويُرضي قلوبًا أخرى بما يتقرب به إليها من لطفه وجوده وجماله. والقابض هو الذي يكشف لك جلاله فيحفظك، وهو الذي يُخيفك من البعد عنه.",
    quran: [
      { surah: "Al-Baqara", ayah: 245, arabic: "مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً ۚ وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ", translation: "Who is it that will lend Allah a good loan that He may multiply it for him severalfold? Allah tightens and expands [the means of life], and to Him you shall be brought back." },
      { surah: "Az-Zumar", ayah: 67, arabic: "وَمَا قَدَرُوا اللَّهَ حَقَّ قَدْرِهِ وَالْأَرْضُ جَمِيعًا قَبْضَتُهُ يَوْمَ الْقِيَامَةِ وَالسَّمَاوَاتُ مَطْوِيَّاتٌ بِيَمِينِهِ ۚ سُبْحَانَهُ وَتَعَالَىٰ عَمَّا يُشْرِكُونَ", translation: "They do not regard Allah with the regard due to Him, yet the entire earth will be in His fist on the Day of Resurrection, and the heavens, scrolled, in His right hand. Immaculate is He and exalted above [having] any partners that they ascribe [to Him]." },
      { surah: "An-Naba", ayah: 6, arabic: "أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا", translation: "Did We not make the earth a resting place?" },
      { surah: "At-Tawba", ayah: 104, arabic: "أَلَمْ يَعْلَمُوا أَنَّ اللَّهَ هُوَ يَقْبَلُ التَّوْبَةَ عَنْ عِبَادِهِ وَيَأْخُذُ الصَّدَقَاتِ وَأَنَّ اللَّهَ هُوَ التَّوَّابُ الرَّحِيمُ", translation: "Do they not know that it is Allah who accepts the repentance of His servants and receives the charities, and that it is Allah who is the All-clement, the All-merciful?" }
    ],
    videoUrl: null
  },

  /* ─── 80 ─── */
  {
    id: 28,
    no: 80,
    ar: 'الْحَكَم',
    transliteration: 'Al-Hakam',
    meaningEn: 'The Impartial Judge',
    tafsirAr: 'الحكم: الذي يحكم بالحق، ولا رادّ لحكمه، ولا معقّب لقضائه.',
    tafsirEn: 'Al-Hakam: The One who judges with truth — His ruling cannot be overturned, and His decree cannot be appealed.',
        about: "Al-Hakam is the One in Whose promise there should be no doubt at all, in Whose action there is no fault at all; He has decreed that the hearts must be contented and pleased with Him, that the souls must be submissive, obedient, to Him. He separates the truth from falsehood.",
        aboutAr: "الحكم هو الذي لا ريب في وعده، ولا خلل في فعله. وقد قضى أن تطمئن القلوب إليه وترضى به، وأن تخضع النفوس له وتطيعه. يفصل بين الحق والباطل.",
    quran: [
      { surah: "Al-An'aam", ayah: 57, arabic: "قُلْ إِنِّي عَلَىٰ بَيِّنَةٍ مِنْ رَبِّي وَكَذَّبْتُمْ بِهِ ۚ مَا عِنْدِي مَا تَسْتَعْجِلُونَ بِهِ ۚ إِنِ الْحُكْمُ إِلَّا لِلَّهِ ۖ يَقُصُّ الْحَقَّ ۖ وَهُوَ خَيْرُ الْفَاصِلِينَ", translation: "Say, ‘Indeed I stand on a manifest proof from my Lord and you have denied it. What you seek to hasten is not up to me. Judgement belongs only to Allah; He expounds the truth and He is the best of judges.’" },
      { surah: "Al-An'aam", ayah: 114, arabic: "أَفَغَيْرَ اللَّهِ أَبْتَغِي حَكَمًا وَهُوَ الَّذِي أَنْزَلَ إِلَيْكُمُ الْكِتَابَ مُفَصَّلًا ۚ وَالَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْلَمُونَ أَنَّهُ مُنَزَّلٌ مِنْ رَبِّكَ بِالْحَقِّ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ", translation: "[Say,] ‘Shall I seek a judge other than Allah, while it is He who has sent down to you the Book, well-elaborated?’ Those whom We have given the Book know that it has been sent down from your Lord with the truth; so do not be one of the skeptics." },
      { surah: "Yunus", ayah: 109, arabic: "وَاتَّبِعْ مَا يُوحَىٰ إِلَيْكَ وَاصْبِرْ حَتَّىٰ يَحْكُمَ اللَّهُ ۚ وَهُوَ خَيْرُ الْحَاكِمِينَ", translation: "And follow that which is revealed to you, and be patient until Allah issues [His] judgement, and He is the best of judges." },
      { surah: "At-Tin", ayah: 7, arabic: "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ", translation: "So what makes you deny the Retribution?" },
      { surah: "Yusuf", ayah: 67, arabic: "وَقَالَ يَا بَنِيَّ لَا تَدْخُلُوا مِنْ بَابٍ وَاحِدٍ وَادْخُلُوا مِنْ أَبْوَابٍ مُتَفَرِّقَةٍ ۖ وَمَا أُغْنِي عَنْكُمْ مِنَ اللَّهِ مِنْ شَيْءٍ ۖ إِنِ الْحُكْمُ إِلَّا لِلَّهِ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَعَلَيْهِ فَلْيَتَوَكَّلِ الْمُتَوَكِّلُونَ", translation: "And he said, ‘My sons, do not enter by one gate, but enter by separate gates, though I cannot avail you anything against Allah. Sovereignty belongs only to Allah. In Him I have put my trust; and in Him let all the trusting put their trust.’" }
    ],
    videoUrl: null
  },

  /* ─── 81 ─── */
  {
    "id": 128,
    "no": 81,
    "ar": "الْمَالِك",
    "transliteration": "Al-Maalik",
    "meaningEn": "The Owner",
    "tafsirAr": "المالك: الذي يملك كل شيء ملكًا حقيقيًا ويتصرف فيه كما يشاء.",
    "tafsirEn": "Al-Maalik: The true Owner of everything, who disposes of it as He wills.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «لا مالك إلا الله عز وجل» (صحيح مسلم ٢١٤٣).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “There is no owner but Allah” (Sahih Muslim 2143).",
    "videoUrl": null
  },

  /* ─── 82 ─── */
  {
    id: 39,
    no: 82,
    ar: 'الْمُقِيت',
    transliteration: 'Al-Muqit',
    meaningEn: 'The Sustainer',
    tafsirAr: 'المقيت: الذي خلق الأقوات، ويوصلها إلى الأبدان، ويقيت كل نفس بما تحتاج.',
    tafsirEn: 'Al-Muqit: The One who creates all sustenance, delivers it to bodies, and provides every soul with what it needs.',
        about: "Al-Muqeet Alone is Capable and Knowledgeable of everything. One of the good manners inspired by this Attribute is that when food is brought to you, you must recognize al-Muqeet Whose sustenance is quite spacious and encompassing, through Whose Grace are you provided with food. Such a recognition will cause the light of this Attribute to lift you spiritually. God will then make you the treasure-house for His servants, enabling you to sustain others, teach them knowledge, and lead them to the ever-Living, the Sustainer.",
        aboutAr: "المقيت وحده القادر على كل شيء، العليم بكل شيء. ومن الآداب التي توحي بها هذه الصفة أنك إذا أُتي لك للطعام فعليك أن تعرف المقيت الذي رزقه واسع شامل، وبفضله تُرزق طعامك. وهذا الاعتراف يرفعك بنور هذه الصفة روحيًا. فيجعلك الله عندئذ خازنًا لعباده، يمكِّنك من إطعام غيرك، وتعليمهم العلم، وهدايتهم إلى الحي القيوم.",
    quran: [
      { surah: "An-Nisaa", ayah: 85, arabic: "مَنْ يَشْفَعْ شَفَاعَةً حَسَنَةً يَكُنْ لَهُ نَصِيبٌ مِنْهَا ۖ وَمَنْ يَشْفَعْ شَفَاعَةً سَيِّئَةً يَكُنْ لَهُ كِفْلٌ مِنْهَا ۗ وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ مُقِيتًا", translation: "Whoever intercedes for a good cause shall receive a share of it, and whoever intercedes for an evil cause shall share its burden, and Allah is prepotent over all things." },
      { surah: "Fussilat", ayah: 10, arabic: "وَجَعَلَ فِيهَا رَوَاسِيَ مِنْ فَوْقِهَا وَبَارَكَ فِيهَا وَقَدَّرَ فِيهَا أَقْوَاتَهَا فِي أَرْبَعَةِ أَيَّامٍ سَوَاءً لِلسَّائِلِينَ", translation: "He set in it firm mountains, [rising] above it, blessed it, and ordained in it, in four days, [various] means of sustenance, equally for all seekers." }
    ],
    videoUrl: null
  },

  /* ─── 83 ─── */
  {
    id: 40,
    no: 83,
    ar: 'الْحَسِيب',
    transliteration: 'Al-Hasib',
    meaningEn: 'The Reckoner',
    tafsirAr: 'الحسيب: الذي يحاسب عباده على أعمالهم، ويكفي من توكل عليه، ويحفظ كل شيء.',
    tafsirEn: 'Al-Hasib: The One who takes account of His servants\' deeds, suffices those who trust in Him, and preserves all things.',
        about: "Al-Haseeb is one of Allah's Attributes, and it is often explained as the One Who rewards. Its meaning may also be understood as the One Who provides sufficiently, Who grants whatever His servants need; He is the Master upon Whom all rely; there is no haseeb besides Him, and all His creation are in need of His help and support.",
        aboutAr: "الحسيب من صفات الله، ويُفسَّر غالبًا بأنه المُجازي. وقد يُفهم معناه أيضًا بأنه الكافي الذي يُعطي عباده ما يحتاجون إليه. وهو السيد الذي يعتمد عليه الجميع، ولا حسيب غيره، وجميع خلقه محتاجون إلى عونه وتأييده.",
    quran: [
      { surah: "Al-Ahzaab", ayah: 39, arabic: "الَّذِينَ يُبَلِّغُونَ رِسَالَاتِ اللَّهِ وَيَخْشَوْنَهُ وَلَا يَخْشَوْنَ أَحَدًا إِلَّا اللَّهَ ۗ وَكَفَىٰ بِاللَّهِ حَسِيبًا", translation: "such as deliver the messages of Allah and fear Him, and fear no one except Allah, and Allah suffices as reckoner." },
      { surah: "Al-Anfaal", ayah: 64, arabic: "يَا أَيُّهَا النَّبِيُّ حَسْبُكَ اللَّهُ وَمَنِ اتَّبَعَكَ مِنَ الْمُؤْمِنِينَ", translation: "O Prophet! Sufficient for you is Allah and those of the faithful who follow you." },
      { surah: "Al-Anbiyaa", ayah: 47, arabic: "وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا ۖ وَإِنْ كَانَ مِثْقَالَ حَبَّةٍ مِنْ خَرْدَلٍ أَتَيْنَا بِهَا ۗ وَكَفَىٰ بِنَا حَاسِبِينَ", translation: "We shall set up just scales on the Day of Resurrection, and no soul will be wronged in the least. Even if it be the weight of a mustard seed We shall produce it and We suffice as reckoners." },
      { surah: "Al-An'aam", ayah: 62, arabic: "ثُمَّ رُدُّوا إِلَى اللَّهِ مَوْلَاهُمُ الْحَقِّ ۚ أَلَا لَهُ الْحُكْمُ وَهُوَ أَسْرَعُ الْحَاسِبِينَ", translation: "Then they are returned to Allah, their real master. Look! All judgement belongs to Him, and He is the swiftest of reckoners." },
      { surah: "Al-Baqara", ayah: 202, arabic: "أُولَٰئِكَ لَهُمْ نَصِيبٌ مِمَّا كَسَبُوا ۚ وَاللَّهُ سَرِيعُ الْحِسَابِ", translation: "Such shall partake of what they have earned, and Allah is swift at reckoning." },
      { surah: "Ar-Ra'd", ayah: 41, arabic: "أَوَلَمْ يَرَوْا أَنَّا نَأْتِي الْأَرْضَ نَنْقُصُهَا مِنْ أَطْرَافِهَا ۚ وَاللَّهُ يَحْكُمُ لَا مُعَقِّبَ لِحُكْمِهِ ۚ وَهُوَ سَرِيعُ الْحِسَابِ", translation: "Have they not seen how We visit the land diminishing it at its edges? Allah judges, and there is none who may repeal His judgement, and He is swift at reckoning." },
      { surah: "An-Noor", ayah: 39, arabic: "وَالَّذِينَ كَفَرُوا أَعْمَالُهُمْ كَسَرَابٍ بِقِيعَةٍ يَحْسَبُهُ الظَّمْآنُ مَاءً حَتَّىٰ إِذَا جَاءَهُ لَمْ يَجِدْهُ شَيْئًا وَوَجَدَ اللَّهَ عِنْدَهُ فَوَفَّاهُ حِسَابَهُ ۗ وَاللَّهُ سَرِيعُ الْحِسَابِ", translation: "As for the faithless, their works are like a mirage in a plain, which the thirsty man supposes to be water. When he comes to it, he finds it to be nothing; but there he finds Allah, who will pay him his full account, and Allah is swift at reckoning." },
      { surah: "Al-Qamar", ayah: 49, arabic: "إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ", translation: "Indeed We have created everything in a measure," },
      { surah: "Al-Waaqia", ayah: 75, arabic: "فَلَا أُقْسِمُ بِمَوَاقِعِ النُّجُومِ", translation: "I swear by the places where the stars set!" },
      { surah: "Ar-Rahmaan", ayah: 5, arabic: "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ", translation: "The sun and the moon are [disposed] calculatedly," },
      { surah: "Yaseen", ayah: 39, arabic: "وَالْقَمَرَ قَدَّرْنَاهُ مَنَازِلَ حَتَّىٰ عَادَ كَالْعُرْجُونِ الْقَدِيمِ", translation: "As for the moon, We have ordained its phases, until it becomes like an old palm leaf." },
      { surah: "Yunus", ayah: 5, arabic: "هُوَ الَّذِي جَعَلَ الشَّمْسَ ضِيَاءً وَالْقَمَرَ نُورًا وَقَدَّرَهُ مَنَازِلَ لِتَعْلَمُوا عَدَدَ السِّنِينَ وَالْحِسَابَ ۚ مَا خَلَقَ اللَّهُ ذَٰلِكَ إِلَّا بِالْحَقِّ ۚ يُفَصِّلُ الْآيَاتِ لِقَوْمٍ يَعْلَمُونَ", translation: "It is He who made the sun a radiance and the moon a light, and ordained its phases that you might know the number of years and the calculation [of time]. Allah did not create all that except with justice. He elaborates the signs for a people who have knowledge." },
      { surah: "Al-An'aam", ayah: 96, arabic: "فَالِقُ الْإِصْبَاحِ وَجَعَلَ اللَّيْلَ سَكَنًا وَالشَّمْسَ وَالْقَمَرَ حُسْبَانًا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ", translation: "Splitter of the dawn, He has made the night for rest, and the sun and the moon for calculation. That is the ordaining of the All-mighty, the All-knowing." },
      { surah: "Al-Baqara", ayah: 212, arabic: "زُيِّنَ لِلَّذِينَ كَفَرُوا الْحَيَاةُ الدُّنْيَا وَيَسْخَرُونَ مِنَ الَّذِينَ آمَنُوا ۘ وَالَّذِينَ اتَّقَوْا فَوْقَهُمْ يَوْمَ الْقِيَامَةِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ", translation: "Worldly life has been glamorized for the faithless, and they ridicule the faithful. But those who are Godwary shall be above them on the Day of Resurrection, and Allah provides for whomever He wishes without any reckoning." },
      { surah: "At-Talaaq", ayah: 2, arabic: "فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ فَارِقُوهُنَّ بِمَعْرُوفٍ وَأَشْهِدُوا ذَوَيْ عَدْلٍ مِنْكُمْ وَأَقِيمُوا الشَّهَادَةَ لِلَّهِ ۚ ذَٰلِكُمْ يُوعَظُ بِهِ مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا", translation: "Then, when they have completed their term, either retain them honourably or separate from them honourably, and take the witness of two honest men from among yourselves, and bear witness for the sake of Allah. Whoever believes in Allah and the Last Day is advised to [comply with] this. Whoever is wary of Allah, He shall make for him a way out [of the adversities of the world and the Hereafter]" },
      { surah: "Ar-Ra'd", ayah: 40, arabic: "وَإِنْ مَا نُرِيَنَّكَ بَعْضَ الَّذِي نَعِدُهُمْ أَوْ نَتَوَفَّيَنَّكَ فَإِنَّمَا عَلَيْكَ الْبَلَاغُ وَعَلَيْنَا الْحِسَابُ", translation: "Whether We show you a part of what We promise them, or take you away [before that], your duty is only to communicate, and it is for Us to do the reckoning." },
      { surah: "Ibrahim", ayah: 51, arabic: "لِيَجْزِيَ اللَّهُ كُلَّ نَفْسٍ مَا كَسَبَتْ ۚ إِنَّ اللَّهَ سَرِيعُ الْحِسَابِ", translation: "so that Allah may reward every soul for what it has earned. Indeed Allah is swift at reckoning." },
      { surah: "At-Talaaq", ayah: 8, arabic: "وَكَأَيِّنْ مِنْ قَرْيَةٍ عَتَتْ عَنْ أَمْرِ رَبِّهَا وَرُسُلِهِ فَحَاسَبْنَاهَا حِسَابًا شَدِيدًا وَعَذَّبْنَاهَا عَذَابًا نُكْرًا", translation: "How many a town defied the command of its Lord and His apostles, then We called it to a severe account and punished it with a dire punishment." },
      { surah: "Al-Ghaashiya", ayah: 25, arabic: "إِنَّ إِلَيْنَا إِيَابَهُمْ", translation: "Indeed to Us will be their return." },
      { surah: "An-Nisaa", ayah: 86, arabic: "وَإِذَا حُيِّيتُمْ بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا ۗ إِنَّ اللَّهَ كَانَ عَلَىٰ كُلِّ شَيْءٍ حَسِيبًا", translation: "When you are greeted with a salute, greet with a better one than it, or return it; indeed Allah takes account of all things." },
      { surah: "Al-An'aam", ayah: 160, arabic: "مَنْ جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا ۖ وَمَنْ جَاءَ بِالسَّيِّئَةِ فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا وَهُمْ لَا يُظْلَمُونَ", translation: "Whoever brings virtue shall receive [a reward] ten times its like; but whoever brings vice shall not be requited except with its like, and they will not be wronged." },
      { surah: "Al-Baqara", ayah: 284, arabic: "لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَإِنْ تُبْدُوا مَا فِي أَنْفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُمْ بِهِ اللَّهُ ۖ فَيَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", translation: "To Allah belongs whatever is in the heavens and the earth. Whether you disclose what is in your hearts or hide it, Allah will bring you to account for it. Then He will forgive whomever He wishes and punish whomever He wishes, and Allah has power over all things." }
    ],
    videoUrl: null
  },

  /* ─── 84 ─── */
  {
    id: 97,
    no: 84,
    ar: 'الْوَارِث',
    transliteration: 'Al-Warith',
    meaningEn: 'The Inheritor',
    tafsirAr: 'الوارث: الذي يرث الأرض ومن عليها، الباقي بعد فناء الخلق، مالك كل شيء بعد زوال ملكهم.',
    tafsirEn: 'Al-Warith: The One who inherits the earth and all upon it — remaining after creation perishes, owner of all things after their ownership ends.',
        about: "Al-Waarith, Glory to Him, remains after the extinction of all beings. He inherits everything after the extinction of everyone and everything. The root word of the Attribute \"al-Warith\" is \"waratha,\" inherited: He will inherit all beings after their extinction. He is the only One Who remains after those who used to think that they possessed wares and items, the things which He had given them, will be gone; their existence, as well as that of what He has given them, is dependent on Him, and on none else.",
        aboutAr: "الوارث سبحانه يبقى بعد فناء جميع الخلق. يرث كل شيء بعد فناء كل أحد وكل شيء. وأصل صفة «الوارث» من «الوراثة»: سيرث جميع الخلق بعد فنائهم. وهو الوحيد الذي يبقى بعد من كانوا يظنون أنهم يملكون بضائع وأشياء مما أعطاهم إياه. ووجودهم ووجود ما أعطاهم قائم به لا بغيره.",
    quran: [
      { surah: "Aal-i-Imraan", ayah: 180, arabic: "وَلَا يَحْسَبَنَّ الَّذِينَ يَبْخَلُونَ بِمَا آتَاهُمُ اللَّهُ مِنْ فَضْلِهِ هُوَ خَيْرًا لَهُمْ ۖ بَلْ هُوَ شَرٌّ لَهُمْ ۖ سَيُطَوَّقُونَ مَا بَخِلُوا بِهِ يَوْمَ الْقِيَامَةِ ۗ وَلِلَّهِ مِيرَاثُ السَّمَاوَاتِ وَالْأَرْضِ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ", translation: "Let the stingy not suppose that [their grudging] what Allah has given them out of His bounty is good for them; no, it is bad for them. They will be collared with what they grudge on the Day of Resurrection. To Allah belongs the heritage of the heavens and the earth, and Allah is well aware of what you do." },
      { surah: "Al-Ghaafir", ayah: 16, arabic: "يَوْمَ هُمْ بَارِزُونَ ۖ لَا يَخْفَىٰ عَلَى اللَّهِ مِنْهُمْ شَيْءٌ ۚ لِمَنِ الْمُلْكُ الْيَوْمَ ۖ لِلَّهِ الْوَاحِدِ الْقَهَّارِ", translation: "The day when they will emerge [from their graves], nothing about them will be hidden from Allah. ‘To whom does the sovereignty belong today?’ ‘To Allah, the One, the All-paramount!’" },
      { surah: "Al-Hijr", ayah: 23, arabic: "وَإِنَّا لَنَحْنُ نُحْيِي وَنُمِيتُ وَنَحْنُ الْوَارِثُونَ", translation: "Indeed it is We who give life and bring death and We are the inheritors." },
      { surah: "Maryam", ayah: 40, arabic: "إِنَّا نَحْنُ نَرِثُ الْأَرْضَ وَمَنْ عَلَيْهَا وَإِلَيْنَا يُرْجَعُونَ", translation: "Indeed We shall inherit the earth and whoever there is on it, and to Us they shall be brought back." },
      { surah: "Al-Qasas", ayah: 5, arabic: "وَنُرِيدُ أَنْ نَمُنَّ عَلَى الَّذِينَ اسْتُضْعِفُوا فِي الْأَرْضِ وَنَجْعَلَهُمْ أَئِمَّةً وَنَجْعَلَهُمُ الْوَارِثِينَ", translation: "And We desired to show favour to those who were abased in the land, and to make them imams, and to make them the heirs," },
      { surah: "Al-Anbiyaa", ayah: 89, arabic: "وَزَكَرِيَّا إِذْ نَادَىٰ رَبَّهُ رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوَارِثِينَ", translation: "And [remember] Zechariah, when he cried out to his Lord, ‘My Lord! Do not leave me without an heir, and You are the best of inheritors.’" }
    ],
    videoUrl: null
  },

  /* ─── 85 ─── */
  {
    id: 79,
    no: 85,
    ar: 'الْبَرّ',
    transliteration: 'Al-Barr',
    meaningEn: 'The Source of All Goodness',
    tafsirAr: 'البر: الذي وسع خلقه برّه وإحسانه، لا ينقص برّه ولا ينفد إحسانه.',
    tafsirEn: 'Al-Barr: The One whose goodness and kindness encompass all creation — His benevolence never diminishes nor ends.',
        about: "Al-Barr does not do anything ugly or abominable. He has been Gracious unto those who seek His pleasure by showing them the way how to, and unto the worshippers by His Favours and the granting of success to them. Al-Barr is kind unto those who seek His benevolence and His giving, unto the worshippers by beautifully rewarding them. He never ceases giving benevolently because of one's disobedience to Him.",
        aboutAr: "البر لا يفعل قبيحًا ولا منكرًا. وقد تفضل على من يطلب رضاه بأن دلَّه على سبيله، وعلى العابدين بنعمه وتوفيقه. والبر لطيف بمن يلتمس إحسانه وعطاءه، ولطيف بالعابدين بأن يُحسن جزاءهم. ولا ينقطع بره وعطاؤه بمعصية العاصين.",
    quran: [
      { surah: "At-Tur", ayah: 28, arabic: "إِنَّا كُنَّا مِنْ قَبْلُ نَدْعُوهُ ۖ إِنَّهُ هُوَ الْبَرُّ الرَّحِيمُ", translation: "We used to supplicate Him aforetime. Indeed He is the All-benign, the All-merciful.’" },
      { surah: "Al-Mumtahana", ayah: 8, arabic: "لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُمْ مِنْ دِيَارِكُمْ أَنْ تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ", translation: "Allah does not forbid you from dealing with kindness and justice with those [polytheists] who did not make war against you on account of religion and did not expel you from your homes. Indeed Allah loves the just." },
      { surah: "Aal-i-Imraan", ayah: 92, arabic: "لَنْ تَنَالُوا الْبِرَّ حَتَّىٰ تُنْفِقُوا مِمَّا تُحِبُّونَ ۚ وَمَا تُنْفِقُوا مِنْ شَيْءٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ", translation: "You will never attain piety until you spend out of what you hold dear, and whatever you may spend of anything, Allah indeed knows it." },
      { surah: "Al-Baqara", ayah: 177, arabic: "لَيْسَ الْبِرَّ أَنْ تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَالْمَلَائِكَةِ وَالْكِتَابِ وَالنَّبِيِّينَ وَآتَى الْمَالَ عَلَىٰ حُبِّهِ ذَوِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينَ وَابْنَ السَّبِيلِ وَالسَّائِلِينَ وَفِي الرِّقَابِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ وَالْمُوفُونَ بِعَهْدِهِمْ إِذَا عَاهَدُوا ۖ وَالصَّابِرِينَ فِي الْبَأْسَاءِ وَالضَّرَّاءِ وَحِينَ الْبَأْسِ ۗ أُولَٰئِكَ الَّذِينَ صَدَقُوا ۖ وَأُولَٰئِكَ هُمُ الْمُتَّقُونَ", translation: "Piety is not to turn your faces to the east or the west; rather, piety is [personified by] those who have faith in Allah and the Last Day, the angels, the Book, and the prophets, and who give their wealth, for the love of Him, to relatives, orphans, the needy, the traveller and the beggar, and for [the freeing of] the slaves, and maintain the prayer and give the zakat, and those who fulfill their covenants, when they pledge themselves, and those who are patient in stress and distress, and in the heat of battle. They are the ones who are true [to their covenant], and it is they who are the Godwary." }
    ],
    videoUrl: null
  },

  /* ─── 86 ─── */
  {
    id: 1,
    no: 86,
    ar: 'الرَّحْمَٰن',
    transliteration: 'Ar-Rahman',
    meaningEn: 'The Most Compassionate',
    tafsirAr: 'الرحمن: اسم جامع لصفة الرحمة التي وسعت كل شيء، وهي رحمة عامة تشمل المؤمن والكافر في الدنيا.',
    tafsirEn: 'Ar-Rahman: A name encompassing the vast mercy of Allah that embraces all creation in this world — believers and non-believers alike.',
        about: "\"Al-Rahman al-Rahim\" are two of the Attributes of Allah which remind people of His mercy, of the fact that His act of affecting goodness and rewards reach whomsoever He pleases, thus warding off evil from them. \"Al-Rahman\" is an Attribute specifically relevant to Allah; none besides Him can be called or referred to as such, whereas \"al-rahim\" can be applied to people: One may be described as \"rahim,\" merciful or kind, but a human cannot be \"rahman\". It is an Attribute demonstrating that mercy can be possible only through Him. It means \"the One Who grants mercy beyond which there is no other mercy at all and the like of which does not at all exist.\"",
        aboutAr: "«الرحمن الرحيم» هما من صفات الله التي تُذكِّر الناس برحمته، وبحقيقة أن فعله في إيصال الخير والثواب يبلغ من يشاء من عباده، فيصرف عنهم الشر. و«الرَّحْمَن» صفة مختصة بالله عز وجل، لا يُسمَّى بها ولا يُوصَف أحدٌ سواه، بينما «الرحيم» قد يُوصَف به الناس، فيُقال: رجلٌ رحيم، أي رؤوف أو عطوف، لكن لا يُقال لإنسان: «رَحْمَن». وهي صفة تدل على أن الرحمة لا تتحقق إلا به سبحانه. ومعناها: الذي يَمُنُّ برحمةٍ لا رحمة وراءها، ولا مثيل لها على الإطلاق.",
    quran: [
      { surah: "Al-Faatiha", ayah: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the Name of Allah, the All-beneficent, the All-merciful." },
      { surah: "Maryam", ayah: 93, arabic: "إِنْ كُلُّ مَنْ فِي السَّمَاوَاتِ وَالْأَرْضِ إِلَّا آتِي الرَّحْمَٰنِ عَبْدًا", translation: "There is none in the heavens and the earth but he comes to the All-beneficent as a servant." },
      { surah: "Taa-Haa", ayah: 5, arabic: "الرَّحْمَٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ", translation: "The All-beneficent, settled on the Throne." }
    ],
    videoUrl: null
  },

  /* ─── 87 ─── */
  {
    id: 83,
    no: 87,
    ar: 'الرَّءُوف',
    transliteration: 'Ar-Ra\'uf',
    meaningEn: 'The Most Kind',
    tafsirAr: 'الرءوف: شديد الرحمة والعطف على عباده، يرحمهم برحمته الواسعة، ويلطف بهم في كل حال.',
    tafsirEn: 'Ar-Ra\'uf: The One of intense mercy and tenderness toward His servants, embracing them with vast compassion and kindness in every state.',
        about: "The Attribute \"al-Ra'oof\" refers to the One Who does not cease being kind and compassionate to the sinners by accepting their repentance, and to His friends by protecting them from committing sins. It conveys the same meaning conveyed by the Attribute \"al-Rahim\" with an intensification of the meaning embedded in the latter. The Messenger of Allah was travelling once as he happened to pass by a woman baking bread. Her young son was with her. She was told that the Messenger of Allah was passing by, so she came to him and said, \"O Messenger of Allah! It has come to my knowledge that you have said, `Allah is more Compassionate towards His servants than a mother towards her son.' Is this the correct statement which you have spoken?\" He answered her in the affirmative, whereupon she said, \"A mother does not hurl her son in an oven like this one.\" Having heard her say so, the Messenger of Allah wept, then he said, \"Allah does not torment anyone by the fire [of hell] except one who is too arrogant to bear witness that there is no god but He.\" If a servant of Allah wishes to model his conduct after the inspiration of this Attribute, he has first to remember and mention it quite often, hence the light of al-Ra'oof will manifest itself to his heart, so much so that he will become compassionate towards all people, the commoners as well as the elite, always remembering the saying of the Messenger of Allah, \"Be merciful unto the people of the earth so that the people of the heavens may be merciful to you.\"",
        aboutAr: "صفة «الرؤوف» تشير إلى الذي لا ينفك يبر ويرحم العصاة بقبول توبتهم، وأولياءه بحفظهم من الذنوب. وهي تحمل معنى صفة «الرحيم» مع تأكيد المعنى الذي تتضمنه. مرَّ رسول الله ﷺ في سفره بامرأة تخبز ومعها ابنها الصغير، فقيل لها: هذا رسول الله ﷺ يمر، فجاءته وقالت: يا رسول الله، بلغني أنك قلت: «الله أرحم بعباده من الأم بولدها». أحق ما قلت؟ قال: نعم. قالت: فإن الأم لا تلقي ولدها في هذا التنور. فبكى رسول الله ﷺ ثم قال: «لا يعذب الله بالنار إلا من أبى أن يشهد أن لا إله إلا الله». فإن أراد عبد الله أن يتأسى بما توحي به هذه الصفة فعليه أن يذكرها كثيرًا، فيتجلى نور الرؤوف لقلبه حتى يرحم الناس جميعًا، عامتهم وخاصتهم، مستحضرًا قول رسول الله ﷺ: «ارحموا من في الأرض يرحمكم من في السماء».",
    quran: [
      { surah: "Al-Hadid", ayah: 9, arabic: "هُوَ الَّذِي يُنَزِّلُ عَلَىٰ عَبْدِهِ آيَاتٍ بَيِّنَاتٍ لِيُخْرِجَكُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۚ وَإِنَّ اللَّهَ بِكُمْ لَرَءُوفٌ رَحِيمٌ", translation: "It is He who sends down manifest signs to His servant that He may bring you out of darkness into light, and indeed Allah is most kind and merciful to you." },
      { surah: "Al-Baqara", ayah: 143, arabic: "وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنْتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَنْ يَتَّبِعُ الرَّسُولَ مِمَّنْ يَنْقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِنْ كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَحِيمٌ", translation: "Thus We have made you a middle nation that you may be witnesses to the people, and that the Apostle may be a witness to you. We did not appoint the qiblah you were following, but that We may ascertain those who follow the Apostle from those who turn back on their heels. It was indeed a hard thing except for those whom Allah has guided. And Allah would not let your prayers go to waste. Indeed Allah is most kind and merciful to mankind." },
      { surah: "Al-Hadid", ayah: 27, arabic: "ثُمَّ قَفَّيْنَا عَلَىٰ آثَارِهِمْ بِرُسُلِنَا وَقَفَّيْنَا بِعِيسَى ابْنِ مَرْيَمَ وَآتَيْنَاهُ الْإِنْجِيلَ وَجَعَلْنَا فِي قُلُوبِ الَّذِينَ اتَّبَعُوهُ رَأْفَةً وَرَحْمَةً وَرَهْبَانِيَّةً ابْتَدَعُوهَا مَا كَتَبْنَاهَا عَلَيْهِمْ إِلَّا ابْتِغَاءَ رِضْوَانِ اللَّهِ فَمَا رَعَوْهَا حَقَّ رِعَايَتِهَا ۖ فَآتَيْنَا الَّذِينَ آمَنُوا مِنْهُمْ أَجْرَهُمْ ۖ وَكَثِيرٌ مِنْهُمْ فَاسِقُونَ", translation: "Then We followed them up with Our apostles and We followed [them] with Jesus son of Mary, and We gave him the Evangel, and We put kindness and mercy into the hearts of those who followed him. But as for monasticism, they innovated it—We had not prescribed it for them—only seeking Allah’s pleasure. Yet they did not observe it with due observance. So We gave to the faithful among them their [due] reward, but many of them are transgressors." },
      { surah: "At-Tawba", ayah: 128, arabic: "لَقَدْ جَاءَكُمْ رَسُولٌ مِنْ أَنْفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُمْ بِالْمُؤْمِنِينَ رَءُوفٌ رَحِيمٌ", translation: "There has certainly come to you an apostle from among yourselves. Grievous to him is your distress; he has deep concern for you, and is most kind and merciful to the faithful." }
    ],
    videoUrl: null
  },

  /* ─── 88 ─── */
  {
    id: 16,
    no: 88,
    ar: 'الْوَهَّاب',
    transliteration: 'Al-Wahhab',
    meaningEn: 'The Bestower of Gifts',
    tafsirAr: 'الوهاب: الذي يهب العطايا بلا مقابل، ويعطي بلا سؤال، لا يمنعه بخل ولا ينقصه عطاء.',
    tafsirEn: 'Al-Wahhab: The One who grants gifts freely without return, gives without being asked, and is never diminished by generosity.',
        about: "Al-Wahhab is the One Who gives away without a compensation; He bestows His favours upon His servants without a selfish end; He grants even without being asked; He is the One Who initiates giving, and He is the oft-Giver. Allah is surely al-Wahhab because He is the Most Munificent, the Most Giving, the One Who ever tries to get closer to His servants, Who graciously bestows His favours upon them, Who gives them even before they ask Him, the ever-Giver Who gives everyone what he needs. Al-Wahhab bestows His blessings upon His servants, and this indicates His inclusion of everyone as He continuously gives. He does not give painstakingly, nor does He seek a benefit, or an advantage, for Himself by doing so. Al-Wahhab showers you with His blessings without having to have a reason or a means to do so. Al-Wahhab gives away without being compensated for what He gives, and He causes all beings to die without a particular purpose He seeks to achieve for Himself.",
        aboutAr: "الوهاب هو الذي يعطي بغير عوض، ويهب نعمه لعباده من غير غرض، ويعطي من غير أن يُسأل، وهو المبتدئ بالعطاء كثير الهبة. والله هو الوهاب لأنه الجواد المعطي الذي يتقرب إلى عباده، ويُفيض عليهم نعمه، ويعطيهم قبل أن يسألوه، وهو الدائم العطاء الذي يعطي كل ذي حاجة حاجته. والوهاب يهب نعمه لعباده، وهذا يدل على شمول عطيته للجميع مع دوام عطائه. ولا يعطي على كره، ولا يلتمس بعطائه نفعًا أو مصلحة لنفسه. والوهاب يُغدق عليك نعمه من غير سبب ولا وسيلة توجب ذلك. والوهاب يعطي بغير عوض، ويميت الخلق لا لغرض يطلبه لنفسه.",
    quran: [
      { surah: "Aal-i-Imraan", ayah: 8, arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ", translation: "[They say,] ‘Our Lord! Do not make our hearts swerve after You have guided us, and bestow Your mercy on us. Indeed, You are the All-munificent." },
      { surah: "Ash-Shura", ayah: 49, arabic: "لِلَّهِ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ۚ يَخْلُقُ مَا يَشَاءُ ۚ يَهَبُ لِمَنْ يَشَاءُ إِنَاثًا وَيَهَبُ لِمَنْ يَشَاءُ الذُّكُورَ", translation: "To Allah belongs the kingdom of the heavens and the earth. He creates whatever He wishes; He gives females to whomever He wishes, and males to whomever He wishes," }
    ],
    videoUrl: null
  },

  /* ─── 89 ─── */
  {
    id: 19,
    no: 89,
    ar: 'الْعَلِيم',
    transliteration: 'Al-Alim',
    meaningEn: 'The All-Knowing',
    tafsirAr: 'العليم: المحيط علمه بكل شيء، يعلم ما كان وما سيكون وما لم يكن لو كان كيف يكون.',
    tafsirEn: 'Al-Alim: The One whose knowledge encompasses all things — what was, what will be, and what could have been.',
        about: "\"Al-`Aleem\" is derived from `ilm, knowledge, which results from comprehending the truth about something and from the sure conviction which agrees with reality. \"Al-`Aleem,\" when applied to the Almighty, is the One Who is most Knowing; surely His knowledge encompasses everything in existence even before anything begins to exist. Nothing at all can escape His knowledge. He is the One Whose knowledge is inclusive, be it apparent or hidden, minute or magnanimous. He knows its beginning and its end, what is above or underneath it, and what results therefrom. Al-`Aleem is also the One Who knows what has happened and what will. The knowledge of the unknown is with Him, and so is the knowledge of the Hour; He knows what the wombs bear, when the rain falls, what every soul earns, what evil intentions one harbors, what worldly desires he/she conceals, when and where anyone will die. Al-`Aleem is the One Who knows the details of all things, the particulars of things, what one's conscience and soul hide. Nothing at all, not even the weight of an atom in the earth or in the heavens, can ever escape His knowledge. From the word `ilm have many other words been derived. Al-`lim is one.",
        aboutAr: "«العليم» مشتق من العلم، وهو إدراك حقيقة الشيء واليقين المطابق للواقع. والعليم إذا أُطلق على الله تعالى فهو الأعلم، وعلمه سبحانه محيط بكل شيء في الوجود حتى قبل أن يوجد. ولا يعزب عن علمه شيء. وهو الذي علمه شامل، ظاهرًا كان الشيء أو باطنًا، دقيقًا أو جليلًا. يعلم بدايته ونهايته، وما فوقه وما تحته، وما يترتب عليه. والعليم يعلم ما كان وما يكون، وعنده علم الغيب وعلم الساعة، ويعلم ما تحمل كل أنثى، ومتى ينزل المطر، وما تكسب كل نفس، وما يُضمر المرء من سوء، وما يُخفي من رغبات الدنيا، ومتى وأين يموت أحد. والعليم يعلم تفاصيل الأشياء وجزئياتها، وما يُخفيه ضمير الإنسان وقلبه. ولا يغيب عن علمه مثقال ذرة في الأرض ولا في السماء. ومن كلمة «العلم» اشتُقّت كلمات كثيرة، منها «العالم».",
    quran: [
      { surah: "Al-Anfaal", ayah: 61, arabic: "وَإِنْ جَنَحُوا لِلسَّلْمِ فَاجْنَحْ لَهَا وَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّهُ هُوَ السَّمِيعُ الْعَلِيمُ", translation: "If they incline toward peace, then you [too] incline toward it, and put your trust in Allah. Indeed He is the All-hearing, the All-knowing." },
      { surah: "Al-Maaida", ayah: 109, arabic: "يَوْمَ يَجْمَعُ اللَّهُ الرُّسُلَ فَيَقُولُ مَاذَا أُجِبْتُمْ ۖ قَالُوا لَا عِلْمَ لَنَا ۖ إِنَّكَ أَنْتَ عَلَّامُ الْغُيُوبِ", translation: "The day Allah will gather the apostles and say, ‘What was the response to you?’ They will say, ‘We have no knowledge. Indeed You are knower of all that is Unseen.’" },
      { surah: "Al-An'aam", ayah: 124, arabic: "وَإِذَا جَاءَتْهُمْ آيَةٌ قَالُوا لَنْ نُؤْمِنَ حَتَّىٰ نُؤْتَىٰ مِثْلَ مَا أُوتِيَ رُسُلُ اللَّهِ ۘ اللَّهُ أَعْلَمُ حَيْثُ يَجْعَلُ رِسَالَتَهُ ۗ سَيُصِيبُ الَّذِينَ أَجْرَمُوا صَغَارٌ عِنْدَ اللَّهِ وَعَذَابٌ شَدِيدٌ بِمَا كَانُوا يَمْكُرُونَ", translation: "When a sign comes to them, they say, ‘We will not believe until we are given the like of what was given to Allah’s apostles.’ Allah knows best where to place His apostleship! Soon the guilty will be visited by a degradation and severe punishment from Allah because of the plots they used to devise." },
      { surah: "Al-Anfaal", ayah: 66, arabic: "الْآنَ خَفَّفَ اللَّهُ عَنْكُمْ وَعَلِمَ أَنَّ فِيكُمْ ضَعْفًا ۚ فَإِنْ يَكُنْ مِنْكُمْ مِائَةٌ صَابِرَةٌ يَغْلِبُوا مِائَتَيْنِ ۚ وَإِنْ يَكُنْ مِنْكُمْ أَلْفٌ يَغْلِبُوا أَلْفَيْنِ بِإِذْنِ اللَّهِ ۗ وَاللَّهُ مَعَ الصَّابِرِينَ", translation: "Now Allah has lightened your burden, knowing that there is weakness in you. So if there be a hundred patient men among you, they shall overcome two hundred; and if there be a thousand, they shall overcome two thousand, by Allah’s leave; and Allah is with the patient." },
      { surah: "Al-Muzzammil", ayah: 20, arabic: "إِنَّ رَبَّكَ يَعْلَمُ أَنَّكَ تَقُومُ أَدْنَىٰ مِنْ ثُلُثَيِ اللَّيْلِ وَنِصْفَهُ وَثُلُثَهُ وَطَائِفَةٌ مِنَ الَّذِينَ مَعَكَ ۚ وَاللَّهُ يُقَدِّرُ اللَّيْلَ وَالنَّهَارَ ۚ عَلِمَ أَنْ لَنْ تُحْصُوهُ فَتَابَ عَلَيْكُمْ ۖ فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ ۚ عَلِمَ أَنْ سَيَكُونُ مِنْكُمْ مَرْضَىٰ ۙ وَآخَرُونَ يَضْرِبُونَ فِي الْأَرْضِ يَبْتَغُونَ مِنْ فَضْلِ اللَّهِ ۙ وَآخَرُونَ يُقَاتِلُونَ فِي سَبِيلِ اللَّهِ ۖ فَاقْرَءُوا مَا تَيَسَّرَ مِنْهُ ۚ وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَأَقْرِضُوا اللَّهَ قَرْضًا حَسَنًا ۚ وَمَا تُقَدِّمُوا لِأَنْفُسِكُمْ مِنْ خَيْرٍ تَجِدُوهُ عِنْدَ اللَّهِ هُوَ خَيْرًا وَأَعْظَمَ أَجْرًا ۚ وَاسْتَغْفِرُوا اللَّهَ ۖ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ", translation: "Indeed your Lord knows that you stand vigil for nearly two thirds of the night—or [at times] a half or a third of it—along with a group of those who are with you. Allah measures the night and the day. He knows that you cannot calculate it [exactly], and so He was lenient toward you. So recite as much of the Quran as is feasible. He knows that some of you will be sick, while others will travel in the land seeking Allah’s bounty, and yet others will fight in the way of Allah. So recite as much of it as is feasible, and maintain the prayer and pay the zakat and lend Allah a good loan. Whatever good you send ahead for your souls you will find it with Allah [in a form] that is better and greater with respect to reward. And plead to Allah for forgiveness; indeed Allah is all-forgiving, all-merciful." },
      { surah: "Al-Hijr", ayah: 97, arabic: "وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ بِمَا يَقُولُونَ", translation: "Certainly We know that you become upset because of what they say." },
      { surah: "Ar-Ra'd", ayah: 8, arabic: "اللَّهُ يَعْلَمُ مَا تَحْمِلُ كُلُّ أُنْثَىٰ وَمَا تَغِيضُ الْأَرْحَامُ وَمَا تَزْدَادُ ۖ وَكُلُّ شَيْءٍ عِنْدَهُ بِمِقْدَارٍ", translation: "Allah knows what every female carries [in her womb], and what the wombs reduce and what they increase, and everything is by [precise] measure with Him," },
      { surah: "Yaseen", ayah: 38, arabic: "وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ", translation: "The sun runs on to its place of rest: That is the ordaining of the All-mighty, the All-knowing." },
      { surah: "Al-Ghaafir", ayah: 2, arabic: "تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْعَلِيمِ", translation: "The [gradual] sending down of the Book is from Allah, the All-mighty, the All-knowing," },
      { surah: "Hud", ayah: 5, arabic: "أَلَا إِنَّهُمْ يَثْنُونَ صُدُورَهُمْ لِيَسْتَخْفُوا مِنْهُ ۚ أَلَا حِينَ يَسْتَغْشُونَ ثِيَابَهُمْ يَعْلَمُ مَا يُسِرُّونَ وَمَا يُعْلِنُونَ ۚ إِنَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ", translation: "Look! They fold up their breasts to hide [their secret feelings] from Him. Look! When they draw their cloaks over their heads, He knows whatever they keep secret and whatever they disclose. Indeed, He knows best whatever is in the breasts." },
      { surah: "Al-Baqara", ayah: 32, arabic: "قَالُوا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنْتَ الْعَلِيمُ الْحَكِيمُ", translation: "They said, ‘Immaculate are You! We have no knowledge except what You have taught us. Indeed You are the All-knowing, the All-wise.’" }
    ],
    videoUrl: null
  },

  /* ─── 90 ─── */
  {
    id: 42,
    no: 90,
    ar: 'الْكَرِيم',
    transliteration: 'Al-Karim',
    meaningEn: 'The Most Generous',
    tafsirAr: 'الكريم: الذي يعطي بلا سؤال، ويجود بلا حساب، ويغفر بلا تعنيف.',
    tafsirEn: 'Al-Karim: The One who gives without being asked, grants generously without reckoning, and forgives without reproach.',
        about: "Al-Kareem forgives though He is capable of inflicting the most severe of punishment; He fulfills His promise; He gives more than what one pleads to Him for; He does not mind how much He gives and to whom; He does not permit anyone who seeks refuge with Him to suffer loss; He does not need means to do what He does. One Who can combine in Him all these qualities is the Absolute al-Kareem; none other than Allah is as such.",
        aboutAr: "الكريم يعفو مع قدرته على أشد العقوبة، ويُنجز وعده، ويعطي أكثر مما يُسأل، ولا يُبالي كم أعطى ولمن أعطى، ولا يترك من استعاذ به يخسر، ولا يحتاج إلى واسطة لفعل ما يفعل. ومن اجتمعت فيه هذه الصفات كلها فهو الكريم المطلق، وليس أحد كذلك غير الله.",
    quran: [
      { surah: "An-Naml", ayah: 40, arabic: "قَالَ الَّذِي عِنْدَهُ عِلْمٌ مِنَ الْكِتَابِ أَنَا آتِيكَ بِهِ قَبْلَ أَنْ يَرْتَدَّ إِلَيْكَ طَرْفُكَ ۚ فَلَمَّا رَآهُ مُسْتَقِرًّا عِنْدَهُ قَالَ هَٰذَا مِنْ فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ ۖ وَمَنْ شَكَرَ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ ۖ وَمَنْ كَفَرَ فَإِنَّ رَبِّي غَنِيٌّ كَرِيمٌ", translation: "The one who had knowledge of the Book said, ‘I will bring it to you in the twinkling of an eye.’ So when he saw it set near him, he said, ‘This is by the grace of my Lord, to test me if I will give thanks or be ungrateful. Whoever gives thanks, gives thanks only for his own sake. And whoever is ungrateful [should know that] my Lord is indeed all-sufficient, all-generous.’" },
      { surah: "Al-Infitaar", ayah: 6, arabic: "يَا أَيُّهَا الْإِنْسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ", translation: "O man! What has deceived you about your generous Lord," },
      { surah: "Al-Alaq", ayah: 3, arabic: "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ", translation: "Read, and your Lord is the most generous," },
      { surah: "Yusuf", ayah: 31, arabic: "فَلَمَّا سَمِعَتْ بِمَكْرِهِنَّ أَرْسَلَتْ إِلَيْهِنَّ وَأَعْتَدَتْ لَهُنَّ مُتَّكَأً وَآتَتْ كُلَّ وَاحِدَةٍ مِنْهُنَّ سِكِّينًا وَقَالَتِ اخْرُجْ عَلَيْهِنَّ ۖ فَلَمَّا رَأَيْنَهُ أَكْبَرْنَهُ وَقَطَّعْنَ أَيْدِيَهُنَّ وَقُلْنَ حَاشَ لِلَّهِ مَا هَٰذَا بَشَرًا إِنْ هَٰذَا إِلَّا مَلَكٌ كَرِيمٌ", translation: "When she heard of their machinations, she sent for them and arranged a repast, and gave each of them a knife, and said [to Joseph], ‘Come out before them.’ So when they saw him, they marvelled at him and cut their hands [absent-mindedly], and they said, ‘Good heavens! This is not a human being! This is but a noble angel!’" },
      { surah: "Ad-Dukhaan", ayah: 26, arabic: "وَزُرُوعٍ وَمَقَامٍ كَرِيمٍ", translation: "Fields and splendid places," },
      { surah: "Al-Hujuraat", ayah: 13, arabic: "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ ۚ إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ", translation: "O mankind! Indeed, We created you from a male and a female, and made you nations and tribes that you may identify yourselves with one another. Indeed the noblest of you in the sight of Allah is the most Godwary among you. Indeed Allah is all-knowing, all-aware." },
      { surah: "An-Naml", ayah: 29, arabic: "قَالَتْ يَا أَيُّهَا الْمَلَأُ إِنِّي أُلْقِيَ إِلَيَّ كِتَابٌ كَرِيمٌ", translation: "She said, ‘O [members of the] elite! Indeed a noble letter has been delivered to me." },
      { surah: "Al-Baqara", ayah: 261, arabic: "مَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنْبُلَةٍ مِائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَنْ يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ", translation: "The parable of those who spend their wealth in the way of Allah is that of a grain which grows seven ears, in every ear a hundred grains. Allah enhances severalfold whomever He wishes, and Allah is all-bounteous, all-knowing." },
      { surah: "Nooh", ayah: 10, arabic: "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا", translation: "telling [them]: ‘‘Plead to your Lord for forgiveness. Indeed, He is all-forgiving." },
      { surah: "Al-Baqara", ayah: 40, arabic: "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُوا بِعَهْدِي أُوفِ بِعَهْدِكُمْ وَإِيَّايَ فَارْهَبُونِ", translation: "O Children of Israel, remember My blessing which I bestowed upon you, and fulfill My covenant that I may fulfill your covenant, and be in awe of Me [alone]." },
      { surah: "Al-Maaida", ayah: 54, arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا مَنْ يَرْتَدَّ مِنْكُمْ عَنْ دِينِهِ فَسَوْفَ يَأْتِي اللَّهُ بِقَوْمٍ يُحِبُّهُمْ وَيُحِبُّونَهُ أَذِلَّةٍ عَلَى الْمُؤْمِنِينَ أَعِزَّةٍ عَلَى الْكَافِرِينَ يُجَاهِدُونَ فِي سَبِيلِ اللَّهِ وَلَا يَخَافُونَ لَوْمَةَ لَائِمٍ ۚ ذَٰلِكَ فَضْلُ اللَّهِ يُؤْتِيهِ مَنْ يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ", translation: "O you who have faith! Should any of you desert his religion, Allah will soon bring a people whom He loves and who love Him, [who will be] humble towards the faithful, stern towards the faithless, waging jihad in the way of Allah, not fearing the blame of any blamer. That is Allah’s grace, which He grants to whomever He wishes, and Allah is all-bounteous, all-knowing." },
      { surah: "Al-Baqara", ayah: 29, arabic: "هُوَ الَّذِي خَلَقَ لَكُمْ مَا فِي الْأَرْضِ جَمِيعًا ثُمَّ اسْتَوَىٰ إِلَى السَّمَاءِ فَسَوَّاهُنَّ سَبْعَ سَمَاوَاتٍ ۚ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ", translation: "It is He who created for you all that is in the earth, then He turned to the heaven and fashioned it into seven heavens, and He has knowledge of all things." },
      { surah: "Aal-i-Imraan", ayah: 133, arabic: "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ", translation: "Hasten towards your Lord’s forgiveness and a paradise as vast as the heavens and the earth, prepared for the Godwary" },
      { surah: "Al-Jaathiya", ayah: 13, arabic: "وَسَخَّرَ لَكُمْ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ جَمِيعًا مِنْهُ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ", translation: "He has disposed for you[r benefit] whatever is in the heavens and whatever is on the earth; all is from Him. There are indeed signs in that for a people who reflect." }
    ],
    videoUrl: null
  },

  /* ─── 91 ─── */
  {
    id: 50,
    no: 91,
    ar: 'الشَّهِيد',
    transliteration: 'Ash-Shahid',
    meaningEn: 'The Witness',
    tafsirAr: 'الشهيد: المطلع على كل شيء، حاضر مع كل شيء بعلمه، يشهد أعمال العباد ويحصيها.',
    tafsirEn: 'Ash-Shahid: The One who witnesses all things, present with everything through His knowledge, witnessing and recording His servants\' deeds.',
        about: "Al-Shahid knows and manifests the knowledge of what He knows to a select group from among His most sincere and loyal servants. Allah has proven His being One through all what He has created. Al-Shaheed is ever-present; from His kingdom nothing at all can be absent; everything is included within the realm of His kingdom.",
        aboutAr: "الشهيد يعلم ويُظهر ما يعلمه لصفوة من عباده المخلصين الأوفياء. وقد أثبت الله وحدانيته بكل ما خلق. والشهيد حاضر أبدًا، لا يغيب عن ملكه شيء، وكل شيء داخل في نطاق ملكه.",
    quran: [
      { surah: "Fussilat", ayah: 53, arabic: "سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنْفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ ۗ أَوَلَمْ يَكْفِ بِرَبِّكَ أَنَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ", translation: "Soon We shall show them Our signs in the horizons and in their own souls until it becomes clear to them that He is the Real. Is it not sufficient that your Lord is witness to all things?" },
      { surah: "Aal-i-Imraan", ayah: 18, arabic: "شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ", translation: "Allah, maintainer of justice, the Almighty and the All-wise, besides whom there is no god, bears witness that there is no god except Him, and [so do] the angels and those who possess knowledge." },
      { surah: "An-Nisaa", ayah: 79, arabic: "مَا أَصَابَكَ مِنْ حَسَنَةٍ فَمِنَ اللَّهِ ۖ وَمَا أَصَابَكَ مِنْ سَيِّئَةٍ فَمِنْ نَفْسِكَ ۚ وَأَرْسَلْنَاكَ لِلنَّاسِ رَسُولًا ۚ وَكَفَىٰ بِاللَّهِ شَهِيدًا", translation: "Whatever good befalls you is from Allah; and whatever ill befalls you is from yourself. We sent you as an apostle to mankind, and Allah suffices as witness." },
      { surah: "Al-An'aam", ayah: 19, arabic: "قُلْ أَيُّ شَيْءٍ أَكْبَرُ شَهَادَةً ۖ قُلِ اللَّهُ ۖ شَهِيدٌ بَيْنِي وَبَيْنَكُمْ ۚ وَأُوحِيَ إِلَيَّ هَٰذَا الْقُرْآنُ لِأُنْذِرَكُمْ بِهِ وَمَنْ بَلَغَ ۚ أَئِنَّكُمْ لَتَشْهَدُونَ أَنَّ مَعَ اللَّهِ آلِهَةً أُخْرَىٰ ۚ قُلْ لَا أَشْهَدُ ۚ قُلْ إِنَّمَا هُوَ إِلَٰهٌ وَاحِدٌ وَإِنَّنِي بَرِيءٌ مِمَّا تُشْرِكُونَ", translation: "Say, ‘What thing is greatest as witness?’ Say, ‘Allah! [He is] witness between me and you, and this Quran has been revealed to me that I may warn thereby you and whomever it may reach.’ ‘Do you indeed bear witness that there are other gods besides Allah?’ Say, ‘I do not bear witness [to any such thing].’ Say, ‘Indeed He is the One God, and I indeed disown what you associate [with Him].’" },
      { surah: "Yunus", ayah: 29, arabic: "فَكَفَىٰ بِاللَّهِ شَهِيدًا بَيْنَنَا وَبَيْنَكُمْ إِنْ كُنَّا عَنْ عِبَادَتِكُمْ لَغَافِلِينَ", translation: "Allah suffices as a witness between you and us. We were indeed unaware of your worship.’" },
      { surah: "At-Tawba", ayah: 94, arabic: "يَعْتَذِرُونَ إِلَيْكُمْ إِذَا رَجَعْتُمْ إِلَيْهِمْ ۚ قُلْ لَا تَعْتَذِرُوا لَنْ نُؤْمِنَ لَكُمْ قَدْ نَبَّأَنَا اللَّهُ مِنْ أَخْبَارِكُمْ ۚ وَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ ثُمَّ تُرَدُّونَ إِلَىٰ عَالِمِ الْغَيْبِ وَالشَّهَادَةِ فَيُنَبِّئُكُمْ بِمَا كُنْتُمْ تَعْمَلُونَ", translation: "They will offer you excuses when you return to them. Say, ‘Do not make excuses; we will never believe you. Allah has informed us of your state of affairs. Allah and His Apostle will observe your conduct, then you will be returned to the Knower of the sensible and the Unseen, and He will inform you concerning what you used to do.’" },
      { surah: "Al-An'aam", ayah: 73, arabic: "وَهُوَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِالْحَقِّ ۖ وَيَوْمَ يَقُولُ كُنْ فَيَكُونُ ۚ قَوْلُهُ الْحَقُّ ۚ وَلَهُ الْمُلْكُ يَوْمَ يُنْفَخُ فِي الصُّورِ ۚ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ", translation: "It is He who created the heavens and the earth with reason, and the day He says [to something], ‘Be!’ it is. His word is the truth, and to Him belongs all sovereignty on the day when the Trumpet will be blown. Knower of the sensible and the Unseen, He is the All-wise, the All-aware." },
      { surah: "Ar-Ra'd", ayah: 9, arabic: "عَالِمُ الْغَيْبِ وَالشَّهَادَةِ الْكَبِيرُ الْمُتَعَالِ", translation: "the Knower of the sensible and the Unseen, the All-great, the All-sublime." },
      { surah: "Al-Muminoon", ayah: 92, arabic: "عَالِمِ الْغَيْبِ وَالشَّهَادَةِ فَتَعَالَىٰ عَمَّا يُشْرِكُونَ", translation: "The Knower of the sensible and the Unseen, He is above having any partners that they ascribe [to Him]." },
      { surah: "Az-Zumar", ayah: 46, arabic: "قُلِ اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِي مَا كَانُوا فِيهِ يَخْتَلِفُونَ", translation: "Say, ‘O Allah! Originator of the heavens and the earth, Knower of the sensible and the Unseen, You will judge between Your servants concerning that about which they used to differ.’" },
      { surah: "Al-Hashr", ayah: 22, arabic: "هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ", translation: "He is Allah—there is no god except Him—Knower of the sensible and the Unseen, He is the All-beneficent, the All-merciful." },
      { surah: "Al-Jumu'a", ayah: 8, arabic: "قُلْ إِنَّ الْمَوْتَ الَّذِي تَفِرُّونَ مِنْهُ فَإِنَّهُ مُلَاقِيكُمْ ۖ ثُمَّ تُرَدُّونَ إِلَىٰ عَالِمِ الْغَيْبِ وَالشَّهَادَةِ فَيُنَبِّئُكُمْ بِمَا كُنْتُمْ تَعْمَلُونَ", translation: "Say, ‘The death that you flee will indeed encounter you. Then you will be returned to the Knower of the sensible and the Unseen, and He will inform you about what you used to do.’" },
      { surah: "Al-Baqara", ayah: 143, arabic: "وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنْتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَنْ يَتَّبِعُ الرَّسُولَ مِمَّنْ يَنْقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِنْ كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَحِيمٌ", translation: "Thus We have made you a middle nation that you may be witnesses to the people, and that the Apostle may be a witness to you. We did not appoint the qiblah you were following, but that We may ascertain those who follow the Apostle from those who turn back on their heels. It was indeed a hard thing except for those whom Allah has guided. And Allah would not let your prayers go to waste. Indeed Allah is most kind and merciful to mankind." }
    ],
    videoUrl: null
  },

  /* ─── 92 ─── */
  {
    id: 71,
    no: 92,
    ar: 'الْمُقَدِّم',
    transliteration: 'Al-Muqaddim',
    meaningEn: 'The Expediter, The Promoter',
    tafsirAr: 'المقدم: الذي يقدم من يشاء من عباده، فيرفع منازلهم، ويقربهم إليه بفضله.',
    tafsirEn: 'Al-Muqaddim: The One who advances whom He wills of His servants, raising their ranks and drawing them near by His grace.',
        about: "\"Al-Muqaddim\" means: the One Who presents things and places them in their right place. Whoever deserves to be advanced, preferred or favoured over others, the Almighty, al-Muqaddim, advances his rank or status. And He advances the living, each according to his sincerity of worshipping Him, protecting them against falling into disobedience of Him. Al-Muqaddim since the beginning of time advanced those whom He loves and made them happy through accurate comprehension and sound judgment. He prefers those who know over those who do not. He opens the gates of true conviction (iman) for everyone. He prefers humans over all others, making them Imams. And He advances, prefers, favours scholars over ignorant folks, making the first party like stars guiding others to righteousness.",
        aboutAr: "«المقدم» يعني: الذي يُقدِّم الأشياء ويضعها في مواضعها. ومن استحق التقديم أو التفضيل على غيره قدَّمه الله ورفع درجته. ويُقدِّم الأحياء كلٌّ بقدر إخلاصه في عبادته، ويحفظهم من الوقوع في معصيته. والمقدم منذ الأزل قدَّم من أحب وأسعدهم بحسن الفهم وصحة الحكم. ويُفضِّل الذين يعلمون على الذين لا يعلمون. ويفتح أبواب الإيمان للجميع. ويُفضِّل بني آدم على سائر الخلق، ويجعلهم أئمة. ويُقدِّم العلماء ويُميِّزهم عن الجهلاء، ويجعلهم كالنجوم يهدون غيرهم إلى البر.",
    quran: [
      { surah: "Al-Fath", ayah: 2, arabic: "لِيَغْفِرَ لَكَ اللَّهُ مَا تَقَدَّمَ مِنْ ذَنْبِكَ وَمَا تَأَخَّرَ وَيُتِمَّ نِعْمَتَهُ عَلَيْكَ وَيَهْدِيَكَ صِرَاطًا مُسْتَقِيمًا", translation: "that Allah may forgive you what is past of your sin and what is to come, and that He may perfect His blessing upon you and guide you on a straight path," },
      { surah: "Aal-i-Imraan", ayah: 81, arabic: "وَإِذْ أَخَذَ اللَّهُ مِيثَاقَ النَّبِيِّينَ لَمَا آتَيْتُكُمْ مِنْ كِتَابٍ وَحِكْمَةٍ ثُمَّ جَاءَكُمْ رَسُولٌ مُصَدِّقٌ لِمَا مَعَكُمْ لَتُؤْمِنُنَّ بِهِ وَلَتَنْصُرُنَّهُ ۚ قَالَ أَأَقْرَرْتُمْ وَأَخَذْتُمْ عَلَىٰ ذَٰلِكُمْ إِصْرِي ۖ قَالُوا أَقْرَرْنَا ۚ قَالَ فَاشْهَدُوا وَأَنَا مَعَكُمْ مِنَ الشَّاهِدِينَ", translation: "When Allah took a compact concerning the prophets, [He said,] ‘Inasmuch as I have given you [the knowledge] of the Book and wisdom, should an apostle come to you thereafter confirming what is with you, you shall believe in him and help him.’ He said, ‘Do you pledge and accept My covenant on this condition?’ They said, ‘We pledge.’ He said, ‘Then be witnesses, and I, too, am among the witnesses along with you.’" },
      { surah: "Qaaf", ayah: 28, arabic: "قَالَ لَا تَخْتَصِمُوا لَدَيَّ وَقَدْ قَدَّمْتُ إِلَيْكُمْ بِالْوَعِيدِ", translation: "He will say, ‘Do not wrangle in My presence, for I had already warned you in advance." }
    ],
    videoUrl: null
  },

  /* ─── 93 ─── */
  {
    id: 72,
    no: 93,
    ar: 'الْمُؤَخِّر',
    transliteration: 'Al-Mu\'akhkhir',
    meaningEn: 'The Delayer, The Retarder',
    tafsirAr: 'المؤخر: الذي يؤخر من يشاء من عباده، ويؤخر ما يشاء من الأمور لحكمة يريدها.',
    tafsirEn: 'Al-Mu\'akhkhir: The One who delays whom He wills of His servants and defers what He wills of affairs, according to His wisdom.',
        about: "Al-Mu'akhkhir causes the polytheists to lag behind while raising the ranks of the believers. He delays the disobedient ones and grants His guidance to those who obey Him. He postpones the penalty of the oppressor because He is Compassionate and Merciful. Whenever your heart is exposed to a glimpse of the light of His Attribute \"al-Mu'akhkhir,\" you will be managing your affairs very well, postponing what the Legislator has decided must be postponed, and looking down at what the Wise Lord has Himself looked down upon.",
        aboutAr: "المؤخر يُؤخر المشركين ويرفع درجات المؤمنين. يُؤخر العصاة ويمنح هدايته للمطيعين. ويؤخر عقوبة الظالم لأنه رؤوف رحيم. ومتى أشرق على قلبك نور صفته «المؤخر» أحسنت تدبير أمورك، فأخَّرت ما قضى الشارع بتأخيره، واستصغرت ما استصغره الرب الحكيم.",
    quran: [
      { surah: "Al-Qiyaama", ayah: 13, arabic: "يُنَبَّأُ الْإِنْسَانُ يَوْمَئِذٍ بِمَا قَدَّمَ وَأَخَّرَ", translation: "That day man will be informed about what [works] he had sent ahead [to the scene of judgement] and [the legacy that he had] left behind." },
      { surah: "Ibrahim", ayah: 42, arabic: "وَلَا تَحْسَبَنَّ اللَّهَ غَافِلًا عَمَّا يَعْمَلُ الظَّالِمُونَ ۚ إِنَّمَا يُؤَخِّرُهُمْ لِيَوْمٍ تَشْخَصُ فِيهِ الْأَبْصَارُ", translation: "Do not suppose that Allah is oblivious of what the wrongdoers are doing. He is only granting them respite until the day when the eyes will be glazed." },
      { surah: "Ibrahim", ayah: 44, arabic: "وَأَنْذِرِ النَّاسَ يَوْمَ يَأْتِيهِمُ الْعَذَابُ فَيَقُولُ الَّذِينَ ظَلَمُوا رَبَّنَا أَخِّرْنَا إِلَىٰ أَجَلٍ قَرِيبٍ نُجِبْ دَعْوَتَكَ وَنَتَّبِعِ الرُّسُلَ ۗ أَوَلَمْ تَكُونُوا أَقْسَمْتُمْ مِنْ قَبْلُ مَا لَكُمْ مِنْ زَوَالٍ", translation: "Warn the people of the day when the punishment will overtake them, whereat the wrongdoers will say, ‘Our Lord! Respite us for a short time so that we may respond to Your call and follow the apostles.’ [They will be told,] ‘Did you not use to swear earlier that there would be no reverse for you," },
      { surah: "Al-Hijr", ayah: 24, arabic: "وَلَقَدْ عَلِمْنَا الْمُسْتَقْدِمِينَ مِنْكُمْ وَلَقَدْ عَلِمْنَا الْمُسْتَأْخِرِينَ", translation: "Certainly We know the predecessors among you and certainly We know the successors," },
      { surah: "Hud", ayah: 104, arabic: "وَمَا نُؤَخِّرُهُ إِلَّا لِأَجَلٍ مَعْدُودٍ", translation: "And We do not defer it but for a determinate term." }
    ],
    videoUrl: null
  },

  /* ─── 94 ─── */
  {
    id: 70,
    no: 94,
    ar: 'الْمُقْتَدِر',
    transliteration: 'Al-Muqtadir',
    meaningEn: 'The Omnipotent, The Powerful Determiner',
    tafsirAr: 'المقتدر: التام القدرة، الذي ينفذ أمره، ويقضي ما يشاء بلا معارض.',
    tafsirEn: 'Al-Muqtadir: Possessor of perfect power, whose command is always carried out, decreeing what He wills without any obstacle.',
        about: "\"Al-Muqtadir\" is a superlative of \"al-Qadir\" which enhances the prestige and awe inspired by the latter. Al-Muqtadir controls everything through His might which encompasses all His creation. His might is endless, Who manages all affairs, Who manifests His might to the souls through the light of His Attribute al-Muqtadir and thus grants them serenity and security.",
        aboutAr: "«المقتدر» صيغة مبالغة من «القادر» تزيد هيبة وجلال ما توحيه الصفة الأخيرة. والمقتدر يتصرف في كل شيء بعزته التي وسعت خلقه. وعزته لا تنتهي، يدبر الأمور كلها، ويُظهر عزته للنفوس بنور صفته المقتدر فيمنحها السكينة والأمن.",
    quran: [
      { surah: "Al-Qamar", ayah: 42, arabic: "كَذَّبُوا بِآيَاتِنَا كُلِّهَا فَأَخَذْنَاهُمْ أَخْذَ عَزِيزٍ مُقْتَدِرٍ", translation: "who denied all of Our signs. So We seized them with the seizing of One [who is] all-mighty, Omnipotent." },
      { surah: "Al-Kahf", ayah: 45, arabic: "وَاضْرِبْ لَهُمْ مَثَلَ الْحَيَاةِ الدُّنْيَا كَمَاءٍ أَنْزَلْنَاهُ مِنَ السَّمَاءِ فَاخْتَلَطَ بِهِ نَبَاتُ الْأَرْضِ فَأَصْبَحَ هَشِيمًا تَذْرُوهُ الرِّيَاحُ ۗ وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ مُقْتَدِرًا", translation: "Draw for them the parable of the life of this world: [It is] like the water We send down from the sky. Then the earth’s vegetation mingles with it. Then it becomes chaff, scattered by the wind. And Allah has power over all things." }
    ],
    videoUrl: null
  },

  /* ─── 95 ─── */
  {
    id: 21,
    no: 95,
    ar: 'الْبَاسِط',
    transliteration: 'Al-Basit',
    meaningEn: 'The Extender',
    tafsirAr: 'الباسط: الذي يبسط الرزق لمن يشاء، ويوسع القلوب بالطمأنينة والرضا.',
    tafsirEn: 'Al-Basit: The One who extends provision to whom He wills, and expands hearts with tranquility and contentment.',
        about: "\"Al-Basit is the One Who pleases the souls by making them happy and delighted. He is the One Who plants the seeds of life in the bodies to signal the beginning of life therein. He, at the advent of resurrection, brings life back to them in order to show people, in the life hereafter, what they used to do during their temporary life in this world.\" We have to point out here that we ought to mention both divine Attributes of al-Qabid and al-Basit together in order to convey the meanings of might and wisdom. The Almighty is al-Qabid just as He is al-Basit.",
        aboutAr: "الباسط هو الذي يُفرح النفوس ويبهجها. وهو الذي يغرس بذور الحياة في الأبدان إيذانًا ببدء الحياة فيها. وهو عند قيام القيامة يُعيد إليها الحياة ليُريَ الناس في الآخرة ما كانوا يعملون في حياتهم الدنيا المؤقتة. وننبه هنا إلى أنه ينبغي ذكر صفتي القابض والباسط معًا لتدلَّا على معاني العزة والحكمة. فالله تعالى هو القابض كما هو الباسط.",
    quran: [
      { surah: "Al-Maaida", ayah: 28, arabic: "لَئِنْ بَسَطْتَ إِلَيَّ يَدَكَ لِتَقْتُلَنِي مَا أَنَا بِبَاسِطٍ يَدِيَ إِلَيْكَ لِأَقْتُلَكَ ۖ إِنِّي أَخَافُ اللَّهَ رَبَّ الْعَالَمِينَ", translation: "Even if you extend your hand toward me to kill me, I will not extend my hand toward you to kill you. Indeed, I fear Allah, the Lord of all the worlds." },
      { surah: "Al-Maaida", ayah: 64, arabic: "وَقَالَتِ الْيَهُودُ يَدُ اللَّهِ مَغْلُولَةٌ ۚ غُلَّتْ أَيْدِيهِمْ وَلُعِنُوا بِمَا قَالُوا ۘ بَلْ يَدَاهُ مَبْسُوطَتَانِ يُنْفِقُ كَيْفَ يَشَاءُ ۚ وَلَيَزِيدَنَّ كَثِيرًا مِنْهُمْ مَا أُنْزِلَ إِلَيْكَ مِنْ رَبِّكَ طُغْيَانًا وَكُفْرًا ۚ وَأَلْقَيْنَا بَيْنَهُمُ الْعَدَاوَةَ وَالْبَغْضَاءَ إِلَىٰ يَوْمِ الْقِيَامَةِ ۚ كُلَّمَا أَوْقَدُوا نَارًا لِلْحَرْبِ أَطْفَأَهَا اللَّهُ ۚ وَيَسْعَوْنَ فِي الْأَرْضِ فَسَادًا ۚ وَاللَّهُ لَا يُحِبُّ الْمُفْسِدِينَ", translation: "The Jews say, ‘Allah’s hand is tied up.’ Tied up be their hands, and cursed be they for what they say! No, His hands are wide open: He bestows as He wishes. Surely many of them will be increased in rebellion and unfaith by what has been sent to you from your Lord, and We have cast enmity and hatred amongst them until the Day of Resurrection. Every time they ignite the flames of war, Allah puts them out. They seek to cause corruption on the earth, and Allah does not like the agents of corruption." },
      { surah: "Nooh", ayah: 19, arabic: "وَاللَّهُ جَعَلَ لَكُمُ الْأَرْضَ بِسَاطًا", translation: "Allah has made the earth a vast expanse for you" },
      { surah: "Ar-Room", ayah: 48, arabic: "اللَّهُ الَّذِي يُرْسِلُ الرِّيَاحَ فَتُثِيرُ سَحَابًا فَيَبْسُطُهُ فِي السَّمَاءِ كَيْفَ يَشَاءُ وَيَجْعَلُهُ كِسَفًا فَتَرَى الْوَدْقَ يَخْرُجُ مِنْ خِلَالِهِ ۖ فَإِذَا أَصَابَ بِهِ مَنْ يَشَاءُ مِنْ عِبَادِهِ إِذَا هُمْ يَسْتَبْشِرُونَ", translation: "It is Allah who sends the winds. Then they generate a cloud, then He spreads it as He wishes in the sky, and forms it into fragments, whereat you see the rain issuing from its midst. Then, when He strikes with it whomever of His servants that He wishes, behold, they rejoice;" },
      { surah: "Al-A'raaf", ayah: 69, arabic: "أَوَعَجِبْتُمْ أَنْ جَاءَكُمْ ذِكْرٌ مِنْ رَبِّكُمْ عَلَىٰ رَجُلٍ مِنْكُمْ لِيُنْذِرَكُمْ ۚ وَاذْكُرُوا إِذْ جَعَلَكُمْ خُلَفَاءَ مِنْ بَعْدِ قَوْمِ نُوحٍ وَزَادَكُمْ فِي الْخَلْقِ بَسْطَةً ۖ فَاذْكُرُوا آلَاءَ اللَّهِ لَعَلَّكُمْ تُفْلِحُونَ", translation: "Do you consider it odd that there should come to you a reminder from your Lord through a man from among yourselves, so that he may warn you? Remember when He made you successors after the people of Noah, and increased you vastly in creation. So remember Allah’s bounties so that you may be felicitous.’" },
      { surah: "Al-Baqara", ayah: 247, arabic: "وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ اللَّهَ قَدْ بَعَثَ لَكُمْ طَالُوتَ مَلِكًا ۚ قَالُوا أَنَّىٰ يَكُونُ لَهُ الْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ بِالْمُلْكِ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِنَ الْمَالِ ۚ قَالَ إِنَّ اللَّهَ اصْطَفَاهُ عَلَيْكُمْ وَزَادَهُ بَسْطَةً فِي الْعِلْمِ وَالْجِسْمِ ۖ وَاللَّهُ يُؤْتِي مُلْكَهُ مَنْ يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ", translation: "Their prophet said to them, ‘Allah has appointed Saul as king for you.’ They said, ‘How can he have kingship over us, when we have a greater right to kingship than him, as he has not been given ample wealth?’ He said, ‘Indeed Allah has chosen him over you, and enhanced him vastly in knowledge and physique, and Allah gives His kingdom to whomever He wishes, and Allah is all-bounteous, all-knowing.’" }
    ],
    videoUrl: null
  },

  /* ─── 96 ─── */
  {
    id: 69,
    no: 96,
    ar: 'الْقَادِر',
    transliteration: 'Al-Qadir',
    meaningEn: 'The Capable',
    tafsirAr: 'القادر: الذي لا يعجزه شيء، إذا أراد شيئًا قال له كن فيكون، قادر على كل شيء.',
    tafsirEn: 'Al-Qadir: The One whom nothing overpowers — when He wills a thing, He says "Be" and it is, capable of all things.',
        about: "Al-Qadeer and Al-Qadir are among Allah's characteristics. They may be derived from taqdeer, estimation or assessment, or from qudra, might, power, or ability. Al-Qadeer does whatever He does according to the requirement of wisdom, no more, nor less. Al-Qadeer is not among Allah's ninety-nine Attributes although it is repeated more than thirty times throughout the text of the Holy Qur’an.",
        aboutAr: "القدير والقادر من صفات الله. وقد يكونان مشتقين من التقدير، وهو التحديد والتقييم، أو من القدرة، وهي العزة والقوة والطاقة. والقدير يفعل ما يفعل وفق مقتضى الحكمة، لا زيادة ولا نقصان. والقدير ليس من أسماء الله الحسنى التسعة والتسعين وإن ورد أكثر من ثلاثين مرة في القرآن الكريم.",
    quran: [
      { surah: "Al-An'aam", ayah: 65, arabic: "قُلْ هُوَ الْقَادِرُ عَلَىٰ أَنْ يَبْعَثَ عَلَيْكُمْ عَذَابًا مِنْ فَوْقِكُمْ أَوْ مِنْ تَحْتِ أَرْجُلِكُمْ أَوْ يَلْبِسَكُمْ شِيَعًا وَيُذِيقَ بَعْضَكُمْ بَأْسَ بَعْضٍ ۗ انْظُرْ كَيْفَ نُصَرِّفُ الْآيَاتِ لَعَلَّهُمْ يَفْقَهُونَ", translation: "Say, ‘He is able to send upon you a punishment from above you or from under your feet, or confound you as [hostile] factions, and make you taste one another’s violence.’ Look, how We paraphrase the signs variously so that they may understand!" },
      { surah: "Al-An'aam", ayah: 91, arabic: "وَمَا قَدَرُوا اللَّهَ حَقَّ قَدْرِهِ إِذْ قَالُوا مَا أَنْزَلَ اللَّهُ عَلَىٰ بَشَرٍ مِنْ شَيْءٍ ۗ قُلْ مَنْ أَنْزَلَ الْكِتَابَ الَّذِي جَاءَ بِهِ مُوسَىٰ نُورًا وَهُدًى لِلنَّاسِ ۖ تَجْعَلُونَهُ قَرَاطِيسَ تُبْدُونَهَا وَتُخْفُونَ كَثِيرًا ۖ وَعُلِّمْتُمْ مَا لَمْ تَعْلَمُوا أَنْتُمْ وَلَا آبَاؤُكُمْ ۖ قُلِ اللَّهُ ۖ ثُمَّ ذَرْهُمْ فِي خَوْضِهِمْ يَلْعَبُونَ", translation: "They did not regard Allah with the regard due to Him when they said, ‘Allah has not sent down anything to any human.’ Say, ‘Who had sent down the Book that was brought by Moses as a light and guidance for the people, which you make into parchments that you display, while you conceal much of it, and [by means of which] you were taught what you did not know, [neither] you nor your fathers?’ Say, ‘Allah!’ Then leave them to play around in their impious gossip." },
      { surah: "Al-Mursalaat", ayah: 23, arabic: "فَقَدَرْنَا فَنِعْمَ الْقَادِرُونَ", translation: "Then We determined; and how excellent determiners We are!" },
      { surah: "Al-Qamar", ayah: 49, arabic: "إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ", translation: "Indeed We have created everything in a measure," }
    ],
    videoUrl: null
  },

  /* ─── 97 ─── */
  {
    id: 2,
    no: 97,
    ar: 'الرَّحِيم',
    transliteration: 'Ar-Raheem',
    meaningEn: 'The Most Merciful',
    tafsirAr: 'الرحيم: رحمة خاصة بالمؤمنين في الدنيا والآخرة، فهو يوفقهم ويغفر لهم ويرحمهم.',
    tafsirEn: 'Ar-Raheem: A special mercy reserved for the believers in this life and the Hereafter — guiding, forgiving, and nurturing them.',
        about: "\"Al-Rahim\" is derived from \"rahmah,\" mercy or compassion. \"Rahmah\" implies the salvation of those who receive it from harm and loss, and their being blessed with guidance, forgiveness and sound conviction. Al-Rahim, i.e. the One Who grants rahmah, is a superlative. It is the highest derivative form of rahmah. Al-Rahim is the One Who bestows countless blessings. Some say that this word is derived from \"Rahim,\" and we have already come to know that the root word for it is \"rahmah,\" that is, favours from Allah and blessings; surely His blessings cannot be counted, nor can they ever be exhausted. The Messenger of Allah has said, \"One who has no compassion towards people is deprived from Allah's Compassion.\" He has also said, \"One who does not respect the seniors among us, nor shows compassion towards our young, nor safeguards the rights of the scholars among us, is surely none of us.\" Compassion among the servants of Allah is a sure path to achieving the mercy of Allah. The Messenger of Allah has said, \"Be merciful unto those on earth so that those in the heavens may be merciful unto you.\"",
        aboutAr: "«الرحيم» مشتق من الرحمة. والرحمة تقتضي نجاة من ينالها من الضرر والخسران، وأن يُرْزَق الهداية والمغفرة واليقين الصحيح. والرحيم، أي المانح للرحمة، صيغة مبالغة، وهي أعلى صيغ الاشتقاق من الرحمة. والرحيم هو الذي يُنعم بالنعم التي لا تُحصى. وقيل إن هذه الكلمة مشتقة من «الرحيم» نفسها، وقد علمنا أن أصلها «الرحمة»، أي نِعَم الله وعطاياه، ونعمه سبحانه لا تُحصى ولا تنفد. قال رسول الله ﷺ: «مَن لا يرحم الناس لا يرحمه الله». وقال ﷺ: «ليس منا من لم يرحم صغيرنا، ويوقر كبيرنا، ويعرف لعالمنا حقه». والتراحم بين عباد الله طريقٌ أكيد لنيل رحمة الله. قال رسول الله ﷺ: «ارحموا من في الأرض يرحمكم من في السماء».",
    quran: [
      { surah: "Al-Hijr", ayah: 49, arabic: "نَبِّئْ عِبَادِي أَنِّي أَنَا الْغَفُورُ الرَّحِيمُ", translation: "Inform my servants that I am indeed the All-forgiving, the All-merciful" },
      { surah: "Al-Ahzaab", ayah: 43, arabic: "هُوَ الَّذِي يُصَلِّي عَلَيْكُمْ وَمَلَائِكَتُهُ لِيُخْرِجَكُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۚ وَكَانَ بِالْمُؤْمِنِينَ رَحِيمًا", translation: "It is He who blesses you—and so do His angels—that He may bring you out from darkness into light, and He is most merciful to the faithful." }
    ],
    videoUrl: null
  },

  /* ─── 98 ─── */
  {
    "id": 129,
    "no": 98,
    "ar": "الرَّازِق",
    "transliteration": "Ar-Raziq",
    "meaningEn": "The Provider",
    "tafsirAr": "الرازق: الذي يوصل إلى كل مخلوق رزقه.",
    "tafsirEn": "Ar-Raziq: The One who delivers to every creature its provision.",
    "noAudio": true,
    "aboutAr": "الدليل من السنة: قال النبي ﷺ: «إن الله هو المسعر القابض الباسط الرازق» (سنن أبي داود ٣٤٥١، سنن الترمذي ١٣١٤).",
    "about": "Evidence from the Sunnah: the Prophet ﷺ said: “Allah is the One who sets prices, who withholds, gives amply and provides” (Sunan Abi Dawud 3451, Jami‘ al-Tirmidhi 1314).",
    "videoUrl": null
  },

  /* ─── 99 ─── */
  {
    id: 52,
    no: 99,
    ar: 'الْوَكِيل',
    transliteration: 'Al-Wakil',
    meaningEn: 'The Trustee, The Disposer of Affairs',
    tafsirAr: 'الوكيل: الذي يقوم بمصالح عباده، ويكفي من توكل عليه، ويدبر أمور خلقه.',
    tafsirEn: 'Al-Wakil: The One who manages the affairs of His servants, suffices those who rely on Him, and directs all creation.',
        about: "\"Al-Wakeel\" is the One to Whom all affairs are entrusted to manage, Who provides His servants with everything they need. In other words, He takes charge of everything. Al-Wakeel benevolently looks after His pious servants. He is the One to Whom all affairs are referred, Who makes the truth manifest; so, whoever relies on Him will be self-sufficient, and whoever seeks sufficiency from Him will be independent and pleased.",
        aboutAr: "الوكيل هو الذي تُفوَّض إليه تدبير الأمور، ويكفي عباده كل ما يحتاجون إليه. أي أنه يتولى كل شيء. والوكيل يتولى عباده الصالحين بلطفه. وهو الذي تُرجع إليه الأمور، ويُظهر الحق. فمن توكل عليه استغنى، ومن طلب الكفاية منه كفاه وأرضاه.",
    quran: [
      { surah: "An-Nisaa", ayah: 81, arabic: "وَيَقُولُونَ طَاعَةٌ فَإِذَا بَرَزُوا مِنْ عِنْدِكَ بَيَّتَ طَائِفَةٌ مِنْهُمْ غَيْرَ الَّذِي تَقُولُ ۖ وَاللَّهُ يَكْتُبُ مَا يُبَيِّتُونَ ۖ فَأَعْرِضْ عَنْهُمْ وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا", translation: "They profess obedience [to you], but when they go out from your presence, a group of them conspire overnight [to do] something other than what you say. But Allah records what they conspire overnight. So disregard them and put your trust in Allah, for Allah suffices as trustee." },
      { surah: "Al-Ahzaab", ayah: 3, arabic: "وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا", translation: "And put your trust in Allah; Allah suffices as trustee." },
      { surah: "Hud", ayah: 12, arabic: "فَلَعَلَّكَ تَارِكٌ بَعْضَ مَا يُوحَىٰ إِلَيْكَ وَضَائِقٌ بِهِ صَدْرُكَ أَنْ يَقُولُوا لَوْلَا أُنْزِلَ عَلَيْهِ كَنْزٌ أَوْ جَاءَ مَعَهُ مَلَكٌ ۚ إِنَّمَا أَنْتَ نَذِيرٌ ۚ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ وَكِيلٌ", translation: "[Look out] lest you should disregard aught of what has been revealed to you, and be upset because they say, ‘Why has not a treasure been sent down to him, or [why does] not an angel accompany him?’ You are only a warner, and Allah watches over all things." },
      { surah: "Yusuf", ayah: 66, arabic: "قَالَ لَنْ أُرْسِلَهُ مَعَكُمْ حَتَّىٰ تُؤْتُونِ مَوْثِقًا مِنَ اللَّهِ لَتَأْتُنَّنِي بِهِ إِلَّا أَنْ يُحَاطَ بِكُمْ ۖ فَلَمَّا آتَوْهُ مَوْثِقَهُمْ قَالَ اللَّهُ عَلَىٰ مَا نَقُولُ وَكِيلٌ", translation: "He said, ‘I will not let him go with you until you give me a [solemn] pledge by Allah that you will surely bring him back to me, unless you are made to perish.’ When they had given him their [solemn] pledge, he said, ‘Allah is witness over what we say.’" },
      { surah: "Al-Muzzammil", ayah: 9, arabic: "رَبُّ الْمَشْرِقِ وَالْمَغْرِبِ لَا إِلَٰهَ إِلَّا هُوَ فَاتَّخِذْهُ وَكِيلًا", translation: "Lord of the east and the west, there is no god except Him; so take Him for your trustee," },
      { surah: "Aal-i-Imraan", ayah: 159, arabic: "فَبِمَا رَحْمَةٍ مِنَ اللَّهِ لِنْتَ لَهُمْ ۖ وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانْفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ", translation: "It is by Allah’s mercy that you are gentle to them; had you been harsh and hardhearted, they would have surely scattered from around you. So excuse them and plead for forgiveness for them, and consult them in the affairs, and once you are resolved, put your trust in Allah. Indeed Allah loves those who trust in Him." },
      { surah: "Yusuf", ayah: 67, arabic: "وَقَالَ يَا بَنِيَّ لَا تَدْخُلُوا مِنْ بَابٍ وَاحِدٍ وَادْخُلُوا مِنْ أَبْوَابٍ مُتَفَرِّقَةٍ ۖ وَمَا أُغْنِي عَنْكُمْ مِنَ اللَّهِ مِنْ شَيْءٍ ۖ إِنِ الْحُكْمُ إِلَّا لِلَّهِ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَعَلَيْهِ فَلْيَتَوَكَّلِ الْمُتَوَكِّلُونَ", translation: "And he said, ‘My sons, do not enter by one gate, but enter by separate gates, though I cannot avail you anything against Allah. Sovereignty belongs only to Allah. In Him I have put my trust; and in Him let all the trusting put their trust.’" },
      { surah: "Ibrahim", ayah: 12, arabic: "وَمَا لَنَا أَلَّا نَتَوَكَّلَ عَلَى اللَّهِ وَقَدْ هَدَانَا سُبُلَنَا ۚ وَلَنَصْبِرَنَّ عَلَىٰ مَا آذَيْتُمُونَا ۚ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُتَوَكِّلُونَ", translation: "And why should we not put our trust in Allah, seeing that He has guided us in our ways? Surely, we will put up patiently with whatever torment you may inflict upon us, and in Allah let all the trusting put their trust.’" },
      { surah: "Az-Zumar", ayah: 38, arabic: "وَلَئِنْ سَأَلْتَهُمْ مَنْ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ لَيَقُولُنَّ اللَّهُ ۚ قُلْ أَفَرَأَيْتُمْ مَا تَدْعُونَ مِنْ دُونِ اللَّهِ إِنْ أَرَادَنِيَ اللَّهُ بِضُرٍّ هَلْ هُنَّ كَاشِفَاتُ ضُرِّهِ أَوْ أَرَادَنِي بِرَحْمَةٍ هَلْ هُنَّ مُمْسِكَاتُ رَحْمَتِهِ ۚ قُلْ حَسْبِيَ اللَّهُ ۖ عَلَيْهِ يَتَوَكَّلُ الْمُتَوَكِّلُونَ", translation: "If you ask them, ‘Who created the heavens and the earth?’ they will surely say, ‘Allah.’ Say, ‘Have you considered what you invoke besides Allah? Should Allah desire some distress for me, can they remove the distress visited by Him? Or should He desire some mercy for me, can they withhold His mercy?’ Say, ‘Allah is sufficient for me. In Him let all the trusting put their trust.’" }
    ],
    videoUrl: null
  }

];

/* ─── Placeholder — Batch 2 will extend this array ─── */
const ASMA_COUNT = ASMA_NAMES.length;