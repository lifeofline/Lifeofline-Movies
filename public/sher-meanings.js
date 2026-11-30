// ─────────────────────────────────────────────────────────────────
// Sher meanings  ·  the "meaning layer".
//
// A fuller explanation of each sher in three languages, so a listener can delve
// into a verse while they hear it. The player shows the one that matches the
// sher-script toggle: हिंदी → hi, اردو → ur, Roman → en.
//
// Keyed by the ghazal's production number (see ghalib.js / the sher-timings
// files), then by sher position (1-based, recited order). Each entry:
//   hi / ur / en  – the explanation in that language (ur in Urdu script)
//   words         – { hi:[[term,gloss]], ur:[...], en:[...] } : hard words & pairs
//
// Ghazals without an entry simply show no "meaning" control. Set
// MEANING_LAYER = false in player.js to switch the feature off; delete this file
// and the fenced [MEANING_LAYER] blocks in player.js and styles.css to remove it.
// ─────────────────────────────────────────────────────────────────

export const MEANINGS = {
 "202": [
  {
   "en": "Ghalib turns to his own heart, half-scolding and half-tender: foolish heart, what has come over you — and after all, is there even a cure for this pain? The sting of the matla (opening verse) is that the question answers itself: the ache of love is a sickness with no medicine, and he half-knows it even as he asks.",
   "hi": "ग़ालिब अपने ही दिल से मुख़ातिब हैं — कभी डाँटते हुए, कभी नरमी से: ऐ नादान दिल, तुझे आख़िर हुआ क्या है, और इस दर्द की कोई दवा है भी तो क्या? मतला की चुभन यही है कि सवाल ख़ुद अपना जवाब है — इश्क़ का दर्द वो मर्ज़ है जिसकी कोई दवा नहीं, और पूछते हुए भी शायर ये आधा जानते हैं।",
   "ur": "غالب اپنے ہی دل سے مخاطب ہیں، کبھی جھڑکتے کبھی نرمی سے: اے نادان دل، تجھے آخر ہوا کیا ہے، اور اس درد کی کوئی دوا ہے بھی تو کیا؟ مطلع کی کاٹ یہی ہے کہ سوال خود اپنا جواب ہے — عشق کا درد وہ مرض ہے جس کی کوئی دوا نہیں، اور پوچھتے ہوئے بھی شاعر یہ آدھا جانتے ہیں۔",
   "words": {
    "en": [
     [
      "dil-e-nadan",
      "the foolish, innocent heart"
     ],
     [
      "dava",
      "cure, remedy"
     ],
     [
      "matla",
      "the opening couplet of a ghazal"
     ]
    ],
    "hi": [
     [
      "दिल-ए-नादाँ",
      "नादान, भोला दिल"
     ],
     [
      "दवा",
      "इलाज, उपचार"
     ]
    ],
    "ur": [
     [
      "دلِ ناداں",
      "بھولا، نادان دل"
     ],
     [
      "دوا",
      "علاج"
     ]
    ]
   }
  },
  {
   "en": "I am all longing; she is all weariness and disdain — Lord, what strange affair is this? He lays the lover's helpless imbalance before God himself: one side burns with desire, the other is simply bored, and the mismatch is baffling enough to be taken up to heaven.",
   "hi": "मैं सरापा मुश्ताक़ हूँ और वो सरासर बेज़ार — या इलाही, ये कैसा माजरा है? शायर आशिक़ की बेबस नाहमवारी ख़ुद ख़ुदा के सामने रखते हैं: एक तरफ़ इश्क़ की तपिश, दूसरी तरफ़ महज़ बेरुख़ी — और ये बेमेली इतनी हैरान करती है कि बात आसमान तक जा पहुँचती है।",
   "ur": "میں سراپا مشتاق ہوں اور وہ سراسر بیزار — یا الٰہی، یہ کیسا ماجرا ہے؟ شاعر عاشق کی بے بس ناہمواری خود خدا کے سامنے رکھتے ہیں: ایک طرف عشق کی تپش، دوسری طرف محض بے رخی — اور یہ بے میلی اتنی حیران کرتی ہے کہ بات آسمان تک جا پہنچتی ہے۔",
   "words": {
    "en": [
     [
      "mushtaq",
      "longing, eager"
     ],
     [
      "be-zar",
      "weary, averse"
     ],
     [
      "majra",
      "affair, matter"
     ]
    ],
    "hi": [
     [
      "मुश्ताक़",
      "बेताब, लालायित"
     ],
     [
      "बे-ज़ार",
      "बेरुख़, उकताया हुआ"
     ],
     [
      "माजरा",
      "मामला, क़िस्सा"
     ]
    ],
    "ur": [
     [
      "مشتاق",
      "بیتاب، آرزومند"
     ],
     [
      "بیزار",
      "بے رخ، اکتایا ہوا"
     ],
     [
      "ماجرا",
      "معاملہ"
     ]
    ]
   }
  },
  {
   "en": "I too have a tongue in my mouth — if only you would ask me what it is I want. A quiet, wounded plea: he can speak his desire; he is simply never asked. The power stays entirely with the beloved, who need only turn and enquire — and won't.",
   "hi": "मेरे मुँह में भी ज़बान है — काश तुम पूछो कि मेरा मुद्दआ क्या है। एक ख़ामोश, आहत इल्तिजा: वो अपनी ख़्वाहिश कह सकते हैं, बस उनसे कोई पूछता नहीं। सारी ताक़त महबूब के हाथ है, जिसे सिर्फ़ मुड़कर पूछना है — और वो पूछेंगे नहीं।",
   "ur": "میرے منہ میں بھی زبان ہے — کاش تم پوچھو کہ میرا مدعا کیا ہے۔ ایک خاموش، آزردہ التجا: وہ اپنی خواہش کہہ سکتے ہیں، بس اُن سے کوئی پوچھتا نہیں۔ ساری طاقت محبوب کے ہاتھ ہے، جسے صرف مڑ کر پوچھنا ہے — اور وہ پوچھیں گے نہیں۔",
   "words": {
    "en": [
     [
      "muddaa",
      "purpose, what one wants"
     ],
     [
      "zaban",
      "tongue, the power of speech"
     ]
    ],
    "hi": [
     [
      "मुद्दआ'",
      "मक़सद, मंशा"
     ],
     [
      "ज़बान",
      "जीभ; बोलने की ताक़त"
     ]
    ],
    "ur": [
     [
      "مدعا",
      "مقصد، منشا"
     ],
     [
      "زبان",
      "بولنے کی قوت"
     ]
    ]
   }
  },
  {
   "en": "When nothing exists except You, then what, O God, is all this clamour? A mystical turn: if the Divine alone is truly real, where does this whole uproar of the world — its crowds, its dazzling faces — come from? The next few verses chase exactly that wonder.",
   "hi": "जब तेरे सिवा कुछ है ही नहीं, तो ऐ ख़ुदा ये सारा हंगामा फिर क्या है? एक सूफ़ियाना मोड़: अगर सचमुच सिर्फ़ ख़ुदा ही मौजूद है, तो दुनिया का ये सारा शोर — ये भीड़, ये चमकते चेहरे — आख़िर कहाँ से हैं? आगे के कई शेर इसी हैरत के पीछे चलते हैं।",
   "ur": "جب تیرے سوا کچھ ہے ہی نہیں، تو اے خدا یہ سارا ہنگامہ پھر کیا ہے؟ ایک صوفیانہ موڑ: اگر واقعی صرف خدا ہی موجود ہے، تو دنیا کا یہ سارا شور — یہ بھیڑ، یہ چمکتے چہرے — آخر کہاں سے ہیں؟ آگے کے کئی شعر اسی حیرت کے پیچھے چلتے ہیں۔",
   "words": {
    "en": [
     [
      "maujud",
      "existing, present"
     ],
     [
      "hangama",
      "clamour, uproar"
     ]
    ],
    "hi": [
     [
      "मौजूद",
      "विद्यमान, हाज़िर"
     ],
     [
      "हंगामा",
      "शोर, हलचल"
     ]
    ],
    "ur": [
     [
      "موجود",
      "حاضر، قائم"
     ],
     [
      "ہنگامہ",
      "شور، ہلچل"
     ]
    ]
   }
  },
  {
   "en": "Then these fairy-faced people — what are they, and what are these coquettish glances, airs and graces? Following straight from the last verse: if only God is real, these bewitching beauties and their flirtations are an unexplained marvel. He is cataloguing the world's wonders as proof of a mystery, not just admiring them.",
   "hi": "तो फिर ये परी जैसे चेहरे वाले लोग क्या हैं, और ये ग़म्ज़ा, इश्वा, अदा — ये नाज़-ओ-अंदाज़ क्या हैं? पिछले शेर से सिलसिला जोड़ते हुए: अगर सिर्फ़ ख़ुदा ही हक़ीक़त है, तो ये दिल लुभाने वाले हुस्न और उनके नख़रे एक अनसुलझी हैरत हैं। शायर दुनिया के अजूबे गिना रहे हैं, महज़ तारीफ़ नहीं कर रहे।",
   "ur": "تو پھر یہ پری جیسے چہرے والے لوگ کیا ہیں، اور یہ غمزہ، اِشوہ، ادا — یہ ناز و انداز کیا ہیں؟ پچھلے شعر سے سلسلہ جوڑتے ہوئے: اگر صرف خدا ہی حقیقت ہے، تو یہ دل لبھانے والے حُسن اور ان کے نخرے ایک اَن سلجھی حیرت ہیں۔ شاعر دنیا کے عجوبے گنا رہے ہیں، محض تعریف نہیں کر رہے۔",
   "words": {
    "en": [
     [
      "pari-chehra",
      "fairy-faced"
     ],
     [
      "ghamza",
      "a sidelong amorous glance"
     ],
     [
      "ishwa",
      "coquetry"
     ],
     [
      "ada",
      "a graceful gesture"
     ]
    ],
    "hi": [
     [
      "परी-चेहरा",
      "परी जैसे चेहरे वाले"
     ],
     [
      "ग़म्ज़ा",
      "तिरछी इश्क़ भरी निगाह"
     ],
     [
      "इश्वा",
      "नाज़, चोंचले"
     ],
     [
      "अदा",
      "दिलकश अंदाज़"
     ]
    ],
    "ur": [
     [
      "پری چہرہ",
      "پری جیسے چہرے والے"
     ],
     [
      "غمزہ",
      "ترچھی عاشقانہ نگاہ"
     ],
     [
      "اِشوہ",
      "ناز، نخرہ"
     ],
     [
      "ادا",
      "دلکش انداز"
     ]
    ]
   }
  },
  {
   "en": "Why this curl in the amber-scented tresses, and what is this glance from kohl-darkened eyes? The wonder at the beloved continues feature by feature — each a marvel he cannot account for. Every detail of her beauty deepens the same question the ghazal keeps asking: where does any of this come from?",
   "hi": "अंबर-सी महकती ज़ुल्फ़ में ये बल क्यों है, और सुरमा लगी आँख की ये निगाह क्या है? महबूब पर हैरत एक-एक ख़ूबी के साथ चलती रहती है — हर अदा एक अजूबा जिसे वो समझा नहीं पाते। हुस्न की हर तफ़सील वही सवाल गहरा करती है जो ये ग़ज़ल बार-बार पूछती है: ये सब आख़िर कहाँ से?",
   "ur": "عنبر سی مہکتی زلف میں یہ بل کیوں ہے، اور سرمہ لگی آنکھ کی یہ نگاہ کیا ہے؟ محبوب پر حیرت ایک ایک خوبی کے ساتھ چلتی رہتی ہے — ہر ادا ایک عجوبہ جسے وہ سمجھا نہیں پاتے۔ حُسن کی ہر تفصیل وہی سوال گہرا کرتی ہے جو یہ غزل بار بار پوچھتی ہے: یہ سب آخر کہاں سے؟",
   "words": {
    "en": [
     [
      "shikan",
      "a fold, a curl"
     ],
     [
      "zulf-e-ambarin",
      "amber-scented tresses"
     ],
     [
      "chashm-e-surma",
      "a kohl-lined eye"
     ]
    ],
    "hi": [
     [
      "शिकन",
      "बल, सलवट"
     ],
     [
      "ज़ुल्फ़-ए-अंबरीं",
      "अंबर-सी महकती ज़ुल्फ़"
     ],
     [
      "चश्म-ए-सुरमा",
      "सुरमा लगी आँख"
     ]
    ],
    "ur": [
     [
      "شکن",
      "بل، سلوٹ"
     ],
     [
      "زلفِ عنبریں",
      "عنبر سی مہکتی زلف"
     ],
     [
      "چشمِ سرمہ",
      "سرمہ لگی آنکھ"
     ]
    ]
   }
  },
  {
   "en": "And where have the green grass and roses come from — what is this cloud, what is this breeze? Now the wonder widens from the beloved to the whole of nature, which also should not exist if only God does. The spell of amazement spreads until the ordinary world itself — cloud, wind, garden — seems an impossible marvel.",
   "hi": "और ये सब्ज़ा और फूल कहाँ से आए — बादल क्या चीज़ है, हवा क्या है? अब हैरत महबूब से बढ़कर सारी क़ुदरत तक फैल जाती है, जो ‘सिर्फ़ ख़ुदा’ के उसूल पर होनी ही नहीं चाहिए। हैरत का जादू यहाँ तक फैलता है कि मामूली दुनिया — बादल, हवा, बाग़ — ख़ुद एक नामुमकिन अजूबा लगने लगती है।",
   "ur": "اور یہ سبزہ اور پھول کہاں سے آئے — بادل کیا چیز ہے، ہوا کیا ہے؟ اب حیرت محبوب سے بڑھ کر ساری قدرت تک پھیل جاتی ہے، جو ‘صرف خدا’ کے اصول پر ہونی ہی نہیں چاہیے۔ حیرت کا جادو یہاں تک پھیلتا ہے کہ معمولی دنیا — بادل، ہوا، باغ — خود ایک ناممکن عجوبہ لگنے لگتی ہے۔",
   "words": {
    "en": [
     [
      "sabza",
      "greenery, young grass"
     ],
     [
      "gul",
      "rose, flower"
     ],
     [
      "abr",
      "cloud"
     ]
    ],
    "hi": [
     [
      "सब्ज़ा",
      "हरियाली"
     ],
     [
      "गुल",
      "फूल, गुलाब"
     ],
     [
      "अब्र",
      "बादल"
     ]
    ],
    "ur": [
     [
      "سبزہ",
      "ہریالی"
     ],
     [
      "گل",
      "پھول، گلاب"
     ],
     [
      "ابر",
      "بادل"
     ]
    ]
   }
  },
  {
   "en": "I keep hoping for faithfulness from the very one who doesn't even know what faithfulness is. A wry, clear-eyed lament: the hope is doomed not by the beloved's cruelty but by her innocence of the whole idea. He sees the absurdity of his own longing and states it without self-pity.",
   "hi": "मैं उन्हीं से वफ़ा की उम्मीद लगाए बैठा हूँ, जो जानते ही नहीं कि वफ़ा होती क्या है। एक तंज़-भरा, साफ़ नज़र वाला गिला: ये उम्मीद महबूब के सितम से नहीं, बल्कि उसके इस पूरे ख़याल से नावाक़िफ़ होने से नाकाम है। शायर अपनी ही आरज़ू की बेतुकी देख लेते हैं और बग़ैर ख़ुद पर तरस खाए कह देते हैं।",
   "ur": "میں انہی سے وفا کی امید لگائے بیٹھا ہوں، جو جانتے ہی نہیں کہ وفا ہوتی کیا ہے۔ ایک طنز بھرا، صاف نظر والا گلہ: یہ امید محبوب کے ستم سے نہیں، بلکہ اس کے اس پورے خیال سے ناواقف ہونے سے ناکام ہے۔ شاعر اپنی ہی آرزو کی بے تکی دیکھ لیتے ہیں اور بغیر خود پر ترس کھائے کہہ دیتے ہیں۔",
   "words": {
    "en": [
     [
      "vafa",
      "faithfulness, loyalty in love"
     ],
     [
      "ummid",
      "hope, expectation"
     ]
    ],
    "hi": [
     [
      "वफ़ा",
      "वफ़ादारी, निभाना"
     ],
     [
      "उम्मीद",
      "आस, तवक़्क़ो"
     ]
    ],
    "ur": [
     [
      "وفا",
      "وفاداری، نبھانا"
     ],
     [
      "امید",
      "آس، توقع"
     ]
    ]
   }
  },
  {
   "en": "“Do good and good will come to you” — and what else is a dervish's cry, anyway? He half-mocks the street-ascetic's easy refrain: such ready-made wisdom is simply all a dervish has to call out for alms. Behind the jest is a quiet doubt about pat moral formulas.",
   "hi": "‘भला कर, तेरा भला होगा’ — और दरवेश की सदा होती भी क्या है, बस यही। शायर फ़क़ीर की आसान रट पर हल्का तंज़ करते हैं: ऐसी बनी-बनाई नसीहत ही तो दरवेश के पास भीख माँगने को है। मज़ाक़ के पीछे रटे-रटाए अख़लाक़ी नुस्ख़ों पर एक ख़ामोश शक है।",
   "ur": "‘بھلا کر، تیرا بھلا ہوگا’ — اور درویش کی صدا ہوتی بھی کیا ہے، بس یہی۔ شاعر فقیر کی آسان رٹ پر ہلکا طنز کرتے ہیں: ایسی بنی بنائی نصیحت ہی تو درویش کے پاس بھیک مانگنے کو ہے۔ مذاق کے پیچھے رٹے رٹائے اخلاقی نسخوں پر ایک خاموش شک ہے۔",
   "words": {
    "en": [
     [
      "darvesh",
      "a wandering ascetic or beggar"
     ],
     [
      "sada",
      "a call, a cry"
     ]
    ],
    "hi": [
     [
      "दरवेश",
      "फ़क़ीर, घूमता तपस्वी"
     ],
     [
      "सदा",
      "पुकार, आवाज़"
     ]
    ],
    "ur": [
     [
      "درویش",
      "فقیر، گھومتا تارک الدنیا"
     ],
     [
      "صدا",
      "پکار، آواز"
     ]
    ]
   }
  },
  {
   "en": "I lay my life down for you — I know no prayer finer than that. To sacrifice himself for the beloved is the only blessing he knows how to offer; he has no pious formula, only this. It turns helplessness into the purest kind of devotion.",
   "hi": "मैं अपनी जान तुम पर निसार करता हूँ — इससे अच्छी दुआ मैं जानता ही नहीं। महबूब पर ख़ुद को क़ुर्बान कर देना ही वो इकलौती दुआ है जो उन्हें आती है; उनके पास कोई रस्मी वज़ीफ़ा नहीं, बस यही। बेबसी यहाँ सबसे ख़ालिस इश्क़ बन जाती है।",
   "ur": "میں اپنی جان تم پر نثار کرتا ہوں — اس سے اچھی دعا میں جانتا ہی نہیں۔ محبوب پر خود کو قربان کر دینا ہی وہ اکلوتی دعا ہے جو انہیں آتی ہے؛ ان کے پاس کوئی رسمی وظیفہ نہیں، بس یہی۔ بے بسی یہاں سب سے خالص عشق بن جاتی ہے۔",
   "words": {
    "en": [
     [
      "nisar karna",
      "to sacrifice, to give up"
     ],
     [
      "dua",
      "a prayer, a blessing"
     ]
    ],
    "hi": [
     [
      "निसार करना",
      "क़ुर्बान करना"
     ],
     [
      "दुआ",
      "प्रार्थना, आशीर्वाद"
     ]
    ],
    "ur": [
     [
      "نثار کرنا",
      "قربان کرنا"
     ],
     [
      "دعا",
      "پرارتھنا، آشیرواد"
     ]
    ]
   }
  },
  {
   "en": "I grant that Ghalib is worth nothing — but if he comes free of charge, where's the harm? The closing maqta (signature verse), pure Ghalib: self-deprecating and sly at once. Take me, I'm worthless — yet a thing had for nothing is no bad bargain. He makes a joke of his own worth and dares you to refuse.",
   "hi": "मान लिया कि ‘ग़ालिब’ कुछ भी नहीं — पर अगर मुफ़्त में हाथ आए, तो बुरा क्या है? आख़िरी मक़्ता (तख़ल्लुस वाला शेर), ख़ालिस ग़ालिब: एक साथ ख़ुद को कमतर बताते और शरारती। ले लो मुझे, मैं बेक़ीमत हूँ — पर मुफ़्त मिली चीज़ का सौदा बुरा नहीं। वो अपनी ही क़ीमत का मज़ाक़ बनाकर इनकार की चुनौती देते हैं।",
   "ur": "مان لیا کہ ‘غالب’ کچھ بھی نہیں — پر اگر مفت میں ہاتھ آئے، تو برا کیا ہے؟ آخری مقطع (تخلص والا شعر)، خالص غالب: ایک ساتھ خود کو کمتر بتاتے اور شرارتی۔ لے لو مجھے، میں بے قیمت ہوں — پر مفت ملی چیز کا سودا برا نہیں۔ وہ اپنی ہی قیمت کا مذاق بنا کر انکار کی چنوتی دیتے ہیں۔",
   "words": {
    "en": [
     [
      "muft",
      "free, at no cost"
     ],
     [
      "maqta",
      "the closing couplet, naming the poet"
     ]
    ],
    "hi": [
     [
      "मुफ़्त",
      "बिना दाम के"
     ],
     [
      "मक़्ता",
      "ग़ज़ल का आख़िरी शेर, जिसमें तख़ल्लुस हो"
     ]
    ],
    "ur": [
     [
      "مفت",
      "بغیر دام کے"
     ],
     [
      "مقطع",
      "غزل کا آخری شعر، جس میں تخلص ہو"
     ]
    ]
   }
  }
 ]
};

// Return the meaning for sher `n` (1-based) of a ghazal, or null if none is filed.
export function meaningFor(ghazalNo, n) {
  if (!ghazalNo || !n) return null;
  const g = MEANINGS[String(parseInt(ghazalNo, 10))];
  return (g && g[n - 1]) || null;
}
