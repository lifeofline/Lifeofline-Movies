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
 ],
 "224": [
  {
   "en": "A thousand desires, each so strong I could die for it — many were fulfilled, and yet far too few. The famous opening sets Ghalib's whole temper: a life of endless wanting, in which even a long tally of granted wishes leaves the heart unsatisfied.",
   "hi": "हज़ारों ख़्वाहिशें, हर एक ऐसी कि उस पर जान निकल जाए — बहुत-सी पूरी भी हुईं, फिर भी बहुत कम। ये मशहूर मतला ग़ालिब का पूरा मिज़ाज बाँध देता है: एक ऐसी ज़िंदगी जिसमें बेशुमार आरज़ूएँ हैं, और पूरी हुई ख़्वाहिशों की लंबी फ़ेहरिस्त भी दिल को सेर नहीं करती।",
   "ur": "ہزاروں خواہشیں، ہر ایک ایسی کہ اس پر جان نکل جائے — بہت سی پوری بھی ہوئیں، پھر بھی بہت کم۔ یہ مشہور مطلع غالب کا پورا مزاج باندھ دیتا ہے: ایک ایسی زندگی جس میں بے شمار آرزوئیں ہیں، اور پوری ہوئی خواہشوں کی لمبی فہرست بھی دل کو سیر نہیں کرتی۔",
   "words": {
    "en": [
     [
      "khwahish",
      "a desire, a wish"
     ],
     [
      "dam nikle",
      "the breath departs; to die"
     ],
     [
      "arman",
      "longing, yearning"
     ]
    ],
    "hi": [
     [
      "ख़्वाहिश",
      "आरज़ू, इच्छा"
     ],
     [
      "दम निकले",
      "जान निकल जाए; मर मिटना"
     ],
     [
      "अरमान",
      "हसरत, तमन्ना"
     ]
    ],
    "ur": [
     [
      "خواہش",
      "آرزو، چاہت"
     ],
     [
      "دم نکلے",
      "جان نکل جائے؛ مر مٹنا"
     ],
     [
      "ارمان",
      "حسرت، تمنا"
     ]
    ]
   }
  },
  {
   "en": "Why should my killer be afraid — no blame will stay on her neck for this: it is the blood that poured from my weeping eyes all my life, already shed, not a fresh murder. He excuses the beloved's cruelty with a grim wit: he was dying slowly anyway.",
   "hi": "मेरा क़ातिल डरे क्यों — इसका इल्ज़ाम उसकी गर्दन पर नहीं ठहरेगा: ये तो वो ख़ून है जो मेरी रोती आँख से उम्र भर यूँ ही बहता रहा, पहले ही बह चुका, कोई नया क़त्ल नहीं। शायर संगीन मज़ाह से महबूब के सितम को माफ़ कर देते हैं: वो तो यूँ भी धीरे-धीरे मर ही रहे थे।",
   "ur": "میرا قاتل ڈرے کیوں — اس کا الزام اس کی گردن پر نہیں ٹھہرے گا: یہ تو وہ خون ہے جو میری روتی آنکھ سے عمر بھر یوں ہی بہتا رہا، پہلے ہی بہہ چکا، کوئی نیا قتل نہیں۔ شاعر سنگین مزاح سے محبوب کے ستم کو معاف کر دیتے ہیں: وہ تو یوں بھی دھیرے دھیرے مر ہی رہے تھے۔",
   "words": {
    "en": [
     [
      "qatil",
      "the killer; here, the beloved"
     ],
     [
      "chashm-e-tar",
      "the weeping, moist eye"
     ],
     [
      "dam-ba-dam",
      "moment by moment, continually"
     ]
    ],
    "hi": [
     [
      "क़ातिल",
      "हत्यारा; यहाँ महबूब"
     ],
     [
      "चश्म-ए-तर",
      "रोती, भीगी आँख"
     ],
     [
      "दम-ब-दम",
      "पल-पल, लगातार"
     ]
    ],
    "ur": [
     [
      "قاتل",
      "ہلاک کرنے والا؛ یہاں محبوب"
     ],
     [
      "چشمِ تر",
      "روتی، بھیگی آنکھ"
     ],
     [
      "دم بہ دم",
      "پل پل، مسلسل"
     ]
    ]
   }
  },
  {
   "en": "We have long heard of Adam being turned out of Eden — but I left your lane far more disgraced than he ever was. To lose the beloved's street is set above the loss of paradise itself: the lover's exile is the greater, more shameful fall.",
   "hi": "आदम का जन्नत से निकलना तो हम बरसों से सुनते आए हैं — पर मैं तेरे कूचे से उससे कहीं ज़्यादा बेआबरू होकर निकला। महबूब की गली का छूटना ख़ुद जन्नत के छूटने से ऊपर रखा गया है: आशिक़ की जिलावतनी बड़ी है, और ज़्यादा रुसवा करने वाली।",
   "ur": "آدم کا جنت سے نکلنا تو ہم برسوں سے سنتے آئے ہیں — پر میں تیرے کوچے سے اس سے کہیں زیادہ بے آبرو ہو کر نکلا۔ محبوب کی گلی کا چھوٹنا خود جنت کے چھوٹنے سے اوپر رکھا گیا ہے: عاشق کی جلاوطنی بڑی ہے، اور زیادہ رسوا کرنے والی۔",
   "words": {
    "en": [
     [
      "khuld",
      "paradise, Eden"
     ],
     [
      "be-aabru",
      "disgraced, dishonoured"
     ],
     [
      "kucha",
      "a lane, a street"
     ]
    ],
    "hi": [
     [
      "ख़ुल्द",
      "जन्नत, स्वर्ग"
     ],
     [
      "बे-आबरू",
      "बेइज़्ज़त, रुसवा"
     ],
     [
      "कूचा",
      "गली, मोहल्ला"
     ]
    ],
    "ur": [
     [
      "خلد",
      "جنت، بہشت"
     ],
     [
      "بے آبرو",
      "بے عزت، رسوا"
     ],
     [
      "کوچہ",
      "گلی، محلہ"
     ]
    ]
   }
  },
  {
   "en": "The secret of your tall, proud stature would be out, cruel one, if the twists of that coiled, curling lock were ever undone. Her height and beauty are bound up with that piled-up tress; let it fall straight and the illusion of her grandeur unravels.",
   "hi": "ऐ ज़ालिम, तेरी ऊँची क़ामत का भरम खुल जाए, अगर इस पेच-ओ-ख़म वाली घुँघराली लट का बल कभी सीधा हो जाए। उसका क़द और हुस्न उसी उलझी ज़ुल्फ़ से बँधा है; वो सीधी हो जाए तो उसकी शान का सारा भरम खुल जाए।",
   "ur": "اے ظالم، تیری اونچی قامت کا بھرم کھل جائے، اگر اس پیچ و خم والی گھنگھریالی لٹ کا بل کبھی سیدھا ہو جائے۔ اس کا قد اور حُسن اسی الجھی زلف سے بندھا ہے؛ وہ سیدھی ہو جائے تو اس کی شان کا سارا بھرم کھل جائے۔",
   "words": {
    "en": [
     [
      "bharam",
      "illusion, pretence"
     ],
     [
      "qamat",
      "stature, height"
     ],
     [
      "turra-e-pur-pech-o-kham",
      "the coiled, twisting forelock"
     ]
    ],
    "hi": [
     [
      "भरम",
      "भ्रम, दिखावा"
     ],
     [
      "क़ामत",
      "क़द, डील-डौल"
     ],
     [
      "पेच-ओ-ख़म",
      "बल-खाना, उलझाव"
     ]
    ],
    "ur": [
     [
      "بھرم",
      "وہم، دکھاوا"
     ],
     [
      "قامت",
      "قد، ڈیل ڈول"
     ],
     [
      "پیچ و خم",
      "بل کھانا، الجھاؤ"
     ]
    ]
   }
  },
  {
   "en": "If anyone must have a letter written to her, let them have me write it — at dawn I set out from home, pen already tucked over my ear. He offers himself as her scribe, so eager for any nearness to her that he is up and ready at first light.",
   "hi": "अगर किसी को उसके नाम ख़त लिखवाना हो, तो हमसे लिखवाए — सुब्ह होते ही मैं कान पर क़लम रखकर घर से निकल पड़ा। शायर ख़ुद को उसका कातिब पेश करते हैं, उससे ज़रा-सी क़ुर्बत के इतने भूखे कि पौ फटते ही तैयार खड़े हैं।",
   "ur": "اگر کسی کو اس کے نام خط لکھوانا ہو، تو ہم سے لکھوائے — صبح ہوتے ہی میں کان پر قلم رکھ کر گھر سے نکل پڑا۔ شاعر خود کو اس کا کاتب پیش کرتے ہیں، اس سے ذرا سی قربت کے اتنے بھوکے کہ پو پھٹتے ہی تیار کھڑے ہیں۔",
   "words": {
    "en": [
     [
      "khat",
      "a letter"
     ],
     [
      "qalam",
      "a pen, a reed-pen"
     ]
    ],
    "hi": [
     [
      "ख़त",
      "पत्र, चिट्ठी"
     ],
     [
      "क़लम",
      "लेखनी"
     ]
    ],
    "ur": [
     [
      "خط",
      "چٹھی، مکتوب"
     ],
     [
      "قلم",
      "لکھنے کا آلہ"
     ]
    ]
   }
  },
  {
   "en": "In this age wine-drinking has become linked to my very name — so the time has come round again when a Jamshed's cup appears in the world. His own drinking is made legendary: he is the age's byword for the goblet, the way Jamshed once was.",
   "hi": "इस दौर में मय-नोशी मेरे ही नाम से मंसूब हो गई — सो वो ज़माना फिर आ गया जब दुनिया में जाम-ए-जम ज़ाहिर हो। शायर की अपनी शराबनोशी को दास्तानी बना दिया गया है: वो इस दौर में जाम का नाम हैं, जैसे कभी जमशेद था।",
   "ur": "اس دور میں مے نوشی میرے ہی نام سے منسوب ہو گئی — سو وہ زمانہ پھر آ گیا جب دنیا میں جامِ جم ظاہر ہو۔ شاعر کی اپنی شراب نوشی کو داستانی بنا دیا گیا ہے: وہ اس دور میں جام کا نام ہیں، جیسے کبھی جمشید تھا۔",
   "words": {
    "en": [
     [
      "bada-ashami",
      "wine-drinking"
     ],
     [
      "jaam-e-jam",
      "Jamshed's world-revealing cup"
     ]
    ],
    "hi": [
     [
      "बादा-आशामी",
      "मय-नोशी, शराब पीना"
     ],
     [
      "जाम-ए-जम",
      "जमशेद का जहाँ दिखाने वाला प्याला"
     ]
    ],
    "ur": [
     [
      "بادہ آشامی",
      "مے نوشی، شراب پینا"
     ],
     [
      "جامِ جم",
      "جمشید کا جہاں دکھانے والا پیالہ"
     ]
    ]
   }
  },
  {
   "en": "Those from whom I hoped for some sympathy for my brokenness turned out even more broken by the sword of cruelty than I am. There is no comfort to be had: everyone he turns to is as wounded as himself, or worse.",
   "hi": "जिनसे मैंने अपनी ख़स्तगी पर दाद पाने की उम्मीद की, वो ख़ुद मुझसे भी ज़्यादा सितम की तलवार के मारे निकले। कहीं तसल्ली नहीं: जिसकी तरफ़ भी वो मुड़ते हैं, वो उन्हीं जितना, बल्कि उनसे भी ज़्यादा ज़ख़्मी है।",
   "ur": "جن سے میں نے اپنی خستگی پر داد پانے کی امید کی، وہ خود مجھ سے بھی زیادہ ستم کی تلوار کے مارے نکلے۔ کہیں تسلی نہیں: جس کی طرف بھی وہ مڑتے ہیں، وہ انہی جتنا، بلکہ ان سے بھی زیادہ زخمی ہے۔",
   "words": {
    "en": [
     [
      "khastagi",
      "brokenness, woundedness"
     ],
     [
      "dad",
      "appreciation, sympathy, justice"
     ],
     [
      "tegh-e-sitam",
      "the sword of tyranny"
     ]
    ],
    "hi": [
     [
      "ख़स्तगी",
      "टूटन, ज़ख़्मी हाल"
     ],
     [
      "दाद",
      "सराहना, हमदर्दी, इंसाफ़"
     ],
     [
      "तेग़-ए-सितम",
      "सितम की तलवार"
     ]
    ],
    "ur": [
     [
      "خستگی",
      "ٹوٹن، زخمی حال"
     ],
     [
      "داد",
      "سراہنا، ہمدردی، انصاف"
     ],
     [
      "تیغِ ستم",
      "ظلم کی تلوار"
     ]
    ]
   }
  },
  {
   "en": "In love there is no difference between living and dying — I stay alive only by the sight of the very infidel for whom I would gladly die. Life and death collapse into one act: to behold the beloved is both to live and to perish.",
   "hi": "मोहब्बत में जीने और मरने में कोई फ़र्क़ नहीं — मैं तो उसी काफ़िर को देखकर जीता हूँ जिस पर जान देता हूँ। जीना और मरना एक ही बात हो जाते हैं: महबूब को देखना ही जीना भी है और मर मिटना भी।",
   "ur": "محبت میں جینے اور مرنے میں کوئی فرق نہیں — میں تو اسی کافر کو دیکھ کر جیتا ہوں جس پر جان دیتا ہوں۔ جینا اور مرنا ایک ہی بات ہو جاتے ہیں: محبوب کو دیکھنا ہی جینا بھی ہے اور مر مٹنا بھی۔",
   "words": {
    "en": [
     [
      "kafir",
      "infidel; a teasing name for the beloved"
     ],
     [
      "dam nikle",
      "to give up one's life"
     ]
    ],
    "hi": [
     [
      "काफ़िर",
      "बेदीन; यहाँ महबूब के लिए प्यार-भरा ताना"
     ],
     [
      "दम निकले",
      "जान देना"
     ]
    ],
    "ur": [
     [
      "کافر",
      "بے دین؛ یہاں محبوب کے لیے پیار بھرا طعنہ"
     ],
     [
      "دم نکلے",
      "جان دینا"
     ]
    ]
   }
  },
  {
   "en": "Where is the tavern door, Ghalib, and where the preacher — but this much I do know: yesterday he was going in just as I was coming out. The pious preacher is caught slipping into the very tavern he condemns; the maqta ends on a sly wink at hypocrisy.",
   "hi": "कहाँ मय-ख़ाने का दरवाज़ा, ग़ालिब, और कहाँ वाइज़ — पर इतना ज़रूर जानता हूँ कि कल वो अंदर जा रहा था जब मैं निकल रहा था। पारसा वाइज़ उसी मय-ख़ाने में घुसते पकड़ा गया जिसकी वो मज़म्मत करता है; मक़्ता रियाकारी पर एक शरारती आँख दबाकर ख़त्म होता है।",
   "ur": "کہاں مے خانے کا دروازہ، غالب، اور کہاں واعظ — پر اتنا ضرور جانتا ہوں کہ کل وہ اندر جا رہا تھا جب میں نکل رہا تھا۔ پارسا واعظ اسی مے خانے میں گھستے پکڑا گیا جس کی وہ مذمت کرتا ہے؛ مقطع ریاکاری پر ایک شرارتی آنکھ دبا کر ختم ہوتا ہے۔",
   "words": {
    "en": [
     [
      "mai-khana",
      "the tavern, the wine-house"
     ],
     [
      "vaiz",
      "the preacher, the sermoniser"
     ]
    ],
    "hi": [
     [
      "मय-ख़ाना",
      "मधुशाला, शराबख़ाना"
     ],
     [
      "वाइज़",
      "उपदेशक, नसीहत करने वाला"
     ]
    ],
    "ur": [
     [
      "مے خانہ",
      "شراب خانہ"
     ],
     [
      "واعظ",
      "نصیحت کرنے والا، خطیب"
     ]
    ]
   }
  }
 ],
 "203": [
  {
   "en": "No hope comes to fruition; no way out shows itself anywhere. The opening states a flat, total despair — not a storm of grief but a grey, settled hopelessness in which nothing moves and nothing promises relief.",
   "hi": "कोई उम्मीद पूरी होती नज़र नहीं आती; कोई सूरत, कोई राह दिखाई नहीं देती। मतला एक सपाट, मुकम्मल मायूसी कहता है — ग़म का तूफ़ान नहीं, बल्कि एक धुंधली, जमी हुई नाउम्मीदी जिसमें न कुछ हिलता है, न किसी राहत का वादा है।",
   "ur": "کوئی امید پوری ہوتی نظر نہیں آتی؛ کوئی صورت، کوئی راہ دکھائی نہیں دیتی۔ مطلع ایک سپاٹ، مکمل مایوسی کہتا ہے — غم کا طوفان نہیں، بلکہ ایک دھندلی، جمی ہوئی ناامیدی جس میں نہ کچھ ہلتا ہے، نہ کسی راحت کا وعدہ ہے۔",
   "words": {
    "en": [
     [
      "bar aana",
      "to be fulfilled, to come to fruit"
     ],
     [
      "surat",
      "a means, a way; also a face"
     ]
    ],
    "hi": [
     [
      "बर आना",
      "पूरा होना, फलना"
     ],
     [
      "सूरत",
      "तरीक़ा, राह; चेहरा भी"
     ]
    ],
    "ur": [
     [
      "بر آنا",
      "پورا ہونا، پھلنا"
     ],
     [
      "صورت",
      "طریقہ، راہ؛ چہرہ بھی"
     ]
    ]
   }
  },
  {
   "en": "The day of death is already fixed — then why won't sleep come all night long? If the end is appointed and certain, there is nothing to dread; yet he lies awake, and the restlessness of a doomed, waiting life is its own torment.",
   "hi": "मौत का दिन तो पहले से तय है — फिर रात भर नींद क्यों नहीं आती? जब अंजाम मुक़र्रर और यक़ीनी है, तो डरने को कुछ नहीं; फिर भी वो जागते रहते हैं, और एक मुक़र्रर मौत के इंतज़ार में बेचैन ज़िंदगी ख़ुद एक अज़ाब है।",
   "ur": "موت کا دن تو پہلے سے طے ہے — پھر رات بھر نیند کیوں نہیں آتی؟ جب انجام مقرر اور یقینی ہے، تو ڈرنے کو کچھ نہیں؛ پھر بھی وہ جاگتے رہتے ہیں، اور ایک مقرر موت کے انتظار میں بے چین زندگی خود ایک عذاب ہے۔",
   "words": {
    "en": [
     [
      "muayyan",
      "fixed, appointed"
     ]
    ],
    "hi": [
     [
      "मुअ'य्यन",
      "तय, निश्चित"
     ]
    ],
    "ur": [
     [
      "معین",
      "طے، مقرر"
     ]
    ]
   }
  },
  {
   "en": "Once the state of my heart would move me to laughter — now nothing makes me laugh at all. He marks how far he has fallen: he used to be able to smile even at his own sorrow, and that last small freedom is gone.",
   "hi": "पहले अपने दिल के हाल पर हँसी आ जाती थी — अब किसी बात पर नहीं आती। शायर नापते हैं कि वो कितना गिर चुके हैं: कभी वो अपने ही ग़म पर मुस्कुरा लेते थे, और अब वो आख़िरी छोटी-सी आज़ादी भी छिन गई।",
   "ur": "پہلے اپنے دل کے حال پر ہنسی آ جاتی تھی — اب کسی بات پر نہیں آتی۔ شاعر ناپتے ہیں کہ وہ کتنا گر چکے ہیں: کبھی وہ اپنے ہی غم پر مسکرا لیتے تھے، اور اب وہ آخری چھوٹی سی آزادی بھی چھن گئی۔",
   "words": {
    "en": [
     [
      "hal-e-dil",
      "the state of the heart"
     ]
    ],
    "hi": [
     [
      "हाल-ए-दिल",
      "दिल की हालत"
     ]
    ],
    "ur": [
     [
      "حالِ دل",
      "دل کی حالت"
     ]
    ]
   }
  },
  {
   "en": "I know well the reward of worship and piety — but my temperament simply won't turn that way. He doesn't deny religion's promise; he admits, with disarming honesty, that his own nature pulls him elsewhere, toward wine and love, not devotion.",
   "hi": "मैं इबादत और परहेज़गारी का सवाब ख़ूब जानता हूँ — पर तबीअत उधर जाती ही नहीं। वो मज़हब के वादे से इनकार नहीं करते; बड़ी सादगी से मान लेते हैं कि उनका अपना मिज़ाज कहीं और खींचता है — मय और इश्क़ की तरफ़, इबादत की तरफ़ नहीं।",
   "ur": "میں عبادت اور پرہیزگاری کا ثواب خوب جانتا ہوں — پر طبیعت ادھر جاتی ہی نہیں۔ وہ مذہب کے وعدے سے انکار نہیں کرتے؛ بڑی سادگی سے مان لیتے ہیں کہ ان کا اپنا مزاج کہیں اور کھینچتا ہے — مے اور عشق کی طرف، عبادت کی طرف نہیں۔",
   "words": {
    "en": [
     [
      "savab",
      "the reward of a pious act"
     ],
     [
      "taat-o-zohd",
      "obedience and abstinence, piety"
     ],
     [
      "tabiat",
      "temperament, disposition"
     ]
    ],
    "hi": [
     [
      "सवाब",
      "नेकी का फल, पुण्य"
     ],
     [
      "ताअत-ओ-ज़ोहद",
      "इबादत और परहेज़गारी"
     ],
     [
      "तबीअत",
      "मिज़ाज, स्वभाव"
     ]
    ],
    "ur": [
     [
      "ثواب",
      "نیکی کا پھل"
     ],
     [
      "طاعت و زہد",
      "عبادت اور پرہیزگاری"
     ],
     [
      "طبیعت",
      "مزاج، فطرت"
     ]
    ]
   }
  },
  {
   "en": "There is some such reason that I stay silent — otherwise it is not that I cannot speak. His silence is a choice, not an incapacity; he hints at a cause he will not name, and the restraint itself carries more weight than any outburst.",
   "hi": "कोई ऐसी ही बात है जिससे मैं चुप हूँ — वरना ये नहीं कि बात करनी नहीं आती। उनकी ख़ामोशी एक चुनाव है, कोई बेबसी नहीं; वो एक वजह की तरफ़ इशारा करते हैं जिसे बताएँगे नहीं, और ये ज़ब्त किसी भी शोर से ज़्यादा भारी है।",
   "ur": "کوئی ایسی ہی بات ہے جس سے میں چپ ہوں — ورنہ یہ نہیں کہ بات کرنی نہیں آتی۔ ان کی خاموشی ایک چناؤ ہے، کوئی بے بسی نہیں؛ وہ ایک وجہ کی طرف اشارہ کرتے ہیں جسے بتائیں گے نہیں، اور یہ ضبط کسی بھی شور سے زیادہ بھاری ہے۔",
   "words": {
    "en": [
     [
      "chup",
      "silent"
     ]
    ],
    "hi": [
     [
      "चुप",
      "ख़ामोश"
     ]
    ],
    "ur": [
     [
      "چپ",
      "خاموش"
     ]
    ]
   }
  },
  {
   "en": "Why should I not scream — they remember me only when my voice does not reach them. He is recalled only in his silence or absence; so to be heard at all, he must cry out. Love here is a bid simply to be registered as present.",
   "hi": "मैं क्यों न चीख़ूँ — वो मुझे तभी याद करते हैं जब मेरी आवाज़ उन तक नहीं पहुँचती। उन्हें सिर्फ़ उनकी ख़ामोशी या ग़ैर-मौजूदगी में याद किया जाता है; सो सुने जाने के लिए उन्हें चीख़ना पड़ता है। यहाँ इश्क़ महज़ ‘मौजूद हूँ’ कहलवाने की कोशिश है।",
   "ur": "میں کیوں نہ چیخوں — وہ مجھے تبھی یاد کرتے ہیں جب میری آواز ان تک نہیں پہنچتی۔ انہیں صرف ان کی خاموشی یا غیر موجودگی میں یاد کیا جاتا ہے؛ سو سنے جانے کے لیے انہیں چیخنا پڑتا ہے۔ یہاں عشق محض ‘موجود ہوں’ کہلوانے کی کوشش ہے۔",
   "words": {
    "en": [
     [
      "cheekhun",
      "I should scream"
     ],
     [
      "aavaz",
      "voice"
     ]
    ],
    "hi": [
     [
      "चीख़ूँ",
      "चिल्लाऊँ"
     ],
     [
      "आवाज़",
      "ध्वनि, पुकार"
     ]
    ],
    "ur": [
     [
      "چیخوں",
      "چلاؤں"
     ],
     [
      "آواز",
      "صدا، پکار"
     ]
    ]
   }
  },
  {
   "en": "If the scar on my heart cannot be seen, at least its scent should reach you, O healer. The wound is so deep it must give off a burnt smell even if it stays hidden; he begs the physician to detect by scent what the eye cannot find.",
   "hi": "अगर मेरे दिल का दाग़ नज़र नहीं आता, तो ऐ चारागर, कम-से-कम उसकी बू तो तुझ तक आनी चाहिए। ज़ख़्म इतना गहरा है कि छुपा रहकर भी जलने की बू देता है; वो हकीम से मिन्नत करते हैं कि जो आँख नहीं पाती, उसे ख़ुशबू से पहचान ले।",
   "ur": "اگر میرے دل کا داغ نظر نہیں آتا، تو اے چارہ گر، کم از کم اس کی بو تو تجھ تک آنی چاہیے۔ زخم اتنا گہرا ہے کہ چھپا رہ کر بھی جلنے کی بو دیتا ہے؛ وہ حکیم سے منت کرتے ہیں کہ جو آنکھ نہیں پاتی، اسے خوشبو سے پہچان لے۔",
   "words": {
    "en": [
     [
      "dagh-e-dil",
      "the scar, the burn-mark of the heart"
     ],
     [
      "chara-gar",
      "the healer, the remedy-maker"
     ]
    ],
    "hi": [
     [
      "दाग़-ए-दिल",
      "दिल का दाग़, जला हुआ निशान"
     ],
     [
      "चारा-गर",
      "इलाज करने वाला, हकीम"
     ]
    ],
    "ur": [
     [
      "داغِ دل",
      "دل کا داغ، جلا ہوا نشان"
     ],
     [
      "چارہ گر",
      "علاج کرنے والا، حکیم"
     ]
    ]
   }
  },
  {
   "en": "I am in such a place that even I get no news of myself. A verse of total self-loss: he has passed so far out of ordinary existence that his own self has become unreachable to him — a mystic's annihilation, stated as plain bewilderment.",
   "hi": "मैं वहाँ हूँ जहाँ से मुझे ख़ुद अपनी भी कोई ख़बर नहीं आती। ये शेर मुकम्मल ख़ुद-गुमी का है: वो मामूली हस्ती से इतनी दूर निकल गए हैं कि उनकी अपनी ज़ात ही उनकी पहुँच से बाहर हो गई — एक सूफ़ी की फ़ना, सीधी हैरानी की तरह कही गई।",
   "ur": "میں وہاں ہوں جہاں سے مجھے خود اپنی بھی کوئی خبر نہیں آتی۔ یہ شعر مکمل خود گمی کا ہے: وہ معمولی ہستی سے اتنی دور نکل گئے ہیں کہ ان کی اپنی ذات ہی ان کی پہنچ سے باہر ہو گئی — ایک صوفی کی فنا، سیدھی حیرانی کی طرح کہی گئی۔",
   "words": {
    "en": [
     [
      "khabar",
      "news, awareness"
     ]
    ],
    "hi": [
     [
      "ख़बर",
      "सुध, जानकारी"
     ]
    ],
    "ur": [
     [
      "خبر",
      "سدھ، آگاہی"
     ]
    ]
   }
  },
  {
   "en": "I am dying in the longing to die — death comes, and yet does not come. The one release he craves keeps hovering without arriving; even death withholds itself, and the longing for it becomes a fresh, crueller torment than life.",
   "hi": "मैं मरने की आरज़ू में मर रहा हूँ — मौत आती है, और फिर भी नहीं आती। जिस इकलौती रिहाई की उन्हें तलब है वो पास आकर भी नहीं आती; मौत तक ख़ुद को रोके रखती है, और उसकी आरज़ू ज़िंदगी से भी ज़्यादा सख़्त अज़ाब बन जाती है।",
   "ur": "میں مرنے کی آرزو میں مر رہا ہوں — موت آتی ہے، اور پھر بھی نہیں آتی۔ جس اکلوتی رہائی کی انہیں طلب ہے وہ پاس آ کر بھی نہیں آتی؛ موت تک خود کو روکے رکھتی ہے، اور اس کی آرزو زندگی سے بھی زیادہ سخت عذاب بن جاتی ہے۔",
   "words": {
    "en": [
     [
      "aarzu",
      "longing, yearning"
     ]
    ],
    "hi": [
     [
      "आरज़ू",
      "तमन्ना, चाह"
     ]
    ],
    "ur": [
     [
      "آرزو",
      "تمنا، چاہ"
     ]
    ]
   }
  },
  {
   "en": "With what face will you go to the Kaaba, Ghalib — though shame, of course, you have none. The maqta turns the mockery on himself: a lifetime of wine and waywardness leaves him no face to carry to the holy house — yet he is too shameless to be stopped by that.",
   "hi": "किस मुँह से का'बे जाओगे, ग़ालिब — हालाँकि शर्म तो तुम्हें आती ही नहीं। मक़्ता तंज़ ख़ुद पर मोड़ देता है: उम्र भर की मय और आवारगी के बाद हरम तक ले जाने को कोई मुँह नहीं बचा — पर वो इतने बेशर्म हैं कि इससे रुकने वाले नहीं।",
   "ur": "کس منہ سے کعبے جاؤ گے، غالب — حالانکہ شرم تو تمہیں آتی ہی نہیں۔ مقطع طنز خود پر موڑ دیتا ہے: عمر بھر کی مے اور آوارگی کے بعد حرم تک لے جانے کو کوئی منہ نہیں بچا — پر وہ اتنے بے شرم ہیں کہ اس سے رکنے والے نہیں۔",
   "words": {
    "en": [
     [
      "kaba",
      "the Kaaba, the holy house at Mecca"
     ],
     [
      "sharm",
      "shame, modesty"
     ]
    ],
    "hi": [
     [
      "का'बा",
      "मक्का का पवित्र घर"
     ],
     [
      "शर्म",
      "लाज, हया"
     ]
    ],
    "ur": [
     [
      "کعبہ",
      "مکہ کا مقدس گھر"
     ],
     [
      "شرم",
      "لاج، حیا"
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
