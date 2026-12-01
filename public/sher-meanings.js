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
 "1": [
  {
   "en": "Don't keep digging to make me speak my grievances against you — beware my heart, for a fire lies buried in it. Press him to complain and the suppressed fire will blaze out; better she not stir what he is holding down.",
   "hi": "अपने शिकवे की बातें खोद-खोदकर मुझसे मत पुछवाओ — मेरे दिल से डरो, कि उसमें एक आग दबी है। अगर वो शिकायत कहने लगे तो दबी हुई आग भड़क उठेगी; बेहतर है वो इसे न छेड़े।",
   "ur": "اپنے شکوے کی باتیں کھود کھود کر مجھ سے مت پچھواؤ — میرے دل سے ڈرو، کہ اس میں ایک آگ دبی ہے۔ اگر وہ شکایت کہنے لگے تو دبی ہوئی آگ بھڑک اٹھے گی؛ بہتر ہے وہ اسے نہ چھیڑے۔",
   "words": {
    "en": [
     [
      "shikva",
      "complaint, grievance"
     ],
     [
      "hazar karo",
      "beware, be on guard"
     ]
    ],
    "hi": [
     [
      "शिकवा",
      "शिकायत, गिला"
     ],
     [
      "हज़र करो",
      "सावधान रहो, बचो"
     ]
    ],
    "ur": [
     [
      "شکوہ",
      "شکایت، گلہ"
     ],
     [
      "حذر کرو",
      "خبردار رہو، بچو"
     ]
    ]
   }
  },
  {
   "en": "O heart, even this pain and sorrow is a thing to be seized as a prize — for in the end it is neither the great weeping of dawn nor the sigh of midnight. Grief itself is a gain to the lover; so value even this lesser ache, since the grander laments are gone.",
   "hi": "ऐ दिल, ये दर्द-ओ-ग़म भी तो एक ग़नीमत है — कि आख़िर ये न सहर का बड़ा गिर्या है, न आधी रात की आह। आशिक़ के लिए ग़म ख़ुद एक कमाई है; सो इस छोटी तकलीफ़ को भी क़ीमती समझो, जब बड़े नाले जा चुके।",
   "ur": "اے دل، یہ درد و غم بھی تو ایک غنیمت ہے — کہ آخر یہ نہ سحر کا بڑا گریہ ہے، نہ آدھی رات کی آہ۔ عاشق کے لیے غم خود ایک کمائی ہے؛ سو اس چھوٹی تکلیف کو بھی قیمتی سمجھو، جب بڑے نالے جا چکے۔",
   "words": {
    "en": [
     [
      "mughtanim",
      "a prize, booty worth seizing"
     ],
     [
      "girya-e-sahari",
      "the weeping of dawn"
     ],
     [
      "aah-e-nim-shabi",
      "the midnight sigh"
     ]
    ],
    "hi": [
     [
      "मुग़्तनिम",
      "ग़नीमत, पा लेने लायक़"
     ],
     [
      "गिर्या-ए-सहरी",
      "सहर का रोना"
     ],
     [
      "आह-ए-नीम-शबी",
      "आधी रात की आह"
     ]
    ],
    "ur": [
     [
      "مغتنم",
      "غنیمت، پا لینے لائق"
     ],
     [
      "گریۂ سحری",
      "سحر کا رونا"
     ],
     [
      "آہِ نیم شبی",
      "آدھی رات کی آہ"
     ]
    ]
   }
  },
  {
   "en": "To look down on the flaws of beggars is the very height of ill-breeding — for even a dry thorn claims kinship with the garden. A plea for humility: despise no one's lowliness, since the humblest dry thorn belongs to the same garden as the rose.",
   "hi": "फ़क़ीरों के ऐब पर हक़ारत की नज़र डालना बे-अदबी की इंतिहा है — कि सूखा काँटा भी चमन से रिश्तेदारी का दावा रखता है। इंकिसारी की दावत: किसी की कमतरी को हक़ीर मत जानो, क्योंकि अदना-सा सूखा काँटा भी उसी बाग़ का है जिसका गुल।",
   "ur": "فقیروں کے عیب پر حقارت کی نظر ڈالنا بے ادبی کی انتہا ہے — کہ سوکھا کانٹا بھی چمن سے رشتہ داری کا دعویٰ رکھتا ہے۔ انکساری کی دعوت: کسی کی کمتری کو حقیر مت جانو، کیونکہ ادنیٰ سا سوکھا کانٹا بھی اسی باغ کا ہے جس کا گل۔",
   "words": {
    "en": [
     [
      "naqs",
      "flaw, defect"
     ],
     [
      "gadayan",
      "beggars, the destitute"
     ],
     [
      "be-adabi",
      "rudeness, disrespect"
     ],
     [
      "khar-e-khushk",
      "a dry thorn"
     ],
     [
      "chaman-nasbi",
      "kinship with the garden"
     ]
    ],
    "hi": [
     [
      "नक़्स",
      "ऐब, कमी"
     ],
     [
      "गदायाँ",
      "फ़क़ीर, भिखारी"
     ],
     [
      "बे-अदबी",
      "गुस्ताख़ी"
     ],
     [
      "ख़ार-ए-ख़ुश्क",
      "सूखा काँटा"
     ],
     [
      "चमन-नसबी",
      "चमन से रिश्ता"
     ]
    ],
    "ur": [
     [
      "نقص",
      "عیب، کمی"
     ],
     [
      "گدایاں",
      "فقیر، بھکاری"
     ],
     [
      "بے ادبی",
      "گستاخی"
     ],
     [
      "خارِ خشک",
      "سوکھا کانٹا"
     ],
     [
      "چمن نسبی",
      "چمن سے رشتہ"
     ]
    ]
   }
  },
  {
   "en": "Union only made the greedy heart's craving greater — like the foam on the wine-cup's lip, which is the very ferment of thirst. Getting the beloved did not quench desire but inflamed it; the froth at the rim is thirst boiling over, not satisfied.",
   "hi": "विसाल से हरीस दिल का शौक़ और बढ़ गया — जैसे क़दह के लब पर शराब का झाग, जो तिश्ना-लबी का ही जोश है। महबूब को पाकर आरज़ू बुझी नहीं बल्कि और भड़की; प्याले के किनारे का झाग प्यास का उबाल है, सेरी नहीं।",
   "ur": "وصال سے حریص دل کا شوق اور بڑھ گیا — جیسے قدح کے لب پر شراب کا جھاگ، جو تشنہ لبی کا ہی جوش ہے۔ محبوب کو پا کر آرزو بجھی نہیں بلکہ اور بھڑکی؛ پیالے کے کنارے کا جھاگ پیاس کا ابال ہے، سیری نہیں۔",
   "words": {
    "en": [
     [
      "visal",
      "union"
     ],
     [
      "haris",
      "greedy, covetous"
     ],
     [
      "kaf-e-bada",
      "the foam of the wine"
     ],
     [
      "tishna-labi",
      "thirst, parched-lippedness"
     ]
    ],
    "hi": [
     [
      "विसाल",
      "मिलन"
     ],
     [
      "हरीस",
      "लालची"
     ],
     [
      "कफ़-ए-बादा",
      "शराब का झाग"
     ],
     [
      "तिश्ना-लबी",
      "प्यास"
     ]
    ],
    "ur": [
     [
      "وصال",
      "ملن"
     ],
     [
      "حریص",
      "لالچی"
     ],
     [
      "کفِ بادہ",
      "شراب کا جھاگ"
     ],
     [
      "تشنہ لبی",
      "پیاس"
     ]
    ]
   }
  },
  {
   "en": "Happy is the heart that is wholly a spell of unknowing — for madness, despair and grief are the daily bread of anyone who keeps wanting. To desire at all is to be fed on frenzy, hopelessness and sorrow; blessed instead is the heart lost in oblivion, past all wanting.",
   "hi": "ख़ुश-नसीब है वो दिल जो सरापा बे-ख़बरी का तिलिस्म हो — क्योंकि जुनून, नाउम्मीदी और ग़म उसी का रिज़्क़ हैं जो मुद्दआ माँगता रहे। कुछ भी चाहना जुनून, यास और अलम खाना है; सो बरकत उस दिल में है जो बे-ख़बरी में गुम, हर तलब से परे हो।",
   "ur": "خوش نصیب ہے وہ دل جو سراپا بے خبری کا طلسم ہو — کیونکہ جنون، ناامیدی اور غم اسی کا رزق ہیں جو مدعا مانگتا رہے۔ کچھ بھی چاہنا جنون، یاس اور الم کھانا ہے؛ سو برکت اس دل میں ہے جو بے خبری میں گم، ہر طلب سے پرے ہو۔",
   "words": {
    "en": [
     [
      "khusha",
      "happy is, blessed is"
     ],
     [
      "tilism-e-be-khabari",
      "the spell of oblivion/unknowing"
     ],
     [
      "rizq",
      "sustenance, daily bread"
     ],
     [
      "muddaa-talabi",
      "the seeking of one's desire"
     ]
    ],
    "hi": [
     [
      "ख़ुशा",
      "ख़ुश-नसीब है"
     ],
     [
      "तिलिस्म-ए-बे-ख़बरी",
      "बे-ख़बरी का जादू"
     ],
     [
      "रिज़्क़",
      "रोज़ी, ख़ुराक"
     ],
     [
      "मुद्दआ-तलबी",
      "अपनी मुराद माँगना"
     ]
    ],
    "ur": [
     [
      "خوشا",
      "خوش نصیب ہے"
     ],
     [
      "طلسمِ بے خبری",
      "بے خبری کا جادو"
     ],
     [
      "رزق",
      "روزی، خوراک"
     ],
     [
      "مدعا طلبی",
      "اپنی مراد مانگنا"
     ]
    ]
   }
  },
  {
   "en": "Whose spectacle-gathering has been overturned in the garden, that every jasmine petal lies like a shard of fine Aleppo glass? A hard, dazzling image: the scattered white petals look like splinters of glittering broken glass, as if some brilliant assembly had been shattered across the garden.",
   "hi": "चमन में किसकी तमाशा-महफ़िल उलट गई, कि समन का हर पत्ता हलब के शीशे का टुकड़ा लगता है? एक मुश्किल, चमकदार तस्वीर: बिखरे सफ़ेद फूल टूटे चमकते शीशे की किरचों जैसे लगते हैं, गोया कोई रौशन बज़्म सारे बाग़ में बिखर गई हो।",
   "ur": "چمن میں کس کی تماشا محفل الٹ گئی، کہ سمن کا ہر پتہ حلب کے شیشے کا ٹکڑا لگتا ہے؟ ایک مشکل، چمکدار تصویر: بکھرے سفید پھول ٹوٹے چمکتے شیشے کی کرچوں جیسے لگتے ہیں، گویا کوئی روشن بزم سارے باغ میں بکھر گئی ہو۔",
   "words": {
    "en": [
     [
      "barham",
      "disrupted, overturned"
     ],
     [
      "bazm-e-tamasha",
      "the assembly of spectacle"
     ],
     [
      "barg-e-saman",
      "a jasmine petal"
     ],
     [
      "shisha-reza-e-halbi",
      "shards of Aleppo (fine) glass"
     ]
    ],
    "hi": [
     [
      "बरहम",
      "उलटी-पुलटी, बिखरी"
     ],
     [
      "बज़्म-ए-तमाशा",
      "तमाशे की महफ़िल"
     ],
     [
      "बर्ग-ए-समन",
      "चमेली का पत्ता/फूल"
     ],
     [
      "शीशा रेज़ा-ए-हलबी",
      "हलब के शीशे की किरचें"
     ]
    ],
    "ur": [
     [
      "برہم",
      "الٹی پلٹی، بکھری"
     ],
     [
      "بزمِ تماشا",
      "تماشے کی محفل"
     ],
     [
      "برگِ سمن",
      "چنبیلی کا پتہ/پھول"
     ],
     [
      "شیشہ ریزۂ حلبی",
      "حلب کے شیشے کی کرچیں"
     ]
    ]
   }
  },
  {
   "en": "Leader of the outward and the inward, lord of form and of meaning — Ali, the friend of God, 'Asadullah' (Lion of God), successor of the Prophet. The ghazal closes as a manqabat (verse in praise) of Hazrat Ali; note that 'Asadullah' is also Ghalib's own given name, so the praise quietly touches his own.",
   "hi": "ज़ाहिर-ओ-बातिन के इमाम, सूरत-ओ-मअनी के अमीर — अली, वली-उल्लाह, ‘असदुल्लाह’ (ख़ुदा का शेर), नबी के जानशीन। ग़ज़ल एक मनक़बत (हज़रत अली की मदह) पर ख़त्म होती है; ग़ौर करें कि ‘असदुल्लाह’ ख़ुद ग़ालिब का नाम भी है, सो तारीफ़ चुपके से उनके अपने नाम को भी छूती है।",
   "ur": "ظاہر و باطن کے امام، صورت و معنی کے امیر — علی، ولی اللہ، ‘اسد اللہ’ (خدا کا شیر)، نبی کے جانشین۔ غزل ایک منقبت (حضرت علی کی مدح) پر ختم ہوتی ہے؛ غور کریں کہ ‘اسد اللہ’ خود غالب کا نام بھی ہے، سو تعریف چپکے سے ان کے اپنے نام کو بھی چھوتی ہے۔",
   "words": {
    "en": [
     [
      "imam-e-zahir-o-batin",
      "leader of the outward and the inward"
     ],
     [
      "vali",
      "friend of God, saint"
     ],
     [
      "janashin-e-nabi",
      "successor of the Prophet"
     ]
    ],
    "hi": [
     [
      "इमाम-ए-ज़ाहिर-ओ-बातिन",
      "प्रकट और गुप्त का इमाम"
     ],
     [
      "वली",
      "ख़ुदा का दोस्त, संत"
     ],
     [
      "जानशीन-ए-नबी",
      "नबी के उत्तराधिकारी"
     ]
    ],
    "ur": [
     [
      "امامِ ظاہر و باطن",
      "ظاہر و باطن کے پیشوا"
     ],
     [
      "ولی",
      "خدا کا دوست، ولی"
     ],
     [
      "جانشینِ نبی",
      "نبی کے جانشین"
     ]
    ]
   }
  }
 ],
 "2": [
  {
   "en": "I could not do justice to the duty of praising her coquetry — were it but one grace of hers, I would call it my own death. Each coquettish gesture is so overwhelming it would kill him; he cannot even begin to praise a single one.",
   "hi": "मैं उसके नाज़ की मद्ह के फ़र्ज़ से बाहर न आ सका — उसकी एक भी अदा हो तो उसे मैं अपनी मौत कहूँ। उसका हर नख़रा इतना क़ातिल है कि जान ले ले; वो एक अदा की तारीफ़ का हक़ भी अदा नहीं कर पाते।",
   "ur": "میں اس کے ناز کی مدح کے فرض سے باہر نہ آ سکا — اس کی ایک بھی ادا ہو تو اسے میں اپنی موت کہوں۔ اس کا ہر نخرہ اتنا قاتل ہے کہ جان لے لے؛ وہ ایک ادا کی تعریف کا حق بھی ادا نہیں کر پاتے۔",
   "words": {
    "en": [
     [
      "madh-e-naz",
      "the praise of her coquetry"
     ],
     [
      "qaza",
      "death, appointed fate"
     ]
    ],
    "hi": [
     [
      "मद्ह-ए-नाज़",
      "नाज़-नख़रे की तारीफ़"
     ],
     [
      "क़ज़ा",
      "मौत, मुक़र्रर अंजाम"
     ]
    ],
    "ur": [
     [
      "مدحِ ناز",
      "ناز و ادا کی تعریف"
     ],
     [
      "قضا",
      "موت، مقرر انجام"
     ]
    ]
   }
  },
  {
   "en": "Each open strand of her tress is like an eye turned toward the heart — shall I call every hair of her curl a kohl-dark glance? Her locks are so bewitching that each hair seems a watching eye, armed and darkened like a glance lined with surma.",
   "hi": "उसकी हर खुली लट दिल की ओर ताकती आँख जैसी है — क्या उसके हर बाल को सुरमा-सी निगाह कहूँ? उसकी ज़ुल्फ़ इतनी जादू-भरी है कि हर बाल एक देखती आँख लगता है, सुरमा लगी निगाह की तरह सजी और क़ातिल।",
   "ur": "اس کی ہر کھلی لٹ دل کی اور تاکتی آنکھ جیسی ہے — کیا اس کے ہر بال کو سرمہ سی نگاہ کہوں؟ اس کی زلف اتنی جادو بھری ہے کہ ہر بال ایک دیکھتی آنکھ لگتا ہے، سرمہ لگی نگاہ کی طرح سجی اور قاتل۔",
   "words": {
    "en": [
     [
      "chashm-ha-e-kushada",
      "wide-open eyes"
     ],
     [
      "tar-e-zulf",
      "a strand of the tress"
     ],
     [
      "nigah-e-surma-sa",
      "a kohl-dark glance"
     ]
    ],
    "hi": [
     [
      "चश्म-हा-ए-कुशादा",
      "खुली हुई आँखें"
     ],
     [
      "तार-ए-ज़ुल्फ़",
      "लट का बाल"
     ],
     [
      "निगह-ए-सुर्मा-सा",
      "सुरमा जैसी निगाह"
     ]
    ],
    "ur": [
     [
      "چشم ہائے کشادہ",
      "کھلی ہوئی آنکھیں"
     ],
     [
      "تارِ زلف",
      "لٹ کا بال"
     ],
     [
      "نگہِ سرمہ سا",
      "سرمہ جیسی نگاہ"
     ]
    ]
   }
  },
  {
   "en": "I, with a hundred thousand liver-rending cries — and you, with such a refusal to listen that what can I even say? He pours out countless anguished laments; she answers with so total a deafness that words fail him.",
   "hi": "मैं और लाखों जिगर चीरती फ़रियादें — और तू, और वो न सुनना कि क्या कहूँ। वो बेशुमार दर्द-भरे नाले करते हैं; वो ऐसी मुकम्मल बेरुख़ी से नहीं सुनती कि अलफ़ाज़ चुक जाते हैं।",
   "ur": "میں اور لاکھوں جگر چیرتی فریادیں — اور تو، اور وہ نہ سننا کہ کیا کہوں۔ وہ بے شمار درد بھرے نالے کرتے ہیں؛ وہ ایسی مکمل بے رخی سے نہیں سنتی کہ الفاظ چک جاتے ہیں۔",
   "words": {
    "en": [
     [
      "nava-e-jigar-kharash",
      "a liver-rending cry or song"
     ],
     [
      "na-shunidan",
      "not-listening, deafness"
     ]
    ],
    "hi": [
     [
      "नवा-ए-जिगर-ख़राश",
      "जिगर चीरती पुकार"
     ],
     [
      "न-शुनीदन",
      "न सुनना, बहरापन"
     ]
    ],
    "ur": [
     [
      "نوائے جگر خراش",
      "جگر چیرتی پکار"
     ],
     [
      "نہ شنیدن",
      "نہ سننا، بہرا پن"
     ]
    ]
   }
  },
  {
   "en": "Cruel one, do not wish me shamed by my own suspicion of you — alas, God forbid that I should ever call you faithless. He is mortified even by the suspicion that crosses his mind; he recoils from the very thought of naming her unfaithful.",
   "hi": "ज़ालिम, अपने गुमान से मुझे शर्मिंदा न चाह — हाय, ख़ुदा न करे कि मैं तुझे बेवफ़ा कहूँ। वो अपने ही शक से शर्मसार हैं; तुझे बेवफ़ा कहने का ख़याल तक उन्हें गवारा नहीं।",
   "ur": "ظالم، اپنے گمان سے مجھے شرمندہ نہ چاہ — ہائے، خدا نہ کرے کہ میں تجھے بے وفا کہوں۔ وہ اپنے ہی شک سے شرمسار ہیں؛ تجھے بے وفا کہنے کا خیال تک انہیں گوارا نہیں۔",
   "words": {
    "en": [
     [
      "munfail",
      "ashamed, abashed"
     ],
     [
      "khuda-na-karda",
      "God forbid"
     ],
     [
      "bevafa",
      "faithless"
     ]
    ],
    "hi": [
     [
      "मुन्फ़'इल",
      "शर्मिंदा, लज्जित"
     ],
     [
      "ख़ुदा-न-कर्दा",
      "ख़ुदा न करे"
     ],
     [
      "बेवफ़ा",
      "बेवफ़ा, विश्वासघाती"
     ]
    ],
    "ur": [
     [
      "منفعل",
      "شرمندہ، خجل"
     ],
     [
      "خدا نہ کردہ",
      "خدا نہ کرے"
     ],
     [
      "بے وفا",
      "بے وفا"
     ]
    ]
   }
  },
  {
   "en": "Shall I call it a tear, or a sigh riding the wind? It came so utterly unbridled that I cannot say what it was. The outburst of grief broke loose like a horse with snapped reins — too wild to be named either tear or sigh.",
   "hi": "इसे आँसू कहूँ या हवा पर सवार आह कहूँ? ऐसा बेलगाम आया कि क्या कहूँ। ग़म का ये फूटना टूटी बाग वाले घोड़े-सा बेक़ाबू था — न आँसू कहा जाए न आह, इतना बेलगाम।",
   "ur": "اسے آنسو کہوں یا ہوا پر سوار آہ کہوں؟ ایسا بے لگام آیا کہ کیا کہوں۔ غم کا یہ پھوٹنا ٹوٹی باگ والے گھوڑے سا بے قابو تھا — نہ آنسو کہا جائے نہ آہ، اتنا بے لگام۔",
   "words": {
    "en": [
     [
      "savar-e-hava",
      "a rider of the wind"
     ],
     [
      "inan-gusikhta",
      "with reins snapped, unbridled"
     ]
    ],
    "hi": [
     [
      "सवार-ए-हवा",
      "हवा पर सवार"
     ],
     [
      "इनाँ-गुसीख़्ता",
      "बाग टूटी, बेलगाम"
     ]
    ],
    "ur": [
     [
      "سوارِ ہوا",
      "ہوا پر سوار"
     ],
     [
      "عناں گسیختہ",
      "باگ ٹوٹی، بے لگام"
     ]
    ]
   }
  },
  {
   "en": "So exalted is the fortune of a desireless heart's sorrow that I would call a bright star merely the burn-mark left by the shadow of the Huma's wing. A very dense early verse: the sorrow of a heart that wants nothing is so royal that even a star seems only a faint trace of the fortune-bird's passing shade. (The Huma's shadow was said to confer kingship.)",
   "hi": "बे-मुद्दआ दिल के ग़म का इक़बाल इतना बुलंद है कि मैं किसी रौशन सितारे को बस हुमा के बाल-ए-साया का दाग़ कहूँ। एक बेहद घना शुरुआती शेर: जो दिल कुछ नहीं माँगता उसका ग़म इतना शाही है कि सितारा भी हुमा के गुज़रते साये का महीन निशान-भर लगे। (कहते हैं हुमा का साया बादशाहत देता है।)",
   "ur": "بے مدعا دل کے غم کا اقبال اتنا بلند ہے کہ میں کسی روشن ستارے کو بس ہما کے بالِ سایہ کا داغ کہوں۔ ایک نہایت گھنا ابتدائی شعر: جو دل کچھ نہیں مانگتا اس کا غم اتنا شاہی ہے کہ ستارہ بھی ہما کے گزرتے سائے کا باریک نشان بھر لگے۔ (کہتے ہیں ہما کا سایہ بادشاہت دیتا ہے۔)",
   "words": {
    "en": [
     [
      "kulfat",
      "sorrow, distress"
     ],
     [
      "be-muddaa",
      "without desire"
     ],
     [
      "akhtar",
      "a star"
     ],
     [
      "huma",
      "the fabled bird whose shadow bestows kingship"
     ]
    ],
    "hi": [
     [
      "कुल्फ़त",
      "रंज, ग़म"
     ],
     [
      "बे-मुद्दआ",
      "बिना किसी चाह के"
     ],
     [
      "अख़्तर",
      "सितारा"
     ],
     [
      "हुमा",
      "वो अफ़सानवी पक्षी जिसका साया बादशाहत दे"
     ]
    ],
    "ur": [
     [
      "کلفت",
      "رنج، غم"
     ],
     [
      "بے مدعا",
      "بغیر کسی چاہ کے"
     ],
     [
      "اختر",
      "ستارہ"
     ],
     [
      "ہما",
      "وہ افسانوی پرندہ جس کا سایہ بادشاہت دے"
     ]
    ]
   }
  },
  {
   "en": "The theme of union never came to my hand — so now shall I call it a wing-clipped bird the colour of henna? Union stayed forever out of reach; he likens the lost theme to a henna-hued bird with clipped wings — bright but unable to fly, like henna's colour that fades on the hand.",
   "hi": "वस्ल का मज़मून हाथ ही न आया — तो अब उसे रंग-ए-हिना का पर-कटा परिंदा कहूँ? मिलन सदा दूर रहा; वो इस खोए मज़मून को मेहंदी-रंग के कटे-पंख परिंदे से मिलाते हैं — ख़ूबसूरत पर उड़ने से क़ासिर, जैसे हाथ पर मेहंदी का रंग फीका पड़ जाए।",
   "ur": "وصل کا مضمون ہاتھ ہی نہ آیا — تو اب اسے رنگِ حنا کا پر کٹا پرندہ کہوں؟ ملن سدا دور رہا؛ وہ اس کھوئے مضمون کو مہندی رنگ کے کٹے پنکھ پرندے سے ملاتے ہیں — خوبصورت پر اڑنے سے قاصر، جیسے ہاتھ پر مہندی کا رنگ پھیکا پڑ جائے۔",
   "words": {
    "en": [
     [
      "mazmun-e-vasl",
      "the theme of union"
     ],
     [
      "tair-e-par-burida",
      "a bird with clipped wings"
     ],
     [
      "rang-e-hina",
      "the colour of henna"
     ]
    ],
    "hi": [
     [
      "मज़मून-ए-वस्ल",
      "मिलन का मज़मून"
     ],
     [
      "ताइर-ए-पर-बुरीदा",
      "कटे पंख वाला परिंदा"
     ],
     [
      "रंग-ए-हिना",
      "मेहंदी का रंग"
     ]
    ],
    "ur": [
     [
      "مضمونِ وصل",
      "ملن کا مضمون"
     ],
     [
      "طائرِ پر بریدہ",
      "کٹے پنکھ والا پرندہ"
     ],
     [
      "رنگِ حنا",
      "مہندی کا رنگ"
     ]
    ]
   }
  },
  {
   "en": "To steal away a heart bent on cruelty is impossible — shall I call them eyelashes, or the watermark on the sword of death? Her lashes are so lethal he cannot tell whether they are eyelashes or the tempered gleam on the blade of fate.",
   "hi": "सितम पर आमादा दिल को चुरा लेना मुहाल है — उन्हें मिज़्गाँ कहूँ या क़ज़ा की तलवार का जौहर कहूँ? उसकी पलकें इतनी क़ातिल हैं कि तय नहीं होता पलकें हैं या मौत की तलवार की आबदार धार।",
   "ur": "ستم پر آمادہ دل کو چرا لینا محال ہے — انہیں مژگاں کہوں یا قضا کی تلوار کا جوہر کہوں؟ اس کی پلکیں اتنی قاتل ہیں کہ طے نہیں ہوتا پلکیں ہیں یا موت کی تلوار کی آبدار دھار۔",
   "words": {
    "en": [
     [
      "duzdidan",
      "stealing, carrying off"
     ],
     [
      "sitam-aamada",
      "ready for cruelty"
     ],
     [
      "mizhgan",
      "eyelashes"
     ],
     [
      "jauhar-e-tegh",
      "the watermark/temper of a blade"
     ]
    ],
    "hi": [
     [
      "दुज़्दीदन",
      "चुराना"
     ],
     [
      "सितम-आमादा",
      "सितम पर आमादा"
     ],
     [
      "मिज़्गाँ",
      "पलकें"
     ],
     [
      "जौहर-ए-तेग़",
      "तलवार की आबदार धार"
     ]
    ],
    "ur": [
     [
      "دزدیدن",
      "چرانا"
     ],
     [
      "ستم آمادہ",
      "ستم پر آمادہ"
     ],
     [
      "مژگاں",
      "پلکیں"
     ],
     [
      "جوہرِ تیغ",
      "تلوار کی آبدار دھار"
     ]
    ]
   }
  },
  {
   "en": "It is the style-creating subtlety of my nature's wit — shall I call the mirror of thought a maker of speaking parrots? Boasting quietly of his own originality: his inventive genius makes the mirror of imagination speak, as a mirror is used to teach a parrot to talk.",
   "hi": "ये मेरी तबीअत की नुक्ता-सराई का तर्ज़-आफ़रीन कमाल है — क्या आईना-ए-ख़याल को तूती-नुमा कहूँ? वो चुपके से अपनी नुदरत पर नाज़ करते हैं: उनकी ईजाद-भरी तबीअत ख़याल के आईने को बुलवा देती है, जैसे आईने से तोते को बोलना सिखाया जाता है।",
   "ur": "یہ میری طبیعت کی نکتہ سرائی کا طرز آفریں کمال ہے — کیا آئینۂ خیال کو طوطی نما کہوں؟ وہ چپکے سے اپنی ندرت پر ناز کرتے ہیں: ان کی ایجاد بھری طبیعت خیال کے آئینے کو بلوا دیتی ہے، جیسے آئینے سے طوطے کو بولنا سکھایا جاتا ہے۔",
   "words": {
    "en": [
     [
      "tarz-afrin",
      "style-creating, innovating"
     ],
     [
      "nukta-sarai",
      "subtle, witty speech"
     ],
     [
      "aaina-e-khayal",
      "the mirror of thought"
     ],
     [
      "tuti-numa",
      "that which makes the parrot speak"
     ]
    ],
    "hi": [
     [
      "तर्ज़-आफ़रीन",
      "नया अंदाज़ गढ़ने वाला"
     ],
     [
      "नुक्ता-सराई",
      "बारीक, नुक्ता-भरी बात"
     ],
     [
      "आईना-ए-ख़याल",
      "ख़याल का आईना"
     ],
     [
      "तूती-नुमा",
      "तोते को बोलना सिखाने वाला"
     ]
    ],
    "ur": [
     [
      "طرز آفریں",
      "نیا انداز گھڑنے والا"
     ],
     [
      "نکتہ سرائی",
      "باریک، نکتہ بھری بات"
     ],
     [
      "آئینۂ خیال",
      "خیال کا آئینہ"
     ],
     [
      "طوطی نما",
      "طوطے کو بولنا سکھانے والا"
     ]
    ]
   }
  },
  {
   "en": "Ghalib, it lies somewhat beyond the reach of the rank that imagination can grasp — it is the very humility of worship, that I might call Ali God. The closing manqabat: in the extremity of devotion the poet comes to the edge of calling Ali divine, framing even that as the lowliness of a servant's love. A famously bold devotional verse — an expression of overwhelming reverence, not a doctrinal claim.",
   "hi": "ग़ालिब, ये तसव्वुर की गिरिफ़्त में आने वाले रुत्बे से कुछ परे है — ये तो बंदगी की वो आजिज़ी है कि मैं अली को ख़ुदा कह दूँ। आख़िरी मनक़बत: इंतिहाई अक़ीदत में शायर अली को ख़ुदा कहने के क़रीब आ जाते हैं, और इसे भी बंदे की आजिज़ी कहते हैं। ये एक मशहूर जुरअतमंद अक़ीदती शेर है — बेपनाह एहतराम का इज़हार, कोई अक़ीदे का दावा नहीं।",
   "ur": "غالب، یہ تصور کی گرفت میں آنے والے رتبے سے کچھ پرے ہے — یہ تو بندگی کی وہ عاجزی ہے کہ میں علی کو خدا کہہ دوں۔ آخری منقبت: انتہائی عقیدت میں شاعر علی کو خدا کہنے کے قریب آ جاتے ہیں، اور اسے بھی بندے کی عاجزی کہتے ہیں۔ یہ ایک مشہور جرات مند عقیدتی شعر ہے — بے پناہ احترام کا اظہار، کوئی عقیدے کا دعویٰ نہیں۔",
   "words": {
    "en": [
     [
      "rutba",
      "rank, station"
     ],
     [
      "fahm-e-tasavvur",
      "the grasp of imagination"
     ],
     [
      "ijz-e-bandagi",
      "the humility of worship/servitude"
     ]
    ],
    "hi": [
     [
      "रुत्बा",
      "दर्जा, मक़ाम"
     ],
     [
      "फ़हम-ए-तसव्वुर",
      "कल्पना की पकड़"
     ],
     [
      "इज्ज़-ए-बंदगी",
      "बंदगी की आजिज़ी"
     ]
    ],
    "ur": [
     [
      "رتبہ",
      "درجہ، مقام"
     ],
     [
      "فہمِ تصور",
      "تصور کی گرفت"
     ],
     [
      "عجزِ بندگی",
      "بندگی کی عاجزی"
     ]
    ]
   }
  }
 ],
 "3": [
  {
   "en": "Through lament, gather the one gain of the heart's attachment — for the only merchandise in the house of the chain is, as everyone knows, its sound. A dense early verse: the madman-lover's whole wealth from being bound is the clank of his chain, so it is through lamenting that one earns that attachment.",
   "hi": "नाले के ज़रिए दिल-बस्तगी की कमाई जुटा ले — कि ज़ंजीर के घर की इकलौती मता, सबको मालूम, उसकी सदा ही है। एक घना शुरुआती शेर: दीवाने आशिक़ की जकड़न से हासिल दौलत बस ज़ंजीर की झंकार है, सो दिल का ये लगाव नाले से ही कमाया जाता है।",
   "ur": "نالے کے ذریعے دل بستگی کی کمائی جٹا لے — کہ زنجیر کے گھر کی اکلوتی متاع، سب کو معلوم، اس کی صدا ہی ہے۔ ایک گھنا ابتدائی شعر: دیوانے عاشق کی جکڑن سے حاصل دولت بس زنجیر کی جھنکار ہے، سو دل کا یہ لگاؤ نالے سے ہی کمایا جاتا ہے۔",
   "words": {
    "en": [
     [
      "nala",
      "a lament, a wail"
     ],
     [
      "dil-bastagi",
      "attachment, binding of the heart"
     ],
     [
      "mata",
      "merchandise, goods"
     ],
     [
      "khana-e-zanjir",
      "the house/abode of the chain"
     ],
     [
      "sada",
      "sound, echo"
     ]
    ],
    "hi": [
     [
      "नाला",
      "आह, फ़रियाद"
     ],
     [
      "दिल-बस्तगी",
      "दिल का लगाव, बँधन"
     ],
     [
      "मता",
      "माल, पूँजी"
     ],
     [
      "ख़ाना-ए-ज़ंजीर",
      "ज़ंजीर का घर"
     ],
     [
      "सदा",
      "आवाज़, झंकार"
     ]
    ],
    "ur": [
     [
      "نالہ",
      "آہ، فریاد"
     ],
     [
      "دل بستگی",
      "دل کا لگاؤ، بندھن"
     ],
     [
      "متاع",
      "مال، پونجی"
     ],
     [
      "خانۂ زنجیر",
      "زنجیر کا گھر"
     ],
     [
      "صدا",
      "آواز، جھنکار"
     ]
    ]
   }
  },
  {
   "en": "Splendour reveals itself only to the measure of love's capacity — otherwise the expanse of the house of mirrors is already boundless. The beloved's (or the Divine's) manifestation appears only as much as the lover's heart can hold; the mirror would reflect endlessly if the capacity were there.",
   "hi": "जल्वा उतना ही बिखरता है जितना इश्क़ का हौसला हो — वरना आईना-ख़ाने की फ़ज़ा तो पहले ही बेकराँ है। महबूब (या ख़ुदा) का ज़ुहूर उतना ही होता है जितना आशिक़ का दिल सह सके; गुंजाइश हो तो आईना बे-इंतिहा अक्स दिखाए।",
   "ur": "جلوہ اتنا ہی بکھرتا ہے جتنا عشق کا حوصلہ ہو — ورنہ آئینہ خانے کی فضا تو پہلے ہی بے کراں ہے۔ محبوب (یا خدا) کا ظہور اتنا ہی ہوتا ہے جتنا عاشق کا دل سہہ سکے؛ گنجائش ہو تو آئینہ بے انتہا عکس دکھائے۔",
   "words": {
    "en": [
     [
      "hausla-e-ishq",
      "the capacity or courage of love"
     ],
     [
      "jalva-rezi",
      "the scattering of splendour, manifestation"
     ],
     [
      "khana-e-aaina",
      "the house of mirrors"
     ],
     [
      "faza",
      "expanse, atmosphere"
     ]
    ],
    "hi": [
     [
      "हौसला-ए-इश्क़",
      "इश्क़ की सकत/हिम्मत"
     ],
     [
      "जल्वा-रेज़ी",
      "जल्वे का बिखरना, ज़ुहूर"
     ],
     [
      "ख़ाना-ए-आईना",
      "आईना-घर"
     ],
     [
      "फ़ज़ा",
      "वुसअत, माहौल"
     ]
    ],
    "ur": [
     [
      "حوصلۂ عشق",
      "عشق کی سکت/ہمت"
     ],
     [
      "جلوہ ریزی",
      "جلوے کا بکھرنا، ظہور"
     ],
     [
      "خانۂ آئینہ",
      "آئینہ گھر"
     ],
     [
      "فضا",
      "وسعت، ماحول"
     ]
    ]
   }
  },
  {
   "en": "Spring is pledged to the bud, a whole city of commotion — and the spell of her coquetry is known by nothing but the tightness of her robe. A very dense verse: the beloved's naz can only be sensed through the slim fit of her garment, as spring lies held in the still-closed bud.",
   "hi": "बहार ग़ुंचे के गिरौ है, एक पूरा शहर-ए-जौलाँ — और नाज़ का तिलिस्म बस क़बा की तंगी से मालूम होता है। एक बेहद घना शेर: महबूब का नाज़ सिर्फ़ उसके तंग लिबास से महसूस होता है, जैसे बहार अब तक बंद ग़ुंचे में क़ैद हो।",
   "ur": "بہار غنچے کے گرو ہے، ایک پورا شہرِ جولاں — اور ناز کا طلسم بس قبا کی تنگی سے معلوم ہوتا ہے۔ ایک نہایت گھنا شعر: محبوب کا ناز صرف اس کے تنگ لباس سے محسوس ہوتا ہے، جیسے بہار اب تک بند غنچے میں قید ہو۔",
   "words": {
    "en": [
     [
      "dar-girau",
      "pledged, in pawn"
     ],
     [
      "ghuncha",
      "a bud"
     ],
     [
      "tilism-e-naz",
      "the spell of coquetry"
     ],
     [
      "tangi-e-qaba",
      "the tightness of the robe"
     ]
    ],
    "hi": [
     [
      "दर-गिरौ",
      "गिरवी, बंधक"
     ],
     [
      "ग़ुंचा",
      "कली"
     ],
     [
      "तिलिस्म-ए-नाज़",
      "नाज़ का जादू"
     ],
     [
      "तंगी-ए-क़बा",
      "लिबास की तंगी"
     ]
    ],
    "ur": [
     [
      "در گرو",
      "گروی، رہن"
     ],
     [
      "غنچہ",
      "کلی"
     ],
     [
      "طلسمِ ناز",
      "ناز کا جادو"
     ],
     [
      "تنگیِ قبا",
      "لباس کی تنگی"
     ]
    ]
   }
  },
  {
   "en": "The spell of dust is the ambush-place of a whole world of madness — and the pillow of the ease of annihilation is known only through death. The earthly body hides a world of frenzy; true rest is found only in the oblivion of dying.",
   "hi": "ख़ाक का तिलिस्म एक पूरे जहान-ए-सौदा की कमीं-गाह है — और फ़ना की आसाइश का तकिया बस मौत से मालूम होता है। मिट्टी का ये जिस्म जुनून की पूरी दुनिया छुपाए है; असल आराम सिर्फ़ मौत की फ़ना में मिलता है।",
   "ur": "خاک کا طلسم ایک پورے جہانِ سودا کی کمیں گاہ ہے — اور فنا کی آسائش کا تکیہ بس موت سے معلوم ہوتا ہے۔ مٹی کا یہ جسم جنون کی پوری دنیا چھپائے ہے؛ اصل آرام صرف موت کی فنا میں ملتا ہے۔",
   "words": {
    "en": [
     [
      "tilism-e-khaak",
      "the spell of dust, the earthly body"
     ],
     [
      "kamin-gah",
      "an ambush, a hiding place"
     ],
     [
      "sauda",
      "madness, melancholy, passion"
     ],
     [
      "fana",
      "annihilation, passing away"
     ]
    ],
    "hi": [
     [
      "तिलिस्म-ए-ख़ाक",
      "ख़ाक/जिस्म का जादू"
     ],
     [
      "कमीं-गाह",
      "घात, छुपने की जगह"
     ],
     [
      "सौदा",
      "जुनून, उन्माद"
     ],
     [
      "फ़ना",
      "मिट जाना, नेस्ती"
     ]
    ],
    "ur": [
     [
      "طلسمِ خاک",
      "خاک/جسم کا طلسم"
     ],
     [
      "کمیں گاہ",
      "گھات، چھپنے کی جگہ"
     ],
     [
      "سودا",
      "جنون، سودائیت"
     ],
     [
      "فنا",
      "مٹ جانا، نیستی"
     ]
    ]
   }
  },
  {
   "en": "Ceremony is the mirror that reconciles both worlds — yet a trace remains of one glance acquainted with wrath. One of his most opaque early verses: polished formality smooths over this world and the next, but under it lingers the mark of a single furious look. (A deliberately difficult image; the glosses carry the sense.)",
   "hi": "तकल्लुफ़ दोनों जहाँ को मिलाने वाला आईना है — फिर भी क़हर-आश्ना एक निगाह का सुराग़ बाक़ी रहता है। उनके सबसे मुश्किल शुरुआती शेरों में से एक: सजी-सँवरी रस्म दोनों जहाँ को हमवार कर देती है, पर उसके नीचे एक ग़ज़बनाक नज़र का निशान रह जाता है। (जान-बूझकर घना बिम्ब; मअनी लफ़्ज़ों के मायनों में है।)",
   "ur": "تکلف دونوں جہاں کو ملانے والا آئینہ ہے — پھر بھی قہر آشنا ایک نگاہ کا سراغ باقی رہتا ہے۔ ان کے سب سے مشکل ابتدائی شعروں میں سے ایک: سجی سنوری رسم دونوں جہاں کو ہموار کر دیتی ہے، پر اس کے نیچے ایک غضب ناک نظر کا نشان رہ جاتا ہے۔ (جان بوجھ کر گھنا امیج؛ معنی لفظوں کے مطلب میں ہے۔)",
   "words": {
    "en": [
     [
      "takalluf",
      "ceremony, formality, affectation"
     ],
     [
      "madara",
      "conciliation, smoothing-over"
     ],
     [
      "qahr-ashna",
      "acquainted with wrath"
     ]
    ],
    "hi": [
     [
      "तकल्लुफ़",
      "रस्म, तकल्लुफ़, बनावट"
     ],
     [
      "मदारा",
      "मेल-मिलाप, नरमी"
     ],
     [
      "क़हर-आश्ना",
      "क़हर/ग़ज़ब से वाक़िफ़"
     ]
    ],
    "ur": [
     [
      "تکلف",
      "رسم، بناوٹ"
     ],
     [
      "مدارا",
      "میل ملاپ، نرمی"
     ],
     [
      "قہر آشنا",
      "قہر سے واقف"
     ]
    ]
   }
  },
  {
   "en": "Asad is enamoured of her very choice of the style of cruelty — for the heart-ravishing charm of a promise of faithfulness he already knows well. What captivates him is precisely that she picks cruelty; the sweetness of a faithful vow holds no mystery for him.",
   "hi": "असद उसके जफ़ा के अंदाज़ चुनने पर ही फ़िदा है — वरना वफ़ा के वादे की दिलबरी तो वो पहले से जानता है। उसे यही लुभाता है कि महबूब सितम चुनती है; वफ़ा-भरे वादे की मिठास में उसके लिए कोई राज़ नहीं।",
   "ur": "اسد اس کے جفا کے انداز چننے پر ہی فدا ہے — ورنہ وفا کے وعدے کی دلبری تو وہ پہلے سے جانتا ہے۔ اسے یہی لبھاتا ہے کہ محبوب ستم چنتی ہے؛ وفا بھرے وعدے کی مٹھاس میں اس کے لیے کوئی راز نہیں۔",
   "words": {
    "en": [
     [
      "farefta",
      "enamoured, captivated"
     ],
     [
      "intikhab",
      "selection, choice"
     ],
     [
      "tarz-e-jafa",
      "the style of cruelty"
     ],
     [
      "dilbari",
      "heart-ravishing charm"
     ]
    ],
    "hi": [
     [
      "फ़रेफ़्ता",
      "मोहित, फ़िदा"
     ],
     [
      "इंतिख़ाब",
      "चुनाव"
     ],
     [
      "तर्ज़-ए-जफ़ा",
      "सितम का अंदाज़"
     ],
     [
      "दिलबरी",
      "दिल लुभाने का हुस्न"
     ]
    ],
    "ur": [
     [
      "فریفتہ",
      "فدا، گرویدہ"
     ],
     [
      "انتخاب",
      "چناؤ"
     ],
     [
      "طرزِ جفا",
      "ستم کا انداز"
     ],
     [
      "دلبری",
      "دل لبھانے کا حُسن"
     ]
    ]
   }
  }
 ],
 "4": [
  {
   "en": "It is the monsoon of the lover's weeping — just look: the garden wall has burst into bloom like a flower in a hundred places. His flood of tears has so soaked the garden that its wall cracks open everywhere, the cracks blossoming like flowers.",
   "hi": "ये आशिक़ के गिर्या का बरसात का मौसम है — ज़रा देखो: चमन की दीवार सौ जगह से गुल की मानिंद खिल उठी है। उसके आँसुओं की बाढ़ ने बाग़ को इतना भिगोया कि दीवार जगह-जगह चटख़ गई, और वो दरारें फूल-सी खिल उठीं।",
   "ur": "یہ عاشق کے گریہ کا برسات کا موسم ہے — ذرا دیکھو: چمن کی دیوار سو جگہ سے گل کی مانند کھل اٹھی ہے۔ اس کے آنسوؤں کی باڑھ نے باغ کو اتنا بھگویا کہ دیوار جگہ جگہ چٹخ گئی، اور وہ دراڑیں پھول سی کھل اٹھیں۔",
   "words": {
    "en": [
     [
      "barshikal",
      "the rainy season, monsoon"
     ],
     [
      "girya",
      "weeping"
     ],
     [
      "manind-e-gul",
      "like a flower"
     ],
     [
      "divar-e-chaman",
      "the garden wall"
     ]
    ],
    "hi": [
     [
      "बर्शिकाल",
      "बरसात का मौसम"
     ],
     [
      "गिर्या",
      "रोना"
     ],
     [
      "मानिंद-ए-गुल",
      "फूल की तरह"
     ],
     [
      "दीवार-ए-चमन",
      "बाग़ की दीवार"
     ]
    ],
    "ur": [
     [
      "برشکال",
      "برسات کا موسم"
     ],
     [
      "گریہ",
      "رونا"
     ],
     [
      "مانندِ گل",
      "پھول کی طرح"
     ],
     [
      "دیوارِ چمن",
      "باغ کی دیوار"
     ]
    ]
   }
  },
  {
   "en": "Out of love for the rose, the claim of detachment is false — even the cypress, for all its fabled freedom, is a prisoner of the garden. No one is truly unattached: the cypress, the very emblem of freedom, stands captive because it too loves the rose.",
   "hi": "गुल की उल्फ़त के मारे वारस्तगी का दावा झूठा है — सर्व भी, अपनी मशहूर आज़ादी के बावजूद, चमन का गिरफ़्तार है। कोई सचमुच बे-ताल्लुक़ नहीं: सर्व, जो आज़ादी की निशानी है, वो भी गुल के इश्क़ में बँधा खड़ा है।",
   "ur": "گل کی الفت کے مارے وارستگی کا دعویٰ جھوٹا ہے — سرو بھی، اپنی مشہور آزادی کے باوجود، چمن کا گرفتار ہے۔ کوئی سچ مچ بے تعلق نہیں: سرو، جو آزادی کی نشانی ہے، وہ بھی گل کے عشق میں بندھا کھڑا ہے۔",
   "words": {
    "en": [
     [
      "ulfat",
      "love, affection"
     ],
     [
      "varastagi",
      "detachment, freedom"
     ],
     [
      "sarv",
      "the cypress (emblem of upright freedom)"
     ],
     [
      "giraftar",
      "captive, imprisoned"
     ]
    ],
    "hi": [
     [
      "उल्फ़त",
      "मुहब्बत, लगाव"
     ],
     [
      "वारस्तगी",
      "बे-ताल्लुक़ी, आज़ादी"
     ],
     [
      "सर्व",
      "सरो का पेड़ (आज़ादी की निशानी)"
     ],
     [
      "गिरफ़्तार",
      "क़ैद, बँधा"
     ]
    ],
    "ur": [
     [
      "الفت",
      "محبت، لگاؤ"
     ],
     [
      "وارستگی",
      "بے تعلقی، آزادی"
     ],
     [
      "سرو",
      "سرو کا درخت (آزادی کی نشانی)"
     ],
     [
      "گرفتار",
      "قید، بندھا"
     ]
    ]
   }
  },
  {
   "en": "Since the garden is so mirror-clear with the reflection of the rose, even its thorn has become heir to the watermark of a mirror. The whole garden glows like polished glass with rose-reflections, until the thorns themselves look like the fine veins on a mirror's surface.",
   "hi": "चूँकि गुल के अक्स से गुलज़ार इतना साफ़ है, चमन का ख़ार भी आईने के जौहर का जानशीन बन गया है। सारा बाग़ गुल के अक्स से शीशे-सा चमकता है, यहाँ तक कि काँटे भी आईने की महीन लकीरों जैसे लगते हैं।",
   "ur": "چونکہ گل کے عکس سے گلزار اتنا صاف ہے، چمن کا خار بھی آئینے کے جوہر کا جانشین بن گیا ہے۔ سارا باغ گل کے عکس سے شیشے سا چمکتا ہے، یہاں تک کہ کانٹے بھی آئینے کی باریک لکیروں جیسے لگتے ہیں۔",
   "words": {
    "en": [
     [
      "aks-e-gul",
      "the reflection of the rose"
     ],
     [
      "janashin",
      "successor, heir"
     ],
     [
      "jauhar-e-aaina",
      "the watermark/grain of a mirror"
     ],
     [
      "khar",
      "thorn"
     ]
    ],
    "hi": [
     [
      "अक्स-ए-गुल",
      "गुल का अक्स"
     ],
     [
      "जानशीन",
      "उत्तराधिकारी"
     ],
     [
      "जौहर-ए-आईना",
      "आईने की महीन लकीरें"
     ],
     [
      "ख़ार",
      "काँटा"
     ]
    ],
    "ur": [
     [
      "عکسِ گل",
      "گل کا عکس"
     ],
     [
      "جانشین",
      "جانشین، وارث"
     ],
     [
      "جوہرِ آئینہ",
      "آئینے کی باریک لکیریں"
     ],
     [
      "خار",
      "کانٹا"
     ]
    ]
   }
  },
  {
   "en": "Such is the delicacy that, in the rose-season, the garden's architect has cast the very brick of its wall in the mould of a rose. In spring everything turns so tender that even the hard bricks of the wall seem shaped and softened like flowers.",
   "hi": "ऐसी नज़ाकत है कि फ़स्ल-ए-गुल में चमन के मेमार ने दीवार की ख़िश्त तक गुल के क़ालिब में ढाली है। बहार में सब कुछ इतना नाज़ुक हो जाता है कि दीवार की सख़्त ईंटें भी फूल-सी ढली हुई लगती हैं।",
   "ur": "ایسی نزاکت ہے کہ فصلِ گل میں چمن کے معمار نے دیوار کی خشت تک گل کے قالب میں ڈھالی ہے۔ بہار میں سب کچھ اتنا نازک ہو جاتا ہے کہ دیوار کی سخت اینٹیں بھی پھول سی ڈھلی ہوئی لگتی ہیں۔",
   "words": {
    "en": [
     [
      "nazakat",
      "delicacy, tenderness"
     ],
     [
      "memar",
      "architect, mason"
     ],
     [
      "qalib",
      "a mould, a cast"
     ],
     [
      "khisht",
      "a brick"
     ]
    ],
    "hi": [
     [
      "नज़ाकत",
      "नज़ुकी, कोमलता"
     ],
     [
      "मेमार",
      "राजमिस्त्री, वास्तुकार"
     ],
     [
      "क़ालिब",
      "साँचा"
     ],
     [
      "ख़िश्त",
      "ईंट"
     ]
    ],
    "ur": [
     [
      "نزاکت",
      "نزاکت، نرمی"
     ],
     [
      "معمار",
      "معمار، مستری"
     ],
     [
      "قالب",
      "سانچہ"
     ],
     [
      "خشت",
      "اینٹ"
     ]
    ]
   }
  },
  {
   "en": "Spring steps forward to welcome your adornment — here the mirror's watermark is the pattern laid out to receive the garden. The season readies itself like a burnished mirror to greet the beloved's beauty, the whole garden prepared as if for a royal arrival.",
   "hi": "तेरी आराइश का इस्तिक़बाल बहार करती है — यहाँ आईने का जौहर चमन के एहज़ार (तैयारी) का नक़्श है। मौसम एक चमकाए आईने-सा ख़ुद को सँवारता है महबूब के हुस्न के स्वागत को, गोया सारा बाग़ किसी शाही आमद के लिए तैयार हो।",
   "ur": "تیری آرائش کا استقبال بہار کرتی ہے — یہاں آئینے کا جوہر چمن کے احضار (تیاری) کا نقش ہے۔ موسم ایک چمکائے آئینے سا خود کو سنوارتا ہے محبوب کے حُسن کے استقبال کو، گویا سارا باغ کسی شاہی آمد کے لیے تیار ہو۔",
   "words": {
    "en": [
     [
      "araish",
      "adornment, decoration"
     ],
     [
      "istiqbal",
      "welcome, reception"
     ],
     [
      "naqsh-e-ehzar",
      "the design of summoning/readying"
     ]
    ],
    "hi": [
     [
      "आराइश",
      "सजावट"
     ],
     [
      "इस्तिक़बाल",
      "स्वागत"
     ],
     [
      "नक़्श-ए-एहज़ार",
      "तैयारी/बुलावे का नक़्श"
     ]
    ],
    "ur": [
     [
      "آرائش",
      "سجاوٹ"
     ],
     [
      "استقبال",
      "خیر مقدم"
     ],
     [
      "نقشِ احضار",
      "تیاری/بلاوے کا نقش"
     ]
    ]
   }
  },
  {
   "en": "Since the rose was defeated by the beloved's colourful grace, the cap of the rose's pride now hangs on the niche of the garden wall. Outdone by the beloved's charm, the rose has hung up its crown of coquetry in surrender, like a trophy set in the wall's alcove.",
   "hi": "चूँकि गुल यार की रंगीं-अदाई से हार गया, गुल के नाज़ की कुलाह अब चमन की दीवार के ताक़ पर रखी है। महबूब के हुस्न से मात खाकर गुल ने अपने नाज़ का ताज हार मानकर दीवार के ताक़ में टाँग दिया है।",
   "ur": "چونکہ گل یار کی رنگیں ادائی سے ہار گیا، گل کے ناز کی کلاہ اب چمن کی دیوار کے طاق پر رکھی ہے۔ محبوب کے حُسن سے مات کھا کر گل نے اپنے ناز کا تاج ہار مان کر دیوار کے طاق میں ٹانگ دیا ہے۔",
   "words": {
    "en": [
     [
      "rangin-adai",
      "colourful grace, vivid coquetry"
     ],
     [
      "shikast",
      "defeat"
     ],
     [
      "kulah-e-naz",
      "the cap/crown of coquetry"
     ],
     [
      "taq",
      "a niche, an alcove"
     ]
    ],
    "hi": [
     [
      "रंगीं-अदाई",
      "रंगीन अदा, नाज़"
     ],
     [
      "शिकस्त",
      "हार"
     ],
     [
      "कुलाह-ए-नाज़",
      "नाज़ का ताज"
     ],
     [
      "ताक़",
      "आला, दीवार का ख़ाना"
     ]
    ],
    "ur": [
     [
      "رنگیں ادائی",
      "رنگین ادا، ناز"
     ],
     [
      "شکست",
      "ہار"
     ],
     [
      "کلاہِ ناز",
      "ناز کا تاج"
     ],
     [
      "طاق",
      "آلہ، دیوار کا خانہ"
     ]
    ]
   }
  },
  {
   "en": "It is the moment, if the poor nightingale would play Zulaikha — for the Yusuf of the rose is on display in the market of the garden. The rose, like Yusuf of surpassing beauty, is shown off in the garden-bazaar; so the love-stricken nightingale may now pine like Zulaikha for it.",
   "hi": "वक़्त है, अगर मिस्कीं बुलबुल ज़ुलेख़ाई करे — कि गुल का यूसुफ़ चमन के बाज़ार में जल्वा-फ़रमा है। गुल, यूसुफ़-सा बे-मिसाल हुस्न, चमन के बाज़ार में सजा है; सो आशिक़ बुलबुल अब ज़ुलेख़ा की तरह उस पर मर-मिट सकती है।",
   "ur": "وقت ہے، اگر مسکیں بلبل زلیخائی کرے — کہ گل کا یوسف چمن کے بازار میں جلوہ فرما ہے۔ گل، یوسف سا بے مثال حُسن، چمن کے بازار میں سجا ہے؛ سو عاشق بلبل اب زلیخا کی طرح اس پر مر مٹ سکتی ہے۔",
   "words": {
    "en": [
     [
      "bulbul-e-miskin",
      "the poor, wretched nightingale"
     ],
     [
      "zulekhai",
      "playing Zulaikha, pining with love"
     ],
     [
      "yusuf-e-gul",
      "the Yusuf (perfect beauty) of the rose"
     ],
     [
      "jalva-farma",
      "displaying its splendour"
     ]
    ],
    "hi": [
     [
      "बुलबुल-ए-मिस्कीं",
      "बेचारी बुलबुल"
     ],
     [
      "ज़ुलेख़ाई",
      "ज़ुलेख़ा बनना, इश्क़ में तड़पना"
     ],
     [
      "यूसुफ़-ए-गुल",
      "गुल का यूसुफ़ (बेमिसाल हुस्न)"
     ],
     [
      "जल्वा-फ़रमा",
      "जल्वा दिखाता"
     ]
    ],
    "ur": [
     [
      "بلبلِ مسکیں",
      "بے چاری بلبل"
     ],
     [
      "زلیخائی",
      "زلیخا بننا، عشق میں تڑپنا"
     ],
     [
      "یوسفِ گل",
      "گل کا یوسف (بے مثال حُسن)"
     ],
     [
      "جلوہ فرما",
      "جلوہ دکھاتا"
     ]
    ]
   }
  },
  {
   "en": "The frenzy-swelling weepings wait upon the rose-season, Asad — the river-shedding eye is the water-spout of the garden's court. His maddening tears flow with the spring, as if his eye were the garden's own rain-spout pouring in the monsoon — closing the ghazal where it began, in weeping.",
   "hi": "वहशत बढ़ाते गिर्या फ़स्ल-ए-गुल के मोहताज हैं, असद — दरिया बहाती आँख चमन-ए-सरकार की मीज़ाब है। उसके जुनून बढ़ाते आँसू बहार के साथ बहते हैं, गोया आँख ही बाग़ का परनाला हो जो बरसात में बहता है — ग़ज़ल वहीं लौटती है जहाँ से चली, रोने पर।",
   "ur": "وحشت بڑھاتے گریہ فصلِ گل کے محتاج ہیں، اسد — دریا بہاتی آنکھ چمنِ سرکار کی میزاب ہے۔ اس کے جنون بڑھاتے آنسو بہار کے ساتھ بہتے ہیں، گویا آنکھ ہی باغ کا پرنالہ ہو جو برسات میں بہتا ہے — غزل وہیں لوٹتی ہے جہاں سے چلی، رونے پر۔",
   "words": {
    "en": [
     [
      "vahshat-afza",
      "frenzy-increasing"
     ],
     [
      "mauquf",
      "dependent on, contingent upon"
     ],
     [
      "chashm-e-darya-rez",
      "the river-pouring eye"
     ],
     [
      "mizab",
      "a water-spout, a gutter"
     ]
    ],
    "hi": [
     [
      "वहशत-अफ़्ज़ा",
      "जुनून बढ़ाने वाला"
     ],
     [
      "मौक़ूफ़",
      "निर्भर, मुनहसिर"
     ],
     [
      "चश्म-ए-दरिया-रेज़",
      "दरिया बहाती आँख"
     ],
     [
      "मीज़ाब",
      "परनाला, नाबदान"
     ]
    ],
    "ur": [
     [
      "وحشت افزا",
      "جنون بڑھانے والا"
     ],
     [
      "موقوف",
      "منحصر، محتاج"
     ],
     [
      "چشمِ دریا ریز",
      "دریا بہاتی آنکھ"
     ],
     [
      "میزاب",
      "پرنالہ، نالی"
     ]
    ]
   }
  }
 ],
 "5": [
  {
   "en": "The footprint on the road seems to plug its ear with a finger — and this is really the onset of a flood, a storm of the sound of water. The round footprint (like an ear) stopping itself against the road's clamour is imagined as heralding a roaring deluge. A deliberately abstruse opening image of overwhelming sound.",
   "hi": "नक़्श-ए-पा (क़दम का गोल निशान) जो राह के शोर से कान में उँगली रखे-सा लगता है — दरअसल ये सदा-ए-आब (पानी की आवाज़) के तूफ़ान और सैलाब की आमद है। गोल क़दम-निशान (कान जैसा) उँगली से कान बंद करता-सा, गोया किसी गरजते सैलाब की ख़बर दे रहा हो। एक जान-बूझकर पेचीदा इब्तिदाई तस्वीर।",
   "ur": "نقشِ پا (قدم کا گول نشان) جو راہ کے شور سے کان میں انگلی رکھے سا لگتا ہے — دراصل یہ صدائے آب (پانی کی آواز) کے طوفان اور سیلاب کی آمد ہے۔ گول قدم نشان (کان جیسا) انگلی سے کان بند کرتا سا، گویا کسی گرجتے سیلاب کی خبر دے رہا ہو۔ ایک جان بوجھ کر پیچیدہ ابتدائی تصویر۔",
   "words": {
    "en": [
     [
      "naqsh-e-pa",
      "a footprint"
     ],
     [
      "sail",
      "a flood"
     ],
     [
      "sada-e-aab",
      "the sound of water"
     ],
     [
      "jada",
      "the road"
     ]
    ],
    "hi": [
     [
      "नक़्श-ए-पा",
      "क़दम का निशान"
     ],
     [
      "सैलाब",
      "बाढ़"
     ],
     [
      "सदा-ए-आब",
      "पानी की आवाज़"
     ],
     [
      "जादा",
      "रास्ता"
     ]
    ],
    "ur": [
     [
      "نقشِ پا",
      "قدم کا نشان"
     ],
     [
      "سیلاب",
      "باڑھ"
     ],
     [
      "صدائے آب",
      "پانی کی آواز"
     ],
     [
      "جادہ",
      "راستہ"
     ]
    ]
   }
  },
  {
   "en": "Whose intoxicated eye is this wine-gathering the house of frenzy of? In the glass, through the ripple of wine, lies hidden the pulse of a fairy. The wine-assembly is the 'madhouse' born of some enchantress's drunken eye, and the quiver in the goblet is like a fairy's concealed pulse-beat.",
   "hi": "ये बज़्म-ए-मय (मय की महफ़िल) किसकी चश्म-ए-मस्त (मदहोश आँख) का वहशत-कदा (जुनून-घर) है? शीशे में, मौज-ए-बादा (मय की लहर) के ज़रिए, किसी परी की नब्ज़ छुपी है। मय-महफ़िल किसी हसीन की मख़मूर आँख का दीवाना-घर है, और जाम में उठती लहर गोया परी की पोशीदा नब्ज़।",
   "ur": "یہ بزمِ مے (مے کی محفل) کس کی چشمِ مست (مدہوش آنکھ) کا وحشت کدہ (جنون گھر) ہے؟ شیشے میں، موجِ بادہ (مے کی لہر) کے ذریعے، کسی پری کی نبض چھپی ہے۔ مے محفل کسی حسین کی مخمور آنکھ کا دیوانہ گھر ہے، اور جام میں اٹھتی لہر گویا پری کی پوشیدہ نبض۔",
   "words": {
    "en": [
     [
      "vahshat-kada",
      "an abode of frenzy"
     ],
     [
      "chashm-e-mast",
      "an intoxicated eye"
     ],
     [
      "nabz-e-pari",
      "the pulse of a fairy"
     ],
     [
      "mauj-e-bada",
      "the wave of wine"
     ]
    ],
    "hi": [
     [
      "वहशत-कदा",
      "जुनून का घर"
     ],
     [
      "चश्म-ए-मस्त",
      "मदहोश आँख"
     ],
     [
      "नब्ज़-ए-परी",
      "परी की नब्ज़"
     ],
     [
      "मौज-ए-बादा",
      "मय की लहर"
     ]
    ],
    "ur": [
     [
      "وحشت کدہ",
      "جنون کا گھر"
     ],
     [
      "چشمِ مست",
      "مدہوش آنکھ"
     ],
     [
      "نبضِ پری",
      "پری کی نبض"
     ],
     [
      "موجِ بادہ",
      "مے کی لہر"
     ]
    ]
   }
  },
  {
   "en": "With a frenzy of longing all ready to break into uproar, I read the omen of my disgrace in the tears I have scattered across the desert. His passion, poised to erupt, finds in his wilderness-strewn tears a foretelling of the scandal to come.",
   "hi": "वहशत-ए-शौक़ (चाहत के जुनून) से, जो ख़रोश (शोर) के लिए आमादा है, मैं अपनी रुस्वाई का फ़ाल (शगुन) उन आँसुओं से पढ़ता हूँ जो मैंने सहरा में बिखेर दिए। हंगामे को तैयार जुनून उसके सहरा में बिखरे आँसुओं में आने वाली रुस्वाई की ख़बर पढ़ लेता है।",
   "ur": "وحشتِ شوق (چاہت کے جنون) سے، جو خروش (شور) کے لیے آمادہ ہے، میں اپنی رسوائی کا فال (شگون) ان آنسوؤں سے پڑھتا ہوں جو میں نے صحرا میں بکھیر دیے۔ ہنگامے کو تیار جنون اس کے صحرا میں بکھرے آنسوؤں میں آنے والی رسوائی کی خبر پڑھ لیتا ہے۔",
   "words": {
    "en": [
     [
      "vahshat-e-shauq",
      "the frenzy of longing"
     ],
     [
      "kharosh-aamada",
      "ready to clamour"
     ],
     [
      "faal",
      "an omen"
     ],
     [
      "sarishk",
      "tears"
     ]
    ],
    "hi": [
     [
      "वहशत-ए-शौक़",
      "चाहत का जुनून"
     ],
     [
      "ख़रोश-आमादा",
      "शोर को तैयार"
     ],
     [
      "फ़ाल",
      "शगुन, भविष्यवाणी"
     ],
     [
      "सरिश्क",
      "आँसू"
     ]
    ],
    "ur": [
     [
      "وحشتِ شوق",
      "چاہت کا جنون"
     ],
     [
      "خروش آمادہ",
      "شور کو تیار"
     ],
     [
      "فال",
      "شگون"
     ],
     [
      "سرشک",
      "آنسو"
     ]
    ]
   }
  },
  {
   "en": "If the snare is hidden in the greenery it becomes a peacock — through the surge of spring's magic displayed over the open desert. Concealed in verdure, the hunter's net takes on peacock-splendour: spring's gaudy enchantment, spread across the wild, makes even a trap a thing of beauty.",
   "hi": "अगर दाम (जाल) को सब्ज़े (हरियाली) में छुपा दिया जाए तो वो ताऊस (मोर) बन जाता है — बहार के नैरंग (जादू) के जोश से, जो सहरा पर फैला है। हरियाली में छुपा जाल मोर-सा दिखने लगता है; सहरा पर बिछी बहार की रंगीन शो'बदागरी हर फंदे को भी ख़ूबसूरत कर देती है।",
   "ur": "اگر دام (جال) کو سبزے (ہریالی) میں چھپا دیا جائے تو وہ طاؤس (مور) بن جاتا ہے — بہار کے نیرنگ (جادو) کے جوش سے، جو صحرا پر پھیلا ہے۔ ہریالی میں چھپا جال مور سا دکھنے لگتا ہے؛ صحرا پر بچھی بہار کی رنگین شعبدہ گری ہر پھندے کو بھی خوبصورت کر دیتی ہے۔",
   "words": {
    "en": [
     [
      "daam",
      "a snare, a net"
     ],
     [
      "sabza",
      "greenery"
     ],
     [
      "taus",
      "a peacock"
     ],
     [
      "nairang-e-bahar",
      "the magic/illusion of spring"
     ]
    ],
    "hi": [
     [
      "दाम",
      "जाल, फंदा"
     ],
     [
      "सब्ज़ा",
      "हरियाली"
     ],
     [
      "ताऊस",
      "मोर"
     ],
     [
      "नैरंग-ए-बहार",
      "बहार का जादू"
     ]
    ],
    "ur": [
     [
      "دام",
      "جال، پھندا"
     ],
     [
      "سبزہ",
      "ہریالی"
     ],
     [
      "طاؤس",
      "مور"
     ],
     [
      "نیرنگِ بہار",
      "بہار کا جادو"
     ]
    ]
   }
  },
  {
   "en": "Laila's tent is black and Majnun's house lies in ruins; this surge of desolation springs from a love that has turned its scars outward. Both beloved and lover are devastated — her tent dark with mourning, his home wrecked — the very ferment of ruin flowing from a love whose wounds are displayed to the world.",
   "hi": "लैला का ख़ेमा (तंबू) स्याह है और मजनूँ का घर ख़राब (उजड़ा); ये जोश-ए-वीरानी (वीरानी का उबाल) उस इश्क़ से है जिसने अपने दाग़ बाहर ज़ाहिर कर दिए। महबूब और आशिक़ दोनों तबाह — उसका तंबू मातम से काला, उसका घर उजड़ा — वीरानी का ये जोश उस इश्क़ से जो अपने ज़ख़्म दुनिया पर खोल देता है।",
   "ur": "لیلیٰ کا خیمہ (تنبو) سیاہ ہے اور مجنوں کا گھر خراب (اجڑا)؛ یہ جوشِ ویرانی (ویرانی کا ابال) اس عشق سے ہے جس نے اپنے داغ باہر ظاہر کر دیے۔ محبوب اور عاشق دونوں تباہ — اس کا تنبو ماتم سے کالا، اس کا گھر اجڑا — ویرانی کا یہ جوش اس عشق سے جو اپنے زخم دنیا پر کھول دیتا ہے۔",
   "words": {
    "en": [
     [
      "khema",
      "a tent"
     ],
     [
      "kharab",
      "ruined"
     ],
     [
      "josh-e-virani",
      "the surge of desolation"
     ],
     [
      "dagh-e-bairun-dada",
      "scars turned outward/displayed"
     ]
    ],
    "hi": [
     [
      "ख़ेमा",
      "तंबू"
     ],
     [
      "ख़राब",
      "उजड़ा, तबाह"
     ],
     [
      "जोश-ए-वीरानी",
      "वीरानी का उबाल"
     ],
     [
      "दाग़-ए-बैरूं-दादा",
      "बाहर ज़ाहिर किए दाग़"
     ]
    ],
    "ur": [
     [
      "خیمہ",
      "تنبو"
     ],
     [
      "خراب",
      "اجڑا، تباہ"
     ],
     [
      "جوشِ ویرانی",
      "ویرانی کا ابال"
     ],
     [
      "داغِ بیروں دادہ",
      "باہر ظاہر کیے داغ"
     ]
    ]
   }
  },
  {
   "en": "The assembly of existence is such a spectacle that we, Asad, behold it with an eye not yet opened from the sleep of non-being. He watches the show of life with eyes still shut in the slumber of nothingness — seeing the world dimly, as if he had never fully emerged from non-existence. A profound closing verse.",
   "hi": "बज़्म-ए-हस्ती (वजूद की महफ़िल) वो तमाशा है जिसे, असद, हम चश्म-ए-अज़-ख़्वाब-ए-अदम-नकुशादा (अदम की नींद से न खुली आँख) से देखते हैं। वो ज़िंदगी का तमाशा उन आँखों से देखते हैं जो अब भी नेस्ती (अदम) की नींद में बंद हैं — गोया वजूद में पूरी तरह आए ही नहीं। एक गहरा मक़ता।",
   "ur": "بزمِ ہستی (وجود کی محفل) وہ تماشا ہے جسے، اسد، ہم چشمِ از خوابِ عدم ناکشادہ (عدم کی نیند سے نہ کھلی آنکھ) سے دیکھتے ہیں۔ وہ زندگی کا تماشا ان آنکھوں سے دیکھتے ہیں جو اب بھی نیستی (عدم) کی نیند میں بند ہیں — گویا وجود میں پوری طرح آئے ہی نہیں۔ ایک گہرا مقطع۔",
   "words": {
    "en": [
     [
      "bazm-e-hasti",
      "the assembly of existence"
     ],
     [
      "chashm",
      "the eye"
     ],
     [
      "khwab-e-adam",
      "the sleep of non-being"
     ],
     [
      "nakushada",
      "unopened"
     ]
    ],
    "hi": [
     [
      "बज़्म-ए-हस्ती",
      "वजूद की महफ़िल"
     ],
     [
      "चश्म",
      "आँख"
     ],
     [
      "ख़्वाब-ए-अदम",
      "अदम/नेस्ती की नींद"
     ],
     [
      "नकुशादा",
      "न खुली"
     ]
    ],
    "ur": [
     [
      "بزمِ ہستی",
      "وجود کی محفل"
     ],
     [
      "چشم",
      "آنکھ"
     ],
     [
      "خوابِ عدم",
      "عدم/نیستی کی نیند"
     ],
     [
      "ناکشادہ",
      "نہ کھلی"
     ]
    ]
   }
  }
 ],
 "6": [
  {
   "en": "Alas that heaven made mere fodder for the teeth the fingers of those whose hands deserved a string of pearls. Hands once fit to be adorned with pearl rings are now, in ruin and hunger, bitten in helpless regret — so fate has wasted what should have been honoured.",
   "hi": "अफ़सोस कि फ़लक ने उन लोगों की उँगलियों को दंदाँ (दाँतों) का रिज़्क़ (ख़ुराक) बना दिया, जो अक़्द-ए-गुहर (मोतियों की लड़ी/अँगूठी) के लायक़ थीं। जो हाथ कभी मोती की अँगूठी पहनने के क़ाबिल थे, वो अब बेबसी-ओ-ग़ुरबत में दाँतों तले (हसरत से) कटते हैं — तक़दीर ने लायक़ चीज़ ज़ाया कर दी।",
   "ur": "افسوس کہ فلک نے ان لوگوں کی انگلیوں کو دنداں (دانتوں) کا رزق (خوراک) بنا دیا، جو عقدِ گہر (موتیوں کی لڑی/انگوٹھی) کے لائق تھیں۔ جو ہاتھ کبھی موتی کی انگوٹھی پہننے کے قابل تھے، وہ اب بے بسی و غربت میں دانتوں تلے (حسرت سے) کٹتے ہیں — تقدیر نے لائق چیز ضائع کر دی۔",
   "words": {
    "en": [
     [
      "dandan",
      "the teeth"
     ],
     [
      "rizq",
      "food, sustenance"
     ],
     [
      "dar-khur",
      "worthy of"
     ],
     [
      "aqd-e-guhar",
      "a string/knot of pearls"
     ]
    ],
    "hi": [
     [
      "दंदाँ",
      "दाँत"
     ],
     [
      "रिज़्क़",
      "ख़ुराक, रोज़ी"
     ],
     [
      "दर-ख़ुर",
      "लायक़"
     ],
     [
      "अक़्द-ए-गुहर",
      "मोतियों की लड़ी/गाँठ"
     ]
    ],
    "ur": [
     [
      "دنداں",
      "دانت"
     ],
     [
      "رزق",
      "خوراک، روزی"
     ],
     [
      "در خور",
      "لائق"
     ],
     [
      "عقدِ گہر",
      "موتیوں کی لڑی/گرہ"
     ]
    ]
   }
  },
  {
   "en": "Your not giving me the ring is keepsake enough — showing me, at the hour of departure, your empty finger. At parting she withheld even a ring-token and simply showed her bare finger; that very emptiness is the memento he keeps.",
   "hi": "तेरा छल्ला (अँगूठी) न देना ही निशानी के लिए काफ़ी है — रुख़सत के वक़्त मुझे ख़ाली उँगली दिखाकर। जुदाई के वक़्त उसने अँगूठी तक न दी, बस सूनी उँगली दिखा दी; वही ख़ालीपन मेरी यादगार है।",
   "ur": "تیرا چھلا (انگوٹھی) نہ دینا ہی نشانی کے لیے کافی ہے — رخصت کے وقت مجھے خالی انگلی دکھا کر۔ جدائی کے وقت اس نے انگوٹھی تک نہ دی، بس سونی انگلی دکھا دی؛ وہی خالی پن میری یادگار ہے۔",
   "words": {
    "en": [
     [
      "chhalla",
      "a ring"
     ],
     [
      "nishani",
      "a keepsake, a token"
     ],
     [
      "vaqt-e-safar",
      "the time of departure"
     ]
    ],
    "hi": [
     [
      "छल्ला",
      "अँगूठी"
     ],
     [
      "निशानी",
      "यादगार"
     ],
     [
      "वक़्त-ए-सफ़र",
      "रुख़सत का वक़्त"
     ]
    ],
    "ur": [
     [
      "چھلا",
      "انگوٹھی"
     ],
     [
      "نشانی",
      "یادگار"
     ],
     [
      "وقتِ سفر",
      "رخصت کا وقت"
     ]
    ]
   }
  },
  {
   "en": "I write fiery verse, Asad, out of the burning of my heart — so that no one may lay a finger on my words. His poetry is so fired by heartfelt pain that none can find fault with it (lay a finger = object).",
   "hi": "असद, मैं दिल की सोज़िश (जलन) से सुख़न-ए-गर्म (गर्म, पुर-असर कलाम) लिखता हूँ — ता कि कोई मेरे हर्फ़ (लफ़्ज़) पर उँगली न रख सके। उनका कलाम दिल के दर्द से इतना तपा हुआ कि कोई उस पर एतराज़ (उँगली रखना) न कर सके।",
   "ur": "اسد، میں دل کی سوزش (جلن) سے سخنِ گرم (گرم، پر اثر کلام) لکھتا ہوں — تاکہ کوئی میرے حرف (لفظ) پر انگلی نہ رکھ سکے۔ ان کا کلام دل کے درد سے اتنا تپا ہوا کہ کوئی اس پر اعتراض (انگلی رکھنا) نہ کر سکے۔",
   "words": {
    "en": [
     [
      "sozish-e-dil",
      "the burning of the heart"
     ],
     [
      "sukhan-e-garm",
      "fiery/warm speech"
     ],
     [
      "harf par angusht rakhna",
      "to find fault with (one's) words"
     ]
    ],
    "hi": [
     [
      "सोज़िश-ए-दिल",
      "दिल की जलन"
     ],
     [
      "सुख़न-ए-गर्म",
      "गर्म, असरदार कलाम"
     ],
     [
      "हर्फ़ पर अंगुश्त रखना",
      "लफ़्ज़ पर एतराज़ करना"
     ]
    ],
    "ur": [
     [
      "سوزشِ دل",
      "دل کی جلن"
     ],
     [
      "سخنِ گرم",
      "گرم، اثر دار کلام"
     ],
     [
      "حرف پر انگشت رکھنا",
      "لفظ پر اعتراض کرنا"
     ]
    ]
   }
  },
  {
   "en": "Wherever I go, everyone's finger rises pointing that way; the whole world has turned against me as with a single hand — only the finger is raised. He is universally pointed at, notorious; the world is unanimous in its hostility, every finger accusing him. The opening (matla) verse.",
   "hi": "मैं जिधर जाता हूँ, सबकी उँगली उधर (मेरी ओर) उठती है; सारा जहान यक-दस्त (एकमुश्त) होकर मुझसे फिर गया है — बस उँगली (इशारे के लिए) उठी है। वो हर जगह उँगली-निशाना (मशहूर/बदनाम) हैं; दुनिया एकजुट होकर ख़िलाफ़, हर उँगली इल्ज़ाम की। मतला।",
   "ur": "میں جدھر جاتا ہوں، سب کی انگلی ادھر (میری اور) اٹھتی ہے؛ سارا جہان یک دست (ایک مشت) ہو کر مجھ سے پھر گیا ہے — بس انگلی (اشارے کے لیے) اٹھی ہے۔ وہ ہر جگہ انگلی نشانہ (مشہور/بدنام) ہیں؛ دنیا یکجا ہو کر خلاف، ہر انگلی الزام کی۔ مطلع۔",
   "words": {
    "en": [
     [
      "angusht uthna",
      "fingers to rise (pointing/accusing)"
     ],
     [
      "yak-dast",
      "with one hand, unanimously"
     ],
     [
      "phirna",
      "to turn (against)"
     ]
    ],
    "hi": [
     [
      "अंगुश्त उठना",
      "उँगली उठना (इशारा/इल्ज़ाम)"
     ],
     [
      "यक-दस्त",
      "एकमुश्त, एकजुट"
     ],
     [
      "फिरना",
      "ख़िलाफ़ हो जाना"
     ]
    ],
    "ur": [
     [
      "انگشت اٹھنا",
      "انگلی اٹھنا (اشارہ/الزام)"
     ],
     [
      "یک دست",
      "ایک مشت، یکجا"
     ],
     [
      "پھرنا",
      "خلاف ہو جانا"
     ]
    ]
   }
  },
  {
   "en": "Because in the love of her eyelashes I am the one pointed at, every finger strikes me like an arrow. Singled out and notorious for loving her lashes, he feels each accusing finger pierce him like one of those very lash-arrows.",
   "hi": "मिज़्गाँ (पलकों) की मोहब्बत में जो मैं अंगुश्त-नुमा (उँगली-निशाना, बदनाम) हूँ, तो हर उँगली मुझे तीर के मानिंद लगती है। उसकी पलकों के इश्क़ में बदनाम, सो हर इशारे की उँगली उन्हें उन्हीं पलक-तीरों सी चुभती है।",
   "ur": "مژگاں (پلکوں) کی محبت میں جو میں انگشت نما (انگلی نشانہ، بدنام) ہوں، تو ہر انگلی مجھے تیر کے مانند لگتی ہے۔ اس کی پلکوں کے عشق میں بدنام، سو ہر اشارے کی انگلی انہیں انہی پلک تیروں سی چبھتی ہے۔",
   "words": {
    "en": [
     [
      "mizhgan",
      "eyelashes"
     ],
     [
      "angusht-numa",
      "pointed at, notorious"
     ],
     [
      "manind",
      "like, similar to"
     ]
    ],
    "hi": [
     [
      "मिज़्गाँ",
      "पलकें"
     ],
     [
      "अंगुश्त-नुमा",
      "उँगली-निशाना, बदनाम"
     ],
     [
      "मानिंद",
      "की तरह"
     ]
    ],
    "ur": [
     [
      "مژگاں",
      "پلکیں"
     ],
     [
      "انگشت نما",
      "انگلی نشانہ، بدنام"
     ],
     [
      "مانند",
      "کی طرح"
     ]
    ]
   }
  },
  {
   "en": "Every rosebud looks like a single drop of blood — ever since one has seen someone's henna-stained fingertip. Once the beloved's henna-reddened fingertip has been seen, each bud seems a blood-drop: beauty everywhere turns red and wounding.",
   "hi": "हर ग़ुंचा-ए-गुल (कली) एक क़तरा-ए-ख़ूँ (ख़ून की बूँद) की सूरत है — जब से किसी का हिना-बस्ता (मेहँदी-रचा) सर-ए-अंगुश्त (उँगली का सिरा) देखा है। महबूब की मेहँदी-रची उँगली देख लेने के बाद, हर कली लहू की बूँद-सी सुर्ख़ और ज़ख़्मी लगती है।",
   "ur": "ہر غنچۂ گل (کلی) ایک قطرۂ خوں (خون کی بوند) کی صورت ہے — جب سے کسی کا حنا بستہ (مہندی رچا) سرِ انگشت (انگلی کا سرا) دیکھا ہے۔ محبوب کی مہندی رچی انگلی دیکھ لینے کے بعد، ہر کلی لہو کی بوند سی سرخ اور زخمی لگتی ہے۔",
   "words": {
    "en": [
     [
      "ghuncha-e-gul",
      "a rosebud"
     ],
     [
      "qatra-e-khun",
      "a drop of blood"
     ],
     [
      "hina-basta",
      "henna-dyed"
     ],
     [
      "sar-e-angusht",
      "a fingertip"
     ]
    ],
    "hi": [
     [
      "ग़ुंचा-ए-गुल",
      "फूल की कली"
     ],
     [
      "क़तरा-ए-ख़ूँ",
      "ख़ून की बूँद"
     ],
     [
      "हिना-बस्ता",
      "मेहँदी-रचा"
     ],
     [
      "सर-ए-अंगुश्त",
      "उँगली का सिरा"
     ]
    ],
    "ur": [
     [
      "غنچۂ گل",
      "پھول کی کلی"
     ],
     [
      "قطرۂ خوں",
      "خون کی بوند"
     ],
     [
      "حنا بستہ",
      "مہندی رچا"
     ],
     [
      "سرِ انگشت",
      "انگلی کا سرا"
     ]
    ]
   }
  },
  {
   "en": "The heat of the tongue is the cause of the soul's burning; here, every candle is, head to foot, a finger raised in testimony. The flame-tipped candle is like a finger lifted to bear witness, its burning tongue consuming the soul — speech and testimony are paid for with life. A play on 'shahadat' (witness / martyrdom).",
   "hi": "ज़बान की गर्मी ही जान के जलने का सबब है; यहाँ हर शम' शहादत (गवाही) के लिए सरासर उँगली (की तरह) है। शम' की लौ उँगली-सी उठी गवाही का इशारा; उसकी जलती ज़बान (लौ) जान जलाती है — बोलना/गवाही देना जान की क़ीमत माँगता है। ‘शहादत’ (गवाही/शहादत) पर मा'नी-ख़ेज़ी।",
   "ur": "زبان کی گرمی ہی جان کے جلنے کا سبب ہے؛ یہاں ہر شمع شہادت (گواہی) کے لیے سراسر انگلی (کی طرح) ہے۔ شمع کی لو انگلی سی اٹھی گواہی کا اشارہ؛ اس کی جلتی زبان (لو) جان جلاتی ہے — بولنا/گواہی دینا جان کی قیمت مانگتا ہے۔ ‘شہادت’ (گواہی/شہادت) پر معنی خیزی۔",
   "words": {
    "en": [
     [
      "garmi-e-zaban",
      "the heat of the tongue"
     ],
     [
      "sabab-e-sokhtan-e-jaan",
      "the cause of the soul's burning"
     ],
     [
      "sham",
      "a candle"
     ],
     [
      "shahadat",
      "testimony; also martyrdom"
     ]
    ],
    "hi": [
     [
      "गर्मी-ए-ज़बाँ",
      "ज़बान की गर्मी"
     ],
     [
      "सोख़्तन-ए-जाँ",
      "जान का जलना"
     ],
     [
      "शम'",
      "मोमबत्ती"
     ],
     [
      "शहादत",
      "गवाही; शहादत"
     ]
    ],
    "ur": [
     [
      "گرمیِ زباں",
      "زبان کی گرمی"
     ],
     [
      "سوختنِ جاں",
      "جان کا جلنا"
     ],
     [
      "شمع",
      "شمع"
     ],
     [
      "شہادت",
      "گواہی؛ شہادت"
     ]
    ]
   }
  },
  {
   "en": "If no blood remains in my heart, what wonder? — for like a fish out of water, every finger of mine writhes. Having drained his heart's blood (into writing and wounds), his fingers now thrash like water-starved fish; small surprise the heart is empty.",
   "hi": "मेरे दिल में ख़ून बाक़ी नहीं तो 'अजब क्या — कि माही-ए-बे-आब (बिन-पानी मछली) की तरह मेरी हर उँगली तड़पती है। दिल का सारा लहू (लिखने/ज़ख़्मों में) निकल गया; अब उँगलियाँ बिन-पानी मछली-सी तड़पती हैं — दिल ख़ाली हो तो हैरत कैसी।",
   "ur": "میرے دل میں خون باقی نہیں تو عجب کیا — کہ ماہیِ بے آب (بن پانی مچھلی) کی طرح میری ہر انگلی تڑپتی ہے۔ دل کا سارا لہو (لکھنے/زخموں میں) نکل گیا؛ اب انگلیاں بن پانی مچھلی سی تڑپتی ہیں — دل خالی ہو تو حیرت کیسی۔",
   "words": {
    "en": [
     [
      "ajab",
      "a wonder, strange"
     ],
     [
      "mahi-be-aab",
      "a fish out of water"
     ],
     [
      "tadapna",
      "to writhe, to thrash"
     ]
    ],
    "hi": [
     [
      "'अजब",
      "अचरज, हैरत"
     ],
     [
      "माही-ए-बे-आब",
      "बिन-पानी मछली"
     ],
     [
      "तड़पना",
      "छटपटाना"
     ]
    ],
    "ur": [
     [
      "عجب",
      "حیرت، عجیب"
     ],
     [
      "ماہیِ بے آب",
      "بن پانی مچھلی"
     ],
     [
      "تڑپنا",
      "تڑپنا، چھٹپٹانا"
     ]
    ]
   }
  },
  {
   "en": "Your playfulness tells my whole condition; the finger is the unveiler of the secret of my hundred-fragment heart. Her coquetry gives him away, and the pointing (or henna) finger tears the veil from the secret of his shattered heart.",
   "hi": "तेरी शोख़ी ही हमारा अहवाल (हाल) कह देती है; राज़-ए-दिल-ए-सद-पारा (सौ टुकड़े दिल का राज़) की पर्दा-दर (परदा फाड़ने वाली) उँगली है। उसकी शोख़ी मेरा भेद खोल देती है; और वो (इशारे/हिना की) उँगली मेरे चूर-चूर दिल का राज़ बेपर्दा कर देती है।",
   "ur": "تیری شوخی ہی ہمارا احوال (حال) کہہ دیتی ہے؛ رازِ دلِ صد پارہ (سو ٹکڑے دل کا راز) کی پردہ در (پردہ پھاڑنے والی) انگلی ہے۔ اس کی شوخی میرا بھید کھول دیتی ہے؛ اور وہ (اشارے/حنا کی) انگلی میرے چور چور دل کا راز بے پردہ کر دیتی ہے۔",
   "words": {
    "en": [
     [
      "shokhi",
      "playfulness, pertness"
     ],
     [
      "ahval",
      "condition, state"
     ],
     [
      "raz-e-dil-e-sad-para",
      "the secret of the hundred-piece heart"
     ],
     [
      "parda-dar",
      "an unveiler"
     ]
    ],
    "hi": [
     [
      "शोख़ी",
      "शरारत, चंचलता"
     ],
     [
      "अहवाल",
      "हाल, हालत"
     ],
     [
      "राज़-ए-दिल-ए-सद-पारा",
      "सौ-टुकड़े दिल का राज़"
     ],
     [
      "पर्दा-दर",
      "परदा फाड़ने वाली"
     ]
    ],
    "ur": [
     [
      "شوخی",
      "شرارت، چنچل پن"
     ],
     [
      "احوال",
      "حال، حالت"
     ],
     [
      "رازِ دلِ صد پارہ",
      "سو ٹکڑے دل کا راز"
     ],
     [
      "پردہ در",
      "پردہ پھاڑنے والی"
     ]
    ]
   }
  },
  {
   "en": "To what degree are her delicacy and softness, that — like a rose — the finger will not come into one's grasp; only the eye can hold it. Her fingers are so fine and soft that, like a rose, they cannot be seized by the hand at all — they can only be beheld.",
   "hi": "उसकी बारीकी-ओ-नर्मी किस रुत्बे (दर्जे) की है कि — गुल की तरह — उँगली पंजे (मुट्ठी) में आती ही नहीं, बस नज़र (में) आती है। उसकी उँगलियाँ इतनी नाज़ुक और नर्म कि गुल की मानिंद हाथ में पकड़ में नहीं आतीं — सिर्फ़ देखी जा सकती हैं।",
   "ur": "اس کی باریکی و نرمی کس رتبے (درجے) کی ہے کہ — گل کی طرح — انگلی پنجے (مٹھی) میں آتی ہی نہیں، بس نظر (میں) آتی ہے۔ اس کی انگلیاں اتنی نازک اور نرم کہ گل کی مانند ہاتھ میں پکڑ میں نہیں آتیں — صرف دیکھی جا سکتی ہیں۔",
   "words": {
    "en": [
     [
      "rutba",
      "degree, rank"
     ],
     [
      "bariki",
      "fineness"
     ],
     [
      "narmi",
      "softness"
     ],
     [
      "panja",
      "the grasp, the grip"
     ]
    ],
    "hi": [
     [
      "रुत्बा",
      "दर्जा, मर्तबा"
     ],
     [
      "बारीकी",
      "बारीकी, महीनी"
     ],
     [
      "नर्मी",
      "कोमलता"
     ],
     [
      "पंजा",
      "पकड़, मुट्ठी"
     ]
    ],
    "ur": [
     [
      "رتبہ",
      "درجہ، مرتبہ"
     ],
     [
      "باریکی",
      "باریکی"
     ],
     [
      "نرمی",
      "نرمی"
     ],
     [
      "پنجہ",
      "پکڑ، مٹھی"
     ]
    ]
   }
  },
  {
   "en": "Since in the love of her eyelashes I am the one pointed at, every finger strikes me like an arrow. (A near-repetition of the earlier verse) — notorious for loving her lashes, he feels each accusing finger pierce him like a lash-arrow.",
   "hi": "उल्फ़त-ए-मिज़्गाँ (पलकों की चाहत) में जो मैं अंगुश्त-नुमा (उँगली-निशाना) हूँ, तो हर उँगली मुझे तीर के मानिंद लगती है। (पहले शेर की क़रीबी तकरार) — पलकों के इश्क़ में बदनाम, सो हर इशारे की उँगली तीर-सी चुभती है।",
   "ur": "الفتِ مژگاں (پلکوں کی چاہت) میں جو میں انگشت نما (انگلی نشانہ) ہوں، تو ہر انگلی مجھے تیر کے مانند لگتی ہے۔ (پہلے شعر کی قریبی تکرار) — پلکوں کے عشق میں بدنام، سو ہر اشارے کی انگلی تیر سی چبھتی ہے۔",
   "words": {
    "en": [
     [
      "ulfat-e-mizhgan",
      "love of the eyelashes"
     ],
     [
      "angusht-numa",
      "pointed at, notorious"
     ],
     [
      "manind",
      "like"
     ]
    ],
    "hi": [
     [
      "उल्फ़त-ए-मिज़्गाँ",
      "पलकों की चाहत"
     ],
     [
      "अंगुश्त-नुमा",
      "उँगली-निशाना, बदनाम"
     ],
     [
      "मानिंद",
      "की तरह"
     ]
    ],
    "ur": [
     [
      "الفتِ مژگاں",
      "پلکوں کی چاہت"
     ],
     [
      "انگشت نما",
      "انگلی نشانہ، بدنام"
     ],
     [
      "مانند",
      "کی طرح"
     ]
    ]
   }
  }
 ],
 "7": [
  {
   "en": "Since the drop of wine, out of sheer wonder, became self-sustaining, the measuring-lines on the goblet turned, from end to end, into a string of pearls. Amazement gave the wine-drop its own breath and life, and the graduated marks etched on the cup became a pearl-necklace — each drop a pearl. The opening verse.",
   "hi": "क़तरा-ए-मय (मय की बूँद) बस-कि हैरत से नफ़्स-परवर (ख़ुद दम भरने वाली) हो गई, तो ख़त्त-ए-जाम (प्याले पर खिंची लकीरें) सरासर रिश्ता-ए-गौहर (मोतियों की लड़ी) बन गईं। हैरत से बूँद को जान मिली; और जाम पर खिंची मापक-लकीरें गोया मोतियों की माला बन गईं। मतला।",
   "ur": "قطرۂ مے (مے کی بوند) بس کہ حیرت سے نفس پرور (خود دم بھرنے والی) ہو گئی، تو خطِ جام (پیالے پر کھنچی لکیریں) سراسر رشتۂ گہر (موتیوں کی لڑی) بن گئیں۔ حیرت سے بوند کو جان ملی؛ اور جام پر کھنچی لکیریں گویا موتیوں کی مالا بن گئیں۔ مطلع۔",
   "words": {
    "en": [
     [
      "qatra-e-mai",
      "a drop of wine"
     ],
     [
      "nafs-parvar",
      "self-nourishing, breathing"
     ],
     [
      "khatt-e-jam",
      "the lines marked on a cup"
     ],
     [
      "rishta-e-gauhar",
      "a string of pearls"
     ]
    ],
    "hi": [
     [
      "क़तरा-ए-मय",
      "मय की बूँद"
     ],
     [
      "नफ़्स-परवर",
      "ख़ुद दम भरने वाली"
     ],
     [
      "ख़त्त-ए-जाम",
      "प्याले की लकीरें"
     ],
     [
      "रिश्ता-ए-गौहर",
      "मोतियों की लड़ी"
     ]
    ],
    "ur": [
     [
      "قطرۂ مے",
      "مے کی بوند"
     ],
     [
      "نفس پرور",
      "خود دم بھرنے والی"
     ],
     [
      "خطِ جام",
      "پیالے کی لکیریں"
     ],
     [
      "رشتۂ گہر",
      "موتیوں کی لڑی"
     ]
    ]
   }
  },
  {
   "en": "See the ruin that the 'credit' of love brings: the rival heaved the sigh, yet it was with me that she grew angry. Love's perverse logic — the rival did the sighing, but she blamed the true lover for it.",
   "hi": "ए'तिबार-ए-इश्क़ (इश्क़ के भरोसे) की ख़ाना-ख़राबी (बर्बादी) देखो: आह तो ग़ैर (रक़ीब) ने की, लेकिन वो ख़फ़ा मुझ पर हुआ। इश्क़ की उलटी रीत — आह रक़ीब ने भरी, पर इल्ज़ाम सच्चे आशिक़ पर।",
   "ur": "اعتبارِ عشق (عشق کے بھروسے) کی خانہ خرابی (بربادی) دیکھو: آہ تو غیر (رقیب) نے کی، لیکن وہ خفا مجھ پر ہوا۔ عشق کی الٹی ریت — آہ رقیب نے بھری، پر الزام سچے عاشق پر۔",
   "words": {
    "en": [
     [
      "etibar-e-ishq",
      "the trust/credit of love"
     ],
     [
      "khana-kharabi",
      "ruin, devastation"
     ],
     [
      "ghair",
      "the rival"
     ],
     [
      "khafa",
      "displeased, angry"
     ]
    ],
    "hi": [
     [
      "ए'तिबार-ए-इश्क़",
      "इश्क़ का भरोसा"
     ],
     [
      "ख़ाना-ख़राबी",
      "बर्बादी"
     ],
     [
      "ग़ैर",
      "रक़ीब"
     ],
     [
      "ख़फ़ा",
      "नाराज़"
     ]
    ],
    "ur": [
     [
      "اعتبارِ عشق",
      "عشق کا بھروسا"
     ],
     [
      "خانہ خرابی",
      "بربادی"
     ],
     [
      "غیر",
      "رقیب"
     ],
     [
      "خفا",
      "ناراض"
     ]
    ]
   }
  },
  {
   "en": "The heat of wealth set fire to one's good name; in the bezel of the signet-ring, the ruby of the gem turned into a baleful star. Prosperity's warmth burns up repute, and the ruby set in the ring becomes an ill-omened star — riches corrupt and bring misfortune.",
   "hi": "गर्मी-ए-दौलत (दौलत की तपिश) नाम-ए-निको (अच्छे नाम) की आतिश-ज़न (आग लगाने वाली) बनी; ख़ाना-ए-ख़ातिम (अँगूठी के ख़ाने) में याक़ूत-ए-नगीं (नगीने का याक़ूत) अख़्तर (मनहूस सितारा) हो गया। दौलत की गर्मी नेक-नामी जला देती है; अँगूठी में जड़ा याक़ूत मनहूस सितारा बन गया — यानी दौलत बिगाड़ देती है।",
   "ur": "گرمیِ دولت (دولت کی تپش) نامِ نیکو (اچھے نام) کی آتش زن (آگ لگانے والی) بنی؛ خانۂ خاتم (انگوٹھی کے خانے) میں یاقوتِ نگیں (نگینے کا یاقوت) اختر (منحوس ستارہ) ہو گیا۔ دولت کی گرمی نیک نامی جلا دیتی ہے؛ انگوٹھی میں جڑا یاقوت منحوس ستارہ بن گیا — یعنی دولت بگاڑ دیتی ہے۔",
   "words": {
    "en": [
     [
      "garmi-e-daulat",
      "the heat of wealth"
     ],
     [
      "nam-e-niko",
      "good name, repute"
     ],
     [
      "khana-e-khatim",
      "the bezel of a signet-ring"
     ],
     [
      "akhtar",
      "a star (here, ill-omened)"
     ]
    ],
    "hi": [
     [
      "गर्मी-ए-दौलत",
      "दौलत की तपिश"
     ],
     [
      "नाम-ए-निको",
      "अच्छा नाम"
     ],
     [
      "ख़ाना-ए-ख़ातिम",
      "अँगूठी का ख़ाना"
     ],
     [
      "अख़्तर",
      "सितारा (मनहूस)"
     ]
    ],
    "ur": [
     [
      "گرمیِ دولت",
      "دولت کی تپش"
     ],
     [
      "نامِ نیکو",
      "اچھا نام"
     ],
     [
      "خانۂ خاتم",
      "انگوٹھی کا خانہ"
     ],
     [
      "اختر",
      "ستارہ (منحوس)"
     ]
    ]
   }
  },
  {
   "en": "Having lost his way in drunkenness, that mischief-natured reveller arrived; today the faded colour returned as the round of the circling goblet. The intoxicated, trouble-loving beloved came, strayed in his own drunkenness — and the lost rosiness of things revived with the passing of the wine-cup.",
   "hi": "नश्शे में गुम-कर्दा-राह (राह भटका) वो मस्त-ए-फ़ित्ना-ख़ू (फ़सादी-तबीयत मतवाला) आया; आज रंग-रफ़्ता (उड़ा हुआ रंग) दौर-ए-गर्दिश-ए-साग़र (जाम के फिरने का दौर) हो गया। मतवाला, शरारती महबूब नशे में राह भूलकर आ पहुँचा; और उड़ी हुई रंगत जाम के फिरते दौर में फिर लौट आई।",
   "ur": "نشے میں گم کردہ راہ (راہ بھٹکا) وہ مستِ فتنہ خو (فسادی طبیعت متوالا) آیا؛ آج رنگ رفتہ (اڑا ہوا رنگ) دورِ گردشِ ساغر (جام کے پھرنے کا دور) ہو گیا۔ متوالا، شرارتی محبوب نشے میں راہ بھول کر آ پہنچا؛ اور اڑی ہوئی رنگت جام کے پھرتے دور میں پھر لوٹ آئی۔",
   "words": {
    "en": [
     [
      "gum-karda-rah",
      "having lost the way"
     ],
     [
      "mast-e-fitna-khu",
      "drunk and of mischievous nature"
     ],
     [
      "rang-rafta",
      "faded/departed colour"
     ],
     [
      "daur-e-gardish-e-saghar",
      "the round of the circulating cup"
     ]
    ],
    "hi": [
     [
      "गुम-कर्दा-राह",
      "राह भटका हुआ"
     ],
     [
      "मस्त-ए-फ़ित्ना-ख़ू",
      "फ़सादी-तबीयत मतवाला"
     ],
     [
      "रंग-रफ़्ता",
      "उड़ा हुआ रंग"
     ],
     [
      "दौर-ए-गर्दिश-ए-साग़र",
      "जाम के फिरने का दौर"
     ]
    ],
    "ur": [
     [
      "گم کردہ راہ",
      "راہ بھٹکا ہوا"
     ],
     [
      "مستِ فتنہ خو",
      "فسادی طبیعت متوالا"
     ],
     [
      "رنگ رفتہ",
      "اڑا ہوا رنگ"
     ],
     [
      "دورِ گردشِ ساغر",
      "جام کے پھرنے کا دور"
     ]
    ]
   }
  },
  {
   "en": "Secretly, through pain, the black eyelashes dealt their defeat; every tiny splinter of bone became a lancet within the skin. The dark lash-arrows broke him covertly, until his very bones, shattered into fragments, pricked him from inside the skin like so many lancets.",
   "hi": "दर्द से, दर-पर्दा (छुपकर), मिज़्गाँ-सियाहाँ (काली पलकों) ने शिकस्त दी; हड्डी का रेज़ा-रेज़ा (चूरा) पोस्त (खाल) में नश्तर बन गया। काली पलक-तीरों ने चुपके से तोड़ दिया; हड्डियाँ चूर होकर खाल के अंदर नश्तर-सी चुभने लगीं।",
   "ur": "درد سے، در پردہ (چھپ کر)، مژگاں سیاہاں (کالی پلکوں) نے شکست دی؛ ہڈی کا ریزہ ریزہ (چورا) پوست (کھال) میں نشتر بن گیا۔ کالی پلک تیروں نے چپکے سے توڑ دیا؛ ہڈیاں چور ہو کر کھال کے اندر نشتر سی چبھنے لگیں۔",
   "words": {
    "en": [
     [
      "dar-parda",
      "secretly, behind the veil"
     ],
     [
      "mizhgan-siyahan",
      "black eyelashes"
     ],
     [
      "shikast",
      "defeat, breaking"
     ],
     [
      "ustukhwan",
      "bone"
     ],
     [
      "post",
      "skin"
     ],
     [
      "neshtar",
      "a lancet"
     ]
    ],
    "hi": [
     [
      "दर-पर्दा",
      "छुपकर, परदे में"
     ],
     [
      "मिज़्गाँ-सियाहाँ",
      "काली पलकें"
     ],
     [
      "शिकस्त",
      "हार, टूटना"
     ],
     [
      "उस्तुख़्वाँ",
      "हड्डी"
     ],
     [
      "पोस्त",
      "खाल"
     ],
     [
      "नश्तर",
      "नश्तर"
     ]
    ],
    "ur": [
     [
      "در پردہ",
      "چھپ کر، پردے میں"
     ],
     [
      "مژگاں سیاہاں",
      "کالی پلکیں"
     ],
     [
      "شکست",
      "ہار، ٹوٹنا"
     ],
     [
      "استخواں",
      "ہڈی"
     ],
     [
      "پوست",
      "کھال"
     ],
     [
      "نشتر",
      "نشتر"
     ]
    ]
   }
  },
  {
   "en": "Piety amounts to circling the houses of the rich; by the bead of the rosary I became a game-piece stuck in a dead corner. Asceticism is really just hovering at wealthy patrons' doors, and the prayer-bead trapped him like a backgammon piece cornered with no move left — devotion as a losing game.",
   "hi": "ज़ोहद (परहेज़गारी) तो मुनइमाँ (मालदारों) के घरों के गिर्द घूमना है; तस्बीह के दाने से मैं मोहरा-दर-शश्दर (नर्द में फँसा गोट) हो गया। ज़ोहद दरअसल दौलतमंदों के दर पर मँडराना है; और तस्बीह के दाने ने मुझे ऐसा फँसा दिया जैसे नर्द का मोहरा शश्दर (बंद ख़ाने) में अटक जाए — इबादत एक हारी हुई बाज़ी।",
   "ur": "زہد (پرہیزگاری) تو منعماں (مال داروں) کے گھروں کے گرد گھومنا ہے؛ تسبیح کے دانے سے میں مہرہ در ششدر (نرد میں پھنسا گوٹ) ہو گیا۔ زہد دراصل دولت مندوں کے در پر منڈلانا ہے؛ اور تسبیح کے دانے نے مجھے ایسا پھنسا دیا جیسے نرد کا مہرہ ششدر (بند خانے) میں اٹک جائے — عبادت ایک ہاری ہوئی بازی۔",
   "words": {
    "en": [
     [
      "zohd",
      "asceticism, piety"
     ],
     [
      "munimaan",
      "the rich"
     ],
     [
      "dana-e-tasbih",
      "the bead of the rosary"
     ],
     [
      "mohra",
      "a game-piece"
     ],
     [
      "shash-dar",
      "a blocked, unwinnable position in backgammon"
     ]
    ],
    "hi": [
     [
      "ज़ोहद",
      "परहेज़गारी, तक़वा"
     ],
     [
      "मुनइमाँ",
      "मालदार लोग"
     ],
     [
      "दाना-ए-तस्बीह",
      "तस्बीह का दाना"
     ],
     [
      "मोहरा",
      "नर्द का गोट"
     ],
     [
      "शश्दर",
      "नर्द का बंद/हारा ख़ाना"
     ]
    ],
    "ur": [
     [
      "زہد",
      "پرہیزگاری، تقوی"
     ],
     [
      "منعماں",
      "مال دار لوگ"
     ],
     [
      "دانۂ تسبیح",
      "تسبیح کا دانہ"
     ],
     [
      "مہرہ",
      "نرد کا گوٹ"
     ],
     [
      "ششدر",
      "نرد کا بند/ہارا خانہ"
     ]
    ]
   }
  },
  {
   "en": "O surge of frenzy that springs from the self-restraint of the unwithered, spirited ones — you are the intoxication of wine, only a shade more delicate. The madness born when lively spirits hold themselves in check is wine's own intoxication, raised one subtle degree finer. A deliberately rarefied verse.",
   "hi": "ऐ जोश-ए-जुनूँ, जो ना-अफ़्सुर्दागाँ (मुरझाए नहीं, ज़िंदा-दिल लोगों) के हाल को ज़ब्त करने से उठता है — तू मय का नश्शा ही है, बस एक पर्दा और नाज़ुक-तर (महीन)। ज़िंदा-दिलों के ख़ुद को रोकने से जो जुनून फूटता है, वो मय की मस्ती ही है — बस एक दर्जा और बारीक। जान-बूझकर गहरा-पेचीदा शेर।",
   "ur": "اے جوشِ جنوں، جو نا افسردگاں (مرجھائے نہیں، زندہ دل لوگوں) کے حال کو ضبط کرنے سے اٹھتا ہے — تو مے کا نشہ ہی ہے، بس ایک پردہ اور نازک تر (مہین)۔ زندہ دلوں کے خود کو روکنے سے جو جنون پھوٹتا ہے، وہ مے کی مستی ہی ہے — بس ایک درجہ اور باریک۔ جان بوجھ کر گہرا پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "zabt",
      "self-restraint"
     ],
     [
      "na-afsurdagan",
      "the un-withered, the spirited"
     ],
     [
      "josh-e-junun",
      "the surge of madness"
     ],
     [
      "yak-parda nazuk-tar",
      "one degree/veil more delicate"
     ]
    ],
    "hi": [
     [
      "ज़ब्त",
      "आत्म-संयम"
     ],
     [
      "ना-अफ़्सुर्दागाँ",
      "ज़िंदा-दिल, न मुरझाए"
     ],
     [
      "जोश-ए-जुनूँ",
      "जुनून का उबाल"
     ],
     [
      "यक-पर्दा नाज़ुक-तर",
      "एक दर्जा और महीन"
     ]
    ],
    "ur": [
     [
      "ضبط",
      "خود ضبطی"
     ],
     [
      "نا افسردگاں",
      "زندہ دل، نہ مرجھائے"
     ],
     [
      "جوشِ جنوں",
      "جنون کا ابال"
     ],
     [
      "یک پردہ نازک تر",
      "ایک درجہ اور مہین"
     ]
    ]
   }
  },
  {
   "en": "In this garden, whoever raised its head with deep roots, Asad, was made moist-tongued by the universal bounty of the Cup-bearer of Kausar. In the garden of the world, whatever took root and grew was watered and graced by the all-giving hand of the heavenly Cup-bearer. The closing verse.",
   "hi": "इस चमन (दुनिया) में जिसने भी रेशा-दारी (जड़ पकड़कर) से सर खींचा (उगा), असद, वो साक़ी-ए-कौसर (कौसर के साक़ी) के लुत्फ़-ए-आम (आम इनायत) से तर-ज़बान (सेराब/शादाब) हो गया। दुनिया के चमन में जो भी जड़ जमाकर उभरा, उसे कौसर के साक़ी की आम बख़्शिश ने सेराब कर दिया। मक़ता।",
   "ur": "اس چمن (دنیا) میں جس نے بھی ریشہ داری (جڑ پکڑ کر) سے سر کھینچا (اگا)، اسد، وہ ساقیِ کوثر (کوثر کے ساقی) کے لطفِ عام (عام عنایت) سے تر زبان (سیراب/شاداب) ہو گیا۔ دنیا کے چمن میں جو بھی جڑ جما کر ابھرا، اسے کوثر کے ساقی کی عام بخشش نے سیراب کر دیا۔ مقطع۔",
   "words": {
    "en": [
     [
      "resha-dari",
      "having roots/fibres"
     ],
     [
      "sar khencha",
      "raised its head, sprouted"
     ],
     [
      "tar-zaban",
      "moist-tongued, refreshed/eloquent"
     ],
     [
      "lutf-e-aam",
      "universal bounty"
     ],
     [
      "saqi-e-kausar",
      "the Cup-bearer of Kausar (the heavenly fountain)"
     ]
    ],
    "hi": [
     [
      "रेशा-दारी",
      "जड़ पकड़ना"
     ],
     [
      "सर खींचना",
      "उगना, सर उठाना"
     ],
     [
      "तर-ज़बान",
      "सेराब, शादाब"
     ],
     [
      "लुत्फ़-ए-आम",
      "आम इनायत"
     ],
     [
      "साक़ी-ए-कौसर",
      "कौसर का साक़ी"
     ]
    ],
    "ur": [
     [
      "ریشہ داری",
      "جڑ پکڑنا"
     ],
     [
      "سر کھینچنا",
      "اگنا، سر اٹھانا"
     ],
     [
      "تر زبان",
      "سیراب، شاداب"
     ],
     [
      "لطفِ عام",
      "عام عنایت"
     ],
     [
      "ساقیِ کوثر",
      "کوثر کا ساقی"
     ]
    ]
   }
  }
 ],
 "8": [
  {
   "en": "The heedless one preens, deluded that its grace is its own — yet here not even the tuft of grass is without the comb of the morning breeze. Nothing is self-adorned: just as the breeze (saba) 'combs' the grass into shape, every beauty owes its arrangement to something outside itself. A deliberately knotted opening.",
   "hi": "ग़ाफ़िल नाज़ के वहम में ख़ुद-आरा (ख़ुद को सँवारने वाला) बना है; वरना यहाँ घास का तुर्रा (गुच्छा) भी सबा (सहर की हवा) की कंघी के बग़ैर नहीं। कोई हुस्न ख़ुद-साख़्ता नहीं — जैसे सबा घास को सँवारती है, हर सजावट किसी और के दम से है। एक जान-बूझकर पेचीदा मतला।",
   "ur": "غافل ناز کے وہم میں خود آرا (خود کو سنوارنے والا) بنا ہے؛ ورنہ یہاں گھاس کا طرہ (گچھا) بھی صبا (سحر کی ہوا) کی کنگھی کے بغیر نہیں۔ کوئی حسن خود ساختہ نہیں — جیسے صبا گھاس کو سنوارتی ہے، ہر سجاوٹ کسی اور کے دم سے ہے۔ ایک جان بوجھ کر پیچیدہ مطلع۔",
   "words": {
    "en": [
     [
      "ghafil",
      "heedless"
     ],
     [
      "vahm-e-naz",
      "the delusion of coquetry"
     ],
     [
      "khud-ara",
      "self-adorning"
     ],
     [
      "shana-e-saba",
      "the comb of the morning breeze"
     ],
     [
      "turra",
      "a tuft, a forelock"
     ]
    ],
    "hi": [
     [
      "ग़ाफ़िल",
      "बेख़बर"
     ],
     [
      "वहम-ए-नाज़",
      "नाज़ का भ्रम"
     ],
     [
      "ख़ुद-आरा",
      "ख़ुद को सँवारने वाला"
     ],
     [
      "शाना-ए-सबा",
      "सबा की कंघी"
     ],
     [
      "तुर्रा",
      "गुच्छा, कलग़ी"
     ]
    ],
    "ur": [
     [
      "غافل",
      "بے خبر"
     ],
     [
      "وہمِ ناز",
      "ناز کا وہم"
     ],
     [
      "خود آرا",
      "خود کو سنوارنے والا"
     ],
     [
      "شانۂ صبا",
      "صبا کی کنگھی"
     ],
     [
      "طرہ",
      "گچھا، کلغی"
     ]
    ]
   }
  },
  {
   "en": "Do not expect the pleasure of fulfilled desire from the assembly of the cup — for joy is a quarry that has already sprung free of that snaring-ground. The wine-gathering can't deliver true contentment; 'colour'/delight is game that has leapt clear of its trap and won't be caught there.",
   "hi": "बज़्म-ए-क़दह (प्याले की महफ़िल) से ऐश-ए-तमन्ना (मुराद पूरी होने का मज़ा) की उम्मीद न रख, कि रंग (ख़ुशी) तो उस दाम-गाह (जाल-ज़मीन) के दाम से छूटकर भागा हुआ शिकार है। मय-महफ़िल सच्ची तसल्ली नहीं देती; ख़ुशी वो शिकार है जो उस जाल से निकल भागा।",
   "ur": "بزمِ قدح (پیالے کی محفل) سے عیشِ تمنا (مراد پوری ہونے کا مزا) کی امید نہ رکھ، کہ رنگ (خوشی) تو اس دام گاہ (جال زمین) کے دام سے چھوٹ کر بھاگا ہوا شکار ہے۔ مے محفل سچی تسلی نہیں دیتی؛ خوشی وہ شکار ہے جو اس جال سے نکل بھاگا۔",
   "words": {
    "en": [
     [
      "bazm-e-qadah",
      "the assembly of the cup"
     ],
     [
      "aish-e-tamanna",
      "the pleasure of (fulfilled) desire"
     ],
     [
      "said",
      "prey, quarry"
     ],
     [
      "dam-gah",
      "the snaring-ground"
     ]
    ],
    "hi": [
     [
      "बज़्म-ए-क़दह",
      "प्याले की महफ़िल"
     ],
     [
      "ऐश-ए-तमन्ना",
      "मुराद का मज़ा"
     ],
     [
      "सैद",
      "शिकार"
     ],
     [
      "दाम-गाह",
      "जाल बिछाने की जगह"
     ]
    ],
    "ur": [
     [
      "بزمِ قدح",
      "پیالے کی محفل"
     ],
     [
      "عیشِ تمنا",
      "مراد کا مزا"
     ],
     [
      "صید",
      "شکار"
     ],
     [
      "دام گاہ",
      "جال بچھانے کی جگہ"
     ]
    ]
   }
  },
  {
   "en": "If mercy should accept it, that is no far-fetched thing — the point is: out of true shame, do not offer excuses for your sin. Genuine contrition, not alibis, is what draws forgiveness; own the sin rather than explain it away.",
   "hi": "रहमत अगर क़ुबूल कर ले तो क्या बईद (दूर की बात) है — बात ये है कि शर्मिंदगी (सच्ची नदामत) से गुनाह का उज़्र (बहाना) न करना। सच्ची शर्म ही बख़्शिश खींचती है, बहाने नहीं; गुनाह को मानो, उसकी सफ़ाई मत दो।",
   "ur": "رحمت اگر قبول کر لے تو کیا بعید (دور کی بات) ہے — بات یہ ہے کہ شرمندگی (سچی ندامت) سے گناہ کا عذر (بہانہ) نہ کرنا۔ سچی شرم ہی بخشش کھینچتی ہے، بہانے نہیں؛ گناہ کو مانو، اس کی صفائی مت دو۔",
   "words": {
    "en": [
     [
      "rahmat",
      "mercy"
     ],
     [
      "baid",
      "far-fetched, unlikely"
     ],
     [
      "sharmindagi",
      "shame, contrition"
     ],
     [
      "uzr",
      "an excuse"
     ],
     [
      "gunah",
      "sin"
     ]
    ],
    "hi": [
     [
      "रहमत",
      "दया, मेहर"
     ],
     [
      "बईद",
      "दूर की बात, असंभव"
     ],
     [
      "शर्मिंदगी",
      "नदामत, शर्म"
     ],
     [
      "उज़्र",
      "बहाना"
     ],
     [
      "गुनाह",
      "पाप"
     ]
    ],
    "ur": [
     [
      "رحمت",
      "رحمت، مہر"
     ],
     [
      "بعید",
      "دور کی بات، بعید"
     ],
     [
      "شرمندگی",
      "ندامت، شرم"
     ],
     [
      "عذر",
      "بہانہ"
     ],
     [
      "گناہ",
      "گناہ"
     ]
    ]
   }
  },
  {
   "en": "With what joy I go to the place of execution — for the skirt of my sight is already full of flowers at the thought of the wounds to come! Anticipating the beloved's wounds, his gaze blooms: each coming wound is a red flower filling the hem of his eyes.",
   "hi": "मक़्तल (क़त्लगाह) को मैं किस नशात (ख़ुशी) से जाता हूँ — कि ज़ख़्म के ख़याल से मेरी निगाह का दामन पुर-गुल (फूलों से भरा) है! आने वाले ज़ख़्मों की आस में निगाह खिल उठती है; हर ज़ख़्म एक सुर्ख़ फूल, जो आँखों के दामन में भरा है।",
   "ur": "مقتل (قتل گاہ) کو میں کس نشاط (خوشی) سے جاتا ہوں — کہ زخم کے خیال سے میری نگاہ کا دامن پر گل (پھولوں سے بھرا) ہے! آنے والے زخموں کی آس میں نگاہ کھل اٹھتی ہے؛ ہر زخم ایک سرخ پھول، جو آنکھوں کے دامن میں بھرا ہے۔",
   "words": {
    "en": [
     [
      "maqtal",
      "a place of execution"
     ],
     [
      "nashat",
      "joy"
     ],
     [
      "pur-gul",
      "full of flowers"
     ],
     [
      "khayal-e-zakhm",
      "the thought of wounds"
     ],
     [
      "daman-e-nigah",
      "the skirt/hem of the gaze"
     ]
    ],
    "hi": [
     [
      "मक़्तल",
      "क़त्लगाह"
     ],
     [
      "नशात",
      "ख़ुशी"
     ],
     [
      "पुर-गुल",
      "फूलों से भरा"
     ],
     [
      "ख़याल-ए-ज़ख्म",
      "ज़ख़्म का ख़याल"
     ],
     [
      "दामन-ए-निगाह",
      "निगाह का दामन"
     ]
    ],
    "ur": [
     [
      "مقتل",
      "قتل گاہ"
     ],
     [
      "نشاط",
      "خوشی"
     ],
     [
      "پر گل",
      "پھولوں سے بھرا"
     ],
     [
      "خیالِ زخم",
      "زخم کا خیال"
     ],
     [
      "دامنِ نگاہ",
      "نگاہ کا دامن"
     ]
    ]
   }
  },
  {
   "en": "My life hangs on the longing for a single warm glance, Asad; the moth is the advocate pleading your petitioner's case. His whole existence begs one ardent look; the moth, who burns for the flame, argues the cause of the lover seeking justice from the beloved.",
   "hi": "जाँ एक निगह-ए-गर्म (गर्मजोश नज़र) की हवा (चाहत) में है, असद; परवाना तेरे दाद-ख़्वाह (इंसाफ़ माँगने वाले) का वकील है। उनकी जान बस एक गर्म निगाह को तरसती है; और परवाना — जो शोले पर जलता है — तुझसे इंसाफ़ माँगने वाले आशिक़ की पैरवी करता है।",
   "ur": "جاں ایک نگہِ گرم (گرم جوش نظر) کی ہوا (چاہت) میں ہے، اسد؛ پروانہ تیرے داد خواہ (انصاف مانگنے والے) کا وکیل ہے۔ ان کی جان بس ایک گرم نگاہ کو ترستی ہے؛ اور پروانہ — جو شعلے پر جلتا ہے — تجھ سے انصاف مانگنے والے عاشق کی پیروی کرتا ہے۔",
   "words": {
    "en": [
     [
      "hava",
      "longing, desire"
     ],
     [
      "nigah-e-garm",
      "a warm/ardent glance"
     ],
     [
      "parwana",
      "a moth"
     ],
     [
      "vakil",
      "an advocate"
     ],
     [
      "dad-khwah",
      "a seeker of justice, a petitioner"
     ]
    ],
    "hi": [
     [
      "हवा",
      "चाहत, आरज़ू"
     ],
     [
      "निगह-ए-गर्म",
      "गर्मजोश निगाह"
     ],
     [
      "परवाना",
      "पतंगा"
     ],
     [
      "वकील",
      "पैरोकार"
     ],
     [
      "दाद-ख़्वाह",
      "इंसाफ़ माँगने वाला"
     ]
    ],
    "ur": [
     [
      "ہوا",
      "چاہت، آرزو"
     ],
     [
      "نگہِ گرم",
      "گرم جوش نگاہ"
     ],
     [
      "پروانہ",
      "پروانہ"
     ],
     [
      "وکیل",
      "پیروکار"
     ],
     [
      "داد خواہ",
      "انصاف مانگنے والا"
     ]
    ]
   }
  },
  {
   "en": "Every mote of my sigh is a peacock in the royal stirrup; O Lord, my breath is the dust of what manifestation-ground? Each speck of his sigh attends like a peacock in a king's escort — so from what glorious court, he wonders, does the very dust of his breath come? The title verse.",
   "hi": "मेरी आह का हर ज़र्रा रिकाब (रकाब) में ताऊस (मोर) है; या रब, मेरा नफ़स (साँस) किस जल्वा-गाह (तजल्ली की जगह) का ग़ुबार है? आह का हर कण किसी शाही जुलूस के मोर-सा; तो या रब, उनकी साँस आख़िर किस शानदार दरबार की धूल है? उन्वानी शेर।",
   "ur": "میری آہ کا ہر ذرہ رکاب میں طاؤس (مور) ہے؛ یا رب، میرا نفس (سانس) کس جلوہ گاہ (تجلی کی جگہ) کا غبار ہے؟ آہ کا ہر کن کسی شاہی جلوس کے مور سا؛ تو یا رب، ان کی سانس آخر کس شاندار دربار کی دھول ہے؟ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "taus",
      "a peacock"
     ],
     [
      "dar-rikab",
      "in the stirrup (in royal attendance)"
     ],
     [
      "zarra",
      "a mote"
     ],
     [
      "nafas",
      "breath"
     ],
     [
      "jalwa-gah",
      "a place of manifestation/display"
     ]
    ],
    "hi": [
     [
      "ताऊस",
      "मोर"
     ],
     [
      "दर-रिकाब",
      "रकाब में, शाही संगत में"
     ],
     [
      "ज़र्रा",
      "कण"
     ],
     [
      "नफ़स",
      "साँस"
     ],
     [
      "जल्वा-गाह",
      "तजल्ली की जगह"
     ]
    ],
    "ur": [
     [
      "طاؤس",
      "مور"
     ],
     [
      "در رکاب",
      "رکاب میں، شاہی سنگت میں"
     ],
     [
      "ذرہ",
      "ذرہ"
     ],
     [
      "نفس",
      "سانس"
     ],
     [
      "جلوہ گاہ",
      "تجلی کی جگہ"
     ]
    ]
   }
  },
  {
   "en": "Those worn out by seeing are the ones who withdraw to a corner of the assembly; the wine-flask is the blister on the foot of the gaze. The eye, footsore from endless looking, finds the flask as its blister — and the exhausted lookers retreat into seclusion within the gathering. A rarefied verse.",
   "hi": "दीद (देखने) से थके हुए लोग बज़्म में उज़्लत-गुज़ीं (गोशा-नशीन) हैं; मीना-ए-मय (मय की सुराही) निगाह के पाँव का आबला (छाला) है। देखते-देखते थकी आँख का छाला ही गोया मय-सुराही; और देखने से निढाल लोग महफ़िल में एक कोने में सिमट जाते हैं।",
   "ur": "دید (دیکھنے) سے تھکے ہوئے لوگ بزم میں عزلت گزیں (گوشہ نشیں) ہیں؛ مینائے مے (مے کی صراحی) نگاہ کے پاؤں کا آبلہ (چھالا) ہے۔ دیکھتے دیکھتے تھکی آنکھ کا چھالا ہی گویا مے صراحی؛ اور دیکھنے سے نڈھال لوگ محفل میں ایک کونے میں سمٹ جاتے ہیں۔",
   "words": {
    "en": [
     [
      "uzlat-guzin",
      "one who chooses seclusion"
     ],
     [
      "vamandagan-e-did",
      "those worn out by seeing"
     ],
     [
      "mina-e-may",
      "the wine-flask"
     ],
     [
      "abla",
      "a blister"
     ],
     [
      "pa-e-nigah",
      "the foot of the gaze"
     ]
    ],
    "hi": [
     [
      "उज़्लत-गुज़ीं",
      "गोशा-नशीं, एकांत चुनने वाला"
     ],
     [
      "वामांदागान-ए-दीद",
      "देखने से थके लोग"
     ],
     [
      "मीना-ए-मय",
      "मय की सुराही"
     ],
     [
      "आबला",
      "छाला"
     ],
     [
      "पा-ए-निगाह",
      "निगाह का पाँव"
     ]
    ],
    "ur": [
     [
      "عزلت گزیں",
      "گوشہ نشیں"
     ],
     [
      "واماندگانِ دید",
      "دیکھنے سے تھکے لوگ"
     ],
     [
      "مینائے مے",
      "مے کی صراحی"
     ],
     [
      "آبلہ",
      "چھالا"
     ],
     [
      "پائے نگاہ",
      "نگاہ کا پاؤں"
     ]
    ]
   }
  },
  {
   "en": "At every step, from blisters, the heart lies pressed beneath the foot; what fear have the people of pain of a hard road? Each stride brings blisters, the heart trodden underfoot with them — but those who live in pain do not dread rough going.",
   "hi": "हर गाम (क़दम) पर आबले से दिल क़दम के नीचे (दबा) है; अहल-ए-दर्द (दर्द वालों) को सख़्ती-ए-राह (रास्ते की कठिनाई) का क्या ख़ौफ़? हर क़दम छाले लाता है और दिल उनके साथ पाँव तले दबता है; पर जो दर्द में जीते हैं वो ऊबड़-खाबड़ राह से नहीं डरते।",
   "ur": "ہر گام (قدم) پر آبلے سے دل قدم کے نیچے (دبا) ہے؛ اہلِ درد (درد والوں) کو سختیِ راہ (راستے کی مشکل) کا کیا خوف؟ ہر قدم چھالے لاتا ہے اور دل ان کے ساتھ پاؤں تلے دبتا ہے؛ پر جو درد میں جیتے ہیں وہ اوبڑ کھابڑ راہ سے نہیں ڈرتے۔",
   "words": {
    "en": [
     [
      "gam",
      "a step"
     ],
     [
      "abla",
      "a blister"
     ],
     [
      "dar-tah-e-qadam",
      "beneath the foot"
     ],
     [
      "bim",
      "fear"
     ],
     [
      "ahl-e-dard",
      "the people of pain"
     ],
     [
      "sakhti-e-rah",
      "the hardness of the road"
     ]
    ],
    "hi": [
     [
      "गाम",
      "क़दम"
     ],
     [
      "आबला",
      "छाला"
     ],
     [
      "दर-तह-ए-क़दम",
      "क़दम के नीचे"
     ],
     [
      "बीम",
      "डर"
     ],
     [
      "अहल-ए-दर्द",
      "दर्द वाले"
     ],
     [
      "सख़्ती-ए-राह",
      "राह की कठिनाई"
     ]
    ],
    "ur": [
     [
      "گام",
      "قدم"
     ],
     [
      "آبلہ",
      "چھالا"
     ],
     [
      "در تہِ قدم",
      "قدم کے نیچے"
     ],
     [
      "بیم",
      "ڈر"
     ],
     [
      "اہلِ درد",
      "درد والے"
     ],
     [
      "سختیِ راہ",
      "راہ کی مشکل"
     ]
    ]
   }
  },
  {
   "en": "The collar of love's humility bears the mark of her coquetry; I am the mirror of the jaunty tilt of her cap. The humble lover's torn collar carries the imprint of the beloved's proud grace, and he reflects, like a mirror, the cocked angle of her cap — the very emblem of her haughty bearing. The closing verse.",
   "hi": "जेब-ए-नियाज़-ए-इश्क़ (इश्क़ की आजिज़ी का गिरेबान) नाज़ का निशाँ-दार (निशान लिए हुए) है; मैं तर्फ़-ए-कुलाह (टोपी के कोने) के शिकस्तन (तिरछे झुकाव) का आईना हूँ। आजिज़ आशिक़ के गिरेबान पर महबूब के नाज़ की छाप है; और मैं उसकी टोपी के बाँके तिरछेपन — यानी उसके ग़ुरूर — का आईना हूँ। मक़ता।",
   "ur": "جیبِ نیازِ عشق (عشق کی عاجزی کا گریبان) ناز کا نشاں دار (نشان لیے ہوئے) ہے؛ میں طرفِ کلاہ (ٹوپی کے کونے) کے شکستن (ترچھے جھکاؤ) کا آئینہ ہوں۔ عاجز عاشق کے گریبان پر محبوب کے ناز کی چھاپ ہے؛ اور میں اس کی ٹوپی کے بانکے ترچھے پن — یعنی اس کے غرور — کا آئینہ ہوں۔ مقطع۔",
   "words": {
    "en": [
     [
      "jeb",
      "the collar"
     ],
     [
      "niyaz-e-ishq",
      "the humility of love"
     ],
     [
      "nishan-dar",
      "bearing a mark"
     ],
     [
      "shikastan-e-tarf-e-kulah",
      "the (jaunty) bending of the cap's edge"
     ]
    ],
    "hi": [
     [
      "जेब",
      "गिरेबान"
     ],
     [
      "नियाज़-ए-इश्क़",
      "इश्क़ की आजिज़ी"
     ],
     [
      "निशाँ-दार",
      "निशान लिए"
     ],
     [
      "तर्फ़-ए-कुलाह",
      "टोपी का कोना (बाँकपन)"
     ]
    ],
    "ur": [
     [
      "جیب",
      "گریبان"
     ],
     [
      "نیازِ عشق",
      "عشق کی عاجزی"
     ],
     [
      "نشاں دار",
      "نشان لیے"
     ],
     [
      "طرفِ کلاہ",
      "ٹوپی کا کونہ (بانکپن)"
     ]
    ]
   }
  }
 ],
 "9": [
  {
   "en": "A wound for a gift, a diamond for a present, the liver's scar for an offering — congratulations, Asad: the comforter of the pain-stricken soul has arrived! The famous verb-less opener: the 'sympathiser' comes bearing not solace but fresh torment — wounds, diamond-dust (rubbed into wounds), scars — and that, bitterly, is cause for congratulation. The opening verse.",
   "hi": "ज़ख़्म तोहफ़ा, अल्मास (हीरा) अरमुग़ाँ, दाग़-ए-जिगर हदिया — मुबारकबाद, असद: ग़म-ख़्वार-ए-जान-ए-दर्दमंद (दुखी जान का हमदर्द) आ गया! मशहूर बे-फ़अल मतला: ‘हमदर्द’ तसल्ली नहीं, ताज़ा अज़ाब लाता है — ज़ख़्म, हीरे का बुरादा (ज़ख़्म में भरने को), दाग़ — और तंज़न यही मुबारकबाद के लायक़। मतला।",
   "ur": "زخم تحفہ، الماس (ہیرا) ارمغاں، داغِ جگر ہدیہ — مبارک باد، اسد: غم خوارِ جانِ دردمند (دکھی جان کا ہمدرد) آ گیا! مشہور بے فعل مطلع: ‘ہمدرد’ تسلی نہیں، تازہ عذاب لاتا ہے — زخم، ہیرے کا بُرادہ (زخم میں بھرنے کو)، داغ — اور طنزاً یہی مبارک باد کے لائق۔ مطلع۔",
   "words": {
    "en": [
     [
      "jarahat",
      "a wound"
     ],
     [
      "almas",
      "a diamond (its dust rubbed into wounds)"
     ],
     [
      "armughan",
      "a present"
     ],
     [
      "dagh-e-jigar",
      "the scar of the liver"
     ],
     [
      "gham-khwar",
      "a comforter, a sympathiser"
     ]
    ],
    "hi": [
     [
      "जराहत",
      "ज़ख़्म"
     ],
     [
      "अल्मास",
      "हीरा (बुरादा ज़ख़्म में)"
     ],
     [
      "अरमुग़ाँ",
      "भेंट, तोहफ़ा"
     ],
     [
      "दाग़-ए-जिगर",
      "जिगर का दाग़"
     ],
     [
      "ग़म-ख़्वार",
      "हमदर्द"
     ]
    ],
    "ur": [
     [
      "جراحت",
      "زخم"
     ],
     [
      "الماس",
      "ہیرا (برادہ زخم میں)"
     ],
     [
      "ارمغاں",
      "تحفہ، سوغات"
     ],
     [
      "داغِ جگر",
      "جگر کا داغ"
     ],
     [
      "غم خوار",
      "ہمدرد"
     ]
    ]
   }
  },
  {
   "en": "Madness ablaze, the waiting hot, and the lament came as a lasso of restlessness; the heart's black core rose to the lip, chained in the smoke of burnt wild rue. A storm of inner burning and bondage: frenzy, feverish waiting, a wail that snares like a noose, and the suvaida (the heart's dark centre) driven up to the lips, fettered by the smoke of the spand burnt against the evil eye. Deliberately obscure.",
   "hi": "जुनून गर्म, इंतिज़ार तपता, और नाला बेताबी की कमंद बनकर आया; सुवैदा (दिल का काला नुक़्ता) लब तक ज़ंजीरी-ए-दूद-ए-सिपंद (इसपंद के धुएँ में जकड़ा) आया। अंदरूनी जलन और जकड़न का तूफ़ान: जुनून, तपता इंतिज़ार, फंदे-सी फ़रियाद, और दिल का स्याह मरकज़ लबों तक उठा — उस इसपंद के धुएँ में बँधा जो नज़र-ए-बद से बचाने को जलाया जाता है।",
   "ur": "جنون گرم، انتظار تپتا، اور نالہ بے تابی کی کمند بن کر آیا؛ سویدا (دل کا کالا نقطہ) لب تک زنجیریِ دودِ سپند (اسپند کے دھوئیں میں جکڑا) آیا۔ اندرونی جلن اور جکڑن کا طوفان: جنون، تپتا انتظار، پھندے سی فریاد، اور دل کا سیاہ مرکز لبوں تک اٹھا — اس اسپند کے دھوئیں میں بندھا جو نظرِ بد سے بچانے کو جلایا جاتا ہے۔",
   "words": {
    "en": [
     [
      "junun",
      "madness"
     ],
     [
      "kamand",
      "a lasso, a noose"
     ],
     [
      "suvaida",
      "the black spot/core of the heart"
     ],
     [
      "za-lab",
      "up to the lip"
     ],
     [
      "dud-e-sipand",
      "the smoke of burnt wild rue (against the evil eye)"
     ]
    ],
    "hi": [
     [
      "जुनूँ",
      "पागलपन"
     ],
     [
      "कमंद",
      "फंदा, कमंद"
     ],
     [
      "सुवैदा",
      "दिल का काला नुक़्ता/मरकज़"
     ],
     [
      "ता-ब-लब",
      "लब तक"
     ],
     [
      "दूद-ए-सिपंद",
      "इसपंद का धुआँ"
     ]
    ],
    "ur": [
     [
      "جنوں",
      "پاگل پن"
     ],
     [
      "کمند",
      "پھندا، کمند"
     ],
     [
      "سویدا",
      "دل کا کالا نقطہ/مرکز"
     ],
     [
      "تا بہ لب",
      "لب تک"
     ],
     [
      "دودِ سپند",
      "اسپند کا دھواں"
     ]
    ]
   }
  },
  {
   "en": "To welcome the star-scattering moon, the spectacle came mirror-bound into the realm of the mirror, through the eyes. Abstruse: to receive the beloved — a moon that showers stars — the dazzled eyes, themselves like mirrors, took in her image, so the whole 'country of the mirror' filled with the bound reflection of that spectacle.",
   "hi": "मह-ए-अख़्तर-फ़शाँ (तारे बिखेरते चाँद) के इस्तिक़बाल (स्वागत) के लिए, आँखों से, तमाशा किश्वर-ए-आईना (आईने के मुल्क) में आईना-बंद (आईने में क़ैद) होकर आया। पेचीदा: तारे बरसाते चाँद-से महबूब के इस्तक़बाल को, चौंधियाई आँखें — जो ख़ुद आईना-सी हैं — उसका अक्स यूँ थाम लेती हैं कि सारा ‘आईने का मुल्क’ उस नज़ारे के बँधे अक्स से भर जाता है।",
   "ur": "ماہِ اختر فشاں (تارے بکھیرتے چاند) کے استقبال (خیر مقدم) کے لیے، آنکھوں سے، تماشا کشورِ آئینہ (آئینے کے ملک) میں آئینہ بند (آئینے میں قید) ہو کر آیا۔ پیچیدہ: تارے برساتے چاند سے محبوب کے استقبال کو، چوندھیائی آنکھیں — جو خود آئینہ سی ہیں — اس کا عکس یوں تھام لیتی ہیں کہ سارا ‘آئینے کا ملک’ اس نظارے کے بندھے عکس سے بھر جاتا ہے۔",
   "words": {
    "en": [
     [
      "mah-e-akhtar-fishan",
      "the star-scattering moon"
     ],
     [
      "istiqbal",
      "welcoming, reception"
     ],
     [
      "tamasha",
      "a spectacle"
     ],
     [
      "kishwar-e-aaina",
      "the realm of the mirror"
     ]
    ],
    "hi": [
     [
      "मह-ए-अख़्तर-फ़शाँ",
      "तारे बिखेरता चाँद"
     ],
     [
      "इस्तिक़बाल",
      "स्वागत"
     ],
     [
      "तमाशा",
      "नज़ारा"
     ],
     [
      "किश्वर-ए-आईना",
      "आईने का मुल्क"
     ]
    ],
    "ur": [
     [
      "ماہِ اختر فشاں",
      "تارے بکھیرتا چاند"
     ],
     [
      "استقبال",
      "خیر مقدم"
     ],
     [
      "تماشا",
      "نظارہ"
     ],
     [
      "کشورِ آئینہ",
      "آئینے کا ملک"
     ]
    ]
   }
  },
  {
   "en": "From her neglect, from my own suspicion — rather, from my sheer tenacity of life — her unveiled coquettish glance came to fear doing harm. Her indifference, his mistrust, and above all his stubborn refusal to die made even her bold, bare glance afraid its arrows would fail to finish him.",
   "hi": "तग़ाफ़ुल, बद-गुमानी, बल्कि मेरी सख़्त-जानी (जल्दी न मरने) से, निगाह-ए-बे-हिजाब-ए-नाज़ (बे-पर्दा नाज़ की निगाह) को बीम-ए-गज़ंद (नुक़्सान का डर) आ गया। उसकी बे-रुख़ी, मेरा शक, और सबसे बढ़कर मेरा न मरना — इन सबसे उसकी बेबाक, बे-पर्दा निगाह भी डरने लगी कि उसके तीर काम न आएँ।",
   "ur": "تغافل، بد گمانی، بلکہ میری سخت جانی (جلدی نہ مرنے) سے، نگاہِ بے حجابِ ناز (بے پردہ ناز کی نگاہ) کو بیمِ گزند (نقصان کا ڈر) آ گیا۔ اس کی بے رخی، میرا شک، اور سب سے بڑھ کر میرا نہ مرنا — ان سب سے اس کی بے باک، بے پردہ نگاہ بھی ڈرنے لگی کہ اس کے تیر کام نہ آئیں۔",
   "words": {
    "en": [
     [
      "taghaful",
      "neglect"
     ],
     [
      "bad-gumani",
      "suspicion"
     ],
     [
      "sakht-jani",
      "tenacity of life, hard to kill"
     ],
     [
      "nigah-e-be-hijab-e-naz",
      "the unveiled glance of coquetry"
     ],
     [
      "bim-e-gazand",
      "fear of harm"
     ]
    ],
    "hi": [
     [
      "तग़ाफ़ुल",
      "बे-रुख़ी"
     ],
     [
      "बद-गुमानी",
      "शक"
     ],
     [
      "सख़्त-जानी",
      "जल्दी न मरना"
     ],
     [
      "निगाह-ए-बे-हिजाब-ए-नाज़",
      "बे-पर्दा नाज़ की निगाह"
     ],
     [
      "बीम-ए-गज़ंद",
      "नुक़्सान का डर"
     ]
    ],
    "ur": [
     [
      "تغافل",
      "بے رخی"
     ],
     [
      "بد گمانی",
      "شک"
     ],
     [
      "سخت جانی",
      "جلدی نہ مرنا"
     ],
     [
      "نگاہِ بے حجابِ ناز",
      "بے پردہ ناز کی نگاہ"
     ],
     [
      "بیمِ گزند",
      "نقصان کا ڈر"
     ]
    ]
   }
  },
  {
   "en": "The space of the rose's smile is cramped and the taste for pleasure heedless; the true resting-place turned out to be the embrace of a welcome farewell. Abstruse: the rose's bloom is narrow, the appetite for joy careless — and the only real repose proved to be the embrace of a parting one is glad of, i.e. release, even death.",
   "hi": "फ़ज़ा-ए-ख़ंदा-ए-गुल (गुल की हँसी/खिलने की जगह) तंग है और ज़ौक़-ए-ऐश (ऐश का चाव) बे-परवा; असल फ़राग़त-गाह (आराम की जगह) आग़ोश-ए-विदा-ए-दिल-पसंद (पसंदीदा विदा की गोद) निकली। पेचीदा: गुल का खिलना तंग, ऐश की चाह लापरवा — और सच्चा सुकून उस विदाई की आग़ोश में, जो दिल को भाए (यानी रिहाई/मौत)।",
   "ur": "فضائے خندۂ گل (گل کی ہنسی/کھلنے کی جگہ) تنگ ہے اور ذوقِ عیش (عیش کا چاؤ) بے پروا؛ اصل فراغت گاہ (آرام کی جگہ) آغوشِ وداعِ دل پسند (پسندیدہ وداع کی گود) نکلی۔ پیچیدہ: گل کا کھلنا تنگ، عیش کی چاہ لاپروا — اور سچا سکون اس وداعی کی آغوش میں، جو دل کو بھائے (یعنی رہائی/موت)۔",
   "words": {
    "en": [
     [
      "faza-e-khanda-e-gul",
      "the expanse of the rose's smile"
     ],
     [
      "tang",
      "narrow, cramped"
     ],
     [
      "zauq-e-aish",
      "the relish of pleasure"
     ],
     [
      "faraghat-gah",
      "a place of rest"
     ],
     [
      "aghosh-e-vida",
      "the embrace of farewell"
     ]
    ],
    "hi": [
     [
      "फ़ज़ा-ए-ख़ंदा-ए-गुल",
      "गुल के खिलने की जगह"
     ],
     [
      "तंग",
      "संकरा"
     ],
     [
      "ज़ौक़-ए-ऐश",
      "ऐश का चाव"
     ],
     [
      "फ़राग़त-गाह",
      "आराम की जगह"
     ],
     [
      "आग़ोश-ए-विदा",
      "विदा की गोद"
     ]
    ],
    "ur": [
     [
      "فضائے خندۂ گل",
      "گل کے کھلنے کی جگہ"
     ],
     [
      "تنگ",
      "تنگ"
     ],
     [
      "ذوقِ عیش",
      "عیش کا چاؤ"
     ],
     [
      "فراغت گاہ",
      "آرام کی جگہ"
     ],
     [
      "آغوشِ وداع",
      "وداع کی گود"
     ]
    ]
   }
  },
  {
   "en": "To the well-wisher of the manifestation, non-being itself is a prison of restlessness; the coquettish gait fell like lightning on the harvest of the wild rue's striving. A dense closing verse: for one who longs for the beloved's splendour, even non-existence is no rest but a cell of impatience — and her graceful approach burns up, like lightning on a harvest, the very spand that strove to ward off harm.",
   "hi": "जल्वे के ख़ैर-ख़्वाह (भले-चाहने वाले) को अदम (नेस्ती) ही ज़िंदान-ए-बेताबी (बेक़रारी का क़ैदख़ाना) है; ख़िराम-ए-नाज़ (नाज़ की चाल) बर्क़-ए-ख़िरमन-ए-सई-ए-सिपंद (इसपंद की कोशिश की फ़सल पर बिजली) बनकर आया। पेचीदा मक़ता: जो जल्वे का आरज़ूमंद है उसके लिए अदम भी चैन नहीं, बेताबी की क़ैद है; और महबूब की नाज़-भरी आमद उस इसपंद की ‘फ़सल’ को बिजली-सी जला देती है जो हिफ़ाज़त को जलाया गया।",
   "ur": "جلوے کے خیر خواہ (بھلا چاہنے والے) کو عدم (نیستی) ہی زندانِ بے تابی (بے قراری کا قید خانہ) ہے؛ خرامِ ناز (ناز کی چال) برقِ خرمنِ سعیِ سپند (اسپند کی کوشش کی فصل پر بجلی) بن کر آیا۔ پیچیدہ مقطع: جو جلوے کا آرزومند ہے اس کے لیے عدم بھی چین نہیں، بے تابی کی قید ہے؛ اور محبوب کی ناز بھری آمد اس اسپند کی ‘فصل’ کو بجلی سی جلا دیتی ہے جو حفاظت کو جلایا گیا۔",
   "words": {
    "en": [
     [
      "adam",
      "non-existence"
     ],
     [
      "khair-khwah-e-jalwa",
      "the well-wisher of the manifestation"
     ],
     [
      "zindan-e-betabi",
      "the prison of restlessness"
     ],
     [
      "khiram-e-naz",
      "the coquettish gait"
     ],
     [
      "barq",
      "lightning"
     ],
     [
      "khirman",
      "a harvest"
     ]
    ],
    "hi": [
     [
      "अदम",
      "नेस्ती, न होना"
     ],
     [
      "ख़ैर-ख़्वाह-ए-जल्वा",
      "जल्वे का भला चाहने वाला"
     ],
     [
      "ज़िंदान-ए-बेताबी",
      "बेक़रारी का क़ैदख़ाना"
     ],
     [
      "ख़िराम-ए-नाज़",
      "नाज़ की चाल"
     ],
     [
      "बर्क़",
      "बिजली"
     ],
     [
      "ख़िरमन",
      "फ़सल, ढेर"
     ]
    ],
    "ur": [
     [
      "عدم",
      "نیستی، نہ ہونا"
     ],
     [
      "خیر خواہِ جلوہ",
      "جلوے کا بھلا چاہنے والا"
     ],
     [
      "زندانِ بے تابی",
      "بے قراری کا قید خانہ"
     ],
     [
      "خرامِ ناز",
      "ناز کی چال"
     ],
     [
      "برق",
      "بجلی"
     ],
     [
      "خرمن",
      "فصل، ڈھیر"
     ]
    ]
   }
  }
 ],
 "10": [
  {
   "en": "From the beloved's face comes the candle's everlasting burning; the fire of the rose has become the candle's water of life. Her radiant face is the source of the flame's eternal glow — and the rose's red fire is the very elixir that keeps the candle alive. The opening verse.",
   "hi": "रुख़-ए-निगार (महबूब के चेहरे) से शमा का सोज़-ए-जावेदानी (हमेशा का जलना) है; आतिश-ए-गुल (गुल की आग) शमा का आब-ए-ज़िंदगानी (आब-ए-हयात) बन गई है। महबूब का रौशन चेहरा ही शमा की अबदी लौ का सरचश्मा; और गुल की सुर्ख़ आग वो आब-ए-हयात जो शमा को ज़िंदा रखती है। मतला।",
   "ur": "رخِ نگار (محبوب کے چہرے) سے شمع کا سوزِ جاودانی (ہمیشہ کا جلنا) ہے؛ آتشِ گل (گل کی آگ) شمع کا آبِ زندگانی (آبِ حیات) بن گئی ہے۔ محبوب کا روشن چہرہ ہی شمع کی ابدی لو کا سرچشمہ؛ اور گل کی سرخ آگ وہ آبِ حیات جو شمع کو زندہ رکھتی ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "rukh-e-nigar",
      "the beloved's face"
     ],
     [
      "soz-e-javedani",
      "everlasting burning"
     ],
     [
      "atish-e-gul",
      "the fire of the rose"
     ],
     [
      "aab-e-zindagani",
      "the water of life"
     ]
    ],
    "hi": [
     [
      "रुख़-ए-निगार",
      "महबूब का चेहरा"
     ],
     [
      "सोज़-ए-जावेदानी",
      "हमेशा का जलना"
     ],
     [
      "आतिश-ए-गुल",
      "गुल की आग"
     ],
     [
      "आब-ए-ज़िंदगानी",
      "आब-ए-हयात"
     ]
    ],
    "ur": [
     [
      "رخِ نگار",
      "محبوب کا چہرہ"
     ],
     [
      "سوزِ جاودانی",
      "ہمیشہ کا جلنا"
     ],
     [
      "آتشِ گل",
      "گل کی آگ"
     ],
     [
      "آبِ زندگانی",
      "آبِ حیات"
     ]
    ]
   }
  },
  {
   "en": "In the tongue of the eloquent, to fall silent is to die; this truth was made clear in the assembly by the tongue of the candle. For masters of speech, silence is death — and the candle's flame-tongue proved it: it 'speaks' by its flame and dies the moment it is snuffed into silence.",
   "hi": "अहल-ए-ज़बाँ (सुख़नवरों) की ज़बान में मर्ग-ए-ख़ामोशी (ख़ामोशी ही मौत) है; ये बात बज़्म में शमा की ज़बान (लौ) से रौशन हुई। सुख़नवरों के लिए चुप होना ही मरना है — और शमा की लौ-ज़बान ने ये महफ़िल में साबित किया: वो लौ से बोलती है और बुझते ही ख़ामोश-ओ-मुर्दा।",
   "ur": "اہلِ زباں (سخنوروں) کی زبان میں مرگِ خاموشی (خاموشی ہی موت) ہے؛ یہ بات بزم میں شمع کی زبان (لو) سے روشن ہوئی۔ سخنوروں کے لیے چپ ہونا ہی مرنا ہے — اور شمع کی لو زبان نے یہ محفل میں ثابت کیا: وہ لو سے بولتی ہے اور بجھتے ہی خاموش و مردہ۔",
   "words": {
    "en": [
     [
      "ahl-e-zaban",
      "the eloquent, masters of speech"
     ],
     [
      "marg-e-khamoshi",
      "the death of silence"
     ],
     [
      "raushan",
      "clear, illumined"
     ],
     [
      "zabani-e-sham",
      "by the tongue of the candle"
     ]
    ],
    "hi": [
     [
      "अहल-ए-ज़बाँ",
      "सुख़नवर"
     ],
     [
      "मर्ग-ए-ख़ामोशी",
      "ख़ामोशी की मौत"
     ],
     [
      "रौशन",
      "स्पष्ट, रौशन"
     ],
     [
      "ज़बानी-ए-शमा",
      "शमा की ज़बान से"
     ]
    ],
    "ur": [
     [
      "اہلِ زباں",
      "سخنور"
     ],
     [
      "مرگِ خاموشی",
      "خاموشی کی موت"
     ],
     [
      "روشن",
      "واضح، روشن"
     ],
     [
      "زبانیِ شمع",
      "شمع کی زبان سے"
     ]
    ]
   }
  },
  {
   "en": "With a single wink of its flame it spends the whole tale; the candle tells its story in the manner of those devoted to self-annihilation. It finishes its entire narrative in one gesture of flame and is consumed — storytelling in the style of the people of fana, who give themselves wholly to the telling and burn out.",
   "hi": "शो'ले के एक ईमा (इशारे) से क़िस्सा तमाम कर देती है; शमा की फ़साना-ख़्वानी (कहानी कहना) अहल-ए-फ़ना (फ़ना वालों) के तर्ज़ (अंदाज़) में है। वो लौ के एक इशारे में पूरी दास्तान कहकर जल जाती है — यानी फ़ना में डूबे लोगों के अंदाज़ में कहानी कहना।",
   "ur": "شعلے کے ایک ایما (اشارے) سے قصہ تمام کر دیتی ہے؛ شمع کی فسانہ خوانی (کہانی کہنا) اہلِ فنا (فنا والوں) کے طرز (انداز) میں ہے۔ وہ لو کے ایک اشارے میں پوری داستان کہہ کر جل جاتی ہے — یعنی فنا میں ڈوبے لوگوں کے انداز میں کہانی کہنا۔",
   "words": {
    "en": [
     [
      "ba-ima-e-shola",
      "by a sign/wink of the flame"
     ],
     [
      "qissa tamam",
      "the tale finished"
     ],
     [
      "ahl-e-fana",
      "the people of annihilation"
     ],
     [
      "fasana-khwani",
      "story-telling"
     ]
    ],
    "hi": [
     [
      "ब-ईमा-ए-शो'ला",
      "शो'ले के इशारे से"
     ],
     [
      "क़िस्सा तमाम",
      "कहानी ख़त्म"
     ],
     [
      "अहल-ए-फ़ना",
      "फ़ना वाले"
     ],
     [
      "फ़साना-ख़्वानी",
      "दास्तानगोई"
     ]
    ],
    "ur": [
     [
      "بہ ایمائے شعلہ",
      "شعلے کے اشارے سے"
     ],
     [
      "قصہ تمام",
      "کہانی ختم"
     ],
     [
      "اہلِ فنا",
      "فنا والے"
     ],
     [
      "فسانہ خوانی",
      "داستان گوئی"
     ]
    ]
   }
  },
  {
   "en": "The candle grieves for the moth's unfulfilled longing, O flame; from your trembling, the candle's own weakness shows. The candle mourns that the moth could not attain its wish (to be consumed), and the flicker of the flame betrays how frail the candle itself is.",
   "hi": "ऐ शो'ले, शमा को परवाने की हसरत (अधूरी आरज़ू) का ग़म है; तेरे लरज़ने (काँपने) से शमा की ना-तवानी (कमज़ोरी) ज़ाहिर है। शमा को ग़म कि परवाना अपनी मुराद (जल मरने) को न पहुँचा; और लौ का काँपना बता देता है कि शमा ख़ुद कितनी कमज़ोर है।",
   "ur": "اے شعلے، شمع کو پروانے کی حسرت (ادھوری آرزو) کا غم ہے؛ تیرے لرزنے (کانپنے) سے شمع کی ناتوانی (کمزوری) ظاہر ہے۔ شمع کو غم کہ پروانہ اپنی مراد (جل مرنے) کو نہ پہنچا؛ اور لو کا کانپنا بتا دیتا ہے کہ شمع خود کتنی کمزور ہے۔",
   "words": {
    "en": [
     [
      "hasrat-e-parwana",
      "the longing of the moth"
     ],
     [
      "larazna",
      "trembling"
     ],
     [
      "na-tawani",
      "weakness, feebleness"
     ]
    ],
    "hi": [
     [
      "हसरत-ए-परवाना",
      "परवाने की अधूरी आरज़ू"
     ],
     [
      "लरज़ना",
      "काँपना"
     ],
     [
      "ना-तवानी",
      "कमज़ोरी"
     ]
    ],
    "ur": [
     [
      "حسرتِ پروانہ",
      "پروانے کی ادھوری آرزو"
     ],
     [
      "لرزنا",
      "کانپنا"
     ],
     [
      "ناتوانی",
      "کمزوری"
     ]
    ]
   }
  },
  {
   "en": "At the thought of you the soul quivers, with the splendour-scattering of the breeze and the wing-fluttering of the candle-flame. Merely thinking of the beloved sets the soul trembling — the way the breeze scatters radiance and the candle's flame flutters its wings.",
   "hi": "तेरे ख़याल से रूह एहतिज़ाज़ (कंपन) करती है — बाद (हवा) की जल्वा-रेज़ी (तजल्ली बिखेरने) और शमा की पर-फ़िशानी (पर फड़फड़ाने) के साथ। महबूब का ख़याल ही रूह को लरज़ा देता है — जैसे हवा रौशनी बिखेरे और शमा की लौ अपने ‘पर’ फड़फड़ाए।",
   "ur": "تیرے خیال سے روح اہتزاز (کمپن) کرتی ہے — باد (ہوا) کی جلوہ ریزی (تجلی بکھیرنے) اور شمع کی پر فشانی (پر پھڑپھڑانے) کے ساتھ۔ محبوب کا خیال ہی روح کو لرزا دیتا ہے — جیسے ہوا روشنی بکھیرے اور شمع کی لو اپنے ‘پر’ پھڑپھڑائے۔",
   "words": {
    "en": [
     [
      "ehtizaz",
      "trembling, vibration"
     ],
     [
      "jalwa-rezi",
      "scattering of splendour"
     ],
     [
      "bad",
      "the breeze"
     ],
     [
      "par-fishani",
      "fluttering of wings"
     ]
    ],
    "hi": [
     [
      "एहतिज़ाज़",
      "कंपन, थरथराहट"
     ],
     [
      "जल्वा-रेज़ी",
      "तजल्ली बिखेरना"
     ],
     [
      "बाद",
      "हवा"
     ],
     [
      "पर-फ़िशानी",
      "पर फड़फड़ाना"
     ]
    ],
    "ur": [
     [
      "اہتزاز",
      "کمپن، تھرتھراہٹ"
     ],
     [
      "جلوہ ریزی",
      "تجلی بکھیرنا"
     ],
     [
      "باد",
      "ہوا"
     ],
     [
      "پر فشانی",
      "پر پھڑپھڑانا"
     ]
    ]
   }
  },
  {
   "en": "Do not ask of the springtime of the scar of love's grief; this blossoming is a martyr to the candle's autumn-rose. Don't ask how the wound of love's sorrow flowers with joy — its very blooming perishes, like the candle's flame, a rose that blossoms in autumn only to die.",
   "hi": "दाग़-ए-ग़म-ए-इश्क़ (इश्क़ के ग़म के ज़ख़्म) की बहार (नशात) न पूछ; ये शगुफ़्तगी (खिलना) शमा के गुल-ए-ख़िज़ानी (ख़िज़ाँ के गुल) की शहीद है। मत पूछ कि इश्क़ के ग़म का ज़ख़्म कैसे ख़ुशी से खिलता है — उसका खिलना भी फ़ना हो जाता है, जैसे शमा की लौ, एक ख़िज़ाँ-गुल जो खिलकर मिट जाए।",
   "ur": "داغِ غمِ عشق (عشق کے غم کے زخم) کی بہار (نشاط) نہ پوچھ؛ یہ شگفتگی (کھلنا) شمع کے گلِ خزانی (خزاں کے گل) کی شہید ہے۔ مت پوچھ کہ عشق کے غم کا زخم کیسے خوشی سے کھلتا ہے — اس کا کھلنا بھی فنا ہو جاتا ہے، جیسے شمع کی لو، ایک خزاں گل جو کھل کر مٹ جائے۔",
   "words": {
    "en": [
     [
      "nashat",
      "joy"
     ],
     [
      "dagh-e-gham-e-ishq",
      "the scar of love's grief"
     ],
     [
      "shaguftagi",
      "blossoming"
     ],
     [
      "shahid",
      "a martyr"
     ],
     [
      "gul-e-khizani",
      "the autumn rose"
     ]
    ],
    "hi": [
     [
      "नशात",
      "ख़ुशी"
     ],
     [
      "दाग़-ए-ग़म-ए-इश्क़",
      "इश्क़ के ग़म का दाग़"
     ],
     [
      "शगुफ़्तगी",
      "खिलना"
     ],
     [
      "शहीद",
      "शहीद"
     ],
     [
      "गुल-ए-ख़िज़ानी",
      "ख़िज़ाँ का गुल"
     ]
    ],
    "ur": [
     [
      "نشاط",
      "خوشی"
     ],
     [
      "داغِ غمِ عشق",
      "عشق کے غم کا داغ"
     ],
     [
      "شگفتگی",
      "کھلنا"
     ],
     [
      "شہید",
      "شہید"
     ],
     [
      "گلِ خزانی",
      "خزاں کا گل"
     ]
    ]
   }
  },
  {
   "en": "The candle burns to see me at the beloved's bedside — so why should my heart not bear the scar of the candle's jealous suspicion? Seeing him at her pillow, the candle flares with jealous mistrust, and it is only right that his heart should carry the burn-mark of that suspicion. The closing verse.",
   "hi": "शमा मुझे यार की बालीन (सिरहाने) पर देखकर जलती है; तो मेरे दिल पर शमा के दाग़-ए-बद-गुमानी (शक के दाग़) क्यों न हों? महबूब के सिरहाने मुझे देख शमा हसद से जल उठती है — सो वाजिब कि मेरे दिल पर उसके शक का दाग़ हो। मक़ता।",
   "ur": "شمع مجھے یار کی بالین (سرہانے) پر دیکھ کر جلتی ہے؛ تو میرے دل پر شمع کے داغِ بد گمانی (شک کے داغ) کیوں نہ ہوں؟ محبوب کے سرہانے مجھے دیکھ شمع حسد سے جل اٹھتی ہے — سو واجب کہ میرے دل پر اس کے شک کا داغ ہو۔ مقطع۔",
   "words": {
    "en": [
     [
      "jale hai",
      "burns (with envy)"
     ],
     [
      "balin-e-yar",
      "the beloved's bedside/pillow"
     ],
     [
      "dagh-e-bad-gumani",
      "the scar of (jealous) suspicion"
     ]
    ],
    "hi": [
     [
      "जले है",
      "हसद से जलती है"
     ],
     [
      "बालीन-ए-यार",
      "महबूब का सिरहाना"
     ],
     [
      "दाग़-ए-बद-गुमानी",
      "शक का दाग़"
     ]
    ],
    "ur": [
     [
      "جلے ہے",
      "حسد سے جلتی ہے"
     ],
     [
      "بالینِ یار",
      "محبوب کا سرہانا"
     ],
     [
      "داغِ بد گمانی",
      "شک کا داغ"
     ]
    ]
   }
  }
 ],
 "11": [
  {
   "en": "The eye of the beautiful makes melody even in silence; the kohl lining it, you might say, is the smoke of the flame of its voice. Her eye 'speaks' without a word, and the surma is the dark smoke rising off that silent flame-voice. The opening verse.",
   "hi": "चश्म-ए-ख़ूबाँ (हसीनों की आँख) ख़ामोशी में भी नवा-पर्दाज़ (नग़्मा छेड़ने वाली) है; सुर्मा गोया दूद-ए-शो'ला-ए-आवाज़ (आवाज़ के शोले का धुआँ) है। उसकी आँख बिन बोले भी बोलती है, और सुर्मा उस ख़ामोश लौ-आवाज़ का उठता धुआँ। मतला।",
   "ur": "چشمِ خوباں (حسینوں کی آنکھ) خاموشی میں بھی نوا پرداز (نغمہ چھیڑنے والی) ہے؛ سرمہ گویا دودِ شعلۂ آواز (آواز کے شعلے کا دھواں) ہے۔ اس کی آنکھ بن بولے بھی بولتی ہے، اور سرمہ اس خاموش لو آواز کا اٹھتا دھواں۔ مطلع۔",
   "words": {
    "en": [
     [
      "chashm-e-khuban",
      "the eye of the beautiful"
     ],
     [
      "nava-pardaz",
      "melody-making"
     ],
     [
      "surma",
      "kohl"
     ],
     [
      "dud-e-shola-e-avaz",
      "the smoke of the flame of voice"
     ]
    ],
    "hi": [
     [
      "चश्म-ए-ख़ूबाँ",
      "हसीनों की आँख"
     ],
     [
      "नवा-पर्दाज़",
      "नग़्मा छेड़ने वाली"
     ],
     [
      "सुर्मा",
      "काजल"
     ],
     [
      "दूद-ए-शो'ला-ए-आवाज़",
      "आवाज़ के शोले का धुआँ"
     ]
    ],
    "ur": [
     [
      "چشمِ خوباں",
      "حسینوں کی آنکھ"
     ],
     [
      "نوا پرداز",
      "نغمہ چھیڑنے والی"
     ],
     [
      "سرمہ",
      "کاجل"
     ],
     [
      "دودِ شعلۂ آواز",
      "آواز کے شعلے کا دھواں"
     ]
    ]
   }
  },
  {
   "en": "The lovers' bodies are the instrument of an ill-tuned fate; their lament is, as it were, the sound of the revolving planets. Lovers are strung to an unlucky destiny like an instrument, and their wailing is the very music of the wheeling spheres.",
   "hi": "पैकर-ए-उश्शाक़ (आशिक़ों का जिस्म) साज़-ए-ताला-ए-ना-साज़ (बे-सुरी क़िस्मत का साज़) है; नाला गोया गर्दिश-ए-सय्यारा (सितारों की गर्दिश) की आवाज़ है। आशिक़ों के बदन मनहूस तक़दीर पर कसे साज़, और उनका रोना गोया चक्कर खाते सय्यारों की धुन।",
   "ur": "پیکرِ عشاق (عاشقوں کا جسم) سازِ طالعِ ناساز (بے سری قسمت کا ساز) ہے؛ نالہ گویا گردشِ سیارہ (ستاروں کی گردش) کی آواز ہے۔ عاشقوں کے بدن منحوس تقدیر پر کسے ساز، اور ان کا رونا گویا چکر کھاتے سیاروں کی دھن۔",
   "words": {
    "en": [
     [
      "paikar-e-ushshaq",
      "the bodies of lovers"
     ],
     [
      "saz-e-tala-e-na-saz",
      "the instrument of ill-tuned fortune"
     ],
     [
      "nala",
      "lament"
     ],
     [
      "gardish-e-sayyara",
      "the revolving of the planets"
     ]
    ],
    "hi": [
     [
      "पैकर-ए-उश्शाक़",
      "आशिक़ों का जिस्म"
     ],
     [
      "साज़-ए-ताला-ए-ना-साज़",
      "बे-सुरी क़िस्मत का साज़"
     ],
     [
      "नाला",
      "फ़रियाद"
     ],
     [
      "गर्दिश-ए-सय्यारा",
      "सितारों की गर्दिश"
     ]
    ],
    "ur": [
     [
      "پیکرِ عشاق",
      "عاشقوں کا جسم"
     ],
     [
      "سازِ طالعِ ناساز",
      "بے سری قسمت کا ساز"
     ],
     [
      "نالہ",
      "فریاد"
     ],
     [
      "گردشِ سیارہ",
      "ستاروں کی گردش"
     ]
    ]
   }
  },
  {
   "en": "Behold the sheer wealth of Majnun's blood-raining eye: a whole wilderness ablaze with roses is only the doormat spread beneath its feet. His weeping eye is so rich that an entire desert blooming red is a mere mat thrown at its feet.",
   "hi": "मजनूँ की दीदा-ए-ख़ूँ-बार (ख़ून बरसाती आँख) की दस्त-गाह (दौलत/सामान) देखो: एक पूरा बयाबान जल्वा-ए-गुल (गुलों का जल्वा) से भरा महज़ फ़र्श-ए-पा-अंदाज़ (पाँव-तले का टाट) है। उसकी रोती आँख इतनी ग़नी कि सुर्ख़ फूलों से दहकता सारा सहरा उसके क़दमों की चटाई भर है।",
   "ur": "مجنوں کی دیدۂ خوں بار (خون برساتی آنکھ) کی دست گاہ (دولت/سامان) دیکھو: ایک پورا بیابان جلوۂ گل (گلوں کا جلوہ) سے بھرا محض فرشِ پا انداز (پاؤں تلے کا ٹاٹ) ہے۔ اس کی روتی آنکھ اتنی غنی کہ سرخ پھولوں سے دہکتا سارا صحرا اس کے قدموں کی چٹائی بھر ہے۔",
   "words": {
    "en": [
     [
      "dast-gah",
      "apparatus, wealth, resources"
     ],
     [
      "dida-e-khun-bar",
      "the blood-raining eye"
     ],
     [
      "jalwa-e-gul",
      "the splendour of roses"
     ],
     [
      "farsh-e-pa-andaz",
      "the doormat underfoot"
     ]
    ],
    "hi": [
     [
      "दस्त-गाह",
      "दौलत, साज़-ओ-सामान"
     ],
     [
      "दीदा-ए-ख़ूँ-बार",
      "ख़ून बरसाती आँख"
     ],
     [
      "जल्वा-ए-गुल",
      "गुलों का जल्वा"
     ],
     [
      "फ़र्श-ए-पा-अंदाज़",
      "पाँव-तले का टाट"
     ]
    ],
    "ur": [
     [
      "دست گاہ",
      "دولت، ساز و سامان"
     ],
     [
      "دیدۂ خوں بار",
      "خون برساتی آنکھ"
     ],
     [
      "جلوۂ گل",
      "گلوں کا جلوہ"
     ],
     [
      "فرشِ پا انداز",
      "پاؤں تلے کا ٹاٹ"
     ]
    ]
   }
  },
  {
   "en": "The eye of the beautiful is the wine-seller of coquetry's field of intoxication; the kohl is, as it were, a wave of the smoke of the flame of its voice. Her eye deals out the wine of coquettish rapture, and the surma ripples like smoke off its silent flame-voice.",
   "hi": "चश्म-ए-ख़ूबाँ नश्शा-ज़ार-ए-नाज़ (नाज़ के नशे-मैदान) की मय-फ़रोश (मय बेचने वाली) है; सुर्मा गोया मौज-ए-दूद-ए-शोला-ए-आवाज़ (आवाज़ के शोले के धुएँ की लहर) है। उसकी आँख नाज़ की मस्ती की मय बाँटती है, और सुर्मा उस ख़ामोश लौ-आवाज़ के धुएँ की लहर-सा।",
   "ur": "چشمِ خوباں نشہ زارِ ناز (ناز کے نشے میدان) کی مے فروش (مے بیچنے والی) ہے؛ سرمہ گویا موجِ دودِ شعلۂ آواز (آواز کے شعلے کے دھوئیں کی لہر) ہے۔ اس کی آنکھ ناز کی مستی کی مے بانٹتی ہے، اور سرمہ اس خاموش لو آواز کے دھوئیں کی لہر سا۔",
   "words": {
    "en": [
     [
      "mai-farosh",
      "a wine-seller"
     ],
     [
      "nashsha-zar-e-naz",
      "the field of coquetry's intoxication"
     ],
     [
      "mauj",
      "a wave"
     ]
    ],
    "hi": [
     [
      "मय-फ़रोश",
      "मय बेचने वाली"
     ],
     [
      "नश्शा-ज़ार-ए-नाज़",
      "नाज़ के नशे का मैदान"
     ],
     [
      "मौज",
      "लहर"
     ]
    ],
    "ur": [
     [
      "مے فروش",
      "مے بیچنے والی"
     ],
     [
      "نشہ زارِ ناز",
      "ناز کے نشے کا میدان"
     ],
     [
      "موج",
      "لہر"
     ]
    ]
   }
  },
  {
   "en": "The scratch of the pen is an outpouring to welcome coquetry; the letter itself is the wings and feathers on which the message takes flight. The pen's sound pours out in greeting of the beloved's grace, and the written page becomes the very wings that carry the message aloft.",
   "hi": "सरीर-ए-ख़ामा (क़लम की आवाज़) नाज़ के इस्तिक़बाल की रेज़िश (बहाव) है; नामा (ख़त) ख़ुद पैग़ाम के लिए बाल-ओ-पर-ए-परवाज़ (उड़ान के पर) है। क़लम की चरचराहट नाज़ के ख़ैर-मक़दम का बहाव, और लिखा ख़त ख़ुद वो पर जिन पर पैग़ाम उड़ता है।",
   "ur": "صریرِ خامہ (قلم کی آواز) ناز کے استقبال کی ریزش (بہاؤ) ہے؛ نامہ (خط) خود پیغام کے لیے بال و پرِ پرواز (اڑان کے پر) ہے۔ قلم کی چرچراہٹ ناز کے خیر مقدم کا بہاؤ، اور لکھا خط خود وہ پر جن پر پیغام اڑتا ہے۔",
   "words": {
    "en": [
     [
      "sarir-e-khama",
      "the scratching sound of the pen"
     ],
     [
      "rezish",
      "outpouring, shedding"
     ],
     [
      "istiqbal-e-naz",
      "the welcoming of coquetry"
     ],
     [
      "bal-o-par-e-parvaz",
      "the wings and feathers of flight"
     ]
    ],
    "hi": [
     [
      "सरीर-ए-ख़ामा",
      "क़लम की आवाज़"
     ],
     [
      "रेज़िश",
      "बहाव, झड़ना"
     ],
     [
      "इस्तिक़्बाल-ए-नाज़",
      "नाज़ का स्वागत"
     ],
     [
      "बाल-ओ-पर-ए-परवाज़",
      "उड़ान के पर"
     ]
    ],
    "ur": [
     [
      "صریرِ خامہ",
      "قلم کی آواز"
     ],
     [
      "ریزش",
      "بہاؤ، جھڑنا"
     ],
     [
      "استقبالِ ناز",
      "ناز کا خیر مقدم"
     ],
     [
      "بال و پرِ پرواز",
      "اڑان کے پر"
     ]
    ]
   }
  },
  {
   "en": "Do not ask of the destiny of a love fated to end in anguish — even at its very start, the pen's cry is a thorn pricking the mind. Love's end is turmoil, written from the first; and the lament of the pen, at the outset, already pricks the heart like a thorn.",
   "hi": "उल्फ़त की सर-नाविश्त (तक़दीर) जो इज़्तिराब-अंजामी (बेक़रारी पर ख़त्म होने वाली) है, न पूछ; नाल-ए-ख़ामा (क़लम की कराह) आग़ाज़ ही में ख़ातिर (दिल) का ख़ार-ख़ार (चुभन) है। इश्क़ का अंजाम बेक़रारी, शुरू से लिखा; और क़लम की कराह इब्तिदा ही में दिल में काँटे-सी चुभती है।",
   "ur": "الفت کی سر نوشت (تقدیر) جو اضطراب انجامی (بے قراری پر ختم ہونے والی) ہے، نہ پوچھ؛ نالِ خامہ (قلم کی کراہ) آغاز ہی میں خاطر (دل) کا خار خار (چبھن) ہے۔ عشق کا انجام بے قراری، شروع سے لکھا؛ اور قلم کی کراہ ابتدا ہی میں دل میں کانٹے سی چبھتی ہے۔",
   "words": {
    "en": [
     [
      "sar-navisht",
      "destiny (what is written on the forehead)"
     ],
     [
      "iztirab-anjami",
      "ending in anguish"
     ],
     [
      "nal-e-khama",
      "the reed/cry of the pen"
     ],
     [
      "khar-khar",
      "pricking, a thorn's prick"
     ],
     [
      "aghaz",
      "beginning"
     ]
    ],
    "hi": [
     [
      "सर-नाविश्त",
      "तक़दीर, माथे का लिखा"
     ],
     [
      "इज़्तिराब-अंजामी",
      "बेक़रारी पर ख़त्म"
     ],
     [
      "नाल-ए-ख़ामा",
      "क़लम की कराह"
     ],
     [
      "ख़ार-ख़ार",
      "चुभन"
     ],
     [
      "आग़ाज़",
      "शुरुआत"
     ]
    ],
    "ur": [
     [
      "سر نوشت",
      "تقدیر، ماتھے کا لکھا"
     ],
     [
      "اضطراب انجامی",
      "بے قراری پر ختم"
     ],
     [
      "نالِ خامہ",
      "قلم کی کراہ"
     ],
     [
      "خار خار",
      "چبھن"
     ],
     [
      "آغاز",
      "شروعات"
     ]
    ]
   }
  },
  {
   "en": "The heart's lament pours out melody under the plectrum of thought; here even the cord that binds the (mad lover's) foot is the sounding string of the instrument. Struck by imagination's plectrum the heart sings, and the captive's very fetter becomes a tuned string of this music.",
   "hi": "नाला-ए-दिल (दिल की फ़रियाद) मिज़राब-ए-ख़याल (ख़याल की मिज़राब) से नग़्मा-रेज़ाँ (नग़्मा बिखेरती) है; यहाँ रिश्ता-ए-पा (पाँव की ज़ंजीर) ही नवा-सामान-ए-बंद-ए-साज़ (साज़ की सुरीली तार) है। ख़याल की मिज़राब से दिल गाता है, और दीवाने के पाँव की ज़ंजीर भी इस साज़ की तार बन जाती है।",
   "ur": "نالۂ دل (دل کی فریاد) مضرابِ خیال (خیال کی مضراب) سے نغمہ ریزاں (نغمہ بکھیرتی) ہے؛ یہاں رشتۂ پا (پاؤں کی زنجیر) ہی نوا سامانِ بندِ ساز (ساز کی سریلی تار) ہے۔ خیال کی مضراب سے دل گاتا ہے، اور دیوانے کے پاؤں کی زنجیر بھی اس ساز کی تار بن جاتی ہے۔",
   "words": {
    "en": [
     [
      "nala-e-dil",
      "the heart's lament"
     ],
     [
      "mizrab",
      "a plectrum"
     ],
     [
      "naghma-rezan",
      "pouring out melody"
     ],
     [
      "rishta-e-pa",
      "the cord on the foot"
     ],
     [
      "band-e-saz",
      "the string/binding of the instrument"
     ]
    ],
    "hi": [
     [
      "नाला-ए-दिल",
      "दिल की फ़रियाद"
     ],
     [
      "मिज़राब",
      "मिज़राब"
     ],
     [
      "नग़्मा-रेज़ाँ",
      "नग़्मा बिखेरती"
     ],
     [
      "रिश्ता-ए-पा",
      "पाँव की ज़ंजीर"
     ],
     [
      "बंद-ए-साज़",
      "साज़ की तार"
     ]
    ],
    "ur": [
     [
      "نالۂ دل",
      "دل کی فریاد"
     ],
     [
      "مضراب",
      "مضراب"
     ],
     [
      "نغمہ ریزاں",
      "نغمہ بکھیرتی"
     ],
     [
      "رشتۂ پا",
      "پاؤں کی زنجیر"
     ],
     [
      "بندِ ساز",
      "ساز کی تار"
     ]
    ]
   }
  },
  {
   "en": "There is shame in the very manner of seeking out and choosing a single glance; the eye's agitation, even stitched shut, turns tell-tale informer. To be caught angling for one look is shaming — yet the restless eye, even sewn closed, betrays the longing it hides.",
   "hi": "यक-निगाह (एक नज़र) के इंतिख़ाब (चुनाव) की तलाश के तर्ज़ (अंदाज़) में शर्म है; इज़्तिराब-ए-चश्म (आँख की बेक़रारी) दोख़्ता (सिली हुई) होकर भी ग़म्माज़ (चुग़लख़ोर) है। एक निगाह ढूँढते पकड़े जाना बाइस-ए-शर्म; पर बेक़रार आँख, सिली होने पर भी, छुपी चाहत की चुग़ली कर देती है।",
   "ur": "یک نگاہ (ایک نظر) کے انتخاب (چناؤ) کی تلاش کے طرز (انداز) میں شرم ہے؛ اضطرابِ چشم (آنکھ کی بے قراری) دوختہ (سلی ہوئی) ہو کر بھی غماز (چغل خور) ہے۔ ایک نگاہ ڈھونڈتے پکڑے جانا باعثِ شرم؛ پر بے قرار آنکھ، سلی ہونے پر بھی، چھپی چاہت کی چغلی کر دیتی ہے۔",
   "words": {
    "en": [
     [
      "intikhab-e-yak-nigah",
      "the choosing of a single glance"
     ],
     [
      "iztirab-e-chashm",
      "the eye's agitation"
     ],
     [
      "dokhta",
      "stitched, sewn shut"
     ],
     [
      "ghammaz",
      "a tell-tale, an informer"
     ]
    ],
    "hi": [
     [
      "इंतिख़ाब-ए-यक-निगाह",
      "एक निगाह का चुनाव"
     ],
     [
      "इज़्तिराब-ए-चश्म",
      "आँख की बेक़रारी"
     ],
     [
      "दोख़्ता",
      "सिली हुई"
     ],
     [
      "ग़म्माज़",
      "चुग़लख़ोर"
     ]
    ],
    "ur": [
     [
      "انتخابِ یک نگاہ",
      "ایک نگاہ کا چناؤ"
     ],
     [
      "اضطرابِ چشم",
      "آنکھ کی بے قراری"
     ],
     [
      "دوختہ",
      "سلی ہوئی"
     ],
     [
      "غماز",
      "چغل خور"
     ]
    ]
   }
  },
  {
   "en": "For the boldness of expression there is nothing but Majnun's frenzy, Asad — since the Laila of speech rides veiled in the litter of secrecy. True poetic meaning hides like Laila in a curtained camel-litter; only a Majnun-like madness can pursue and utter it. A fine closing verse.",
   "hi": "इज़्हार (बयान) की शोख़ी के लिए मजनूँ की वहशत के सिवा कुछ नहीं, असद — कि लैला-ए-सुख़न (सुख़न की लैला) महमिल-नशीन-ए-राज़ (राज़ के हौदे में बैठी) है। सच्चा मा'नी लैला की तरह पर्दे के हौदे में छुपा है; उसे पाने और कहने को मजनूँ-सा जुनून ही चाहिए। एक उम्दा मक़ता।",
   "ur": "اظہار (بیان) کی شوخی کے لیے مجنوں کی وحشت کے سوا کچھ نہیں، اسد — کہ لیلائے سخن (سخن کی لیلیٰ) محمل نشینِ راز (راز کے ہودے میں بیٹھی) ہے۔ سچا معنی لیلیٰ کی طرح پردے کے ہودے میں چھپا ہے؛ اسے پانے اور کہنے کو مجنوں سا جنون ہی چاہیے۔ ایک عمدہ مقطع۔",
   "words": {
    "en": [
     [
      "shokhi-e-izhar",
      "the boldness of expression"
     ],
     [
      "vahshat-e-majnun",
      "Majnun's frenzy"
     ],
     [
      "laila-e-sukhan",
      "the Laila of speech/poetry"
     ],
     [
      "mahmil-nashin-e-raz",
      "seated in the litter of secrecy"
     ]
    ],
    "hi": [
     [
      "शोख़ी-ए-इज़्हार",
      "बयान की शोख़ी"
     ],
     [
      "वहशत-ए-मजनूँ",
      "मजनूँ का जुनून"
     ],
     [
      "लैला-ए-सुख़न",
      "सुख़न की लैला"
     ],
     [
      "महमिल-नशीन-ए-राज़",
      "राज़ के हौदे में बैठी"
     ]
    ],
    "ur": [
     [
      "شوخیِ اظہار",
      "بیان کی شوخی"
     ],
     [
      "وحشتِ مجنوں",
      "مجنوں کا جنون"
     ],
     [
      "لیلائے سخن",
      "سخن کی لیلیٰ"
     ],
     [
      "محمل نشینِ راز",
      "راز کے ہودے میں بیٹھی"
     ]
    ]
   }
  }
 ],
 "12": [
  {
   "en": "If frenzy, baring itself, should crave the tearing of the collar, the heart's wound would act as a collar — like the dawn. As madness strips bare and longs to rend the collar, the wound of the heart becomes the collar that is torn open, the way dawn rips open the collar of night with its white crack. The opening verse.",
   "hi": "अगर वहशत उर्यानी (नंगेपन) के साथ चाक की ख़्वाहिश करे, तो सुब्ह के मानिंद ज़ख़्म-ए-दिल गरेबानी (गिरेबान का काम) करे। जुनून नंगा होकर गरेबान फाड़ना चाहे, तो दिल का ज़ख़्म ही वो गिरेबान बन जाता है — जैसे सुब्ह अपनी सफ़ेद लकीर से रात का गरेबान चाक करती है। मतला।",
   "ur": "اگر وحشت عریانی (ننگے پن) کے ساتھ چاک کی خواہش کرے، تو صبح کے مانند زخمِ دل گریبانی (گریبان کا کام) کرے۔ جنون ننگا ہو کر گریبان پھاڑنا چاہے، تو دل کا زخم ہی وہ گریبان بن جاتا ہے — جیسے صبح اپنی سفید لکیر سے رات کا گریبان چاک کرتی ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "chaak",
      "a tear, a rent"
     ],
     [
      "vahshat",
      "frenzy"
     ],
     [
      "uryani",
      "nakedness"
     ],
     [
      "zakhm-e-dil",
      "the heart's wound"
     ],
     [
      "garebani",
      "acting as / tearing the collar"
     ]
    ],
    "hi": [
     [
      "चाक",
      "चीरा, फटना"
     ],
     [
      "वहशत",
      "जुनून"
     ],
     [
      "उर्यानी",
      "नंगापन"
     ],
     [
      "ज़ख़्म-ए-दिल",
      "दिल का ज़ख़्म"
     ],
     [
      "गरेबानी",
      "गिरेबान का काम"
     ]
    ],
    "ur": [
     [
      "چاک",
      "چیرا، پھٹنا"
     ],
     [
      "وحشت",
      "جنون"
     ],
     [
      "عریانی",
      "ننگا پن"
     ],
     [
      "زخمِ دل",
      "دل کا زخم"
     ],
     [
      "گریبانی",
      "گریبان کا کام"
     ]
    ]
   }
  },
  {
   "en": "Your manifestation is of such a kind that, if one merely imagines it, it turns the heart's eye into a pilgrimage-shrine of wonder. The very thought of her splendour makes the inner eye a shrine where amazement comes to worship.",
   "hi": "तेरे जल्वे का वो आलम है कि अगर उसका ख़याल भी कीजे, तो दीदा-ए-दिल (दिल की आँख) को ज़ियारत-गाह-ए-हैरानी (हैरत का तीर्थ) बना दे। तेरी तजल्ली का महज़ ख़याल दिल की आँख को वो आस्ताना बना देता है जहाँ हैरत सजदा करने आती है।",
   "ur": "تیرے جلوے کا وہ عالم ہے کہ اگر اس کا خیال بھی کیجے، تو دیدۂ دل (دل کی آنکھ) کو زیارت گاہِ حیرانی (حیرت کا تیرتھ) بنا دے۔ تیری تجلی کا محض خیال دل کی آنکھ کو وہ آستانہ بنا دیتا ہے جہاں حیرت سجدہ کرنے آتی ہے۔",
   "words": {
    "en": [
     [
      "jalwa",
      "manifestation, splendour"
     ],
     [
      "dida-e-dil",
      "the eye of the heart"
     ],
     [
      "ziyarat-gah",
      "a place of pilgrimage"
     ],
     [
      "hairani",
      "wonder, bewilderment"
     ]
    ],
    "hi": [
     [
      "जल्वा",
      "तजल्ली, जल्वा"
     ],
     [
      "दीदा-ए-दिल",
      "दिल की आँख"
     ],
     [
      "ज़ियारत-गाह",
      "तीर्थ, ज़ियारत की जगह"
     ],
     [
      "हैरानी",
      "हैरत"
     ]
    ],
    "ur": [
     [
      "جلوہ",
      "تجلی، جلوہ"
     ],
     [
      "دیدۂ دل",
      "دل کی آنکھ"
     ],
     [
      "زیارت گاہ",
      "زیارت کی جگہ"
     ],
     [
      "حیرانی",
      "حیرت"
     ]
    ]
   }
  },
  {
   "en": "The heart despairs even of breaking, O Lord — till when must a glass flask, dashed on a rock, make a show of being too tough to die? He longs to shatter and be free, but can't even manage that: like a glass that won't break on stone, his heart only parades its wretched tenacity.",
   "hi": "या रब, दिल शिकस्तन (टूटने) से भी नौमीद है — कब तक आबगीना (शीशा) कोह (पत्थर) पर अर्ज़-ए-गिराँ-जानी (सख़्त-जानी की नुमाइश) करे? वो टूटकर रिहा होना चाहते हैं पर वो भी नहीं होता: जैसे शीशा पत्थर पर न टूटे, दिल बस अपनी बेकार सख़्त-जानी दिखाता रहे।",
   "ur": "یا رب، دل شکستن (ٹوٹنے) سے بھی نومید ہے — کب تک آبگینہ (شیشہ) کوہ (پتھر) پر عرضِ گراں جانی (سخت جانی کی نمائش) کرے؟ وہ ٹوٹ کر رہا ہونا چاہتے ہیں پر وہ بھی نہیں ہوتا: جیسے شیشہ پتھر پر نہ ٹوٹے، دل بس اپنی بے کار سخت جانی دکھاتا رہے۔",
   "words": {
    "en": [
     [
      "shikastan",
      "breaking"
     ],
     [
      "naumid",
      "despairing"
     ],
     [
      "aabgina",
      "a glass flask"
     ],
     [
      "koh",
      "a mountain, a rock"
     ],
     [
      "giran-jani",
      "tenacity of life, toughness"
     ]
    ],
    "hi": [
     [
      "शिकस्तन",
      "टूटना"
     ],
     [
      "नौमीद",
      "निराश"
     ],
     [
      "आबगीना",
      "शीशा"
     ],
     [
      "कोह",
      "पहाड़, पत्थर"
     ],
     [
      "गिराँ-जानी",
      "सख़्त-जानी"
     ]
    ],
    "ur": [
     [
      "شکستن",
      "ٹوٹنا"
     ],
     [
      "نومید",
      "مایوس"
     ],
     [
      "آبگینہ",
      "شیشہ"
     ],
     [
      "کوہ",
      "پہاڑ، پتھر"
     ],
     [
      "گراں جانی",
      "سخت جانی"
     ]
    ]
   }
  },
  {
   "en": "If the tavern were ever outdone by the intoxicated eye of coquetry, the hairline cracks of the glass would serve as the eyelashes of the goblet's eye. Should her drunken glance beat even the wine-house, the fine cracks in the cup become lashes — so the goblet itself grows an intoxicated eye.",
   "hi": "मय-कदा अगर चश्म-ए-मस्त-ए-नाज़ (नाज़ की मख़मूर आँख) से शिकस्त पाए, तो मू-ए-शीशा (शीशे की बारीक दरार) दीदा-ए-साग़र (जाम की आँख) की मिज़गानी (पलकों का काम) करे। उसकी मदहोश निगाह मय-ख़ाने को भी मात दे, तो जाम की दरारें उसकी पलकें बन जाएँ — यानी जाम ख़ुद एक मख़मूर आँख पा ले।",
   "ur": "مے کدہ اگر چشمِ مستِ ناز (ناز کی مخمور آنکھ) سے شکست پائے، تو موئے شیشہ (شیشے کی باریک دراڑ) دیدۂ ساغر (جام کی آنکھ) کی مژگانی (پلکوں کا کام) کرے۔ اس کی مدہوش نگاہ مے خانے کو بھی مات دے، تو جام کی دراڑیں اس کی پلکیں بن جائیں — یعنی جام خود ایک مخمور آنکھ پا لے۔",
   "words": {
    "en": [
     [
      "mai-kada",
      "a tavern"
     ],
     [
      "chashm-e-mast-e-naz",
      "the intoxicated eye of coquetry"
     ],
     [
      "mu-e-shisha",
      "the hairline crack of glass"
     ],
     [
      "dida-e-saghar",
      "the eye of the goblet"
     ],
     [
      "mizhgani",
      "acting as eyelashes"
     ]
    ],
    "hi": [
     [
      "मय-कदा",
      "मय-ख़ाना"
     ],
     [
      "चश्म-ए-मस्त-ए-नाज़",
      "नाज़ की मख़मूर आँख"
     ],
     [
      "मू-ए-शीशा",
      "शीशे की बारीक दरार"
     ],
     [
      "दीदा-ए-साग़र",
      "जाम की आँख"
     ],
     [
      "मिज़गानी",
      "पलकों का काम"
     ]
    ],
    "ur": [
     [
      "مے کدہ",
      "مے خانہ"
     ],
     [
      "چشمِ مستِ ناز",
      "ناز کی مخمور آنکھ"
     ],
     [
      "موئے شیشہ",
      "شیشے کی باریک دراڑ"
     ],
     [
      "دیدۂ ساغر",
      "جام کی آنکھ"
     ],
     [
      "مژگانی",
      "پلکوں کا کام"
     ]
    ]
   }
  },
  {
   "en": "With the down of the cheek, love has written out a covenant to the tress: whatever disarray it may cause is, at a single stroke, wholly accepted. Using the fresh down of the cheek as its pen, love has signed a pact with the curls — accepting in full, in one stroke, all the 'scattering' and trouble the tresses bring.",
   "hi": "ख़त्त-ए-आरिज़ (गाल की रोमावली) से उल्फ़त ने ज़ुल्फ़ को 'अह्द (वादा) लिख दिया: जो कुछ परेशानी (बिखराव) करे, वो यक-क़लम (एक ही क़लम से, पूरा) मंज़ूर है। इश्क़ ने गाल के ख़त को क़लम बनाकर ज़ुल्फ़ से अहद किया — कि उसकी हर ‘परेशानी’ एक ही झटके में पूरी क़बूल।",
   "ur": "خطِ عارض (گال کی روئیں) سے الفت نے زلف کو عہد (وعدہ) لکھ دیا: جو کچھ پریشانی (بکھراؤ) کرے، وہ یک قلم (ایک ہی قلم سے، پورا) منظور ہے۔ عشق نے گال کے خط کو قلم بنا کر زلف سے عہد کیا — کہ اس کی ہر ‘پریشانی’ ایک ہی جھٹکے میں پوری قبول۔",
   "words": {
    "en": [
     [
      "khatt-e-ariz",
      "the down on the cheek"
     ],
     [
      "zulf",
      "the tress"
     ],
     [
      "ahd",
      "a covenant"
     ],
     [
      "yak-qalam",
      "at one stroke, wholly"
     ],
     [
      "pareshani",
      "disarray, scattering"
     ]
    ],
    "hi": [
     [
      "ख़त्त-ए-आरिज़",
      "गाल की रोमावली"
     ],
     [
      "ज़ुल्फ़",
      "केश, लट"
     ],
     [
      "अह्द",
      "वादा, प्रतिज्ञा"
     ],
     [
      "यक-क़लम",
      "एक झटके में, पूरा"
     ],
     [
      "परेशानी",
      "बिखराव"
     ]
    ],
    "ur": [
     [
      "خطِ عارض",
      "گال کی روئیں"
     ],
     [
      "زلف",
      "زلف"
     ],
     [
      "عہد",
      "عہد، وعدہ"
     ],
     [
      "یک قلم",
      "ایک جھٹکے میں، پورا"
     ],
     [
      "پریشانی",
      "بکھراؤ"
     ]
    ]
   }
  },
  {
   "en": "If the beloved claps hand on hand in a burst of laughter, the sparks fly so that the moon, like a glow-worm, seems to scatter its own light. Such radiance leaps from her clapping that, beside it, the full moon looks like a firefly shedding its feeble glow.",
   "hi": "यार वक़्त-ए-क़हक़हा (ठहाके के वक़्त) अगर हाथ पर हाथ मारे, तो किर्मक-ए-शब-ताब (जुगनू) की तरह मह (चाँद) पर-अफ़्शानी (रौशनी बिखेरना) करे। उसके ताली बजाने से ऐसी चमक उड़े कि चाँद भी उसके आगे जुगनू-सा अपनी हल्की रौशनी बिखेरता लगे।",
   "ur": "یار وقتِ قہقہہ (ٹھہاکے کے وقت) اگر ہاتھ پر ہاتھ مارے، تو کرمکِ شب تاب (جگنو) کی طرح مہ (چاند) پر افشانی (روشنی بکھیرنا) کرے۔ اس کے تالی بجانے سے ایسی چمک اڑے کہ چاند بھی اس کے آگے جگنو سا اپنی ہلکی روشنی بکھیرتا لگے۔",
   "words": {
    "en": [
     [
      "qahqaha",
      "loud laughter"
     ],
     [
      "kirmak-e-shab-tab",
      "a glow-worm, a firefly"
     ],
     [
      "mah",
      "the moon"
     ],
     [
      "par-afshani",
      "scattering of wings/light"
     ]
    ],
    "hi": [
     [
      "क़हक़हा",
      "ठहाका"
     ],
     [
      "किर्मक-ए-शब-ताब",
      "जुगनू"
     ],
     [
      "मह",
      "चाँद"
     ],
     [
      "पर-अफ़्शानी",
      "पर/रौशनी बिखेरना"
     ]
    ],
    "ur": [
     [
      "قہقہہ",
      "ٹھہاکا"
     ],
     [
      "کرمکِ شب تاب",
      "جگنو"
     ],
     [
      "مہ",
      "چاند"
     ],
     [
      "پر افشانی",
      "پر/روشنی بکھیرنا"
     ]
    ]
   }
  },
  {
   "en": "Happy is the state of that humble one, Asad, who by contentment turns the footprint of an ant into the throne of Solomon. Blessed is the lowly man whose contentment makes even an ant's footmark a kingdom; contentment raises the smallest thing to Solomon's throne. The closing verse.",
   "hi": "ख़ुश है उस उफ़्तादा (गिरे-पड़े, आजिज़) का वक़्त, असद, जो क़नाअ'त (संतोष) से नक़्श-पा-ए-मोर (चींटी के क़दम के निशान) को तख़्त-ए-सुलैमानी बना दे। मुबारक वो आजिज़ जिसकी क़नाअत चींटी के क़दम-निशान को भी सुलैमान का तख़्त बना दे — संतोष हर छोटी चीज़ को सल्तनत कर देता है। मक़ता।",
   "ur": "خوش ہے اس افتادہ (گرے پڑے، عاجز) کا وقت، اسد، جو قناعت (قناعت) سے نقشِ پائے مور (چیونٹی کے قدم کے نشان) کو تختِ سلیمانی بنا دے۔ مبارک وہ عاجز جس کی قناعت چیونٹی کے قدم نشان کو بھی سلیمان کا تخت بنا دے — قناعت ہر چھوٹی چیز کو سلطنت کر دیتی ہے۔ مقطع۔",
   "words": {
    "en": [
     [
      "uftada",
      "fallen, humble"
     ],
     [
      "qanaat",
      "contentment"
     ],
     [
      "naqsh-pa-e-mor",
      "the footprint of an ant"
     ],
     [
      "takht-e-sulaimani",
      "the throne of Solomon"
     ]
    ],
    "hi": [
     [
      "उफ़्तादा",
      "गिरा-पड़ा, आजिज़"
     ],
     [
      "क़नाअ'त",
      "संतोष, क़नाअत"
     ],
     [
      "नक़्श-पा-ए-मोर",
      "चींटी का क़दम-निशान"
     ],
     [
      "तख़्त-ए-सुलैमानी",
      "सुलैमान का तख़्त"
     ]
    ],
    "ur": [
     [
      "افتادہ",
      "گرا پڑا، عاجز"
     ],
     [
      "قناعت",
      "قناعت"
     ],
     [
      "نقشِ پائے مور",
      "چیونٹی کا قدم نشان"
     ],
     [
      "تختِ سلیمانی",
      "سلیمان کا تخت"
     ]
    ]
   }
  }
 ],
 "13": [
  {
   "en": "From the sun down to the mote, heart faces heart like a mirror; from all six directions, a mirror confronts the parrot. All creation, sun to dust-speck, is heart mirroring heart; and, like a parrot taught before a mirror, each being finds the whole cosmos facing it as a reflecting, instructing mirror. The opening verse.",
   "hi": "अज़-मेहर ता-ब-ज़र्रा (सूरज से ज़र्रे तक) दिल-ओ-दिल आईना है; तूती (तोते) को शश-जिहत (छहों ओर) से आईना मुक़ाबिल है। कायनात सूरज से धूल तक दिल-दर-दिल आईना; और तोते की तरह (जिसे आईने के आगे सिखाते हैं) हर शय को छहों तरफ़ से आईना सामने — अक्स देता, सिखाता। मतला।",
   "ur": "از مہر تا بہ ذرہ (سورج سے ذرے تک) دل و دل آئینہ ہے؛ طوطی (طوطے) کو شش جہت (چھ اور) سے آئینہ مقابل ہے۔ کائنات سورج سے دھول تک دل در دل آئینہ؛ اور طوطے کی طرح (جسے آئینے کے آگے سکھاتے ہیں) ہر شے کو چھ طرف سے آئینہ سامنے — عکس دیتا، سکھاتا۔ مطلع۔",
   "words": {
    "en": [
     [
      "az-mehr ta-ba-zarra",
      "from the sun to the mote"
     ],
     [
      "dil-o-dil",
      "heart and heart"
     ],
     [
      "tuti",
      "a parrot"
     ],
     [
      "shash-jihat",
      "the six directions"
     ],
     [
      "muqabil",
      "facing"
     ]
    ],
    "hi": [
     [
      "अज़-मेहर ता-ब-ज़र्रा",
      "सूरज से ज़र्रे तक"
     ],
     [
      "दिल-ओ-दिल",
      "दिल और दिल"
     ],
     [
      "तूती",
      "तोता"
     ],
     [
      "शश-जिहत",
      "छहों दिशाएँ"
     ],
     [
      "मुक़ाबिल",
      "सामने"
     ]
    ],
    "ur": [
     [
      "از مہر تا بہ ذرہ",
      "سورج سے ذرے تک"
     ],
     [
      "دل و دل",
      "دل اور دل"
     ],
     [
      "طوطی",
      "طوطا"
     ],
     [
      "شش جہت",
      "چھ سمتیں"
     ],
     [
      "مقابل",
      "سامنے"
     ]
    ]
   }
  },
  {
   "en": "Wonder is a thronging delight in the writhing of agitation; the mirror is the quicksilver pillow and the very support of the heart. A dense, Bedil-like verse: amazement is a crowding pleasure in restless writhing, and the mirror — restless as mercury — is both the heart's pillow and its mainstay. (Among the ghazal's genuinely contested lines; this is the best-supported reading.)",
   "hi": "हैरत तपिश (बेक़रारी) के ग़लतानी (लोटने/तड़पने) की लज़्ज़त का हुजूम है; आईना सीमाब (पारे)-सा बालिश (तकिया) और कमर-ए-दिल (दिल का सहारा) है। बेदिल-रंग का पेचीदा शेर: हैरत बेक़रारी की तड़प में उमड़ती लज़्ज़त है, और आईना — पारे-सा बेक़रार — दिल का तकिया भी और सहारा भी। (इस ग़ज़ल के सबसे मुश्किल, इख़्तिलाफ़ी शेरों में; यही सबसे क़ाबिल-ए-क़ुबूल मा'नी।)",
   "ur": "حیرت تپش (بے قراری) کے غلطانی (لوٹنے/تڑپنے) کی لذت کا ہجوم ہے؛ آئینہ سیماب (پارے) سا بالش (تکیہ) اور کمرِ دل (دل کا سہارا) ہے۔ بیدل رنگ کا پیچیدہ شعر: حیرت بے قراری کی تڑپ میں امڈتی لذت ہے، اور آئینہ — پارے سا بے قرار — دل کا تکیہ بھی اور سہارا بھی۔ (اس غزل کے سب سے مشکل، اختلافی شعروں میں؛ یہی سب سے قابلِ قبول معنی۔)",
   "words": {
    "en": [
     [
      "hairat",
      "wonder"
     ],
     [
      "ghaltani",
      "rolling, writhing"
     ],
     [
      "tapish",
      "agitation"
     ],
     [
      "simab",
      "quicksilver"
     ],
     [
      "balish",
      "a pillow"
     ],
     [
      "kamar-e-dil",
      "the support/waist of the heart"
     ]
    ],
    "hi": [
     [
      "हैरत",
      "अचरज"
     ],
     [
      "ग़लतानी",
      "लोटना, तड़पना"
     ],
     [
      "तपिश",
      "बेक़रारी"
     ],
     [
      "सीमाब",
      "पारा"
     ],
     [
      "बालिश",
      "तकिया"
     ],
     [
      "कमर-ए-दिल",
      "दिल का सहारा"
     ]
    ],
    "ur": [
     [
      "حیرت",
      "حیرت"
     ],
     [
      "غلطانی",
      "لوٹنا، تڑپنا"
     ],
     [
      "تپش",
      "بے قراری"
     ],
     [
      "سیماب",
      "پارہ"
     ],
     [
      "بالش",
      "تکیہ"
     ],
     [
      "کمرِ دل",
      "دل کا سہارا"
     ]
    ]
   }
  },
  {
   "en": "Heedlessness flutters its wings on the watermark of the sword-blade; here the mirror is the very back of the eye of the killer's playfulness. A knotted image: negligence hovers on the blade's jauhar, and the mirror reflects — backs — the mischief in the slayer's glancing eye. (A genuinely obscure line; reading given is the most defensible.)",
   "hi": "ग़फ़लत शमशीर के जौहर (आब) के बाल (पर) पर पर-फ़िशाँ (पर फैलाए) है; यहाँ आईना क़ातिल की शोख़ी की चश्म का पुश्त (पीछे) है। उलझा हुआ नक़्श: ग़फ़लत तलवार के जौहर पर मँडराती है, और आईना क़ातिल की शरारत-भरी आँख को पीछे से थामता/दिखाता है। (वाक़ई मुश्किल शेर; यही सबसे क़ाबिल-ए-दिफ़ा मा'नी।)",
   "ur": "غفلت شمشیر کے جوہر (آب) کے بال (پر) پر پر فشاں (پر پھیلائے) ہے؛ یہاں آئینہ قاتل کی شوخی کی چشم کا پشت (پیچھے) ہے۔ الجھا ہوا نقش: غفلت تلوار کے جوہر پر منڈلاتی ہے، اور آئینہ قاتل کی شرارت بھری آنکھ کو پیچھے سے تھامتا/دکھاتا ہے۔ (واقعی مشکل شعر؛ یہی سب سے قابلِ دفاع معنی۔)",
   "words": {
    "en": [
     [
      "ghaflat",
      "heedlessness"
     ],
     [
      "jauhar-e-shamshir",
      "the watermark of the sword"
     ],
     [
      "par-fishan",
      "scattering/spreading wings"
     ],
     [
      "pusht-e-chashm",
      "the back of the eye"
     ],
     [
      "shokhi",
      "playfulness"
     ]
    ],
    "hi": [
     [
      "ग़फ़लत",
      "बेख़बरी"
     ],
     [
      "जौहर-ए-शमशीर",
      "तलवार का आब/नक़्श"
     ],
     [
      "पर-फ़िशाँ",
      "पर फैलाए"
     ],
     [
      "पुश्त-ए-चश्म",
      "आँख का पिछला हिस्सा"
     ],
     [
      "शोख़ी",
      "शरारत"
     ]
    ],
    "ur": [
     [
      "غفلت",
      "بے خبری"
     ],
     [
      "جوہرِ شمشیر",
      "تلوار کا آب/نقش"
     ],
     [
      "پر فشاں",
      "پر پھیلائے"
     ],
     [
      "پشتِ چشم",
      "آنکھ کا پچھلا حصہ"
     ],
     [
      "شوخی",
      "شرارت"
     ]
    ]
   }
  },
  {
   "en": "The wonder-struck gaze — a lightning of spectacle, a playful spring; and behind the veil of air, the mirror is the fluttering wing of a slaughtered bird. The amazed eye dazzles like lightning and blooms like a mischievous spring, while, hidden in the 'veil of air,' the mirror quivers like the wing of a half-slain bird. (A deliberately rarefied image.)",
   "hi": "हैरत-निगाह बर्क़-ए-तमाशा (तमाशे की बिजली), बहार-ए-शोख़ (शोख़ बहार) है; और दर-पर्दा-ए-हवा (हवा के पर्दे में) आईना पर-ए-बिस्मिल (ज़बह हुए परिंदे का फड़कता पर) है। हैरान आँख बिजली-सी चौंध और शोख़ बहार-सी; और हवा के पर्दे में छुपा आईना किसी निस्फ़-ज़बह परिंदे के पर-सा फड़कता। (जान-बूझकर नाज़ुक-पेचीदा इस्तआरा।)",
   "ur": "حیرت نگاہ برقِ تماشا (تماشے کی بجلی)، بہارِ شوخ (شوخ بہار) ہے؛ اور در پردۂ ہوا (ہوا کے پردے میں) آئینہ پرِ بسمل (ذبح ہوئے پرندے کا پھڑکتا پر) ہے۔ حیران آنکھ بجلی سی چوند اور شوخ بہار سی؛ اور ہوا کے پردے میں چھپا آئینہ کسی نصف ذبح پرندے کے پر سا پھڑکتا۔ (جان بوجھ کر نازک پیچیدہ استعارہ۔)",
   "words": {
    "en": [
     [
      "barq-e-tamasha",
      "the lightning of spectacle"
     ],
     [
      "bahar-e-shokh",
      "a playful spring"
     ],
     [
      "dar-parda-e-hava",
      "behind the veil of air/desire"
     ],
     [
      "par-e-bismil",
      "the wing of a slaughtered bird"
     ]
    ],
    "hi": [
     [
      "बर्क़-ए-तमाशा",
      "तमाशे की बिजली"
     ],
     [
      "बहार-ए-शोख़",
      "शोख़ बहार"
     ],
     [
      "दर-पर्दा-ए-हवा",
      "हवा के पर्दे में"
     ],
     [
      "पर-ए-बिस्मिल",
      "ज़बह परिंदे का पर"
     ]
    ],
    "ur": [
     [
      "برقِ تماشا",
      "تماشے کی بجلی"
     ],
     [
      "بہارِ شوخ",
      "شوخ بہار"
     ],
     [
      "در پردۂ ہوا",
      "ہوا کے پردے میں"
     ],
     [
      "پرِ بسمل",
      "ذبح پرندے کا پر"
     ]
    ]
   }
  },
  {
   "en": "Here the fingernails of contrivance are left snapped off; the mirror is the watermark-talisman of an insoluble knot. Every scheme breaks trying to untie it: the mirror itself is the enchanted, hidden-patterned riddle no cleverness can undo.",
   "hi": "यहाँ नाख़ुन-ए-तदबीर (तदबीर के नाख़ुन) टूटकर रह गए हैं; आईना जौहर-तिलिस्म-ए-उक़्दा-ए-मुश्किल (मुश्किल गिरह का जौहरी तिलिस्म) है। हर चाल इस गिरह को खोलते टूट जाती है: आईना ख़ुद वो तिलिस्मी, जौहर-भरा मुअम्मा है जिसे कोई चतुराई नहीं सुलझा सकती।",
   "ur": "یہاں ناخنِ تدبیر (تدبیر کے ناخن) ٹوٹ کر رہ گئے ہیں؛ آئینہ جوہر طلسمِ عقدۂ مشکل (مشکل گرہ کا جوہری طلسم) ہے۔ ہر چال اس گرہ کو کھولتے ٹوٹ جاتی ہے: آئینہ خود وہ طلسمی، جوہر بھرا معما ہے جسے کوئی چالاکی نہیں سلجھا سکتی۔",
   "words": {
    "en": [
     [
      "nakhun-e-tadbir",
      "the nails of contrivance/strategy"
     ],
     [
      "jauhar",
      "watermark, essence"
     ],
     [
      "tilism",
      "a talisman, an enchantment"
     ],
     [
      "uqda-e-mushkil",
      "a difficult knot"
     ]
    ],
    "hi": [
     [
      "नाख़ुन-ए-तदबीर",
      "तदबीर के नाख़ुन"
     ],
     [
      "जौहर",
      "आब, जौहर"
     ],
     [
      "तिलिस्म",
      "जादू, तिलिस्म"
     ],
     [
      "उक़्दा-ए-मुश्किल",
      "मुश्किल गिरह"
     ]
    ],
    "ur": [
     [
      "ناخنِ تدبیر",
      "تدبیر کے ناخن"
     ],
     [
      "جوہر",
      "آب، جوہر"
     ],
     [
      "طلسم",
      "جادو، طلسم"
     ],
     [
      "عقدۂ مشکل",
      "مشکل گرہ"
     ]
    ]
   }
  },
  {
   "en": "Knee-companion of contemplation and co-ground of the rose's display, the mirror decks both solitude and the assembly. The mirror sits knee to knee with meditation and is also where the rose unveils itself; it adorns, with reflection, both the lonely retreat and the crowded gathering.",
   "hi": "तअम्मुल (ग़ौर-ओ-फ़िक्र) का हम-ज़ानू और गुल का हम-जल्वा-गाह; आईना ख़ल्वत (तन्हाई) और महफ़िल दोनों को आईना-बंद (आईनों से सजा) करता है। आईना सोच के साथ ज़ानू-ब-ज़ानू, और वहीं जहाँ गुल अपना जल्वा दिखाए; वो तन्हाई और महफ़िल दोनों को अपने अक्स से सजाता है।",
   "ur": "تامل (غور و فکر) کا ہم زانو اور گل کا ہم جلوہ گاہ؛ آئینہ خلوت (تنہائی) اور محفل دونوں کو آئینہ بند (آئینوں سے سجا) کرتا ہے۔ آئینہ سوچ کے ساتھ زانو بہ زانو، اور وہیں جہاں گل اپنا جلوہ دکھائے؛ وہ تنہائی اور محفل دونوں کو اپنے عکس سے سجاتا ہے۔",
   "words": {
    "en": [
     [
      "ham-zanu",
      "knee-companion"
     ],
     [
      "taammul",
      "contemplation"
     ],
     [
      "ham-jalwa-gah",
      "sharing the ground of display"
     ],
     [
      "aaina-band",
      "decked with mirrors"
     ],
     [
      "khalvat",
      "solitude"
     ]
    ],
    "hi": [
     [
      "हम-ज़ानू",
      "ज़ानू-ब-ज़ानू साथी"
     ],
     [
      "तअम्मुल",
      "ग़ौर-ओ-फ़िक्र"
     ],
     [
      "हम-जल्वा-गाह",
      "एक ही जल्वे की जगह"
     ],
     [
      "आईना-बंद",
      "आईनों से सजा"
     ],
     [
      "ख़ल्वत",
      "तन्हाई"
     ]
    ],
    "ur": [
     [
      "ہم زانو",
      "زانو بہ زانو ساتھی"
     ],
     [
      "تامل",
      "غور و فکر"
     ],
     [
      "ہم جلوہ گاہ",
      "ایک ہی جلوے کی جگہ"
     ],
     [
      "آئینہ بند",
      "آئینوں سے سجا"
     ],
     [
      "خلوت",
      "تنہائی"
     ]
    ]
   }
  },
  {
   "en": "The heart is the workshop of thought — and Asad, bereft of heart, finds that here the mirror is the threshold-stone of Bedil's shrine. The heart is where thought is wrought; and the destitute poet discovers that the mirror of reflection is the very doorstep of Bedil — the master whose style Ghalib followed. The closing verse, naming Bedil.",
   "hi": "दिल कार-गाह-ए-फ़िक्र (ख़याल का कारख़ाना) है, और असद — बे-नवा-ए-दिल (दिल की दौलत से ख़ाली) — यहाँ आईना संग-ए-आस्ताना-ए-‘बेदिल’ (बेदिल की दहलीज़ का पत्थर) है। दिल जहाँ फ़िक्र ढलती है; और बे-दिल शायर पाता है कि ग़ौर का आईना दरअसल मिर्ज़ा बेदिल की आस्ताँ का संग है — वही उस्ताद जिनके रंग पर ग़ालिब चले। मक़ता, बेदिल का ज़िक्र।",
   "ur": "دل کار گاہِ فکر (خیال کا کارخانہ) ہے، اور اسد — بے نوائے دل (دل کی دولت سے خالی) — یہاں آئینہ سنگِ آستانۂ ‘بیدل’ (بیدل کی دہلیز کا پتھر) ہے۔ دل جہاں فکر ڈھلتی ہے؛ اور بے دل شاعر پاتا ہے کہ غور کا آئینہ دراصل مرزا بیدل کی آستاں کا سنگ ہے — وہی استاد جن کے رنگ پر غالب چلے۔ مقطع، بیدل کا ذکر۔",
   "words": {
    "en": [
     [
      "kar-gah-e-fikr",
      "the workshop of thought"
     ],
     [
      "be-nava",
      "destitute, without means/voice"
     ],
     [
      "sang-e-astana",
      "the threshold-stone"
     ],
     [
      "bedil",
      "Mirza Bedil, the great Persian master-poet"
     ]
    ],
    "hi": [
     [
      "कार-गाह-ए-फ़िक्र",
      "ख़याल का कारख़ाना"
     ],
     [
      "बे-नवा",
      "मुफ़लिस, बे-सरमाया"
     ],
     [
      "संग-ए-आस्ताना",
      "दहलीज़ का पत्थर"
     ],
     [
      "बेदिल",
      "मिर्ज़ा बेदिल (बड़े फ़ारसी उस्ताद)"
     ]
    ],
    "ur": [
     [
      "کار گاہِ فکر",
      "خیال کا کارخانہ"
     ],
     [
      "بے نوا",
      "مفلس، بے سرمایہ"
     ],
     [
      "سنگِ آستانہ",
      "دہلیز کا پتھر"
     ],
     [
      "بیدل",
      "مرزا بیدل (بڑے فارسی استاد)"
     ]
    ]
   }
  }
 ],
 "14": [
  {
   "en": "In the state of composure and self-restraint, union itself feels like separation; love needs a playful beloved and a mad lover. Where both parties stay dignified and reserved, even being together is as cold as being apart — passion comes alive only with a pert beloved and a crazed lover. The opening verse.",
   "hi": "तमकीन (वक़ार) और ज़ब्त (संयम) के आलम में वस्ल भी हिज्र है; (सो) माशूक़-ए-शोख़ (चंचल महबूब) और आशिक़-ए-दीवाना चाहिए। जहाँ दोनों संजीदा-ओ-ज़ब्त में हों, वहाँ मिलन भी जुदाई-सा; इश्क़ को तो शोख़ महबूब और दीवाना आशिक़ चाहिए। मतला।",
   "ur": "تمکین (وقار) اور ضبط (ضبط) کے عالم میں وصل بھی ہجر ہے؛ (سو) معشوقِ شوخ (چنچل محبوب) اور عاشقِ دیوانہ چاہیے۔ جہاں دونوں سنجیدہ و ضبط میں ہوں، وہاں ملن بھی جدائی سا؛ عشق کو تو شوخ محبوب اور دیوانہ عاشق چاہیے۔ مطلع۔",
   "words": {
    "en": [
     [
      "vasl",
      "union"
     ],
     [
      "hijr",
      "separation"
     ],
     [
      "tamkin",
      "composure, dignity"
     ],
     [
      "zabt",
      "self-restraint"
     ],
     [
      "mashuq-e-shokh",
      "a playful beloved"
     ]
    ],
    "hi": [
     [
      "वस्ल",
      "मिलन"
     ],
     [
      "हिज्र",
      "जुदाई"
     ],
     [
      "तमकीन",
      "वक़ार, धीरज"
     ],
     [
      "ज़ब्त",
      "संयम"
     ],
     [
      "माशूक़-ए-शोख़",
      "चंचल महबूब"
     ]
    ],
    "ur": [
     [
      "وصل",
      "ملن"
     ],
     [
      "ہجر",
      "جدائی"
     ],
     [
      "تمکین",
      "وقار"
     ],
     [
      "ضبط",
      "ضبط"
     ],
     [
      "معشوقِ شوخ",
      "چنچل محبوب"
     ]
    ]
   }
  },
  {
   "en": "A kiss from those lips will surely be had some day — yes; but it takes extravagant longing and a rake's reckless daring. He will get the kiss eventually, but only through excessive desire and bold, carefree nerve.",
   "hi": "उस लब से बोसा कभी तो मिल ही जाएगा — हाँ; (पर) शौक़-ए-फ़ुज़ूल (हद से ज़्यादा चाह) और जुरअत-ए-रिंदाना (रिंद की बेबाक हिम्मत) चाहिए। बोसा आख़िर मिल रहेगा, मगर बे-पनाह चाह और बाँकी, बेबाक जुरअत से।",
   "ur": "اس لب سے بوسہ کبھی تو مل ہی جائے گا — ہاں؛ (پر) شوقِ فضول (حد سے زیادہ چاہ) اور جرأتِ رندانہ (رند کی بے باک ہمت) چاہیے۔ بوسہ آخر مل رہے گا، مگر بے پناہ چاہ اور بانکی، بے باک جرأت سے۔",
   "words": {
    "en": [
     [
      "bosa",
      "a kiss"
     ],
     [
      "shauq-e-fuzul",
      "excessive/extravagant longing"
     ],
     [
      "jurat-e-rindana",
      "a rake's daring"
     ]
    ],
    "hi": [
     [
      "बोसा",
      "चुंबन"
     ],
     [
      "शौक़-ए-फ़ुज़ूल",
      "हद से ज़्यादा चाह"
     ],
     [
      "जुरअत-ए-रिंदाना",
      "रिंद की बेबाक हिम्मत"
     ]
    ],
    "ur": [
     [
      "بوسہ",
      "بوسہ"
     ],
     [
      "شوقِ فضول",
      "حد سے زیادہ چاہ"
     ],
     [
      "جرأتِ رندانہ",
      "رند کی بے باک ہمت"
     ]
    ]
   }
  },
  {
   "en": "The lover should be the veil through which the beloved's splendour shows, as a candle's lantern-shade needs the moth's wing. Just as the glass shade completes and screens the candle's flame, the lover's self is the fitting screen for the beloved's manifestation. The title verse.",
   "hi": "आशिक़ को जल्वा-ए-जानाना (महबूब की तजल्ली) का नक़ाब (पर्दा) होना चाहिए; फ़ानूस-ए-शम्अ' (शमा के शीशे) को पर-ए-परवाना (परवाने का पर) चाहिए। जैसे शमा की लौ को शीशा थामता-ढाँपता है, वैसे आशिक़ का वुजूद महबूब के जल्वे का मुनासिब पर्दा है। उन्वानी शेर।",
   "ur": "عاشق کو جلوۂ جانانہ (محبوب کی تجلی) کا نقاب (پردہ) ہونا چاہیے؛ فانوسِ شمع (شمع کے شیشے) کو پرِ پروانہ (پروانے کا پر) چاہیے۔ جیسے شمع کی لو کو شیشہ تھامتا ڈھانپتا ہے، ویسے عاشق کا وجود محبوب کے جلوے کا مناسب پردہ ہے۔ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "naqab",
      "a veil"
     ],
     [
      "jalwa-e-janana",
      "the beloved's manifestation"
     ],
     [
      "fanus-e-sham",
      "a candle's lantern-globe"
     ],
     [
      "par-e-parwana",
      "the moth's wing"
     ]
    ],
    "hi": [
     [
      "नाक़ाब",
      "पर्दा, नक़ाब"
     ],
     [
      "जल्वा-ए-जानाना",
      "महबूब की तजल्ली"
     ],
     [
      "फ़ानूस-ए-शम्अ'",
      "शमा का शीशा"
     ],
     [
      "पर-ए-परवाना",
      "परवाने का पर"
     ]
    ],
    "ur": [
     [
      "نقاب",
      "پردہ، نقاب"
     ],
     [
      "جلوۂ جانانہ",
      "محبوب کی تجلی"
     ],
     [
      "فانوسِ شمع",
      "شمع کا شیشہ"
     ],
     [
      "پرِ پروانہ",
      "پروانے کا پر"
     ]
    ]
   }
  },
  {
   "en": "Let them cultivate a taste for the spectacle of cypress and rose; those who bear longing need no goblet and flask. The yearning ones require no wine — let them develop a relish for the garden's show instead, for longing is its own intoxication.",
   "hi": "सर्व-ओ-गुल (सरो और गुल) के तमाशे का दिमाग़ (ज़ौक़) पैदा करें; हसरत-कशों (आरज़ू उठाने वालों) को साग़र-ओ-मीना (जाम-ओ-सुराही) न चाहिए। आरज़ूमंदों को मय की हाजत नहीं; वो चमन के नज़ारे का चाव पैदा करें — हसरत ख़ुद एक नशा है।",
   "ur": "سرو و گل (سرو اور گل) کے تماشے کا دماغ (ذوق) پیدا کریں؛ حسرت کشوں (آرزو اٹھانے والوں) کو ساغر و مینا (جام و صراحی) نہ چاہیے۔ آرزومندوں کو مے کی حاجت نہیں؛ وہ چمن کے نظارے کا چاؤ پیدا کریں — حسرت خود ایک نشہ ہے۔",
   "words": {
    "en": [
     [
      "dimagh",
      "relish, taste"
     ],
     [
      "tamasha-e-sarv-o-gul",
      "the spectacle of cypress and rose"
     ],
     [
      "hasrat-kash",
      "bearers of longing"
     ],
     [
      "saghar-o-mina",
      "goblet and flask"
     ]
    ],
    "hi": [
     [
      "दिमाग़",
      "ज़ौक़, रुचि"
     ],
     [
      "तमाशा-ए-सर्व-ओ-गुल",
      "सरो-गुल का नज़ारा"
     ],
     [
      "हसरत-कश",
      "आरज़ू उठाने वाले"
     ],
     [
      "साग़र-ओ-मीना",
      "जाम और सुराही"
     ]
    ],
    "ur": [
     [
      "دماغ",
      "ذوق، رغبت"
     ],
     [
      "تماشائے سرو و گل",
      "سرو گل کا نظارہ"
     ],
     [
      "حسرت کش",
      "آرزو اٹھانے والے"
     ],
     [
      "ساغر و مینا",
      "جام اور صراحی"
     ]
    ]
   }
  },
  {
   "en": "The mad are the bearers of love's hidden secret; O undiscerning one, a treasure needs a wilderness. The crazed carry love's concealed treasure — and don't you know, fool, that treasure is always hidden in a ruin? So the ruined are its fit guardians.",
   "hi": "दीवाने ही राज़-ए-निहान-ए-इश्क़ (इश्क़ के छुपे राज़) के हामिल (उठाने वाले) हैं; ऐ बे-तमीज़, गंज (ख़ज़ाने) को वीराना चाहिए। दीवाने इश्क़ का पोशीदा ख़ज़ाना उठाए हैं; नादान, ख़ज़ाना तो वीराने में छुपता है — सो उजड़े ही उसके निगहबान।",
   "ur": "دیوانے ہی رازِ نہانِ عشق (عشق کے چھپے راز) کے حامل (اٹھانے والے) ہیں؛ اے بے تمیز، گنج (خزانے) کو ویرانہ چاہیے۔ دیوانے عشق کا پوشیدہ خزانہ اٹھائے ہیں؛ نادان، خزانہ تو ویرانے میں چھپتا ہے — سو اجڑے ہی اس کے نگہبان۔",
   "words": {
    "en": [
     [
      "divangan",
      "the mad"
     ],
     [
      "hamil",
      "a bearer"
     ],
     [
      "raz-e-nihan-e-ishq",
      "love's hidden secret"
     ],
     [
      "be-tamiz",
      "undiscerning"
     ],
     [
      "ganj",
      "a treasure"
     ],
     [
      "virana",
      "a wilderness, a ruin"
     ]
    ],
    "hi": [
     [
      "दीवानगाँ",
      "दीवाने"
     ],
     [
      "हामिल",
      "उठाने वाला"
     ],
     [
      "राज़-ए-निहान-ए-इश्क़",
      "इश्क़ का छुपा राज़"
     ],
     [
      "बे-तमीज़",
      "नासमझ"
     ],
     [
      "गंज",
      "ख़ज़ाना"
     ],
     [
      "वीराना",
      "उजाड़"
     ]
    ],
    "ur": [
     [
      "دیوانگاں",
      "دیوانے"
     ],
     [
      "حامل",
      "اٹھانے والا"
     ],
     [
      "رازِ نہانِ عشق",
      "عشق کا چھپا راز"
     ],
     [
      "بے تمیز",
      "ناسمجھ"
     ],
     [
      "گنج",
      "خزانہ"
     ],
     [
      "ویرانہ",
      "اجاڑ"
     ]
    ]
   }
  },
  {
   "en": "Cup-bearer, the bloom of the rose-season gives rapture; we have passed beyond vows — now a goblet is what's wanted. Spring's joy calls for wine; done with pledges of abstinence, he asks for the cup. A pun on paiman (vow) and paimana (goblet).",
   "hi": "साक़ी, गुल के मौसम की बहार सुरूर-बख़्श (मस्ती देने वाली) है; हम पैमाँ (अहद) से गुज़र गए, (अब) पैमाना (जाम) चाहिए। बहार की ख़ुशी मय माँगती है; तर्क की क़सम से आगे निकल आए — अब प्याला लाओ। ‘पैमाँ/पैमाना’ पर मा'नी-ख़ेज़ी।",
   "ur": "ساقی، گل کے موسم کی بہار سرور بخش (مستی دینے والی) ہے؛ ہم پیماں (عہد) سے گزر گئے، (اب) پیمانہ (جام) چاہیے۔ بہار کی خوشی مے مانگتی ہے؛ ترک کی قسم سے آگے نکل آئے — اب پیالہ لاؤ۔ ‘پیماں/پیمانہ’ پر معنی خیزی۔",
   "words": {
    "en": [
     [
      "saqi",
      "the cup-bearer"
     ],
     [
      "surur-bakhsh",
      "rapture-giving"
     ],
     [
      "paiman",
      "a vow"
     ],
     [
      "paimana",
      "a goblet"
     ]
    ],
    "hi": [
     [
      "साक़ी",
      "साक़ी"
     ],
     [
      "सुरूर-बख़्श",
      "मस्ती देने वाली"
     ],
     [
      "पैमाँ",
      "अहद, वादा"
     ],
     [
      "पैमाना",
      "जाम, प्याला"
     ]
    ],
    "ur": [
     [
      "ساقی",
      "ساقی"
     ],
     [
      "سرور بخش",
      "مستی دینے والی"
     ],
     [
      "پیماں",
      "عہد، وعدہ"
     ],
     [
      "پیمانہ",
      "جام، پیالہ"
     ]
    ]
   }
  },
  {
   "en": "The beloved's manner of conversation is itself the road, Asad; here there is nothing but enchantment, if it's a tale you want. Her way of speaking is the very path to follow — and if you come seeking a 'story' in it, you find only magic. The closing verse.",
   "hi": "यार की रविश-ए-गुफ़्तुगू (बात करने का अंदाज़) ही जादा (रास्ता) है, असद; यहाँ अगर अफ़्साना (कहानी) चाहिए तो फ़ुसूँ (जादू) के सिवा कुछ नहीं। महबूब के बोलने का ढंग ही राह है; और अगर उसमें ‘कहानी’ ढूँढो तो वो महज़ जादू है। मक़ता।",
   "ur": "یار کی روشِ گفتگو (بات کرنے کا انداز) ہی جادہ (راستہ) ہے، اسد؛ یہاں اگر افسانہ (کہانی) چاہیے تو فسوں (جادو) کے سوا کچھ نہیں۔ محبوب کے بولنے کا ڈھنگ ہی راہ ہے؛ اور اگر اس میں ‘کہانی’ ڈھونڈو تو وہ محض جادو ہے۔ مقطع۔",
   "words": {
    "en": [
     [
      "jada",
      "a road, a path"
     ],
     [
      "ravish-e-guftugu",
      "the manner of conversation"
     ],
     [
      "juz",
      "except"
     ],
     [
      "fusun",
      "magic, a spell"
     ],
     [
      "afsana",
      "a tale"
     ]
    ],
    "hi": [
     [
      "जादा",
      "रास्ता, राह"
     ],
     [
      "रविश-ए-गुफ़्तुगू",
      "बात करने का अंदाज़"
     ],
     [
      "जुज़",
      "सिवाय"
     ],
     [
      "फ़ुसूँ",
      "जादू"
     ],
     [
      "अफ़्साना",
      "कहानी"
     ]
    ],
    "ur": [
     [
      "جادہ",
      "راستہ، راہ"
     ],
     [
      "روشِ گفتگو",
      "بات کرنے کا انداز"
     ],
     [
      "جز",
      "سوائے"
     ],
     [
      "فسوں",
      "جادو"
     ],
     [
      "افسانہ",
      "کہانی"
     ]
    ]
   }
  }
 ],
 "15": [
  {
   "en": "The coquettish flash of the teeth is displayed for the sake of a smile; but the claim that friends are ever truly gathered together is a thing to laugh at. A smile shows the teeth — yet the very notion of lasting union among friends is laughable. The opening verse, on existence's hollowness.",
   "hi": "दंदाँ (दाँतों) की शोख़ी का नाज़ ख़ंदा (हँसी) के लिए दिखाया जाता है; पर अहबाब (दोस्तों) के जम'इय्यत (इकट्ठा होने) का दावा जा-ए-ख़ंदा (हँसी की बात) है। हँसी में दाँत चमकते हैं — पर ये दावा कि दोस्त कभी सच में जमा रहते हैं, महज़ मज़ाक़। मतला, हस्ती के खोखलेपन पर।",
   "ur": "دنداں (دانتوں) کی شوخی کا ناز خندہ (ہنسی) کے لیے دکھایا جاتا ہے؛ پر احباب (دوستوں) کے جمعیت (اکٹھا ہونے) کا دعوی جائے خندہ (ہنسی کی بات) ہے۔ ہنسی میں دانت چمکتے ہیں — پر یہ دعوی کہ دوست کبھی سچ میں جمع رہتے ہیں، محض مذاق۔ مطلع، ہستی کے کھوکھلے پن پر۔",
   "words": {
    "en": [
     [
      "naz-e-shokhi-e-dandan",
      "the coquetry of the teeth (in smiling)"
     ],
     [
      "barae-khanda",
      "for the sake of a smile"
     ],
     [
      "jam'iyyat-e-ahbab",
      "the togetherness of friends"
     ],
     [
      "ja-e-khanda",
      "an occasion for laughter"
     ]
    ],
    "hi": [
     [
      "नाज़-ए-शोख़ी-ए-दंदाँ",
      "दाँतों की शोख़ी"
     ],
     [
      "बराए-ख़ंदा",
      "हँसी के लिए"
     ],
     [
      "जम'इय्यत-ए-अहबाब",
      "दोस्तों का जमघट"
     ],
     [
      "जा-ए-ख़ंदा",
      "हँसी की बात"
     ]
    ],
    "ur": [
     [
      "نازِ شوخیِ دنداں",
      "دانتوں کی شوخی"
     ],
     [
      "برائے خندہ",
      "ہنسی کے لیے"
     ],
     [
      "جمعیتِ احباب",
      "دوستوں کا جمگھٹ"
     ],
     [
      "جائے خندہ",
      "ہنسی کی بات"
     ]
    ]
   }
  },
  {
   "en": "Even in non-existence the bud is absorbed in the cautionary lesson of the rose's end; a whole world of knee-bent contemplation sits behind the smile. The bud, before it even opens, broods on how the full rose withers — so behind every smile (every bloom) lies a world of thought about its own passing.",
   "hi": "अदम (नेस्ती) में भी ग़ुंचा (कली) अंजाम-ए-गुल (गुल के अंजाम) की इबरत में महव (गुम) है; ख़ंदा (हँसी/खिलने) के पीछे एक जहान ज़ानू-ब-ज़ानू तअम्मुल (ग़ौर) है। कली खिलने से पहले ही सोचती है कि भरा गुल कैसे मुरझाता है — सो हर मुस्कान के पीछे अपने ज़वाल पर फ़िक्र का एक जहान।",
   "ur": "عدم (نیستی) میں بھی غنچہ (کلی) انجامِ گل (گل کے انجام) کی عبرت میں محو (گم) ہے؛ خندہ (ہنسی/کھلنے) کے پیچھے ایک جہان زانو بہ زانو تامل (غور) ہے۔ کلی کھلنے سے پہلے ہی سوچتی ہے کہ بھرا گل کیسے مرجھاتا ہے — سو ہر مسکان کے پیچھے اپنے زوال پر فکر کا ایک جہان۔",
   "words": {
    "en": [
     [
      "adam",
      "non-existence"
     ],
     [
      "ghuncha",
      "a bud"
     ],
     [
      "ibrat",
      "an admonitory lesson"
     ],
     [
      "anjam-e-gul",
      "the rose's end"
     ],
     [
      "taammul",
      "contemplation"
     ]
    ],
    "hi": [
     [
      "अदम",
      "नेस्ती"
     ],
     [
      "ग़ुंचा",
      "कली"
     ],
     [
      "इबरत",
      "सीख, नसीहत"
     ],
     [
      "अंजाम-ए-गुल",
      "गुल का अंजाम"
     ],
     [
      "तअम्मुल",
      "ग़ौर, सोच"
     ]
    ],
    "ur": [
     [
      "عدم",
      "نیستی"
     ],
     [
      "غنچہ",
      "کلی"
     ],
     [
      "عبرت",
      "سیکھ، نصیحت"
     ],
     [
      "انجامِ گل",
      "گل کا انجام"
     ],
     [
      "تامل",
      "غور، سوچ"
     ]
    ]
   }
  },
  {
   "en": "To the gloom of dejection the pleasure of restlessness is forbidden; otherwise, to clench the teeth into the heart is the very foundation of a smile. The withered and gloomy are denied even restlessness — yet biting down on the heart in anguish is itself the base from which a (bitter) smile is built.",
   "hi": "कुल्फ़त-ए-अफ़्सुर्दगी (मायूसी की घुटन) को ऐश-ए-बेताबी (बेक़रारी का लुत्फ़) हराम है; वरना दंदाँ दर दिल अफ़्शुर्दन (दाँत दिल में गाड़ना) ख़ंदा (हँसी) की बुनियाद है। उदास-मुरझाए को बेक़रारी तक मना; वरना दर्द में दिल पर दाँत भींचना ही (तल्ख़) हँसी की बुनियाद है।",
   "ur": "کلفتِ افسردگی (مایوسی کی گھٹن) کو عیشِ بے تابی (بے قراری کا لطف) حرام ہے؛ ورنہ دنداں در دل افشردن (دانت دل میں گاڑنا) خندہ (ہنسی) کی بنیاد ہے۔ اداس مرجھائے کو بے قراری تک منع؛ ورنہ درد میں دل پر دانت بھینچنا ہی (تلخ) ہنسی کی بنیاد ہے۔",
   "words": {
    "en": [
     [
      "kulfat",
      "distress"
     ],
     [
      "afsurdagi",
      "dejection"
     ],
     [
      "aish-e-betabi",
      "the pleasure of restlessness"
     ],
     [
      "dandan dar dil afshurdan",
      "to clench the teeth into the heart"
     ],
     [
      "bina",
      "foundation"
     ]
    ],
    "hi": [
     [
      "कुल्फ़त",
      "घुटन, रंज"
     ],
     [
      "अफ़्सुर्दगी",
      "मायूसी"
     ],
     [
      "ऐश-ए-बेताबी",
      "बेक़रारी का लुत्फ़"
     ],
     [
      "दंदाँ दर दिल अफ़्शुर्दन",
      "दिल में दाँत गाड़ना"
     ],
     [
      "बिना",
      "बुनियाद"
     ]
    ],
    "ur": [
     [
      "کلفت",
      "گھٹن، رنج"
     ],
     [
      "افسردگی",
      "مایوسی"
     ],
     [
      "عیشِ بے تابی",
      "بے قراری کا لطف"
     ],
     [
      "دنداں در دل افشردن",
      "دل میں دانت گاڑنا"
     ],
     [
      "بنا",
      "بنیاد"
     ]
    ]
   }
  },
  {
   "en": "Friends deny the tumult within; otherwise, here the heart is an ocean of weeping while the lip is on familiar terms with the smile. People refuse to believe his inner storm, because on the surface the lip smiles even as the heart drowns in tears.",
   "hi": "शोरिश-ए-बातिन (अंदर के तूफ़ान) के अहबाब मुंकिर (इनकारी) हैं; वरना यहाँ दिल मुहीत-ए-गिर्या (रोने का समंदर) और लब आश्ना-ए-ख़ंदा (हँसी से वाक़िफ़) है। लोग उनके अंदरूनी तूफ़ान को नहीं मानते, क्योंकि ऊपर लब मुस्कुराते हैं जबकि दिल आँसुओं में डूबा है।",
   "ur": "شورشِ باطن (اندر کے طوفان) کے احباب منکر (انکاری) ہیں؛ ورنہ یہاں دل محیطِ گریہ (رونے کا سمندر) اور لب آشنائے خندہ (ہنسی سے واقف) ہے۔ لوگ ان کے اندرونی طوفان کو نہیں مانتے، کیونکہ اوپر لب مسکراتے ہیں جبکہ دل آنسوؤں میں ڈوبا ہے۔",
   "words": {
    "en": [
     [
      "shorish-e-batin",
      "inner tumult"
     ],
     [
      "munkir",
      "deniers"
     ],
     [
      "muhit-e-girya",
      "an ocean of weeping"
     ],
     [
      "ashna-e-khanda",
      "acquainted with the smile"
     ]
    ],
    "hi": [
     [
      "शोरिश-ए-बातिन",
      "अंदर का तूफ़ान"
     ],
     [
      "मुंकिर",
      "इनकार करने वाले"
     ],
     [
      "मुहीत-ए-गिर्या",
      "रोने का समंदर"
     ],
     [
      "आश्ना-ए-ख़ंदा",
      "हँसी से वाक़िफ़"
     ]
    ],
    "ur": [
     [
      "شورشِ باطن",
      "اندر کا طوفان"
     ],
     [
      "منکر",
      "انکار کرنے والے"
     ],
     [
      "محیطِ گریہ",
      "رونے کا سمندر"
     ],
     [
      "آشنائے خندہ",
      "ہنسی سے واقف"
     ]
    ]
   }
  },
  {
   "en": "So laughable are the self-sellings of existence that in every fall of the heart's price there rings the sound of laughter. Life keeps ludicrously selling itself off cheap; each time the heart's worth is knocked down, a bitter laughter sounds out.",
   "hi": "हस्ती की ख़ुद-फ़रोशियाँ (अपने को बेचना) इतनी जा-ए-ख़ंदा (हँसी की बात) हैं कि दिल की क़ीमत की हर शिकस्त (गिरावट) में सदा-ए-ख़ंदा (हँसी की आवाज़) है। ज़िंदगी बार-बार ख़ुद को सस्ते दाम बेचती है; जब-जब दिल का मोल गिरता है, एक तल्ख़ हँसी गूँजती है।",
   "ur": "ہستی کی خود فروشیاں (اپنے کو بیچنا) اتنی جائے خندہ (ہنسی کی بات) ہیں کہ دل کی قیمت کی ہر شکست (گراوٹ) میں صدائے خندہ (ہنسی کی آواز) ہے۔ زندگی بار بار خود کو سستے دام بیچتی ہے؛ جب جب دل کا مول گرتا ہے، ایک تلخ ہنسی گونجتی ہے۔",
   "words": {
    "en": [
     [
      "khud-faroshi",
      "selling oneself"
     ],
     [
      "hasti",
      "existence"
     ],
     [
      "shikast-e-qimat",
      "a fall in price"
     ],
     [
      "sada-e-khanda",
      "the sound of laughter"
     ]
    ],
    "hi": [
     [
      "ख़ुद-फ़रोशी",
      "अपने को बेचना"
     ],
     [
      "हस्ती",
      "वजूद"
     ],
     [
      "शिकस्त-ए-क़ीमत",
      "क़ीमत की गिरावट"
     ],
     [
      "सदा-ए-ख़ंदा",
      "हँसी की आवाज़"
     ]
    ],
    "ur": [
     [
      "خود فروشی",
      "اپنے کو بیچنا"
     ],
     [
      "ہستی",
      "وجود"
     ],
     [
      "شکستِ قیمت",
      "قیمت کی گراوٹ"
     ],
     [
      "صدائے خندہ",
      "ہنسی کی آواز"
     ]
    ]
   }
  },
  {
   "en": "Whether the sobering image is before the eye or ready pleasure is spread on the board, the expanse of both worlds is only as wide as the space of a single smile. Dwell on admonition or on pleasure as you will — the two worlds together are no bigger than the breadth of one smile.",
   "hi": "नज़र में नक़्श-ए-इबरत (इबरत का नक़्श) हो या बिसात पर नक़्द-ए-इशरत (ऐश की नक़दी), दो-जहाँ की वुसअ'त (फैलाव) महज़ यक-फ़ज़ा-ए-ख़ंदा (एक हँसी की जगह) के बराबर है। इबरत पर ग़ौर करो या ऐश पर, दोनों जहान मिलकर भी एक मुस्कान की चौड़ाई भर।",
   "ur": "نظر میں نقشِ عبرت (عبرت کا نقش) ہو یا بساط پر نقدِ عشرت (عیش کی نقدی)، دو جہاں کی وسعت (پھیلاؤ) محض یک فضائے خندہ (ایک ہنسی کی جگہ) کے برابر ہے۔ عبرت پر غور کرو یا عیش پر، دونوں جہان مل کر بھی ایک مسکان کی چوڑائی بھر۔",
   "words": {
    "en": [
     [
      "naqsh-e-ibrat",
      "the image of admonition"
     ],
     [
      "naqd-e-ishrat",
      "the ready coin of pleasure"
     ],
     [
      "bisat",
      "the spread, the board"
     ],
     [
      "vus'at",
      "expanse"
     ],
     [
      "yak-faza-e-khanda",
      "the space of a single smile"
     ]
    ],
    "hi": [
     [
      "नक़्श-ए-इबरत",
      "इबरत का नक़्श"
     ],
     [
      "नक़्द-ए-इशरत",
      "ऐश की नक़दी"
     ],
     [
      "बिसात",
      "बिछावन, बिसात"
     ],
     [
      "वुसअ'त",
      "फैलाव"
     ],
     [
      "यक-फ़ज़ा-ए-ख़ंदा",
      "एक हँसी की जगह"
     ]
    ],
    "ur": [
     [
      "نقشِ عبرت",
      "عبرت کا نقش"
     ],
     [
      "نقدِ عشرت",
      "عیش کی نقدی"
     ],
     [
      "بساط",
      "بساط، بچھاون"
     ],
     [
      "وسعت",
      "پھیلاؤ"
     ],
     [
      "یک فضائے خندہ",
      "ایک ہنسی کی جگہ"
     ]
    ]
   }
  },
  {
   "en": "To chase pleasure in existence is a thing for mockery, Asad; like the dawn and the dew, a smile's whole span of blooming is that brief. Pleasure-seeking in life is laughable: a smile flowers and is gone as quickly as morning and dewdrops vanish. The closing verse.",
   "hi": "हस्ती की इशरत-कोशी (ऐश की तलाश) जा-ए-इस्तिहज़ा (मज़ाक़ की बात) है, असद; सुब्ह ओ शबनम (भोर और ओस) की तरह ख़ंदा के नश्व-ओ-नुमा (खिलने) की फ़ुर्सत इतनी ही है। ज़िंदगी में ऐश ढूँढना हँसी की बात; मुस्कान खिलकर यूँ मिटती है जैसे सुबह और ओस पल में ग़ायब। मक़ता।",
   "ur": "ہستی کی عشرت کوشی (عیش کی تلاش) جائے استہزا (مذاق کی بات) ہے، اسد؛ صبح و شبنم (صبح اور اوس) کی طرح خندہ کے نشو و نما (کھلنے) کی فرصت اتنی ہی ہے۔ زندگی میں عیش ڈھونڈنا ہنسی کی بات؛ مسکان کھل کر یوں مٹتی ہے جیسے صبح اور اوس پل میں غائب۔ مقطع۔",
   "words": {
    "en": [
     [
      "ja-e-istihza",
      "an occasion for mockery"
     ],
     [
      "ishrat-koshi",
      "pleasure-seeking"
     ],
     [
      "subh-o-shabnam",
      "dawn and dew"
     ],
     [
      "nashv-o-numa",
      "growth, flourishing"
     ]
    ],
    "hi": [
     [
      "जा-ए-इस्तिहज़ा",
      "मज़ाक़ की बात"
     ],
     [
      "इशरत-कोशी",
      "ऐश की तलाश"
     ],
     [
      "सुब्ह ओ शबनम",
      "भोर और ओस"
     ],
     [
      "नश्व-ओ-नुमा",
      "खिलना, बढ़ना"
     ]
    ],
    "ur": [
     [
      "جائے استہزا",
      "مذاق کی بات"
     ],
     [
      "عشرت کوشی",
      "عیش کی تلاش"
     ],
     [
      "صبح و شبنم",
      "صبح اور اوس"
     ],
     [
      "نشو و نما",
      "کھلنا، بڑھنا"
     ]
    ]
   }
  }
 ],
 "16": [
  {
   "en": "The quicksilver backing lends the mirror its sheen; and we, with our restless hearts, are left dazzled and bewildered. As the mercury behind the glass gives the mirror its brightness, our unquiet hearts leave us in a trembling daze, like a dazzled mirror. (The wording of this opening verse is textually uncertain; this is the best-supported reading.)",
   "hi": "सीमाब-पुश्त (पारे की पुश्त) आईने को गर्मी-ओ-चमक देती है; और हम, दिल-ए-बे-क़रार (बेचैन दिल) वाले, हैरान किए हुए हैं। जैसे शीशे के पीछे का पारा आईने को चमक देता है, वैसे हमारे बेक़रार दिल हमें लरज़ती हैरत में छोड़ देते हैं। (इस मतले के अलफ़ाज़ नुस्ख़ों में मुख़्तलिफ़ हैं; यही सबसे क़ाबिल-ए-क़ुबूल मा'नी।)",
   "ur": "سیماب پشت (پارے کی پشت) آئینے کو گرمی و چمک دیتی ہے؛ اور ہم، دلِ بے قرار (بے چین دل) والے، حیران کیے ہوئے ہیں۔ جیسے شیشے کے پیچھے کا پارہ آئینے کو چمک دیتا ہے، ویسے ہمارے بے قرار دل ہمیں لرزتی حیرت میں چھوڑ دیتے ہیں۔ (اس مطلع کے الفاظ نسخوں میں مختلف ہیں؛ یہی سب سے قابلِ قبول معنی۔)",
   "words": {
    "en": [
     [
      "simab-pusht",
      "quicksilver-backed (a mirror)"
     ],
     [
      "garmi-e-aaina",
      "the sheen/heat of the mirror"
     ],
     [
      "hairan",
      "bewildered, dazzled"
     ],
     [
      "dil-e-be-qarar",
      "the restless heart"
     ]
    ],
    "hi": [
     [
      "सीमाब-पुश्त",
      "पारे की पुश्त वाला (आईना)"
     ],
     [
      "गर्मी-ए-आईना",
      "आईने की चमक"
     ],
     [
      "हैराँ",
      "हैरान"
     ],
     [
      "दिल-ए-बे-क़रार",
      "बेचैन दिल"
     ]
    ],
    "ur": [
     [
      "سیماب پشت",
      "پارے کی پشت والا (آئینہ)"
     ],
     [
      "گرمیِ آئینہ",
      "آئینے کی چمک"
     ],
     [
      "حیراں",
      "حیران"
     ],
     [
      "دلِ بے قرار",
      "بے چین دل"
     ]
    ]
   }
  },
  {
   "en": "The rose's embrace has opened only to bid farewell; O nightingale, come away — the days of spring are leaving. The rose spreads its petals as if for a last goodbye, so the nightingale had best depart: spring is ending.",
   "hi": "आग़ोश-ए-गुल (गुल की गोद) विदा के लिए कुशूदा (खुली) है; ऐ 'अंदलीब (बुलबुल) चल, कि बहार के दिन चले। गुल अपनी पंखुड़ियाँ गोया आख़िरी अलविदा को खोलता है; सो बुलबुल चल पड़े — बहार ख़त्म हो रही है।",
   "ur": "آغوشِ گل (گل کی گود) وداع کے لیے کشودہ (کھلی) ہے؛ اے عندلیب (بلبل) چل، کہ بہار کے دن چلے۔ گل اپنی پنکھڑیاں گویا آخری الوداع کو کھولتا ہے؛ سو بلبل چل پڑے — بہار ختم ہو رہی ہے۔",
   "words": {
    "en": [
     [
      "aghosh-e-gul",
      "the embrace of the rose"
     ],
     [
      "kushuda",
      "opened"
     ],
     [
      "barae-vida",
      "for farewell"
     ],
     [
      "andalib",
      "a nightingale"
     ]
    ],
    "hi": [
     [
      "आग़ोश-ए-गुल",
      "गुल की गोद"
     ],
     [
      "कुशूदा",
      "खुली हुई"
     ],
     [
      "बरा-ए-विदा",
      "विदा के लिए"
     ],
     [
      "'अंदलीब",
      "बुलबुल"
     ]
    ],
    "ur": [
     [
      "آغوشِ گل",
      "گل کی گود"
     ],
     [
      "کشودہ",
      "کھلی ہوئی"
     ],
     [
      "برائے وداع",
      "وداع کے لیے"
     ],
     [
      "عندلیب",
      "بلبل"
     ]
    ]
   }
  },
  {
   "en": "Thus, having held back my tears, I circle round the beloved — as one pours water over a loved one's head in sacrifice and then drinks it. Restraining his weeping, he goes round her in devotion, the way one circles water over a dear one to ward off harm, then drinks it down. The title verse.",
   "hi": "यूँ बाद-ए-ज़ब्त-ए-अश्क (आँसू रोककर) मैं यार के गिर्द फिरता हूँ — जैसे कोई किसी पर पानी वार कर पी जाए। आँसू थामकर वो महबूब के गिर्द यूँ घूमते हैं जैसे किसी अज़ीज़ के सर पर पानी वारकर (बला टालने को) ख़ुद पी लिया जाए — एक नज़्र-ओ-नियाज़।",
   "ur": "یوں بعدِ ضبطِ اشک (آنسو روک کر) میں یار کے گرد پھرتا ہوں — جیسے کوئی کسی پر پانی وار کر پی جائے۔ آنسو تھام کر وہ محبوب کے گرد یوں گھومتے ہیں جیسے کسی عزیز کے سر پر پانی وار کر (بلا ٹالنے کو) خود پی لیا جائے — ایک نذر و نیاز۔",
   "words": {
    "en": [
     [
      "bad-az-zabt-e-ashk",
      "after restraining tears"
     ],
     [
      "gird",
      "around"
     ],
     [
      "pani vaar ke peena",
      "to pour water over someone (in sacrifice) and drink it"
     ]
    ],
    "hi": [
     [
      "बाद-ए-ज़ब्त-ए-अश्क",
      "आँसू रोककर"
     ],
     [
      "गिर्द",
      "चारों ओर"
     ],
     [
      "पानी वार के पीना",
      "किसी पर पानी वारकर पी लेना (नज़्र)"
     ]
    ],
    "ur": [
     [
      "بعدِ ضبطِ اشک",
      "آنسو روک کر"
     ],
     [
      "گرد",
      "گرد، چاروں اور"
     ],
     [
      "پانی وار کے پینا",
      "کسی پر پانی وار کر پی لینا (نذر)"
     ]
    ]
   }
  },
  {
   "en": "After the beloved's farewell we writhe in blood; we are the very footprints left by the sole of her foot. Her going leaves them thrashing in their own blood — flattened and bloodied, they are nothing but the imprints her departing feet pressed into the dust.",
   "hi": "बाद-अज़-विदा-ए-यार (यार की विदा के बाद) हम ब-ख़ूँ दर तपीदा (ख़ून में तड़पते) हैं; हम निगार के कफ़-ए-पा (तलवे) के नक़्श-ए-क़दम हैं। उसके जाने पर वो अपने ही ख़ून में तड़पते हैं — कुचले, लहूलुहान — गोया उसके जाते क़दमों के छोड़े निशान भर।",
   "ur": "بعد از وداعِ یار (یار کی وداع کے بعد) ہم بہ خوں در تپیدہ (خون میں تڑپتے) ہیں؛ ہم نگار کے کفِ پا (تلوے) کے نقشِ قدم ہیں۔ اس کے جانے پر وہ اپنے ہی خون میں تڑپتے ہیں — کچلے، لہولہان — گویا اس کے جاتے قدموں کے چھوڑے نشان بھر۔",
   "words": {
    "en": [
     [
      "bad-az-vida",
      "after the farewell"
     ],
     [
      "ba-khun dar tapida",
      "writhing in blood"
     ],
     [
      "naqsh-e-qadam",
      "a footprint"
     ],
     [
      "kaf-e-pa-e-nigar",
      "the sole of the beloved's foot"
     ]
    ],
    "hi": [
     [
      "बाद-अज़-विदा",
      "विदा के बाद"
     ],
     [
      "ब-ख़ूँ दर तपीदा",
      "ख़ून में तड़पते"
     ],
     [
      "नक़्श-ए-क़दम",
      "क़दम का निशान"
     ],
     [
      "कफ़-ए-पा-ए-निगार",
      "महबूब का तलवा"
     ]
    ],
    "ur": [
     [
      "بعد از وداع",
      "وداع کے بعد"
     ],
     [
      "بہ خوں در تپیدہ",
      "خون میں تڑپتے"
     ],
     [
      "نقشِ قدم",
      "قدم کا نشان"
     ],
     [
      "کفِ پائے نگار",
      "محبوب کا تلوا"
     ]
    ]
   }
  },
  {
   "en": "The distress of our black-day fortune shows plainly on us; it is as if we were the practice-slate for the faint 'dust-script.' Our wretched luck is written on us as legibly as practice-writing on a tablet — we are the board on which misfortune's fine, ghostly hand is rehearsed.",
   "hi": "हमसे बख़्त-ए-सियाह-रोज़ (काले दिन की क़िस्मत) की कुल्फ़त (रंज) ज़ाहिर है; गोया हम ख़त-ए-ग़ुबार (ग़ुबार ख़त, महीन लिखावट) के तख़्ता-ए-मश्क़ (मश्क़ की तख़्ती) हैं। हमारी मनहूस क़िस्मत हम पर यूँ साफ़ लिखी है जैसे तख़्ती पर मश्क़ — हम वो तख़्ती जिस पर बदनसीबी की बारीक लिखावट की मश्क़ होती है।",
   "ur": "ہم سے بختِ سیاہ روز (کالے دن کی قسمت) کی کلفت (رنج) ظاہر ہے؛ گویا ہم خطِ غبار (غبار خط، مہین لکھاوٹ) کے تختۂ مشق (مشق کی تختی) ہیں۔ ہماری منحوس قسمت ہم پر یوں صاف لکھی ہے جیسے تختی پر مشق — ہم وہ تختی جس پر بدنصیبی کی باریک لکھاوٹ کی مشق ہوتی ہے۔",
   "words": {
    "en": [
     [
      "bakht-e-siyah-roz",
      "black-day fortune"
     ],
     [
      "kulfat",
      "distress"
     ],
     [
      "takhta-e-mashq",
      "a practice writing-board"
     ],
     [
      "khat-e-ghubar",
      "ghubar script (a very fine, faint hand)"
     ]
    ],
    "hi": [
     [
      "बख़्त-ए-सियाह-रोज़",
      "काले दिन की क़िस्मत"
     ],
     [
      "कुल्फ़त",
      "रंज, घुटन"
     ],
     [
      "तख़्ता-ए-मश्क़",
      "मश्क़ की तख़्ती"
     ],
     [
      "ख़त-ए-ग़ुबार",
      "ग़ुबार ख़त (महीन लिखावट)"
     ]
    ],
    "ur": [
     [
      "بختِ سیاہ روز",
      "کالے دن کی قسمت"
     ],
     [
      "کلفت",
      "رنج، گھٹن"
     ],
     [
      "تختۂ مشق",
      "مشق کی تختی"
     ],
     [
      "خطِ غبار",
      "غبار خط (مہین لکھاوٹ)"
     ]
    ]
   }
  },
  {
   "en": "We keep gazing with longing at the lustre and colour of the rose; our tears are like dew on the eyelashes of the thorn. Deprived, they watch the rose's freshness yearningly — and their tears hang like dewdrops on the thorn's 'lashes,' the thorn weeping at a beauty it cannot have.",
   "hi": "हम हसरत से गुल के आब-ओ-रंग (ताज़गी-ओ-रंगत) को देखते रहते हैं; हमारे अश्क (आँसू) मिज़गान-ए-ख़ार (काँटे की पलकों) पर शबनम (ओस) की तरह हैं। महरूम होकर वो गुल की ताज़गी हसरत से ताकते हैं; और उनके आँसू काँटे की पलकों पर ओस-से — काँटा जो हुस्न पर रोए जो उसे नसीब नहीं।",
   "ur": "ہم حسرت سے گل کے آب و رنگ (تازگی و رنگت) کو دیکھتے رہتے ہیں؛ ہمارے اشک (آنسو) مژگانِ خار (کانٹے کی پلکوں) پر شبنم (اوس) کی طرح ہیں۔ محروم ہو کر وہ گل کی تازگی حسرت سے تاکتے ہیں؛ اور ان کے آنسو کانٹے کی پلکوں پر اوس سے — کانٹا جو حسن پر روئے جو اسے نصیب نہیں۔",
   "words": {
    "en": [
     [
      "hasrat",
      "longing"
     ],
     [
      "aab-o-rang-e-gul",
      "the lustre and colour of the rose"
     ],
     [
      "manind-e-shabnam",
      "like dew"
     ],
     [
      "mizhgan-e-khar",
      "the eyelashes of the thorn"
     ]
    ],
    "hi": [
     [
      "हसरत",
      "आरज़ू"
     ],
     [
      "आब-ओ-रंग-ए-गुल",
      "गुल की ताज़गी-ओ-रंगत"
     ],
     [
      "मानिंद-ए-शबनम",
      "ओस की तरह"
     ],
     [
      "मिज़गान-ए-ख़ार",
      "काँटे की पलकें"
     ]
    ],
    "ur": [
     [
      "حسرت",
      "آرزو"
     ],
     [
      "آب و رنگِ گل",
      "گل کی تازگی و رنگت"
     ],
     [
      "مانندِ شبنم",
      "اوس کی طرح"
     ],
     [
      "مژگانِ خار",
      "کانٹے کی پلکیں"
     ]
    ]
   }
  },
  {
   "en": "From the constant exercise of longing for union and grieving at separation, Asad, we are no longer fit for the cares of the world. So wholly given to love's double drill — the hope of union, the sorrow of parting — that he has grown useless for ordinary worldly concerns. The closing verse.",
   "hi": "वस्ल के ख़याल और हिज्र के ग़म की मश्क़ (मुसलसल अभ्यास) से, असद, हम ग़म-ए-रोज़गार (दुनिया के झंझट) के लायक़ नहीं रहे। मिलन की आस और जुदाई के ग़म की इसी मश्क़ में इतने डूबे कि दुनियावी फ़िक्रों के क़ाबिल ही न रहे। मक़ता।",
   "ur": "وصل کے خیال اور ہجر کے غم کی مشق (مسلسل مشق) سے، اسد، ہم غمِ روزگار (دنیا کے جھنجھٹ) کے لائق نہیں رہے۔ ملن کی آس اور جدائی کے غم کی اسی مشق میں اتنے ڈوبے کہ دنیاوی فکروں کے قابل ہی نہ رہے۔ مقطع۔",
   "words": {
    "en": [
     [
      "mashq",
      "practice, constant exercise"
     ],
     [
      "fikr-e-vasl",
      "the thought of union"
     ],
     [
      "gham-e-hijr",
      "the grief of separation"
     ],
     [
      "gham-e-rozgar",
      "the cares of the world/livelihood"
     ]
    ],
    "hi": [
     [
      "मश्क़",
      "अभ्यास, मश्क़"
     ],
     [
      "फ़िक्र-ए-वस्ल",
      "मिलन का ख़याल"
     ],
     [
      "ग़म-ए-हिज्र",
      "जुदाई का ग़म"
     ],
     [
      "ग़म-ए-रोज़गार",
      "दुनिया/रोज़ी के झंझट"
     ]
    ],
    "ur": [
     [
      "مشق",
      "مشق، مسلسل مشق"
     ],
     [
      "فکرِ وصل",
      "ملن کا خیال"
     ],
     [
      "غمِ ہجر",
      "جدائی کا غم"
     ],
     [
      "غمِ روزگار",
      "دنیا/روزی کے جھنجھٹ"
     ]
    ]
   }
  }
 ],
 "17": [
  {
   "en": "Let me borrow one sweet dream from my sleeping fortune — but, Ghalib, the fear is: how shall I ever repay it? He would take a loan of a single happy dream from his dormant luck, then dreads the debt he could never discharge. (In the recited order this near-maqta opens the ghazal; sher 10 repeats it with the pen-name Asad.)",
   "hi": "सोई हुई क़िस्मत से एक ख़ुश-ख़्वाब उधार (वाम) ले लूँ — पर, ग़ालिब, ये ख़ौफ़ है कि उसे चुकाऊँगा (अदा करूँ) कहाँ से? बख़्त-ए-ख़ुफ़्ता (सोई क़िस्मत) से एक मीठा ख़्वाब क़र्ज़ ले तो लें, मगर अदायगी का डर। (तरतीब-ए-क़िरअत में ये क़रीब-ए-मक़ता पहले है; शेर 10 यही ‘असद’ के साथ दोहराता है।)",
   "ur": "سوئی ہوئی قسمت سے ایک خوش خواب ادھار (وام) لے لوں — پر، غالب، یہ خوف ہے کہ اسے چکاؤں گا (ادا کروں) کہاں سے؟ بختِ خفتہ (سوئی قسمت) سے ایک میٹھا خواب قرض لے تو لیں، مگر ادائیگی کا ڈر۔ (ترتیبِ قرات میں یہ قریبِ مقطع پہلے ہے؛ شعر ۱۰ یہی ‘اسد’ کے ساتھ دہراتا ہے۔)",
   "words": {
    "en": [
     [
      "vaam",
      "a loan"
     ],
     [
      "bakht-e-khufta",
      "sleeping/dormant fortune"
     ],
     [
      "yak-khwab-e-khush",
      "one sweet dream"
     ],
     [
      "ada karun",
      "I repay"
     ]
    ],
    "hi": [
     [
      "वाम",
      "उधार, क़र्ज़"
     ],
     [
      "बख़्त-ए-ख़ुफ़्ता",
      "सोई हुई क़िस्मत"
     ],
     [
      "यक-ख़्वाब-ए-ख़ुश",
      "एक ख़ुश ख़्वाब"
     ],
     [
      "अदा करूँ",
      "चुकाऊँ"
     ]
    ],
    "ur": [
     [
      "وام",
      "ادھار، قرض"
     ],
     [
      "بختِ خفتہ",
      "سوئی ہوئی قسمت"
     ],
     [
      "یک خوابِ خوش",
      "ایک خوش خواب"
     ],
     [
      "ادا کروں",
      "چکاؤں"
     ]
    ]
   }
  },
  {
   "en": "What a joyous frenzy — that I announce the madness of annihilation; like the dust of the road, I fling open the robe of existence. He revels in a wildness that proclaims love's self-effacement, tearing the garment of being open the way roadside dust scatters loose. The title verse.",
   "hi": "कैसी ख़ुश वहशत — कि मैं जुनून-ए-फ़ना (मिटने के दीवानेपन) का ऐलान (अर्ज़) करूँ; गर्द-ए-राह (रास्ते की धूल) की तरह जामा-ए-हस्ती (वजूद का लिबास) को क़बा (खुला चोग़ा) कर दूँ। वो दीवानगी जो फ़ना का इश्तिहार हो, और वजूद को यूँ चाक करे जैसे राह की धूल बिखर जाए। उन्वानी शेर।",
   "ur": "کیسی خوش وحشت — کہ میں جنونِ فنا (مٹنے کے دیوانے پن) کا اعلان (عرض) کروں؛ گردِ راہ (راستے کی دھول) کی طرح جامۂ ہستی (وجود کا لباس) کو قبا (کھلا چوغہ) کر دوں۔ وہ دیوانگی جو فنا کا اشتہار ہو، اور وجود کو یوں چاک کرے جیسے راہ کی دھول بکھر جائے۔ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "khush vahshat",
      "a joyous frenzy"
     ],
     [
      "arz",
      "to display, announce"
     ],
     [
      "junun-e-fana",
      "the madness of annihilation"
     ],
     [
      "jama-e-hasti",
      "the robe of existence"
     ],
     [
      "qaba",
      "an open-fronted robe"
     ]
    ],
    "hi": [
     [
      "ख़ुश वहशत",
      "ख़ुशगवार दीवानगी"
     ],
     [
      "अर्ज़",
      "ऐलान, पेशकश"
     ],
     [
      "जुनून-ए-फ़ना",
      "मिटने का जुनून"
     ],
     [
      "जामा-ए-हस्ती",
      "वजूद का लिबास"
     ],
     [
      "क़बा",
      "खुला चोग़ा"
     ]
    ],
    "ur": [
     [
      "خوش وحشت",
      "خوشگوار دیوانگی"
     ],
     [
      "عرض",
      "اعلان، پیشکش"
     ],
     [
      "جنونِ فنا",
      "مٹنے کا جنون"
     ],
     [
      "جامۂ ہستی",
      "وجود کا لباس"
     ],
     [
      "قبا",
      "کھلا چوغہ"
     ]
    ]
   }
  },
  {
   "en": "If, after death, I were to complain of the heart's wild restlessness, I would throw open a whole desert brimming with waves of dust. Even from the grave his unquiet heart would raise a dust-storm wide as a wilderness.",
   "hi": "अगर बाद-ए-मर्ग (मौत के बाद) मैं वहशत-ए-दिल (दिल की बेचैनी) का गिला (शिकायत) करूँ, तो मौज-ए-ग़ुबार (धूल की लहरों) से भरा एक पूरा दश्त (रेगिस्तान) खोल (वा) दूँ। क़ब्र से भी उसका बेक़रार दिल सहरा-भर ग़ुबार उठा दे।",
   "ur": "اگر بعد از مرگ (موت کے بعد) میں وحشتِ دل (دل کی بے چینی) کا گلہ (شکایت) کروں، تو موجِ غبار (دھول کی لہروں) سے بھرا ایک پورا دشت (ریگستان) کھول (وا) دوں۔ قبر سے بھی اس کا بے قرار دل صحرا بھر غبار اٹھا دے۔",
   "words": {
    "en": [
     [
      "bad-e-marg",
      "after death"
     ],
     [
      "vahshat-e-dil",
      "the heart's wild restlessness"
     ],
     [
      "gila",
      "a complaint"
     ],
     [
      "mauj-e-ghubar",
      "waves of dust"
     ],
     [
      "dasht",
      "a desert"
     ]
    ],
    "hi": [
     [
      "बाद-ए-मर्ग",
      "मौत के बाद"
     ],
     [
      "वहशत-ए-दिल",
      "दिल की बेचैनी"
     ],
     [
      "गिला",
      "शिकायत"
     ],
     [
      "मौज-ए-ग़ुबार",
      "धूल की लहरें"
     ],
     [
      "दश्त",
      "रेगिस्तान"
     ]
    ],
    "ur": [
     [
      "بعد از مرگ",
      "موت کے بعد"
     ],
     [
      "وحشتِ دل",
      "دل کی بے چینی"
     ],
     [
      "گلہ",
      "شکایت"
     ],
     [
      "موجِ غبار",
      "دھول کی لہریں"
     ],
     [
      "دشت",
      "ریگستان"
     ]
    ]
   }
  },
  {
   "en": "Come, O spring of coquetry — so that from your graceful gait I may make my turban the dust of the rose-branch of your footprint. He begs the beloved to walk by, longing to crown his head with the very dust her step raises, as though it were a flowering bough.",
   "hi": "आ, ऐ बहार-ए-नाज़ (नाज़ की बहार, यानी महबूब) — कि तेरे ख़िराम (चाल) से दस्तार (पगड़ी) को तेरे नक़्श-ए-पा (क़दम के निशान) के गुल की शाख़ की गर्द (धूल) बना लूँ। महबूब गुज़रे तो उसके क़दमों की धूल को, गोया फूलों की टहनी, सर पर सजा लूँ।",
   "ur": "آ، اے بہارِ ناز (ناز کی بہار، یعنی محبوب) — کہ تیرے خرام (چال) سے دستار (پگڑی) کو تیرے نقشِ پا (قدم کے نشان) کے گل کی شاخ کی گرد (دھول) بنا لوں۔ محبوب گزرے تو اس کے قدموں کی دھول کو، گویا پھولوں کی ٹہنی، سر پر سجا لوں۔",
   "words": {
    "en": [
     [
      "bahar-e-naz",
      "the spring of coquetry (the beloved)"
     ],
     [
      "khiram",
      "a graceful gait"
     ],
     [
      "dastar",
      "a turban"
     ],
     [
      "naqsh-e-pa",
      "a footprint"
     ],
     [
      "gard",
      "dust"
     ]
    ],
    "hi": [
     [
      "बहार-ए-नाज़",
      "नाज़ की बहार (महबूब)"
     ],
     [
      "ख़िराम",
      "ख़ुशख़िरामी, चाल"
     ],
     [
      "दस्तार",
      "पगड़ी"
     ],
     [
      "नक़्श-ए-पा",
      "क़दम का निशान"
     ],
     [
      "गर्द",
      "धूल"
     ]
    ],
    "ur": [
     [
      "بہارِ ناز",
      "ناز کی بہار (محبوب)"
     ],
     [
      "خرام",
      "خوش خرامی، چال"
     ],
     [
      "دستار",
      "پگڑی"
     ],
     [
      "نقشِ پا",
      "قدم کا نشان"
     ],
     [
      "گرد",
      "دھول"
     ]
    ]
   }
  },
  {
   "en": "What a happy abjectness — that in the desert of waiting, like the road itself, I line my gaze with collyrium made of the path's dust. So long has he lain in wait on the road that its dust becomes the kohl darkening his watching eyes.",
   "hi": "कैसी ख़ुश ऊफ़्तादगी (गिरी हुई हालत, आजिज़ी) — कि सहरा-ए-इंतिज़ार (इंतज़ार के रेगिस्तान) में, जादा (रास्ते) की तरह, राह की गर्द से निगाह को सुर्मा-सा (काजल-सा) कर लूँ। राह पर इतना इंतज़ार कि रास्ते की धूल ही आँखों का सुर्मा बन जाए।",
   "ur": "کیسی خوش افتادگی (گری ہوئی حالت، عاجزی) — کہ صحرائے انتظار (انتظار کے ریگستان) میں، جادہ (راستے) کی طرح، راہ کی گرد سے نگاہ کو سرمہ سا (کاجل سا) کر لوں۔ راہ پر اتنا انتظار کہ راستے کی دھول ہی آنکھوں کا سرمہ بن جائے۔",
   "words": {
    "en": [
     [
      "uftadagi",
      "a fallen, humble state"
     ],
     [
      "sahra-e-intizar",
      "the desert of waiting"
     ],
     [
      "jada",
      "a road, a path"
     ],
     [
      "nigah",
      "the gaze"
     ],
     [
      "surma",
      "kohl, collyrium"
     ]
    ],
    "hi": [
     [
      "ऊफ़्तादगी",
      "आजिज़ी, गिरी हालत"
     ],
     [
      "सहरा-ए-इंतिज़ार",
      "इंतज़ार का रेगिस्तान"
     ],
     [
      "जादा",
      "रास्ता"
     ],
     [
      "निगह",
      "निगाह"
     ],
     [
      "सुर्मा",
      "काजल"
     ]
    ],
    "ur": [
     [
      "افتادگی",
      "عاجزی، گری حالت"
     ],
     [
      "صحرائے انتظار",
      "انتظار کا ریگستان"
     ],
     [
      "جادہ",
      "راستہ"
     ],
     [
      "نگہ",
      "نگاہ"
     ],
     [
      "سرمہ",
      "کاجل"
     ]
    ]
   }
  },
  {
   "en": "Such patience — yet the style that my heart arrives a captive of its own rent; such pain — yet the ambush in which I keep the road of lament lying open. He wears composure while his torn heart stays shackled, and nurses his anguish while lying in wait to let his wailing loose. (A tangled verse; this is the best-supported sense.)",
   "hi": "ऐसा सब्र — और ये अदा कि दिल असीर-ए-चाक (चाक का क़ैदी) बनकर आए; ऐसा दर्द — और ये कमीं (घात) कि रह-ए-नाला (फ़रियाद का रास्ता) खुली (वा) रखूँ। ज़ाहिर में सब्र, पर चाक दिल क़ैद में; दर्द थामे, पर नाले को छोड़ने की ताक में। (उलझा शेर; यही सबसे क़ाबिल-ए-क़ुबूल मा'नी।)",
   "ur": "ایسا صبر — اور یہ ادا کہ دل اسیرِ چاک (چاک کا قیدی) بن کر آئے؛ ایسا درد — اور یہ کمیں (گھات) کہ رہِ نالہ (فریاد کا راستہ) کھلی (وا) رکھوں۔ ظاہر میں صبر، پر چاک دل قید میں؛ درد تھامے، پر نالے کو چھوڑنے کی تاک میں۔ (الجھا شعر؛ یہی سب سے قابلِ قبول معنی۔)",
   "words": {
    "en": [
     [
      "sabr",
      "patience"
     ],
     [
      "asir-e-chak",
      "captive of the rent/tear"
     ],
     [
      "kamin",
      "an ambush, lying in wait"
     ],
     [
      "rah-e-nala",
      "the road of lament"
     ],
     [
      "wa",
      "open"
     ]
    ],
    "hi": [
     [
      "सब्र",
      "धीरज"
     ],
     [
      "असीर-ए-चाक",
      "चाक का क़ैदी"
     ],
     [
      "कमीं",
      "घात"
     ],
     [
      "रह-ए-नाला",
      "फ़रियाद का रास्ता"
     ],
     [
      "वा",
      "खुला"
     ]
    ],
    "ur": [
     [
      "صبر",
      "دھیرج"
     ],
     [
      "اسیرِ چاک",
      "چاک کا قیدی"
     ],
     [
      "کمیں",
      "گھات"
     ],
     [
      "رہِ نالہ",
      "فریاد کا راستہ"
     ],
     [
      "وا",
      "کھلا"
     ]
    ]
   }
  },
  {
   "en": "I am so without appetite for fortune's favour that I would make even the shadow of the Huma's wing into a scar to be wild over. He so refuses to be beholden to luck that the auspicious Huma's shadow — said to confer kingship — he treats as a brand to rage against. The Huma is the legendary bird whose shadow crowns a king.",
   "hi": "मैं मिन्नत-ए-इक़बाल (इक़बाल के एहसान) का इतना बे-दिमाग़ (बेपरवा, बेज़ार) हूँ कि साया-ए-बाल-ए-हुमा (हुमा के पर का साया) को भी दाग़ बनाकर वहशत करूँ। क़िस्मत का एहसान मंज़ूर नहीं — हुमा का बादशाही देने वाला साया भी दाग़-सा लगे। (हुमा: वो परिंदा जिसका साया बादशाही देता है।)",
   "ur": "میں منتِ اقبال (اقبال کے احسان) کا اتنا بے دماغ (بے پروا، بیزار) ہوں کہ سایۂ بالِ ہما (ہما کے پر کا سایہ) کو بھی داغ بنا کر وحشت کروں۔ قسمت کا احسان منظور نہیں — ہما کا بادشاہی دینے والا سایہ بھی داغ سا لگے۔ (ہما: وہ پرندہ جس کا سایہ بادشاہی دیتا ہے۔)",
   "words": {
    "en": [
     [
      "be-dimagh",
      "disinclined, without relish"
     ],
     [
      "minnat-e-iqbal",
      "the obligation of good fortune"
     ],
     [
      "dagh",
      "a scar, a brand"
     ],
     [
      "saya-e-bal-e-huma",
      "the shadow of the Huma's wing"
     ]
    ],
    "hi": [
     [
      "बे-दिमाग़",
      "बेज़ार, बेपरवा"
     ],
     [
      "मिन्नत-ए-इक़बाल",
      "इक़बाल का एहसान"
     ],
     [
      "दाग़",
      "घाव, निशान"
     ],
     [
      "साया-ए-बाल-ए-हुमा",
      "हुमा के पर का साया"
     ]
    ],
    "ur": [
     [
      "بے دماغ",
      "بیزار، بے پروا"
     ],
     [
      "منتِ اقبال",
      "اقبال کا احسان"
     ],
     [
      "داغ",
      "گھاؤ، نشان"
     ],
     [
      "سایۂ بالِ ہما",
      "ہما کے پر کا سایہ"
     ]
    ]
   }
  },
  {
   "en": "I am such a supplicant for the pleasure of cruelty that I turn the sword of tyranny into the bent back of my own entreaty. He craves the delight of her violence so much that he bows toward the very blade as if it were the arc of his plea. (The wording is contested; this is the likeliest reading.)",
   "hi": "मैं इल्तिमास-ए-लज़्ज़त-ए-बेदाद (ज़ुल्म के लुत्फ़ की गुज़ारिश) का ऐसा तलबगार हूँ कि तेग़-ए-सितम (ज़ुल्म की तलवार) को ही पुश्त-ए-ख़म-ए-इल्तिजा (इल्तिजा के ख़म की पुश्त) बना लूँ। ज़ुल्म के मज़े का ऐसा भूखा कि तलवार की तरफ़ ही झुककर गुज़ारिश करूँ। (अलफ़ाज़ मुख़्तलिफ़-फ़ीह; यही क़रीन-ए-क़यास।)",
   "ur": "میں التماسِ لذتِ بے داد (ظلم کے لطف کی گزارش) کا ایسا طلب گار ہوں کہ تیغِ ستم (ظلم کی تلوار) کو ہی پشتِ خمِ التجا (التجا کے خم کی پشت) بنا لوں۔ ظلم کے مزے کا ایسا بھوکا کہ تلوار کی طرف ہی جھک کر گزارش کروں۔ (الفاظ مختلف فیہ؛ یہی قرینِ قیاس۔)",
   "words": {
    "en": [
     [
      "iltimas",
      "an entreaty"
     ],
     [
      "lazzat-e-bedad",
      "the pleasure of injustice"
     ],
     [
      "tegh-e-sitam",
      "the sword of tyranny"
     ],
     [
      "pusht-e-kham",
      "a bent back/arc"
     ],
     [
      "iltija",
      "supplication"
     ]
    ],
    "hi": [
     [
      "इल्तिमास",
      "गुज़ारिश"
     ],
     [
      "लज़्ज़त-ए-बेदाद",
      "ज़ुल्म का लुत्फ़"
     ],
     [
      "तेग़-ए-सितम",
      "ज़ुल्म की तलवार"
     ],
     [
      "पुश्त-ए-ख़म",
      "झुकी पुश्त"
     ],
     [
      "इल्तिजा",
      "विनती"
     ]
    ],
    "ur": [
     [
      "التماس",
      "گزارش"
     ],
     [
      "لذتِ بے داد",
      "ظلم کا لطف"
     ],
     [
      "تیغِ ستم",
      "ظلم کی تلوار"
     ],
     [
      "پشتِ خم",
      "جھکی پشت"
     ],
     [
      "التجا",
      "التجا"
     ]
    ]
   }
  },
  {
   "en": "I am such a secret of lament that, through the commentary of a humble glance, I scatter — out of the dust of collyrium — a whole page of voice. His wail is so inward it can be 'written' only by a self-abasing look, its ink the fine dust of kohl, its page silent sound. A deliberately recondite verse.",
   "hi": "मैं राज़-ए-नाला (फ़रियाद का राज़) ऐसा हूँ कि ब-शरह-ए-निगाह-ए-इज्ज़ (आजिज़ी की निगाह की शरह से) ग़ुबार-ए-सुर्मा (सुर्मे की धूल) से फ़र्द-ए-सदा (आवाज़ का सफ़्हा) अफ़्शाँ (बिखेर) करूँ। नाला इतना पोशीदा कि महज़ आजिज़ नज़र उसे ‘लिखे’ — सुर्मे की धूल स्याही, आवाज़ का ख़ामोश वरक़। जान-बूझकर पेचीदा शेर।",
   "ur": "میں رازِ نالہ (فریاد کا راز) ایسا ہوں کہ بہ شرحِ نگاہِ عجز (عاجزی کی نگاہ کی شرح سے) غبارِ سرمہ (سرمے کی دھول) سے فردِ صدا (آواز کا صفحہ) افشاں (بکھیر) کروں۔ نالہ اتنا پوشیدہ کہ محض عاجز نظر اسے ‘لکھے’ — سرمے کی دھول سیاہی، آواز کا خاموش ورق۔ جان بوجھ کر پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "raz-e-nala",
      "the secret of lament"
     ],
     [
      "sharh",
      "a commentary, exposition"
     ],
     [
      "nigah-e-ijz",
      "a glance of humility"
     ],
     [
      "ghubar-e-surma",
      "the dust of collyrium"
     ],
     [
      "fard-e-sada",
      "a page of voice/sound"
     ],
     [
      "afshan",
      "to scatter"
     ]
    ],
    "hi": [
     [
      "राज़-ए-नाला",
      "फ़रियाद का राज़"
     ],
     [
      "शरह",
      "तशरीह, व्याख्या"
     ],
     [
      "निगाह-ए-इज्ज़",
      "आजिज़ी की निगाह"
     ],
     [
      "ग़ुबार-ए-सुर्मा",
      "सुर्मे की धूल"
     ],
     [
      "फ़र्द-ए-सदा",
      "आवाज़ का वरक़"
     ],
     [
      "अफ़्शाँ",
      "बिखेरना"
     ]
    ],
    "ur": [
     [
      "رازِ نالہ",
      "فریاد کا راز"
     ],
     [
      "شرح",
      "تشریح"
     ],
     [
      "نگاہِ عجز",
      "عاجزی کی نگاہ"
     ],
     [
      "غبارِ سرمہ",
      "سرمے کی دھول"
     ],
     [
      "فردِ صدا",
      "آواز کا ورق"
     ],
     [
      "افشاں",
      "بکھیرنا"
     ]
    ]
   }
  },
  {
   "en": "Let me borrow one sweet dream from my sleeping fortune, Asad — but this is the dread: from where shall I repay it? The true closing verse: a single happy dream taken on credit from dormant luck, and the fear of a debt that can never be settled.",
   "hi": "सोई क़िस्मत से एक ख़ुश-ख़्वाब उधार (वाम) ले लूँ, असद — पर ये बीम (ख़ौफ़) है कि अदा कहाँ से करूँ? असल मक़ता: बख़्त-ए-ख़ुफ़्ता से एक मीठा ख़्वाब क़र्ज़, और न चुका पाने का डर।",
   "ur": "سوئی قسمت سے ایک خوش خواب ادھار (وام) لے لوں، اسد — پر یہ بیم (خوف) ہے کہ ادا کہاں سے کروں؟ اصل مقطع: بختِ خفتہ سے ایک میٹھا خواب قرض، اور نہ چکا پانے کا ڈر۔",
   "words": {
    "en": [
     [
      "vaam",
      "a loan"
     ],
     [
      "bakht-e-khufta",
      "sleeping fortune"
     ],
     [
      "bim",
      "dread, fear"
     ],
     [
      "ada karun",
      "I repay"
     ]
    ],
    "hi": [
     [
      "वाम",
      "उधार"
     ],
     [
      "बख़्त-ए-ख़ुफ़्ता",
      "सोई क़िस्मत"
     ],
     [
      "बीम",
      "ख़ौफ़, डर"
     ],
     [
      "अदा करूँ",
      "चुकाऊँ"
     ]
    ],
    "ur": [
     [
      "وام",
      "ادھار"
     ],
     [
      "بختِ خفتہ",
      "سوئی قسمت"
     ],
     [
      "بیم",
      "خوف، ڈر"
     ],
     [
      "ادا کروں",
      "چکاؤں"
     ]
    ]
   }
  }
 ],
 "18": [
  {
   "en": "Did the straw-mote of the mirror's temper not draw freshness from the green down of her cheek, the beloved's face would set the mirror's chamber ablaze. The polishing-grain of the steel mirror is kept from igniting under her fiery beauty only because the cooling green down reflected in it lends it freshness. A recondite opening.",
   "hi": "अगर ख़स-ए-जौहर (आईने के जौहर का तिनका) सब्ज़ा-ए-ख़त (गाल की सब्ज़ रुख़सारी/ख़त) से तरावत (ताज़गी) न ले, तो ख़ाना-ए-आईना (आईने के घर) में रू-ए-निगार (महबूब का चेहरा) आग लगा दे। फ़ौलादी आईने का जौहर उस हुस्न की आँच से जलने से इसलिए बचा कि अक्स की सब्ज़ी से ठंडक पाता है। पेचीदा मतला।",
   "ur": "اگر خسِ جوہر (آئینے کے جوہر کا تنکا) سبزۂ خط (گال کی سبز رخساری/خط) سے طراوت (تازگی) نہ لے، تو خانۂ آئینہ (آئینے کے گھر) میں روئے نگار (محبوب کا چہرہ) آگ لگا دے۔ فولادی آئینے کا جوہر اس حسن کی آنچ سے جلنے سے اس لیے بچا کہ عکس کی سبزی سے ٹھنڈک پاتا ہے۔ پیچیدہ مطلع۔",
   "words": {
    "en": [
     [
      "khas-e-jauhar",
      "the straw-mote of the (mirror's) grain"
     ],
     [
      "taravat",
      "freshness, coolness"
     ],
     [
      "sabza-e-khat",
      "the green down on the cheek"
     ],
     [
      "khana-e-aaina",
      "the chamber of the mirror"
     ],
     [
      "ru-e-nigar",
      "the beloved's face"
     ]
    ],
    "hi": [
     [
      "ख़स-ए-जौहर",
      "जौहर का तिनका"
     ],
     [
      "तरावत",
      "ताज़गी, ठंडक"
     ],
     [
      "सब्ज़ा-ए-ख़त",
      "गाल का सब्ज़ ख़त/रोयाँ"
     ],
     [
      "ख़ाना-ए-आईना",
      "आईने का घर"
     ],
     [
      "रू-ए-निगार",
      "महबूब का चेहरा"
     ]
    ],
    "ur": [
     [
      "خسِ جوہر",
      "جوہر کا تنکا"
     ],
     [
      "طراوت",
      "تازگی، ٹھنڈک"
     ],
     [
      "سبزۂ خط",
      "گال کا سبز خط/رواں"
     ],
     [
      "خانۂ آئینہ",
      "آئینے کا گھر"
     ],
     [
      "روئے نگار",
      "محبوب کا چہرہ"
     ]
    ]
   }
  },
  {
   "en": "By the radiance of beauty the lover's difficulty is solved; just as the thorn would never leave the candle's foot unless fire drew it out. The flame extracts the 'thorn' lodged at the candle's base — and so the blaze of the beloved's beauty resolves the lover's every torment.",
   "hi": "फ़रोग़-ए-हुस्न (हुस्न की चमक) से आशिक़ की मुश्किल हल हो जाती है; जैसे शम्अ के पा (पाँव) से ख़ार (काँटा) तब तक न निकले जब तक आग न निकाले। शोला जैसे शमा की जड़ का काँटा खींच लेता है, वैसे हुस्न की आँच आशिक़ की उलझनें सुलझा देती है।",
   "ur": "فروغِ حسن (حسن کی چمک) سے عاشق کی مشکل حل ہو جاتی ہے؛ جیسے شمع کے پا (پاؤں) سے خار (کانٹا) تب تک نہ نکلے جب تک آگ نہ نکالے۔ شعلہ جیسے شمع کی جڑ کا کانٹا کھینچ لیتا ہے، ویسے حسن کی آنچ عاشق کی الجھنیں سلجھا دیتی ہے۔",
   "words": {
    "en": [
     [
      "farogh-e-husn",
      "the radiance of beauty"
     ],
     [
      "hall-e-mushkil",
      "the solving of difficulty"
     ],
     [
      "sham' ke pa",
      "the candle's foot"
     ],
     [
      "khar",
      "a thorn"
     ]
    ],
    "hi": [
     [
      "फ़रोग़-ए-हुस्न",
      "हुस्न की चमक"
     ],
     [
      "हल्ल-ए-मुश्किल",
      "मुश्किल का हल"
     ],
     [
      "शम्अ के पा",
      "शमा का पाँव"
     ],
     [
      "ख़ार",
      "काँटा"
     ]
    ],
    "ur": [
     [
      "فروغِ حسن",
      "حسن کی چمک"
     ],
     [
      "حلِ مشکل",
      "مشکل کا حل"
     ],
     [
      "شمع کے پا",
      "شمع کا پاؤں"
     ],
     [
      "خار",
      "کانٹا"
     ]
    ]
   }
  },
  {
   "en": "So wholly has fire been spent in rehearsing the composure of spring that, in the manner of henna, fire is now the glow on the plane-tree's hand. Spring's fiery energy, used up, settles as the henna-red of autumn on the hand-shaped leaves of the chinar. The title verse.",
   "hi": "आग इस क़दर सर्फ़-ए-मश्क़ (मश्क़ में ख़र्च) हुई है तमकीन-ए-बहार (बहार के वक़ार) की, कि ब-अंदाज़-ए-हिना (मेहँदी के अंदाज़ में) आग ही दस्त-ए-चिनार (चिनार के हाथ) की रौनक़ है। बहार की आतिशी ऊर्जा चुककर, हाथ जैसे चिनार के पत्तों पर ख़िज़ाँ की मेहँदी-सी सुर्ख़ी बन गई। उन्वानी शेर।",
   "ur": "آگ اس قدر صرفِ مشق (مشق میں خرچ) ہوئی ہے تمکینِ بہار (بہار کے وقار) کی، کہ بہ اندازِ حنا (مہندی کے انداز میں) آگ ہی دستِ چنار (چنار کے ہاتھ) کی رونق ہے۔ بہار کی آتشی توانائی چک کر، ہاتھ جیسے چنار کے پتوں پر خزاں کی مہندی سی سرخی بن گئی۔ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "sarf-e-mashq",
      "spent on practice/rehearsal"
     ],
     [
      "tamkin-e-bahar",
      "the composure of spring"
     ],
     [
      "ba-andaz-e-hina",
      "in the manner of henna"
     ],
     [
      "raunaq",
      "glow, brightness"
     ],
     [
      "dast-e-chinar",
      "the hand of the plane-tree"
     ]
    ],
    "hi": [
     [
      "सर्फ़-ए-मश्क़",
      "मश्क़ में ख़र्च"
     ],
     [
      "तमकीन-ए-बहार",
      "बहार का वक़ार"
     ],
     [
      "ब-अंदाज़-ए-हिना",
      "मेहँदी के अंदाज़ में"
     ],
     [
      "रौनक़",
      "चमक"
     ],
     [
      "दस्त-ए-चिनार",
      "चिनार का हाथ (पत्ता)"
     ]
    ],
    "ur": [
     [
      "صرفِ مشق",
      "مشق میں خرچ"
     ],
     [
      "تمکینِ بہار",
      "بہار کا وقار"
     ],
     [
      "بہ اندازِ حنا",
      "مہندی کے انداز میں"
     ],
     [
      "رونق",
      "چمک"
     ],
     [
      "دستِ چنار",
      "چنار کا ہاتھ (پتہ)"
     ]
    ]
   }
  },
  {
   "en": "Colour is only a spark left after the display of the glow of composure's splendour; upon stone the sun turns fire into the very lustre of its work. Loosely: visible colour is the residue of a deeper radiance, and the fire latent in stone (struck as sparks) is the sun lending its fiery sheen. This verse is genuinely obscure and read differently by different commentators.",
   "hi": "रंग तो महज़ एक शरर (चिंगारी) है जल्वा-ए-तमकीन की ताब (चमक) के इज़हार के बाद; संग (पत्थर) पर ख़ुर्शीद (सूरज) आतिश को ही आब-ए-रू-ए-कार (काम की आब-ओ-ताब) बना देता है। मोटे तौर पर: ज़ाहिरी रंग गहरी ताब का बचा-खुचा अक्स, और पत्थर में छुपी आग (चिंगारी) गोया सूरज की आतिशी आब। ये शेर वाक़ई मुबहम है और शारिहों में इख़्तिलाफ़ी।",
   "ur": "رنگ تو محض ایک شرر (چنگاری) ہے جلوۂ تمکین کی تاب (چمک) کے اظہار کے بعد؛ سنگ (پتھر) پر خورشید (سورج) آتش کو ہی آبِ روئے کار (کام کی آب و تاب) بنا دیتا ہے۔ موٹے طور پر: ظاہری رنگ گہری تاب کا بچا کھچا عکس، اور پتھر میں چھپی آگ (چنگاری) گویا سورج کی آتشی آب۔ یہ شعر واقعی مبہم ہے اور شارحوں میں اختلافی۔",
   "words": {
    "en": [
     [
      "sharar",
      "a spark"
     ],
     [
      "tab-e-jalwa",
      "the heat/radiance of manifestation"
     ],
     [
      "tamkin",
      "composure, dignity"
     ],
     [
      "sang",
      "stone"
     ],
     [
      "ab-e-ru-e-kar",
      "the lustre of the work-surface"
     ]
    ],
    "hi": [
     [
      "शरर",
      "चिंगारी"
     ],
     [
      "ताब-ए-जल्वा",
      "जल्वे की चमक/ताब"
     ],
     [
      "तमकीं",
      "वक़ार"
     ],
     [
      "संग",
      "पत्थर"
     ],
     [
      "आब-ए-रू-ए-कार",
      "काम की आब-ओ-ताब"
     ]
    ],
    "ur": [
     [
      "شرر",
      "چنگاری"
     ],
     [
      "تابِ جلوہ",
      "جلوے کی چمک/تاب"
     ],
     [
      "تمکیں",
      "وقار"
     ],
     [
      "سنگ",
      "پتھر"
     ],
     [
      "آبِ روئے کار",
      "کام کی آب و تاب"
     ]
    ]
   }
  },
  {
   "en": "Without the melting of wax, the bond of body-shaping cannot hold; how should the sapling of the candle put forth fire with no seed of the spark? As a plant needs a seed, the candle — a 'plant' of flame — needs the spark's seed to grow its blaze, and the melting wax is what gives the flame a body. Another deliberately knotty verse.",
   "hi": "बे-गुदाज़-ए-मोम (मोम के पिघले बिना) रब्त-ए-पैकर-आराई (जिस्म-सँवारने का रिश्ता) क़ायम न रहे; निहाल-ए-शम्अ (शमा का पौधा) बे-तुख़्म-ए-शरर (चिंगारी के बीज के बिना) आग कैसे निकाले? जैसे पौधे को बीज, वैसे शमा-रूपी पौधे को शरर का बीज चाहिए; पिघलता मोम ही शोले को जिस्म देता है। एक और गिरहदार शेर।",
   "ur": "بے گدازِ موم (موم کے پگھلے بنا) ربطِ پیکر آرائی (جسم سنوارنے کا رشتہ) قائم نہ رہے؛ نہالِ شمع (شمع کا پودا) بے تخمِ شرر (چنگاری کے بیج کے بنا) آگ کیسے نکالے؟ جیسے پودے کو بیج، ویسے شمع رُوپی پودے کو شرر کا بیج چاہیے؛ پگھلتا موم ہی شعلے کو جسم دیتا ہے۔ ایک اور گرہ دار شعر۔",
   "words": {
    "en": [
     [
      "be-gudaz-e-mom",
      "without the melting of wax"
     ],
     [
      "rabt",
      "bond, connection"
     ],
     [
      "paikar-arai",
      "body-shaping, forming a figure"
     ],
     [
      "nihal-e-sham'",
      "the sapling of the candle"
     ],
     [
      "tukhm-e-sharar",
      "the seed of the spark"
     ]
    ],
    "hi": [
     [
      "बे-गुदाज़-ए-मोम",
      "मोम पिघले बिना"
     ],
     [
      "रब्त",
      "रिश्ता, जोड़"
     ],
     [
      "पैकर-आराई",
      "जिस्म सँवारना"
     ],
     [
      "निहाल-ए-शम्अ",
      "शमा का पौधा"
     ],
     [
      "तुख़्म-ए-शरर",
      "चिंगारी का बीज"
     ]
    ],
    "ur": [
     [
      "بے گدازِ موم",
      "موم پگھلے بنا"
     ],
     [
      "ربط",
      "رشتہ، جوڑ"
     ],
     [
      "پیکر آرائی",
      "جسم سنوارنا"
     ],
     [
      "نہالِ شمع",
      "شمع کا پودا"
     ],
     [
      "تخمِ شرر",
      "چنگاری کا بیج"
     ]
    ]
   }
  },
  {
   "en": "The very thought of smoke was the ferment of a melancholy born of misunderstanding — had fire not kept the humble dust of dwelling in its own ashes. Fire's self-effacing ash-dwelling is what checks the deluded brooding that would otherwise rise as smoke.",
   "hi": "ख़याल-ए-दूद (धुएँ का ख़याल) ग़लत-फ़हमी के सौदा (जुनून) का सर-जोश (उबाल) था; अगर आग ख़ाकिस्तर-नशीनी (राख में बैठने) का ग़ुबार न रखती। आग की ख़ाकसारी (अपनी ही राख में बैठना) ही उस भ्रमित उबाल को थामती है जो वरना धुआँ बनकर उठता।",
   "ur": "خیالِ دود (دھوئیں کا خیال) غلط فہمی کے سودا (جنون) کا سر جوش (ابال) تھا؛ اگر آگ خاکستر نشینی (راکھ میں بیٹھنے) کا غبار نہ رکھتی۔ آگ کی خاکساری (اپنی ہی راکھ میں بیٹھنا) ہی اس بھٹکے ابال کو تھامتی ہے جو ورنہ دھواں بن کر اٹھتا۔",
   "words": {
    "en": [
     [
      "khayal-e-dud",
      "the thought/image of smoke"
     ],
     [
      "sar-josh",
      "ferment, effervescence"
     ],
     [
      "sauda",
      "madness, melancholy"
     ],
     [
      "khakistar-nashini",
      "sitting/dwelling in ashes"
     ],
     [
      "ghubar",
      "dust"
     ]
    ],
    "hi": [
     [
      "ख़याल-ए-दूद",
      "धुएँ का ख़याल"
     ],
     [
      "सर-जोश",
      "उबाल"
     ],
     [
      "सौदा",
      "जुनून, माल-ए-ख़याल"
     ],
     [
      "ख़ाकिस्तर-नशीनी",
      "राख में बैठना"
     ],
     [
      "ग़ुबार",
      "धूल"
     ]
    ],
    "ur": [
     [
      "خیالِ دود",
      "دھوئیں کا خیال"
     ],
     [
      "سر جوش",
      "ابال"
     ],
     [
      "سودا",
      "جنون"
     ],
     [
      "خاکستر نشینی",
      "راکھ میں بیٹھنا"
     ],
     [
      "غبار",
      "دھول"
     ]
    ]
   }
  },
  {
   "en": "The urge to flutter its wings is the lightning upon the harvests of the heart; on the wing of the restless flame, fire is a whole field of moths. The longing to soar burns the heart's crops like lightning, and the quivering flame's 'wing' swarms with moths — fire teeming with the lovers it consumes.",
   "hi": "हवा-ए-पर-फ़िशानी (पर फड़फड़ाने की चाह) बर्क़-ए-ख़िर्मन-हा-ए-ख़ातिर (दिल की फ़सलों पर बिजली) है; ब-बाल-ए-शोला-ए-बेताब (बेक़रार शोले के पर पर) आग परवाना-ज़ार (परवानों का मैदान) है। उड़ान की चाह दिल की फ़सल को बिजली-सी जलाए; और लरज़ते शोले का पर परवानों से भरा — आग अपने आशिक़ों से आबाद।",
   "ur": "ہوائے پر فشانی (پر پھڑپھڑانے کی چاہ) برقِ خرمن ہائے خاطر (دل کی فصلوں پر بجلی) ہے؛ بہ بالِ شعلۂ بے تاب (بے قرار شعلے کے پر پر) آگ پروانہ زار (پروانوں کا میدان) ہے۔ اڑان کی چاہ دل کی فصل کو بجلی سی جلائے؛ اور لرزتے شعلے کا پر پروانوں سے بھرا — آگ اپنے عاشقوں سے آباد۔",
   "words": {
    "en": [
     [
      "hava-e-par-fishani",
      "the longing to flutter the wings"
     ],
     [
      "barq-e-khirman",
      "lightning on the harvest"
     ],
     [
      "khatir",
      "the heart, the mind"
     ],
     [
      "bal-e-shola",
      "the wing of the flame"
     ],
     [
      "parwana-zar",
      "a field of moths"
     ]
    ],
    "hi": [
     [
      "हवा-ए-पर-फ़िशानी",
      "पर फड़फड़ाने की चाह"
     ],
     [
      "बर्क़-ए-ख़िर्मन",
      "फ़सल पर बिजली"
     ],
     [
      "ख़ातिर",
      "दिल, ज़हन"
     ],
     [
      "बाल-ए-शोला",
      "शोले का पर"
     ],
     [
      "परवाना-ज़ार",
      "परवानों का मैदान"
     ]
    ],
    "ur": [
     [
      "ہوائے پر فشانی",
      "پر پھڑپھڑانے کی چاہ"
     ],
     [
      "برقِ خرمن",
      "فصل پر بجلی"
     ],
     [
      "خاطر",
      "دل، ذہن"
     ],
     [
      "بالِ شعلہ",
      "شعلے کا پر"
     ],
     [
      "پروانہ زار",
      "پروانوں کا میدان"
     ]
    ]
   }
  },
  {
   "en": "Lightning and spark are nothing but the frenzy of a throbbing held in check; fire is the careless, calamity-averting sway of the beloved's graceful walk. Loosely: the flash of lightning and spark is only suppressed agitation breaking loose, and the beloved's nonchalant gait is itself a fire that both wards off and is calamity. The wording here is disputed.",
   "hi": "बर्क़-ओ-शरर (बिजली और चिंगारी) कुछ नहीं जुज़ (सिवा) वहशत-ए-ज़ब्त-ए-तपीदन (रोकी हुई तड़प की वहशत) के; बिला-गर्दान-ए-बे-परवा (बेपरवा बला टालना) — यार की ख़रामी (चाल) ही आग है। मोटे तौर पर: बिजली-चिंगारी बस दबी तड़प का फूटना; और महबूब की बेपरवा चाल ख़ुद आग, जो बला भी और बला-गर्दां भी। अलफ़ाज़ इख़्तिलाफ़ी।",
   "ur": "برق و شرر (بجلی اور چنگاری) کچھ نہیں جز (سوا) وحشتِ ضبطِ تپیدن (روکی ہوئی تڑپ کی وحشت) کے؛ بلا گردانِ بے پروا (بے پروا بلا ٹالنا) — یار کی خرامی (چال) ہی آگ ہے۔ موٹے طور پر: بجلی چنگاری بس دبی تڑپ کا پھوٹنا؛ اور محبوب کی بے پروا چال خود آگ، جو بلا بھی اور بلا گرداں بھی۔ الفاظ اختلافی۔",
   "words": {
    "en": [
     [
      "barq-o-sharar",
      "lightning and spark"
     ],
     [
      "juz",
      "except, other than"
     ],
     [
      "zabt-e-tapidan",
      "the restraint of throbbing"
     ],
     [
      "bala-gardan",
      "averting of calamity"
     ],
     [
      "kharami-ha-e-yar",
      "the beloved's graceful gaits"
     ]
    ],
    "hi": [
     [
      "बर्क़-ओ-शरर",
      "बिजली और चिंगारी"
     ],
     [
      "जुज़",
      "सिवा"
     ],
     [
      "ज़ब्त-ए-तपीदन",
      "तड़प का रोकना"
     ],
     [
      "बिला-गर्दान",
      "बला टालना"
     ],
     [
      "ख़रामी-हा-ए-यार",
      "यार की चाल"
     ]
    ],
    "ur": [
     [
      "برق و شرر",
      "بجلی اور چنگاری"
     ],
     [
      "جز",
      "سوا"
     ],
     [
      "ضبطِ تپیدن",
      "تڑپ کا روکنا"
     ],
     [
      "بلا گرداں",
      "بلا ٹالنا"
     ],
     [
      "خرامی ہائے یار",
      "یار کی چال"
     ]
    ]
   }
  },
  {
   "en": "From the smoke of fire a sea-raining cloud would be born, Asad, were fire ever to come face to face with the devotees of Haidar. Such is the cooling grace of Ali's lovers that fire itself, meeting them, would turn its smoke into a cloud raining rivers. A rare openly devotional closing verse (Haidar = Hazrat Ali).",
   "hi": "आग के धुएँ से एक अब्र-ए-दरिया-बार (दरिया बरसाने वाला बादल) पैदा हो जाए, असद, अगर हैदर-परस्तों (अली के चाहने वालों) से आग दो-चार हो जाए। अली के आशिक़ों की ऐसी ठंडक कि आग भी उनसे मिलकर अपने धुएँ को समंदर बरसाता बादल कर दे। एक नायाब, सरीह अक़ीदत का मक़ता (हैदर = हज़रत अली)।",
   "ur": "آگ کے دھوئیں سے ایک ابرِ دریا بار (دریا برسانے والا بادل) پیدا ہو جائے، اسد، اگر حیدر پرستوں (علی کے چاہنے والوں) سے آگ دو چار ہو جائے۔ علی کے عاشقوں کی ایسی ٹھنڈک کہ آگ بھی ان سے مل کر اپنے دھوئیں کو سمندر برساتا بادل کر دے۔ ایک نایاب، صریح عقیدت کا مقطع (حیدر = حضرت علی)۔",
   "words": {
    "en": [
     [
      "abr-e-darya-bar",
      "a cloud that rains rivers/seas"
     ],
     [
      "Haidar-parast",
      "a devotee of Haidar (Ali)"
     ],
     [
      "do-char",
      "to come face to face"
     ]
    ],
    "hi": [
     [
      "अब्र-ए-दरिया-बार",
      "दरिया बरसाने वाला बादल"
     ],
     [
      "हैदर-परस्त",
      "अली का चाहने वाला"
     ],
     [
      "दो-चार",
      "आमना-सामना"
     ]
    ],
    "ur": [
     [
      "ابرِ دریا بار",
      "دریا برسانے والا بادل"
     ],
     [
      "حیدر پرست",
      "علی کا چاہنے والا"
     ],
     [
      "دو چار",
      "آمنا سامنا"
     ]
    ]
   }
  }
 ],
 "19": [
  {
   "en": "The wine takes its glowing colour from your lip; the cup's measuring-lines are, end to end, the gaze of a flower-gatherer. Her lips lend the wine its rosy radiance, and the rings etched down the goblet stare like someone picking that colour as one picks flowers. The opening verse.",
   "hi": "बादा (शराब) तेरे लब से कस्ब-ए-रंग-ए-फ़रोग़ (चमकीले रंग का हासिल करना) करती है; ख़त-ए-पियाला (पियाले की लकीरें) सरासर निगाह-ए-गुल-चीं (फूल चुनने वाले की नज़र) हैं। लब से शराब को सुर्ख़ आब-ओ-ताब मिले, और पियाले के हलक़े गोया वो रंग यूँ चुगते जैसे कोई फूल चुने। मतला।",
   "ur": "بادہ (شراب) تیرے لب سے کسبِ رنگِ فروغ (چمکیلے رنگ کا حاصل کرنا) کرتی ہے؛ خطِ پیالہ (پیالے کی لکیریں) سراسر نگاہِ گل چیں (پھول چننے والے کی نظر) ہیں۔ لب سے شراب کو سرخ آب و تاب ملے، اور پیالے کے حلقے گویا وہ رنگ یوں چگتے جیسے کوئی پھول چنے۔ مطلع۔",
   "words": {
    "en": [
     [
      "bada",
      "wine"
     ],
     [
      "kasb",
      "acquisition, earning"
     ],
     [
      "rang-e-farogh",
      "glowing colour"
     ],
     [
      "khat-e-piyala",
      "the lines on the wine-cup"
     ],
     [
      "nigah-e-gul-chin",
      "the glance of a flower-gatherer"
     ]
    ],
    "hi": [
     [
      "बादा",
      "शराब"
     ],
     [
      "कस्ब",
      "हासिल करना"
     ],
     [
      "रंग-ए-फ़रोग़",
      "चमकीला रंग"
     ],
     [
      "ख़त-ए-पियाला",
      "पियाले की लकीरें"
     ],
     [
      "निगाह-ए-गुल-चीं",
      "फूल चुनने की नज़र"
     ]
    ],
    "ur": [
     [
      "بادہ",
      "شراب"
     ],
     [
      "کسب",
      "حاصل کرنا"
     ],
     [
      "رنگِ فروغ",
      "چمکیلا رنگ"
     ],
     [
      "خطِ پیالہ",
      "پیالے کی لکیریں"
     ],
     [
      "نگاہِ گل چیں",
      "پھول چننے کی نظر"
     ]
    ]
   }
  },
  {
   "en": "May this distracted heart too get its due some day — for a lifetime it has lain at the bedside, worshipping its own longing. The sickbed-bound heart, forever nursing unfulfilled desire, asks only to be acknowledged at last.",
   "hi": "कभी तो इस दिल-ए-शोरीदा (परेशान दिल) की भी दाद (क़द्र) मिले; कि एक उम्र से ये हसरत-परस्त-ए-बालीं (बिस्तर के सिरहाने हसरत पूजने वाला) है। बीमार-बिस्तर पर पड़ा, हसरत को पूजता दिल बस इतना चाहे कि कभी तो उसकी सुनी जाए।",
   "ur": "کبھی تو اس دلِ شوریدہ (پریشان دل) کی بھی داد (قدر) ملے؛ کہ ایک عمر سے یہ حسرت پرستِ بالیں (بستر کے سرہانے حسرت پوجنے والا) ہے۔ بیمار بستر پر پڑا، حسرت کو پوجتا دل بس اتنا چاہے کہ کبھی تو اس کی سنی جائے۔",
   "words": {
    "en": [
     [
      "dil-e-shorida",
      "a distracted, frenzied heart"
     ],
     [
      "dad",
      "justice, due appreciation"
     ],
     [
      "hasrat-parast",
      "a worshipper of longing"
     ],
     [
      "balin",
      "the bedside, pillow"
     ]
    ],
    "hi": [
     [
      "दिल-ए-शोरीदा",
      "परेशान दिल"
     ],
     [
      "दाद",
      "क़द्र, इंसाफ़"
     ],
     [
      "हसरत-परस्त",
      "हसरत पूजने वाला"
     ],
     [
      "बालीं",
      "सिरहाना, बिस्तर"
     ]
    ],
    "ur": [
     [
      "دلِ شوریدہ",
      "پریشان دل"
     ],
     [
      "داد",
      "قدر، انصاف"
     ],
     [
      "حسرت پرست",
      "حسرت پوجنے والا"
     ],
     [
      "بالیں",
      "سرہانہ، بستر"
     ]
    ]
   }
  },
  {
   "en": "It is only fitting if the rose does not hear the wailing nightingale's laments — for the rose's ear is plugged with cotton by the wet of the dew. A charming excuse: dewdrops stop the rose's ears like cotton wool, so no wonder it stays deaf to the bird's cries.",
   "hi": "बजा (ठीक) है अगर गुल बुलबुल-ए-ज़ार (बेबस बुलबुल) के नाले न सुने; कि गोश-ए-गुल (गुल का कान) नम-ए-शबनम (ओस की तरी) से पमबा-आगीं (रुई से भरा) है। प्यारा बहाना: ओस की बूँदें गुल के कानों में रुई-सी, तभी तो बुलबुल की फ़रियाद अनसुनी।",
   "ur": "بجا (ٹھیک) ہے اگر گل بلبلِ زار (بے بس بلبل) کے نالے نہ سنے؛ کہ گوشِ گل (گل کا کان) نمِ شبنم (اوس کی تری) سے پمبہ آگیں (روئی سے بھرا) ہے۔ پیارا بہانہ: اوس کی بوندیں گل کے کانوں میں روئی سی، تبھی تو بلبل کی فریاد ان سنی۔",
   "words": {
    "en": [
     [
      "baja",
      "fitting, proper"
     ],
     [
      "bulbul-e-zar",
      "the wailing nightingale"
     ],
     [
      "gosh-e-gul",
      "the ear of the rose"
     ],
     [
      "nam-e-shabnam",
      "the wet of the dew"
     ],
     [
      "pamba-agin",
      "stuffed with cotton"
     ]
    ],
    "hi": [
     [
      "बजा",
      "ठीक, दुरुस्त"
     ],
     [
      "बुलबुल-ए-ज़ार",
      "बेबस बुलबुल"
     ],
     [
      "गोश-ए-गुल",
      "गुल का कान"
     ],
     [
      "नम-ए-शबनम",
      "ओस की तरी"
     ],
     [
      "पमबा-आगीं",
      "रुई से भरा"
     ]
    ],
    "ur": [
     [
      "بجا",
      "ٹھیک، درست"
     ],
     [
      "بلبلِ زار",
      "بے بس بلبل"
     ],
     [
      "گوشِ گل",
      "گل کا کان"
     ],
     [
      "نمِ شبنم",
      "اوس کی تری"
     ],
     [
      "پمبہ آگیں",
      "روئی سے بھرا"
     ]
    ]
   }
  },
  {
   "en": "Asad is in his death-throes — come, faithless one, for God's sake; this is the moment to drop the veil and bid farewell to all reserve. At the lover's deathbed even the aloof beloved should, just once, cast off her veil and set her composure aside. The closing verse.",
   "hi": "असद नज़'अ (जान-कनी) में है — चल, बेवफ़ा, बरा-ए-ख़ुदा (ख़ुदा के वास्ते); ये मक़ाम-ए-तर्क-ए-हिजाब (पर्दा छोड़ने का मौक़ा) और विदा-ए-तमकीं (वक़ार को अलविदा) है। आशिक़ के आख़िरी दम पर बेपरवा महबूब भी एक बार पर्दा उठा दे और अपनी संजीदगी को रुख़सत कर दे। मक़ता।",
   "ur": "اسد نزع (جان کنی) میں ہے — چل، بے وفا، برائے خدا (خدا کے واسطے)؛ یہ مقامِ ترکِ حجاب (پردہ چھوڑنے کا موقع) اور وداعِ تمکیں (وقار کو الوداع) ہے۔ عاشق کے آخری دم پر بے پروا محبوب بھی ایک بار پردہ اٹھا دے اور اپنی سنجیدگی کو رخصت کر دے۔ مقطع۔",
   "words": {
    "en": [
     [
      "naz'a",
      "the death-agony, last breath"
     ],
     [
      "bewafa",
      "the faithless one"
     ],
     [
      "bara-e-khuda",
      "for God's sake"
     ],
     [
      "tark-e-hijab",
      "giving up the veil"
     ],
     [
      "vida-e-tamkin",
      "farewell to composure"
     ]
    ],
    "hi": [
     [
      "नज़'अ",
      "जान-कनी, आख़िरी साँस"
     ],
     [
      "बेवफ़ा",
      "बेवफ़ा महबूब"
     ],
     [
      "बरा-ए-ख़ुदा",
      "ख़ुदा के वास्ते"
     ],
     [
      "तर्क-ए-हिजाब",
      "पर्दा छोड़ना"
     ],
     [
      "विदा-ए-तमकीं",
      "वक़ार को अलविदा"
     ]
    ],
    "ur": [
     [
      "نزع",
      "جان کنی، آخری سانس"
     ],
     [
      "بے وفا",
      "بے وفا محبوب"
     ],
     [
      "برائے خدا",
      "خدا کے واسطے"
     ],
     [
      "ترکِ حجاب",
      "پردہ چھوڑنا"
     ],
     [
      "وداعِ تمکیں",
      "وقار کو الوداع"
     ]
    ]
   }
  }
 ],
 "20": [
  {
   "en": "The night when, from the lightning of the heart's burning, the cloud's very gall turned to water, and every ring of the whirlpool was a revolving flame. His fiery sighs so terrified the storm-cloud that it melted into rain, and the water's every whirl spun like fire. The opening verse sets the storm-wracked night this whole ghazal contrasts.",
   "hi": "वो रात, जब बर्क़-ए-सोज़-ए-दिल (दिल की जलन की बिजली) से ज़हरा-ए-अब्र (बादल का पित्ता/हौसला) पानी हो गया; और हर एक हल्क़ा-ए-गिर्दाब (भँवर का घेरा) शोला-ए-जव्वाला (घूमता शोला) था। आहों की आग से बादल का पित्ता पानी (बरस पड़ा), और पानी का हर भँवर आग-सा घूमता। मतला — तूफ़ानी रात का मंज़र जिस पर पूरी ग़ज़ल का ‘याँ/वाँ’ तक़ाबुल खड़ा है।",
   "ur": "وہ رات، جب برقِ سوزِ دل (دل کی جلن کی بجلی) سے زہرۂ ابر (بادل کا پتہ/حوصلہ) پانی ہو گیا؛ اور ہر ایک حلقۂ گرداب (بھنور کا گھیرا) شعلۂ جوالہ (گھومتا شعلہ) تھا۔ آہوں کی آگ سے بادل کا پتہ پانی (برس پڑا)، اور پانی کا ہر بھنور آگ سا گھومتا۔ مطلع — طوفانی رات کا منظر جس پر پوری غزل کا ‘یاں/واں’ تقابل کھڑا ہے۔",
   "words": {
    "en": [
     [
      "barq-e-soz-e-dil",
      "the lightning of the heart's burning"
     ],
     [
      "zahra-e-abr",
      "the cloud's gall/courage (zahra ab = to lose nerve)"
     ],
     [
      "shola-e-jawwala",
      "a whirling flame"
     ],
     [
      "halqa-e-girdab",
      "the ring of a whirlpool"
     ]
    ],
    "hi": [
     [
      "बर्क़-ए-सोज़-ए-दिल",
      "दिल की जलन की बिजली"
     ],
     [
      "ज़हरा-ए-अब्र",
      "बादल का पित्ता/हौसला"
     ],
     [
      "शोला-ए-जव्वाला",
      "घूमता शोला"
     ],
     [
      "हल्क़ा-ए-गिर्दाब",
      "भँवर का घेरा"
     ]
    ],
    "ur": [
     [
      "برقِ سوزِ دل",
      "دل کی جلن کی بجلی"
     ],
     [
      "زہرۂ ابر",
      "بادل کا پتہ/حوصلہ"
     ],
     [
      "شعلۂ جوالہ",
      "گھومتا شعلہ"
     ],
     [
      "حلقۂ گرداب",
      "بھنور کا گھیرا"
     ]
    ]
   }
  },
  {
   "en": "There, rain's excuse held back the rein of her gracious step; here, from weeping, the cotton of my pillow was the froth of a flood. The rain gave the beloved a pretext not to come out; the same rain, in the lover's room, soaked his pillow-stuffing into flood-foam. The first of the night's 'there' (she) versus 'here' (I) contrasts.",
   "hi": "वाँ (महबूब के यहाँ) करम (मेहरबानी से निकलने) को बारिश का उज़्र (बहाना) इनाँ-गीर-ए-ख़िराम (चाल की लगाम थामे) था; याँ (मेरे यहाँ) गिर्ये (रोने) से पुम्बा-ए-बालिश (तकिये की रुई) कफ़-ए-सैलाब (सैलाब का झाग) थी। बारिश ने उसे न निकलने का बहाना दिया; उसी बारिश में मेरे रोने से तकिये की रुई सैलाब का झाग बन गई। रात के ‘वाँ/याँ’ तक़ाबुल का पहला शेर।",
   "ur": "واں (محبوب کے یہاں) کرم (مہربانی سے نکلنے) کو بارش کا عذر (بہانہ) عناں گیرِ خرام (چال کی لگام تھامے) تھا؛ یاں (میرے یہاں) گریے (رونے) سے پمبۂ بالش (تکیے کی روئی) کفِ سیلاب (سیلاب کا جھاگ) تھی۔ بارش نے اسے نہ نکلنے کا بہانہ دیا؛ اسی بارش میں میرے رونے سے تکیے کی روئی سیلاب کا جھاگ بن گئی۔ رات کے ‘واں/یاں’ تقابل کا پہلا شعر۔",
   "words": {
    "en": [
     [
      "karam",
      "graciousness, favour (her stepping out)"
     ],
     [
      "uzr-e-barish",
      "the excuse of rain"
     ],
     [
      "inan-gir-e-khiram",
      "that which seizes the rein of (her) step"
     ],
     [
      "pumba-e-balish",
      "the cotton of the pillow"
     ],
     [
      "kaf-e-sailab",
      "the froth of a flood"
     ]
    ],
    "hi": [
     [
      "करम",
      "मेहरबानी (उसका निकलना)"
     ],
     [
      "उज़्र-ए-बारिश",
      "बारिश का बहाना"
     ],
     [
      "इनाँ-गीर-ए-ख़िराम",
      "चाल की लगाम थामना"
     ],
     [
      "पुम्बा-ए-बालिश",
      "तकिये की रुई"
     ],
     [
      "कफ़-ए-सैलाब",
      "सैलाब का झाग"
     ]
    ],
    "ur": [
     [
      "کرم",
      "مہربانی (اس کا نکلنا)"
     ],
     [
      "عذرِ بارش",
      "بارش کا بہانہ"
     ],
     [
      "عناں گیرِ خرام",
      "چال کی لگام تھامنا"
     ],
     [
      "پمبۂ بالش",
      "تکیے کی روئی"
     ],
     [
      "کفِ سیلاب",
      "سیلاب کا جھاگ"
     ]
    ]
   }
  },
  {
   "en": "There, self-adornment was busy with the thought of stringing pearls; here, in the crowding of my tears, the very thread of sight was nowhere to be found. She threaded pearls to deck herself; my tears so thronged that I lost even the thread of vision to see by.",
   "hi": "वाँ ख़ुद-आराई (सिंगार) को मोती पिरोने का ख़याल था; याँ हुजूम-ए-अश्क (आँसुओं की भीड़) में तार-ए-निगह (नज़र का धागा) नायाब (नापैद) था। उसने सिंगार को मोती पिरोए; मेरे आँसू इतने उमड़े कि देखने का धागा ही गुम।",
   "ur": "واں خود آرائی (سنگار) کو موتی پرونے کا خیال تھا؛ یاں ہجومِ اشک (آنسوؤں کی بھیڑ) میں تارِ نگہ (نظر کا دھاگا) نایاب (ناپید) تھا۔ اس نے سنگار کو موتی پروئے؛ میرے آنسو اتنے امڈے کہ دیکھنے کا دھاگا ہی گم۔",
   "words": {
    "en": [
     [
      "khud-arai",
      "self-adornment"
     ],
     [
      "moti pirona",
      "to string pearls"
     ],
     [
      "hujum-e-ashk",
      "the throng of tears"
     ],
     [
      "tar-e-nigah",
      "the thread of sight"
     ],
     [
      "nayab",
      "not to be found"
     ]
    ],
    "hi": [
     [
      "ख़ुद-आराई",
      "सिंगार"
     ],
     [
      "मोती पिरोना",
      "मोती पिरोना"
     ],
     [
      "हुजूम-ए-अश्क",
      "आँसुओं की भीड़"
     ],
     [
      "तार-ए-निगह",
      "नज़र का धागा"
     ],
     [
      "नायाब",
      "नापैद"
     ]
    ],
    "ur": [
     [
      "خود آرائی",
      "سنگار"
     ],
     [
      "موتی پرونا",
      "موتی پرونا"
     ],
     [
      "ہجومِ اشک",
      "آنسوؤں کی بھیڑ"
     ],
     [
      "تارِ نگہ",
      "نظر کا دھاگا"
     ],
     [
      "نایاب",
      "ناپید"
     ]
    ]
   }
  },
  {
   "en": "There, the rose's splendour had lit the stream with lamps; here, pure blood ran from the lashes of my weeping eye. Her garden-stream glittered with rose-light; my wet lashes streamed unmixed blood.",
   "hi": "वाँ जल्वा-ए-गुल (गुल की आब-ओ-ताब) ने आबजू (नहर) को चराग़ाँ कर दिया था; याँ मिज़्गान-ए-चश्म-ए-तर (गीली आँख की पलकों) से ख़ून-ए-नाब (ख़ालिस ख़ून) रवाँ था। उसका नहर गुल की रौशनी से जगमगाया; मेरी भीगी पलकों से ख़ालिस ख़ून बहा।",
   "ur": "واں جلوۂ گل (گل کی آب و تاب) نے آبجو (نہر) کو چراغاں کر دیا تھا؛ یاں مژگانِ چشمِ تر (گیلی آنکھ کی پلکوں) سے خونِ ناب (خالص خون) رواں تھا۔ اس کا نہر گل کی روشنی سے جگمگایا؛ میری بھیگی پلکوں سے خالص خون بہا۔",
   "words": {
    "en": [
     [
      "jalwa-e-gul",
      "the splendour of the rose"
     ],
     [
      "charaghaN",
      "illumination with lamps"
     ],
     [
      "aabju",
      "a stream, rivulet"
     ],
     [
      "mizhgan-e-chashm-e-tar",
      "the lashes of the moist eye"
     ],
     [
      "khun-e-nab",
      "pure/unmixed blood"
     ]
    ],
    "hi": [
     [
      "जल्वा-ए-गुल",
      "गुल की आब-ओ-ताब"
     ],
     [
      "चराग़ाँ",
      "रौशनी, जगमग"
     ],
     [
      "आबजू",
      "नहर, जूए"
     ],
     [
      "मिज़्गान-ए-चश्म-ए-तर",
      "गीली आँख की पलकें"
     ],
     [
      "ख़ून-ए-नाब",
      "ख़ालिस ख़ून"
     ]
    ],
    "ur": [
     [
      "جلوۂ گل",
      "گل کی آب و تاب"
     ],
     [
      "چراغاں",
      "روشنی، جگمگ"
     ],
     [
      "آبجو",
      "نہر، جوئے"
     ],
     [
      "مژگانِ چشمِ تر",
      "گیلی آنکھ کی پلکیں"
     ],
     [
      "خونِ ناب",
      "خالص خون"
     ]
    ]
   }
  },
  {
   "en": "Here, my tumult-filled head, sleepless, kept seeking the wall; there, that proud, coquettish head lay sunk in a pillow of silk-brocade. I beat my restless head against the wall from want of sleep, while she rested her haughty head on brocade.",
   "hi": "याँ सर-ए-पुर-शोर (हंगामा-भरा सर) बे-ख़्वाबी (नींद न आने) से दीवार-जू (दीवार ढूँढता) था; वाँ वो फ़र्क़-ए-नाज़ (नाज़ीला सर) महव-ए-बालिश-ए-किम-ख़्वाब (कमख़्वाब के तकिये में डूबा) था। मैं बेख़्वाबी में सर दीवार से टकराता रहा; वो अपना नख़रीला सर रेशमी तकिये पर टिकाए।",
   "ur": "یاں سرِ پُر شور (ہنگامہ بھرا سر) بے خوابی (نیند نہ آنے) سے دیوار جو (دیوار ڈھونڈتا) تھا؛ واں وہ فرقِ ناز (نازیلا سر) محوِ بالشِ کمخواب (کمخواب کے تکیے میں ڈوبا) تھا۔ میں بے خوابی میں سر دیوار سے ٹکراتا رہا؛ وہ اپنا نخریلا سر ریشمی تکیے پر ٹکائے۔",
   "words": {
    "en": [
     [
      "sar-e-pur-shor",
      "a tumult-filled head"
     ],
     [
      "be-khwabi",
      "sleeplessness"
     ],
     [
      "diwar-ju",
      "seeking the wall (to beat against)"
     ],
     [
      "farq-e-naz",
      "the coquettish crown of the head"
     ],
     [
      "balish-e-kim-khwab",
      "a pillow of silk-brocade"
     ]
    ],
    "hi": [
     [
      "सर-ए-पुर-शोर",
      "हंगामा-भरा सर"
     ],
     [
      "बे-ख़्वाबी",
      "नींद न आना"
     ],
     [
      "दीवार-जू",
      "दीवार ढूँढना"
     ],
     [
      "फ़र्क़-ए-नाज़",
      "नाज़ीला सर"
     ],
     [
      "बालिश-ए-किम-ख़्वाब",
      "कमख़्वाब का तकिया"
     ]
    ],
    "ur": [
     [
      "سرِ پُر شور",
      "ہنگامہ بھرا سر"
     ],
     [
      "بے خوابی",
      "نیند نہ آنا"
     ],
     [
      "دیوار جو",
      "دیوار ڈھونڈنا"
     ],
     [
      "فرقِ ناز",
      "نازیلا سر"
     ],
     [
      "بالشِ کمخواب",
      "کمخواب کا تکیہ"
     ]
    ]
   }
  },
  {
   "en": "Here, my breath kept the candle of the assembly of self-oblivion alight; there, the rose's splendour was the carpet of the company of friends. My sighing breath lit the lonely candle of my ecstatic trance, while roses graced her gathering of friends.",
   "hi": "याँ नफ़स (साँस) शम-ए-बज़्म-ए-बे-ख़ुदी (बेख़ुदी की महफ़िल की शमा) को रौशन करता था; वाँ जल्वा-ए-गुल बिसात-ए-सोहबत-ए-अहबाब (दोस्तों की सोहबत का फ़र्श) था। मेरी आह की साँस ने तन्हा बेख़ुदी की शमा जलाई; वहाँ गुल ने यारों की महफ़िल सजाई।",
   "ur": "یاں نفس (سانس) شمعِ بزمِ بے خودی (بے خودی کی محفل کی شمع) کو روشن کرتا تھا؛ واں جلوۂ گل بساطِ صحبتِ احباب (دوستوں کی صحبت کا فرش) تھا۔ میری آہ کی سانس نے تنہا بے خودی کی شمع جلائی؛ وہاں گل نے یاروں کی محفل سجائی۔",
   "words": {
    "en": [
     [
      "nafas",
      "breath"
     ],
     [
      "sham-e-bazm-e-be-khudi",
      "the candle of the assembly of self-oblivion"
     ],
     [
      "bisat",
      "a spread, carpet"
     ],
     [
      "sohbat-e-ahbab",
      "the company of friends"
     ]
    ],
    "hi": [
     [
      "नफ़स",
      "साँस"
     ],
     [
      "शम-ए-बज़्म-ए-बे-ख़ुदी",
      "बेख़ुदी की महफ़िल की शमा"
     ],
     [
      "बिसात",
      "फ़र्श, बिछावन"
     ],
     [
      "सोहबत-ए-अहबाब",
      "दोस्तों की सोहबत"
     ]
    ],
    "ur": [
     [
      "نفس",
      "سانس"
     ],
     [
      "شمعِ بزمِ بے خودی",
      "بے خودی کی محفل کی شمع"
     ],
     [
      "بساط",
      "فرش، بچھاون"
     ],
     [
      "صحبتِ احباب",
      "دوستوں کی صحبت"
     ]
    ]
   }
  },
  {
   "en": "There, from floor to the highest heaven, was a storm of waves of colour; here, from earth to sky, it was all one long chapter of burning. Her world, floor to empyrean, a tempest of colour; mine, ground to heaven, nothing but fire.",
   "hi": "वाँ फ़र्श से ता अर्श (ज़मीन से अर्श तक) मौज-ए-रंग (रंग की लहर) का तूफ़ाँ था; याँ ज़मीं से आसमाँ तक सोख़्तन (जलने) का बाब (बाब, सिलसिला) था। उसकी दुनिया फ़र्श से अर्श तक रंग का तूफ़ान; मेरी ज़मीन से आसमान तक बस जलना।",
   "ur": "واں فرش سے تا عرش (زمین سے عرش تک) موجِ رنگ (رنگ کی لہر) کا طوفاں تھا؛ یاں زمیں سے آسماں تک سوختن (جلنے) کا باب (باب، سلسلہ) تھا۔ اس کی دنیا فرش سے عرش تک رنگ کا طوفان؛ میری زمین سے آسمان تک بس جلنا۔",
   "words": {
    "en": [
     [
      "farsh ta arsh",
      "from floor to the empyrean"
     ],
     [
      "mauj-e-rang",
      "a wave of colour"
     ],
     [
      "tufaN",
      "a storm"
     ],
     [
      "sokhtan",
      "burning"
     ],
     [
      "bab",
      "a chapter, an affair"
     ]
    ],
    "hi": [
     [
      "फ़र्श ता अर्श",
      "ज़मीन से अर्श तक"
     ],
     [
      "मौज-ए-रंग",
      "रंग की लहर"
     ],
     [
      "तूफ़ाँ",
      "तूफ़ान"
     ],
     [
      "सोख़्तन",
      "जलना"
     ],
     [
      "बाब",
      "बाब, सिलसिला"
     ]
    ],
    "ur": [
     [
      "فرش تا عرش",
      "زمین سے عرش تک"
     ],
     [
      "موجِ رنگ",
      "رنگ کی لہر"
     ],
     [
      "طوفاں",
      "طوفان"
     ],
     [
      "سوختن",
      "جلنا"
     ],
     [
      "باب",
      "باب، سلسلہ"
     ]
    ]
   }
  },
  {
   "en": "Suddenly, in such a way, the heart began to drip tears of blood — the heart that had been relishing the pleasure of the nail's digging. The heart, which took delight in being clawed open, all at once wept blood.",
   "hi": "ना-गहाँ (अचानक) इस रंग से दिल ख़ूनाबा (ख़ून के आँसू) टपकाने लगा — वो दिल जो ज़ौक़-ए-काविश-ए-नाख़ुन (नाख़ुन की खुदाई के मज़े) से लज़्ज़त-याब (लुत्फ़ पाता) था। जो दिल नाख़ुन से खुदवाने में मज़ा लेता था, वो यकायक ख़ून रोने लगा।",
   "ur": "ناگہاں (اچانک) اس رنگ سے دل خوناٹبہ (خون کے آنسو) ٹپکانے لگا — وہ دل جو ذوقِ کاوشِ ناخن (ناخن کی کھدائی کے مزے) سے لذت یاب (لطف پاتا) تھا۔ جو دل ناخن سے کھدوانے میں مزہ لیتا تھا، وہ یکایک خون رونے لگا۔",
   "words": {
    "en": [
     [
      "na-gahaN",
      "suddenly"
     ],
     [
      "khunaba",
      "tears of blood"
     ],
     [
      "zauq-e-kavish-e-nakhun",
      "the relish of the nail's digging"
     ],
     [
      "lazzat-yab",
      "finding pleasure"
     ]
    ],
    "hi": [
     [
      "ना-गहाँ",
      "अचानक"
     ],
     [
      "ख़ूनाबा",
      "ख़ून के आँसू"
     ],
     [
      "ज़ौक़-ए-काविश-ए-नाख़ुन",
      "नाख़ुन की खुदाई का मज़ा"
     ],
     [
      "लज़्ज़त-याब",
      "लुत्फ़ पाना"
     ]
    ],
    "ur": [
     [
      "ناگہاں",
      "اچانک"
     ],
     [
      "خوناٹبہ",
      "خون کے آنسو"
     ],
     [
      "ذوقِ کاوشِ ناخن",
      "ناخن کی کھدائی کا مزہ"
     ],
     [
      "لذت یاب",
      "لطف پانا"
     ]
    ]
   }
  },
  {
   "en": "The night the heart was restless with the relish of talking to you, out of the playfulness of frenzy the whole tale became the magic of a dream. Longing to converse with her, his frenzied fancy turned the entire story into a dream-spell.",
   "hi": "वो रात, जब ज़ौक़-ए-गुफ़्तुगू (बात करने के चाव) से तेरा दिल बेताब था; शोख़ी-ए-वहशत (वहशत की शरारत) से अफ़्साना फ़ुसून-ए-ख़्वाब (ख़्वाब का जादू) था। तुझसे बात करने की चाह में, दीवानगी की शोख़ी ने सारा क़िस्सा एक ख़्वाब का जादू बना दिया।",
   "ur": "وہ رات، جب ذوقِ گفتگو (بات کرنے کے چاؤ) سے تیرا دل بے تاب تھا؛ شوخیِ وحشت (وحشت کی شرارت) سے افسانہ فسونِ خواب (خواب کا جادو) تھا۔ تجھ سے بات کرنے کی چاہ میں، دیوانگی کی شوخی نے سارا قصہ ایک خواب کا جادو بنا دیا۔",
   "words": {
    "en": [
     [
      "zauq-e-guftugu",
      "the relish of conversation"
     ],
     [
      "betab",
      "restless"
     ],
     [
      "shokhi-e-vahshat",
      "the playfulness of frenzy"
     ],
     [
      "afsana",
      "a tale"
     ],
     [
      "fusun-e-khwab",
      "the magic of a dream"
     ]
    ],
    "hi": [
     [
      "ज़ौक़-ए-गुफ़्तुगू",
      "बात करने का चाव"
     ],
     [
      "बेताब",
      "बेक़रार"
     ],
     [
      "शोख़ी-ए-वहशत",
      "वहशत की शरारत"
     ],
     [
      "अफ़्साना",
      "कहानी"
     ],
     [
      "फ़ुसून-ए-ख़्वाब",
      "ख़्वाब का जादू"
     ]
    ],
    "ur": [
     [
      "ذوقِ گفتگو",
      "بات کرنے کا چاؤ"
     ],
     [
      "بے تاب",
      "بے قرار"
     ],
     [
      "شوخیِ وحشت",
      "وحشت کی شرارت"
     ],
     [
      "افسانہ",
      "کہانی"
     ],
     [
      "فسونِ خواب",
      "خواب کا جادو"
     ]
    ]
   }
  },
  {
   "en": "From earth to sky, restlessnesses lay spread like a carpet; from the playfulness of the rain, the moon was a fountain of quicksilver. Agitation carpeted the whole world, and the mischievous rain made the moon shimmer like a jet of mercury.",
   "hi": "ज़मीं से आसमाँ तक बेताबियाँ फ़र्श (बिछी) थीं; शोख़ी-ए-बारिश (बारिश की शरारत) से मह (चाँद) फ़व्वारा-ए-सीमाब (पारे का फ़व्वारा) था। बेक़रारी ने पूरी कायनात को फ़र्श कर दिया; और शोख़ बारिश ने चाँद को पारे के फ़व्वारे-सा झिलमिला दिया।",
   "ur": "زمیں سے آسماں تک بے تابیاں فرش (بچھی) تھیں؛ شوخیِ بارش (بارش کی شرارت) سے مہ (چاند) فوارۂ سیماب (پارے کا فوارہ) تھا۔ بے قراری نے پوری کائنات کو فرش کر دیا؛ اور شوخ بارش نے چاند کو پارے کے فوارے سا جھلملا دیا۔",
   "words": {
    "en": [
     [
      "betabiyaN",
      "restlessnesses"
     ],
     [
      "farsh",
      "spread like a carpet"
     ],
     [
      "shokhi-e-barish",
      "the playfulness of rain"
     ],
     [
      "mah",
      "the moon"
     ],
     [
      "fawwara-e-simab",
      "a fountain of quicksilver"
     ]
    ],
    "hi": [
     [
      "बेताबियाँ",
      "बेक़रारियाँ"
     ],
     [
      "फ़र्श",
      "बिछी हुई"
     ],
     [
      "शोख़ी-ए-बारिश",
      "बारिश की शरारत"
     ],
     [
      "मह",
      "चाँद"
     ],
     [
      "फ़व्वारा-ए-सीमाब",
      "पारे का फ़व्वारा"
     ]
    ],
    "ur": [
     [
      "بے تابیاں",
      "بے قراریاں"
     ],
     [
      "فرش",
      "بچھی ہوئی"
     ],
     [
      "شوخیِ بارش",
      "بارش کی شرارت"
     ],
     [
      "مہ",
      "چاند"
     ],
     [
      "فوارۂ سیماب",
      "پارے کا فوارہ"
     ]
    ]
   }
  },
  {
   "en": "There was a throng of melodies from the instrument of pleasure, Asad; here, the nail of grief was the plectrum upon the string-head of my breath. Her night brimmed with the music of joy; mine was grief striking its plectrum on the taut string of my own breathing. The closing verse.",
   "hi": "वाँ हुजूम-ए-नग़्मा-हाए साज़-ए-इशरत (ऐश के साज़ के नग़्मों की भीड़) था, असद; याँ नाख़ुन-ए-ग़म (ग़म का नाख़ुन) सर-ए-तार-ए-नफ़स (साँस के तार के सिरे) पर मिज़राब (मिज़राब) था। उसकी रात ऐश के नग़्मों से भरी; मेरी रात ग़म की मिज़राब साँस के तार पर बजती। मक़ता।",
   "ur": "واں ہجومِ نغمہ ہائے سازِ عشرت (عیش کے ساز کے نغموں کی بھیڑ) تھا، اسد؛ یاں ناخنِ غم (غم کا ناخن) سرِ تارِ نفس (سانس کے تار کے سرے) پر مضراب (مضراب) تھا۔ اس کی رات عیش کے نغموں سے بھری؛ میری رات غم کی مضراب سانس کے تار پر بجتی۔ مقطع۔",
   "words": {
    "en": [
     [
      "hujum-e-naghma-ha",
      "a throng of melodies"
     ],
     [
      "saz-e-ishrat",
      "the instrument of pleasure"
     ],
     [
      "nakhun-e-gham",
      "the nail/plectrum of grief"
     ],
     [
      "sar-e-tar-e-nafas",
      "the head of the string of breath"
     ],
     [
      "mizrab",
      "a plectrum"
     ]
    ],
    "hi": [
     [
      "हुजूम-ए-नग़्मा-हा",
      "नग़्मों की भीड़"
     ],
     [
      "साज़-ए-इशरत",
      "ऐश का साज़"
     ],
     [
      "नाख़ुन-ए-ग़म",
      "ग़म का नाख़ुन"
     ],
     [
      "सर-ए-तार-ए-नफ़स",
      "साँस के तार का सिरा"
     ],
     [
      "मिज़राब",
      "मिज़राब"
     ]
    ],
    "ur": [
     [
      "ہجومِ نغمہ ہا",
      "نغموں کی بھیڑ"
     ],
     [
      "سازِ عشرت",
      "عیش کا ساز"
     ],
     [
      "ناخنِ غم",
      "غم کا ناخن"
     ],
     [
      "سرِ تارِ نفس",
      "سانس کے تار کا سرا"
     ],
     [
      "مضراب",
      "مضراب"
     ]
    ]
   }
  }
 ],
 "21": [
  {
   "en": "As an offering for your grace, my gift is the shame of never having reached you; drenched in a hundred hues of blood lies my claim to piety. All he can lay before her is the shame of unattainment — and his claim to chastity lies bloodied a hundredfold, the cost of his restraint. The opening verse of a dense early ghazal.",
   "hi": "पए-नज़्र-ए-करम (तेरे करम के नज़राने के लिए) मेरा तोहफ़ा शर्म-ए-ना-रसाई (तुझ तक न पहुँचने की शर्म) है; ब-ख़ूँ-ग़ल्तीदा-ए-सद-रंग (सौ रंग के ख़ून में लिथड़ा) मेरा दा'वा-ए-पारसाई (पारसाई का दावा) है। पेश करने को बस न पहुँच पाने की शर्म; और पारसाई का दावा सौ रंगों के ख़ून में लथपथ। एक पेचीदा, इब्तिदाई ग़ज़ल का मतला।",
   "ur": "پئے نذرِ کرم (تیرے کرم کے نذرانے کے لیے) میرا تحفہ شرمِ نا رسائی (تجھ تک نہ پہنچنے کی شرم) ہے؛ بہ خوں غلطیدۂ صد رنگ (سو رنگ کے خون میں لتھڑا) میرا دعوائے پارسائی (پارسائی کا دعویٰ) ہے۔ پیش کرنے کو بس نہ پہنچ پانے کی شرم؛ اور پارسائی کا دعویٰ سو رنگوں کے خون میں لت پت۔ ایک پیچیدہ، ابتدائی غزل کا مطلع۔",
   "words": {
    "en": [
     [
      "pae-nazr-e-karam",
      "for the sake of an offering to your grace"
     ],
     [
      "tohfa",
      "a gift"
     ],
     [
      "sharm-e-na-rasai",
      "the shame of non-attainment"
     ],
     [
      "khun-ghaltida",
      "rolling/soaked in blood"
     ],
     [
      "da'wa-e-parsai",
      "the claim of piety"
     ]
    ],
    "hi": [
     [
      "पए-नज़्र-ए-करम",
      "करम के नज़राने के लिए"
     ],
     [
      "तोहफ़ा",
      "भेंट"
     ],
     [
      "शर्म-ए-ना-रसाई",
      "न पहुँचने की शर्म"
     ],
     [
      "ख़ूँ-ग़ल्तीदा",
      "ख़ून में लिथड़ा"
     ],
     [
      "दा'वा-ए-पारसाई",
      "पारसाई का दावा"
     ]
    ],
    "ur": [
     [
      "پئے نذرِ کرم",
      "کرم کے نذرانے کے لیے"
     ],
     [
      "تحفہ",
      "بھینٹ"
     ],
     [
      "شرمِ نا رسائی",
      "نہ پہنچنے کی شرم"
     ],
     [
      "خوں غلطیدہ",
      "خون میں لتھڑا"
     ],
     [
      "دعوائے پارسائی",
      "پارسائی کا دعویٰ"
     ]
    ]
   }
  },
  {
   "en": "Let spectacle-loving beauty not be disgraced as faithless; sealed with a hundred glances, the claim of chastity stands proven. Beauty that loves to be gazed upon should not be shamed as unfaithful — a hundred admiring eyes are the very seal that witnesses its purity. (A variant twin of the opening, playing on 'the claim of piety'.)",
   "hi": "हुस्न-ए-तमाशा-दोस्त (तमाशे का शौक़ीन हुस्न) बेवफ़ाई का रुस्वा न हो; ब-मोहर-ए-सद-नज़र (सौ निगाहों की मुहर से) दा'वा-ए-पारसाई साबित है। जिस हुस्न को दिखावे का चाव हो, उसे बेवफ़ा कहकर बदनाम न करो — सौ चाहती निगाहें ही उसकी पाकी की गवाह मुहर हैं। (मतले का हमशक्ल शेर, ‘दा'वा-ए-पारसाई’ पर।)",
   "ur": "حسنِ تماشا دوست (تماشے کا شوقین حسن) بے وفائی کا رسوا نہ ہو؛ بہ مہرِ صد نظر (سو نگاہوں کی مہر سے) دعوائے پارسائی ثابت ہے۔ جس حسن کو دکھاوے کا چاؤ ہو، اسے بے وفا کہہ کر بدنام نہ کرو — سو چاہتی نگاہیں ہی اس کی پاکی کی گواہ مہر ہیں۔ (مطلع کا ہم شکل شعر، ‘دعوائے پارسائی’ پر۔)",
   "words": {
    "en": [
     [
      "husn-e-tamasha-dost",
      "beauty that loves to be gazed at"
     ],
     [
      "rusva",
      "disgraced"
     ],
     [
      "bewafai",
      "faithlessness"
     ],
     [
      "ba-mohr-e-sad-nazar",
      "with the seal of a hundred glances"
     ],
     [
      "sabit",
      "proven"
     ]
    ],
    "hi": [
     [
      "हुस्न-ए-तमाशा-दोस्त",
      "दिखावे का शौक़ीन हुस्न"
     ],
     [
      "रुस्वा",
      "बदनाम"
     ],
     [
      "बेवफ़ाई",
      "बेवफ़ाई"
     ],
     [
      "ब-मोहर-ए-सद-नज़र",
      "सौ निगाहों की मुहर"
     ],
     [
      "साबित",
      "साबित"
     ]
    ],
    "ur": [
     [
      "حسنِ تماشا دوست",
      "دکھاوے کا شوقین حسن"
     ],
     [
      "رسوا",
      "بدنام"
     ],
     [
      "بے وفائی",
      "بے وفائی"
     ],
     [
      "بہ مہرِ صد نظر",
      "سو نگاہوں کی مہر"
     ],
     [
      "ثابت",
      "ثابت"
     ]
    ]
   }
  },
  {
   "en": "Pay the alms-tax of beauty, O splendour of vision, so that — sun-like — the beggar's bowl may become the lamp of the dervish's house. He begs beauty for the mere glance that is its due charity, that it may turn the poor lover's begging-bowl into a glowing lamp, as the sun fills a dark room.",
   "hi": "ज़कात-ए-हुस्न (हुस्न की ज़कात) दे, ऐ जल्वा-ए-बीनिश (नज़र के जल्वे); कि मेहर-आसा (सूरज की तरह) दर्वेश के घर का चराग़ कासा-ए-गदाई (भीख का कासा) हो जाए। हुस्न अपनी ज़कात (एक निगाह) दे, ताकि सूरज की तरह फ़क़ीर का भीख-कासा रौशन चराग़ बन जाए।",
   "ur": "زکاتِ حسن (حسن کی زکات) دے، اے جلوۂ بینش (نظر کے جلوے)؛ کہ مہر آسا (سورج کی طرح) درویش کے گھر کا چراغ کاسۂ گدائی (بھیک کا کاسہ) ہو جائے۔ حسن اپنی زکات (ایک نگاہ) دے، تاکہ سورج کی طرح فقیر کا بھیک کاسہ روشن چراغ بن جائے۔",
   "words": {
    "en": [
     [
      "zakat-e-husn",
      "the alms-tax of beauty"
     ],
     [
      "jalwa-e-binish",
      "the splendour of vision"
     ],
     [
      "mehr-asa",
      "sun-like"
     ],
     [
      "charagh-e-khana-e-darvesh",
      "the lamp of the dervish's house"
     ],
     [
      "kasa-e-gadai",
      "a begging-bowl"
     ]
    ],
    "hi": [
     [
      "ज़कात-ए-हुस्न",
      "हुस्न की ज़कात"
     ],
     [
      "जल्वा-ए-बीनिश",
      "नज़र का जल्वा"
     ],
     [
      "मेहर-आसा",
      "सूरज की तरह"
     ],
     [
      "चराग़-ए-ख़ाना-ए-दर्वेश",
      "दर्वेश के घर का चराग़"
     ],
     [
      "कासा-ए-गदाई",
      "भीख का कासा"
     ]
    ],
    "ur": [
     [
      "زکاتِ حسن",
      "حسن کی زکات"
     ],
     [
      "جلوۂ بینش",
      "نظر کا جلوہ"
     ],
     [
      "مہر آسا",
      "سورج کی طرح"
     ],
     [
      "چراغِ خانۂ درویش",
      "درویش کے گھر کا چراغ"
     ],
     [
      "کاسۂ گدائی",
      "بھیک کا کاسہ"
     ]
    ]
   }
  },
  {
   "en": "You did not even deign to slay me knowingly, heedless one, though I was blameless; so, like an innocent's blood, the debt of our acquaintance rests on your neck. She killed him so carelessly she did not even grant it deliberate attention — and the blood-guilt of that bond is still charged to her.",
   "hi": "ऐ ग़ाफ़िल, तूने बे-जुर्म (बेक़सूर) मुझे जान-बूझकर भी न मारा; सो मानिंद-ए-ख़ून-ए-बे-गुनह (बेगुनाह के ख़ून की तरह) हक़-ए-आश्नाई (जान-पहचान का हक़) तेरी गर्दन पर रहा। तूने इतनी बेपरवाई से मारा कि क़स्दन ध्यान भी न दिया — सो बेगुनाह के ख़ून-सा, हमारी आश्नाई का क़र्ज़ तुझ पर बाक़ी।",
   "ur": "اے غافل، تو نے بے جرم (بے قصور) مجھے جان بوجھ کر بھی نہ مارا؛ سو مانندِ خونِ بے گنہ (بے گناہ کے خون کی طرح) حقِ آشنائی (جان پہچان کا حق) تیری گردن پر رہا۔ تو نے اتنی بے پروائی سے مارا کہ قصداً دھیان بھی نہ دیا — سو بے گناہ کے خون سا، ہماری آشنائی کا قرض تجھ پر باقی۔",
   "words": {
    "en": [
     [
      "be-jurm",
      "blameless, without crime"
     ],
     [
      "ghafil",
      "the heedless one"
     ],
     [
      "gardan par",
      "upon the neck (as a blood-debt)"
     ],
     [
      "khun-e-be-gunah",
      "the blood of the innocent"
     ],
     [
      "haq-e-ashnai",
      "the due of acquaintance"
     ]
    ],
    "hi": [
     [
      "बे-जुर्म",
      "बेक़सूर"
     ],
     [
      "ग़ाफ़िल",
      "बेपरवा"
     ],
     [
      "गर्दन पर",
      "गर्दन पर (ख़ून का क़र्ज़)"
     ],
     [
      "ख़ून-ए-बे-गुनह",
      "बेगुनाह का ख़ून"
     ],
     [
      "हक़-ए-आश्नाई",
      "आश्नाई का हक़"
     ]
    ],
    "ur": [
     [
      "بے جرم",
      "بے قصور"
     ],
     [
      "غافل",
      "بے پروا"
     ],
     [
      "گردن پر",
      "گردن پر (خون کا قرض)"
     ],
     [
      "خونِ بے گنہ",
      "بے گناہ کا خون"
     ],
     [
      "حقِ آشنائی",
      "آشنائی کا حق"
     ]
    ]
   }
  },
  {
   "en": "The longing for a tongue is lost in thanksgiving for tonguelessness — the very muteness by which the urge to voice the complaint of helplessness was erased. Even his wish to speak now gratefully embraces its own silence, since being mute spared him from ever uttering the complaint of his helplessness. A recondite verse.",
   "hi": "तमन्ना-ए-ज़बान (बोलने की तमन्ना) महव-ए-सिपास-ए-बे-ज़बानी (बेज़बानी के शुक्र में गुम) है; जिससे तक़ाज़ा-ए-शिकवा-ए-बे-दस्त-ओ-पाई (बेबसी की शिकायत का तक़ाज़ा) मिट गया। बोलने की चाह भी अपनी ख़ामोशी का शुक्र करती है — क्योंकि गूँगेपन ने बेबसी की शिकायत कहने से बचा लिया। पेचीदा शेर।",
   "ur": "تمنائے زبان (بولنے کی تمنا) محوِ سپاسِ بے زبانی (بے زبانی کے شکر میں گم) ہے؛ جس سے تقاضائے شکوۂ بے دست و پائی (بے بسی کی شکایت کا تقاضا) مٹ گیا۔ بولنے کی چاہ بھی اپنی خاموشی کا شکر کرتی ہے — کیونکہ گونگے پن نے بے بسی کی شکایت کہنے سے بچا لیا۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "tamanna-e-zaban",
      "the desire for a tongue/speech"
     ],
     [
      "sipas",
      "thanksgiving"
     ],
     [
      "be-zabani",
      "speechlessness"
     ],
     [
      "taqaza",
      "demand, urge"
     ],
     [
      "shikwa-e-be-dast-o-pai",
      "the complaint of helplessness"
     ]
    ],
    "hi": [
     [
      "तमन्ना-ए-ज़बान",
      "बोलने की तमन्ना"
     ],
     [
      "सिपास",
      "शुक्र"
     ],
     [
      "बे-ज़बानी",
      "बेज़बानी"
     ],
     [
      "तक़ाज़ा",
      "माँग, तक़ाज़ा"
     ],
     [
      "शिकवा-ए-बे-दस्त-ओ-पाई",
      "बेबसी की शिकायत"
     ]
    ],
    "ur": [
     [
      "تمنائے زبان",
      "بولنے کی تمنا"
     ],
     [
      "سپاس",
      "شکر"
     ],
     [
      "بے زبانی",
      "بے زبانی"
     ],
     [
      "تقاضا",
      "مانگ، تقاضا"
     ],
     [
      "شکوۂ بے دست و پائی",
      "بے بسی کی شکایت"
     ]
    ]
   }
  },
  {
   "en": "It is one and the same thing — what here is my breath and there is the scent of the rose; the garden's splendour is the cause of my colourful song. His breath and the rose's perfume share one essence, and it is the beauty of the garden that gives his singing its colour.",
   "hi": "वही एक बात है जो याँ नफ़स (मेरी साँस) और वाँ निकहत-ए-गुल (गुल की ख़ुश्बू) है; चमन का जल्वा मेरी रंगीं-नवाई (रंगीन नग़्मगी) का बाइ'स (सबब) है। मेरी साँस और गुल की ख़ुश्बू एक ही जौहर; और चमन का हुस्न ही मेरे गीत को रंगीन करता है।",
   "ur": "وہی ایک بات ہے جو یاں نفس (میری سانس) اور واں نکہتِ گل (گل کی خوشبو) ہے؛ چمن کا جلوہ میری رنگیں نوائی (رنگین نغمگی) کا باعث (سبب) ہے۔ میری سانس اور گل کی خوشبو ایک ہی جوہر؛ اور چمن کا حسن ہی میرے گیت کو رنگین کرتا ہے۔",
   "words": {
    "en": [
     [
      "nafas",
      "breath"
     ],
     [
      "nikhat-e-gul",
      "the scent of the rose"
     ],
     [
      "jalwa",
      "splendour"
     ],
     [
      "bais",
      "cause"
     ],
     [
      "rangin-navai",
      "colourful song"
     ]
    ],
    "hi": [
     [
      "नफ़स",
      "साँस"
     ],
     [
      "निकहत-ए-गुल",
      "गुल की ख़ुश्बू"
     ],
     [
      "जल्वा",
      "जल्वा"
     ],
     [
      "बाइ'स",
      "सबब"
     ],
     [
      "रंगीं-नवाई",
      "रंगीन नग़्मगी"
     ]
    ],
    "ur": [
     [
      "نفس",
      "سانس"
     ],
     [
      "نکہتِ گل",
      "گل کی خوشبو"
     ],
     [
      "جلوہ",
      "جلوہ"
     ],
     [
      "باعث",
      "سبب"
     ],
     [
      "رنگیں نوائی",
      "رنگین نغمگی"
     ]
    ]
   }
  },
  {
   "en": "The mouth of every reproach-seeking idol is a chain of disgrace; O faithless one, the talk of your faithlessness reaches even into non-existence. Every taunting beauty's mouth forges a fresh link of scandal, and the beloved's inconstancy is so notorious it is spoken of even in the realm of nothingness.",
   "hi": "दहान-ए-हर-बुत-ए-पैग़ारा-जू (हर ताना-जू बुत का मुँह) ज़ंजीर-ए-रुस्वाई (रुस्वाई की ज़ंजीर) है; ऐ बेवफ़ा, अदम (नेस्ती) तक तेरी बेवफ़ाई का चर्चा है। हर ताना देने वाले हुस्न का मुँह बदनामी की कड़ी; और तेरी बेवफ़ाई का ज़िक्र नेस्ती तक पहुँचा।",
   "ur": "دہانِ ہر بتِ پیغارہ جو (ہر طعنہ جو بت کا منہ) زنجیرِ رسوائی (رسوائی کی زنجیر) ہے؛ اے بے وفا، عدم (نیستی) تک تیری بے وفائی کا چرچا ہے۔ ہر طعنہ دینے والے حسن کا منہ بدنامی کی کڑی؛ اور تیری بے وفائی کا ذکر نیستی تک پہنچا۔",
   "words": {
    "en": [
     [
      "dahan",
      "mouth"
     ],
     [
      "but-e-paighara-ju",
      "a reproach-seeking idol/beloved"
     ],
     [
      "zanjir-e-rusvai",
      "a chain of disgrace"
     ],
     [
      "adam",
      "non-existence"
     ],
     [
      "charcha",
      "talk, rumour"
     ]
    ],
    "hi": [
     [
      "दहान",
      "मुँह"
     ],
     [
      "बुत-ए-पैग़ारा-जू",
      "ताना-जू बुत"
     ],
     [
      "ज़ंजीर-ए-रुस्वाई",
      "रुस्वाई की ज़ंजीर"
     ],
     [
      "अदम",
      "नेस्ती"
     ],
     [
      "चर्चा",
      "ज़िक्र, चर्चा"
     ]
    ],
    "ur": [
     [
      "دہان",
      "منہ"
     ],
     [
      "بتِ پیغارہ جو",
      "طعنہ جو بت"
     ],
     [
      "زنجیرِ رسوائی",
      "رسوائی کی زنجیر"
     ],
     [
      "عدم",
      "نیستی"
     ],
     [
      "چرچا",
      "ذکر، چرچا"
     ]
    ]
   }
  },
  {
   "en": "Do not let the letter run so long, Ghalib — write it short: that I am one who aches to recount the cruelties of separation. He checks his own love-letter: keep it brief, and simply say he longs to tell all the torments of parting. A Ghalib-signed verse.",
   "hi": "नामे (ख़त) को इतना तूल (लंबाई) न दे, ग़ालिब, मुख़्तसर (संक्षेप में) लिख दे; कि मैं अर्ज़-ए-सितम-हा-ए-जुदाई (जुदाई के सितमों के बयान) का हसरत-संज (हसरत रखने वाला) हूँ। ख़त को लंबा न खींच, बस इतना लिख कि मैं जुदाई के सितम कहने को तरसता हूँ। ग़ालिब के नाम का शेर।",
   "ur": "نامے (خط) کو اتنا طول (لمبائی) نہ دے، غالب، مختصر (مختصر میں) لکھ دے؛ کہ میں عرضِ ستم ہائے جدائی (جدائی کے ستموں کے بیان) کا حسرت سنج (حسرت رکھنے والا) ہوں۔ خط کو لمبا نہ کھینچ، بس اتنا لکھ کہ میں جدائی کے ستم کہنے کو ترستا ہوں۔ غالب کے نام کا شعر۔",
   "words": {
    "en": [
     [
      "nama",
      "a letter"
     ],
     [
      "tul",
      "length"
     ],
     [
      "mukhtasar",
      "brief"
     ],
     [
      "hasrat-sanj",
      "one who nurses/weighs longing"
     ],
     [
      "arz-e-sitam-ha-e-judai",
      "the recounting of the cruelties of separation"
     ]
    ],
    "hi": [
     [
      "नामा",
      "ख़त"
     ],
     [
      "तूल",
      "लंबाई"
     ],
     [
      "मुख़्तसर",
      "संक्षेप"
     ],
     [
      "हसरत-संज",
      "हसरत रखने वाला"
     ],
     [
      "अर्ज़-ए-सितम-हा-ए-जुदाई",
      "जुदाई के सितमों का बयान"
     ]
    ],
    "ur": [
     [
      "نامہ",
      "خط"
     ],
     [
      "طول",
      "لمبائی"
     ],
     [
      "مختصر",
      "مختصر"
     ],
     [
      "حسرت سنج",
      "حسرت رکھنے والا"
     ],
     [
      "عرضِ ستم ہائے جدائی",
      "جدائی کے ستموں کا بیان"
     ]
    ]
   }
  },
  {
   "en": "Where the striving of sight is erased lies the Khizr-abode of ease; in the pocket of every glance is hidden the fruit of true guidance. When the effort of seeing dissolves into self-effacement, one reaches the restful realm of the guide Khizr — and every glance secretly carries the reward of being guided. A Sufi-tinged, recondite verse.",
   "hi": "जहाँ सई-ए-दीद (देखने की कोशिश) मिट जाए, वहीं ख़िज़्रआबाद-ए-आसाइश (ख़िज़्र का सुकून-आबाद) है; ब-जेब-ए-हर-निगह (हर निगाह के दामन में) हासिल-ए-रहनुमाई (रहनुमाई का फल) पिन्हाँ (छुपा) है। देखने की जद्दोजहद मिटे तो ख़िज़्र का आरामगाह मिले; हर निगाह में रहनुमाई का इनाम छुपा। सूफ़ियाना, पेचीदा शेर।",
   "ur": "جہاں سعیِ دید (دیکھنے کی کوشش) مٹ جائے، وہیں خضرآبادِ آسائش (خضر کا سکون آباد) ہے؛ بہ جیبِ ہر نگہ (ہر نگاہ کے دامن میں) حاصلِ رہنمائی (رہنمائی کا پھل) پنہاں (چھپا) ہے۔ دیکھنے کی جدوجہد مٹے تو خضر کا آرام گاہ ملے؛ ہر نگاہ میں رہنمائی کا انعام چھپا۔ صوفیانہ، پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "sai-e-did",
      "the striving of sight"
     ],
     [
      "Khizrabad-e-asaish",
      "the Khizr-abode of ease"
     ],
     [
      "ba-jeb-e-har-nigah",
      "in the pocket of every glance"
     ],
     [
      "pinhaN",
      "hidden"
     ],
     [
      "hasil-e-rahnumai",
      "the fruit of guidance"
     ]
    ],
    "hi": [
     [
      "सई-ए-दीद",
      "देखने की कोशिश"
     ],
     [
      "ख़िज़्रआबाद-ए-आसाइश",
      "ख़िज़्र का सुकून-आबाद"
     ],
     [
      "ब-जेब-ए-हर-निगह",
      "हर निगाह के दामन में"
     ],
     [
      "पिन्हाँ",
      "छुपा"
     ],
     [
      "हासिल-ए-रहनुमाई",
      "रहनुमाई का फल"
     ]
    ],
    "ur": [
     [
      "سعیِ دید",
      "دیکھنے کی کوشش"
     ],
     [
      "خضرآبادِ آسائش",
      "خضر کا سکون آباد"
     ],
     [
      "بہ جیبِ ہر نگہ",
      "ہر نگاہ کے دامن میں"
     ],
     [
      "پنہاں",
      "چھپا"
     ],
     [
      "حاصلِ رہنمائی",
      "رہنمائی کا پھل"
     ]
    ]
   }
  },
  {
   "en": "In the abode of humility, the very illusion of having a claim is already a surrender to your coquetry; do not keep your indifference busy testing my composure. In utter self-abasement, even to imagine one has a demand is to yield to her playful power — so she need not use her studied neglect to try his steadiness. A recondite verse.",
   "hi": "ब-इज्ज़-आबाद (आजिज़ी के शहर में) वहम-ए-मुद्दआ (दावे का वहम) ही तस्लीम-ए-शोख़ी (शोख़ी के आगे सर झुकाना) है; तग़ाफ़ुल (बे-इल्तिफ़ाती) को तमकीन-आज़माई (वक़ार आज़माने) में मसरूफ़ न कर। आजिज़ी में तो दावे का ख़याल भी उसकी शोख़ी के आगे झुकना है; सो वो अपनी बेरुख़ी से मेरी संजीदगी न आज़माए। पेचीदा शेर।",
   "ur": "بہ عجز آباد (عاجزی کے شہر میں) وہمِ مدعا (دعوے کا وہم) ہی تسلیمِ شوخی (شوخی کے آگے سر جھکانا) ہے؛ تغافل (بے التفاتی) کو تمکین آزمائی (وقار آزمانے) میں مصروف نہ کر۔ عاجزی میں تو دعوے کا خیال بھی اس کی شوخی کے آگے جھکنا ہے؛ سو وہ اپنی بے رخی سے میری سنجیدگی نہ آزمائے۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "ba-ijz-abad",
      "in the abode of humility"
     ],
     [
      "wahm-e-mudda'a",
      "the illusion of a claim"
     ],
     [
      "taslim-e-shokhi",
      "submission to coquetry"
     ],
     [
      "taghaful",
      "studied indifference"
     ],
     [
      "tamkin-azmai",
      "the testing of composure"
     ]
    ],
    "hi": [
     [
      "ब-इज्ज़-आबाद",
      "आजिज़ी का शहर"
     ],
     [
      "वहम-ए-मुद्दआ",
      "दावे का वहम"
     ],
     [
      "तस्लीम-ए-शोख़ी",
      "शोख़ी के आगे झुकना"
     ],
     [
      "तग़ाफ़ुल",
      "बे-इल्तिफ़ाती"
     ],
     [
      "तमकीन-आज़माई",
      "वक़ार आज़माना"
     ]
    ],
    "ur": [
     [
      "بہ عجز آباد",
      "عاجزی کا شہر"
     ],
     [
      "وہمِ مدعا",
      "دعوے کا وہم"
     ],
     [
      "تسلیمِ شوخی",
      "شوخی کے آگے جھکنا"
     ],
     [
      "تغافل",
      "بے التفاتی"
     ],
     [
      "تمکین آزمائی",
      "وقار آزمانا"
     ]
    ]
   }
  },
  {
   "en": "Asad's tale is long, but in brief it is this: that he stayed one who bore the longing to recount the cruelties of separation. The whole long story reduces to a single unfulfilled wish — to tell the torments of parting. (The Asad-signed twin of the earlier Ghalib verse.)",
   "hi": "असद का क़िस्सा तूलानी (लंबा) है, लेकिन मुख़्तसर ये है कि वो अर्ज़-ए-सितम-हा-ए-जुदाई (जुदाई के सितमों के बयान) का हसरत-कश (हसरत उठाने वाला) रहा। सारी लंबी कहानी बस एक अधूरी चाह — जुदाई के सितम कह पाने की। (ग़ालिब वाले शेर का ‘असद’ हमशक्ल।)",
   "ur": "اسد کا قصہ طولانی (لمبا) ہے، لیکن مختصر یہ ہے کہ وہ عرضِ ستم ہائے جدائی (جدائی کے ستموں کے بیان) کا حسرت کش (حسرت اٹھانے والا) رہا۔ ساری لمبی کہانی بس ایک ادھوری چاہ — جدائی کے ستم کہہ پانے کی۔ (غالب والے شعر کا ‘اسد’ ہم شکل۔)",
   "words": {
    "en": [
     [
      "qissa",
      "a tale"
     ],
     [
      "tulani",
      "lengthy"
     ],
     [
      "mukhtasar",
      "in brief"
     ],
     [
      "hasrat-kash",
      "one who bears longing"
     ],
     [
      "arz-e-sitam-ha-e-judai",
      "the recounting of separation's cruelties"
     ]
    ],
    "hi": [
     [
      "क़िस्सा",
      "कहानी"
     ],
     [
      "तूलानी",
      "लंबा"
     ],
     [
      "मुख़्तसर",
      "संक्षेप"
     ],
     [
      "हसरत-कश",
      "हसरत उठाने वाला"
     ],
     [
      "अर्ज़-ए-सितम-हा-ए-जुदाई",
      "जुदाई के सितमों का बयान"
     ]
    ],
    "ur": [
     [
      "قصہ",
      "کہانی"
     ],
     [
      "طولانی",
      "لمبا"
     ],
     [
      "مختصر",
      "مختصر"
     ],
     [
      "حسرت کش",
      "حسرت اٹھانے والا"
     ],
     [
      "عرضِ ستم ہائے جدائی",
      "جدائی کے ستموں کا بیان"
     ]
    ]
   }
  },
  {
   "en": "Craving is the mirror's impudence, the affliction of gaze-play; in the pocket of desire lies hidden the gain of heart-ravishing. Lust is the mirror's boldness and the burden of ogling — yet the whole reward of beauty's heart-stealing is concealed within desire itself. A recondite verse.",
   "hi": "हवस (चाह) आईने की गुस्ताख़ी, नज़र-बाज़ी (ताक-झाँक) की तकलीफ़ है; ब-जेब-ए-आरज़ू (आरज़ू के दामन में) हासिल-ए-दिलरुबाई (दिल लुभाने का फल) पिन्हाँ है। हवस आईने की जुर्रत और ताकने की ज़हमत; पर हुस्न के दिल-लुभाने का सारा फल ख़ुद आरज़ू में छुपा। पेचीदा शेर।",
   "ur": "ہوس (چاہ) آئینے کی گستاخی، نظر بازی (تاک جھانک) کی تکلیف ہے؛ بہ جیبِ آرزو (آرزو کے دامن میں) حاصلِ دلربائی (دل لبھانے کا پھل) پنہاں ہے۔ ہوس آئینے کی جرأت اور تاکنے کی زحمت؛ پر حسن کے دل لبھانے کا سارا پھل خود آرزو میں چھپا۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "havas",
      "craving, lust"
     ],
     [
      "gustakhi-e-aaina",
      "the impudence of the mirror"
     ],
     [
      "taklif-e-nazar-bazi",
      "the affliction of gaze-play"
     ],
     [
      "ba-jeb-e-arzu",
      "in the pocket of desire"
     ],
     [
      "hasil-e-dilrubai",
      "the gain of heart-ravishing"
     ]
    ],
    "hi": [
     [
      "हवस",
      "चाह, हवस"
     ],
     [
      "गुस्ताख़ी-ए-आईना",
      "आईने की गुस्ताख़ी"
     ],
     [
      "तकलीफ़-ए-नज़र-बाज़ी",
      "ताक-झाँक की तकलीफ़"
     ],
     [
      "ब-जेब-ए-आरज़ू",
      "आरज़ू के दामन में"
     ],
     [
      "हासिल-ए-दिलरुबाई",
      "दिल लुभाने का फल"
     ]
    ],
    "ur": [
     [
      "ہوس",
      "چاہ، ہوس"
     ],
     [
      "گستاخیِ آئینہ",
      "آئینے کی گستاخی"
     ],
     [
      "تکلیفِ نظر بازی",
      "تاک جھانک کی تکلیف"
     ],
     [
      "بہ جیبِ آرزو",
      "آرزو کے دامن میں"
     ],
     [
      "حاصلِ دلربائی",
      "دل لبھانے کا پھل"
     ]
    ]
   }
  },
  {
   "en": "Gaze-play is the talisman of the frenzy-city of fairyland; the spell of (seeking) acquaintance remained a stranger to all effect. Exchanging glances is an enchantment of the peris' wild realm — and yet the charm of trying to grow close produced no effect at all. A recondite verse.",
   "hi": "नज़र-बाज़ी तिलिस्म-ए-वहशत-आबाद-ए-परिस्ताँ (परियों के वहशत-आबाद का तिलिस्म) है; अफ़्सूँ-ए-आश्नाई (आश्नाई का जादू) बेगाना-ए-तासीर (असर से अनजान) रहा। निगाहों का खेल परियों की वहशी बस्ती का तिलिस्म; पर क़ुर्बत चाहने का जादू बे-असर रहा। पेचीदा शेर।",
   "ur": "نظر بازی طلسمِ وحشت آبادِ پریستاں (پریوں کے وحشت آباد کا طلسم) ہے؛ افسونِ آشنائی (آشنائی کا جادو) بیگانۂ تاثیر (اثر سے انجان) رہا۔ نگاہوں کا کھیل پریوں کی وحشی بستی کا طلسم؛ پر قربت چاہنے کا جادو بے اثر رہا۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "nazar-bazi",
      "gaze-play, ogling"
     ],
     [
      "tilism",
      "a talisman, enchantment"
     ],
     [
      "vahshat-abad-e-paristaN",
      "the wilderness-city of the fairies"
     ],
     [
      "begana-e-tasir",
      "a stranger to effect"
     ],
     [
      "afsun-e-ashnai",
      "the spell of acquaintance"
     ]
    ],
    "hi": [
     [
      "नज़र-बाज़ी",
      "ताक-झाँक"
     ],
     [
      "तिलिस्म",
      "तिलिस्म, जादू"
     ],
     [
      "वहशत-आबाद-ए-परिस्ताँ",
      "परियों का वहशत-आबाद"
     ],
     [
      "बेगाना-ए-तासीर",
      "असर से अनजान"
     ],
     [
      "अफ़्सूँ-ए-आश्नाई",
      "आश्नाई का जादू"
     ]
    ],
    "ur": [
     [
      "نظر بازی",
      "تاک جھانک"
     ],
     [
      "طلسم",
      "طلسم، جادو"
     ],
     [
      "وحشت آبادِ پریستاں",
      "پریوں کا وحشت آباد"
     ],
     [
      "بیگانۂ تاثیر",
      "اثر سے انجان"
     ],
     [
      "افسونِ آشنائی",
      "آشنائی کا جادو"
     ]
    ]
   }
  },
  {
   "en": "The one grieving at distance from single-hearted friends did not find, in the dark script of his forehead's lines, the prescription of mummy-balm. His fate-lines read like a doctor's script, yet nowhere in them was the healing mummia for the pain of parting from true friends. A rich, recondite image.",
   "hi": "दर्दमंद-ए-दूरी-ए-यारान-ए-यक-दिल (एक-दिल यारों की दूरी के मारे) ने सवाद-ए-ख़त्त-ए-पेशानी (माथे की लकीरों की सियाही) से नुस्ख़ा-ए-मोम्याई (मोम्याई का नुस्ख़ा) न पाया। सच्चे यारों से जुदा दुखियारे ने माथे की तक़दीर-लकीरों में भी ज़ख़्म का मरहम (मोम्या) न पाया। गहरा, पेचीदा शेर।",
   "ur": "دردمندِ دوریِ یارانِ یک دل (ایک دل یاروں کی دوری کے مارے) نے سوادِ خطِ پیشانی (ماتھے کی لکیروں کی سیاہی) سے نسخۂ مومیائی (مومیائی کا نسخہ) نہ پایا۔ سچے یاروں سے جدا دکھیارے نے ماتھے کی تقدیر لکیروں میں بھی زخم کا مرہم (مومیا) نہ پایا۔ گہرا، پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "dardmand",
      "the afflicted one"
     ],
     [
      "duri-e-yaran-e-yak-dil",
      "distance from single-hearted friends"
     ],
     [
      "savad-e-khatt-e-peshani",
      "the dark script of the forehead's lines (fate)"
     ],
     [
      "nuskha-e-momiyai",
      "the prescription of mummy-balm (a legendary healing wax)"
     ]
    ],
    "hi": [
     [
      "दर्दमंद",
      "दुखियारा"
     ],
     [
      "दूरी-ए-यारान-ए-यक-दिल",
      "एक-दिल यारों की दूरी"
     ],
     [
      "सवाद-ए-ख़त्त-ए-पेशानी",
      "माथे की लकीरों की सियाही (तक़दीर)"
     ],
     [
      "नुस्ख़ा-ए-मोम्याई",
      "मोम्याई का नुस्ख़ा (ज़ख़्म का मरहम)"
     ]
    ],
    "ur": [
     [
      "دردمند",
      "دکھیارا"
     ],
     [
      "دوریِ یارانِ یک دل",
      "ایک دل یاروں کی دوری"
     ],
     [
      "سوادِ خطِ پیشانی",
      "ماتھے کی لکیروں کی سیاہی (تقدیر)"
     ],
     [
      "نسخۂ مومیائی",
      "مومیائی کا نسخہ (زخم کا مرہم)"
     ]
    ]
   }
  },
  {
   "en": "Asad, this humility and destitution is a twin-Pharaoh: what you call servitude is itself a claim to godhood. A startling paradox — extreme self-abasement secretly conceals the ego's claim to divinity, so what looks like the humblest worship is a hidden Pharaoh. The closing verse.",
   "hi": "असद, ये इज्ज़-ओ-बे-सामानी (आजिज़ी और बे-सर-ओ-सामानी) फ़िरऔन-ए-तौअम (जुड़वाँ फ़िरऔन) है; जिसे तू बंदगी कहता है, वो दा'वा-ए-ख़ुदाई (ख़ुदाई का दावा) है। हैरतअंगेज़ तज़ाद — हद दर्जा आजिज़ी में भी अना का ख़ुदाई-दावा छुपा; जो सबसे आजिज़ बंदगी दिखे, वो पोशीदा फ़िरऔन। मक़ता।",
   "ur": "اسد، یہ عجز و بے سامانی (عاجزی اور بے سر و سامانی) فرعونِ توام (جڑواں فرعون) ہے؛ جسے تو بندگی کہتا ہے، وہ دعوائے خدائی (خدائی کا دعویٰ) ہے۔ حیرت انگیز تضاد — حد درجہ عاجزی میں بھی انا کا خدائی دعویٰ چھپا؛ جو سب سے عاجز بندگی دکھے، وہ پوشیدہ فرعون۔ مقطع۔",
   "words": {
    "en": [
     [
      "ijz",
      "humility"
     ],
     [
      "be-samani",
      "destitution, want of means"
     ],
     [
      "Firaun-e-tauam",
      "a twin Pharaoh"
     ],
     [
      "bandagi",
      "servitude, worship"
     ],
     [
      "da'wa-e-khudai",
      "a claim to godhood"
     ]
    ],
    "hi": [
     [
      "इज्ज़",
      "आजिज़ी"
     ],
     [
      "बे-सामानी",
      "बे-सर-ओ-सामानी"
     ],
     [
      "फ़िरऔन-ए-तौअम",
      "जुड़वाँ फ़िरऔन"
     ],
     [
      "बंदगी",
      "बंदगी, इबादत"
     ],
     [
      "दा'वा-ए-ख़ुदाई",
      "ख़ुदाई का दावा"
     ]
    ],
    "ur": [
     [
      "عجز",
      "عاجزی"
     ],
     [
      "بے سامانی",
      "بے سر و سامانی"
     ],
     [
      "فرعونِ توام",
      "جڑواں فرعون"
     ],
     [
      "بندگی",
      "بندگی، عبادت"
     ],
     [
      "دعوائے خدائی",
      "خدائی کا دعویٰ"
     ]
    ]
   }
  }
 ],
 "22": [
  {
   "en": "Intoxication is dying of delight at the cup-bearer's drowsy heedlessness; the ripple on the wine is a single sleep-laden eyelash. Drunkenness swoons at the saqi's dreamy inattention, and the wine's own wave droops like one heavy, half-closed eyelash. The opening verse.",
   "hi": "मस्ती ब-ज़ौक़-ए-ग़फ़लत-ए-साक़ी (साक़ी की ग़फ़लत के मज़े से) हलाक (फ़िदा) है; मौज-ए-शराब (शराब की लहर) यक-मिज़ा-ए-ख़्वाब-नाक (एक नींद-भरी पलक) है। साक़ी की ख़्वाबीदा बेख़बरी पर मस्ती निसार; और शराब की लहर एक बोझल, नींद-भरी पलक-सी। मतला।",
   "ur": "مستی بہ ذوقِ غفلتِ ساقی (ساقی کی غفلت کے مزے سے) ہلاک (فدا) ہے؛ موجِ شراب (شراب کی لہر) یک مژۂ خواب ناک (ایک نیند بھری پلک) ہے۔ ساقی کی خوابیدہ بے خبری پر مستی نثار؛ اور شراب کی لہر ایک بوجھل، نیند بھری پلک سی۔ مطلع۔",
   "words": {
    "en": [
     [
      "masti",
      "intoxication"
     ],
     [
      "zauq-e-ghaflat-e-saqi",
      "the relish of the cup-bearer's heedlessness"
     ],
     [
      "halak",
      "slain, utterly given over"
     ],
     [
      "mauj-e-sharab",
      "the wave of wine"
     ],
     [
      "mizha-e-khwab-nak",
      "a sleep-laden eyelash"
     ]
    ],
    "hi": [
     [
      "मस्ती",
      "सुरूर"
     ],
     [
      "ज़ौक़-ए-ग़फ़लत-ए-साक़ी",
      "साक़ी की ग़फ़लत का मज़ा"
     ],
     [
      "हलाक",
      "फ़िदा, निसार"
     ],
     [
      "मौज-ए-शराब",
      "शराब की लहर"
     ],
     [
      "मिज़ा-ए-ख़्वाब-नाक",
      "नींद-भरी पलक"
     ]
    ],
    "ur": [
     [
      "مستی",
      "سرور"
     ],
     [
      "ذوقِ غفلتِ ساقی",
      "ساقی کی غفلت کا مزہ"
     ],
     [
      "ہلاک",
      "فدا، نثار"
     ],
     [
      "موجِ شراب",
      "شراب کی لہر"
     ],
     [
      "مژۂ خواب ناک",
      "نیند بھری پلک"
     ]
    ]
   }
  },
  {
   "en": "In the heart there is no desire except the wound of the sword of coquetry; even the collar of my imagination is torn by your hands. His heart wants nothing but her coquettish blade's wound — and she has rent even the collar of his thoughts, maddening them (torn collars being the lover's sign of frenzy).",
   "hi": "दिल में जुज़ ज़ख़्म-ए-तेग़-ए-नाज़ (नाज़ की तलवार के ज़ख़्म के सिवा) कोई आरज़ू नहीं; जेब-ए-ख़याल (ख़याल का गिरेबान) भी तेरे हाथों से चाक (फटा) है। दिल को बस तेरे नाज़ की तलवार का ज़ख़्म चाहिए; और मेरे ख़याल का गिरेबान तक तेरे हाथों चाक। (गिरेबान-चाक दीवानगी की अलामत।)",
   "ur": "دل میں جز زخمِ تیغِ ناز (ناز کی تلوار کے زخم کے سوا) کوئی آرزو نہیں؛ جیبِ خیال (خیال کا گریبان) بھی تیرے ہاتھوں سے چاک (پھٹا) ہے۔ دل کو بس تیرے ناز کی تلوار کا زخم چاہیے؛ اور میرے خیال کا گریبان تک تیرے ہاتھوں چاک۔ (گریبان چاک دیوانگی کی علامت۔)",
   "words": {
    "en": [
     [
      "juz",
      "except"
     ],
     [
      "zakhm-e-tegh-e-naz",
      "the wound of the sword of coquetry"
     ],
     [
      "jeb-e-khayal",
      "the collar of imagination"
     ],
     [
      "chak",
      "torn open"
     ]
    ],
    "hi": [
     [
      "जुज़",
      "सिवा"
     ],
     [
      "ज़ख़्म-ए-तेग़-ए-नाज़",
      "नाज़ की तलवार का ज़ख़्म"
     ],
     [
      "जेब-ए-ख़याल",
      "ख़याल का गिरेबान"
     ],
     [
      "चाक",
      "फटा"
     ]
    ],
    "ur": [
     [
      "جز",
      "سوا"
     ],
     [
      "زخمِ تیغِ ناز",
      "ناز کی تلوار کا زخم"
     ],
     [
      "جیبِ خیال",
      "خیال کا گریبان"
     ],
     [
      "چاک",
      "پھٹا"
     ]
    ]
   }
  },
  {
   "en": "From the surge of madness nothing comes into view, Asad; the whole desert, to our eye, is but a single fistful of dust. His frenzy is so vast that the entire wilderness shrinks, in his sight, to one handful of dust. The closing verse.",
   "hi": "जोश-ए-जुनूँ (दीवानगी के उबाल) से कुछ नज़र नहीं आता, असद; सहरा (रेगिस्तान) हमारी आँख में यक-मुश्त-ए-ख़ाक (एक मुट्ठी ख़ाक) है। जुनून का ऐसा जोश कि कुछ दिखता ही नहीं; सारा सहरा हमारी नज़र में बस एक मुट्ठी धूल। मक़ता।",
   "ur": "جوشِ جنوں (دیوانگی کے ابال) سے کچھ نظر نہیں آتا، اسد؛ صحرا (ریگستان) ہماری آنکھ میں یک مشتِ خاک (ایک مٹھی خاک) ہے۔ جنون کا ایسا جوش کہ کچھ دکھتا ہی نہیں؛ سارا صحرا ہماری نظر میں بس ایک مٹھی دھول۔ مقطع۔",
   "words": {
    "en": [
     [
      "josh-e-junun",
      "the surge of madness"
     ],
     [
      "sahra",
      "a desert, wilderness"
     ],
     [
      "yak-musht-e-khak",
      "a single fistful of dust"
     ]
    ],
    "hi": [
     [
      "जोश-ए-जुनूँ",
      "दीवानगी का उबाल"
     ],
     [
      "सहरा",
      "रेगिस्तान"
     ],
     [
      "यक-मुश्त-ए-ख़ाक",
      "एक मुट्ठी ख़ाक"
     ]
    ],
    "ur": [
     [
      "جوشِ جنوں",
      "دیوانگی کا ابال"
     ],
     [
      "صحرا",
      "ریگستان"
     ],
     [
      "یک مشتِ خاک",
      "ایک مٹھی خاک"
     ]
    ]
   }
  }
 ],
 "23": [
  {
   "en": "Finding myself in a garden, this heart-palpitation frightens me; the shadow of the rose-branch looks to me like a viper. His anxious, fluttering heart turns even a garden to terror — the rose-bough's shadow seems a snake. The opening verse.",
   "hi": "बाग़ पाकर ख़फ़क़ानी (दिल की धड़कन/घबराहट) मुझे यूँ डराती है; कि साया-ए-शाख़-ए-गुल (गुल की टहनी का साया) मुझे अफ़'ई (साँप) नज़र आता है। घबराया दिल बाग़ में भी दहशत भरे — गुल की शाख़ का साया साँप-सा दिखे। मतला।",
   "ur": "باغ پا کر خفقانی (دل کی دھڑکن/گھبراہٹ) مجھے یوں ڈراتی ہے؛ کہ سایۂ شاخِ گل (گل کی ٹہنی کا سایہ) مجھے افعی (سانپ) نظر آتا ہے۔ گھبرایا دل باغ میں بھی دہشت بھرے — گل کی شاخ کا سایہ سانپ سا دکھے۔ مطلع۔",
   "words": {
    "en": [
     [
      "khafaqani",
      "palpitation, anxious fluttering of the heart"
     ],
     [
      "saya-e-shakh-e-gul",
      "the shadow of the rose-branch"
     ],
     [
      "af'i",
      "a viper, a snake"
     ]
    ],
    "hi": [
     [
      "ख़फ़क़ानी",
      "दिल की धड़कन, घबराहट"
     ],
     [
      "साया-ए-शाख़-ए-गुल",
      "गुल की टहनी का साया"
     ],
     [
      "अफ़'ई",
      "साँप, नाग"
     ]
    ],
    "ur": [
     [
      "خفقانی",
      "دل کی دھڑکن، گھبراہٹ"
     ],
     [
      "سایۂ شاخِ گل",
      "گل کی ٹہنی کا سایہ"
     ],
     [
      "افعی",
      "سانپ، ناگ"
     ]
    ]
   }
  },
  {
   "en": "The water-marks of the sword I know through a different kind of eye; I am that herb which poison-water grows. He reads the blade's temper with an uncanny inner sight — being himself a plant nourished on venom. A recondite verse.",
   "hi": "जौहर-ए-तेग़ (तलवार की आब-दार लकीरें) मुझे ब-सर-चश्म-ए-दीगर (किसी और ही आँख से) मालूम हैं; मैं वो सब्ज़ा हूँ जिसे ज़हराब (ज़हरीला पानी) उगाता है। तलवार की धार को मैं किसी निराली नज़र से पहचानूँ — ख़ुद वो घास हूँ जिसे ज़हर सींचता है। पेचीदा शेर।",
   "ur": "جوہرِ تیغ (تلوار کی آب دار لکیریں) مجھے بہ سر چشمِ دیگر (کسی اور ہی آنکھ سے) معلوم ہیں؛ میں وہ سبزہ ہوں جسے زہراب (زہریلا پانی) اگاتا ہے۔ تلوار کی دھار کو میں کسی نرالی نظر سے پہچانوں — خود وہ گھاس ہوں جسے زہر سینچتا ہے۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "jauhar-e-tegh",
      "the temper-lines of the sword blade"
     ],
     [
      "ba-sar-chashm-e-digar",
      "through another kind of eye/vision"
     ],
     [
      "sabza",
      "greenery, herb"
     ],
     [
      "zahrab",
      "poisoned water"
     ]
    ],
    "hi": [
     [
      "जौहर-ए-तेग़",
      "तलवार की लकीरें"
     ],
     [
      "ब-सर-चश्म-ए-दीगर",
      "किसी और आँख से"
     ],
     [
      "सब्ज़ा",
      "घास, हरियाली"
     ],
     [
      "ज़हराब",
      "ज़हरीला पानी"
     ]
    ],
    "ur": [
     [
      "جوہرِ تیغ",
      "تلوار کی لکیریں"
     ],
     [
      "بہ سر چشمِ دیگر",
      "کسی اور آنکھ سے"
     ],
     [
      "سبزہ",
      "گھاس، ہریالی"
     ],
     [
      "زہراب",
      "زہریلا پانی"
     ]
    ]
   }
  },
  {
   "en": "My very desire is rapt in the spectacle of the heart's shattering; someone is leading me into a hall of mirrors. His longing is absorbed in watching his own heart break — as though guided through a mirrored hall where the breakage repeats on every wall.",
   "hi": "मुद्द'आ (मेरी चाह) महव-ए-तमाशा-ए-शिकस्त-ए-दिल (दिल टूटने के तमाशे में गुम) है; कोई मुझे आइना-ख़ाना (शीशमहल) में लिए जाता है। मेरी ख़्वाहिश ही दिल के टूटने का तमाशा देखने में डूबी — गोया कोई मुझे शीशमहल में ले चले, जहाँ हर तरफ़ वही शिकस्त।",
   "ur": "مدعا (میری چاہ) محوِ تماشائے شکستِ دل (دل ٹوٹنے کے تماشے میں گم) ہے؛ کوئی مجھے آئینہ خانہ (شیش محل) میں لیے جاتا ہے۔ میری خواہش ہی دل کے ٹوٹنے کا تماشا دیکھنے میں ڈوبی — گویا کوئی مجھے شیش محل میں لے چلے، جہاں ہر طرف وہی شکست۔",
   "words": {
    "en": [
     [
      "mudda'a",
      "aim, desire"
     ],
     [
      "mahv",
      "absorbed, lost"
     ],
     [
      "tamasha-e-shikast-e-dil",
      "the spectacle of the heart's shattering"
     ],
     [
      "aaina-khana",
      "a hall of mirrors"
     ]
    ],
    "hi": [
     [
      "मुद्द'आ",
      "चाह, मक़सद"
     ],
     [
      "महव",
      "गुम, डूबा"
     ],
     [
      "तमाशा-ए-शिकस्त-ए-दिल",
      "दिल टूटने का तमाशा"
     ],
     [
      "आइना-ख़ाना",
      "शीशमहल"
     ]
    ],
    "ur": [
     [
      "مدعا",
      "چاہ، مقصد"
     ],
     [
      "محو",
      "گم، ڈوبا"
     ],
     [
      "تماشائے شکستِ دل",
      "دل ٹوٹنے کا تماشا"
     ],
     [
      "آئینہ خانہ",
      "شیش محل"
     ]
    ]
   }
  },
  {
   "en": "The lament is the wealth of a whole world, and the world a fistful of dust; the sky looks to me like the egg of a turtle-dove. His one lament outweighs a world, yet the world is mere dust — and the vast heaven seems small as a ring-dove's egg. (The qumri is poetry's eternal mourner.)",
   "hi": "नाला (फ़रियाद) एक पूरे आलम का सरमाया (पूँजी) है और आलम कफ़-ए-ख़ाक (मुट्ठी भर धूल); आसमाँ मुझे बैज़ा-ए-क़ुमरी (क़ुमरी का अंडा) नज़र आता है। मेरी एक आह पूरी दुनिया पर भारी, पर दुनिया बस धूल; और विशाल आसमान क़ुमरी के अंडे-सा छोटा। (क़ुमरी: शायरी की हमेशा नौहागर फ़ाख़्ता।)",
   "ur": "نالہ (فریاد) ایک پورے عالم کا سرمایہ (پونجی) ہے اور عالم کفِ خاک (مٹھی بھر دھول)؛ آسماں مجھے بیضۂ قمری (قمری کا انڈا) نظر آتا ہے۔ میری ایک آہ پوری دنیا پر بھاری، پر دنیا بس دھول؛ اور وسیع آسمان قمری کے انڈے سا چھوٹا۔ (قمری: شاعری کی ہمیشہ نوحہ گر فاختہ۔)",
   "words": {
    "en": [
     [
      "nala",
      "a lament"
     ],
     [
      "sarmaya-e-yak-alam",
      "the capital of an entire world"
     ],
     [
      "kaf-e-khak",
      "a fistful of dust"
     ],
     [
      "baiza-e-qumri",
      "the egg of a turtle-dove"
     ]
    ],
    "hi": [
     [
      "नाला",
      "फ़रियाद"
     ],
     [
      "सरमाया-ए-यक-आलम",
      "एक आलम की पूँजी"
     ],
     [
      "कफ़-ए-ख़ाक",
      "मुट्ठी भर धूल"
     ],
     [
      "बैज़ा-ए-क़ुमरी",
      "क़ुमरी का अंडा"
     ]
    ],
    "ur": [
     [
      "نالہ",
      "فریاد"
     ],
     [
      "سرمایۂ یک عالم",
      "ایک عالم کی پونجی"
     ],
     [
      "کفِ خاک",
      "مٹھی بھر دھول"
     ],
     [
      "بیضۂ قمری",
      "قمری کا انڈا"
     ]
    ]
   }
  },
  {
   "en": "In life they used to have me thrown out of the gathering; let me see now, once I'm dead — who lifts me up? A bitter pun: she had him ejected from her assembly while he lived; now dead, he wonders who will raise his bier.",
   "hi": "ज़िंदगी में तो वो मुझे महफ़िल से उठा देते थे; अब देखूँ, मर गए पर मुझे कौन उठाता है। कड़वा मा'नी-खेल: जीते-जी महफ़िल से निकलवाया; अब मरने पर देखूँ कौन मेरा जनाज़ा उठाता है।",
   "ur": "زندگی میں تو وہ مجھے محفل سے اٹھا دیتے تھے؛ اب دیکھوں، مر گئے پر مجھے کون اٹھاتا ہے۔ کڑوا معنی کھیل: جیتے جی محفل سے نکلوایا؛ اب مرنے پر دیکھوں کون میرا جنازہ اٹھاتا ہے۔",
   "words": {
    "en": [
     [
      "mahfil se utha dena",
      "to have someone removed from the assembly"
     ],
     [
      "uthana",
      "to lift/raise (pun: to carry the bier)"
     ]
    ],
    "hi": [
     [
      "महफ़िल से उठा देना",
      "महफ़िल से निकाल देना"
     ],
     [
      "उठाना",
      "उठाना (जनाज़ा उठाने का भी मा'नी)"
     ]
    ],
    "ur": [
     [
      "محفل سے اٹھا دینا",
      "محفل سے نکال دینا"
     ],
     [
      "اٹھانا",
      "اٹھانا (جنازہ اٹھانے کا بھی معنی)"
     ]
    ]
   }
  },
  {
   "en": "Without you, the garden frightens me with the narcissus; if I wish to stroll it, it shows me the eye (threatens me). The narcissus is likened to an eye, so the garden 'glares' at him and warns him off. A variant opening verse.",
   "hi": "बाग़ तुझ बिन गुल-ए-नर्गिस (नर्गिस के फूल) से मुझे डराता है; सैर-ए-चमन चाहूँ तो आँख दिखाता है (धमकाता है)। नर्गिस आँख-सी, सो बाग़ मुझ पर घूरे और टहलने से रोके। (बदला हुआ मतला।)",
   "ur": "باغ تجھ بن گلِ نرگس (نرگس کے پھول) سے مجھے ڈراتا ہے؛ سیرِ چمن چاہوں تو آنکھ دکھاتا ہے (دھمکاتا ہے)۔ نرگس آنکھ سی، سو باغ مجھ پر گھورے اور ٹہلنے سے روکے۔ (بدلا ہوا مطلع۔)",
   "words": {
    "en": [
     [
      "gul-e-nargis",
      "the narcissus flower (likened to an eye)"
     ],
     [
      "sair-e-chaman",
      "a stroll in the garden"
     ],
     [
      "aankh dikhana",
      "to glare, to threaten"
     ]
    ],
    "hi": [
     [
      "गुल-ए-नर्गिस",
      "नर्गिस का फूल (आँख-सा)"
     ],
     [
      "सैर-ए-चमन",
      "बाग़ की सैर"
     ],
     [
      "आँख दिखाना",
      "घूरना, धमकाना"
     ]
    ],
    "ur": [
     [
      "گلِ نرگس",
      "نرگس کا پھول (آنکھ سا)"
     ],
     [
      "سیرِ چمن",
      "باغ کی سیر"
     ],
     [
      "آنکھ دکھانا",
      "گھورنا، دھمکانا"
     ]
    ]
   }
  },
  {
   "en": "Of what garden-envying beauty is this clamour of reflection, O Lord? The mirror looks to me like the egg of a nightingale. Whose garden-rivalling splendour so stirs the mirror's image that it seems an egg about to hatch song and beauty? A recondite verse.",
   "hi": "या रब, ये शोर-ए-तिम्साल (अक्स का हंगामा) किस रश्क-ए-चमन (चमन को रश्क दिलाने वाले हुस्न) का है? आइना मुझे बैज़ा-ए-बुलबुल (बुलबुल का अंडा) नज़र आता है। किसके चमन-रश्क हुस्न से आईने का अक्स यूँ मचले कि आईना गोया बुलबुल का अंडा — नग़्मा फूटने को। पेचीदा शेर।",
   "ur": "یا رب، یہ شورِ تمثال (عکس کا ہنگامہ) کس رشکِ چمن (چمن کو رشک دلانے والے حسن) کا ہے؟ آئینہ مجھے بیضۂ بلبل (بلبل کا انڈا) نظر آتا ہے۔ کس کے چمن رشک حسن سے آئینے کا عکس یوں مچلے کہ آئینہ گویا بلبل کا انڈا — نغمہ پھوٹنے کو۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "shor-e-timsal",
      "the clamour of the reflected image"
     ],
     [
      "rashk-e-chaman",
      "that which makes the garden envious"
     ],
     [
      "baiza-e-bulbul",
      "the egg of a nightingale"
     ]
    ],
    "hi": [
     [
      "शोर-ए-तिम्साल",
      "अक्स का हंगामा"
     ],
     [
      "रश्क-ए-चमन",
      "चमन को रश्क दिलाने वाला"
     ],
     [
      "बैज़ा-ए-बुलबुल",
      "बुलबुल का अंडा"
     ]
    ],
    "ur": [
     [
      "شورِ تمثال",
      "عکس کا ہنگامہ"
     ],
     [
      "رشکِ چمن",
      "چمن کو رشک دلانے والا"
     ],
     [
      "بیضۂ بلبل",
      "بلبل کا انڈا"
     ]
    ]
   }
  },
  {
   "en": "I am the mirror-like astonishment that is the end-state of madness, like the candle; how greatly the scar of the liver keeps flaring me up as a flame. His frenzy has frozen into mirror-still wonder, yet the burning scar within keeps raising him like a candle-flame.",
   "hi": "मैं शम' की तरह हैरत-ए-आइना (आईने-सी हैरत) हूँ, जो जुनूँ का अंजाम है; दाग़-ए-जिगर (जिगर का दाग़) मुझे किस क़दर शो'ला (शोले-सा) उठाता है। दीवानगी जमकर आईने-सी हैरत बन गई; पर जिगर का जलता दाग़ मुझे शमा की लौ-सा उठाए रखे।",
   "ur": "میں شمع کی طرح حیرتِ آئینہ (آئینے سی حیرت) ہوں، جو جنوں کا انجام ہے؛ داغِ جگر (جگر کا داغ) مجھے کس قدر شعلہ (شعلے سا) اٹھاتا ہے۔ دیوانگی جم کر آئینے سی حیرت بن گئی؛ پر جگر کا جلتا داغ مجھے شمع کی لو سا اٹھائے رکھے۔",
   "words": {
    "en": [
     [
      "hairat-e-aaina",
      "mirror-like astonishment"
     ],
     [
      "anjam-e-junun",
      "the culmination of madness"
     ],
     [
      "dagh-e-jigar",
      "the scar of the liver"
     ],
     [
      "shola uthana",
      "to flare up as a flame"
     ]
    ],
    "hi": [
     [
      "हैरत-ए-आइना",
      "आईने-सी हैरत"
     ],
     [
      "अंजाम-ए-जुनूँ",
      "जुनून का अंजाम"
     ],
     [
      "दाग़-ए-जिगर",
      "जिगर का दाग़"
     ],
     [
      "शो'ला उठाना",
      "शोले-सा उठना"
     ]
    ],
    "ur": [
     [
      "حیرتِ آئینہ",
      "آئینے سی حیرت"
     ],
     [
      "انجامِ جنوں",
      "جنون کا انجام"
     ],
     [
      "داغِ جگر",
      "جگر کا داغ"
     ],
     [
      "شعلہ اٹھانا",
      "شعلے سا اٹھنا"
     ]
    ]
   }
  },
  {
   "en": "There is only I and everlasting astonishment — yet the relish of fancy keeps tormenting me with the magic of the coquettish glance. Left alone in endless stupor, his own delighting imagination still conjures and torments him with the spell of her playful look.",
   "hi": "मैं हूँ और हैरत-ए-जावेद (हमेशा की हैरत), मगर ज़ौक़-ए-ख़याल (ख़याल का चाव) मुझे ब-फ़ुसून-ए-निगह-ए-नाज़ (नाज़ की निगाह के जादू से) सताता है। बस मैं और अबदी हैरत; पर मेरा लुत्फ़-ए-तसव्वुर ही उसकी शोख़ निगाह का जादू जगाकर सताए।",
   "ur": "میں ہوں اور حیرتِ جاوید (ہمیشہ کی حیرت)، مگر ذوقِ خیال (خیال کا چاؤ) مجھے بہ فسونِ نگہِ ناز (ناز کی نگاہ کے جادو سے) ستاتا ہے۔ بس میں اور ابدی حیرت؛ پر میرا لطفِ تصور ہی اس کی شوخ نگاہ کا جادو جگا کر ستائے۔",
   "words": {
    "en": [
     [
      "hairat-e-javed",
      "eternal astonishment"
     ],
     [
      "zauq-e-khayal",
      "the relish of imagination"
     ],
     [
      "fusun-e-nigah-e-naz",
      "the magic of the coquettish glance"
     ]
    ],
    "hi": [
     [
      "हैरत-ए-जावेद",
      "हमेशा की हैरत"
     ],
     [
      "ज़ौक़-ए-ख़याल",
      "ख़याल का चाव"
     ],
     [
      "फ़ुसून-ए-निगह-ए-नाज़",
      "नाज़ की निगाह का जादू"
     ]
    ],
    "ur": [
     [
      "حیرتِ جاوید",
      "ہمیشہ کی حیرت"
     ],
     [
      "ذوقِ خیال",
      "خیال کا چاؤ"
     ],
     [
      "فسونِ نگہِ ناز",
      "ناز کی نگاہ کا جادو"
     ]
    ]
   }
  },
  {
   "en": "The astonishment of poetic thought is my means of safety, Asad; it seats me, knees drawn up, behind the mirror. The wonder that poetry brings keeps him whole, holding him in the rapt, mirror-polisher's posture of contemplation. The closing verse.",
   "hi": "हैरत-ए-फ़िक्र-ए-सुख़न (शेर की सोच की हैरत) ही साज़-ए-सलामत (सलामती का सामान) है, असद; दिल मुझे पस-ए-ज़ानू-ए-आईना (आईने के घुटनों के पीछे) बिठाता है। शायरी की हैरत ही मुझे सलामत रखे; दिल मुझे आईना-गर के ग़ौर वाले अंदाज़ में, घुटने मोड़े, बिठा देता है। मक़ता।",
   "ur": "حیرتِ فکرِ سخن (شعر کی سوچ کی حیرت) ہی سازِ سلامت (سلامتی کا سامان) ہے، اسد؛ دل مجھے پسِ زانوئے آئینہ (آئینے کے گھٹنوں کے پیچھے) بٹھاتا ہے۔ شاعری کی حیرت ہی مجھے سلامت رکھے؛ دل مجھے آئینہ گر کے غور والے انداز میں، گھٹنے موڑے، بٹھا دیتا ہے۔ مقطع۔",
   "words": {
    "en": [
     [
      "hairat-e-fikr-e-sukhan",
      "the astonishment of poetic thought"
     ],
     [
      "saz-e-salamat",
      "the means of safety/well-being"
     ],
     [
      "pas-e-zanu-e-aaina",
      "behind the drawn-up knee of the mirror (a posture of rapt contemplation)"
     ]
    ],
    "hi": [
     [
      "हैरत-ए-फ़िक्र-ए-सुख़न",
      "शेर की सोच की हैरत"
     ],
     [
      "साज़-ए-सलामत",
      "सलामती का सामान"
     ],
     [
      "पस-ए-ज़ानू-ए-आईना",
      "आईने के घुटनों के पीछे (ग़ौर की हालत)"
     ]
    ],
    "ur": [
     [
      "حیرتِ فکرِ سخن",
      "شعر کی سوچ کی حیرت"
     ],
     [
      "سازِ سلامت",
      "سلامتی کا سامان"
     ],
     [
      "پسِ زانوئے آئینہ",
      "آئینے کے گھٹنوں کے پیچھے (غور کی حالت)"
     ]
    ]
   }
  }
 ],
 "24": [
  {
   "en": "Why should the idols' eyes not be lost in studied indifference — why not? Meaning: that languid patient is under orders to abstain from the spectacle. A pun: the beloved's 'sick' (languorous) eye must, like any patient, abstain — here, from looking. The opening verse.",
   "hi": "चश्म-ए-बुताँ (हसीनों की आँख) महव-ए-तग़ाफ़ुल (बे-इल्तिफ़ाती में गुम) क्यूँ न हो, क्यूँ न हो; या'नी उस बीमार (ख़ुमार-आलूदा आँख) को नज़्ज़ारे (देखने) से परहेज़ है। हसीनों की ख़ुमार-भरी आँख बे-रुख़ी में डूबी क्यूँ न हो — बीमार को तो परहेज़ लाज़िम, सो वो देखने से परहेज़ करे। (बीमार/परहेज़ पर मा'नी-खेल।) मतला।",
   "ur": "چشمِ بتاں (حسینوں کی آنکھ) محوِ تغافل (بے التفاتی میں گم) کیوں نہ ہو، کیوں نہ ہو؛ یعنی اس بیمار (خمار آلودہ آنکھ) کو نظارے (دیکھنے) سے پرہیز ہے۔ حسینوں کی خمار بھری آنکھ بے رخی میں ڈوبی کیوں نہ ہو — بیمار کو تو پرہیز لازم، سو وہ دیکھنے سے پرہیز کرے۔ (بیمار/پرہیز پر معنی کھیل۔) مطلع۔",
   "words": {
    "en": [
     [
      "chashm-e-butaN",
      "the eyes of the idols (beauties)"
     ],
     [
      "mahv-e-taghaful",
      "lost in studied indifference"
     ],
     [
      "bimar",
      "the sick/languid one (the languorous eye)"
     ],
     [
      "parhez",
      "abstinence (as a patient's)"
     ]
    ],
    "hi": [
     [
      "चश्म-ए-बुताँ",
      "हसीनों की आँख"
     ],
     [
      "महव-ए-तग़ाफ़ुल",
      "बे-इल्तिफ़ाती में गुम"
     ],
     [
      "बीमार",
      "ख़ुमार-भरी आँख"
     ],
     [
      "परहेज़",
      "परहेज़ (बीमार का)"
     ]
    ],
    "ur": [
     [
      "چشمِ بتاں",
      "حسینوں کی آنکھ"
     ],
     [
      "محوِ تغافل",
      "بے التفاتی میں گم"
     ],
     [
      "بیمار",
      "خمار بھری آنکھ"
     ],
     [
      "پرہیز",
      "پرہیز (بیمار کا)"
     ]
    ]
   }
  },
  {
   "en": "Even as I die, the longing to keep gazing at her will be left unfulfilled; alas the failure — that infidel's dagger is too sharp. Her blade kills him so swiftly that he dies before he can look his fill.",
   "hi": "मरते मरते भी देखने की आरज़ू रह जाएगी; वाए नाकामी — कि उस काफ़िर (महबूब) का ख़ंजर (बहुत) तेज़ है। उसका ख़ंजर इतना तेज़ कि मैं भर-नज़र देखे बिना ही मर जाऊँ — हाय नामुरादी।",
   "ur": "مرتے مرتے بھی دیکھنے کی آرزو رہ جائے گی؛ وائے ناکامی — کہ اس کافر (محبوب) کا خنجر (بہت) تیز ہے۔ اس کا خنجر اتنا تیز کہ میں بھر نظر دیکھے بنا ہی مر جاؤں — ہائے نامرادی۔",
   "words": {
    "en": [
     [
      "marte marte",
      "even while dying"
     ],
     [
      "vae nakami",
      "alas, the failure"
     ],
     [
      "kafir",
      "the infidel (the beloved)"
     ],
     [
      "khanjar tez",
      "a sharp dagger"
     ]
    ],
    "hi": [
     [
      "मरते मरते",
      "दम तोड़ते हुए"
     ],
     [
      "वाए नाकामी",
      "हाय नामुरादी"
     ],
     [
      "काफ़िर",
      "महबूब"
     ],
     [
      "ख़ंजर तेज़",
      "तेज़ ख़ंजर"
     ]
    ],
    "ur": [
     [
      "مرتے مرتے",
      "دم توڑتے ہوئے"
     ],
     [
      "وائے ناکامی",
      "ہائے نامرادی"
     ],
     [
      "کافر",
      "محبوب"
     ],
     [
      "خنجر تیز",
      "تیز خنجر"
     ]
    ]
   }
  },
  {
   "en": "Seeing the cheek of the rose, the beloved's face came to mind, Asad; the surge of the spring season rouses longing. Spring's ferment stirs yearning: the rose's cheek recalls the beloved's face.",
   "hi": "आरिज़-ए-गुल (गुल का रुख़सार) देखकर रू-ए-यार (महबूब का चेहरा) याद आया, असद; जोशिश-ए-फ़स्ल-ए-बहारी (बहार के मौसम का जोश) इश्तियाक़-अंगेज़ (शौक़ भड़काने वाला) है। गुल का गाल देखा तो महबूब का चेहरा याद आ गया; बहार का जोश आरज़ू जगा देता है।",
   "ur": "عارضِ گل (گل کا رخسار) دیکھ کر روئے یار (محبوب کا چہرہ) یاد آیا، اسد؛ جوشِشِ فصلِ بہاری (بہار کے موسم کا جوش) اشتیاق انگیز (شوق بھڑکانے والا) ہے۔ گل کا گال دیکھا تو محبوب کا چہرہ یاد آ گیا؛ بہار کا جوش آرزو جگا دیتا ہے۔",
   "words": {
    "en": [
     [
      "aariz-e-gul",
      "the cheek of the rose"
     ],
     [
      "ru-e-yar",
      "the beloved's face"
     ],
     [
      "joshish-e-fasl-e-bahari",
      "the surge of the spring season"
     ],
     [
      "ishtiyaq-angez",
      "longing-provoking"
     ]
    ],
    "hi": [
     [
      "आरिज़-ए-गुल",
      "गुल का रुख़सार"
     ],
     [
      "रू-ए-यार",
      "महबूब का चेहरा"
     ],
     [
      "जोशिश-ए-फ़स्ल-ए-बहारी",
      "बहार का जोश"
     ],
     [
      "इश्तियाक़-अंगेज़",
      "शौक़ भड़काने वाला"
     ]
    ],
    "ur": [
     [
      "عارضِ گل",
      "گل کا رخسار"
     ],
     [
      "روئے یار",
      "محبوب کا چہرہ"
     ],
     [
      "جوشِشِ فصلِ بہاری",
      "بہار کا جوش"
     ],
     [
      "اشتیاق انگیز",
      "شوق بھڑکانے والا"
     ]
    ]
   }
  },
  {
   "en": "The heart is, head to foot, made over to the madness of the piercing glance; this ground, like a reed-bed, keenly sprouts arrows. His whole being is given to craving her sharp looks — and the very earth bristles with shafts, every reed an arrow. The title verse.",
   "hi": "दिल सरापा (सर से पाँव तक) वक़्फ़-ए-सौदा-ए-निगाह-ए-तेज़ (तेज़ निगाह के जुनून को वक़्फ़) है; ये ज़मीं मिस्ल-ए-नीस्ताँ (नरकट के झुरमुट की तरह) सख़्त नावक-ख़ेज़ (तेज़ी से तीर उगाने वाली) है। दिल पूरा उसकी तेज़ निगाह की चाह को समर्पित; और ये ज़मीन नरकट-सी, हर नल एक तीर। उन्वानी शेर।",
   "ur": "دل سراپا (سر سے پاؤں تک) وقفِ سودائے نگاہِ تیز (تیز نگاہ کے جنون کو وقف) ہے؛ یہ زمیں مثلِ نیستاں (نرکٹ کے جھرمٹ کی طرح) سخت ناوک خیز (تیزی سے تیر اگانے والی) ہے۔ دل پورا اس کی تیز نگاہ کی چاہ کو وقف؛ اور یہ زمین نرکٹ سی، ہر نل ایک تیر۔ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "sarapa",
      "from head to foot, entirely"
     ],
     [
      "waqf",
      "dedicated, made over"
     ],
     [
      "sauda-e-nigah-e-tez",
      "the madness of the piercing glance"
     ],
     [
      "misl-e-nistaN",
      "like a reed-bed"
     ],
     [
      "nawak-khez",
      "arrow-sprouting"
     ]
    ],
    "hi": [
     [
      "सरापा",
      "सर से पाँव तक"
     ],
     [
      "वक़्फ़",
      "समर्पित"
     ],
     [
      "सौदा-ए-निगाह-ए-तेज़",
      "तेज़ निगाह का जुनून"
     ],
     [
      "मिस्ल-ए-नीस्ताँ",
      "नरकट के झुरमुट-सा"
     ],
     [
      "नावक-ख़ेज़",
      "तीर उगाने वाली"
     ]
    ],
    "ur": [
     [
      "سراپا",
      "سر سے پاؤں تک"
     ],
     [
      "وقف",
      "وقف، نذر"
     ],
     [
      "سودائے نگاہِ تیز",
      "تیز نگاہ کا جنون"
     ],
     [
      "مثلِ نیستاں",
      "نرکٹ کے جھرمٹ سا"
     ],
     [
      "ناوک خیز",
      "تیر اگانے والی"
     ]
    ]
   }
  },
  {
   "en": "What on earth could Farhad's hand and arm achieve? Mount Bisitun was but the heavy dream of Khusrau Parvez. A sardonic deflation of the great lover Farhad: his superhuman carving of the mountain was futile — the whole peak was merely a fantasy in his rival-king's slumber.",
   "hi": "फ़रहाद के दस्त-ओ-बाज़ू (हाथ-बाज़ू, मेहनत) से क्या ख़ाक हो सके? बेसितूँ (वो पहाड़) ख़ुसरव-ए-परवेज़ का ख़्वाब-ए-गिरान (भारी ख़्वाब) है। फ़रहाद की पहाड़-तराशी बे-सूद रही — सारा बेसितूँ तो बस उसके रक़ीब बादशाह ख़ुसरव की गहरी नींद का ख़्वाब था।",
   "ur": "فرہاد کے دست و بازو (ہاتھ بازو، محنت) سے کیا خاک ہو سکے؟ بے ستوں (وہ پہاڑ) خسروِ پرویز کا خوابِ گراں (بھاری خواب) ہے۔ فرہاد کی پہاڑ تراشی بے سود رہی — سارا بے ستوں تو بس اس کے رقیب بادشاہ خسرو کی گہری نیند کا خواب تھا۔",
   "words": {
    "en": [
     [
      "khak",
      "dust (idiom: nothing at all)"
     ],
     [
      "dast-o-bazu-e-Farhad",
      "Farhad's hand and arm (his labour)"
     ],
     [
      "Bisitun",
      "the mountain Farhad carved for Shirin"
     ],
     [
      "khwab-e-giran",
      "a heavy, deep dream"
     ],
     [
      "Khusrav-e-Parvez",
      "King Khusrau, Farhad's rival for Shirin"
     ]
    ],
    "hi": [
     [
      "ख़ाक",
      "धूल (मुहावरा: कुछ नहीं)"
     ],
     [
      "दस्त-ओ-बाज़ू-ए-फ़रहाद",
      "फ़रहाद का हाथ-बाज़ू"
     ],
     [
      "बेसितूँ",
      "फ़रहाद का तराशा पहाड़"
     ],
     [
      "ख़्वाब-ए-गिरान",
      "भारी, गहरी नींद"
     ],
     [
      "ख़ुसरव-ए-परवेज़",
      "ख़ुसरौ बादशाह (फ़रहाद का रक़ीब)"
     ]
    ],
    "ur": [
     [
      "خاک",
      "دھول (محاورہ: کچھ نہیں)"
     ],
     [
      "دست و بازوئے فرہاد",
      "فرہاد کا ہاتھ بازو"
     ],
     [
      "بے ستوں",
      "فرہاد کا تراشا پہاڑ"
     ],
     [
      "خوابِ گراں",
      "بھاری، گہری نیند"
     ],
     [
      "خسروِ پرویز",
      "خسرو بادشاہ (فرہاد کا رقیب)"
     ]
    ]
   }
  },
  {
   "en": "I have taken so many glance-arrows from those cruelty-practising ones that the almond-screen of my eye is a sieve sifting longing. So riddled by the beloveds' darting looks that his almond-shaped eye is now a perforated sieve, straining his desire through its holes.",
   "hi": "उन सितम-केशों (ज़ुल्म के आदी हसीनों) के तीर-ए-निगाह (निगाह के तीर) ज़ि-बस (इस क़दर) खाए हैं कि पर्दा-ए-बादाम (बादामी आँख का पर्दा) एक ग़िर्बाल-ए-हसरत-बेज़ (हसरत छानने वाली छलनी) है। उन ज़ालिमों की निगाहों के तीर इतने खाए कि बादामी आँख छलनी — हसरत छानती।",
   "ur": "ان ستم کیشوں (ظلم کے عادی حسینوں) کے تیرِ نگاہ (نگاہ کے تیر) زِ بس (اس قدر) کھائے ہیں کہ پردۂ بادام (بادامی آنکھ کا پردہ) ایک غربالِ حسرت بیز (حسرت چھاننے والی چھلنی) ہے۔ ان ظالموں کی نگاہوں کے تیر اتنے کھائے کہ بادامی آنکھ چھلنی — حسرت چھانتی۔",
   "words": {
    "en": [
     [
      "sitam-kesh",
      "those habituated to cruelty"
     ],
     [
      "zi-bas",
      "so very much"
     ],
     [
      "tir-e-nigah",
      "the arrow of the glance"
     ],
     [
      "parda-e-badam",
      "the almond-screen (the almond-shaped eye)"
     ],
     [
      "ghirbal-e-hasrat-bez",
      "a sieve that sifts longing"
     ]
    ],
    "hi": [
     [
      "सितम-केश",
      "ज़ुल्म के आदी"
     ],
     [
      "ज़ि-बस",
      "इस क़दर"
     ],
     [
      "तीर-ए-निगाह",
      "निगाह का तीर"
     ],
     [
      "पर्दा-ए-बादाम",
      "बादामी आँख का पर्दा"
     ],
     [
      "ग़िर्बाल-ए-हसरत-बेज़",
      "हसरत छानती छलनी"
     ]
    ],
    "ur": [
     [
      "ستم کیش",
      "ظلم کے عادی"
     ],
     [
      "زِ بس",
      "اس قدر"
     ],
     [
      "تیرِ نگاہ",
      "نگاہ کا تیر"
     ],
     [
      "پردۂ بادام",
      "بادامی آنکھ کا پردہ"
     ],
     [
      "غربالِ حسرت بیز",
      "حسرت چھانتی چھلنی"
     ]
    ]
   }
  },
  {
   "en": "The road drips blood like the opened vein of the melancholy-mad; the greenery of love's desert is a blood-shedding lancet. On love's path everything bleeds: the way itself like a bled vein, and the fresh grass a blade that cuts.",
   "hi": "जादा (रास्ता) ख़ूँ-चकाँ (ख़ून टपकाता) है, मानिंद-ए-रग-ए-सौदाइयाँ (सौदाइयों की फ़स्द-खुली रग की तरह); सब्ज़ा-ए-सहरा-ए-उल्फ़त (इश्क़ के सहरा की हरियाली) नश्तर-ए-ख़ूँ-रेज़ (ख़ून बहाने वाला नश्तर) है। इश्क़ की राह पर हर शय लहूलुहान — रास्ता फ़स्द-खुली रग-सा, और ताज़ा घास एक काटता नश्तर।",
   "ur": "جادہ (راستہ) خوں چکاں (خون ٹپکاتا) ہے، مانندِ رگِ سوداایاں (سوداایوں کی فصد کھلی رگ کی طرح)؛ سبزۂ صحرائے الفت (عشق کے صحرا کی ہریالی) نشترِ خوں ریز (خون بہانے والا نشتر) ہے۔ عشق کی راہ پر ہر شے لہولہان — راستہ فصد کھلی رگ سا، اور تازہ گھاس ایک کاٹتا نشتر۔",
   "words": {
    "en": [
     [
      "khun-chakaN",
      "blood-dripping"
     ],
     [
      "jada",
      "the road"
     ],
     [
      "rag-e-saudaiyaN",
      "the (bled) vein of the melancholy-mad"
     ],
     [
      "sabza-e-sahra-e-ulfat",
      "the greenery of love's desert"
     ],
     [
      "nashtar-e-khun-rez",
      "a blood-shedding lancet"
     ]
    ],
    "hi": [
     [
      "ख़ूँ-चकाँ",
      "ख़ून टपकाता"
     ],
     [
      "जादा",
      "रास्ता"
     ],
     [
      "रग-ए-सौदाइयाँ",
      "सौदाइयों की फ़स्द-खुली रग"
     ],
     [
      "सब्ज़ा-ए-सहरा-ए-उल्फ़त",
      "इश्क़ के सहरा की हरियाली"
     ],
     [
      "नश्तर-ए-ख़ूँ-रेज़",
      "ख़ून बहाने वाला नश्तर"
     ]
    ],
    "ur": [
     [
      "خوں چکاں",
      "خون ٹپکاتا"
     ],
     [
      "جادہ",
      "راستہ"
     ],
     [
      "رگِ سوداایاں",
      "سوداایوں کی فصد کھلی رگ"
     ],
     [
      "سبزۂ صحرائے الفت",
      "عشق کے صحرا کی ہریالی"
     ],
     [
      "نشترِ خوں ریز",
      "خون بہانے والا نشتر"
     ]
    ]
   }
  },
  {
   "en": "Swift-footed spring rides upon the rose-hued steed of fragrance; one fading of the rose's colour is a hundred thrusts of the spur. Fleeting spring gallops on the rose-coloured horse of scent, and every time a rose loses its colour it is as if a hundred spurs drive it faster away. The closing verse, on transience.",
   "hi": "बहार-ए-तेज़-रौ (तेज़-रफ़्तार बहार) गुलगून-ए-निकहत (ख़ुश्बू के गुलाबी घोड़े) पर सवार है; यक शिकस्त-ए-रंग-ए-गुल (गुल का रंग उड़ना) सद-जुम्बिश-ए-महमेज़ (सौ एड़ की ठोकर) है। तेज़ बहार ख़ुश्बू के गुलरंग घोड़े पर सवार; जब-जब गुल का रंग उड़े, गोया सौ एड़ उसे और तेज़ दौड़ाएँ। मक़ता — ज़वाल-ए-हस्ती पर।",
   "ur": "بہارِ تیز رو (تیز رفتار بہار) گلگونِ نکہت (خوشبو کے گلابی گھوڑے) پر سوار ہے؛ یک شکستِ رنگِ گل (گل کا رنگ اڑنا) صد جنبشِ محمیز (سو ایڑ کی ٹھوکر) ہے۔ تیز بہار خوشبو کے گل رنگ گھوڑے پر سوار؛ جب جب گل کا رنگ اڑے، گویا سو ایڑ اسے اور تیز دوڑائیں۔ مقطع — زوالِ ہستی پر۔",
   "words": {
    "en": [
     [
      "bahar-e-tez-rau",
      "swift-moving spring"
     ],
     [
      "gulgun-e-nikhat",
      "the rose-coloured steed of fragrance"
     ],
     [
      "savar",
      "mounted"
     ],
     [
      "shikast-e-rang-e-gul",
      "the fading of the rose's colour"
     ],
     [
      "sad-jumbish-e-mahmez",
      "a hundred thrusts of the spur"
     ]
    ],
    "hi": [
     [
      "बहार-ए-तेज़-रौ",
      "तेज़-रफ़्तार बहार"
     ],
     [
      "गुलगून-ए-निकहत",
      "ख़ुश्बू का गुलाबी घोड़ा"
     ],
     [
      "सवार",
      "सवार"
     ],
     [
      "शिकस्त-ए-रंग-ए-गुल",
      "गुल का रंग उड़ना"
     ],
     [
      "सद-जुम्बिश-ए-महमेज़",
      "सौ एड़ की ठोकर"
     ]
    ],
    "ur": [
     [
      "بہارِ تیز رو",
      "تیز رفتار بہار"
     ],
     [
      "گلگونِ نکہت",
      "خوشبو کا گلابی گھوڑا"
     ],
     [
      "سوار",
      "سوار"
     ],
     [
      "شکستِ رنگِ گل",
      "گل کا رنگ اڑنا"
     ],
     [
      "صد جنبشِ محمیز",
      "سو ایڑ کی ٹھوکر"
     ]
    ]
   }
  }
 ],
 "25": [
  {
   "en": "In the workshop of existence the tulip comes ready-branded with a scar; the lightning that burns the harvest of ease is the peasant's own hot blood. Life's workshop turns out the tulip pre-marked with its black heart-scar — and what destroys the harvest of rest is the farmer's own hot, toiling blood. The opening verse; recondite.",
   "hi": "कार-गाह-ए-हस्ती (हस्ती की कारख़ाना) में लाला (गुल-ए-लाला) दाग़-सामाँ (दाग़ से लैस) है; बर्क़-ए-ख़िर्मन-ए-राहत (राहत की फ़सल पर बिजली) ख़ून-ए-गर्म-ए-दहक़ाँ (किसान का गर्म ख़ून) है। ज़िंदगी के कारख़ाने में लाला पहले से दाग़दार; और सुकून की फ़सल जलाने वाली बिजली ख़ुद किसान का गर्म ख़ून (उसकी मशक़्क़त) है। मतला; पेचीदा।",
   "ur": "کار گاہِ ہستی (ہستی کا کارخانہ) میں لالہ (گلِ لالہ) داغ ساماں (داغ سے لیس) ہے؛ برقِ خرمنِ راحت (راحت کی فصل پر بجلی) خونِ گرمِ دہقاں (کسان کا گرم خون) ہے۔ زندگی کے کارخانے میں لالہ پہلے سے داغ دار؛ اور سکون کی فصل جلانے والی بجلی خود کسان کا گرم خون (اس کی مشقت) ہے۔ مطلع؛ پیچیدہ۔",
   "words": {
    "en": [
     [
      "kar-gah-e-hasti",
      "the workshop of existence"
     ],
     [
      "lala",
      "the tulip (black-scarred at its heart)"
     ],
     [
      "dagh-saman",
      "equipped with a scar"
     ],
     [
      "barq-e-khirman-e-rahat",
      "lightning on the harvest of ease"
     ],
     [
      "khun-e-garm-e-dehqaN",
      "the hot blood of the peasant"
     ]
    ],
    "hi": [
     [
      "कार-गाह-ए-हस्ती",
      "हस्ती का कारख़ाना"
     ],
     [
      "लाला",
      "गुल-ए-लाला (दाग़दार)"
     ],
     [
      "दाग़-सामाँ",
      "दाग़ से लैस"
     ],
     [
      "बर्क़-ए-ख़िर्मन-ए-राहत",
      "राहत की फ़सल पर बिजली"
     ],
     [
      "ख़ून-ए-गर्म-ए-दहक़ाँ",
      "किसान का गर्म ख़ून"
     ]
    ],
    "ur": [
     [
      "کار گاہِ ہستی",
      "ہستی کا کارخانہ"
     ],
     [
      "لالہ",
      "گلِ لالہ (داغ دار)"
     ],
     [
      "داغ ساماں",
      "داغ سے لیس"
     ],
     [
      "برقِ خرمنِ راحت",
      "راحت کی فصل پر بجلی"
     ],
     [
      "خونِ گرمِ دہقاں",
      "کسان کا گرم خون"
     ]
    ]
   }
  },
  {
   "en": "From bud to full blossoming, the provision of well-being is plain; yet despite its composure the rose's sleep is dishevelled. While still a bud there is some safety; in bloom, for all its seeming calm, the rose's 'sleep' is scattered — a pun on pareshaN (strewn petals / anxious).",
   "hi": "ग़ुंचा (कली) से ता-शगुफ़्तन (खिलने तक) बर्ग-ए-आफ़ियत (आफ़ियत का पत्ता/सामान) मालूम है; बा-वजूद-ए-दिल-जमई (इत्मीनान के बावजूद) ख़्वाब-ए-गुल (गुल की नींद) परेशाँ है। कली रहे तो कुछ अमन; खिलने पर, ज़ाहिरी सुकून के बावजूद, गुल की नींद परेशाँ (बिखरी पंखुड़ियाँ/बेचैन)। (परेशाँ पर मा'नी-खेल।)",
   "ur": "غنچہ (کلی) سے تا شگفتن (کھلنے تک) برگِ عافیت (عافیت کا پتہ/سامان) معلوم ہے؛ با وجودِ دل جمعی (اطمینان کے باوجود) خوابِ گل (گل کی نیند) پریشاں ہے۔ کلی رہے تو کچھ امن؛ کھلنے پر، ظاہری سکون کے باوجود، گل کی نیند پریشاں (بکھری پنکھڑیاں/بے چین)۔ (پریشاں پر معنی کھیل۔)",
   "words": {
    "en": [
     [
      "ghuncha",
      "a bud"
     ],
     [
      "ta shaguftan",
      "until blossoming"
     ],
     [
      "barg-e-afiyat",
      "the provision/leaf of well-being"
     ],
     [
      "dil-jam'i",
      "composure, peace of mind"
     ],
     [
      "khwab-e-gul pareshaN",
      "the rose's sleep is scattered/anxious (pun: strewn petals)"
     ]
    ],
    "hi": [
     [
      "ग़ुंचा",
      "कली"
     ],
     [
      "ता-शगुफ़्तन",
      "खिलने तक"
     ],
     [
      "बर्ग-ए-आफ़ियत",
      "आफ़ियत का पत्ता/सामान"
     ],
     [
      "दिल-जमई",
      "इत्मीनान"
     ],
     [
      "ख़्वाब-ए-गुल परेशाँ",
      "गुल की नींद बिखरी/बेचैन"
     ]
    ],
    "ur": [
     [
      "غنچہ",
      "کلی"
     ],
     [
      "تا شگفتن",
      "کھلنے تک"
     ],
     [
      "برگِ عافیت",
      "عافیت کا پتہ/سامان"
     ],
     [
      "دل جمعی",
      "اطمینان"
     ],
     [
      "خوابِ گل پریشاں",
      "گل کی نیند بکھری/بے چین"
     ]
    ]
   }
  },
  {
   "en": "How could the grief of restlessness be borne by one like me? The scar is the back of the helpless hand; the flame holds straw between its teeth. Everything around him is a gesture of surrender — the scar like a hand bitten in anguish, the very flame pleading for mercy with straw in its teeth.",
   "hi": "हमसे रंज-ए-बेताबी (बेक़रारी का ग़म) किस तरह उठाया जाए? दाग़ पुश्त-ए-दस्त-ए-इज्ज़ (आजिज़ी के हाथ की पुश्त) है, शो'ला ख़स-ब-दंदाँ (दाँतों में तिनका दबाए) है। हर शय आजिज़ी की अलामत — दाग़ गोया दाँतों तले काटा हाथ, और शोला तक तिनका दाँतों में दबाए मा'ज़रत-ख़्वाह। (पुश्त-ए-दस्त दाँत तले दबाना = पछतावा; ख़स-ब-दंदाँ = मुकम्मल तस्लीम।)",
   "ur": "ہم سے رنجِ بے تابی (بے قراری کا غم) کس طرح اٹھایا جائے؟ داغ پشتِ دستِ عجز (عاجزی کے ہاتھ کی پشت) ہے، شعلہ خس بہ دنداں (دانتوں میں تنکا دبائے) ہے۔ ہر شے عاجزی کی علامت — داغ گویا دانتوں تلے کاٹا ہاتھ، اور شعلہ تک تنکا دانتوں میں دبائے معذرت خواہ۔ (پشتِ دست دانت تلے دبانا = پچھتاوا؛ خس بہ دنداں = مکمل تسلیم۔)",
   "words": {
    "en": [
     [
      "ranj-e-betabi",
      "the grief of restlessness"
     ],
     [
      "pusht-e-dast-e-ijz",
      "the back of the hand of helplessness (bitten in regret)"
     ],
     [
      "dagh",
      "a scar"
     ],
     [
      "khas-ba-dandaN",
      "straw between the teeth (a gesture of total surrender/pleading)"
     ]
    ],
    "hi": [
     [
      "रंज-ए-बेताबी",
      "बेक़रारी का ग़म"
     ],
     [
      "पुश्त-ए-दस्त-ए-इज्ज़",
      "आजिज़ी के हाथ की पुश्त (पछतावे में काटी)"
     ],
     [
      "दाग़",
      "दाग़, निशान"
     ],
     [
      "ख़स-ब-दंदाँ",
      "दाँतों में तिनका (मुकम्मल तस्लीम)"
     ]
    ],
    "ur": [
     [
      "رنجِ بے تابی",
      "بے قراری کا غم"
     ],
     [
      "پشتِ دستِ عجز",
      "عاجزی کے ہاتھ کی پشت (پچھتاوے میں کاٹی)"
     ],
     [
      "داغ",
      "داغ، نشان"
     ],
     [
      "خس بہ دنداں",
      "دانتوں میں تنکا (مکمل تسلیم)"
     ]
    ]
   }
  },
  {
   "en": "Astonishment is all throbbing; blood is the blood-price of acts of seeing; behind the veil of the rose's colour, the mirror is brimming over. His wonder is pure writhing, every glimpse paid for in blood, while beauty behind beauty — a mirror — overflows with light. A recondite verse.",
   "hi": "हैरत तपीदन-हा (तड़पना ही तड़पना) है, ख़ूँ बहा-ए-दीदन-हा (देखने का ख़ूँ-बहा); रंग-ए-गुल के पर्दे में आईना पुर-अफ़्शाँ (छलकता/बिखेरता) है। मेरी हैरत बस तड़प; हर दीद का मोल ख़ून; और गुल के रंग के पर्दे पीछे आईना नूर छलकाता। पेचीदा शेर।",
   "ur": "حیرت تپیدن ہا (تڑپنا ہی تڑپنا) ہے، خوں بہائے دیدن ہا (دیکھنے کا خوں بہا)؛ رنگِ گل کے پردے میں آئینہ پر افشاں (چھلکتا/بکھیرتا) ہے۔ میری حیرت بس تڑپ؛ ہر دید کا مول خون؛ اور گل کے رنگ کے پردے پیچھے آئینہ نور چھلکاتا۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "hairat",
      "astonishment"
     ],
     [
      "tapidan-ha",
      "throbbings, writhings"
     ],
     [
      "khun baha-e-didan-ha",
      "blood as the price of acts of seeing"
     ],
     [
      "pur-afshaN",
      "brimming/scattering (light)"
     ]
    ],
    "hi": [
     [
      "हैरत",
      "हैरत, हैरानी"
     ],
     [
      "तपीदन-हा",
      "तड़पना"
     ],
     [
      "ख़ूँ बहा-ए-दीदन-हा",
      "देखने का ख़ूँ-बहा"
     ],
     [
      "पुर-अफ़्शाँ",
      "छलकता, बिखेरता"
     ]
    ],
    "ur": [
     [
      "حیرت",
      "حیرت، حیرانی"
     ],
     [
      "تپیدن ہا",
      "تڑپنا"
     ],
     [
      "خوں بہائے دیدن ہا",
      "دیکھنے کا خوں بہا"
     ],
     [
      "پر افشاں",
      "چھلکتا، بکھیرتا"
     ]
    ]
   }
  },
  {
   "en": "Through love's indifference the world roams aimlessly; the face of the six-directioned horizons is the averted back of the prison's eye. Because love is heedless, all creation wanders in vain — and the whole six-directioned cosmos is but the blind, averted eye of a dungeon. A recondite verse.",
   "hi": "इश्क़ के तग़ाफ़ुल (बे-इल्तिफ़ाती) से आलम हर्ज़ा-गर्द (बे-मक़सद भटकता) है; रू-ए-शश-जिहत-आफ़ाक़ (छह जिहतों के आफ़ाक़ का चेहरा) पुश्त-ए-चश्म-ए-ज़िन्दाँ (ज़िंदान की आँख की पुश्त) है। इश्क़ बे-परवा, सो सारा जहान बे-मक़सद भटके; और छहों सिम्त की पूरी कायनात बस क़ैदख़ाने की फेरी हुई, अंधी आँख। पेचीदा शेर।",
   "ur": "عشق کے تغافل (بے التفاتی) سے عالم ہرزہ گرد (بے مقصد بھٹکتا) ہے؛ روئے شش جہت آفاق (چھ جہتوں کے آفاق کا چہرہ) پشتِ چشمِ زنداں (زنداں کی آنکھ کی پشت) ہے۔ عشق بے پروا، سو سارا جہان بے مقصد بھٹکے؛ اور چھہوں سمت کی پوری کائنات بس قید خانے کی پھیری ہوئی، اندھی آنکھ۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "taghaful",
      "studied indifference"
     ],
     [
      "harza-gard",
      "wandering idly, roaming in vain"
     ],
     [
      "ru-e-shash-jihat-afaq",
      "the face of the six-directioned horizons (all creation)"
     ],
     [
      "pusht-e-chashm-e-zindaN",
      "the averted back of the prison's eye"
     ]
    ],
    "hi": [
     [
      "तग़ाफ़ुल",
      "बे-इल्तिफ़ाती"
     ],
     [
      "हर्ज़ा-गर्द",
      "बे-मक़सद भटकना"
     ],
     [
      "रू-ए-शश-जिहत-आफ़ाक़",
      "छह जिहतों के आफ़ाक़ का चेहरा"
     ],
     [
      "पुश्त-ए-चश्म-ए-ज़िन्दाँ",
      "ज़िंदान की आँख की पुश्त"
     ]
    ],
    "ur": [
     [
      "تغافل",
      "بے التفاتی"
     ],
     [
      "ہرزہ گرد",
      "بے مقصد بھٹکنا"
     ],
     [
      "روئے شش جہت آفاق",
      "چھ جہتوں کے آفاق کا چہرہ"
     ],
     [
      "پشتِ چشمِ زنداں",
      "زنداں کی آنکھ کی پشت"
     ]
    ]
   }
  },
  {
   "en": "The mountain-rose, from the tulip, is an orchestra of the instrument of restlessness; like the smoke of censers, the scar spreads its wings and rises. The mountain tulips form an assembly of restless music, and their black hearts smoke upward like incense, scars taking wing. A recondite verse.",
   "hi": "गुल-ब-कोह (पहाड़ पर गुल) अज़ लाला (लाला से) बज़्म-ए-साज़-ए-बेताबी (बेताबी के साज़ की महफ़िल) है; मिस्ल-ए-दूद-ए-मिजमरहा (मिजमरों के धुएँ की तरह) दाग़ बाल-अफ़्शाँ (पर फैलाता) है। पहाड़ के लाला बेक़रारी के साज़ की महफ़िल; और उनके दाग़ धूपदान के धुएँ-से पर फैलाकर उठते। पेचीदा शेर।",
   "ur": "گل بہ کوہ (پہاڑ پر گل) از لالہ (لالہ سے) بزمِ سازِ بے تابی (بے تابی کے ساز کی محفل) ہے؛ مثلِ دودِ مجمرہا (مجمروں کے دھوئیں کی طرح) داغ بال افشاں (پر پھیلاتا) ہے۔ پہاڑ کے لالہ بے قراری کے ساز کی محفل؛ اور ان کے داغ دھوپ دان کے دھوئیں سے پر پھیلا کر اٹھتے۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "gul-ba-koh",
      "the flower on the mountain"
     ],
     [
      "bazm-e-saz-e-betabi",
      "an assembly of the instrument of restlessness"
     ],
     [
      "dud-e-mijmar",
      "the smoke of censers"
     ],
     [
      "dagh",
      "a scar/brand"
     ],
     [
      "bal-afshaN",
      "spreading the wings, fluttering"
     ]
    ],
    "hi": [
     [
      "गुल-ब-कोह",
      "पहाड़ पर गुल"
     ],
     [
      "बज़्म-ए-साज़-ए-बेताबी",
      "बेताबी के साज़ की महफ़िल"
     ],
     [
      "दूद-ए-मिजमर",
      "धूपदान का धुआँ"
     ],
     [
      "दाग़",
      "दाग़, निशान"
     ],
     [
      "बाल-अफ़्शाँ",
      "पर फैलाना"
     ]
    ],
    "ur": [
     [
      "گل بہ کوہ",
      "پہاڑ پر گل"
     ],
     [
      "بزمِ سازِ بے تابی",
      "بے تابی کے ساز کی محفل"
     ],
     [
      "دودِ مجمر",
      "دھوپ دان کا دھواں"
     ],
     [
      "داغ",
      "داغ، نشان"
     ],
     [
      "بال افشاں",
      "پر پھیلانا"
     ]
    ]
   }
  },
  {
   "en": "O Grace, do not be heedless — or else Asad is heart-less; a pearl-less oyster is, as it were, the averted eye of the April rain. He begs divine kindness not to withhold its gift: without it the heart-oyster stays empty, as when the life-giving Naisan raindrop turns away. The closing verse.",
   "hi": "ऐ करम, ग़ाफ़िल न हो, वरना असद बे-दिल (दिल-हारा) है; बे-गुहर सदफ़ (मोती बिना सीपी) गोया पुश्त-ए-चश्म-ए-नैसाँ (नैसाँ की बरसात की फेरी आँख) है। ऐ (रब की) रहमत, बे-परवा न हो, वरना असद दिल खो बैठा; और मोती-विहीन सीपी गोया नैसाँ ने अपनी जीवन-बूँद से मुँह फेर लिया हो। (नैसाँ की बूँद सीपी में मोती बनती है।) मक़ता।",
   "ur": "اے کرم، غافل نہ ہو، ورنہ اسد بے دل (دل ہارا) ہے؛ بے گہر صدف (موتی بنا سیپی) گویا پشتِ چشمِ نیساں (نیساں کی برسات کی پھیری آنکھ) ہے۔ اے (رب کی) رحمت، بے پروا نہ ہو، ورنہ اسد دل کھو بیٹھا؛ اور موتی وہین سیپی گویا نیساں نے اپنی جیون بوند سے منہ پھیر لیا ہو۔ (نیساں کی بوند سیپی میں موتی بنتی ہے۔) مقطع۔",
   "words": {
    "en": [
     [
      "karam",
      "grace, benevolence"
     ],
     [
      "be-dil",
      "heart-less, having lost one's heart"
     ],
     [
      "be-guhar sadaf",
      "a pearl-less oyster"
     ],
     [
      "pusht-e-chashm-e-naisaN",
      "the averted eye of the April (Naisan) rain (whose drop becomes a pearl)"
     ]
    ],
    "hi": [
     [
      "करम",
      "रहमत, मेहरबानी"
     ],
     [
      "बे-दिल",
      "दिल-हारा"
     ],
     [
      "बे-गुहर सदफ़",
      "मोती बिना सीपी"
     ],
     [
      "पुश्त-ए-चश्म-ए-नैसाँ",
      "नैसाँ की फेरी हुई आँख (जिसकी बूँद मोती बने)"
     ]
    ],
    "ur": [
     [
      "کرم",
      "رحمت، مہربانی"
     ],
     [
      "بے دل",
      "دل ہارا"
     ],
     [
      "بے گہر صدف",
      "موتی بنا سیپی"
     ],
     [
      "پشتِ چشمِ نیساں",
      "نیساں کی پھیری آنکھ (جس کی بوند موتی بنے)"
     ]
    ]
   }
  }
 ],
 "26": [
  {
   "en": "Behold the vast reach of grace's striving: across the whole expanse of dust, the pearl-raining cloud still travels blister-footed. See how far mercy labours — even the bounteous cloud wears its feet raw crossing the entire earth to bestow its gift. The opening verse; recondite.",
   "hi": "वुसअत-ए-सई-ए-करम (करम की कोशिश का फैलाव) देख कि सर-ता-सर-ए-ख़ाक (सारी ख़ाक पर) अब्र-ए-गुहर-बार (मोती बरसाता बादल) आबला-पा (छाले-पाँव) हुनूज़ (अब भी) गुज़रता है। देख रहमत कहाँ-कहाँ दौड़ती — मोती बरसाने वाला बादल भी सारी ज़मीन पर पाँव छिलाता फिरे। मतला; पेचीदा।",
   "ur": "وسعتِ سعیِ کرم (کرم کی کوشش کا پھیلاؤ) دیکھ کہ سر تا سرِ خاک (ساری خاک پر) ابرِ گہر بار (موتی برساتا بادل) آبلہ پا (چھالے پاؤں) ہنوز (اب بھی) گزرتا ہے۔ دیکھ رحمت کہاں کہاں دوڑتی — موتی برسانے والا بادل بھی ساری زمین پر پاؤں چھلاتا پھرے۔ مطلع؛ پیچیدہ۔",
   "words": {
    "en": [
     [
      "vus'at-e-sai-e-karam",
      "the breadth of grace's striving"
     ],
     [
      "sar-ta-sar-e-khak",
      "across the whole expanse of dust"
     ],
     [
      "abla-pa",
      "blister-footed"
     ],
     [
      "abr-e-guhar-bar",
      "the pearl-raining cloud"
     ],
     [
      "hunuz",
      "still, even now"
     ]
    ],
    "hi": [
     [
      "वुसअत-ए-सई-ए-करम",
      "करम की कोशिश का फैलाव"
     ],
     [
      "सर-ता-सर-ए-ख़ाक",
      "सारी ख़ाक पर"
     ],
     [
      "आबला-पा",
      "छाले-पाँव"
     ],
     [
      "अब्र-ए-गुहर-बार",
      "मोती बरसाता बादल"
     ],
     [
      "हुनूज़",
      "अब भी"
     ]
    ],
    "ur": [
     [
      "وسعتِ سعیِ کرم",
      "کرم کی کوشش کا پھیلاؤ"
     ],
     [
      "سر تا سرِ خاک",
      "ساری خاک پر"
     ],
     [
      "آبلہ پا",
      "چھالے پاؤں"
     ],
     [
      "ابرِ گہر بار",
      "موتی برساتا بادل"
     ],
     [
      "ہنوز",
      "اب بھی"
     ]
    ]
   }
  },
  {
   "en": "The page of the desert is, through and through, fire-scorched paper; in the footprint still lingers the fever of the heat of my walking. The whole wilderness is a burnt sheet, and his footprints still smoulder with the warmth of his passionate stride.",
   "hi": "सफ़्हा-ए-दश्त (रेगिस्तान का सफ़्हा) यक-क़लम (सरासर) काग़ज़-ए-आतिश-ज़दा (जला हुआ काग़ज़) है; नक़्श-ए-पा (क़दम के निशान) में अब भी तब-ए-गर्मी-ए-रफ़्तार (चलने की गर्मी का बुख़ार) है। सारा सहरा जला हुआ वरक़; और क़दमों के निशान में मेरी तेज़ चाल की तपिश अब भी बाक़ी।",
   "ur": "صفحۂ دشت (ریگستان کا صفحہ) یک قلم (سراسر) کاغذِ آتش زدہ (جلا ہوا کاغذ) ہے؛ نقشِ پا (قدم کے نشان) میں اب بھی تبِ گرمیِ رفتار (چلنے کی گرمی کا بخار) ہے۔ سارا صحرا جلا ہوا ورق؛ اور قدموں کے نشان میں میری تیز چال کی تپش اب بھی باقی۔",
   "words": {
    "en": [
     [
      "yak-qalam",
      "entirely, in one stroke"
     ],
     [
      "kaghaz-e-atish-zada",
      "fire-scorched paper"
     ],
     [
      "safha-e-dasht",
      "the page of the desert"
     ],
     [
      "naqsh-e-pa",
      "footprint"
     ],
     [
      "tab-e-garmi-e-raftar",
      "the fever of the heat of walking"
     ]
    ],
    "hi": [
     [
      "यक-क़लम",
      "सरासर"
     ],
     [
      "काग़ज़-ए-आतिश-ज़दा",
      "जला काग़ज़"
     ],
     [
      "सफ़्हा-ए-दश्त",
      "रेगिस्तान का सफ़्हा"
     ],
     [
      "नक़्श-ए-पा",
      "क़दम का निशान"
     ],
     [
      "तब-ए-गर्मी-ए-रफ़्तार",
      "चाल की गर्मी का बुख़ार"
     ]
    ],
    "ur": [
     [
      "یک قلم",
      "سراسر"
     ],
     [
      "کاغذِ آتش زدہ",
      "جلا کاغذ"
     ],
     [
      "صفحۂ دشت",
      "ریگستان کا صفحہ"
     ],
     [
      "نقشِ پا",
      "قدم کا نشان"
     ],
     [
      "تبِ گرمیِ رفتار",
      "چال کی گرمی کا بخار"
     ]
    ]
   }
  },
  {
   "en": "The madman is still scarred by the children's stones at the mountainside; even in the solitude of the rock, the lament still craves release. Children still pelt and wound the mountain-madman, and even locked within the silent stone his cry still seeks a way out. The title verse.",
   "hi": "दीवाना ब-कोहसार (पहाड़ पर) अब भी दाग़-ए-अतफ़ाल (बच्चों के पत्थरों के ज़ख़्म वाला) है; ख़ल्वत-ए-संग (पत्थर की तन्हाई) में नाला अब भी तलब-गार (निकलने का तलबगार) है। पहाड़ का दीवाना अब भी बच्चों के पत्थरों से ज़ख़्मी; और पत्थर की ख़ामोशी में भी उसका नाला निकलने को बेताब। उन्वानी शेर।",
   "ur": "دیوانہ بہ کوہسار (پہاڑ پر) اب بھی داغِ اطفال (بچوں کے پتھروں کے زخم والا) ہے؛ خلوتِ سنگ (پتھر کی تنہائی) میں نالہ اب بھی طلب گار (نکلنے کا طلب گار) ہے۔ پہاڑ کا دیوانہ اب بھی بچوں کے پتھروں سے زخمی؛ اور پتھر کی خاموشی میں بھی اس کا نالہ نکلنے کو بے تاب۔ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "dagh-e-atfal",
      "the scars from children's (stones)"
     ],
     [
      "ba-kohsar",
      "at the mountain"
     ],
     [
      "khalwat-e-sang",
      "the solitude of the rock"
     ],
     [
      "nala talab-gar",
      "the lament still seeking (release)"
     ]
    ],
    "hi": [
     [
      "दाग़-ए-अतफ़ाल",
      "बच्चों के पत्थरों के ज़ख़्म"
     ],
     [
      "ब-कोहसार",
      "पहाड़ पर"
     ],
     [
      "ख़ल्वत-ए-संग",
      "पत्थर की तन्हाई"
     ],
     [
      "नाला तलब-गार",
      "निकलने का तलबगार नाला"
     ]
    ],
    "ur": [
     [
      "داغِ اطفال",
      "بچوں کے پتھروں کے زخم"
     ],
     [
      "بہ کوہسار",
      "پہاڑ پر"
     ],
     [
      "خلوتِ سنگ",
      "پتھر کی تنہائی"
     ],
     [
      "نالہ طلب گار",
      "نکلنے کا طلب گار نالہ"
     ]
    ]
   }
  },
  {
   "en": "The house is still so used to the sight of the flood that the breach in its wall still peers out, telescope-like, knocking at the door. The ruined house, habituated to floods, keeps watching through the gap in its wall for the next deluge. A recondite image of ruin.",
   "hi": "ख़ाना (घर) सैल (सैलाब) से अब भी ख़ू-कर्दा-ए-दीदार (देखने का आदी) है; रख़्ना-ए-दीवार (दीवार की दरार) अब भी दूरबीं (दूर देखती) बनकर दर-ज़दा (दरवाज़े पर दस्तक देती) है। उजड़ा घर सैलाब देखने का इतना आदी कि दीवार की दरार अब भी दूरबीन-सी दरवाज़े पर झाँके — अगले सैलाब की ताक में। पेचीदा शेर।",
   "ur": "خانہ (گھر) سیل (سیلاب) سے اب بھی خو کردۂ دیدار (دیکھنے کا عادی) ہے؛ رخنۂ دیوار (دیوار کی دراڑ) اب بھی دوربیں (دور دیکھتی) بن کر در زدہ (دروازے پر دستک دیتی) ہے۔ اجڑا گھر سیلاب دیکھنے کا اتنا عادی کہ دیوار کی دراڑ اب بھی دوربین سی دروازے پر جھانکے — اگلے سیلاب کی تاک میں۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "sail",
      "a flood"
     ],
     [
      "khu-karda-e-didar",
      "habituated to the sight"
     ],
     [
      "durbin",
      "far-seeing, a telescope"
     ],
     [
      "dar-zada",
      "knocking at the door"
     ],
     [
      "rakhna-e-divar",
      "the breach in the wall"
     ]
    ],
    "hi": [
     [
      "सैल",
      "सैलाब"
     ],
     [
      "ख़ू-कर्दा-ए-दीदार",
      "देखने का आदी"
     ],
     [
      "दूरबीं",
      "दूर देखती, दूरबीन"
     ],
     [
      "दर-ज़दा",
      "दरवाज़े पर दस्तक"
     ],
     [
      "रख़्ना-ए-दीवार",
      "दीवार की दरार"
     ]
    ],
    "ur": [
     [
      "سیل",
      "سیلاب"
     ],
     [
      "خو کردۂ دیدار",
      "دیکھنے کا عادی"
     ],
     [
      "دوربیں",
      "دور دیکھتی، دوربین"
     ],
     [
      "در زدہ",
      "دروازے پر دستک"
     ],
     [
      "رخنۂ دیوار",
      "دیوار کی دراڑ"
     ]
    ]
   }
  },
  {
   "en": "For a whole lifetime the narcissus has stayed excused from the spectacle; in the dew's eye the thorn's eyelash has still not broken. The 'eye' of the narcissus has long been blind to seeing, and the dewdrop still hangs, unwept, on the thorn's lash. A recondite verse.",
   "hi": "नर्गिस यक-उम्र से (एक उम्र से) मअज़ूर-ए-तमाशा (देखने से माज़ूर) आई; चश्म-ए-शबनम (ओस की आँख) में मिज़ा-ए-ख़ार (काँटे की पलक) अब भी न टूटी। नर्गिस की आँख मुद्दतों से देखने से क़ासिर; और ओस की बूँद अब भी काँटे की पलक पर अटकी — न टूटी, न गिरी। तशरीह मुख़्तलिफ़-फ़ीह।",
   "ur": "نرگس یک عمر سے (ایک عمر سے) معذورِ تماشا (دیکھنے سے معذور) آئی؛ چشمِ شبنم (اوس کی آنکھ) میں مژۂ خار (کانٹے کی پلک) اب بھی نہ ٹوٹی۔ نرگس کی آنکھ مدتوں سے دیکھنے سے قاصر؛ اور اوس کی بوند اب بھی کانٹے کی پلک پر اٹکی — نہ ٹوٹی، نہ گری۔ تشریح مختلف فیہ۔",
   "words": {
    "en": [
     [
      "nargis",
      "the narcissus (the eye-flower)"
     ],
     [
      "ma'zur-e-tamasha",
      "excused/unable to see"
     ],
     [
      "chashm-e-shabnam",
      "the eye of dew"
     ],
     [
      "mizha-e-khar",
      "the eyelash of the thorn"
     ]
    ],
    "hi": [
     [
      "नर्गिस",
      "नर्गिस (आँख-फूल)"
     ],
     [
      "मअज़ूर-ए-तमाशा",
      "देखने से माज़ूर"
     ],
     [
      "चश्म-ए-शबनम",
      "ओस की आँख"
     ],
     [
      "मिज़ा-ए-ख़ार",
      "काँटे की पलक"
     ]
    ],
    "ur": [
     [
      "نرگس",
      "نرگس (آنکھ پھول)"
     ],
     [
      "معذورِ تماشا",
      "دیکھنے سے معذور"
     ],
     [
      "چشمِ شبنم",
      "اوس کی آنکھ"
     ],
     [
      "مژۂ خار",
      "کانٹے کی پلک"
     ]
    ]
   }
  },
  {
   "en": "Why, O Lord, had the foot-blister formed at all? Because the road is still the unrolling of a coiled scroll. The endless path keeps unfurling like a long scroll, and so keeps raising fresh blisters on the wanderer's feet. (The wording of the first line is uncertain.)",
   "hi": "या रब, आबला-ए-पा (पाँव का छाला) क्यूँ बना था? (इसलिए कि) जादा (रास्ता) अब भी वा-शुदन-ए-पेचिश-ए-तूमार (तूमार की पेचीदगी के खुलने) की तरह है। लंबी राह एक लिपटे तूमार-सी खुलती जाए, सो पाँव में छाले बनते जाएँ। (पहले मिसरे के अलफ़ाज़ ग़ैर-यक़ीनी।)",
   "ur": "یا رب، آبلۂ پا (پاؤں کا چھالا) کیوں بنا تھا؟ (اس لیے کہ) جادہ (راستہ) اب بھی وا شدنِ پیچشِ طومار (طومار کی پیچیدگی کے کھلنے) کی طرح ہے۔ لمبی راہ ایک لپٹے طومار سی کھلتی جائے، سو پاؤں میں چھالے بنتے جائیں۔ (پہلے مصرعے کے الفاظ غیر یقینی۔)",
   "words": {
    "en": [
     [
      "abla-e-pa",
      "the foot-blister"
     ],
     [
      "ja'da",
      "the road, path"
     ],
     [
      "wa-shudan",
      "unrolling, opening"
     ],
     [
      "pechish-e-tumar",
      "the coiling of a scroll"
     ]
    ],
    "hi": [
     [
      "आबला-ए-पा",
      "पाँव का छाला"
     ],
     [
      "जादा",
      "रास्ता"
     ],
     [
      "वा-शुदन",
      "खुलना"
     ],
     [
      "पेचिश-ए-तूमार",
      "तूमार की पेचीदगी"
     ]
    ],
    "ur": [
     [
      "آبلۂ پا",
      "پاؤں کا چھالا"
     ],
     [
      "جادہ",
      "راستہ"
     ],
     [
      "وا شدن",
      "کھلنا"
     ],
     [
      "پیچشِ طومار",
      "طومار کی پیچیدگی"
     ]
    ]
   }
  },
  {
   "en": "Though I be the silence of the garden and mere longing to behold, Asad, the eyelash is still combing the forelock of speech. Even as the garden's silence, all unspoken longing, his lash still grooms the tress of utterance — silent, yet poised to speak. The closing verse; recondite.",
   "hi": "असद, चाहे मैं ख़मोशी-ए-चमन (चमन की ख़ामोशी) और हसरत-ए-दीदार (देखने की हसरत) हूँ; मिज़ा (पलक) अब भी शाना-कश-ए-तुर्रा-ए-गुफ़्तार (गुफ़्तार की लट सँवारती) है। चाहे मैं चमन की ख़ामोशी और महज़ दीद की हसरत; फिर भी मेरी पलक बोलने की लट सँवारती — ख़ामोश, पर कहने को तैयार। मक़ता; पेचीदा।",
   "ur": "اسد، چاہے میں خموشیِ چمن (چمن کی خاموشی) اور حسرتِ دیدار (دیکھنے کی حسرت) ہوں؛ مژہ (پلک) اب بھی شانہ کشِ طرۂ گفتار (گفتار کی لٹ سنوارتی) ہے۔ چاہے میں چمن کی خاموشی اور محض دید کی حسرت؛ پھر بھی میری پلک بولنے کی لٹ سنوارتی — خاموش، پر کہنے کو تیار۔ مقطع؛ پیچیدہ۔",
   "words": {
    "en": [
     [
      "khamoshi-e-chaman",
      "the silence of the garden"
     ],
     [
      "hasrat-e-didar",
      "the longing to behold"
     ],
     [
      "mizha",
      "eyelash"
     ],
     [
      "shana-kash",
      "combing (shana = comb)"
     ],
     [
      "turra-e-guftar",
      "the forelock of speech"
     ]
    ],
    "hi": [
     [
      "ख़मोशी-ए-चमन",
      "चमन की ख़ामोशी"
     ],
     [
      "हसरत-ए-दीदार",
      "देखने की हसरत"
     ],
     [
      "मिज़ा",
      "पलक"
     ],
     [
      "शाना-कश",
      "सँवारती (शाना=कंघी)"
     ],
     [
      "तुर्रा-ए-गुफ़्तार",
      "गुफ़्तार की लट"
     ]
    ],
    "ur": [
     [
      "خموشیِ چمن",
      "چمن کی خاموشی"
     ],
     [
      "حسرتِ دیدار",
      "دیکھنے کی حسرت"
     ],
     [
      "مژہ",
      "پلک"
     ],
     [
      "شانہ کش",
      "سنوارتی (شانہ=کنگھی)"
     ],
     [
      "طرۂ گفتار",
      "گفتار کی لٹ"
     ]
    ]
   }
  }
 ],
 "27": [
  {
   "en": "Were madness not falsely charged with craving the solace of joy — the pleasure of life is only a sprinkling of salt on the heart's wound. Let no one accuse the madman of seeking comfort: life's sole 'pleasure' is salt rubbed into the heart's raw wound, and the madman relishes exactly that. The opening verse.",
   "hi": "जुनूँ (दीवानगी) शादमानी (ख़ुशी) की तस्कीन (सुकून) का तोहमत-कश (इल्ज़ाम सहने वाला) न हो तो — ज़िंदगानी की लज़्ज़त (ज़िंदगी का मज़ा) ख़राश-ए-दिल (दिल के ज़ख़्म) पर नमक-पाश (नमक छिड़कना) ही है। जुनून पर ख़ुशी के सुकून का इल्ज़ाम न धरो — ज़िंदगी का इकलौता ‘मज़ा’ दिल के ज़ख़्म पर नमक; और दीवाना उसी में लुत्फ़ पाता। मतला।",
   "ur": "جنوں (دیوانگی) شادمانی (خوشی) کی تسکین (سکون) کا تہمت کش (الزام سہنے والا) نہ ہو تو — زندگانی کی لذت (زندگی کا مزہ) خراشِ دل (دل کے زخم) پر نمک پاش (نمک چھڑکنا) ہی ہے۔ جنون پر خوشی کے سکون کا الزام نہ دھرو — زندگی کا اکلوتا ‘مزہ’ دل کے زخم پر نمک؛ اور دیوانہ اسی میں لطف پاتا۔ مطلع۔",
   "words": {
    "en": [
     [
      "junun",
      "madness"
     ],
     [
      "tohmat-kash",
      "bearing a (false) accusation"
     ],
     [
      "taskin",
      "solace, calm"
     ],
     [
      "shadmani",
      "joyfulness"
     ],
     [
      "namak-pash-e-kharash-e-dil",
      "a sprinkling of salt on the heart's wound"
     ]
    ],
    "hi": [
     [
      "जुनूँ",
      "दीवानगी"
     ],
     [
      "तोहमत-कश",
      "इल्ज़ाम सहने वाला"
     ],
     [
      "तस्कीन",
      "सुकून"
     ],
     [
      "शादमानी",
      "ख़ुशी"
     ],
     [
      "नमक-पाश-ए-ख़राश-ए-दिल",
      "दिल के ज़ख़्म पर नमक"
     ]
    ],
    "ur": [
     [
      "جنوں",
      "دیوانگی"
     ],
     [
      "تہمت کش",
      "الزام سہنے والا"
     ],
     [
      "تسکین",
      "سکون"
     ],
     [
      "شادمانی",
      "خوشی"
     ],
     [
      "نمک پاشِ خراشِ دل",
      "دل کے زخم پر نمک"
     ]
    ]
   }
  },
  {
   "en": "What can the striving for freedom do about the struggles of existence? The water-wave's chain found its only respite in flowing. There is no escaping life's tugs and pulls — the wave's very links find freedom only within the act of flowing. Liberty lies inside ceaseless motion, not outside it.",
   "hi": "कशाकश-हा-ए-हस्ती (हस्ती की खींचातानी) से सई-ए-आज़ादी (आज़ादी की कोशिश) क्या करे? मौज-ए-आब (पानी की लहर) की ज़ंजीर को रवानी (बहने) में ही फ़ुर्सत मिली। ज़िंदगी की खींचातानी से छुटकारा नहीं — लहर की ज़ंजीर को आज़ादी बस बहते रहने में मिली। आज़ादी हरकत के भीतर है, बाहर नहीं।",
   "ur": "کشاکش ہائے ہستی (ہستی کی کھینچا تانی) سے سعیِ آزادی (آزادی کی کوشش) کیا کرے؟ موجِ آب (پانی کی لہر) کی زنجیر کو روانی (بہنے) میں ہی فرصت ملی۔ زندگی کی کھینچا تانی سے چھٹکارا نہیں — لہر کی زنجیر کو آزادی بس بہتے رہنے میں ملی۔ آزادی حرکت کے اندر ہے، باہر نہیں۔",
   "words": {
    "en": [
     [
      "kashakash-ha-e-hasti",
      "the struggles/tugs of existence"
     ],
     [
      "sai-e-azadi",
      "the striving for freedom"
     ],
     [
      "zanjir-e-mauj-e-ab",
      "the chain of the water-wave"
     ],
     [
      "fursat-e-rawani",
      "the respite of flowing"
     ]
    ],
    "hi": [
     [
      "कशाकश-हा-ए-हस्ती",
      "हस्ती की खींचातानी"
     ],
     [
      "सई-ए-आज़ादी",
      "आज़ादी की कोशिश"
     ],
     [
      "ज़ंजीर-ए-मौज-ए-आब",
      "पानी की लहर की ज़ंजीर"
     ],
     [
      "फ़ुर्सत-ए-रवानी",
      "बहने की फ़ुर्सत"
     ]
    ],
    "ur": [
     [
      "کشاکش ہائے ہستی",
      "ہستی کی کھینچا تانی"
     ],
     [
      "سعیِ آزادی",
      "آزادی کی کوشش"
     ],
     [
      "زنجیرِ موجِ آب",
      "پانی کی لہر کی زنجیر"
     ],
     [
      "فرصتِ روانی",
      "بہنے کی فرصت"
     ]
    ]
   }
  },
  {
   "en": "Even after death the madman is a shrine for children; the spark struck from their stones scattered flowers on my grave. The children who once pelted him now make his grave a haunt, and the sparks from their stones fall as flowers upon his tomb. A grimly tender verse.",
   "hi": "पस-अज़-मुर्दन (मरने के बाद) भी दीवाना ज़ियारत-गाह-ए-तिफ़्लाँ (बच्चों की ज़ियारतगाह) है; शरार-ए-संग (पत्थर की चिंगारी) ने मेरी तुर्बत (क़ब्र) पर गुल-फ़िशानी (फूल बिखेरना) की। मरने पर भी दीवाने की क़ब्र बच्चों का ठिकाना; और उनके पत्थरों की चिंगारियाँ मेरी क़ब्र पर फूल-सी बरसें।",
   "ur": "پس از مردن (مرنے کے بعد) بھی دیوانہ زیارت گاہِ طفلاں (بچوں کی زیارت گاہ) ہے؛ شرارِ سنگ (پتھر کی چنگاری) نے میری تربت (قبر) پر گل فشانی (پھول بکھیرنا) کی۔ مرنے پر بھی دیوانے کی قبر بچوں کا ٹھکانا؛ اور ان کے پتھروں کی چنگاریاں میری قبر پر پھول سی برسیں۔",
   "words": {
    "en": [
     [
      "pas-az-murdan",
      "after dying"
     ],
     [
      "ziyarat-gah-e-tiflaN",
      "a shrine for children"
     ],
     [
      "sharar-e-sang",
      "the spark of the stone"
     ],
     [
      "turbat",
      "a grave"
     ],
     [
      "gul-fishani",
      "scattering of flowers"
     ]
    ],
    "hi": [
     [
      "पस-अज़-मुर्दन",
      "मरने के बाद"
     ],
     [
      "ज़ियारत-गाह-ए-तिफ़्लाँ",
      "बच्चों की ज़ियारतगाह"
     ],
     [
      "शरार-ए-संग",
      "पत्थर की चिंगारी"
     ],
     [
      "तुर्बत",
      "क़ब्र"
     ],
     [
      "गुल-फ़िशानी",
      "फूल बिखेरना"
     ]
    ],
    "ur": [
     [
      "پس از مردن",
      "مرنے کے بعد"
     ],
     [
      "زیارت گاہِ طفلاں",
      "بچوں کی زیارت گاہ"
     ],
     [
      "شرارِ سنگ",
      "پتھر کی چنگاری"
     ],
     [
      "تربت",
      "قبر"
     ],
     [
      "گل فشانی",
      "پھول بکھیرنا"
     ]
    ]
   }
  },
  {
   "en": "Do not tug, O striving of the unreaching hand, at the tress of desire; the devising of meaning is more dishevelled than the split hair of the reed-pen. His grasping hand cannot catch desire's curls — the making of meaning is more tangled than the frayed nib of a pen. A metapoetic verse.",
   "hi": "ऐ सई-ए-दस्त-ए-ना-रसा (न पहुँचने वाले हाथ की कोशिश), ज़ुल्फ़-ए-तमन्ना (तमन्ना की ज़ुल्फ़) को न खींच; तदबीर-ए-मानी (मा'नी गढ़ना) मू-ए-ख़ामा (क़लम के बाल/चीरे नोक) से भी परेशाँ-तर (ज़्यादा उलझी) है। ऐ न पहुँचने वाले हाथ, तमन्ना की लट न खींच — मा'नी का गढ़ना क़लम की चिरी नोक से भी ज़्यादा उलझा है।",
   "ur": "اے سعیِ دستِ نا رسا (نہ پہنچنے والے ہاتھ کی کوشش)، زلفِ تمنا (تمنا کی زلف) کو نہ کھینچ؛ تدبیرِ معنی (معنی گڑھنا) موئے خامہ (قلم کے بال/چرے نوک) سے بھی پریشاں تر (زیادہ الجھی) ہے۔ اے نہ پہنچنے والے ہاتھ، تمنا کی لٹ نہ کھینچ — معنی کا گڑھنا قلم کی چری نوک سے بھی زیادہ الجھا ہے۔",
   "words": {
    "en": [
     [
      "sai-e-dast-e-na-rasa",
      "the effort of the unreaching hand"
     ],
     [
      "zulf-e-tamanna",
      "the tress of desire"
     ],
     [
      "pareshaN-tar",
      "more dishevelled"
     ],
     [
      "mu-e-khama",
      "the (split) hair of the reed-pen"
     ],
     [
      "tadbir-e-ma'ni",
      "the contriving of meaning"
     ]
    ],
    "hi": [
     [
      "सई-ए-दस्त-ए-ना-रसा",
      "न पहुँचने वाले हाथ की कोशिश"
     ],
     [
      "ज़ुल्फ़-ए-तमन्ना",
      "तमन्ना की ज़ुल्फ़"
     ],
     [
      "परेशाँ-तर",
      "ज़्यादा उलझी"
     ],
     [
      "मू-ए-ख़ामा",
      "क़लम की चिरी नोक"
     ],
     [
      "तदबीर-ए-मानी",
      "मा'नी गढ़ना"
     ]
    ],
    "ur": [
     [
      "سعیِ دستِ نا رسا",
      "نہ پہنچنے والے ہاتھ کی کوشش"
     ],
     [
      "زلفِ تمنا",
      "تمنا کی زلف"
     ],
     [
      "پریشاں تر",
      "زیادہ الجھی"
     ],
     [
      "موئے خامہ",
      "قلم کی چری نوک"
     ],
     [
      "تدبیرِ معنی",
      "معنی گڑھنا"
     ]
    ]
   }
  },
  {
   "en": "Where do even I keep sinews and strength? It is fairer to say: let the mere power to stretch and yawn not be slandered as weakness. He has no real strength left; in justice, the little he can do — a yawn, the recoil of longing — should not be mistaken for infirmity. (A reading some commentators dispute.)",
   "hi": "कहाँ हम भी रग-ओ-पै (रग-ओ-रेशे, ताक़त) रखते हैं — इंसाफ़ बेहतर है; कि ताक़त-ए-ख़म्याज़ा (अंगड़ाई/ख़म्याज़े की ताक़त) को तोहमत-ए-ना-तवानी (कमज़ोरी का इल्ज़ाम) न दी जाए। सच तो ये कि कोई ताक़त बची नहीं; इंसाफ़न, बस अंगड़ाई-भर जो दम है उसे कमज़ोरी न कहो। (कुछ शारिहों में इख़्तिलाफ़।)",
   "ur": "کہاں ہم بھی رگ و پے (رگ و ریشے، طاقت) رکھتے ہیں — انصاف بہتر ہے؛ کہ طاقتِ خمیازہ (انگڑائی/خمیازے کی طاقت) کو تہمتِ نا توانی (کمزوری کا الزام) نہ دی جائے۔ سچ تو یہ کہ کوئی طاقت بچی نہیں؛ انصافاً، بس انگڑائی بھر جو دم ہے اسے کمزوری نہ کہو۔ (کچھ شارحوں میں اختلاف۔)",
   "words": {
    "en": [
     [
      "rag-o-pai",
      "veins and sinews (strength)"
     ],
     [
      "insaf behtar hai",
      "it is fairer to say"
     ],
     [
      "taqat-e-khamyaza",
      "the strength (merely) to stretch/yawn"
     ],
     [
      "tohmat-e-na-tawani",
      "the accusation of weakness"
     ]
    ],
    "hi": [
     [
      "रग-ओ-पै",
      "रग-रेशे, ताक़त"
     ],
     [
      "इंसाफ़ बेहतर है",
      "इंसाफ़न यही बेहतर"
     ],
     [
      "ताक़त-ए-ख़म्याज़ा",
      "अंगड़ाई की ताक़त"
     ],
     [
      "तोहमत-ए-ना-तवानी",
      "कमज़ोरी का इल्ज़ाम"
     ]
    ],
    "ur": [
     [
      "رگ و پے",
      "رگ ریشے، طاقت"
     ],
     [
      "انصاف بہتر ہے",
      "انصافاً یہی بہتر"
     ],
     [
      "طاقتِ خمیازہ",
      "انگڑائی کی طاقت"
     ],
     [
      "تہمتِ نا توانی",
      "کمزوری کا الزام"
     ]
    ]
   }
  },
  {
   "en": "Frankly speaking — Farhad, and such clumsy haste? The scheme was easy, but Khusrau's dream made it heavy going. Ghalib teases the great lover: cutting through the mountain looked simple; it was the rival-king Khusrau's 'dream' (his schemes) that made it hard. The famous Farhad verse.",
   "hi": "तकल्लुफ़-बरतरफ़ (बे-तकल्लुफ़, सच कहूँ) — फ़रहाद, और इतनी सुबुक-दस्ती (हल्के हाथ की जल्दबाज़ी)? ख़याल (मंसूबा) आसाँ था, लेकिन ख़्वाब-ए-ख़ुसरव (ख़ुसरव की नींद/चाल) ने गिरानी की (भारी कर दिया)। बे-तकल्लुफ़ कहूँ — फ़रहाद, और ये कच्ची जल्दबाज़ी? पहाड़ काटने का ख़याल तो आसान था, पर ख़ुसरव के ‘ख़्वाब’ (चालों) ने मुश्किल बना दिया। मशहूर फ़रहाद वाला शेर।",
   "ur": "تکلف برطرف (بے تکلف، سچ کہوں) — فرہاد، اور اتنی سبک دستی (ہلکے ہاتھ کی جلد بازی)؟ خیال (منصوبہ) آساں تھا، لیکن خوابِ خسرو (خسرو کی نیند/چال) نے گرانی کی (بھاری کر دیا)۔ بے تکلف کہوں — فرہاد، اور یہ کچی جلد بازی؟ پہاڑ کاٹنے کا خیال تو آسان تھا، پر خسرو کے ‘خواب’ (چالوں) نے مشکل بنا دیا۔ مشہور فرہاد والا شعر۔",
   "words": {
    "en": [
     [
      "takalluf bartaraf",
      "frankly, jesting aside"
     ],
     [
      "subuk-dasti",
      "light-handedness, rash haste"
     ],
     [
      "khayal asaN tha",
      "the idea was easy"
     ],
     [
      "khwab-e-Khusrav",
      "Khusrau's dream/sleep"
     ],
     [
      "girani ki",
      "made it heavy/hard"
     ]
    ],
    "hi": [
     [
      "तकल्लुफ़-बरतरफ़",
      "बे-तकल्लुफ़, सच कहूँ"
     ],
     [
      "सुबुक-दस्ती",
      "हल्के हाथ की जल्दबाज़ी"
     ],
     [
      "ख़याल आसाँ था",
      "मंसूबा आसान था"
     ],
     [
      "ख़्वाब-ए-ख़ुसरव",
      "ख़ुसरव की नींद/चाल"
     ],
     [
      "गिरानी की",
      "भारी/मुश्किल कर दिया"
     ]
    ],
    "ur": [
     [
      "تکلف برطرف",
      "بے تکلف، سچ کہوں"
     ],
     [
      "سبک دستی",
      "ہلکے ہاتھ کی جلد بازی"
     ],
     [
      "خیال آساں تھا",
      "منصوبہ آسان تھا"
     ],
     [
      "خوابِ خسرو",
      "خسرو کی نیند/چال"
     ],
     [
      "گرانی کی",
      "بھاری/مشکل کر دیا"
     ]
    ]
   }
  },
  {
   "en": "The wave of existence laid Asad on a reed-mat and set him alight; even in a dervish's poverty the mischief of youth still lingers. Life burned him up on a pauper's mat — yet for all his mendicant want, the impish spark of youth survives. The closing verse.",
   "hi": "मौज-ए-हस्ती (हस्ती की लहर) ने असद को बोरिए (चटाई) में धरकर फूँक दिया; फ़क़ीरी (दरवेशी, ग़ुर्बत) में भी नौजवानी की शरारत बाक़ी है। ज़िंदगी ने मुझे ग़रीब की चटाई पर रखकर जला डाला; फिर भी फ़क़ीरी में जवानी की शरारत बची है। मक़ता।",
   "ur": "موجِ ہستی (ہستی کی لہر) نے اسد کو بوریے (چٹائی) میں دھر کر پھونک دیا؛ فقیری (درویشی، غربت) میں بھی نوجوانی کی شرارت باقی ہے۔ زندگی نے مجھے غریب کی چٹائی پر رکھ کر جلا ڈالا؛ پھر بھی فقیری میں جوانی کی شرارت بچی ہے۔ مقطع۔",
   "words": {
    "en": [
     [
      "boriya",
      "a reed/straw mat (a pauper's bedding)"
     ],
     [
      "phunka",
      "set alight, blew upon"
     ],
     [
      "mauj-e-hasti",
      "the wave of existence"
     ],
     [
      "faqiri",
      "dervishhood, poverty"
     ],
     [
      "sharrarat-e-naujawani",
      "the mischief of youth"
     ]
    ],
    "hi": [
     [
      "बोरिया",
      "चटाई (ग़रीब का बिछौना)"
     ],
     [
      "फूँका",
      "जला दिया, फूँक दिया"
     ],
     [
      "मौज-ए-हस्ती",
      "हस्ती की लहर"
     ],
     [
      "फ़क़ीरी",
      "दरवेशी, ग़ुर्बत"
     ],
     [
      "शरारत-ए-नौजवानी",
      "जवानी की शरारत"
     ]
    ],
    "ur": [
     [
      "بوریا",
      "چٹائی (غریب کا بچھونا)"
     ],
     [
      "پھونکا",
      "جلا دیا، پھونک دیا"
     ],
     [
      "موجِ ہستی",
      "ہستی کی لہر"
     ],
     [
      "فقیری",
      "درویشی، غربت"
     ],
     [
      "شرارتِ نوجوانی",
      "جوانی کی شرارت"
     ]
    ]
   }
  }
 ],
 "28": [
  {
   "en": "In one place the word 'faithfulness' had been written — and even that got erased; your letter's paper, it seems, is an error-eraser. The one spot where her letter said 'fidelity' has rubbed itself out — her very notepaper is a corrector of mistakes (or: of faithless make). The opening verse, reproaching her inconstancy.",
   "hi": "एक जगह हर्फ़-ए-वफ़ा (वफ़ा का लफ़्ज़) लिखा था, सो वो भी मिट गया; ज़ाहिरन तेरे ख़त का काग़ज़ ग़लत-बर-दार (ग़लती मिटाने वाला) है। तेरे ख़त में जहाँ ‘वफ़ा’ लिखा था वो भी मिट गया — लगता है तेरे ख़त का काग़ज़ ही ग़लती मिटाने वाला (या बेवफ़ा फ़ितरत का) है। मतला — बेवफ़ाई पर तंज़।",
   "ur": "ایک جگہ حرفِ وفا (وفا کا لفظ) لکھا تھا، سو وہ بھی مٹ گیا؛ ظاہراً تیرے خط کا کاغذ غلط بردار (غلطی مٹانے والا) ہے۔ تیرے خط میں جہاں ‘وفا’ لکھا تھا وہ بھی مٹ گیا — لگتا ہے تیرے خط کا کاغذ ہی غلطی مٹانے والا (یا بے وفا فطرت کا) ہے۔ مطلع — بے وفائی پر طنز۔",
   "words": {
    "en": [
     [
      "harf-e-wafa",
      "the word 'faithfulness'"
     ],
     [
      "mit gaya",
      "got erased"
     ],
     [
      "zahiran",
      "apparently"
     ],
     [
      "ghalat-bar-dar",
      "error-removing (correcting); punning on 'faulty by nature'"
     ]
    ],
    "hi": [
     [
      "हर्फ़-ए-वफ़ा",
      "वफ़ा का लफ़्ज़"
     ],
     [
      "मिट गया",
      "मिट गया"
     ],
     [
      "ज़ाहिरन",
      "ज़ाहिरन, लगता है"
     ],
     [
      "ग़लत-बर-दार",
      "ग़लती मिटाने वाला"
     ]
    ],
    "ur": [
     [
      "حرفِ وفا",
      "وفا کا لفظ"
     ],
     [
      "مٹ گیا",
      "مٹ گیا"
     ],
     [
      "ظاہراً",
      "ظاہراً، لگتا ہے"
     ],
     [
      "غلط بردار",
      "غلطی مٹانے والا"
     ]
    ]
   }
  },
  {
   "en": "Why should my heart not burn at the incompleteness of the zest for annihilation? I do not burn away, though every breath of mine rains fire. He is vexed that his longing to be annihilated stays unfulfilled: his every breath pours fire, yet he is not consumed.",
   "hi": "ज़ौक़-ए-फ़ना (मिटने के चाव) की ना-तमामी (अधूरेपन) पर जी क्यूँ न जले? हम नहीं जलते, हर-चंद (अगरचे) नफ़स (साँस) आतिश-बार (आग बरसाती) है। फ़ना के शौक़ के अधूरेपन पर दिल जले क्यों न — हर साँस आग बरसाती है, फिर भी मैं जलकर ख़ाक नहीं होता।",
   "ur": "ذوقِ فنا (مٹنے کے چاؤ) کی نا تمامی (ادھورے پن) پر جی کیوں نہ جلے؟ ہم نہیں جلتے، ہر چند (اگرچہ) نفس (سانس) آتش بار (آگ برساتی) ہے۔ فنا کے شوق کے ادھورے پن پر دل جلے کیوں نہ — ہر سانس آگ برساتی ہے، پھر بھی میں جل کر خاک نہیں ہوتا۔",
   "words": {
    "en": [
     [
      "zauq-e-fana",
      "the zest for annihilation"
     ],
     [
      "na-tamami",
      "incompleteness"
     ],
     [
      "nafas",
      "breath"
     ],
     [
      "har chand",
      "although"
     ],
     [
      "atish-bar",
      "fire-raining"
     ]
    ],
    "hi": [
     [
      "ज़ौक़-ए-फ़ना",
      "मिटने का चाव"
     ],
     [
      "ना-तमामी",
      "अधूरापन"
     ],
     [
      "नफ़स",
      "साँस"
     ],
     [
      "हर चंद",
      "अगरचे"
     ],
     [
      "आतिश-बार",
      "आग बरसाती"
     ]
    ],
    "ur": [
     [
      "ذوقِ فنا",
      "مٹنے کا چاؤ"
     ],
     [
      "نا تمامی",
      "ادھورا پن"
     ],
     [
      "نفس",
      "سانس"
     ],
     [
      "ہر چند",
      "اگرچہ"
     ],
     [
      "آتش بار",
      "آگ برساتی"
     ]
    ]
   }
  },
  {
   "en": "A cry rises at the moment fire is quenched, passing from flame into water; everyone, in sheer helplessness, is driven to lament. As a glowing ember hisses when plunged into water, so every creature in extremity cannot help but cry out — lament is helplessness finding voice.",
   "hi": "आग से पानी में बुझते वक़्त एक सदा (आवाज़) उठती है; हर कोई दरमांदगी (बेबसी) में नाले (फ़रियाद) से नाचार (मजबूर) है। जैसे दहकता लोहा पानी में बुझते वक़्त सिसकी भरे, वैसे हर कोई बेबसी में नाला किए बिना रह नहीं सकता।",
   "ur": "آگ سے پانی میں بجھتے وقت ایک صدا (آواز) اٹھتی ہے؛ ہر کوئی درماندگی (بے بسی) میں نالے (فریاد) سے ناچار (مجبور) ہے۔ جیسے دہکتا لوہا پانی میں بجھتے وقت سسکی بھرے، ویسے ہر کوئی بے بسی میں نالہ کیے بنا رہ نہیں سکتا۔",
   "words": {
    "en": [
     [
      "bujhte vaqt",
      "at the moment of being quenched"
     ],
     [
      "sada",
      "a sound, a cry"
     ],
     [
      "darmandagi",
      "helplessness, destitution"
     ],
     [
      "nale se nachar",
      "compelled to lament"
     ]
    ],
    "hi": [
     [
      "बुझते वक़्त",
      "बुझते वक़्त"
     ],
     [
      "सदा",
      "आवाज़"
     ],
     [
      "दरमांदगी",
      "बेबसी"
     ],
     [
      "नाले से नाचार",
      "नाला करने को मजबूर"
     ]
    ],
    "ur": [
     [
      "بجھتے وقت",
      "بجھتے وقت"
     ],
     [
      "صدا",
      "آواز"
     ],
     [
      "درماندگی",
      "بے بسی"
     ],
     [
      "نالے سے ناچار",
      "نالہ کرنے کو مجبور"
     ]
    ]
   }
  },
  {
   "en": "He Himself is the apologist for the drunken excess of every atom — He from whose splendour, earth to sky, all is brimful. The very One whose radiant self-manifestation intoxicates all creation is also the one who excuses each atom's drunken riot — both wine-giver and forgiver. A pantheistic verse.",
   "hi": "वही (ख़ुदा) हर-ज़र्रा की बद-मस्ती (मस्ती की ज़्यादती) का ख़ुद उज़्र-ख़्वाह (माफ़ी-तलब/माज़रत-ख़्वाह) है; जिसके जल्वे से ज़मीं ता आसमाँ सरशार (सरशार/मख़मूर) है। जिसके जल्वे से ज़मीन से आसमान तक सब सरशार, वही हर ज़र्रे की बे-इख़्तियार मस्ती का उज़्र भी ख़ुद उठाता है। पंथेइस्तिक रंग का शेर।",
   "ur": "وہی (خدا) ہر ذرہ کی بد مستی (مستی کی زیادتی) کا خود عذر خواہ (معافی طلب) ہے؛ جس کے جلوے سے زمیں تا آسماں سرشار (مخمور) ہے۔ جس کے جلوے سے زمین سے آسمان تک سب سرشار، وہی ہر ذرے کی بے اختیار مستی کا عذر بھی خود اٹھاتا ہے۔ وحدت الوجود کے رنگ کا شعر۔",
   "words": {
    "en": [
     [
      "bad-masti",
      "drunken excess"
     ],
     [
      "har-zarra",
      "every atom"
     ],
     [
      "uzr-khwah",
      "one who apologizes/excuses"
     ],
     [
      "jalwa",
      "splendour, self-manifestation"
     ],
     [
      "sarshar",
      "brimming, intoxicated"
     ]
    ],
    "hi": [
     [
      "बद-मस्ती",
      "मस्ती की ज़्यादती"
     ],
     [
      "हर-ज़र्रा",
      "हर ज़र्रा"
     ],
     [
      "उज़्र-ख़्वाह",
      "माज़रत-ख़्वाह"
     ],
     [
      "जल्वा",
      "जल्वा, तजल्ली"
     ],
     [
      "सरशार",
      "सरशार, मख़मूर"
     ]
    ],
    "ur": [
     [
      "بد مستی",
      "مستی کی زیادتی"
     ],
     [
      "ہر ذرہ",
      "ہر ذرہ"
     ],
     [
      "عذر خواہ",
      "معذرت خواہ"
     ],
     [
      "جلوہ",
      "جلوہ، تجلی"
     ],
     [
      "سرشار",
      "سرشار، مخمور"
     ]
    ]
   }
  },
  {
   "en": "Do not say to me, 'You used to call me your life'; these days my heart is weary even of life itself. Don't flatter me with that old endearment — for now I am sick of living, so 'my life' no longer wins me. A famous, biting verse.",
   "hi": "मुझसे मत कह कि तू हमें ‘अपनी ज़िंदगी’ कहता था; इन दिनों तो मेरा जी ज़िंदगी से भी बे-ज़ार (उकता हुआ) है। वो पुरानी बात मत छेड़ कि मैं तुझे ‘मेरी जान’ कहता था — आजकल तो मुझे ख़ुद ज़िंदगी से ही नफ़रत है। मशहूर, तल्ख़ शेर।",
   "ur": "مجھ سے مت کہ کہ تو ہمیں ‘اپنی زندگی’ کہتا تھا؛ ان دنوں تو میرا جی زندگی سے بھی بے زار (اکتایا) ہے۔ وہ پرانی بات مت چھیڑ کہ میں تجھے ‘میری جان’ کہتا تھا — آج کل تو مجھے خود زندگی سے ہی نفرت ہے۔ مشہور، تلخ شعر۔",
   "words": {
    "en": [
     [
      "tu hamein kahta tha apni zindagi",
      "you used to call me your life"
     ],
     [
      "be-zar",
      "weary, disgusted"
     ]
    ],
    "hi": [
     [
      "अपनी ज़िंदगी कहना",
      "‘मेरी जान’ कहना"
     ],
     [
      "बे-ज़ार",
      "उकता हुआ, बेज़ार"
     ]
    ],
    "ur": [
     [
      "اپنی زندگی کہنا",
      "‘میری جان’ کہنا"
     ],
     [
      "بے زار",
      "اکتایا، بے زار"
     ]
    ]
   }
  },
  {
   "en": "I have drawn the picture of an eye at the head of my letter, so that it may become clear to you that the writer longs to behold you. The eye sketched atop the page says what words cannot — that he aches for the sight of her. A charming conceit.",
   "hi": "सर-नामे (ख़त के सिरहाने) पर आँख की तस्वीर खींची है, ताकि तुझ पर खुल जाए कि इस (लिखने वाले) को हसरत-ए-दीदार (देखने की हसरत) है। ख़त के ऊपर एक आँख बना दी — ताकि तुझे मालूम हो कि ये लिखने वाला तेरे दीदार को तरसता है। ख़ूबसूरत ख़याल।",
   "ur": "سر نامے (خط کے سرہانے) پر آنکھ کی تصویر کھینچی ہے، تاکہ تجھ پر کھل جائے کہ اس (لکھنے والے) کو حسرتِ دیدار (دیکھنے کی حسرت) ہے۔ خط کے اوپر ایک آنکھ بنا دی — تاکہ تجھے معلوم ہو کہ یہ لکھنے والا تیرے دیدار کو ترستا ہے۔ خوبصورت خیال۔",
   "words": {
    "en": [
     [
      "sar-nama",
      "the head of the letter"
     ],
     [
      "aankh ki tasvir",
      "the picture of an eye"
     ],
     [
      "ki ta",
      "so that"
     ],
     [
      "hasrat-e-didar",
      "the longing to behold"
     ]
    ],
    "hi": [
     [
      "सर-नामा",
      "ख़त का सिरहाना"
     ],
     [
      "आँख की तस्वीर",
      "आँख का चित्र"
     ],
     [
      "ता",
      "ताकि"
     ],
     [
      "हसरत-ए-दीदार",
      "देखने की हसरत"
     ]
    ],
    "ur": [
     [
      "سر نامہ",
      "خط کا سرہانہ"
     ],
     [
      "آنکھ کی تصویر",
      "آنکھ کا نقش"
     ],
     [
      "تا",
      "تاکہ"
     ],
     [
      "حسرتِ دیدار",
      "دیکھنے کی حسرت"
     ]
    ]
   }
  },
  {
   "en": "So prostrate is it with astonishment, crying for quarter, that the nail of the idol's finger seems the mole on the languid beloved's lip. Overcome with wonder and helpless surrender, the gaze confuses the beloved's fingernail with the beauty-mark on her languid lip. A genuinely obscure verse; this is a tentative reading. The title verse.",
   "hi": "बिस-कि (इस क़दर) हैरत से ज़ि-पा उफ़्तादा-ए-ज़िन्हार (पाँव से गिरा, अमान-तलब) है कि नाख़ुन-ए-अंगुश्त-ए-बुत (बुत की उँगली का नाख़ुन) ख़ाल-ए-लब-ए-बीमार (बीमार/ख़ुमार-आलूदा लब का तिल) (-सा) है। हैरत और बे-बसी में यूँ गिरा कि महबूब की उँगली का नाख़ुन उसके ख़ुमार-भरे लब का तिल लगे। वाक़ई मुबहम; ये तशरीह ज़न्नी। उन्वानी शेर।",
   "ur": "بس کہ (اس قدر) حیرت سے زِ پا افتادۂ زنہار (پاؤں سے گرا، امان طلب) ہے کہ ناخنِ انگشتِ بت (بت کی انگلی کا ناخن) خالِ لبِ بیمار (بیمار/خمار آلودہ لب کا تل) (سا) ہے۔ حیرت اور بے بسی میں یوں گرا کہ محبوب کی انگلی کا ناخن اس کے خمار بھرے لب کا تل لگے۔ واقعی مبہم؛ یہ تشریح ظنی۔ عنوانی شعر۔",
   "words": {
    "en": [
     [
      "bas ki",
      "so utterly that"
     ],
     [
      "zi-pa uftada",
      "fallen prostrate (off the feet)"
     ],
     [
      "zinhar",
      "crying for quarter/mercy"
     ],
     [
      "nakhun-e-angusht-e-but",
      "the nail of the idol's finger"
     ],
     [
      "khal-e-lab-e-bimar",
      "the mole on the languid lip"
     ]
    ],
    "hi": [
     [
      "बिस-कि",
      "इस क़दर"
     ],
     [
      "ज़ि-पा उफ़्तादा",
      "पाँव से गिरा"
     ],
     [
      "ज़िन्हार",
      "अमान-तलब"
     ],
     [
      "नाख़ुन-ए-अंगुश्त-ए-बुत",
      "बुत की उँगली का नाख़ुन"
     ],
     [
      "ख़ाल-ए-लब-ए-बीमार",
      "ख़ुमार-भरे लब का तिल"
     ]
    ],
    "ur": [
     [
      "بس کہ",
      "اس قدر"
     ],
     [
      "زِ پا افتادہ",
      "پاؤں سے گرا"
     ],
     [
      "زنہار",
      "امان طلب"
     ],
     [
      "ناخنِ انگشتِ بت",
      "بت کی انگلی کا ناخن"
     ],
     [
      "خالِ لبِ بیمار",
      "خمار بھرے لب کا تل"
     ]
    ]
   }
  },
  {
   "en": "Alas, it is not possible to set the night between us by means of the tress; else a hundred Doomsdays stand pledged to the clarity of her cheek. The dark curl cannot interpose its night to shield us — her cheek's radiance is so bright it holds a hundred resurrections in pawn. A recondite verse.",
   "hi": "दरेग़ (अफ़सोस), ज़ुल्फ़ से शब (रात) को दरमियाँ करना मुमकिन नहीं; वरना सद-महशर (सौ क़यामतें) साफ़ी-ए-रुख़्सार (गाल की सफ़ाई/रौशनी) के रेहन (गिरवी) में हैं। हाय, ज़ुल्फ़ की रात दरमियान नहीं डाली जा सकती — वरना उसके रौशन गाल के पास सौ क़यामतें गिरवी पड़ी हैं। पेचीदा शेर।",
   "ur": "دریغ (افسوس)، زلف سے شب (رات) کو درمیاں کرنا ممکن نہیں؛ ورنہ صد محشر (سو قیامتیں) صافیِ رخسار (گال کی صفائی/روشنی) کے رہن (گروی) میں ہیں۔ ہائے، زلف کی رات درمیان نہیں ڈالی جا سکتی — ورنہ اس کے روشن گال کے پاس سو قیامتیں گروی پڑی ہیں۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "zulf",
      "the tress"
     ],
     [
      "shab darmiyan dadan",
      "to set the night in between"
     ],
     [
      "dareq",
      "alas"
     ],
     [
      "sad-mahshar",
      "a hundred Doomsdays"
     ],
     [
      "rehn",
      "pledge, mortgage"
     ],
     [
      "safi-e-rukhsar",
      "the clarity of the cheek"
     ]
    ],
    "hi": [
     [
      "ज़ुल्फ़",
      "ज़ुल्फ़"
     ],
     [
      "शब दरमियाँ दादन",
      "रात को बीच में डालना"
     ],
     [
      "दरेग़",
      "अफ़सोस"
     ],
     [
      "सद-महशर",
      "सौ क़यामतें"
     ],
     [
      "रेहन",
      "गिरवी"
     ],
     [
      "साफ़ी-ए-रुख़्सार",
      "गाल की रौशनी"
     ]
    ],
    "ur": [
     [
      "زلف",
      "زلف"
     ],
     [
      "شب درمیاں دادن",
      "رات کو بیچ میں ڈالنا"
     ],
     [
      "دریغ",
      "افسوس"
     ],
     [
      "صد محشر",
      "سو قیامتیں"
     ],
     [
      "رہن",
      "گروی"
     ],
     [
      "صافیِ رخسار",
      "گال کی روشنی"
     ]
    ]
   }
  },
  {
   "en": "In the city of imagination, the madness over the tips of the friend's eyelashes — a hundred veins of life, road-like, lie dedicated to a field of lancets. His teeming fancy, obsessed with her lash-points, stretches a hundred life-veins out like roads, all given over to her eyelashes' blades. A recondite verse.",
   "hi": "दर-ख़याल-आबाद (ख़याल के शहर में) सौदा-ए-सर-ए-मिज़्गान-ए-दोस्त (दोस्त की पलकों के सिरों का जुनून); सद-रग-ए-जाँ (सौ जान-रगें) जादा-आसा (रास्ते की तरह) वक़्फ़-ए-नश्तर-ज़ार (नश्तरों के मैदान को वक़्फ़) है। ख़याल के शहर में महबूब की पलकों के सिरों का जुनून — और मेरी सौ जान-रगें राहों-सी उसकी पलकों के नश्तर-मैदान को समर्पित। पेचीदा शेर।",
   "ur": "در خیال آباد (خیال کے شہر میں) سودائے سرِ مژگانِ دوست (دوست کی پلکوں کے سروں کا جنون)؛ صد رگِ جاں (سو جان رگیں) جادہ آسا (راستے کی طرح) وقفِ نشتر زار (نشتروں کے میدان کو وقف) ہے۔ خیال کے شہر میں محبوب کی پلکوں کے سروں کا جنون — اور میری سو جان رگیں راہوں سی اس کی پلکوں کے نشتر میدان کو وقف۔ پیچیدہ شعر۔",
   "words": {
    "en": [
     [
      "khayal-abad",
      "the city of imagination"
     ],
     [
      "sauda-e-sar-e-mizhgan-e-dost",
      "the madness over the friend's eyelash-tips"
     ],
     [
      "sad-rag-e-jaN",
      "a hundred veins of life"
     ],
     [
      "jada-asa",
      "road-like"
     ],
     [
      "waqf-e-nashtar-zar",
      "dedicated to a field of lancets"
     ]
    ],
    "hi": [
     [
      "ख़याल-आबाद",
      "ख़याल का शहर"
     ],
     [
      "सौदा-ए-सर-ए-मिज़्गान-ए-दोस्त",
      "दोस्त की पलकों के सिरों का जुनून"
     ],
     [
      "सद-रग-ए-जाँ",
      "सौ जान-रगें"
     ],
     [
      "जादा-आसा",
      "रास्ते की तरह"
     ],
     [
      "वक़्फ़-ए-नश्तर-ज़ार",
      "नश्तरों के मैदान को वक़्फ़"
     ]
    ],
    "ur": [
     [
      "خیال آباد",
      "خیال کا شہر"
     ],
     [
      "سودائے سرِ مژگانِ دوست",
      "دوست کی پلکوں کے سروں کا جنون"
     ],
     [
      "صد رگِ جاں",
      "سو جان رگیں"
     ],
     [
      "جادہ آسا",
      "راستے کی طرح"
     ],
     [
      "وقفِ نشتر زار",
      "نشتروں کے میدان کو وقف"
     ]
    ]
   }
  },
  {
   "en": "So thoroughly has desolation overturned faith and unbelief that the dust of the Sanctuary's desert reaches all the way to the lane of the sacred-thread. His ruin has so jumbled belief and disbelief that the holy dust of the Kaaba blows right into the infidels' quarter — the two realms merged. A famous verse.",
   "hi": "बस-कि (इस क़दर) वीरानी से कुफ़्र-ओ-दीं (कुफ़्र और ईमान) ज़ेर-ओ-ज़बर (उलट-पुलट) हुए कि गर्द-ए-सहरा-ए-हरम (हरम के सहरा की धूल) ता-कूचा-ए-ज़ुन्नार (ज़ुन्नार की गली तक) है। मेरी वीरानी ने कुफ़्र-ओ-ईमान यूँ उलट दिए कि हरम के सहरा की धूल काफ़िरों की गली तक पहुँच गई — दोनों आलम एक। मशहूर शेर।",
   "ur": "بس کہ (اس قدر) ویرانی سے کفر و دیں (کفر اور ایمان) زیر و زبر (الٹ پلٹ) ہوئے کہ گردِ صحرائے حرم (حرم کے صحرا کی دھول) تا کوچۂ زنار (زنار کی گلی تک) ہے۔ میری ویرانی نے کفر و ایمان یوں الٹ دیے کہ حرم کے صحرا کی دھول کافروں کی گلی تک پہنچ گئی — دونوں عالم ایک۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "bas-ki",
      "inasmuch as, so much that"
     ],
     [
      "virani",
      "desolation"
     ],
     [
      "kufr-o-din",
      "unbelief and faith"
     ],
     [
      "zer-o-zabar",
      "turned upside down, jumbled"
     ],
     [
      "gard-e-sahra-e-haram",
      "the dust of the Sanctuary's desert"
     ],
     [
      "kucha-e-zunnar",
      "the lane of the sacred-thread (the infidels' quarter)"
     ]
    ],
    "hi": [
     [
      "बस-कि",
      "इस क़दर"
     ],
     [
      "वीरानी",
      "उजाड़, बर्बादी"
     ],
     [
      "कुफ़्र-ओ-दीं",
      "कुफ़्र और ईमान"
     ],
     [
      "ज़ेर-ओ-ज़बर",
      "उलट-पुलट"
     ],
     [
      "गर्द-ए-सहरा-ए-हरम",
      "हरम के सहरा की धूल"
     ],
     [
      "कूचा-ए-ज़ुन्नार",
      "ज़ुन्नार की गली"
     ]
    ],
    "ur": [
     [
      "بس کہ",
      "اس قدر"
     ],
     [
      "ویرانی",
      "اجاڑ، بربادی"
     ],
     [
      "کفر و دیں",
      "کفر اور ایمان"
     ],
     [
      "زیر و زبر",
      "الٹ پلٹ"
     ],
     [
      "گردِ صحرائے حرم",
      "حرم کے صحرا کی دھول"
     ],
     [
      "کوچۂ زنار",
      "زنار کی گلی"
     ]
    ]
   }
  },
  {
   "en": "O frenzied head, between the indulgence of love and the keeping of honour: on one side is madness, on the other the obligation of the turban. His mad head is torn — on one side passion that would tear his collar, on the other the duty to keep on the turban of respectability.",
   "hi": "ऐ सर-ए-शोरीदा (परेशान/दीवाने सर), नाज़-ए-इश्क़ (इश्क़ का नाज़) और पास-ए-आबरू (इज़्ज़त की पासदारी): एक तरफ़ सौदा (जुनून) और एक तरफ़ मिन्नत-ए-दस्तार (पगड़ी का बोझ/एहसान) है। ऐ दीवाने सर, दो तरफ़ खिंचा — एक ओर इश्क़ का जुनून, दूसरी ओर आबरू की पगड़ी सँभालने की मजबूरी।",
   "ur": "اے سرِ شوریدہ (پریشان/دیوانے سر)، نازِ عشق (عشق کا ناز) اور پاسِ آبرو (عزت کی پاسداری): ایک طرف سودا (جنون) اور ایک طرف منتِ دستار (پگڑی کا بوجھ/احسان) ہے۔ اے دیوانے سر، دو طرف کھنچا — ایک اور عشق کا جنون، دوسری اور آبرو کی پگڑی سنبھالنے کی مجبوری۔",
   "words": {
    "en": [
     [
      "sar-e-shorida",
      "the frenzied head"
     ],
     [
      "naz-e-ishq",
      "the indulgence of love"
     ],
     [
      "pas-e-abru",
      "regard for honour"
     ],
     [
      "sauda",
      "madness"
     ],
     [
      "minnat-e-dastar",
      "the obligation of the turban (honour)"
     ]
    ],
    "hi": [
     [
      "सर-ए-शोरीदा",
      "परेशान/दीवाना सर"
     ],
     [
      "नाज़-ए-इश्क़",
      "इश्क़ का नाज़"
     ],
     [
      "पास-ए-आबरू",
      "इज़्ज़त की पासदारी"
     ],
     [
      "सौदा",
      "जुनून"
     ],
     [
      "मिन्नत-ए-दस्तार",
      "पगड़ी का बोझ/एहसान"
     ]
    ],
    "ur": [
     [
      "سرِ شوریدہ",
      "پریشان/دیوانہ سر"
     ],
     [
      "نازِ عشق",
      "عشق کا ناز"
     ],
     [
      "پاسِ آبرو",
      "عزت کی پاسداری"
     ],
     [
      "سودا",
      "جنون"
     ],
     [
      "منتِ دستار",
      "پگڑی کا بوجھ/احسان"
     ]
    ]
   }
  },
  {
   "en": "In union the heart keeps a strange sort of waiting; yet some fresh turmoil is needed for the plundering of desire. Even in union longing persists, oddly unsatisfied — to sack and exhaust desire itself, a new calamity is required, for mere union will not do. A subtle verse.",
   "hi": "वस्ल (मिलन) में भी दिल इंतिज़ार-ए-तुर्फ़ा (एक अजीब इंतज़ार) रखता है; मगर ताराज-ए-तमन्ना (तमन्ना की लूट/ख़ात्मे) के लिए फ़ित्ना (कोई नया हंगामा) दरकार (ज़रूरी) है। मिलन में भी दिल अजब तौर पर मुंतज़िर रहे; पर तमन्ना को लूटकर ख़त्म करने को कोई नया फ़ित्ना चाहिए — महज़ वस्ल काफ़ी नहीं। बारीक शेर।",
   "ur": "وصل (ملن) میں بھی دل انتظارِ طرفہ (ایک عجیب انتظار) رکھتا ہے؛ مگر تاراجِ تمنا (تمنا کی لوٹ/خاتمے) کے لیے فتنہ (کوئی نیا ہنگامہ) درکار (ضروری) ہے۔ ملن میں بھی دل عجب طور پر منتظر رہے؛ پر تمنا کو لوٹ کر ختم کرنے کو کوئی نیا فتنہ چاہیے — محض وصل کافی نہیں۔ باریک شعر۔",
   "words": {
    "en": [
     [
      "vasl",
      "union"
     ],
     [
      "intizar-e-turfa",
      "a strange/novel waiting"
     ],
     [
      "fitna",
      "mischief, upheaval, calamity"
     ],
     [
      "taraj-e-tamanna",
      "the plundering of desire"
     ],
     [
      "darkar",
      "needed, required"
     ]
    ],
    "hi": [
     [
      "वस्ल",
      "मिलन"
     ],
     [
      "इंतिज़ार-ए-तुर्फ़ा",
      "अजीब इंतज़ार"
     ],
     [
      "फ़ित्ना",
      "हंगामा, आफ़त"
     ],
     [
      "ताराज-ए-तमन्ना",
      "तमन्ना की लूट/ख़ात्मा"
     ],
     [
      "दरकार",
      "ज़रूरी"
     ]
    ],
    "ur": [
     [
      "وصل",
      "ملن"
     ],
     [
      "انتظارِ طرفہ",
      "عجیب انتظار"
     ],
     [
      "فتنہ",
      "ہنگامہ، آفت"
     ],
     [
      "تاراجِ تمنا",
      "تمنا کی لوٹ/خاتمہ"
     ],
     [
      "درکار",
      "ضروری"
     ]
    ]
   }
  },
  {
   "en": "Whole households are trampled by the mischief of my claim, Asad; the mere shadow of a wall becomes a flood sweeping away doors and walls. The sheer audacity of his claim lays homes to waste — ruin radiates so wildly that even a wall's shadow turns into a deluge. The closing verse.",
   "hi": "असद, शोख़ी-ए-दा'वे (दावे की शोख़ी/जुर्रत) से ख़ानमाँ-हा (घर-बार) पाएमाल (रौंदे) हैं; साया-ए-दीवार (दीवार का साया) ही सैलाब-ए-दर-ओ-दीवार (दर-ओ-दीवार का सैलाब) है। मेरे दावे की गुस्ताख़ी से पूरे घर उजड़े; यहाँ तक कि दीवार का साया भी दर-ओ-दीवार बहा ले जाने वाला सैलाब बन जाए। मक़ता।",
   "ur": "اسد، شوخیِ دعوے (دعوے کی شوخی/جرأت) سے خانماں ہا (گھر بار) پائمال (روندے) ہیں؛ سایۂ دیوار (دیوار کا سایہ) ہی سیلابِ در و دیوار (در و دیوار کا سیلاب) ہے۔ میرے دعوے کی گستاخی سے پورے گھر اجڑے؛ یہاں تک کہ دیوار کا سایہ بھی در و دیوار بہا لے جانے والا سیلاب بن جائے۔ مقطع۔",
   "words": {
    "en": [
     [
      "khanmaN-ha",
      "households, homes"
     ],
     [
      "paemal",
      "trampled, laid waste"
     ],
     [
      "shokhi-e-da've",
      "the mischief/boldness of the claim"
     ],
     [
      "saya-e-divar",
      "the shadow of the wall"
     ],
     [
      "sailab-e-dar-o-divar",
      "a flood (sweeping) doors and walls"
     ]
    ],
    "hi": [
     [
      "ख़ानमाँ-हा",
      "घर-बार"
     ],
     [
      "पाएमाल",
      "रौंदे गए"
     ],
     [
      "शोख़ी-ए-दा'वे",
      "दावे की जुर्रत"
     ],
     [
      "साया-ए-दीवार",
      "दीवार का साया"
     ],
     [
      "सैलाब-ए-दर-ओ-दीवार",
      "दर-ओ-दीवार का सैलाब"
     ]
    ],
    "ur": [
     [
      "خانماں ہا",
      "گھر بار"
     ],
     [
      "پائمال",
      "روندے گئے"
     ],
     [
      "شوخیِ دعوے",
      "دعوے کی جرأت"
     ],
     [
      "سایۂ دیوار",
      "دیوار کا سایہ"
     ],
     [
      "سیلابِ در و دیوار",
      "در و دیوار کا سیلاب"
     ]
    ]
   }
  }
 ],
 "113": [
  {
   "en": "Open up and be candid with me one day, over the wine — or else, one day, I'll make the excuse of drunkenness and tease you into it. He coaxes the beloved to drop her reserve while drinking; failing that, he'll use being drunk as a pretext to make advances.",
   "hi": "किसी दिन मय-नोशी के वक़्त मुझ से खुल जाओ — वरना किसी दिन हम मस्ती का बहाना बनाकर छेड़ ही देंगे। वो महबूब को शराब के दौरान झिझक छोड़ने को उकसाते हैं; न माने तो नशे के बहाने छेड़छाड़ कर बैठेंगे।",
   "ur": "کسی دن مے نوشی کے وقت مجھ سے کھل جاؤ — ورنہ کسی دن ہم مستی کا بہانہ بنا کر چھیڑ ہی دیں گے۔ وہ محبوب کو شراب کے دوران جھجک چھوڑنے کو اکساتے ہیں؛ نہ مانے تو نشے کے بہانے چھیڑ چھاڑ کر بیٹھیں گے۔",
   "words": {
    "en": [
     [
      "mai-parasti",
      "wine-worship, drinking"
     ],
     [
      "uzr-e-masti",
      "the excuse of being drunk"
     ]
    ],
    "hi": [
     [
      "मय-परस्ती",
      "मय-नोशी, शराब पीना"
     ],
     [
      "उज़्र-ए-मस्ती",
      "नशे का बहाना"
     ]
    ],
    "ur": [
     [
      "مے پرستی",
      "مے نوشی، شراب پینا"
     ],
     [
      "عذرِ مستی",
      "نشے کا بہانہ"
     ]
    ]
   }
  },
  {
   "en": "Do not be vain about the soaring height of the edifice of the world of possibility — in the fortune of this loftiness lies a fall, one day. However grand the contingent world's structure, such heights are fated to collapse.",
   "hi": "आलम-ए-इमकाँ की इमारत की बुलंदी पर घमंड न कर — इस ऊँचाई की क़िस्मत में एक दिन पस्ती (गिरावट) है। मुमकिनात की दुनिया की इमारत कितनी ही ऊँची हो, ऐसी बुलंदियाँ एक दिन गिरने को बनी हैं।",
   "ur": "عالمِ امکاں کی عمارت کی بلندی پر گھمنڈ نہ کر — اس اونچائی کی قسمت میں ایک دن پستی (گراوٹ) ہے۔ ممکنات کی دنیا کی عمارت کتنی ہی اونچی ہو، ایسی بلندیاں ایک دن گرنے کو بنی ہیں۔",
   "words": {
    "en": [
     [
      "gharra",
      "vanity, conceit"
     ],
     [
      "auj",
      "the zenith, highest point"
     ],
     [
      "alam-e-imkan",
      "the world of contingency/possibility"
     ],
     [
      "pasti",
      "lowness, a fall"
     ]
    ],
    "hi": [
     [
      "ग़र्रा",
      "घमंड, गुरूर"
     ],
     [
      "औज",
      "बुलंदी, शिखर"
     ],
     [
      "आलम-ए-इमकाँ",
      "मुमकिनात की दुनिया"
     ],
     [
      "पस्ती",
      "नीचाई, गिरावट"
     ]
    ],
    "ur": [
     [
      "غرہ",
      "گھمنڈ، غرور"
     ],
     [
      "اوج",
      "بلندی، عروج"
     ],
     [
      "عالمِ امکاں",
      "ممکنات کی دنیا"
     ],
     [
      "پستی",
      "نیچائی، گراوٹ"
     ]
    ]
   }
  },
  {
   "en": "We used to drink our wine on credit — but we always knew, yes, that our penniless revelry would show its colours one day. A celebrated verse: he caroused on borrowed money, certain his cheerful destitution would, sooner or later, bear its fruit (or exact its price).",
   "hi": "हम क़र्ज़ की शराब पीते थे, लेकिन समझते थे कि हाँ, एक दिन हमारी फ़ाक़ा-मस्ती रंग लाएगी। एक मशहूर शेर: उधार की मय पर मस्ती करते रहे, इस यक़ीन से कि ये ख़ुश-हाल फ़ाक़ाकशी एक दिन अपना असर ज़रूर दिखाएगी।",
   "ur": "ہم قرض کی شراب پیتے تھے، لیکن سمجھتے تھے کہ ہاں، ایک دن ہماری فاقہ مستی رنگ لائے گی۔ ایک مشہور شعر: ادھار کی مے پر مستی کرتے رہے، اس یقین سے کہ یہ خوش حال فاقہ کشی ایک دن اپنا اثر ضرور دکھائے گی۔",
   "words": {
    "en": [
     [
      "qarz",
      "a loan, debt"
     ],
     [
      "faqa-masti",
      "cheerful destitution, revelry amid starvation"
     ],
     [
      "rang lana",
      "to show its colour, to bear fruit"
     ]
    ],
    "hi": [
     [
      "क़र्ज़",
      "उधार, ऋण"
     ],
     [
      "फ़ाक़ा-मस्ती",
      "भूखे रहकर भी मस्ती, ख़ुश-हाल ग़ुरबत"
     ],
     [
      "रंग लाना",
      "असर दिखाना, फल देना"
     ]
    ],
    "ur": [
     [
      "قرض",
      "ادھار، قرض"
     ],
     [
      "فاقہ مستی",
      "فاقے میں بھی مستی، خوش حال غربت"
     ],
     [
      "رنگ لانا",
      "اثر دکھانا، پھل دینا"
     ]
    ]
   }
  },
  {
   "en": "Treasure even the songs of grief, O heart — this instrument of existence will fall silent one day. Value sorrow's music while it lasts, for the very music of being will one day go mute.",
   "hi": "ऐ दिल, ग़म के नग़्मों को भी ग़नीमत जान — ये हस्ती का साज़ एक दिन बे-आवाज़ हो जाएगा। दुख की धुन भी क़ीमती है, क्योंकि ज़िंदगी का साज़ एक दिन ख़ामोश हो जाएगा।",
   "ur": "اے دل، غم کے نغموں کو بھی غنیمت جان — یہ ہستی کا ساز ایک دن بے آواز ہو جائے گا۔ دکھ کی دھن بھی قیمتی ہے، کیونکہ زندگی کا ساز ایک دن خاموش ہو جائے گا۔",
   "words": {
    "en": [
     [
      "naghma-ha-e-gham",
      "the songs of grief"
     ],
     [
      "ghanimat",
      "a thing to be prized"
     ],
     [
      "saz-e-hasti",
      "the instrument/music of existence"
     ]
    ],
    "hi": [
     [
      "नग़्मा-हा-ए-ग़म",
      "ग़म के नग़्मे"
     ],
     [
      "ग़नीमत",
      "क़ीमती, ग़नीमत"
     ],
     [
      "साज़-ए-हस्ती",
      "ज़िंदगी का साज़"
     ]
    ],
    "ur": [
     [
      "نغمہ ہائے غم",
      "غم کے نغمے"
     ],
     [
      "غنیمت",
      "قیمتی، غنیمت"
     ],
     [
      "سازِ ہستی",
      "زندگی کا ساز"
     ]
    ]
   }
  },
  {
   "en": "Rough-and-tumble is not the way of that embodiment of coquetry — it was I myself, Ghalib, who once took the first liberty. The dainty beloved is not given to scuffling; if there was any roughness between us, Ghalib was the one who started it. A playful close.",
   "hi": "धौल-धप्पा उस सरापा-नाज़ का तरीक़ा नहीं — ग़ालिब, पहल तो हम ही कर बैठे थे एक दिन। वो नज़ाकत की मूरत झगड़ा-मारपीट नहीं जानती; अगर कोई छेड़छाड़ हुई तो शुरुआत ख़ुद ग़ालिब ने की थी। एक शरारती मक़ता।",
   "ur": "دھول دھپا اس سراپا ناز کا طریقہ نہیں — غالب، پہل تو ہم ہی کر بیٹھے تھے ایک دن۔ وہ نزاکت کی مورت جھگڑا مار پیٹ نہیں جانتی؛ اگر کوئی چھیڑ چھاڑ ہوئی تو شروعات خود غالب نے کی تھی۔ ایک شرارتی مقطع۔",
   "words": {
    "en": [
     [
      "dhaul-dhappa",
      "cuffs and blows, rough play"
     ],
     [
      "sarapa-naz",
      "coquetry from head to foot, the embodiment of grace"
     ],
     [
      "pesh-dasti",
      "taking the first move, forestalling"
     ]
    ],
    "hi": [
     [
      "धौल-धप्पा",
      "मार-पीट, छेड़छाड़"
     ],
     [
      "सरापा-नाज़",
      "सिर से पैर तक नाज़, नज़ाकत की मूरत"
     ],
     [
      "पेश-दस्ती",
      "पहल करना, पहले हाथ डालना"
     ]
    ],
    "ur": [
     [
      "دھول دھپا",
      "مار پیٹ، چھیڑ چھاڑ"
     ],
     [
      "سراپا ناز",
      "سر سے پاؤں تک ناز، نزاکت کی مورت"
     ],
     [
      "پیش دستی",
      "پہل کرنا، پہلے ہاتھ ڈالنا"
     ]
    ]
   }
  }
 ],
 "114": [
  {
   "en": "The good and the lovely should be loved as much as they deserve; and if they were to desire you in return — then what more could anyone want? Love the worthy as they merit; were the beloved to love back, no wish would be left at all. The opening verse.",
   "hi": "अच्छों (हसीनों) को उतना ही चाहिए जितना वो चाहने के लायक़ हैं; और अगर वो भी चाहने लगें — तो फिर और क्या चाहिए? क़ाबिल को उसके हक़ के मुताबिक़ चाहो; महबूब भी चाहने लगे तो कोई आरज़ू बाक़ी नहीं रहती। मतला।",
   "ur": "اچھوں (حسینوں) کو اتنا ہی چاہیے جتنا وہ چاہنے کے لائق ہیں؛ اور اگر وہ بھی چاہنے لگیں — تو پھر اور کیا چاہیے؟ قابل کو اس کے حق کے مطابق چاہو؛ محبوب بھی چاہنے لگے تو کوئی آرزو باقی نہیں رہتی۔ مطلع۔",
   "words": {
    "en": [
     [
      "achchhe",
      "the good/beautiful ones"
     ],
     [
      "chahiye",
      "ought to / is needed / to desire"
     ]
    ],
    "hi": [
     [
      "अच्छे",
      "हसीन, नेक लोग"
     ],
     [
      "चाहिए",
      "ज़रूरत है / चाहना"
     ]
    ],
    "ur": [
     [
      "اچھے",
      "حسین، نیک لوگ"
     ],
     [
      "چاہیے",
      "ضرورت ہے / چاہنا"
     ]
    ]
   }
  },
  {
   "en": "One must keep away from the company of carousers; in place of wine, one should rather withdraw oneself. Better to pull back from the drinkers' circle and from wine itself — a piece of counsel Ghalib offers with a straight face.",
   "hi": "रिंदों (शराबियों) की सोहबत से बचना वाजिब है; मय की जगह अपने आप को ही खींच लेना (परहेज़) चाहिए। शराबियों की महफ़िल और मय दोनों से किनारा बेहतर — ग़ालिब की ज़बानी एक संजीदा-सी नसीहत।",
   "ur": "رندوں (شرابیوں) کی صحبت سے بچنا واجب ہے؛ مے کی جگہ اپنے آپ کو ہی کھینچ لینا (پرہیز) چاہیے۔ شرابیوں کی محفل اور مے دونوں سے کنارہ بہتر — غالب کی زبانی ایک سنجیدہ سی نصیحت۔",
   "words": {
    "en": [
     [
      "sohbat-e-rindan",
      "the company of carousers"
     ],
     [
      "hazar",
      "avoidance, keeping away"
     ],
     [
      "ja-e-mai",
      "in place of wine"
     ]
    ],
    "hi": [
     [
      "सोहबत-ए-रिंदाँ",
      "शराबियों की संगत"
     ],
     [
      "हज़र",
      "परहेज़, बचना"
     ],
     [
      "जा-ए-मय",
      "मय के बदले"
     ]
    ],
    "ur": [
     [
      "صحبتِ رنداں",
      "شرابیوں کی سنگت"
     ],
     [
      "حذر",
      "پرہیز، بچنا"
     ],
     [
      "جائے مے",
      "مے کے بدلے"
     ]
    ]
   }
  },
  {
   "en": "What had my heart imagined loving you would be? Now, at last, I must get even that explained by it. He badly misjudged what loving her entailed; now he must take his own heart to account for it.",
   "hi": "तुझे चाहने को दिल ने क्या समझा था? आख़िरकार अब इससे भी समझना (हिसाब लेना) पड़ेगा। इश्क़ का अंजाम दिल ने ग़लत आँका; अब ख़ुद अपने दिल से इसकी सफ़ाई माँगनी होगी।",
   "ur": "تجھے چاہنے کو دل نے کیا سمجھا تھا؟ آخرکار اب اس سے بھی سمجھنا (حساب لینا) پڑے گا۔ عشق کا انجام دل نے غلط آنکا؛ اب خود اپنے دل سے اس کی صفائی مانگنی ہوگی۔",
   "words": {
    "en": [
     [
      "bare",
      "at last, finally"
     ],
     [
      "samajhna",
      "to understand; to take to account"
     ]
    ],
    "hi": [
     [
      "बारे",
      "आख़िरकार, अब"
     ],
     [
      "समझना",
      "समझना; हिसाब लेना"
     ]
    ],
    "ur": [
     [
      "بارے",
      "آخرکار، اب"
     ],
     [
      "سمجھنا",
      "سمجھنا؛ حساب لینا"
     ]
    ]
   }
  },
  {
   "en": "Do not tear your collar when it isn't the season of roses; there should be some cue from that side too. Don't rend your garment in madness out of season — wait for a fitting signal (from spring, or from the beloved).",
   "hi": "गुल के मौसम के बग़ैर गिरेबान मत फाड़; कुछ उधर (मौसम/महबूब) की ओर से भी इशारा चाहिए। बे-मौसम जुनून में कपड़ा मत चाक कर — पहले कोई मुनासिब इशारा तो आए।",
   "ur": "گل کے موسم کے بغیر گریبان مت پھاڑ؛ کچھ ادھر (موسم/محبوب) کی اور سے بھی اشارہ چاہیے۔ بے موسم جنون میں کپڑا مت چاک کر — پہلے کوئی مناسب اشارہ تو آئے۔",
   "words": {
    "en": [
     [
      "chaak karna",
      "to rend, to tear"
     ],
     [
      "jaib",
      "the collar of the shirt"
     ],
     [
      "ayyam-e-gul",
      "the days of the rose, springtime"
     ]
    ],
    "hi": [
     [
      "चाक करना",
      "फाड़ना"
     ],
     [
      "जैब",
      "गिरेबान"
     ],
     [
      "अय्याम-ए-गुल",
      "गुल के दिन, बहार"
     ]
    ],
    "ur": [
     [
      "چاک کرنا",
      "پھاڑنا"
     ],
     [
      "جیب",
      "گریبان"
     ],
     [
      "ایامِ گل",
      "گل کے دن، بہار"
     ]
    ]
   }
  },
  {
   "en": "Estrangement is merely a veil drawn over friendship; you really should give up hiding your face from me. Her coldness is only a mask for affection — so she ought to stop concealing herself.",
   "hi": "बेगानगी (अजनबियत) तो दोस्ती का पर्दा भर है; अब हम से मुँह छुपाना छोड़ देना चाहिए। उसकी बे-रुख़ी महज़ मोहब्बत का नक़ाब है, सो उसे छुपना छोड़ देना चाहिए।",
   "ur": "بیگانگی (اجنبیت) تو دوستی کا پردہ بھر ہے؛ اب ہم سے منہ چھپانا چھوڑ دینا چاہیے۔ اس کی بے رخی محض محبت کا نقاب ہے، سو اسے چھپنا چھوڑ دینا چاہیے۔",
   "words": {
    "en": [
     [
      "begangi",
      "estrangement, aloofness"
     ],
     [
      "parda",
      "a veil, a screen"
     ]
    ],
    "hi": [
     [
      "बेगानगी",
      "अजनबियत, बे-रुख़ी"
     ],
     [
      "पर्दा",
      "नक़ाब, ओट"
     ]
    ],
    "ur": [
     [
      "بیگانگی",
      "اجنبیت، بے رخی"
     ],
     [
      "پردہ",
      "نقاب، اوٹ"
     ]
    ]
   }
  },
  {
   "en": "My enmity has been the ruin of the rival — one really must see what a formidable enemy I am. A wry boast: his hostility alone undid the rival; behold the sheer force of his enmity.",
   "hi": "मेरी दुश्मनी ने ग़ैर (रक़ीब) को तबाह कर दिया — ज़रा देखिए तो मैं कितना बड़ा दुश्मन हूँ। एक तंज़िया फ़ख़्र: महज़ उनकी अदावत ने रक़ीब को मिटा दिया; देखो तो सही इस दुश्मनी की ताक़त।",
   "ur": "میری دشمنی نے غیر (رقیب) کو تباہ کر دیا — ذرا دیکھیے تو میں کتنا بڑا دشمن ہوں۔ ایک طنزیہ فخر: محض ان کی عداوت نے رقیب کو مٹا دیا؛ دیکھو تو سہی اس دشمنی کی طاقت۔",
   "words": {
    "en": [
     [
      "dushmani",
      "enmity"
     ],
     [
      "ghair",
      "the other, the rival"
     ]
    ],
    "hi": [
     [
      "दुश्मनी",
      "अदावत"
     ],
     [
      "ग़ैर",
      "रक़ीब, दूसरा"
     ]
    ],
    "ur": [
     [
      "دشمنی",
      "عداوت"
     ],
     [
      "غیر",
      "رقیب، دوسرا"
     ]
    ]
   }
  },
  {
   "en": "What good is my own effort in bringing about my disgrace? For real scandal, the beloved herself must be the one stirring up the uproar. His striving cannot make him notorious; only the beloved raising a scene truly disgraces — and so fulfils — him.",
   "hi": "अपनी रुस्वाई में मेरी कोशिश क्या चलती है? असली हंगामे के लिए तो यार को ही फ़साद बरपा करना होगा। अपनी सई से बदनामी नहीं होती; महबूब ख़ुद हंगामा खड़ा करे, तभी सच्ची रुस्वाई (और मुराद) मिले।",
   "ur": "اپنی رسوائی میں میری کوشش کیا چلتی ہے؟ اصلی ہنگامے کے لیے تو یار کو ہی فساد برپا کرنا ہوگا۔ اپنی سعی سے بدنامی نہیں ہوتی؛ محبوب خود ہنگامہ کھڑا کرے، تبھی سچی رسوائی (اور مراد) ملے۔",
   "words": {
    "en": [
     [
      "rusvai",
      "disgrace, scandal"
     ],
     [
      "sai",
      "effort, striving"
     ],
     [
      "hangama-ara",
      "one who stirs up an uproar"
     ]
    ],
    "hi": [
     [
      "रुस्वाई",
      "बदनामी"
     ],
     [
      "सई",
      "कोशिश"
     ],
     [
      "हंगामा-आरा",
      "हंगामा खड़ा करने वाला"
     ]
    ],
    "ur": [
     [
      "رسوائی",
      "بدنامی"
     ],
     [
      "سعی",
      "کوشش"
     ],
     [
      "ہنگامہ آرا",
      "ہنگامہ کھڑا کرنے والا"
     ]
    ]
   }
  },
  {
   "en": "One whose every hope hangs on dying — you must see the depth of that person's despair. For a man whose only hope rests on death, imagine how total his hopelessness must be in life.",
   "hi": "जिसकी उम्मीद मरने पर टिकी हो — उसकी ना-उम्मीदी ज़रा देखिए। जिसका इकलौता आसरा मौत हो, उसकी ज़िंदगी की मायूसी कितनी गहरी होगी, अंदाज़ा कीजिए।",
   "ur": "جس کی امید مرنے پر ٹکی ہو — اس کی ناامیدی ذرا دیکھیے۔ جس کا اکلوتا آسرا موت ہو، اس کی زندگی کی مایوسی کتنی گہری ہوگی، اندازہ کیجیے۔",
   "words": {
    "en": [
     [
      "munhasir",
      "dependent on, resting on"
     ],
     [
      "na-umidi",
      "hopelessness, despair"
     ]
    ],
    "hi": [
     [
      "मुनहसिर",
      "आधारित, टिका हुआ"
     ],
     [
      "ना-उमीदी",
      "मायूसी, निराशा"
     ]
    ],
    "ur": [
     [
      "منحصر",
      "منحصر، ٹکا ہوا"
     ],
     [
      "ناامیدی",
      "مایوسی، نا امیدی"
     ]
    ]
   }
  },
  {
   "en": "O heedless one — for these moon-faced beauties, the lover too needs to be a fine one. To deserve such radiant beloveds, the one who loves them must himself be worthy.",
   "hi": "ऐ ग़ाफ़िल, इन मह-जबीनों (चाँद-से चेहरों) के लिए चाहने वाला भी अच्छा होना चाहिए। ऐसे रौशन महबूबों के क़ाबिल होने को आशिक़ को भी उम्दा होना चाहिए।",
   "ur": "اے غافل، ان مہ جبینوں (چاند سے چہروں) کے لیے چاہنے والا بھی اچھا ہونا چاہیے۔ ایسے روشن محبوبوں کے قابل ہونے کو عاشق کو بھی عمدہ ہونا چاہیے۔",
   "words": {
    "en": [
     [
      "ghafil",
      "heedless, negligent"
     ],
     [
      "mah-talat",
      "moon-faced, radiant"
     ]
    ],
    "hi": [
     [
      "ग़ाफ़िल",
      "बेख़बर, लापरवाह"
     ],
     [
      "मह-तलअत",
      "चाँद-से चेहरे वाले"
     ]
    ],
    "ur": [
     [
      "غافل",
      "بے خبر، لاپروا"
     ],
     [
      "مہ طلعت",
      "چاند سے چہرے والے"
     ]
    ]
   }
  },
  {
   "en": "You long for the beautiful-faced ones, Asad — but one really ought to take a look at your own face first! Self-mockery: he craves beauties while forgetting his own plain looks. The closing verse.",
   "hi": "असद, तुम ख़ूब-रूओं (हसीनों) को चाहते हो — पर ज़रा अपनी सूरत तो देख लेनी चाहिए! ख़ुद पर तंज़: हसीनों की चाह, और अपनी मामूली शक्ल का ख़याल नहीं। मक़ता।",
   "ur": "اسد، تم خوب روؤں (حسینوں) کو چاہتے ہو — پر ذرا اپنی صورت تو دیکھ لینی چاہیے! خود پر طنز: حسینوں کی چاہ، اور اپنی معمولی شکل کا خیال نہیں۔ مقطع۔",
   "words": {
    "en": [
     [
      "khub-ru",
      "beautiful-faced"
     ],
     [
      "surat",
      "face, visage"
     ]
    ],
    "hi": [
     [
      "ख़ूब-रू",
      "हसीन चेहरे वाले"
     ],
     [
      "सूरत",
      "चेहरा, शक्ल"
     ]
    ],
    "ur": [
     [
      "خوب رو",
      "حسین چہرے والے"
     ],
     [
      "صورت",
      "چہرہ، شکل"
     ]
    ]
   }
  },
  {
   "en": "Let there at least be a heart, if the mind (or pride) is not sound — one needs at least some apparatus to desire with. Even when reason or spirits fail, a heart is the minimum equipment required for longing.",
   "hi": "दिल तो हो, अगर दिमाग़ (होश/ग़ुरूर) ठीक नहीं है; तमन्ना के लिए कुछ तो साज़-ओ-सामान चाहिए। अक़्ल न सही, दिल तो चाहिए — आरज़ू करने का कम-से-कम कोई ज़रिया।",
   "ur": "دل تو ہو، اگر دماغ (ہوش/غرور) ٹھیک نہیں ہے؛ تمنا کے لیے کچھ تو ساز و سامان چاہیے۔ عقل نہ سہی، دل تو چاہیے — آرزو کرنے کا کم از کم کوئی ذریعہ۔",
   "words": {
    "en": [
     [
      "dimagh",
      "the mind; pride/spirits"
     ],
     [
      "asbab-e-tamanna",
      "the means/apparatus of longing"
     ]
    ],
    "hi": [
     [
      "दिमाग़",
      "अक़्ल; ग़ुरूर/होश"
     ],
     [
      "अस्बाब-ए-तमन्ना",
      "आरज़ू का साज़-ओ-सामान"
     ]
    ],
    "ur": [
     [
      "دماغ",
      "عقل؛ غرور/ہوش"
     ],
     [
      "اسبابِ تمنا",
      "آرزو کا ساز و سامان"
     ]
    ]
   }
  }
 ],
 "117": [
  {
   "en": "Beauty was freed from the tussle of amorous glancing after I was gone; at last the cruel ones are at ease, now that I am no more. With the lover gone, beauty need no longer exert its coquettish glances, and the cruel beloveds can finally rest. A wry opening.",
   "hi": "मेरे बाद हुस्न ग़म्ज़े (नाज़-भरी निगाह) की कशाकश से छूट गया; आख़िर अहल-ए-जफ़ा (सितमगर) आराम से हैं मेरे बाद। आशिक़ के जाते ही हुस्न को नाज़-भरी निगाहों की मशक़्क़त न रही, और सितमगर महबूब चैन से हैं। एक तंज़िया मतला।",
   "ur": "میرے بعد حسن غمزے (ناز بھری نگاہ) کی کشاکش سے چھوٹ گیا؛ آخر اہلِ جفا (ستم گر) آرام سے ہیں میرے بعد۔ عاشق کے جاتے ہی حسن کو ناز بھری نگاہوں کی مشقت نہ رہی، اور ستم گر محبوب چین سے ہیں۔ ایک طنزیہ مطلع۔",
   "words": {
    "en": [
     [
      "ghamza",
      "an amorous glance"
     ],
     [
      "kashakash",
      "a tussle, strain"
     ],
     [
      "ahl-e-jafa",
      "the cruel ones"
     ]
    ],
    "hi": [
     [
      "ग़म्ज़ा",
      "नाज़-भरी निगाह"
     ],
     [
      "कशाकश",
      "खींचातानी, मशक़्क़त"
     ],
     [
      "अहल-ए-जफ़ा",
      "सितमगर लोग"
     ]
    ],
    "ur": [
     [
      "غمزہ",
      "ناز بھری نگاہ"
     ],
     [
      "کشاکش",
      "کھینچا تانی، مشقت"
     ],
     [
      "اہلِ جفا",
      "ستم گر لوگ"
     ]
    ]
   }
  },
  {
   "en": "No one was left worthy of the office of devoted love; so style and grace were, as it were, dismissed from their post after me. With the one true lover gone, none was fit to hold love's 'office,' and coquetry itself was retired.",
   "hi": "शेफ़्तगी (इश्क़) के मंसब (ओहदे) के क़ाबिल कोई न रहा; सो मेरे बाद अंदाज़-ओ-अदा की माज़ूली (बरतरफ़ी) हो गई। सच्चा आशिक़ गया तो इश्क़ के ओहदे का कोई हक़दार न बचा, और नाज़-ओ-अदा गोया ओहदे से हटा दिए गए।",
   "ur": "شیفتگی (عشق) کے منصب (عہدے) کے قابل کوئی نہ رہا؛ سو میرے بعد انداز و ادا کی معزولی (برطرفی) ہو گئی۔ سچا عاشق گیا تو عشق کے عہدے کا کوئی حق دار نہ بچا، اور ناز و ادا گویا عہدے سے ہٹا دیے گئے۔",
   "words": {
    "en": [
     [
      "mansab",
      "an office, a rank"
     ],
     [
      "sheftagi",
      "enamoured devotion"
     ],
     [
      "mazuli",
      "dismissal from office"
     ],
     [
      "andaz-o-ada",
      "style and coquetry"
     ]
    ],
    "hi": [
     [
      "मंसब",
      "ओहदा, पद"
     ],
     [
      "शेफ़्तगी",
      "इश्क़ की वारफ़्तगी"
     ],
     [
      "माज़ूली",
      "बरतरफ़ी, पदच्युति"
     ],
     [
      "अंदाज़-ओ-अदा",
      "अंदाज़ और नाज़"
     ]
    ],
    "ur": [
     [
      "منصب",
      "عہدہ، منصب"
     ],
     [
      "شیفتگی",
      "عشق کی وارفتگی"
     ],
     [
      "معزولی",
      "برطرفی، معزولی"
     ],
     [
      "انداز و ادا",
      "انداز اور ناز"
     ]
    ]
   }
  },
  {
   "en": "When a candle is snuffed, smoke rises from it; just so, the flame of love put on black mourning after me. As the extinguished candle gives off dark smoke, the flame of love donned black robes of grief once I was gone.",
   "hi": "शम्अ' बुझती है तो उसमें से धुआँ उठता है; (वैसे ही) शो'ला-ए-इश्क़ मेरे बाद सियह-पोश (मातमी) हो गया। बुझी शमा का काला धुआँ जैसे, इश्क़ की लौ भी मेरे जाने पर काले कपड़े (मातम) पहन बैठी।",
   "ur": "شمع بجھتی ہے تو اس میں سے دھواں اٹھتا ہے؛ (ویسے ہی) شعلۂ عشق میرے بعد سیہ پوش (ماتمی) ہو گیا۔ بجھی شمع کا کالا دھواں جیسے، عشق کی لو بھی میرے جانے پر کالے کپڑے (ماتم) پہن بیٹھی۔",
   "words": {
    "en": [
     [
      "shama",
      "a candle"
     ],
     [
      "shola-e-ishq",
      "the flame of love"
     ],
     [
      "siyah-posh",
      "clothed in black, in mourning"
     ]
    ],
    "hi": [
     [
      "शम्अ'",
      "मोमबत्ती, शमा"
     ],
     [
      "शो'ला-ए-इश्क़",
      "इश्क़ की लौ"
     ],
     [
      "सियह-पोश",
      "काले कपड़ों में, मातमी"
     ]
    ],
    "ur": [
     [
      "شمع",
      "شمع"
     ],
     [
      "شعلۂ عشق",
      "عشق کی لو"
     ],
     [
      "سیہ پوش",
      "کالے کپڑوں میں، ماتمی"
     ]
    ]
   }
  },
  {
   "en": "My heart bleeds even in the dust over the plight of the idols — that is, their nails came to need henna after me. From the very grave he grieves for the beloveds: with him gone, no lover's blood reddens their nails, so now they must make do with henna.",
   "hi": "ख़ाक में (क़ब्र में) भी मेरा दिल बुताँ (महबूबों) के अहवाल पर ख़ून है — या'नी मेरे बाद उनके नाख़ुन हिना के मुहताज हो गए। क़ब्र से भी वो महबूबों के लिए दुखी: उनके जाने पर कोई आशिक़ का ख़ून नाख़ुन सुर्ख़ न करे, सो अब हिना की ज़रूरत।",
   "ur": "خاک میں (قبر میں) بھی میرا دل بتاں (محبوبوں) کے احوال پر خون ہے — یعنی میرے بعد ان کے ناخن حنا کے محتاج ہو گئے۔ قبر سے بھی وہ محبوبوں کے لیے دکھی: ان کے جانے پر کوئی عاشق کا خون ناخن سرخ نہ کرے، سو اب حنا کی ضرورت۔",
   "words": {
    "en": [
     [
      "ahval-e-butan",
      "the state of the idols (beloveds)"
     ],
     [
      "nakhun",
      "fingernails"
     ],
     [
      "muhtaj-e-hina",
      "in need of henna"
     ]
    ],
    "hi": [
     [
      "अहवाल-ए-बुताँ",
      "महबूबों का हाल"
     ],
     [
      "नाख़ुन",
      "नाख़ून"
     ],
     [
      "मुहताज-ए-हिना",
      "हिना के मोहताज"
     ]
    ],
    "ur": [
     [
      "احوالِ بتاں",
      "محبوبوں کا حال"
     ],
     [
      "ناخن",
      "ناخن"
     ],
     [
      "محتاجِ حنا",
      "حنا کے محتاج"
     ]
    ]
   }
  },
  {
   "en": "There is no fit place left to display the very art of cruelty; her coquettish glance is cross even with the kohl after me. With no lover to be cruel to, her tyranny has nowhere to show itself, and her amorous eye is annoyed even at its own kohl — mere useless adornment now.",
   "hi": "जौहर-ए-बेदाद (सितम के हुनर) को पेश करने की कोई जगह नहीं रही; मेरे बाद निगाह-ए-नाज़ सुरमे से भी ख़फ़ा है। अब कोई आशिक़ ही नहीं जिस पर सितम आज़माया जाए; सो नाज़-भरी आँख सुरमे से भी नाराज़ — बेकार का सिंगार।",
   "ur": "جوہرِ بے داد (ستم کے ہنر) کو پیش کرنے کی کوئی جگہ نہیں رہی؛ میرے بعد نگاہِ ناز سرمے سے بھی خفا ہے۔ اب کوئی عاشق ہی نہیں جس پر ستم آزمایا جائے؛ سو ناز بھری آنکھ سرمے سے بھی ناراض — بے کار کا سنگار۔",
   "words": {
    "en": [
     [
      "jauhar-e-bedad",
      "the essence/skill of cruelty"
     ],
     [
      "nigah-e-naz",
      "coquettish glance"
     ],
     [
      "surma",
      "kohl, collyrium"
     ],
     [
      "khafa",
      "displeased, cross"
     ]
    ],
    "hi": [
     [
      "जौहर-ए-बेदाद",
      "सितम का हुनर"
     ],
     [
      "निगह-ए-नाज़",
      "नाज़-भरी निगाह"
     ],
     [
      "सुरमा",
      "काजल, सुरमा"
     ],
     [
      "ख़फ़ा",
      "नाराज़"
     ]
    ],
    "ur": [
     [
      "جوہرِ بے داد",
      "ستم کا ہنر"
     ],
     [
      "نگہِ ناز",
      "ناز بھری نگاہ"
     ],
     [
      "سرمہ",
      "کاجل، سرمہ"
     ],
     [
      "خفا",
      "ناراض"
     ]
    ]
   }
  },
  {
   "en": "For the people of madness, madness itself is now a farewell embrace; the torn collar parts from frenzy after me. With him gone, madness bids its own farewell to the mad, and the rent collar — the very badge of frenzy — is left parted from it.",
   "hi": "अहल-ए-जुनूँ (दीवानों) के लिए अब जुनून ख़ुद आग़ोश-ए-विदाअ (विदा की गोद) है; मेरे बाद गरेबाँ चाक होकर (जुनून से) जुदा हो जाता है। मेरे जाने पर जुनून दीवानों को अलविदा कहता है, और चाक गरेबाँ — जुनून की निशानी — उससे अलग रह जाता है।",
   "ur": "اہلِ جنوں (دیوانوں) کے لیے اب جنون خود آغوشِ وداع (وداع کی گود) ہے؛ میرے بعد گریباں چاک ہو کر (جنون سے) جدا ہو جاتا ہے۔ میرے جانے پر جنون دیوانوں کو الوداع کہتا ہے، اور چاک گریباں — جنون کی نشانی — اس سے الگ رہ جاتا ہے۔",
   "words": {
    "en": [
     [
      "aghosh-e-vida",
      "the embrace of farewell"
     ],
     [
      "chaak",
      "torn, rent"
     ],
     [
      "gareban",
      "the collar"
     ]
    ],
    "hi": [
     [
      "आग़ोश-ए-विदाअ",
      "विदा की गोद"
     ],
     [
      "चाक",
      "फटा हुआ"
     ],
     [
      "गरेबाँ",
      "गिरेबान, कॉलर"
     ]
    ],
    "ur": [
     [
      "آغوشِ وداع",
      "وداع کی گود"
     ],
     [
      "چاک",
      "پھٹا ہوا"
     ],
     [
      "گریباں",
      "گریبان"
     ]
    ]
   }
  },
  {
   "en": "Who will prove a match for the man-felling wine of love? After me, the invitation is called again and again on the cup-bearer's lips. None can rival him at draining love's overpowering wine; the cup-bearer keeps repeating her offer, but after him no one dares accept.",
   "hi": "इश्क़ की मर्द-अफ़गन (मर्दों को गिरा देने वाली) मय का हरीफ़ (मुक़ाबिल) अब कौन होगा? मेरे बाद साक़ी के लब पर सला (बुलावा) बार-बार है। इश्क़ की मदहोश कर देने वाली मय का जवाब कोई नहीं; साक़ी बुलावा दोहराती रहती है, पर मेरे बाद कोई हिम्मत नहीं करता।",
   "ur": "عشق کی مرد افگن (مردوں کو گرا دینے والی) مے کا حریف (مقابل) اب کون ہوگا؟ میرے بعد ساقی کے لب پر صلا (بلاوا) بار بار ہے۔ عشق کی مدہوش کر دینے والی مے کا جواب کوئی نہیں؛ ساقی بلاوا دہراتی رہتی ہے، پر میرے بعد کوئی ہمت نہیں کرتا۔",
   "words": {
    "en": [
     [
      "harif",
      "a rival, a match"
     ],
     [
      "mai-e-mard-afgan",
      "the man-felling wine"
     ],
     [
      "mukarrar",
      "repeatedly, again"
     ],
     [
      "sala",
      "an invitation, a call"
     ]
    ],
    "hi": [
     [
      "हरीफ़",
      "मुक़ाबिल, प्रतिद्वंद्वी"
     ],
     [
      "मय-ए-मर्द-अफ़गन",
      "मर्दों को गिरा देने वाली मय"
     ],
     [
      "मुकर्रर",
      "बार-बार, दोबारा"
     ],
     [
      "सला",
      "बुलावा, न्योता"
     ]
    ],
    "ur": [
     [
      "حریف",
      "مقابل، حریف"
     ],
     [
      "مے مرد افگن",
      "مردوں کو گرا دینے والی مے"
     ],
     [
      "مکرر",
      "بار بار، دوبارہ"
     ],
     [
      "صلا",
      "بلاوا، دعوت"
     ]
    ]
   }
  },
  {
   "en": "I die of the grief that there is no one left in the world great enough to mourn love and faith after me. His sorrow is that none remains worthy to offer condolence for the death of kindness and fidelity — which pass away with him.",
   "hi": "इस ग़म से मरता हूँ कि दुनिया में कोई इतना (बड़ा) नहीं जो मेरे बाद मेहर-ओ-वफ़ा की ताज़ियत (मातमपुर्सी) करे। उन्हें ये दुख कि उनके बाद मेहर-ओ-वफ़ा की मौत पर तअज़ियत करने के क़ाबिल कोई न रहा।",
   "ur": "اس غم سے مرتا ہوں کہ دنیا میں کوئی اتنا (بڑا) نہیں جو میرے بعد مہر و وفا کی تعزیت (ماتم پرسی) کرے۔ انہیں یہ دکھ کہ ان کے بعد مہر و وفا کی موت پر تعزیت کرنے کے قابل کوئی نہ رہا۔",
   "words": {
    "en": [
     [
      "taziyat",
      "condolence, mourning"
     ],
     [
      "mehr-o-vafa",
      "kindness and faithfulness"
     ]
    ],
    "hi": [
     [
      "ताज़ियत",
      "मातमपुर्सी, शोक"
     ],
     [
      "मेहर-ओ-वफ़ा",
      "मेहरबानी और वफ़ा"
     ]
    ],
    "ur": [
     [
      "تعزیت",
      "ماتم پرسی، تعزیت"
     ],
     [
      "مہر و وفا",
      "مہربانی اور وفا"
     ]
    ]
   }
  },
  {
   "en": "I am moved to weep at the sheer helplessness of love, Ghalib — whose house will the flood of calamity go to after me? He pities love's forlornness: once he is gone, where will the deluge of affliction, which had lodged in him, find another home?",
   "hi": "ग़ालिब, इश्क़ की बेकसी (बेबसी) पर रोना आता है — मेरे बाद बला (आफ़त) का सैलाब किसके घर जाएगा? वो इश्क़ की बे-सहारगी पर दुखी: उनके जाने पर मुसीबत का सैलाब आख़िर किस आशिक़ के घर ठिकाना करेगा?",
   "ur": "غالب، عشق کی بے کسی (بے بسی) پر رونا آتا ہے — میرے بعد بلا (آفت) کا سیلاب کس کے گھر جائے گا؟ وہ عشق کی بے سہارگی پر دکھی: ان کے جانے پر مصیبت کا سیلاب آخر کس عاشق کے گھر ٹھکانہ کرے گا؟",
   "words": {
    "en": [
     [
      "bekasi-e-ishq",
      "the helplessness/friendlessness of love"
     ],
     [
      "sailab-e-bala",
      "the flood of calamity"
     ]
    ],
    "hi": [
     [
      "बेकसी-ए-इश्क़",
      "इश्क़ की बेबसी"
     ],
     [
      "सैलाब-ए-बला",
      "आफ़त का सैलाब"
     ]
    ],
    "ur": [
     [
      "بے کسیِ عشق",
      "عشق کی بے بسی"
     ],
     [
      "سیلابِ بلا",
      "آفت کا سیلاب"
     ]
    ]
   }
  },
  {
   "en": "My gaze was the unmasker of the heart's hidden chamber; the people of hypocrisy live without fear after me. His piercing eye once exposed the secret inner chamber and unmasked pretenders; now that he is gone, the hypocrites live unafraid of being found out.",
   "hi": "मेरी निगाह दिल के निहाँ-ख़ाने (छुपे कमरे) की नक़्क़ाब (परदा खोलने वाली) थी; मेरे बाद अरबाब-ए-रिया (रियाकार लोग) बे-ख़ौफ़ जीते हैं। उनकी गहरी नज़र दिल के छुपे राज़ और मुनाफ़िक़ों को बेपर्दा कर देती थी; अब वो न रहे तो रियाकार बेख़ौफ़ हैं।",
   "ur": "میری نگاہ دل کے نہاں خانے (چھپے کمرے) کی نقاب (پردہ کھولنے والی) تھی؛ میرے بعد اربابِ ریا (ریاکار لوگ) بے خوف جیتے ہیں۔ ان کی گہری نظر دل کے چھپے راز اور منافقوں کو بے پردہ کر دیتی تھی؛ اب وہ نہ رہے تو ریاکار بے خوف ہیں۔",
   "words": {
    "en": [
     [
      "nihan-khana-e-dil",
      "the hidden chamber of the heart"
     ],
     [
      "naqqab",
      "an unveiler, a revealer"
     ],
     [
      "arbab-e-riya",
      "the people of hypocrisy"
     ]
    ],
    "hi": [
     [
      "निहाँ-ख़ाना-ए-दिल",
      "दिल का छुपा कमरा"
     ],
     [
      "नक़्क़ाब",
      "परदा खोलने वाली"
     ],
     [
      "अरबाब-ए-रिया",
      "रियाकार, पाखंडी लोग"
     ]
    ],
    "ur": [
     [
      "نہاں خانۂ دل",
      "دل کا چھپا کمرہ"
     ],
     [
      "نقاب",
      "پردہ کھولنے والی"
     ],
     [
      "اربابِ ریا",
      "ریاکار، منافق لوگ"
     ]
    ]
   }
  },
  {
   "en": "I was the binding blade of grass in the bouquet of friends; my companions were scattered after me. He was the thread that held the 'bouquet' of friends together; once he was gone, his companions fell apart and dispersed. The closing verse.",
   "hi": "मैं अहबाब (दोस्तों) के गुलदस्ते की बंदिश की गियाह (बाँधने वाली घास) था; मेरे बाद मेरे रुफ़क़ा (साथी) मुतफ़र्रिक़ (बिखर) गए। वो दोस्तों के गुलदस्ते को बाँधने वाला तिनका थे; उनके जाते ही साथी तितर-बितर हो गए। मक़ता।",
   "ur": "میں احباب (دوستوں) کے گلدستے کی بندش کی گیاہ (باندھنے والی گھاس) تھا؛ میرے بعد میرے رفقا (ساتھی) متفرق (بکھر) گئے۔ وہ دوستوں کے گلدستے کو باندھنے والا تنکا تھے؛ ان کے جاتے ہی ساتھی تتر بتر ہو گئے۔ مقطع۔",
   "words": {
    "en": [
     [
      "guldasta-e-ahbab",
      "the bouquet of friends"
     ],
     [
      "bandish",
      "binding, arrangement"
     ],
     [
      "giyah",
      "grass, a blade of grass"
     ],
     [
      "mutafarriq",
      "scattered, dispersed"
     ],
     [
      "rufaqa",
      "companions"
     ]
    ],
    "hi": [
     [
      "गुलदस्ता-ए-अहबाब",
      "दोस्तों का गुलदस्ता"
     ],
     [
      "बंदिश",
      "बाँधना, तरतीब"
     ],
     [
      "गियाह",
      "घास, तिनका"
     ],
     [
      "मुतफ़र्रिक़",
      "बिखरा हुआ"
     ],
     [
      "रुफ़क़ा",
      "साथी, दोस्त"
     ]
    ],
    "ur": [
     [
      "گلدستۂ احباب",
      "دوستوں کا گلدستہ"
     ],
     [
      "بندش",
      "باندھنا، ترتیب"
     ],
     [
      "گیاہ",
      "گھاس، تنکا"
     ],
     [
      "متفرق",
      "بکھرا ہوا"
     ],
     [
      "رفقا",
      "ساتھی، دوست"
     ]
    ]
   }
  }
 ],
 "118": [
  {
   "en": "You say you won't give the heart back if you find it lying about — but where is any heart left to be lost? In that very loss I have found what I sought. She threatens to keep his heart should she find it dropped; he answers that no heart remains to lose, and that its very loss is the fulfilment of his desire. The opening verse.",
   "hi": "तुम कहते हो कि अगर दिल कहीं पड़ा मिला तो लौटाएँगे नहीं — पर दिल है ही कहाँ कि गुम हो? उसी गुम होने में तो मैंने अपना मुद्दआ (मक़सद) पा लिया। वो धमकी देती हैं कि गिरा दिल मिला तो रख लेंगी; वो कहते हैं दिल बचा ही नहीं, और उसी के खोने में मुराद पूरी हो गई। मतला।",
   "ur": "تم کہتے ہو کہ اگر دل کہیں پڑا ملا تو لوٹائیں گے نہیں — پر دل ہے ہی کہاں کہ گم ہو؟ اسی گم ہونے میں تو میں نے اپنا مدعا (مقصد) پا لیا۔ وہ دھمکی دیتی ہیں کہ گرا دل ملا تو رکھ لیں گی؛ وہ کہتے ہیں دل بچا ہی نہیں، اور اسی کے کھونے میں مراد پوری ہو گئی۔ مطلع۔",
   "words": {
    "en": [
     [
      "pada paya",
      "found lying/dropped"
     ],
     [
      "mudda'a",
      "purpose, desire"
     ]
    ],
    "hi": [
     [
      "पड़ा पाया",
      "गिरा/पड़ा हुआ मिला"
     ],
     [
      "मुद्दआ'",
      "मक़सद, मुराद"
     ]
    ],
    "ur": [
     [
      "پڑا پایا",
      "گرا/پڑا ہوا ملا"
     ],
     [
      "مدعا",
      "مقصد، مراد"
     ]
    ]
   }
  },
  {
   "en": "Through love my nature found the very taste of living — it found the cure for pain, and found a pain that has no cure. Love gave him life's savour: at once a remedy for all suffering and an incurable suffering of its own, which is its own reward. A famous verse.",
   "hi": "इश्क़ से तबीअत ने ज़ीस्त (ज़िंदगी) का मज़ा पाया — दर्द की दवा भी पाई और एक बे-दवा दर्द भी पाया। इश्क़ ने जीने का लुत्फ़ दिया: हर दर्द का इलाज, और साथ ही एक ला-इलाज दर्द (ख़ुद इश्क़), जो ख़ुद अपना सिला है। मशहूर शेर।",
   "ur": "عشق سے طبیعت نے زیست (زندگی) کا مزا پایا — درد کی دوا بھی پائی اور ایک بے دوا درد بھی پایا۔ عشق نے جینے کا لطف دیا: ہر درد کا علاج، اور ساتھ ہی ایک لاعلاج درد (خود عشق)، جو خود اپنا صلہ ہے۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "zist",
      "life"
     ],
     [
      "dard-e-be-dava",
      "an incurable pain"
     ]
    ],
    "hi": [
     [
      "ज़ीस्त",
      "ज़िंदगी"
     ],
     [
      "दर्द-ए-बे-दवा",
      "ला-इलाज दर्द"
     ]
    ],
    "ur": [
     [
      "زیست",
      "زندگی"
     ],
     [
      "دردِ بے دوا",
      "لاعلاج درد"
     ]
    ]
   }
  },
  {
   "en": "I now know that the heart's own self-trust is a friend to the enemy; I saw my sigh fall flat, and found my lament failing to reach its mark. His heart's confidence betrays him by siding with the beloved; his sighs prove powerless and his wails never arrive.",
   "hi": "अब मालूम हुआ कि ए'तिमाद-ए-दिल (दिल का भरोसा) दुश्मन का दोस्त है; आह बे-असर देखी और नाला ना-रसा (न पहुँचने वाला) पाया। दिल का अपना भरोसा महबूब (दुश्मन) का साथ देता है; आहें बेअसर रहीं, फ़रियाद अपने निशाने तक न पहुँची।",
   "ur": "اب معلوم ہوا کہ اعتمادِ دل (دل کا بھروسا) دشمن کا دوست ہے؛ آہ بے اثر دیکھی اور نالہ نارسا (نہ پہنچنے والا) پایا۔ دل کا اپنا بھروسا محبوب (دشمن) کا ساتھ دیتا ہے؛ آہیں بے اثر رہیں، فریاد اپنے نشانے تک نہ پہنچی۔",
   "words": {
    "en": [
     [
      "etimad-e-dil",
      "the heart's self-trust"
     ],
     [
      "dostdar-e-dushman",
      "a friend of the enemy"
     ],
     [
      "nala na-rasa",
      "a lament that fails to reach"
     ]
    ],
    "hi": [
     [
      "ए'तिमाद-ए-दिल",
      "दिल का भरोसा"
     ],
     [
      "दोस्त-दार-ए-दुश्मन",
      "दुश्मन का हमदर्द"
     ],
     [
      "नाला ना-रसा",
      "न पहुँचने वाली फ़रियाद"
     ]
    ],
    "ur": [
     [
      "اعتمادِ دل",
      "دل کا بھروسا"
     ],
     [
      "دوست دارِ دشمن",
      "دشمن کا ہمدرد"
     ],
     [
      "نالہ نارسا",
      "نہ پہنچنے والی فریاد"
     ]
    ]
   }
  },
  {
   "en": "Simplicity and craft, self-oblivion and alertness together — I found that beauty, in its feigned indifference, was trying out its own daring. The beloved's neglect blends artlessness with cunning, absent-mindedness with sharpness; in that negligence her beauty is really testing how bold it can be.",
   "hi": "सादगी और पुरकारी, बे-ख़ुदी और हुश्यारी एक साथ — हुस्न को उसके तग़ाफ़ुल (बे-रुख़ी) में जुरअत-आज़मा (हिम्मत परखता) पाया। महबूब की बे-एतिनाई में भोलापन भी है और चालाकी भी; उस बे-रुख़ी में उसका हुस्न अपनी जुरअत आज़माता है।",
   "ur": "سادگی اور پرکاری، بے خودی اور ہوشیاری ایک ساتھ — حسن کو اس کے تغافل (بے رخی) میں جرأت آزما (ہمت پرکھتا) پایا۔ محبوب کی بے اعتنائی میں بھولا پن بھی ہے اور چالاکی بھی؛ اس بے رخی میں اس کا حسن اپنی جرأت آزماتا ہے۔",
   "words": {
    "en": [
     [
      "sadgi",
      "simplicity"
     ],
     [
      "purkari",
      "craft, cunning"
     ],
     [
      "taghaful",
      "(feigned) indifference, neglect"
     ],
     [
      "jurat-azma",
      "testing one's daring"
     ]
    ],
    "hi": [
     [
      "सादगी",
      "भोलापन"
     ],
     [
      "पुरकारी",
      "चालाकी, हुनरमंदी"
     ],
     [
      "तग़ाफ़ुल",
      "बे-रुख़ी, अनदेखी"
     ],
     [
      "जुरअत-आज़मा",
      "हिम्मत परखने वाला"
     ]
    ],
    "ur": [
     [
      "سادگی",
      "بھولا پن"
     ],
     [
      "پرکاری",
      "چالاکی، ہنرمندی"
     ],
     [
      "تغافل",
      "بے رخی، نظر انداز کرنا"
     ],
     [
      "جرأت آزما",
      "ہمت پرکھنے والا"
     ]
    ]
   }
  },
  {
   "en": "The bud began to open once more — and today I saw my heart turned to blood, and found again the thing I had lost. As buds reopen with the season, his heart — which he had seen bloodied and believed gone — returns to him; love and its grief come round again.",
   "hi": "ग़ुंचा (कली) फिर खिलने लगा — और आज मैंने अपना दिल ख़ून हुआ देखा, और खोया हुआ फिर पा लिया। जैसे मौसम में कलियाँ फिर खिलती हैं, वैसे ही दिल — जिसे ख़ून होते देखा और गुम समझा — फिर लौट आया; इश्क़ और उसका ग़म फिर दोहराया।",
   "ur": "غنچہ (کلی) پھر کھلنے لگا — اور آج میں نے اپنا دل خون ہوا دیکھا، اور کھویا ہوا پھر پا لیا۔ جیسے موسم میں کلیاں پھر کھلتی ہیں، ویسے ہی دل — جسے خون ہوتے دیکھا اور گم سمجھا — پھر لوٹ آیا؛ عشق اور اس کا غم پھر دہرایا۔",
   "words": {
    "en": [
     [
      "ghuncha",
      "a bud"
     ],
     [
      "khun kiya hua",
      "turned to blood"
     ]
    ],
    "hi": [
     [
      "ग़ुंचा",
      "कली"
     ],
     [
      "ख़ूँ किया हुआ",
      "ख़ून किया हुआ"
     ]
    ],
    "ur": [
     [
      "غنچہ",
      "کلی"
     ],
     [
      "خوں کیا ہوا",
      "خون کیا ہوا"
     ]
    ]
   }
  },
  {
   "en": "The state of my heart is not known — but at least this much: I searched for it again and again, and you found it again and again. He cannot say how his heart fares, but knows this much — every time he looked for it, it had gone, once more, to her, who found it.",
   "hi": "दिल का हाल तो मालूम नहीं, पर इतना ज़रूर — या'नी हम ने बार-बार ढूँढा और तुम ने बार-बार पाया। अपने दिल की कैफ़ियत का पता नहीं, पर इतना तय: जब-जब मैंने ढूँढा, वो तुम्हारे पास जा मिला।",
   "ur": "دل کا حال تو معلوم نہیں، پر اتنا ضرور — یعنی ہم نے بار بار ڈھونڈا اور تم نے بار بار پایا۔ اپنے دل کی کیفیت کا پتا نہیں، پر اتنا طے: جب جب میں نے ڈھونڈا، وہ تمہارے پاس جا ملا۔",
   "words": {
    "en": [
     [
      "hal-e-dil",
      "the state of the heart"
     ],
     [
      "bar-ha",
      "again and again, repeatedly"
     ]
    ],
    "hi": [
     [
      "हाल-ए-दिल",
      "दिल का हाल"
     ],
     [
      "बार-हा",
      "बार-बार"
     ]
    ],
    "ur": [
     [
      "حالِ دل",
      "دل کا حال"
     ],
     [
      "بار ہا",
      "بار بار"
     ]
    ]
   }
  },
  {
   "en": "The clamour of the preacher's advice only sprinkled salt on the wound — someone should ask him what pleasure he got out of it. The adviser's loud counsel did nothing but rub salt in his hurt; he mocks the preacher — what exactly did you gain by it?",
   "hi": "नासेह (नसीहत देने वाले) के पंद (उपदेश) के शोर ने ज़ख़्म पर नमक छिड़क दिया — कोई उनसे पूछे, तुमने इसमें क्या मज़ा पाया? वाइज़ की ऊँची नसीहत ने सिर्फ़ ज़ख़्म पर नमक मला; तंज़ — भला इससे तुम्हें क्या हासिल हुआ?",
   "ur": "ناصح (نصیحت دینے والے) کے پند (نصیحت) کے شور نے زخم پر نمک چھڑک دیا — کوئی ان سے پوچھے، تم نے اس میں کیا مزا پایا؟ واعظ کی اونچی نصیحت نے صرف زخم پر نمک ملا؛ طنز — بھلا اس سے تمہیں کیا حاصل ہوا؟",
   "words": {
    "en": [
     [
      "pand",
      "counsel, advice"
     ],
     [
      "naseh",
      "the preacher, adviser"
     ]
    ],
    "hi": [
     [
      "पंद",
      "उपदेश, नसीहत"
     ],
     [
      "नासेह",
      "उपदेशक"
     ]
    ],
    "ur": [
     [
      "پند",
      "نصیحت"
     ],
     [
      "ناصح",
      "نصیحت کرنے والا"
     ]
    ]
   }
  },
  {
   "en": "Where, O Lord, is the second step of desire to fall? I found the whole desert of possibility to be but a single footprint. A famous verse: longing's very first stride already spans all of contingent existence, leaving no room for a second step — the infinite is, to desire, no more than one footmark.",
   "hi": "या रब, तमन्ना का दूसरा क़दम रखने को जगह कहाँ? मैंने तो दश्त-ए-इम्काँ (मुमकिनात का सहरा) को एक ही नक़्श-ए-पा (क़दम का निशान) पाया। आरज़ू का पहला ही क़दम सारी मुमकिन हस्ती को ढाँप लेता है; दूसरे क़दम की गुंजाइश नहीं — तमन्ना के आगे सारा इम्कान बस एक नक़्श-ए-पा। मशहूर शेर।",
   "ur": "یا رب، تمنا کا دوسرا قدم رکھنے کو جگہ کہاں؟ میں نے تو دشتِ امکاں (ممکنات کا صحرا) کو ایک ہی نقشِ پا (قدم کا نشان) پایا۔ آرزو کا پہلا ہی قدم ساری ممکن ہستی کو ڈھانپ لیتا ہے؛ دوسرے قدم کی گنجائش نہیں — تمنا کے آگے سارا امکان بس ایک نقشِ پا۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "tamanna",
      "desire, longing"
     ],
     [
      "dasht-e-imkan",
      "the desert of possibility/contingency"
     ],
     [
      "naqsh-e-pa",
      "a footprint"
     ]
    ],
    "hi": [
     [
      "तमन्ना",
      "आरज़ू, चाह"
     ],
     [
      "दश्त-ए-इम्काँ",
      "इम्कान (मुमकिनात) का सहरा"
     ],
     [
      "नक़्श-ए-पा",
      "क़दम का निशान"
     ]
    ],
    "ur": [
     [
      "تمنا",
      "آرزو، چاہ"
     ],
     [
      "دشتِ امکاں",
      "امکان کا صحرا"
     ],
     [
      "نقشِ پا",
      "قدم کا نشان"
     ]
    ]
   }
  },
  {
   "en": "I have no capacity left for shame — how long this envy of being put to the test? I found that a single helplessness had made you known to the whole world. Too spent for further humiliation, he is weary of envying others' trials; he sees that sheer friendlessness is itself what made one known to all.",
   "hi": "अब ख़जलत (शर्मिंदगी) सहने का दिमाग़ नहीं — इम्तिहान का रश्क कब तक? मैंने पाया कि एक बेकसी (बेबसी) ही तुझे आलम-आश्ना (ज़माने में मशहूर) कर गई। और शर्मिंदगी की सकत नहीं; दूसरों की आज़माइश पर रश्क कब तलक — देखा कि महज़ बेकसी ने ही सारे आलम में पहचान दिला दी।",
   "ur": "اب خجلت (شرمندگی) سہنے کا دماغ نہیں — امتحان کا رشک کب تک؟ میں نے پایا کہ ایک بے کسی (بے بسی) ہی تجھے عالم آشنا (زمانے میں مشہور) کر گئی۔ اور شرمندگی کی سکت نہیں؛ دوسروں کی آزمائش پر رشک کب تلک — دیکھا کہ محض بے کسی نے ہی سارے عالم میں پہچان دلا دی۔",
   "words": {
    "en": [
     [
      "be-dimagh-e-khajlat",
      "without capacity for shame"
     ],
     [
      "rashk-e-imtihan",
      "envy of (undergoing) a test"
     ],
     [
      "alam-ashna",
      "known to the world"
     ]
    ],
    "hi": [
     [
      "बे-दिमाग़-ए-ख़जलत",
      "शर्म सहने की ताब न होना"
     ],
     [
      "रश्क-ए-इम्तिहाँ",
      "इम्तिहान का रश्क"
     ],
     [
      "आलम-आश्ना",
      "ज़माने में जाना-पहचाना"
     ]
    ],
    "ur": [
     [
      "بے دماغِ خجلت",
      "شرم سہنے کی تاب نہ ہونا"
     ],
     [
      "رشکِ امتحاں",
      "امتحان کا رشک"
     ],
     [
      "عالم آشنا",
      "زمانے میں جانا پہچانا"
     ]
    ]
   }
  },
  {
   "en": "The dust-play of hope is the workshop of childhood; I found despair, smiling-lipped, set free toward both worlds. Hope's games are childish, like children playing in the dust; despair, by contrast, stands smiling and liberated from both this world and the next.",
   "hi": "उम्मीद की ख़ाक-बाज़ी (मिट्टी का खेल) बचपन का कारख़ाना है; मैंने यास (मायूसी) को दोनों जहान से लब-ब-ख़ंदा (मुस्कुराते होंठ) वा (आज़ाद) पाया। उम्मीद के खेल बच्चों के मिट्टी-खेल जैसे; जबकि मायूसी मुस्कुराती हुई दोनों आलम से बे-नियाज़ और आज़ाद है।",
   "ur": "امید کی خاک بازی (مٹی کا کھیل) بچپن کا کارخانہ ہے؛ میں نے یاس (مایوسی) کو دونوں جہان سے لب بہ خندہ (مسکراتے ہونٹ) وا (آزاد) پایا۔ امید کے کھیل بچوں کے مٹی کھیل جیسے؛ جبکہ مایوسی مسکراتی ہوئی دونوں عالم سے بے نیاز اور آزاد ہے۔",
   "words": {
    "en": [
     [
      "khak-bazi",
      "playing with dust"
     ],
     [
      "karkhana-e-tifli",
      "the workshop of childhood"
     ],
     [
      "yas",
      "despair"
     ],
     [
      "lab-ba-khanda",
      "smiling-lipped"
     ],
     [
      "do-alam",
      "the two worlds"
     ]
    ],
    "hi": [
     [
      "ख़ाक-बाज़ी",
      "मिट्टी से खेलना"
     ],
     [
      "कार-ख़ाना-ए-तिफ़्ली",
      "बचपन का कारख़ाना"
     ],
     [
      "यास",
      "मायूसी"
     ],
     [
      "लब-ब-ख़ंदा",
      "मुस्कुराते होंठ"
     ],
     [
      "दो-आलम",
      "दोनों जहान"
     ]
    ],
    "ur": [
     [
      "خاک بازی",
      "مٹی سے کھیلنا"
     ],
     [
      "کارخانۂ طفلی",
      "بچپن کا کارخانہ"
     ],
     [
      "یاس",
      "مایوسی"
     ],
     [
      "لب بہ خندہ",
      "مسکراتے ہونٹ"
     ],
     [
      "دو عالم",
      "دونوں جہان"
     ]
    ]
   }
  },
  {
   "en": "Why should Ghalib's madness not demand its solace back? I found the one slain by neglect to be a rightful claimant of blood-money. His frenzy has every right to claim the peace owed it: the lover killed by the beloved's indifference is, after all, entitled to compensation.",
   "hi": "ग़ालिब की वहशत (जुनून) अपनी तस्कीन (सुकून) की बाज़-ख़्वाह (वापसी माँगने वाली) क्यों न हो? मैंने कुश्ता-ए-तग़ाफ़ुल (बे-रुख़ी के मारे) को ख़स्म-ए-ख़ूँ-बहा (ख़ून-बहा का हक़दार) पाया। जुनून को अपना सुकून माँगने का हक़ है; बे-रुख़ी से क़त्ल हुआ आशिक़ ख़ून-बहा का हक़दार है।",
   "ur": "غالب کی وحشت (جنون) اپنی تسکین (سکون) کی باز خواہ (واپسی مانگنے والی) کیوں نہ ہو؟ میں نے کشتۂ تغافل (بے رخی کے مارے) کو خصمِ خوں بہا (خون بہا کا حق دار) پایا۔ جنون کو اپنا سکون مانگنے کا حق ہے؛ بے رخی سے قتل ہوا عاشق خون بہا کا حق دار ہے۔",
   "words": {
    "en": [
     [
      "baz-khwah",
      "one who demands back"
     ],
     [
      "taskin",
      "solace, peace"
     ],
     [
      "kushta-e-taghaful",
      "one slain by neglect"
     ],
     [
      "khasm-e-khun-baha",
      "a claimant of blood-money"
     ]
    ],
    "hi": [
     [
      "बाज-ख़्वाह",
      "वापसी माँगने वाला"
     ],
     [
      "तस्कीन",
      "सुकून, तसल्ली"
     ],
     [
      "कुश्ता-ए-तग़ाफ़ुल",
      "बे-रुख़ी का मारा"
     ],
     [
      "ख़स्म-ए-ख़ूँ-बहा",
      "ख़ून-बहा का हक़दार"
     ]
    ],
    "ur": [
     [
      "باز خواہ",
      "واپسی مانگنے والا"
     ],
     [
      "تسکین",
      "سکون، تسلی"
     ],
     [
      "کشتۂ تغافل",
      "بے رخی کا مارا"
     ],
     [
      "خصمِ خوں بہا",
      "خون بہا کا حق دار"
     ]
    ]
   }
  },
  {
   "en": "In the preoccupation of lament I am, as it were, one coiled link from head to foot; limb by limb, like a chain, I found myself of one heart in sounding out. So wholly given over to lamenting that he has become a single loop head to toe; every limb, like the links of a chain, united in one resonant cry.",
   "hi": "नाले की फ़िक्र में गोया मैं सर से पाँव तक एक हल्क़ा (कड़ी) हूँ; उज़्व-उज़्व (हर अंग) ज़ंजीर की तरह, और सब एक-दिल होकर यक-सदा (एक ही आवाज़) पाया। फ़रियाद में इतना डूबा कि सरापा एक कड़ी बन गया; हर अंग ज़ंजीर की कड़ियों-सा, सब मिलकर एक ही गूँजती सदा।",
   "ur": "نالے کی فکر میں گویا میں سر سے پاؤں تک ایک حلقہ (کڑی) ہوں؛ عضو عضو (ہر عضو) زنجیر کی طرح، اور سب ایک دل ہو کر یک صدا (ایک ہی آواز) پایا۔ فریاد میں اتنا ڈوبا کہ سراپا ایک کڑی بن گیا؛ ہر عضو زنجیر کی کڑیوں سا، سب مل کر ایک ہی گونجتی صدا۔",
   "words": {
    "en": [
     [
      "fikr-e-nala",
      "preoccupation with lament"
     ],
     [
      "halqa",
      "a ring, a link"
     ],
     [
      "uzv",
      "a limb"
     ],
     [
      "zanjir",
      "a chain"
     ],
     [
      "yak-dil-e-sada",
      "of one heart in sound"
     ]
    ],
    "hi": [
     [
      "फ़िक्र-ए-नाला",
      "फ़रियाद की धुन"
     ],
     [
      "हल्क़ा",
      "कड़ी, घेरा"
     ],
     [
      "उज़्व",
      "अंग"
     ],
     [
      "ज़ंजीर",
      "श्रृंखला"
     ],
     [
      "यक-दिल-ए-सदा",
      "आवाज़ में एक-दिल"
     ]
    ],
    "ur": [
     [
      "فکرِ نالہ",
      "فریاد کی دھن"
     ],
     [
      "حلقہ",
      "کڑی، گھیرا"
     ],
     [
      "عضو",
      "عضو، اعضا"
     ],
     [
      "زنجیر",
      "زنجیر"
     ],
     [
      "یک دلِ صدا",
      "آواز میں یک دل"
     ]
    ]
   }
  },
  {
   "en": "By night the thought of her, in dream, was a feast for the eye; by dawn I found the 'wave of roses' to be only the imprint of the reed-mat. At night her dream-image delighted his sight; morning revealed the roses as nothing but the pattern of the coarse mat pressed into his skin — the dream's beauty undone by waking.",
   "hi": "रात ख़्वाब में उसका ख़याल नज़ारा-परवर (आँख को सेराब करने वाला) था; सुबह मौजा-ए-गुल (फूलों की लहर) को महज़ नक़्श-ए-बोरिया (चटाई के निशान) पाया। रात को उसका ख़्वाबी अक्स आँखों को भाता रहा; सुबह ‘गुलों की लहर’ दरअसल बदन पर पड़े चटाई के निशान निकले — ख़्वाब का हुस्न जागते ही टूट गया।",
   "ur": "رات خواب میں اس کا خیال نظارہ پرور (آنکھ کو سیراب کرنے والا) تھا؛ صبح موجۂ گل (پھولوں کی لہر) کو محض نقشِ بوریا (چٹائی کے نشان) پایا۔ رات کو اس کا خوابی عکس آنکھوں کو بھاتا رہا؛ صبح ‘گلوں کی لہر’ دراصل بدن پر پڑے چٹائی کے نشان نکلے — خواب کا حسن جاگتے ہی ٹوٹ گیا۔",
   "words": {
    "en": [
     [
      "nazara-parvar",
      "nourishing to the gaze"
     ],
     [
      "mauja-e-gul",
      "a wave of roses"
     ],
     [
      "naqsh-e-boriya",
      "the imprint of a reed-mat"
     ]
    ],
    "hi": [
     [
      "नज़ारा-परवर",
      "आँख को सेराब करने वाला"
     ],
     [
      "मौजा-ए-गुल",
      "फूलों की लहर"
     ],
     [
      "नक़्श-ए-बोरिया",
      "चटाई का निशान"
     ]
    ],
    "ur": [
     [
      "نظارہ پرور",
      "آنکھ کو سیراب کرنے والا"
     ],
     [
      "موجۂ گل",
      "پھولوں کی لہر"
     ],
     [
      "نقشِ بوریا",
      "چٹائی کا نشان"
     ]
    ]
   }
  },
  {
   "en": "However much the liver turns to blood, it is a strewing of roses in the lane; I found the wound of the killer's sword a wondrous opener of the heart. The more his liver bleeds, the more it is like scattering roses on her street, and the beloved's sword-stroke proves a strange, heart-expanding delight.",
   "hi": "जितना भी जिगर ख़ून हो, वो (गोया) कूचे में गुल बिछाना है; क़ातिल की तेग़ के ज़ख़्म को एक तुर्फ़ा (अनोखा) दिल-कुशा (दिल खोल देने वाला) पाया। जितना जिगर लहू हो, उतना मानो उसकी गली में फूल बिखेरना; महबूब की तलवार का घाव एक अजीब, दिल खोल देने वाली ख़ुशी निकला।",
   "ur": "جتنا بھی جگر خون ہو، وہ (گویا) کوچے میں گل بچھانا ہے؛ قاتل کی تیغ کے زخم کو ایک طرفہ (انوکھا) دل کشا (دل کھول دینے والا) پایا۔ جتنا جگر لہو ہو، اتنا مانو اس کی گلی میں پھول بکھیرنا؛ محبوب کی تلوار کا گھاؤ ایک عجیب، دل کھول دینے والی خوشی نکلا۔",
   "words": {
    "en": [
     [
      "kucha-dadan-e-gul",
      "strewing roses in the lane"
     ],
     [
      "turfa",
      "wondrous, strange"
     ],
     [
      "dil-kusha",
      "heart-opening, delightful"
     ]
    ],
    "hi": [
     [
      "कूचा दादन-ए-गुल",
      "गली में फूल बिछाना"
     ],
     [
      "तुर्फ़ा",
      "अनोखा, अजीब"
     ],
     [
      "दिल-कुशा",
      "दिल खोल देने वाला"
     ]
    ],
    "ur": [
     [
      "کوچہ دادنِ گل",
      "گلی میں پھول بچھانا"
     ],
     [
      "طرفہ",
      "انوکھا، عجیب"
     ],
     [
      "دل کشا",
      "دل کھول دینے والا"
     ]
    ]
   }
  },
  {
   "en": "A house keeps its standing by the name of its owner; just so, from me your lane received the very imprint of its meaning. As a dwelling is known and dignified by its master, it was through the devoted lover that her street acquired its significance and fame.",
   "hi": "मकीं (रहने वाले) की पा-दारी (इज़्ज़त/क़याम) साहिब-ए-ख़ाना (घर के मालिक) के नाम से है; वैसे ही तेरे कूचे ने मुझ से नक़्श-ए-मुद्दआ (मक़सद/मा'नी की छाप) पाया। घर अपने मालिक के नाम से पहचाना जाता है; इसी तरह तेरी गली को मा'नी और शोहरत मुझ (आशिक़) से मिली।",
   "ur": "مکیں (رہنے والے) کی پا داری (عزت/قیام) صاحبِ خانہ (گھر کے مالک) کے نام سے ہے؛ ویسے ہی تیرے کوچے نے مجھ سے نقشِ مدعا (مقصد/معنی کی چھاپ) پایا۔ گھر اپنے مالک کے نام سے پہچانا جاتا ہے؛ اسی طرح تیری گلی کو معنی اور شہرت مجھ (عاشق) سے ملی۔",
   "words": {
    "en": [
     [
      "makin",
      "the dweller"
     ],
     [
      "pa-dari",
      "standing, permanence"
     ],
     [
      "sahib-e-khana",
      "the house-owner"
     ],
     [
      "naqsh-e-mudda'a",
      "the imprint of purpose/meaning"
     ]
    ],
    "hi": [
     [
      "मकीं",
      "रहने वाला"
     ],
     [
      "पा-दारी",
      "क़याम, इज़्ज़त"
     ],
     [
      "साहिब-ए-ख़ाना",
      "घर का मालिक"
     ],
     [
      "नक़्श-ए-मुद्दआ",
      "मक़सद की छाप"
     ]
    ],
    "ur": [
     [
      "مکیں",
      "رہنے والا"
     ],
     [
      "پا داری",
      "قیام، عزت"
     ],
     [
      "صاحبِ خانہ",
      "گھر کا مالک"
     ],
     [
      "نقشِ مدعا",
      "مقصد کی چھاپ"
     ]
    ]
   }
  },
  {
   "en": "Neither one who begged for cruelty, Asad, nor one driven to madness by tyranny; however much I sought you, I found you only a tester of love. Asad neither solicited the beloved's cruelty nor let her tyranny tip him into frenzy; the more one looked for him, the more he proved to be simply one who puts affection to the test. The closing verse.",
   "hi": "न तो असद जफ़ा-साइल (सितम माँगने वाला) था, न सितम से जुनूँ-माइल (पागलपन की ओर झुका); तुझे जितना ढूँढा, उतना ही उल्फ़त-आज़मा (मोहब्बत परखने वाला) पाया। असद ने न सितम की भीख माँगी, न ज़ुल्म से दीवाना हुआ; जितना खोजा, उतना ही वो मोहब्बत को आज़माने वाला निकला। मक़ता।",
   "ur": "نہ تو اسد جفا سائل (ستم مانگنے والا) تھا، نہ ستم سے جنوں مائل (پاگل پن کی اور جھکا)؛ تجھے جتنا ڈھونڈا، اتنا ہی الفت آزما (محبت پرکھنے والا) پایا۔ اسد نے نہ ستم کی بھیک مانگی، نہ ظلم سے دیوانہ ہوا؛ جتنا کھوجا، اتنا ہی وہ محبت کو آزمانے والا نکلا۔ مقطع۔",
   "words": {
    "en": [
     [
      "jafa-sail",
      "one who begs for cruelty"
     ],
     [
      "junun-mail",
      "inclined to madness"
     ],
     [
      "ulfat-azma",
      "a tester of affection"
     ]
    ],
    "hi": [
     [
      "जफ़ा-साइल",
      "सितम माँगने वाला"
     ],
     [
      "जुनूँ-माइल",
      "पागलपन की ओर झुका"
     ],
     [
      "उल्फ़त-आज़मा",
      "मोहब्बत परखने वाला"
     ]
    ],
    "ur": [
     [
      "جفا سائل",
      "ستم مانگنے والا"
     ],
     [
      "جنوں مائل",
      "پاگل پن کی اور جھکا"
     ],
     [
      "الفت آزما",
      "محبت پرکھنے والا"
     ]
    ]
   }
  }
 ],
 "119": [
  {
   "en": "Weeping only made me the bolder in love; I was washed by tears so thoroughly that I came out utterly pure. His tears, far from shaming him, emboldened him — and cleansed him so completely that he was made pure (and, in the pun, washed clean away). A famous opening.",
   "hi": "रोने से मैं इश्क़ में और बेबाक (निडर) हो गया; आँसुओं से इतना धोया गया कि बस पाक (साफ़/ख़त्म) हो गया। आँसुओं ने शर्मिंदा नहीं, और दिलेर किया; और इतना धो डाला कि पाक-साफ़ (या मिटकर ख़त्म) हो गया। मशहूर मतला।",
   "ur": "رونے سے میں عشق میں اور بے باک (نڈر) ہو گیا؛ آنسوؤں سے اتنا دھویا گیا کہ بس پاک (صاف/ختم) ہو گیا۔ آنسوؤں نے شرمندہ نہیں، اور دلیر کیا؛ اور اتنا دھو ڈالا کہ پاک صاف (یا مٹ کر ختم) ہو گیا۔ مشہور مطلع۔",
   "words": {
    "en": [
     [
      "bebak",
      "fearless, bold"
     ],
     [
      "pak",
      "pure, clean (also: wiped out)"
     ]
    ],
    "hi": [
     [
      "बेबाक",
      "निडर, बेख़ौफ़"
     ],
     [
      "पाक",
      "पवित्र, साफ़ (मिट जाना भी)"
     ]
    ],
    "ur": [
     [
      "بے باک",
      "نڈر، بے خوف"
     ],
     [
      "پاک",
      "پاک، صاف (مٹ جانا بھی)"
     ]
    ]
   }
  },
  {
   "en": "The very implements of drinking went as the price of the wine; these were my only two accounts — and so they were both squared. He sold his cup and gear to pay for wine, so cup and wine, his only two 'ledgers,' were settled at a stroke. Wit on self-ruin.",
   "hi": "मय-कशी के आलात (बर्तन) ही मय की क़ीमत में ख़र्च हो गए; यही दो हिसाब थे, सो यूँ दोनों पाक (चुकता) हो गए। प्याले-सुराही बेचकर मय ख़रीदी; मय और आलात — बस यही दो खाते थे, दोनों एक साथ बराबर हो गए। ख़ुद-बर्बादी पर तंज़।",
   "ur": "مے کشی کے آلات (برتن) ہی مے کی قیمت میں خرچ ہو گئے؛ یہی دو حساب تھے، سو یوں دونوں پاک (چکتا) ہو گئے۔ پیالے صراحی بیچ کر مے خریدی؛ مے اور آلات — بس یہی دو کھاتے تھے، دونوں ایک ساتھ برابر ہو گئے۔ خود بربادی پر طنز۔",
   "words": {
    "en": [
     [
      "sarf",
      "spent, expended"
     ],
     [
      "baha-e-mai",
      "the price of wine"
     ],
     [
      "aalat-e-mai-kashi",
      "the implements of drinking"
     ]
    ],
    "hi": [
     [
      "सर्फ़",
      "ख़र्च"
     ],
     [
      "बहा-ए-मय",
      "मय की क़ीमत"
     ],
     [
      "आलात-ए-मय-कशी",
      "मय-नोशी के बर्तन"
     ]
    ],
    "ur": [
     [
      "صرف",
      "خرچ"
     ],
     [
      "بہائے مے",
      "مے کی قیمت"
     ],
     [
      "آلاتِ مے کشی",
      "مے نوشی کے برتن"
     ]
    ]
   }
  },
  {
   "en": "Though your vagrancy made you disgraced in the world, at least your wits grew sharp by it. Addressing himself: a dissolute, wandering life brought dishonour, but it did hone his temperament and quickness.",
   "hi": "आवारगी से भले ही तुम रुस्वा-ए-दहर (दुनिया में बदनाम) हुए, पर कम-से-कम तबीअत के तो चालाक (तेज़) हो गए। ख़ुद से मुख़ातिब: आवारागर्दी ने बदनाम किया, मगर मिज़ाज को तेज़ और होशियार ज़रूर बना दिया।",
   "ur": "آوارگی سے بھلے ہی تم رسوائے دہر (دنیا میں بدنام) ہوئے، پر کم از کم طبیعت کے تو چالاک (تیز) ہو گئے۔ خود سے مخاطب: آوارہ گردی نے بدنام کیا، مگر مزاج کو تیز اور ہوشیار ضرور بنا دیا۔",
   "words": {
    "en": [
     [
      "rusva-e-dahr",
      "disgraced in the world"
     ],
     [
      "aawargi",
      "vagrancy, dissoluteness"
     ],
     [
      "chalaak",
      "sharp, quick-witted"
     ]
    ],
    "hi": [
     [
      "रुस्वा-ए-दहर",
      "ज़माने में बदनाम"
     ],
     [
      "आवारगी",
      "आवारागर्दी"
     ],
     [
      "चालाक",
      "तेज़, होशियार"
     ]
    ],
    "ur": [
     [
      "رسوائے دہر",
      "زمانے میں بدنام"
     ],
     [
      "آوارگی",
      "آوارہ گردی"
     ],
     [
      "چالاک",
      "تیز، ہوشیار"
     ]
    ]
   }
  },
  {
   "en": "Who says the nightingale's lament has no effect? Within the veil of the rose, a hundred thousand hearts were torn. The bulbul's song does work: behind the rose's layered petals lie countless rent hearts — the petals are themselves torn livers.",
   "hi": "कौन कहता है कि बुलबुल का नाला बे-असर है? गुल के पर्दे (पंखुड़ियों) में लाखों जिगर चाक हो गए। बुलबुल की फ़रियाद असर रखती है: गुल की परतों के पीछे बेशुमार कटे दिल — पंखुड़ियाँ ख़ुद चाक जिगर हैं।",
   "ur": "کون کہتا ہے کہ بلبل کا نالہ بے اثر ہے؟ گل کے پردے (پنکھڑیوں) میں لاکھوں جگر چاک ہو گئے۔ بلبل کی فریاد اثر رکھتی ہے: گل کی پرتوں کے پیچھے بے شمار کٹے دل — پنکھڑیاں خود چاک جگر ہیں۔",
   "words": {
    "en": [
     [
      "nala-e-bulbul",
      "the nightingale's lament"
     ],
     [
      "be-asar",
      "without effect"
     ],
     [
      "jigar chaak",
      "the liver/heart torn"
     ]
    ],
    "hi": [
     [
      "नाला-ए-बुलबुल",
      "बुलबुल की फ़रियाद"
     ],
     [
      "बे-असर",
      "बेअसर"
     ],
     [
      "जिगर चाक",
      "जिगर का चाक होना"
     ]
    ],
    "ur": [
     [
      "نالۂ بلبل",
      "بلبل کی فریاد"
     ],
     [
      "بے اثر",
      "بے اثر"
     ],
     [
      "جگر چاک",
      "جگر کا چاک ہونا"
     ]
    ]
   }
  },
  {
   "en": "What do you ask of the existence or non-existence of the people of longing? They became the very straw and kindling of their own fire. Don't ask whether lovers are or are not — they are fuel consumed by the flame of their own passion.",
   "hi": "अहल-ए-शौक़ (चाहत वालों) के वजूद ओ अदम (होने-न-होने) की क्या बात पूछते हो? वो तो ख़ुद अपनी ही आग के ख़स-ओ-ख़ाशाक (तिनके-कूड़े/ईंधन) हो गए। आशिक़ों के होने-न-होने की मत पूछो — वो तो अपने ही इश्क़ की आग का ईंधन बनकर जल गए।",
   "ur": "اہلِ شوق (چاہت والوں) کے وجود و عدم (ہونے نہ ہونے) کی کیا بات پوچھتے ہو؟ وہ تو خود اپنی ہی آگ کے خس و خاشاک (تنکے کوڑے/ایندھن) ہو گئے۔ عاشقوں کے ہونے نہ ہونے کی مت پوچھو — وہ تو اپنے ہی عشق کی آگ کا ایندھن بن کر جل گئے۔",
   "words": {
    "en": [
     [
      "vujud-o-adam",
      "existence and non-existence"
     ],
     [
      "ahl-e-shauq",
      "the people of longing"
     ],
     [
      "khas-o-khashak",
      "straw and twigs, kindling"
     ]
    ],
    "hi": [
     [
      "वजूद ओ अदम",
      "होना और न होना"
     ],
     [
      "अहल-ए-शौक़",
      "चाहत वाले"
     ],
     [
      "ख़स-ओ-ख़ाशाक",
      "तिनके और कूड़ा, ईंधन"
     ]
    ],
    "ur": [
     [
      "وجود و عدم",
      "ہونا اور نہ ہونا"
     ],
     [
      "اہلِ شوق",
      "چاہت والے"
     ],
     [
      "خس و خاشاک",
      "تنکے اور کوڑا، ایندھن"
     ]
    ]
   }
  },
  {
   "en": "I had gone to complain to her of her neglect; she cast a single glance, and that was it — I was reduced to dust. He set out to protest her indifference, but one look from her annihilated him on the spot.",
   "hi": "मैं उससे तग़ाफ़ुल (बे-रुख़ी) का गिला करने गया था; उसने एक ही निगाह की, और बस — मैं ख़ाक हो गया। बे-रुख़ी की शिकायत करने गए, पर उसकी एक नज़र ने वहीं राख कर दिया।",
   "ur": "میں اس سے تغافل (بے رخی) کا گلہ کرنے گیا تھا؛ اس نے ایک ہی نگاہ کی، اور بس — میں خاک ہو گیا۔ بے رخی کی شکایت کرنے گئے، پر اس کی ایک نظر نے وہیں راکھ کر دیا۔",
   "words": {
    "en": [
     [
      "taghaful",
      "neglect, indifference"
     ],
     [
      "gila",
      "a complaint"
     ],
     [
      "khak ho jana",
      "to be reduced to dust"
     ]
    ],
    "hi": [
     [
      "तग़ाफ़ुल",
      "बे-रुख़ी, अनदेखी"
     ],
     [
      "गिला",
      "शिकायत"
     ],
     [
      "ख़ाक होना",
      "राख/मिट्टी हो जाना"
     ]
    ],
    "ur": [
     [
      "تغافل",
      "بے رخی، نظر انداز"
     ],
     [
      "گلہ",
      "شکایت"
     ],
     [
      "خاک ہونا",
      "راکھ/مٹی ہو جانا"
     ]
    ]
   }
  },
  {
   "en": "In such a manner did she lift up Asad's bier yesterday that even his enemies, seeing it, were stricken with grief. The way the beloved bore his corpse was so moving that it brought even his foes to sorrow. The closing verse.",
   "hi": "कल उसने असद की ना'श (अर्थी) इस अंदाज़ से उठाई कि देखकर दुश्मन भी ग़मनाक हो गए। महबूब ने जिस तरह उसकी अर्थी उठाई, वो मंज़र देखकर उसके दुश्मन तक रो पड़े। मक़ता।",
   "ur": "کل اس نے اسد کی نعش (ارتھی) اس انداز سے اٹھائی کہ دیکھ کر دشمن بھی غمناک ہو گئے۔ محبوب نے جس طرح اس کی نعش اٹھائی، وہ منظر دیکھ کر اس کے دشمن تک رو پڑے۔ مقطع۔",
   "words": {
    "en": [
     [
      "naash",
      "a corpse, a bier"
     ],
     [
      "ghamnaak",
      "grief-stricken"
     ]
    ],
    "hi": [
     [
      "ना'श",
      "अर्थी, शव"
     ],
     [
      "ग़मनाक",
      "ग़म में डूबा"
     ]
    ],
    "ur": [
     [
      "نعش",
      "ارتھی، نعش"
     ],
     [
      "غمناک",
      "غم میں ڈوبا"
     ]
    ]
   }
  }
 ],
 "120": [
  {
   "en": "Where now is that fierce separation and that union; where are those nights and days, those months and years? He looks back on the vivid extremes of young love, all of it now dimmed and gone. A famous opening.",
   "hi": "अब वो शिद्दत भरी जुदाई और वो मिलन कहाँ; वो रातें-दिन और वो महीने-साल कहाँ? वो जवानी के इश्क़ की तीखी इंतिहाएँ याद करते हैं, जो अब फीकी पड़कर मिट चुकीं। एक मशहूर मतला।",
   "ur": "اب وہ شدت بھری جدائی اور وہ ملن کہاں؛ وہ راتیں دن اور وہ مہینے سال کہاں؟ وہ جوانی کے عشق کی تیکھی انتہائیں یاد کرتے ہیں، جو اب پھیکی پڑ کر مٹ چکیں۔ ایک مشہور مطلع۔",
   "words": {
    "en": [
     [
      "firaq",
      "separation"
     ],
     [
      "visal",
      "union"
     ],
     [
      "shab-o-roz",
      "night and day"
     ],
     [
      "mah-o-saal",
      "months and years"
     ]
    ],
    "hi": [
     [
      "फ़िराक़",
      "जुदाई"
     ],
     [
      "विसाल",
      "मिलन"
     ],
     [
      "शब-ओ-रोज़",
      "रात-दिन"
     ],
     [
      "माह-ओ-साल",
      "महीने-साल"
     ]
    ],
    "ur": [
     [
      "فراق",
      "جدائی"
     ],
     [
      "وصال",
      "ملن"
     ],
     [
      "شب و روز",
      "رات دن"
     ],
     [
      "ماہ و سال",
      "مہینے سال"
     ]
    ]
   }
  },
  {
   "en": "Who has the leisure now for the whole business of passion; where is the appetite for gazing on beauty? Both the time and the taste for love have drained away.",
   "hi": "अब इश्क़ के पूरे कारोबार की फ़ुर्सत किसे; हुस्न को निहारने का ज़ौक़ कहाँ? इश्क़ का वक़्त भी गया और उसका चाव भी।",
   "ur": "اب عشق کے پورے کاروبار کی فرصت کسے؛ حسن کو نہارنے کا ذوق کہاں؟ عشق کا وقت بھی گیا اور اس کا چاؤ بھی۔",
   "words": {
    "en": [
     [
      "fursat",
      "leisure, free time"
     ],
     [
      "karobar-e-shauq",
      "the business of passion"
     ],
     [
      "zauq-e-nazzara",
      "the relish of gazing"
     ],
     [
      "jamal",
      "beauty"
     ]
    ],
    "hi": [
     [
      "फ़ुर्सत",
      "फ़ुरसत, अवकाश"
     ],
     [
      "कारोबार-ए-शौक़",
      "इश्क़ का कारोबार"
     ],
     [
      "ज़ौक़-ए-नज़्ज़ारा",
      "देखने का चाव"
     ],
     [
      "जमाल",
      "हुस्न"
     ]
    ],
    "ur": [
     [
      "فرصت",
      "فرصت، فراغت"
     ],
     [
      "کاروبارِ شوق",
      "عشق کا کاروبار"
     ],
     [
      "ذوقِ نظارہ",
      "دیکھنے کا چاؤ"
     ],
     [
      "جمال",
      "حسن"
     ]
    ]
   }
  },
  {
   "en": "Never mind the heart — even the mind is gone now; where is that old tumult of obsession with her fine down and beauty-spot? Both passion's seat and reason's seat are spent.",
   "hi": "दिल तो दिल, अब वो दिमाग़ भी न रहा; उस ख़त-ओ-ख़ाल के जुनून का शोर अब कहाँ? इश्क़ का ठिकाना और अक़्ल का ठिकाना, दोनों ख़त्म।",
   "ur": "دل تو دل، اب وہ دماغ بھی نہ رہا؛ اس خط و خال کے جنون کا شور اب کہاں؟ عشق کا ٹھکانہ اور عقل کا ٹھکانہ، دونوں ختم۔",
   "words": {
    "en": [
     [
      "shor-e-sauda",
      "the tumult of obsession/madness"
     ],
     [
      "khatt-o-khaal",
      "the down and beauty-spot; the face's features"
     ]
    ],
    "hi": [
     [
      "शोर-ए-सौदा",
      "जुनून का शोर"
     ],
     [
      "ख़त्त-ओ-ख़ाल",
      "रुख़्सार की रोमावली और तिल; नैन-नक़्श"
     ]
    ],
    "ur": [
     [
      "شورِ سودا",
      "جنون کا شور"
     ],
     [
      "خط و خال",
      "رخسار کی روئیں اور تل؛ نین نقش"
     ]
    ]
   }
  },
  {
   "en": "That richness used to come from imagining one particular person; where now is that grace and elegance of imagination? Without her, even his power to dream beautifully has faded.",
   "hi": "वो सब एक शख़्स के तसव्वुर से था; अब वो ख़याल की रानाई-ओ-नफ़ासत कहाँ? उसके बिना ख़ूबसूरती से ख़्वाब बुनने की ताक़त भी जाती रही।",
   "ur": "وہ سب ایک شخص کے تصور سے تھا؛ اب وہ خیال کی رعنائی و نفاست کہاں؟ اس کے بغیر خوبصورتی سے خواب بننے کی طاقت بھی جاتی رہی۔",
   "words": {
    "en": [
     [
      "tasavvur",
      "imagining, contemplation"
     ],
     [
      "ranai-e-khayal",
      "the grace/elegance of imagination"
     ]
    ],
    "hi": [
     [
      "तसव्वुर",
      "कल्पना, ध्यान"
     ],
     [
      "रानाई-ए-ख़याल",
      "ख़याल की ख़ूबसूरती"
     ]
    ],
    "ur": [
     [
      "تصور",
      "تخیل، دھیان"
     ],
     [
      "رعنائیِ خیال",
      "خیال کی خوبصورتی"
     ]
    ]
   }
  },
  {
   "en": "Weeping tears of blood is not so easy a thing; where is the strength in the heart, the vigour in the liver, for that? He no longer has even the power to grieve to the full.",
   "hi": "ख़ून के आँसू रोना इतना आसान नहीं; उसके लिए दिल में ताक़त और जिगर में दम कहाँ? अब तो भरपूर ग़म करने की सकत भी नहीं।",
   "ur": "خون کے آنسو رونا اتنا آسان نہیں؛ اس کے لیے دل میں طاقت اور جگر میں دم کہاں؟ اب تو بھرپور غم کرنے کی سکت بھی نہیں۔",
   "words": {
    "en": [
     [
      "lahu rona",
      "to weep tears of blood"
     ],
     [
      "taqat",
      "strength"
     ],
     [
      "jigar",
      "the liver, seat of courage"
     ]
    ],
    "hi": [
     [
      "लहू रोना",
      "ख़ून के आँसू बहाना"
     ],
     [
      "ताक़त",
      "शक्ति"
     ],
     [
      "जिगर",
      "कलेजा, हौसले का ठिकाना"
     ]
    ],
    "ur": [
     [
      "لہو رونا",
      "خون کے آنسو بہانا"
     ],
     [
      "طاقت",
      "قوت"
     ],
     [
      "جگر",
      "کلیجہ، حوصلے کا مرکز"
     ]
    ]
   }
  },
  {
   "en": "The gambling-house of love has slipped from my hands; and even if I went there, where is the stake left in my purse to wager? He is too bankrupt of passion now to gamble at love at all.",
   "hi": "इश्क़ का क़िमार-ख़ाना (जुआघर) मेरे हाथ से छूट गया; और वहाँ जाऊँ भी तो दामन में लगाने को माल कहाँ? अब इश्क़ का दाँव लगाने का जज़्बा ही दीवाला हो चुका।",
   "ur": "عشق کا قمار خانہ (جوا گھر) میرے ہاتھ سے چھوٹ گیا؛ اور وہاں جاؤں بھی تو دامن میں لگانے کو مال کہاں؟ اب عشق کا داؤ لگانے کا جذبہ ہی دیوالہ ہو چکا۔",
   "words": {
    "en": [
     [
      "qimar-khana",
      "a gambling-house"
     ],
     [
      "girah",
      "a knot in the sash; one's purse"
     ],
     [
      "maal",
      "wealth, stake"
     ]
    ],
    "hi": [
     [
      "क़िमार-ख़ाना",
      "जुआघर"
     ],
     [
      "गिरह",
      "कमरबंद की गाँठ; जेब/पूँजी"
     ],
     [
      "माल",
      "धन, दाँव"
     ]
    ],
    "ur": [
     [
      "قمار خانہ",
      "جوا گھر"
     ],
     [
      "گرہ",
      "کمربند کی گانٹھ؛ جیب/پونجی"
     ],
     [
      "مال",
      "دولت، داؤ"
     ]
    ]
   }
  },
  {
   "en": "Here I am, wearing out my head in worldly cares — but where do I belong, and where does this burden belong? Mundane affairs are an ill-fitting torment for a man of his temper.",
   "hi": "मैं दुनिया की फ़िक्र में सर खपाता फिरता हूँ — पर मैं कहाँ और ये मुसीबत कहाँ? दुनियावी झंझट उस जैसे आदमी के लिए बे-जोड़ अज़ाब है।",
   "ur": "میں دنیا کی فکر میں سر کھپاتا پھرتا ہوں — پر میں کہاں اور یہ مصیبت کہاں؟ دنیاوی جھنجٹ اس جیسے آدمی کے لیے بے جوڑ عذاب ہے۔",
   "words": {
    "en": [
     [
      "fikr-e-duniya",
      "worldly care, anxiety"
     ],
     [
      "sar khapana",
      "to wear out one's head"
     ],
     [
      "vabal",
      "a burden, a torment"
     ]
    ],
    "hi": [
     [
      "फ़िक्र-ए-दुनिया",
      "दुनियावी चिंता"
     ],
     [
      "सर खपाना",
      "सर खपाना, जूझना"
     ],
     [
      "वबाल",
      "बोझ, मुसीबत"
     ]
    ],
    "ur": [
     [
      "فکرِ دنیا",
      "دنیاوی فکر"
     ],
     [
      "سر کھپانا",
      "سر کھپانا، جوجھنا"
     ],
     [
      "وبال",
      "بوجھ، مصیبت"
     ]
    ]
   }
  },
  {
   "en": "My powers have grown feeble, Ghalib; where now is that balance among the elements of the body? Age has upset the old equilibrium of his constitution.",
   "hi": "मेरी ताक़तें ढीली पड़ गईं, ग़ालिब; अब बदन के अनासिर में वो ए'तिदाल (संतुलन) कहाँ? बुढ़ापे ने जिस्म की पुरानी मुवाज़नत बिगाड़ दी।",
   "ur": "میری طاقتیں ڈھیلی پڑ گئیں، غالب؛ اب بدن کے عناصر میں وہ اعتدال (توازن) کہاں؟ بڑھاپے نے جسم کی پرانی موازنت بگاڑ دی۔",
   "words": {
    "en": [
     [
      "muzmahil",
      "exhausted, enfeebled"
     ],
     [
      "quva",
      "powers, faculties"
     ],
     [
      "anasir",
      "the elements (of the body)"
     ],
     [
      "etidal",
      "balance, equilibrium"
     ]
    ],
    "hi": [
     [
      "मुज़्महिल",
      "थका हुआ, निढाल"
     ],
     [
      "क़वा",
      "शक्तियाँ, इंद्रियाँ"
     ],
     [
      "अनासिर",
      "तत्व (शरीर के)"
     ],
     [
      "ए'तिदाल",
      "संतुलन"
     ]
    ],
    "ur": [
     [
      "مضمحل",
      "تھکا ہوا، نڈھال"
     ],
     [
      "قوی",
      "طاقتیں، قوتیں"
     ],
     [
      "عناصر",
      "عناصر (بدن کے)"
     ],
     [
      "اعتدال",
      "توازن"
     ]
    ]
   }
  },
  {
   "en": "She might well not grudge me a kiss — but where do I have the strength even to ask for it? He is now too spent to request even what she would readily grant.",
   "hi": "शायद वो बोसे में कोई आनाकानी भी न करे — पर मुझ में तो सवाल करने की ताक़त ही कहाँ? अब वो इतने निढाल हैं कि जो महबूब सहज दे दे, उसे माँगने का दम भी नहीं।",
   "ur": "شاید وہ بوسے میں کوئی آنا کانی بھی نہ کرے — پر مجھ میں تو سوال کرنے کی طاقت ہی کہاں؟ اب وہ اتنے نڈھال ہیں کہ جو محبوب سہج دے دے، اسے مانگنے کا دم بھی نہیں۔",
   "words": {
    "en": [
     [
      "bosa",
      "a kiss"
     ],
     [
      "muzaiqa",
      "an objection, grudging"
     ],
     [
      "taqat-e-saval",
      "the strength to ask"
     ]
    ],
    "hi": [
     [
      "बोसा",
      "चुंबन"
     ],
     [
      "मुज़ाइक़ा",
      "आपत्ति, आनाकानी"
     ],
     [
      "ताक़त-ए-सवाल",
      "माँगने की ताक़त"
     ]
    ],
    "ur": [
     [
      "بوسہ",
      "چومنا"
     ],
     [
      "مضائقہ",
      "اعتراض، آنا کانی"
     ],
     [
      "طاقتِ سوال",
      "مانگنے کی طاقت"
     ]
    ]
   }
  },
  {
   "en": "The base, low heavens strike without any restraint; where would this tyrant ever feel a flicker of shame? Fate oppresses mercilessly and is incapable of remorse.",
   "hi": "ये कमीना आसमान बे-धड़क वार करता है; इस ज़ालिम को शर्म कहाँ आती है? तक़दीर बे-रहमी से सितम ढाती है और उसे पशेमानी छू तक नहीं जाती।",
   "ur": "یہ کمینہ آسمان بے دھڑک وار کرتا ہے؛ اس ظالم کو شرم کہاں آتی ہے؟ تقدیر بے رحمی سے ستم ڈھاتی ہے اور اسے پشیمانی چھو تک نہیں جاتی۔",
   "words": {
    "en": [
     [
      "falak-e-sifla",
      "the base, low heavens; mean fate"
     ],
     [
      "be-muhaba",
      "without restraint or fear"
     ],
     [
      "sitam-gar",
      "a tyrant, an oppressor"
     ],
     [
      "infial",
      "shame, remorse"
     ]
    ],
    "hi": [
     [
      "फ़लक-ए-सिफ़्ला",
      "कमीना आसमान; नीच तक़दीर"
     ],
     [
      "बे-मुहाबा",
      "बे-धड़क, बे-ख़ौफ़"
     ],
     [
      "सितम-गर",
      "ज़ालिम"
     ],
     [
      "इंफ़िआल",
      "शर्म, पशेमानी"
     ]
    ],
    "ur": [
     [
      "فلکِ سفلہ",
      "کمینہ آسمان؛ نیچ تقدیر"
     ],
     [
      "بے محابا",
      "بے دھڑک، بے خوف"
     ],
     [
      "ستم گر",
      "ظالم"
     ],
     [
      "انفعال",
      "شرم، پشیمانی"
     ]
    ]
   }
  }
 ],
 "121": [
  {
   "en": "Once again my weeping eye came back to me — heart and liver came thirsting to cry out. The old grief returns, and his very body aches to pour itself out in lament once more.",
   "hi": "फिर मुझे अपनी भीगी आँख याद आई — दिल और जिगर फ़रियाद के प्यासे होकर लौट आए। पुराना ग़म फिर लौट आता है, और उसका पूरा वुजूद दोबारा रो पड़ने को तड़पता है।",
   "ur": "پھر مجھے اپنی بھیگی آنکھ یاد آئی — دل اور جگر فریاد کے پیاسے ہو کر لوٹ آئے۔ پرانا غم پھر لوٹ آتا ہے، اور اس کا پورا وجود دوبارہ رو پڑنے کو تڑپتا ہے۔",
   "words": {
    "en": [
     [
      "dida-e-tar",
      "the weeping, moist eye"
     ],
     [
      "tishna-e-faryad",
      "thirsting to lament"
     ]
    ],
    "hi": [
     [
      "दीदा-ए-तर",
      "भीगी, रोती आँख"
     ],
     [
      "तिश्ना-ए-फ़रयाद",
      "फ़रियाद का प्यासा"
     ]
    ],
    "ur": [
     [
      "دیدۂ تر",
      "بھیگی، روتی آنکھ"
     ],
     [
      "تشنۂ فریاد",
      "فریاد کا پیاسا"
     ]
    ]
   }
  },
  {
   "en": "Doomsday had not yet even caught its breath — when again the memory of your departure came to me. Even the great catastrophe of Judgment had not rested when a greater one, the recollection of her leaving, returned.",
   "hi": "क़यामत ने अभी दम भी न लिया था — कि फिर तेरे वक़्त-ए-सफ़र की याद आ गई। हश्र की बड़ी आफ़त ने अभी सुस्ताया भी न था कि उससे बड़ी आफ़त — तेरे जाने की याद — फिर लौट आई।",
   "ur": "قیامت نے ابھی دم بھی نہ لیا تھا — کہ پھر تیرے وقتِ سفر کی یاد آ گئی۔ حشر کی بڑی آفت نے ابھی سستایا بھی نہ تھا کہ اس سے بڑی آفت — تیرے جانے کی یاد — پھر لوٹ آئی۔",
   "words": {
    "en": [
     [
      "hanuz",
      "still, as yet"
     ],
     [
      "vaqt-e-safar",
      "the time of departure"
     ]
    ],
    "hi": [
     [
      "हनूज़",
      "अभी, अब तक"
     ],
     [
      "वक़्त-ए-सफ़र",
      "रुख़सत का वक़्त"
     ]
    ],
    "ur": [
     [
      "ہنوز",
      "ابھی، اب تک"
     ],
     [
      "وقتِ سفر",
      "رخصت کا وقت"
     ]
    ]
   }
  },
  {
   "en": "The innocent simplicities of longing — that is to say, again that bewitching trickery of her glance came to me. His naive desire brings back the magical, deceiving play of her eyes.",
   "hi": "तमन्ना की भोली सादगियाँ — यानी फिर वो नज़र का नैरंग याद आ गया। उनकी मासूम आरज़ू उस निगाह के जादू-भरे, फ़रेब देते खेल को फिर याद दिला देती है।",
   "ur": "تمنا کی بھولی سادگیاں — یعنی پھر وہ نظر کا نیرنگ یاد آ گیا۔ ان کی معصوم آرزو اس نگاہ کے جادو بھرے، فریب دیتے کھیل کو پھر یاد دلا دیتی ہے۔",
   "words": {
    "en": [
     [
      "sadgi-ha-e-tamanna",
      "the naive simplicities of longing"
     ],
     [
      "nairang-e-nazar",
      "the magic/illusion of the glance"
     ]
    ],
    "hi": [
     [
      "सादगी-हा-ए-तमन्ना",
      "आरज़ू की भोली सादगियाँ"
     ],
     [
      "नैरंग-ए-नज़र",
      "निगाह का जादू/फ़रेब"
     ]
    ],
    "ur": [
     [
      "سادگی ہائے تمنا",
      "آرزو کی بھولی سادگیاں"
     ],
     [
      "نیرنگِ نظر",
      "نگاہ کا جادو/فریب"
     ]
    ]
   }
  },
  {
   "en": "An excuse for my faltering, O longing of my heart — I recalled that it was the liver that used to lament. As his strength fails, he remembers it was the liver, seat of blood and passion, that once did the crying for him.",
   "hi": "ऐ हसरत-ए-दिल, मेरी वामांदगी का उज़्र यही — याद आया कि नाला तो जिगर करता था। जैसे-जैसे ताक़त जवाब देती है, उन्हें याद आता है कि रोना-गाना तो जिगर का काम था, दिल का नहीं।",
   "ur": "اے حسرتِ دل، میری واماندگی کا عذر یہی — یاد آیا کہ نالہ تو جگر کرتا تھا۔ جیسے جیسے طاقت جواب دیتی ہے، انہیں یاد آتا ہے کہ رونا گانا تو جگر کا کام تھا، دل کا نہیں۔",
   "words": {
    "en": [
     [
      "uzr-e-vamandagi",
      "an excuse for exhaustion/lagging behind"
     ],
     [
      "hasrat-e-dil",
      "the longing of the heart"
     ],
     [
      "nala",
      "a lament, a wail"
     ]
    ],
    "hi": [
     [
      "उज़्र-ए-वामांदगी",
      "थकन/पिछड़ने का बहाना"
     ],
     [
      "हसरत-ए-दिल",
      "दिल की हसरत"
     ],
     [
      "नाला",
      "कराह, फ़रियाद"
     ]
    ],
    "ur": [
     [
      "عذرِ واماندگی",
      "تھکن/پیچھے رہ جانے کا عذر"
     ],
     [
      "حسرتِ دل",
      "دل کی حسرت"
     ],
     [
      "نالہ",
      "کراہ، فریاد"
     ]
    ]
   }
  },
  {
   "en": "Life would somehow have passed anyway — why did your pathway have to come back to mind? He could have drifted numbly to the end; the memory of her street tore open all the old longing. A famous verse.",
   "hi": "ज़िंदगी यूँ भी किसी तरह गुज़र ही जाती — फिर तेरा राहगुज़र क्यों याद आया? वो यूँ ही बे-हिस होकर ज़िंदगी काट लेते; तेरी गली की याद ने सारी पुरानी तड़प फिर छेड़ दी। एक मशहूर शेर।",
   "ur": "زندگی یوں بھی کسی طرح گزر ہی جاتی — پھر تیرا رہگزر کیوں یاد آیا؟ وہ یوں ہی بے حس ہو کر زندگی کاٹ لیتے؛ تیری گلی کی یاد نے ساری پرانی تڑپ پھر چھیڑ دی۔ ایک مشہور شعر۔",
   "words": {
    "en": [
     [
      "rahguzar",
      "a pathway, the street one passes through"
     ]
    ],
    "hi": [
     [
      "राहगुज़र",
      "रास्ता, गुज़रगाह"
     ]
    ],
    "ur": [
     [
      "رہگزر",
      "راستہ، گزرگاہ"
     ]
    ]
   }
  },
  {
   "en": "What a quarrel I would have with Rizwan — if, in paradise itself, I remembered your house! Even in heaven he would fight its keeper, pining to leave for her earthly home. A playful, tender hyperbole.",
   "hi": "रिज़वाँ से ख़ूब लड़ाई होगी — अगर जन्नत में भी तेरा घर याद आ गया! वो बहिश्त में भी उसके दरबान से झगड़ पड़ेंगे, तेरे दुनियावी घर के लिए तड़पते हुए। एक शरारती, प्यारा मुबालग़ा।",
   "ur": "رضواں سے خوب لڑائی ہوگی — اگر جنت میں بھی تیرا گھر یاد آ گیا! وہ بہشت میں بھی اس کے دربان سے جھگڑ پڑیں گے، تیرے دنیاوی گھر کے لیے تڑپتے ہوئے۔ ایک شرارتی، پیارا مبالغہ۔",
   "words": {
    "en": [
     [
      "rizvan",
      "Rizwan, the keeper of paradise"
     ],
     [
      "khuld",
      "paradise"
     ]
    ],
    "hi": [
     [
      "रिज़वाँ",
      "जन्नत का दरबान रिज़वान"
     ],
     [
      "ख़ुल्द",
      "जन्नत"
     ]
    ],
    "ur": [
     [
      "رضواں",
      "جنت کا دربان رضوان"
     ],
     [
      "خلد",
      "جنت"
     ]
    ]
   }
  },
  {
   "en": "Ah, where is that old boldness to complain now? Weary of the heart, I remembered the liver. His spirit to cry out has gone; fed up with the spent heart, he turns to the liver instead.",
   "hi": "आह, वो फ़रियाद की जुरअत अब कहाँ — दिल से तंग आकर जिगर याद आया। शिकायत करने का हौसला जाता रहा; थके हुए दिल से उकताकर वो जिगर की ओर मुड़ते हैं।",
   "ur": "آہ، وہ فریاد کی جرأت اب کہاں — دل سے تنگ آ کر جگر یاد آیا۔ شکایت کرنے کا حوصلہ جاتا رہا؛ تھکے ہوئے دل سے اکتا کر وہ جگر کی اور مڑتے ہیں۔",
   "words": {
    "en": [
     [
      "jurat-e-faryad",
      "the courage to lament"
     ],
     [
      "tang aana",
      "to be fed up, exasperated"
     ]
    ],
    "hi": [
     [
      "जुरअत-ए-फ़रियाद",
      "फ़रियाद का हौसला"
     ],
     [
      "तंग आना",
      "उकता जाना, आजिज़ आना"
     ]
    ],
    "ur": [
     [
      "جرأتِ فریاد",
      "فریاد کا حوصلہ"
     ],
     [
      "تنگ آنا",
      "اکتا جانا، عاجز آنا"
     ]
    ]
   }
  },
  {
   "en": "Again my thought turns toward your lane — it seems I have remembered my lost heart. His wandering mind heads for her street, as if to go and reclaim the heart he mislaid there.",
   "hi": "फिर मेरा ख़याल तेरे कूचे की ओर जाता है — लगता है मुझे अपना खोया दिल याद आ गया। उनका भटकता ख़याल तेरी गली को चल पड़ता है, गोया वहीं छूटा दिल लेने जा रहा हो।",
   "ur": "پھر میرا خیال تیرے کوچے کی اور جاتا ہے — لگتا ہے مجھے اپنا کھویا دل یاد آ گیا۔ ان کا بھٹکتا خیال تیری گلی کو چل پڑتا ہے، گویا وہیں چھوٹا دل لینے جا رہا ہو۔",
   "words": {
    "en": [
     [
      "kucha",
      "a lane, a street"
     ],
     [
      "dil-e-gum-gashta",
      "the lost, strayed heart"
     ]
    ],
    "hi": [
     [
      "कूचा",
      "गली, मोहल्ला"
     ],
     [
      "दिल-ए-गुम-गश्ता",
      "खोया हुआ दिल"
     ]
    ],
    "ur": [
     [
      "کوچہ",
      "گلی، محلہ"
     ],
     [
      "دلِ گم گشتہ",
      "کھویا ہوا دل"
     ]
    ]
   }
  },
  {
   "en": "What a desolation this desolation is — seeing the wilderness, I remembered home. His inner ruin is so vast that even the empty desert, by contrast, brings back the thought of a home. A celebrated verse.",
   "hi": "ये तो कोई वीरानी-सी वीरानी है — दश्त को देखकर घर याद आ गया। उनका अंदरूनी उजाड़ इतना बड़ा है कि सुनसान सहरा भी, बरअक्स, घर की याद दिला देता है। एक मशहूर शेर।",
   "ur": "یہ تو کوئی ویرانی سی ویرانی ہے — دشت کو دیکھ کر گھر یاد آ گیا۔ ان کا اندرونی اجاڑ اتنا بڑا ہے کہ سنسان صحرا بھی، برعکس، گھر کی یاد دلا دیتا ہے۔ ایک مشہور شعر۔",
   "words": {
    "en": [
     [
      "virani",
      "desolation, ruin"
     ],
     [
      "dasht",
      "a wilderness, a desert"
     ]
    ],
    "hi": [
     [
      "वीरानी",
      "उजाड़, सूनापन"
     ],
     [
      "दश्त",
      "वीराना, सहरा"
     ]
    ],
    "ur": [
     [
      "ویرانی",
      "اجاڑ، سنسان پن"
     ],
     [
      "دشت",
      "ویرانہ، صحرا"
     ]
    ]
   }
  },
  {
   "en": "In my childhood, Asad, I had picked up a stone to throw at Majnun — when I remembered my own head. As a boy he moved to stone the mad lover, then recalled his own head, foreseeing that one day he too would be the madman stoned. A flash of self-recognition.",
   "hi": "असद, लड़कपन में मैंने मजनूँ पर — पत्थर उठाया था कि अपना सर याद आ गया। बचपन में वो दीवाने मजनूँ को पत्थर मारने चले, फिर अपना सर याद आया — कि कल को वो ख़ुद वही पत्थर खाने वाला मजनूँ होगा। ख़ुद को पहचानने की एक झलक।",
   "ur": "اسد، لڑکپن میں میں نے مجنوں پر — پتھر اٹھایا تھا کہ اپنا سر یاد آ گیا۔ بچپن میں وہ دیوانے مجنوں کو پتھر مارنے چلے، پھر اپنا سر یاد آیا — کہ کل کو وہ خود وہی پتھر کھانے والا مجنوں ہوگا۔ خود کو پہچاننے کی ایک جھلک۔",
   "words": {
    "en": [
     [
      "sang",
      "a stone"
     ],
     [
      "sar",
      "the head"
     ]
    ],
    "hi": [
     [
      "संग",
      "पत्थर"
     ],
     [
      "सर",
      "सिर"
     ]
    ],
    "ur": [
     [
      "سنگ",
      "پتھر"
     ],
     [
      "سر",
      "سر"
     ]
    ]
   }
  },
  {
   "en": "In the very midst of union, the fear of separation came to me — in the heart of paradise, I remembered hell. Even at the height of bliss he is haunted by dread of its loss; joy itself carries the shadow of its ending.",
   "hi": "वस्ल के ऐन बीच में हिज्र का डर याद आया — ठीक जन्नत में सक़र (दोज़ख़) याद आया। मिलन की इंतिहा पर भी उन्हें उसके छिन जाने का ख़ौफ़ सताता है; ख़ुशी ख़ुद अपने अंजाम का साया साथ लाती है।",
   "ur": "وصل کے عین بیچ میں ہجر کا ڈر یاد آیا — ٹھیک جنت میں سقر (دوزخ) یاد آیا۔ ملن کی انتہا پر بھی انہیں اس کے چھن جانے کا خوف ستاتا ہے؛ خوشی خود اپنے انجام کا سایہ ساتھ لاتی ہے۔",
   "words": {
    "en": [
     [
      "vasl",
      "union"
     ],
     [
      "hijr",
      "separation"
     ],
     [
      "saqar",
      "hell, the fire"
     ]
    ],
    "hi": [
     [
      "वस्ल",
      "मिलन"
     ],
     [
      "हिज्र",
      "जुदाई"
     ],
     [
      "सक़र",
      "दोज़ख़, नरक"
     ]
    ],
    "ur": [
     [
      "وصل",
      "ملن"
     ],
     [
      "ہجر",
      "جدائی"
     ],
     [
      "سقر",
      "دوزخ"
     ]
    ]
   }
  }
 ],
 "122": [
  {
   "en": "Once again a certain restlessness has seized the heart; the breast goes seeking a deep, mortal wound. The old longing has returned, and his chest craves a fresh, killing wound. The opening verse.",
   "hi": "फिर कुछ दिल को एक बेक़रारी-सी है; सीना एक गहरे, कारी ज़ख़्म का जूया (तलबगार) है। पुरानी तड़प लौट आई, और सीना एक नए, जानलेवा ज़ख़्म को ढूँढ रहा है। मतला।",
   "ur": "پھر کچھ دل کو ایک بے قراری سی ہے؛ سینہ ایک گہرے، کاری زخم کا جویا (طلب گار) ہے۔ پرانی تڑپ لوٹ آئی، اور سینہ ایک نئے، جان لیوا زخم کو ڈھونڈ رہا ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "be-qarari",
      "restlessness"
     ],
     [
      "juya",
      "seeker, in search of"
     ],
     [
      "zakhm-e-kari",
      "a deep, mortal wound"
     ]
    ],
    "hi": [
     [
      "बे-क़रारी",
      "बेचैनी"
     ],
     [
      "जूया",
      "तलाश में, तलबगार"
     ],
     [
      "ज़ख़्म-ए-कारी",
      "गहरा, जानलेवा घाव"
     ]
    ],
    "ur": [
     [
      "بے قراری",
      "بے چینی"
     ],
     [
      "جویا",
      "تلاش میں، طلب گار"
     ],
     [
      "زخمِ کاری",
      "گہرا، جان لیوا زخم"
     ]
    ]
   }
  },
  {
   "en": "Again the fingernail has begun to dig at the liver — it is the arrival of the tulip-planting season. His nails claw his liver afresh, and the red wounds bloom like tulips: the spring of self-wounding is back.",
   "hi": "फिर नाख़ुन जिगर खोदने लगा है — ये लाला-कारी (लाला उगाने) के मौसम की आमद है। नाख़ुन फिर जिगर नोचते हैं, और सुर्ख़ ज़ख़्म लाले की तरह खिलते हैं: ख़ुद-ज़नी की बहार लौट आई।",
   "ur": "پھر ناخن جگر کھودنے لگا ہے — یہ لالہ کاری (لالہ اگانے) کے موسم کی آمد ہے۔ ناخن پھر جگر نوچتے ہیں، اور سرخ زخم لالے کی طرح کھلتے ہیں: خود زنی کی بہار لوٹ آئی۔",
   "words": {
    "en": [
     [
      "jigar",
      "the liver"
     ],
     [
      "nakhun",
      "the fingernail"
     ],
     [
      "amad",
      "arrival, coming"
     ],
     [
      "fasl-e-lala-kari",
      "the season of tulip-planting"
     ]
    ],
    "hi": [
     [
      "जिगर",
      "कलेजा"
     ],
     [
      "नाख़ुन",
      "नाख़ून"
     ],
     [
      "आमद",
      "आगमन"
     ],
     [
      "फ़स्ल-ए-लाला-कारी",
      "लाला उगाने का मौसम"
     ]
    ],
    "ur": [
     [
      "جگر",
      "جگر"
     ],
     [
      "ناخن",
      "ناخن"
     ],
     [
      "آمد",
      "آمد، آنا"
     ],
     [
      "فصلِ لالہ کاری",
      "لالہ اگانے کا موسم"
     ]
    ]
   }
  },
  {
   "en": "The qibla toward which my humble, supplicating gaze aims is, once more, that same curtained camel-litter. His worshipful eye again turns to the beloved's veiled howdah as the holy direction of its devotion.",
   "hi": "निगाह-ए-नियाज़ (आजिज़ी भरी निगाह) के मक़सद का क़िबला फिर वही पर्दा-ए-अमारी (ऊँट की पर्देदार पालकी) है। उसकी इबादत-भरी निगाह फिर महबूब की पर्देदार अमारी को अपना क़िबला बना लेती है।",
   "ur": "نگاہِ نیاز (عاجزی بھری نگاہ) کے مقصد کا قبلہ پھر وہی پردۂ عماری (اونٹ کی پردے دار پالکی) ہے۔ اس کی عبادت بھری نگاہ پھر محبوب کی پردے دار عماری کو اپنا قبلہ بنا لیتی ہے۔",
   "words": {
    "en": [
     [
      "qibla",
      "the direction of worship, the focal point"
     ],
     [
      "nigah-e-niyaz",
      "the gaze of humble devotion"
     ],
     [
      "parda-e-amari",
      "the curtain of the camel-litter (howdah)"
     ]
    ],
    "hi": [
     [
      "क़िबला",
      "इबादत की दिशा, केंद्र"
     ],
     [
      "निगाह-ए-नियाज़",
      "आजिज़ी भरी निगाह"
     ],
     [
      "पर्दा-ए-अमारी",
      "अमारी (पालकी) का पर्दा"
     ]
    ],
    "ur": [
     [
      "قبلہ",
      "عبادت کی سمت، مرکز"
     ],
     [
      "نگاہِ نیاز",
      "عاجزی بھری نگاہ"
     ],
     [
      "پردۂ عماری",
      "عماری (پالکی) کا پردہ"
     ]
    ]
   }
  },
  {
   "en": "The eye is the broker of the merchandise of disgrace; the heart is the buyer of the relish of abasement. His eye peddles scandal, and his heart willingly purchases the very pleasure of being abased.",
   "hi": "चश्म (आँख) रुस्वाई के माल की दल्लाल है; दिल ख़्वारी (ज़िल्लत) के ज़ौक़ का ख़रीदार है। आँख बदनामी का सौदा कराती है, और दिल ज़िल्लत के मज़े को ख़रीद लेता है।",
   "ur": "چشم (آنکھ) رسوائی کے مال کی دلال ہے؛ دل خواری (ذلت) کے ذوق کا خریدار ہے۔ آنکھ بدنامی کا سودا کراتی ہے، اور دل ذلت کے مزے کو خرید لیتا ہے۔",
   "words": {
    "en": [
     [
      "dallal",
      "a broker"
     ],
     [
      "jins-e-rusvai",
      "the merchandise of disgrace"
     ],
     [
      "zauq-e-khwari",
      "the relish of abasement"
     ]
    ],
    "hi": [
     [
      "दल्लाल",
      "दलाल, बिचौलिया"
     ],
     [
      "जिंस-ए-रुस्वाई",
      "रुस्वाई का माल"
     ],
     [
      "ज़ौक़-ए-ख़्वारी",
      "ज़िल्लत का चाव"
     ]
    ],
    "ur": [
     [
      "دلال",
      "دلال، بیچ والا"
     ],
     [
      "جنسِ رسوائی",
      "رسوائی کا مال"
     ],
     [
      "ذوقِ خواری",
      "ذلت کا چاؤ"
     ]
    ]
   }
  },
  {
   "en": "The same hundred-hued ceaseless lamenting, the same hundredfold shedding of tears. All the old, many-coloured wailing and endless weeping have come flooding back.",
   "hi": "वही सद-रंग (सौ रंग की) नाला-फ़रसाई (लगातार फ़रियाद), वही सद-गोना (सौ गुना) अश्क-बारी (आँसू बहाना)। पुरानी रंग-बिरंगी फ़रियाद और बे-इंतिहा रुलाई लौट आई।",
   "ur": "وہی صد رنگ (سو رنگ کی) نالہ فرسائی (مسلسل فریاد)، وہی صد گونہ (سو گنا) اشک باری (آنسو بہانا)۔ پرانی رنگ برنگی فریاد اور بے انتہا رلائی لوٹ آئی۔",
   "words": {
    "en": [
     [
      "sad-rang",
      "hundred-coloured"
     ],
     [
      "nala-farsai",
      "ceaseless lamenting"
     ],
     [
      "sad-gona",
      "hundredfold"
     ],
     [
      "ashk-bari",
      "shedding of tears"
     ]
    ],
    "hi": [
     [
      "सद-रंग",
      "सौ रंग वाला"
     ],
     [
      "नाला-फ़रसाई",
      "लगातार फ़रियाद"
     ],
     [
      "सद-गोना",
      "सौ गुना"
     ],
     [
      "अश्क-बारी",
      "आँसू बहाना"
     ]
    ],
    "ur": [
     [
      "صد رنگ",
      "سو رنگ والا"
     ],
     [
      "نالہ فرسائی",
      "مسلسل فریاد"
     ],
     [
      "صد گونہ",
      "سو گنا"
     ],
     [
      "اشک باری",
      "آنسو بہانا"
     ]
    ]
   }
  },
  {
   "en": "Longing once more for her coquettish gait, the heart has become a whole Doomsday-land of restlessness. Desire for her graceful walk turns his heart into an entire plain churning with resurrection-day turmoil.",
   "hi": "ख़िराम-ए-नाज़ (नाज़ भरी चाल) की हवा (चाहत) से दिल फिर महशरिस्तान-ए-बेक़रारी (बेक़रारी का हश्र-मैदान) बन गया है। उसकी नज़ाकत-भरी चाल की चाहत में दिल पूरा क़यामत-सा बेक़रार मैदान बन जाता है।",
   "ur": "خرامِ ناز (ناز بھری چال) کی ہوا (چاہت) سے دل پھر محشرستانِ بے قراری (بے قراری کا حشر میدان) بن گیا ہے۔ اس کی نزاکت بھری چال کی چاہت میں دل پورا قیامت سا بے قرار میدان بن جاتا ہے۔",
   "words": {
    "en": [
     [
      "hava",
      "desire, craving"
     ],
     [
      "khiram-e-naz",
      "coquettish gait"
     ],
     [
      "mahsharistan",
      "a field of Doomsday tumult"
     ]
    ],
    "hi": [
     [
      "हवा",
      "चाहत, लालसा"
     ],
     [
      "ख़िराम-ए-नाज़",
      "नाज़ भरी चाल"
     ],
     [
      "महशरिस्तान",
      "हश्र/क़यामत का मैदान"
     ]
    ],
    "ur": [
     [
      "ہوا",
      "چاہت، للک"
     ],
     [
      "خرامِ ناز",
      "ناز بھری چال"
     ],
     [
      "محشرستان",
      "حشر/قیامت کا میدان"
     ]
    ]
   }
  },
  {
   "en": "Her splendour is once again flaunting its coquetry; every day is a marketplace of laying down one's life. Her beauty displays itself anew, and daily the lovers gather, as in a bazaar, to sacrifice their lives.",
   "hi": "जल्वा फिर अर्ज़-ए-नाज़ (नाज़ की नुमाइश) करता है; हर रोज़ जाँ-सिपारी (जान वारने) का बाज़ार गर्म है। उसका हुस्न फिर इठलाता है, और रोज़ आशिक़ बाज़ार की तरह जान देने जमा होते हैं।",
   "ur": "جلوہ پھر عرضِ ناز (ناز کی نمائش) کرتا ہے؛ ہر روز جاں سپاری (جان وارنے) کا بازار گرم ہے۔ اس کا حسن پھر اٹھلاتا ہے، اور روز عاشق بازار کی طرح جان دینے جمع ہوتے ہیں۔",
   "words": {
    "en": [
     [
      "jalwa",
      "splendour, display"
     ],
     [
      "arz-e-naz",
      "the presenting of coquetry"
     ],
     [
      "bazar-e-jaan-sipari",
      "a market of life-sacrifice"
     ]
    ],
    "hi": [
     [
      "जल्वा",
      "तजल्ली, नुमाइश"
     ],
     [
      "अर्ज़-ए-नाज़",
      "नाज़ की पेशकश"
     ],
     [
      "बाज़ार-ए-जाँ-सिपारी",
      "जान वारने का बाज़ार"
     ]
    ],
    "ur": [
     [
      "جلوہ",
      "تجلی، نمائش"
     ],
     [
      "عرضِ ناز",
      "ناز کی پیشکش"
     ],
     [
      "بازارِ جاں سپاری",
      "جان وارنے کا بازار"
     ]
    ]
   }
  },
  {
   "en": "Again I am dying for that same faithless one; again that same old life is mine. He has fallen once more for the unfaithful beloved, and the whole familiar cycle of his life resumes.",
   "hi": "फिर उसी बेवफ़ा पर मरते हैं; फिर वही (पुरानी) ज़िंदगी हमारी है। वो फिर उसी बेवफ़ा महबूब पर मर मिटे, और वही जाना-पहचाना ज़िंदगी का चक्र दोबारा शुरू।",
   "ur": "پھر اسی بے وفا پر مرتے ہیں؛ پھر وہی (پرانی) زندگی ہماری ہے۔ وہ پھر اسی بے وفا محبوب پر مر مٹے، اور وہی جانا پہچانا زندگی کا چکر دوبارہ شروع۔",
   "words": {
    "en": [
     [
      "bevafa",
      "faithless one"
     ],
     [
      "zindagi",
      "life"
     ]
    ],
    "hi": [
     [
      "बेवफ़ा",
      "बेवफ़ा, निष्ठाहीन"
     ],
     [
      "ज़िंदगी",
      "जीवन"
     ]
    ],
    "ur": [
     [
      "بے وفا",
      "بے وفا"
     ],
     [
      "زندگی",
      "زندگی"
     ]
    ]
   }
  },
  {
   "en": "Again the door of the court of coquetry has opened; the market of criminal justice is doing brisk business. The beloved's court of coquetry is in session once more, busily trying — and condemning — her lovers.",
   "hi": "फिर दर-ए-अदालत-ए-नाज़ (नाज़ की अदालत का दरवाज़ा) खुला है; फ़ौजदारी (जुर्म की अदालत) का बाज़ार गर्म है। महबूब की नाज़-अदालत फिर लगी है, आशिक़ों पर मुक़दमे और सज़ाएँ ज़ोरों पर।",
   "ur": "پھر درِ عدالتِ ناز (ناز کی عدالت کا دروازہ) کھلا ہے؛ فوجداری (جرم کی عدالت) کا بازار گرم ہے۔ محبوب کی ناز عدالت پھر لگی ہے، عاشقوں پر مقدمے اور سزائیں زوروں پر۔",
   "words": {
    "en": [
     [
      "dar-e-adalat-e-naz",
      "the door of the court of coquetry"
     ],
     [
      "garm-bazar",
      "a brisk/busy market"
     ],
     [
      "faujdari",
      "criminal court/jurisdiction"
     ]
    ],
    "hi": [
     [
      "दर-ए-अदालत-ए-नाज़",
      "नाज़ की अदालत का दर"
     ],
     [
      "गर्म-बाज़ार",
      "गर्म, चलता बाज़ार"
     ],
     [
      "फ़ौजदारी",
      "फ़ौजदारी (जुर्म की) अदालत"
     ]
    ],
    "ur": [
     [
      "درِ عدالتِ ناز",
      "ناز کی عدالت کا در"
     ],
     [
      "گرم بازار",
      "گرم، چلتا بازار"
     ],
     [
      "فوجداری",
      "فوجداری (جرم کی) عدالت"
     ]
    ]
   }
  },
  {
   "en": "Misrule is spreading across the world — once again the tresses hold the registrar's office. A pun on 'andher' (darkness and lawlessness): the dark curls are back in administrative power, so injustice reigns.",
   "hi": "जहान में अंधेर (अंधेरा/बेइंसाफ़ी) हो रहा है; ज़ुल्फ़ की फिर सिरिश्ता-दारी (दफ़्तरी ओहदा) है। ‘अंधेर’ पर मा'नी-ख़ेज़ी (अंधेरा और ज़ुल्म): स्याह ज़ुल्फ़ें फिर हुकूमत में हैं, सो बेइंसाफ़ी का राज।",
   "ur": "جہان میں اندھیر (اندھیرا/بے انصافی) ہو رہا ہے؛ زلف کی پھر سرشتہ داری (دفتری عہدہ) ہے۔ ‘اندھیر’ پر معنی خیزی (اندھیرا اور ظلم): سیاہ زلفیں پھر حکومت میں ہیں، سو بے انصافی کا راج۔",
   "words": {
    "en": [
     [
      "andher",
      "darkness; also misrule, injustice"
     ],
     [
      "zulf",
      "the tresses, locks"
     ],
     [
      "sirishta-dari",
      "the office of record-keeping/administration"
     ]
    ],
    "hi": [
     [
      "अंधेर",
      "अंधेरा; बेइंसाफ़ी, ज़ुल्म भी"
     ],
     [
      "ज़ुल्फ़",
      "केश, लट"
     ],
     [
      "सिरिश्ता-दारी",
      "दफ़्तरी/रिकॉर्ड का ओहदा"
     ]
    ],
    "ur": [
     [
      "اندھیر",
      "اندھیرا؛ بے انصافی، ظلم بھی"
     ],
     [
      "زلف",
      "زلف، لٹ"
     ],
     [
      "سرشتہ داری",
      "دفتری/ریکارڈ کا عہدہ"
     ]
    ]
   }
  },
  {
   "en": "Again the fragment of my liver has filed its plea — one cry, all sighing and wailing. A piece torn from his liver once more lodges its petition, and it is nothing but lament.",
   "hi": "फिर पारा-ए-जिगर (जिगर के टुकड़े) ने सवाल (फ़रियाद) पेश किया — एक फ़रियाद और आह-ओ-ज़ारी है। जिगर का कटा टुकड़ा फिर अर्ज़ी देता है, और वो महज़ रोना-कराहना है।",
   "ur": "پھر پارۂ جگر (جگر کے ٹکڑے) نے سوال (فریاد) پیش کیا — ایک فریاد اور آہ و زاری ہے۔ جگر کا کٹا ٹکڑا پھر عرضی دیتا ہے، اور وہ محض رونا کراہنا ہے۔",
   "words": {
    "en": [
     [
      "para-e-jigar",
      "a fragment of the liver"
     ],
     [
      "saval",
      "a plea, a petition"
     ],
     [
      "aah-o-zari",
      "sighing and wailing"
     ]
    ],
    "hi": [
     [
      "पारा-ए-जिगर",
      "जिगर का टुकड़ा"
     ],
     [
      "सवाल",
      "फ़रियाद, अर्ज़ी"
     ],
     [
      "आह-ओ-ज़ारी",
      "आहें और रोना"
     ]
    ],
    "ur": [
     [
      "پارۂ جگر",
      "جگر کا ٹکڑا"
     ],
     [
      "سوال",
      "فریاد، عرضی"
     ],
     [
      "آہ و زاری",
      "آہیں اور رونا"
     ]
    ]
   }
  },
  {
   "en": "Again witnesses to love have been demanded; the order to shed tears as evidence has been issued. In love's court, proof is required once more, so a decree goes out for tears to flow as testimony.",
   "hi": "फिर गवाह-ए-इश्क़ (इश्क़ के गवाह) तलब हुए हैं; अश्क-बारी (आँसू बहाने) का हुक्म जारी है। इश्क़ की अदालत में फिर सबूत माँगा गया, सो गवाही के तौर पर आँसू बहाने का हुक्म।",
   "ur": "پھر گواہِ عشق (عشق کے گواہ) طلب ہوئے ہیں؛ اشک باری (آنسو بہانے) کا حکم جاری ہے۔ عشق کی عدالت میں پھر ثبوت مانگا گیا، سو گواہی کے طور پر آنسو بہانے کا حکم۔",
   "words": {
    "en": [
     [
      "gavah-e-ishq",
      "witnesses of love"
     ],
     [
      "talab",
      "demanded, summoned"
     ],
     [
      "hukm-jari",
      "an order issued"
     ]
    ],
    "hi": [
     [
      "गवाह-ए-इश्क़",
      "इश्क़ के गवाह"
     ],
     [
      "तलब",
      "माँगा गया, बुलाया गया"
     ],
     [
      "हुक्म-जारी",
      "हुक्म जारी होना"
     ]
    ],
    "ur": [
     [
      "گواہِ عشق",
      "عشق کے گواہ"
     ],
     [
      "طلب",
      "مانگا گیا، بلایا گیا"
     ],
     [
      "حکم جاری",
      "حکم جاری ہونا"
     ]
    ]
   }
  },
  {
   "en": "The lawsuit that stood between the heart and the eyelashes — today its hearing comes up once again. The old case of the heart against the beloved's piercing eyelashes is back before the court for proceedings.",
   "hi": "दिल और मिज़्गाँ (पलकों) का जो मुक़द्दमा था — आज फिर उसकी रू-बकारी (सुनवाई) है। दिल बनाम महबूब की (तीर-सी) पलकों का पुराना मुक़दमा फिर सुनवाई पर है।",
   "ur": "دل اور مژگاں (پلکوں) کا جو مقدمہ تھا — آج پھر اس کی رو بکاری (سماعت) ہے۔ دل بنام محبوب کی (تیر سی) پلکوں کا پرانا مقدمہ پھر سماعت پر ہے۔",
   "words": {
    "en": [
     [
      "mizhgan",
      "the eyelashes"
     ],
     [
      "muqaddama",
      "a lawsuit, a case"
     ],
     [
      "ru-bakari",
      "a court hearing/proceeding"
     ]
    ],
    "hi": [
     [
      "मिज़्गाँ",
      "पलकें"
     ],
     [
      "मुक़द्दमा",
      "मुक़दमा, वाद"
     ],
     [
      "रू-बकारी",
      "सुनवाई, पेशी"
     ]
    ],
    "ur": [
     [
      "مژگاں",
      "پلکیں"
     ],
     [
      "مقدمہ",
      "مقدمہ، دعوی"
     ],
     [
      "رو بکاری",
      "سماعت، پیشی"
     ]
    ]
   }
  },
  {
   "en": "This self-oblivion is not without a cause, Ghalib — there is surely something it is keeping veiled. His ecstatic loss of self is no accident; it conceals some real mystery. The famous closing verse.",
   "hi": "बे-ख़ुदी बे-सबब (बे-वजह) नहीं है, ग़ालिब; कुछ तो है जिसकी ये पर्दा-दारी (परदा-पोशी) कर रही है। उनकी ख़ुद-फ़रामोशी बेवजह नहीं — ये किसी असल राज़ को छुपा रही है। मशहूर मक़ता।",
   "ur": "بے خودی بے سبب (بے وجہ) نہیں ہے، غالب؛ کچھ تو ہے جس کی یہ پردہ داری (پردہ پوشی) کر رہی ہے۔ ان کی خود فراموشی بے وجہ نہیں — یہ کسی اصل راز کو چھپا رہی ہے۔ مشہور مقطع۔",
   "words": {
    "en": [
     [
      "be-khudi",
      "self-oblivion, ecstasy"
     ],
     [
      "be-sabab",
      "without cause"
     ],
     [
      "parda-dari",
      "veiling, concealment"
     ]
    ],
    "hi": [
     [
      "बे-ख़ुदी",
      "आत्म-विस्मृति, बेख़ुदी"
     ],
     [
      "बे-सबब",
      "बेवजह"
     ],
     [
      "पर्दा-दारी",
      "परदा-पोशी, छुपाना"
     ]
    ],
    "ur": [
     [
      "بے خودی",
      "خود فراموشی، بے خودی"
     ],
     [
      "بے سبب",
      "بے وجہ"
     ],
     [
      "پردہ داری",
      "پردہ پوشی، چھپانا"
     ]
    ]
   }
  }
 ],
 "123": [
  {
   "en": "Come, for my soul has no rest; I no longer have the strength to bear the tyranny of waiting. He begs her to come at last — the cruelty of waiting has worn out his endurance. The opening verse.",
   "hi": "आ जा, कि मेरी जान को क़रार नहीं; अब इंतिज़ार के सितम को सहने की ताक़त नहीं रही। वो महबूब से आने की मिन्नत करते हैं — इंतिज़ार की बेदाद ने सब्र चुका दिया। मतला।",
   "ur": "آ جا، کہ میری جان کو قرار نہیں؛ اب انتظار کے ستم کو سہنے کی طاقت نہیں رہی۔ وہ محبوب سے آنے کی منت کرتے ہیں — انتظار کی بے داد نے صبر چکا دیا۔ مطلع۔",
   "words": {
    "en": [
     [
      "qarar",
      "rest, peace"
     ],
     [
      "bedad-e-intizar",
      "the tyranny of waiting"
     ]
    ],
    "hi": [
     [
      "क़रार",
      "चैन, सुकून"
     ],
     [
      "बेदाद-ए-इंतिज़ार",
      "इंतिज़ार का सितम"
     ]
    ],
    "ur": [
     [
      "قرار",
      "چین، سکون"
     ],
     [
      "بے دادِ انتظار",
      "انتظار کا ستم"
     ]
    ]
   }
  },
  {
   "en": "They offer paradise in exchange for the life of this world — but the intoxication is not worth the hangover. The bargain is a poor one: the promised 'high' of heaven does not match the suffering, the 'hangover,' demanded as its price.",
   "hi": "दुनिया की ज़िंदगी के बदले वो जन्नत देते हैं — पर नश्शा (लज़्ज़त) ख़ुमार (हैंगओवर/तकलीफ़) के बराबर नहीं। सौदा घाटे का: जन्नत का वादा-नश्शा उस ख़ुमार (दुख) के बराबर नहीं जो इसकी क़ीमत में चुकाना पड़ता है।",
   "ur": "دنیا کی زندگی کے بدلے وہ جنت دیتے ہیں — پر نشہ (لذت) خمار (ہینگ اوور/تکلیف) کے برابر نہیں۔ سودا گھاٹے کا: جنت کا وعدہ نشہ اس خمار (دکھ) کے برابر نہیں جو اس کی قیمت میں چکانا پڑتا ہے۔",
   "words": {
    "en": [
     [
      "jannat",
      "paradise"
     ],
     [
      "hayat-e-dahr",
      "the life of the world"
     ],
     [
      "khumar",
      "a hangover, the after-effect of wine"
     ]
    ],
    "hi": [
     [
      "जन्नत",
      "स्वर्ग"
     ],
     [
      "हयात-ए-दहर",
      "दुनिया की ज़िंदगी"
     ],
     [
      "ख़ुमार",
      "नशे का उतार, हैंगओवर"
     ]
    ],
    "ur": [
     [
      "جنت",
      "جنت"
     ],
     [
      "حیاتِ دہر",
      "دنیا کی زندگی"
     ],
     [
      "خمار",
      "نشے کا اتار، خمار"
     ]
    ]
   }
  },
  {
   "en": "Weeping drives me out of your gathering — alas, that I have no control over my crying. His uncontrollable tears get him expelled from her assembly, and he cannot hold them back.",
   "hi": "गिर्या (रोना) मुझे तेरी बज़्म से निकलवा देता है — हाय, कि रोने पर मेरा इख़्तियार नहीं। बे-इख़्तियार आँसू उसे महबूब की महफ़िल से बाहर करा देते हैं, और वो रोक नहीं पाता।",
   "ur": "گریہ (رونا) مجھے تیری بزم سے نکلوا دیتا ہے — ہائے، کہ رونے پر میرا اختیار نہیں۔ بے اختیار آنسو اسے محبوب کی محفل سے باہر کرا دیتے ہیں، اور وہ روک نہیں پاتا۔",
   "words": {
    "en": [
     [
      "girya",
      "weeping"
     ],
     [
      "bazm",
      "a gathering, an assembly"
     ],
     [
      "ikhtiyar",
      "control, power"
     ]
    ],
    "hi": [
     [
      "गिर्या",
      "रोना"
     ],
     [
      "बज़्म",
      "महफ़िल, सभा"
     ],
     [
      "इख़्तियार",
      "क़ाबू, वश"
     ]
    ],
    "ur": [
     [
      "گریہ",
      "رونا"
     ],
     [
      "بزم",
      "محفل، مجلس"
     ],
     [
      "اختیار",
      "قابو، بس"
     ]
    ]
   }
  },
  {
   "en": "To suspect any grudge in me is pointless — in the dust of true lovers there is not a speck of rancour. Lovers hold no resentment; even their ashes carry no bitterness, so she need not imagine he bears her any grievance.",
   "hi": "मुझ से रंजिश-ए-ख़ातिर का गुमान अबस (बेकार) है — आशिक़ों की ख़ाक में (रंज का) ग़ुबार तक नहीं होता। सच्चे आशिक़ बैर नहीं रखते; उनकी राख में भी कड़वाहट नहीं, सो मुझ से किसी रंजिश का शक न करो।",
   "ur": "مجھ سے رنجشِ خاطر کا گمان عبث (بے کار) ہے — عاشقوں کی خاک میں (رنج کا) غبار تک نہیں ہوتا۔ سچے عاشق بیر نہیں رکھتے؛ ان کی راکھ میں بھی کڑواہٹ نہیں، سو مجھ سے کسی رنجش کا شک نہ کرو۔",
   "words": {
    "en": [
     [
      "abas",
      "vain, pointless"
     ],
     [
      "ranjish-e-khatir",
      "resentment of the heart"
     ],
     [
      "ushshaq",
      "lovers"
     ],
     [
      "gubar",
      "dust; a trace of rancour"
     ]
    ],
    "hi": [
     [
      "अबस",
      "बेकार, व्यर्थ"
     ],
     [
      "रंजिश-ए-ख़ातिर",
      "दिल की रंजिश"
     ],
     [
      "उश्शाक़",
      "आशिक़ लोग"
     ],
     [
      "ग़ुबार",
      "धूल; रंज की लकीर"
     ]
    ],
    "ur": [
     [
      "عبث",
      "بے کار، فضول"
     ],
     [
      "رنجشِ خاطر",
      "دل کی رنجش"
     ],
     [
      "عشاق",
      "عاشق لوگ"
     ],
     [
      "غبار",
      "دھول؛ رنج کی لکیر"
     ]
    ]
   }
  },
  {
   "en": "The relish for the manifestations of meaning has left my heart; now nothing but the plain rose is the mirror of spring. He has lost his taste for subtle, deeper beauty; only surface, sensory beauty — the rose — now reflects the season for him.",
   "hi": "दिल से जल्वा-हा-ए-मआनी (मा'नी की तजल्लियों) का लुत्फ़ उठ गया; अब गुल के सिवा कोई आईना-ए-बहार नहीं। गहरी, मा'नवी ख़ूबसूरती का चाव जाता रहा; अब तो बस ज़ाहिरी गुल ही बहार का आईना है।",
   "ur": "دل سے جلوہ ہائے معانی (معنی کی تجلیوں) کا لطف اٹھ گیا؛ اب گل کے سوا کوئی آئینۂ بہار نہیں۔ گہری، معنوی خوبصورتی کا چاؤ جاتا رہا؛ اب تو بس ظاہری گل ہی بہار کا آئینہ ہے۔",
   "words": {
    "en": [
     [
      "lutf",
      "relish, pleasure"
     ],
     [
      "jalwa-ha-e-maani",
      "manifestations of meaning"
     ],
     [
      "aaina-e-bahar",
      "the mirror of spring"
     ]
    ],
    "hi": [
     [
      "लुत्फ़",
      "मज़ा, आनंद"
     ],
     [
      "जल्वा-हा-ए-मआनी",
      "मा'नी की तजल्लियाँ"
     ],
     [
      "आईना-ए-बहार",
      "बहार का आईना"
     ]
    ],
    "ur": [
     [
      "لطف",
      "مزا، لطف"
     ],
     [
      "جلوہ ہائے معانی",
      "معنی کی تجلیاں"
     ],
     [
      "آئینۂ بہار",
      "بہار کا آئینہ"
     ]
    ]
   }
  },
  {
   "en": "You have at last made a vow to kill me — but alas, only if the vow is not a firm one! She has finally promised him death; his one dread now is that she will not keep the pledge. The lover fears her broken promise more than the killing.",
   "hi": "आख़िर तुमने मेरे क़त्ल का अहद (वादा) कर तो लिया — पर वाय, अगर अहद उस्तुवार (पक्का) न हो! महबूब ने क़त्ल का वादा कर दिया; अब बस यही डर कि कहीं वादा टूट न जाए। आशिक़ को मौत नहीं, वादा टूटने का ख़ौफ़।",
   "ur": "آخر تم نے میرے قتل کا عہد (وعدہ) کر تو لیا — پر وائے، اگر عہد استوار (پکا) نہ ہو! محبوب نے قتل کا وعدہ کر دیا؛ اب بس یہی ڈر کہ کہیں وعدہ ٹوٹ نہ جائے۔ عاشق کو موت نہیں، وعدہ ٹوٹنے کا خوف۔",
   "words": {
    "en": [
     [
      "ahd",
      "a vow, a promise"
     ],
     [
      "bare",
      "at last, finally"
     ],
     [
      "ustuvar",
      "firm, steadfast"
     ]
    ],
    "hi": [
     [
      "अहद",
      "वादा, प्रतिज्ञा"
     ],
     [
      "बारे",
      "आख़िरकार"
     ],
     [
      "उस्तुवार",
      "पक्का, दृढ़"
     ]
    ],
    "ur": [
     [
      "عہد",
      "وعدہ، عہد"
     ],
     [
      "بارے",
      "آخرکار"
     ],
     [
      "استوار",
      "پکا، مضبوط"
     ]
    ]
   }
  },
  {
   "en": "You have sworn an oath to give up wine, Ghalib — but there is no trusting an oath of yours. The famous closing verse, self-mocking: he has forsworn drinking, yet nobody — himself included — believes the vow will hold.",
   "hi": "ग़ालिब, तूने मय-कशी (शराब छोड़ने) की क़सम तो खाई है — पर तेरी क़सम का कुछ ए'तिबार नहीं। मशहूर मक़ता, ख़ुद पर तंज़: शराब छोड़ने की क़सम खाई है, पर उस क़सम का भरोसा किसी को (ख़ुद को भी) नहीं।",
   "ur": "غالب، تو نے مے کشی (شراب چھوڑنے) کی قسم تو کھائی ہے — پر تیری قسم کا کچھ اعتبار نہیں۔ مشہور مقطع، خود پر طنز: شراب چھوڑنے کی قسم کھائی ہے، پر اس قسم کا بھروسا کسی کو (خود کو بھی) نہیں۔",
   "words": {
    "en": [
     [
      "qasam",
      "an oath"
     ],
     [
      "mai-kashi",
      "wine-drinking"
     ],
     [
      "etibar",
      "trust, reliance"
     ]
    ],
    "hi": [
     [
      "क़सम",
      "शपथ"
     ],
     [
      "मय-कशी",
      "शराब-नोशी"
     ],
     [
      "ए'तिबार",
      "भरोसा, यक़ीन"
     ]
    ],
    "ur": [
     [
      "قسم",
      "قسم"
     ],
     [
      "مے کشی",
      "شراب نوشی"
     ],
     [
      "اعتبار",
      "بھروسا، یقین"
     ]
    ]
   }
  }
 ],
 "124": [
  {
   "en": "It is not love I bear — call it mere madness, then; and let my madness be your fame. If she will not grant it the name of love, let it be frenzy — and even his frenzy spreads her renown as the one who caused it. The opening verse.",
   "hi": "इश्क़ नहीं तो न सही — इसे वहशत (दीवानगी) ही कह लो; और मेरी वहशत तेरी शोहरत ही सही। अगर इसे इश्क़ न कहो तो जुनून कह दो; और मेरा जुनून भी तेरी शोहरत ही बढ़ाता है। मतला।",
   "ur": "عشق نہیں تو نہ سہی — اسے وحشت (دیوانگی) ہی کہہ لو؛ اور میری وحشت تیری شہرت ہی سہی۔ اگر اسے عشق نہ کہو تو جنون کہہ دو؛ اور میرا جنون بھی تیری شہرت ہی بڑھاتا ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "vahshat",
      "madness, wildness"
     ],
     [
      "shohrat",
      "fame, renown"
     ],
     [
      "hi sahi",
      "so be it, let it be granted"
     ]
    ],
    "hi": [
     [
      "वहशत",
      "दीवानगी, जुनून"
     ],
     [
      "शोहरत",
      "ख्याति, नाम"
     ],
     [
      "ही सही",
      "सही, मान लिया"
     ]
    ],
    "ur": [
     [
      "وحشت",
      "دیوانگی، جنون"
     ],
     [
      "شہرت",
      "شہرت، نام"
     ],
     [
      "ہی سہی",
      "سہی، مان لیا"
     ]
    ]
   }
  },
  {
   "en": "Do not sever your connection with me — if there can be nothing else, then let it at least be enmity. Any bond outlasts none: even hostility will do, so long as the link between them is not cut. A famous verse.",
   "hi": "मुझ से तअल्लुक़ क़त्अ (ख़त्म) मत करो — कुछ नहीं तो अदावत (दुश्मनी) ही सही। कोई भी रिश्ता न होने से बेहतर है — दुश्मनी ही सही, पर नाता टूटे नहीं। मशहूर शेर।",
   "ur": "مجھ سے تعلق قطع (ختم) مت کرو — کچھ نہیں تو عداوت (دشمنی) ہی سہی۔ کوئی بھی رشتہ نہ ہونے سے بہتر ہے — دشمنی ہی سہی، پر ناتا ٹوٹے نہیں۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "qat'a karna",
      "to sever, to cut off"
     ],
     [
      "taalluq",
      "connection, relationship"
     ],
     [
      "adavat",
      "enmity"
     ]
    ],
    "hi": [
     [
      "क़त्अ करना",
      "ख़त्म करना, काटना"
     ],
     [
      "तअल्लुक़",
      "रिश्ता, संबंध"
     ],
     [
      "अदावत",
      "दुश्मनी"
     ]
    ],
    "ur": [
     [
      "قطع کرنا",
      "ختم کرنا، کاٹنا"
     ],
     [
      "تعلق",
      "رشتہ، تعلق"
     ],
     [
      "عداوت",
      "دشمنی"
     ]
    ]
   }
  },
  {
   "en": "What disgrace can there be in my being present? Oh — if it cannot be a public gathering, then let it be a private meeting. If his presence shames her before others, then let her meet him in private instead.",
   "hi": "मेरे होने (मौजूद रहने) में कौन-सी रुस्वाई है? ऐ — महफ़िल नहीं तो ख़ल्वत (तन्हाई में मुलाक़ात) ही सही। अगर महफ़िल में मेरा होना बाइस-ए-रुस्वाई है, तो तन्हाई में ही मिल लो।",
   "ur": "میرے ہونے (موجود رہنے) میں کون سی رسوائی ہے؟ اے — محفل نہیں تو خلوت (تنہائی میں ملاقات) ہی سہی۔ اگر محفل میں میرا ہونا باعثِ رسوائی ہے، تو تنہائی میں ہی مل لو۔",
   "words": {
    "en": [
     [
      "rusvai",
      "disgrace"
     ],
     [
      "majlis",
      "a public gathering"
     ],
     [
      "khalvat",
      "privacy, a private meeting"
     ]
    ],
    "hi": [
     [
      "रुस्वाई",
      "बदनामी"
     ],
     [
      "मज्लिस",
      "महफ़िल, सभा"
     ],
     [
      "ख़ल्वत",
      "तन्हाई, एकांत"
     ]
    ],
    "ur": [
     [
      "رسوائی",
      "بدنامی"
     ],
     [
      "مجلس",
      "محفل، مجلس"
     ],
     [
      "خلوت",
      "تنہائی، خلوت"
     ]
    ]
   }
  },
  {
   "en": "I am not my own enemy either — so let the rival, too, be in love with you. A magnanimous resignation: he will not wreck his own standing by objecting, so he lets the rival love her as well.",
   "hi": "मैं भी अपना दुश्मन तो नहीं हूँ — सो ग़ैर (रक़ीब) को भी तुझ से मोहब्बत ही सही। वो ऐतराज़ करके अपना ही नुक़सान नहीं करेंगे; रक़ीब भी तुझे चाहे तो चाहे।",
   "ur": "میں بھی اپنا دشمن تو نہیں ہوں — سو غیر (رقیب) کو بھی تجھ سے محبت ہی سہی۔ وہ اعتراض کر کے اپنا ہی نقصان نہیں کریں گے؛ رقیب بھی تجھے چاہے تو چاہے۔",
   "words": {
    "en": [
     [
      "dushman",
      "an enemy"
     ],
     [
      "ghair",
      "the other, the rival"
     ]
    ],
    "hi": [
     [
      "दुश्मन",
      "शत्रु"
     ],
     [
      "ग़ैर",
      "रक़ीब, पराया"
     ]
    ],
    "ur": [
     [
      "دشمن",
      "دشمن"
     ],
     [
      "غیر",
      "رقیب، پرایا"
     ]
    ]
   }
  },
  {
   "en": "Whatever there is, is only from one's own existence; if there is no (true) awareness, then let it be heedlessness. All being flows from the self; and if real consciousness is lacking, even ignorance is still a mode of that same existence. A philosophical verse.",
   "hi": "जो कुछ भी है, अपनी ही हस्ती (वजूद) से है; आगही (शुऊर) नहीं तो ग़फ़लत ही सही। सारा वजूद ख़ुद से है; और अगर सच्ची आगही नहीं, तो ग़फ़लत भी उसी हस्ती का एक रूप है। एक फ़लसफ़ियाना शेर।",
   "ur": "جو کچھ بھی ہے، اپنی ہی ہستی (وجود) سے ہے؛ آگہی (شعور) نہیں تو غفلت ہی سہی۔ سارا وجود خود سے ہے؛ اور اگر سچی آگہی نہیں، تو غفلت بھی اسی ہستی کا ایک روپ ہے۔ ایک فلسفیانہ شعر۔",
   "words": {
    "en": [
     [
      "hasti",
      "existence, being"
     ],
     [
      "aagahi",
      "awareness, consciousness"
     ],
     [
      "ghaflat",
      "heedlessness, unawareness"
     ]
    ],
    "hi": [
     [
      "हस्ती",
      "वजूद, अस्तित्व"
     ],
     [
      "आगही",
      "शुऊर, जागरूकता"
     ],
     [
      "ग़फ़लत",
      "बेख़बरी, लापरवाही"
     ]
    ],
    "ur": [
     [
      "ہستی",
      "وجود، ہستی"
     ],
     [
      "آگہی",
      "شعور، آگاہی"
     ],
     [
      "غفلت",
      "بے خبری، لاپروائی"
     ]
    ]
   }
  },
  {
   "en": "Though life is as fleeting as the gliding of lightning, let it be at least enough leisure to turn the heart to blood. Life flashes past like lightning, yet even that brief span suffices for the long labour of heartbreak.",
   "hi": "उम्र हरचंद कि बर्क़-ए-ख़िराम (बिजली की चाल) जैसी (तेज़) है, तो भी दिल को ख़ून करने (ग़म सहने) की फ़ुर्सत ही सही। ज़िंदगी बिजली-सी कौंध कर गुज़र जाती है, पर इतनी-सी मोहलत भी दिल को ख़ून करने के काम को काफ़ी है।",
   "ur": "عمر ہرچند کہ برقِ خرام (بجلی کی چال) جیسی (تیز) ہے، تو بھی دل کو خون کرنے (غم سہنے) کی فرصت ہی سہی۔ زندگی بجلی سی کوندھ کر گزر جاتی ہے، پر اتنی سی مہلت بھی دل کو خون کرنے کے کام کو کافی ہے۔",
   "words": {
    "en": [
     [
      "barq-e-khiram",
      "the gait of lightning (fleetingness)"
     ],
     [
      "fursat",
      "leisure, respite"
     ],
     [
      "dil ka khun karna",
      "to turn the heart to blood (to grieve)"
     ]
    ],
    "hi": [
     [
      "बर्क़-ए-ख़िराम",
      "बिजली की चाल (क्षणभंगुरता)"
     ],
     [
      "फ़ुर्सत",
      "मोहलत, अवकाश"
     ],
     [
      "दिल ख़ूँ करना",
      "दिल को ख़ून करना (ग़म सहना)"
     ]
    ],
    "ur": [
     [
      "برقِ خرام",
      "بجلی کی چال (ناپائیداری)"
     ],
     [
      "فرصت",
      "مہلت، فرصت"
     ],
     [
      "دل خوں کرنا",
      "دل کو خون کرنا (غم سہنا)"
     ]
    ]
   }
  },
  {
   "en": "Do I ever renounce faithfulness? If it is not to be called love, then let it be called a calamity. He will never give up loyalty in love; if his devotion cannot bear the name of love, call it a disaster — he holds to it regardless.",
   "hi": "क्या मैं कभी तर्क-ए-वफ़ा (वफ़ा छोड़ना) करता हूँ? इश्क़ न सही, मुसीबत ही सही। वो वफ़ा कभी नहीं छोड़ते; उनकी लगन को इश्क़ न कहो तो आफ़त कह लो, पर वो डटे रहेंगे।",
   "ur": "کیا میں کبھی ترکِ وفا (وفا چھوڑنا) کرتا ہوں؟ عشق نہ سہی، مصیبت ہی سہی۔ وہ وفا کبھی نہیں چھوڑتے؛ ان کی لگن کو عشق نہ کہو تو آفت کہہ لو، پر وہ ڈٹے رہیں گے۔",
   "words": {
    "en": [
     [
      "tark-e-vafa",
      "renouncing faithfulness"
     ],
     [
      "musibat",
      "calamity, affliction"
     ]
    ],
    "hi": [
     [
      "तर्क-ए-वफ़ा",
      "वफ़ा का त्याग"
     ],
     [
      "मुसीबत",
      "आफ़त, मुसीबत"
     ]
    ],
    "ur": [
     [
      "ترکِ وفا",
      "وفا کا ترک"
     ],
     [
      "مصیبت",
      "آفت، مصیبت"
     ]
    ]
   }
  },
  {
   "en": "Give me something, O unjust sky — if nothing else, then at least leave to sigh and lament. He begs unfair fate for the smallest grant: if it will give nothing more, let it at least permit him to cry out.",
   "hi": "ऐ फ़लक-ए-ना-इंसाफ़ (बेइंसाफ़ आसमान), कुछ तो दे — और कुछ नहीं तो आह ओ फ़रियाद की रुख़्सत (इजाज़त) ही सही। वो बेइंसाफ़ तक़दीर से कम-से-कम इतना माँगते हैं कि रोने-फ़रियाद करने की इजाज़त तो दे।",
   "ur": "اے فلکِ ناانصاف (بے انصاف آسمان)، کچھ تو دے — اور کچھ نہیں تو آہ و فریاد کی رخصت (اجازت) ہی سہی۔ وہ بے انصاف تقدیر سے کم از کم اتنا مانگتے ہیں کہ رونے فریاد کرنے کی اجازت تو دے۔",
   "words": {
    "en": [
     [
      "falak-e-na-insaf",
      "the unjust sky, cruel fate"
     ],
     [
      "rukhsat",
      "leave, permission"
     ]
    ],
    "hi": [
     [
      "फ़लक-ए-ना-इंसाफ़",
      "बेइंसाफ़ आसमान/तक़दीर"
     ],
     [
      "रुख़्सत",
      "इजाज़त, छूट"
     ]
    ],
    "ur": [
     [
      "فلکِ ناانصاف",
      "بے انصاف آسمان/تقدیر"
     ],
     [
      "رخصت",
      "اجازت، چھوٹ"
     ]
    ]
   }
  },
  {
   "en": "I too will school myself in the habit of acceptance — if indifference is your way, so be it. If her settled manner is aloofness, he will cultivate the counter-habit of patient resignation to match it.",
   "hi": "मैं भी तस्लीम (क़बूलियत, सब्र) की ख़ू (आदत) डाल लूँगा — बे-नियाज़ी (बे-परवाही) तेरी आदत ही सही। अगर उसका तरीक़ा बे-परवाही है, तो वो भी तस्लीम-ओ-रिज़ा की आदत अपना लेंगे।",
   "ur": "میں بھی تسلیم (قبولیت، صبر) کی خو (عادت) ڈال لوں گا — بے نیازی (بے پروائی) تیری عادت ہی سہی۔ اگر اس کا طریقہ بے پروائی ہے، تو وہ بھی تسلیم و رضا کی عادت اپنا لیں گے۔",
   "words": {
    "en": [
     [
      "taslim",
      "acceptance, submission"
     ],
     [
      "khu",
      "habit"
     ],
     [
      "be-niyazi",
      "indifference, aloofness"
     ]
    ],
    "hi": [
     [
      "तस्लीम",
      "क़बूलियत, समर्पण"
     ],
     [
      "ख़ू",
      "आदत"
     ],
     [
      "बे-नियाज़ी",
      "बे-परवाही, लापरवाही"
     ]
    ],
    "ur": [
     [
      "تسلیم",
      "قبولیت، تسلیم"
     ],
     [
      "خو",
      "عادت"
     ],
     [
      "بے نیازی",
      "بے پروائی، لاتعلقی"
     ]
    ]
   }
  },
  {
   "en": "Let the teasing with the beloved go on, Asad — if union is not to be, then at least let the longing remain. Keep up the playful engagement; where union is impossible, the unfulfilled longing is itself worth keeping. The closing verse.",
   "hi": "यार से छेड़ चलती रहे, असद — वस्ल नहीं तो हसरत ही सही। महबूब से छेड़छाड़ जारी रहे; मिलन न सही, तो अधूरी हसरत ही सही — वो भी ग़नीमत। मक़ता।",
   "ur": "یار سے چھیڑ چلتی رہے، اسد — وصل نہیں تو حسرت ہی سہی۔ محبوب سے چھیڑ چھاڑ جاری رہے؛ ملن نہ سہی، تو ادھوری حسرت ہی سہی — وہ بھی غنیمت۔ مقطع۔",
   "words": {
    "en": [
     [
      "chher",
      "teasing, playful engagement"
     ],
     [
      "vasl",
      "union"
     ],
     [
      "hasrat",
      "longing, unfulfilled wish"
     ]
    ],
    "hi": [
     [
      "छेड़",
      "छेड़छाड़"
     ],
     [
      "वस्ल",
      "मिलन"
     ],
     [
      "हसरत",
      "अधूरी आरज़ू"
     ]
    ],
    "ur": [
     [
      "چھیڑ",
      "چھیڑ چھاڑ"
     ],
     [
      "وصل",
      "ملن"
     ],
     [
      "حسرت",
      "ادھوری آرزو"
     ]
    ]
   }
  }
 ],
 "125": [
  {
   "en": "Since it is so hard for any task to become easy — even to be a true human being is not granted to man. A famous opening: of all difficult attainments, real humanity (insaan) is the rarest and hardest.",
   "hi": "चूँकि हर काम का आसान होना ही दुश्वार है — आदमी को इंसान होना तक मुयस्सर नहीं। एक मशहूर मतला: सब मुश्किलों में सबसे मुश्किल यही है कि आदमी सच्चा इंसान बन सके।",
   "ur": "چونکہ ہر کام کا آسان ہونا ہی دشوار ہے — آدمی کو انسان ہونا تک میسر نہیں۔ ایک مشہور مطلع: سب مشکلوں میں سب سے مشکل یہی ہے کہ آدمی سچا انسان بن سکے۔",
   "words": {
    "en": [
     [
      "dushvar",
      "difficult, hard"
     ],
     [
      "muyassar",
      "attainable, available"
     ],
     [
      "insan",
      "a true human being"
     ]
    ],
    "hi": [
     [
      "दुश्वार",
      "कठिन, मुश्किल"
     ],
     [
      "मुयस्सर",
      "हासिल, प्राप्य"
     ],
     [
      "इंसाँ",
      "सच्चा इंसान"
     ]
    ],
    "ur": [
     [
      "دشوار",
      "مشکل"
     ],
     [
      "میسر",
      "حاصل، دستیاب"
     ],
     [
      "انساں",
      "سچا انسان"
     ]
    ]
   }
  },
  {
   "en": "My weeping wants the ruin of my house — from its very doors and walls drips the turning-into-a-wilderness. His tears are dissolving his home; grief works until the dwelling itself melts into a desert.",
   "hi": "मेरा गिर्या मेरे काशाने की ख़राबी चाहता है — उसके दर-ओ-दीवार से बयाबाँ होना टपकता है। उनके आँसू घर को गला रहे हैं; ग़म तब तक काम करता है जब तक मकान ख़ुद एक बयाबान में न ढल जाए।",
   "ur": "میرا گریہ میرے کاشانے کی خرابی چاہتا ہے — اس کے در و دیوار سے بیاباں ہونا ٹپکتا ہے۔ ان کے آنسو گھر کو گلا رہے ہیں؛ غم تب تک کام کرتا ہے جب تک مکان خود ایک بیابان میں نہ ڈھل جائے۔",
   "words": {
    "en": [
     [
      "girya",
      "weeping"
     ],
     [
      "kashana",
      "a house, a nest"
     ],
     [
      "bayaban",
      "a wilderness, a desert"
     ]
    ],
    "hi": [
     [
      "गिर्या",
      "रोना"
     ],
     [
      "काशाना",
      "घर, आशियाना"
     ],
     [
      "बयाबाँ",
      "वीराना, जंगल"
     ]
    ],
    "ur": [
     [
      "گریہ",
      "رونا"
     ],
     [
      "کاشانہ",
      "گھر، آشیانہ"
     ],
     [
      "بیاباں",
      "ویرانہ، جنگل"
     ]
    ]
   }
  },
  {
   "en": "Alas, the madness of longing, that at every moment I must — go there to her myself, and then myself be left astonished. His own frenzy drives him toward her and then strands him bewildered; a self-divided madness.",
   "hi": "हाय, शौक़ की दीवानगी, कि हर दम मुझे — ख़ुद ही उधर जाना है और ख़ुद ही हैरान होना है। उनका अपना जुनून उन्हें महबूब की ओर ले जाता है और फिर हैरान छोड़ देता है; एक ख़ुद से बँटा हुआ जुनून।",
   "ur": "ہائے، شوق کی دیوانگی، کہ ہر دم مجھے — خود ہی ادھر جانا ہے اور خود ہی حیران ہونا ہے۔ ان کا اپنا جنون انہیں محبوب کی اور لے جاتا ہے اور پھر حیران چھوڑ دیتا ہے؛ ایک خود سے بٹا ہوا جنون۔",
   "words": {
    "en": [
     [
      "divangi-e-shauq",
      "the madness of desire"
     ],
     [
      "hairan",
      "bewildered, astonished"
     ]
    ],
    "hi": [
     [
      "दीवानगी-ए-शौक़",
      "शौक़/चाह का जुनून"
     ],
     [
      "हैराँ",
      "हैरान, भौंचक्का"
     ]
    ],
    "ur": [
     [
      "دیوانگیِ شوق",
      "شوق کا جنون"
     ],
     [
      "حیراں",
      "حیران، ششدر"
     ]
    ]
   }
  },
  {
   "en": "Since the vision so insistently demands to be gazed upon, even the mirror's own polish-grain longs to become eyelashes. Beauty so compels beholding that everything — even the fine lines on a mirror's face — wishes to turn into an eye to see it.",
   "hi": "जल्वा इस क़दर निगाह का तक़ाज़ा करता है कि — आईने का जौहर भी मिज़्गाँ (पलकें) बनना चाहता है। हुस्न इतना देखे जाने का तलबगार है कि हर चीज़ — यहाँ तक कि आईने की महीन लकीरें भी — उसे देखने को आँख बन जाना चाहती हैं।",
   "ur": "جلوہ اس قدر نگاہ کا تقاضا کرتا ہے کہ — آئینے کا جوہر بھی مژگاں (پلکیں) بننا چاہتا ہے۔ حُسن اتنا دیکھے جانے کا طلبگار ہے کہ ہر چیز — یہاں تک کہ آئینے کی باریک لکیریں بھی — اسے دیکھنے کو آنکھ بن جانا چاہتی ہیں۔",
   "words": {
    "en": [
     [
      "jalva",
      "splendour, manifestation"
     ],
     [
      "jauhar-e-aaina",
      "the polish-grain of a mirror"
     ],
     [
      "mizhgan",
      "eyelashes"
     ]
    ],
    "hi": [
     [
      "जल्वा",
      "तजल्ली, नुमाइश"
     ],
     [
      "जौहर-ए-आइना",
      "आईने की महीन लकीरें"
     ],
     [
      "मिज़्गाँ",
      "पलकें"
     ]
    ],
    "ur": [
     [
      "جلوہ",
      "تجلی، نمائش"
     ],
     [
      "جوہرِ آئینہ",
      "آئینے کی باریک لکیریں"
     ],
     [
      "مژگاں",
      "پلکیں"
     ]
    ]
   }
  },
  {
   "en": "Don't ask of the ecstasy, at the slaughter-ground, of the people of longing — for them the sword laid bare is the Eid of beholding. Lovers so relish their own destruction that the drawn, naked sword becomes a festival to feast their eyes on.",
   "hi": "अहल-ए-तमन्ना की क़त्ल-गाह की इशरत मत पूछ — उनके लिए शमशीर का उर्यां होना ईद-ए-नज़्ज़ारा है। आशिक़ अपनी ही हलाकत पर इतने फ़िदा हैं कि खिंची नंगी तलवार उनके लिए देखने का त्योहार बन जाती है।",
   "ur": "اہلِ تمنا کی قتل گاہ کی عشرت مت پوچھ — ان کے لیے شمشیر کا عریاں ہونا عیدِ نظارہ ہے۔ عاشق اپنی ہی ہلاکت پر اتنے فدا ہیں کہ کھنچی ننگی تلوار ان کے لیے دیکھنے کا تہوار بن جاتی ہے۔",
   "words": {
    "en": [
     [
      "ishrat",
      "joy, delight"
     ],
     [
      "qatl-gah",
      "a place of slaughter, execution-ground"
     ],
     [
      "id-e-nazzara",
      "the festival of beholding"
     ],
     [
      "shamshir",
      "a sword"
     ]
    ],
    "hi": [
     [
      "इशरत",
      "आनंद, लज़्ज़त"
     ],
     [
      "क़त्ल-गह",
      "वध-स्थल"
     ],
     [
      "ईद-ए-नज़्ज़ारा",
      "देखने का त्योहार"
     ],
     [
      "शमशीर",
      "तलवार"
     ]
    ],
    "ur": [
     [
      "عشرت",
      "عیش، لذت"
     ],
     [
      "قتل گہ",
      "مقتل"
     ],
     [
      "عیدِ نظارہ",
      "دیکھنے کا تہوار"
     ],
     [
      "شمشیر",
      "تلوار"
     ]
    ]
   }
  },
  {
   "en": "I carried to the dust the scar of a longing for joy — may you remain, and bloom in a hundred garden-hues. He dies with his desire for happiness unfulfilled, yet wishes the beloved a long, flowering life. Bittersweet selflessness.",
   "hi": "मैं नशात की तमन्ना का दाग़ लिए ख़ाक में चला गया — तू रहे, और सौ रंग-ए-गुलिस्ताँ की तरह खिलती रहे। वो ख़ुशी की हसरत अधूरी लिए मर जाते हैं, फिर भी महबूब को फलने-फूलने की दुआ देते हैं। मीठा-कड़वा ईसार।",
   "ur": "میں نشاط کی تمنا کا داغ لیے خاک میں چلا گیا — تو رہے، اور سو رنگِ گلستاں کی طرح کھلتی رہے۔ وہ خوشی کی حسرت ادھوری لیے مر جاتے ہیں، پھر بھی محبوب کو پھلنے پھولنے کی دعا دیتے ہیں۔ میٹھا کڑوا ایثار۔",
   "words": {
    "en": [
     [
      "dagh-e-tamanna-e-nashat",
      "the scar of the longing for joy"
     ],
     [
      "gulistan",
      "a rose-garden"
     ]
    ],
    "hi": [
     [
      "दाग़-ए-तमन्ना-ए-नशात",
      "ख़ुशी की हसरत का दाग़"
     ],
     [
      "गुलिस्ताँ",
      "गुलशन, बाग़"
     ]
    ],
    "ur": [
     [
      "داغِ تمنائے نشاط",
      "خوشی کی حسرت کا داغ"
     ],
     [
      "گلستاں",
      "گلشن، باغ"
     ]
    ]
   }
  },
  {
   "en": "The joy of a fragment of the heart is to feed on the wound of longing; the pleasure of the liver's gash is to be drowned in the salt-cellar. A verse of exquisite masochism: the lover's heart delights in its wounds, his gashes relish the sting of salt.",
   "hi": "पारा-ए-दिल की इशरत है ज़ख़्म-ए-तमन्ना खाना — रीश-ए-जिगर की लज़्ज़त है नमक-दान में ग़र्क़ होना। इश्क़ की नायाब ख़ुद-आज़ारी: आशिक़ का दिल अपने ज़ख़्मों पर रीझता है, उसके घाव नमक की चुभन से लुत्फ़ लेते हैं।",
   "ur": "پارۂ دل کی عشرت ہے زخمِ تمنا کھانا — ریشِ جگر کی لذت ہے نمک دان میں غرق ہونا۔ عشق کی نایاب خود آزاری: عاشق کا دل اپنے زخموں پر ریجھتا ہے، اس کے گھاؤ نمک کی چبھن سے لطف لیتے ہیں۔",
   "words": {
    "en": [
     [
      "para-e-dil",
      "a fragment of the heart"
     ],
     [
      "rish-e-jigar",
      "the wound of the liver"
     ],
     [
      "namak-dan",
      "a salt-cellar"
     ]
    ],
    "hi": [
     [
      "पारा-ए-दिल",
      "दिल का टुकड़ा"
     ],
     [
      "रीश-ए-जिगर",
      "जिगर का ज़ख़्म"
     ],
     [
      "नमक-दाँ",
      "नमकदानी"
     ]
    ],
    "ur": [
     [
      "پارۂ دل",
      "دل کا ٹکڑا"
     ],
     [
      "ریشِ جگر",
      "جگر کا زخم"
     ],
     [
      "نمک دان",
      "نمک دانی"
     ]
    ]
   }
  },
  {
   "en": "After my murder she repented of her cruelty — alas, the regretting of that quick-to-repent one! Her remorse comes only once he is dead; her too-easy repentance is itself something to lament.",
   "hi": "मेरे क़त्ल के बाद उसने जफ़ा से तौबा कर ली — हाय, उस जल्द पछताने वाली का पछताना! उसका पछतावा तब आता है जब वो मारे जा चुके; उसकी इतनी आसान तौबा ख़ुद एक अफ़सोस की बात है।",
   "ur": "میرے قتل کے بعد اس نے جفا سے توبہ کر لی — ہائے، اس جلد پچھتانے والی کا پچھتانا! اس کا پچھتاوا تب آتا ہے جب وہ مارے جا چکے؛ اس کی اتنی آسان توبہ خود ایک افسوس کی بات ہے۔",
   "words": {
    "en": [
     [
      "jafa",
      "cruelty, injustice"
     ],
     [
      "tauba",
      "repentance"
     ],
     [
      "zud-pasheman",
      "quick to regret"
     ]
    ],
    "hi": [
     [
      "जफ़ा",
      "सितम, बेवफ़ाई"
     ],
     [
      "तौबा",
      "पश्चाताप, तौबा"
     ],
     [
      "ज़ूद-पशेमाँ",
      "जल्द पछताने वाला"
     ]
    ],
    "ur": [
     [
      "جفا",
      "ستم، بے وفائی"
     ],
     [
      "توبہ",
      "توبہ"
     ],
     [
      "زود پشیماں",
      "جلد پچھتانے والا"
     ]
    ]
   }
  },
  {
   "en": "Pity the fate of that little four-girah scrap of cloth, Ghalib — whose lot it is to become a lover's collar. A lover tears his collar in his frenzy; so pity the cloth destined to be sewn into one. A rueful, self-aware close.",
   "hi": "हैफ़ उस चार गिरह कपड़े की क़िस्मत, ग़ालिब — जिसकी क़िस्मत में आशिक़ का गरेबान बनना हो। आशिक़ जुनून में अपना गरेबान फाड़ता है; सो उस कपड़े पर तरस खाओ जिसकी तक़दीर में ऐसा बनना लिखा हो। एक हसरत-भरा, ख़ुद-आगाह मक़्ता।",
   "ur": "ہائے اس چار گرہ کپڑے کی قسمت، غالب — جس کی قسمت میں عاشق کا گریبان بننا ہو۔ عاشق جنون میں اپنا گریبان پھاڑتا ہے؛ سو اس کپڑے پر ترس کھاؤ جس کی تقدیر میں ایسا بننا لکھا ہو۔ ایک حسرت بھرا، خود آگاہ مقطع۔",
   "words": {
    "en": [
     [
      "haif",
      "alas, what a pity"
     ],
     [
      "char girah",
      "four girah, a small measure of cloth"
     ],
     [
      "gareban",
      "the collar, the neck of a garment"
     ]
    ],
    "hi": [
     [
      "हैफ़",
      "हाय, अफ़सोस"
     ],
     [
      "चार गिरह",
      "चार गिरह (कपड़े की छोटी नाप)"
     ],
     [
      "गरेबाँ",
      "गिरेबान, कॉलर"
     ]
    ],
    "ur": [
     [
      "ہائے",
      "افسوس"
     ],
     [
      "چار گرہ",
      "چار گرہ (کپڑے کی چھوٹی ناپ)"
     ],
     [
      "گریباں",
      "گریبان، کالر"
     ]
    ]
   }
  }
 ],
 "126": [
  {
   "en": "My pain now makes you restless — alas, alas; what became, O cruel one, of that habitual heedlessness of yours? Addressed to the one now gone: you who were always so indifferent are suddenly troubled by my suffering — where did all your old neglect go? A lament, each line sealed with 'hae hae' (alas). The opening verse.",
   "hi": "मेरे दर्द से तुझे बेक़रारी है — हाए हाए; ऐ ज़ालिम, तेरी वो ग़फ़लत-शिआरी (बेपरवाही की आदत) क्या हुई — हाए हाए? जो अब जुदा हो चुका उससे ख़िताब: तू जो हमेशा बे-परवाह था, अब मेरे दर्द पर बेक़रार है — तेरी पुरानी अनदेखी कहाँ गई? हर मिसरा ‘हाए हाए’ पर ख़त्म — मर्सिया-आहंग। मतला।",
   "ur": "میرے درد سے تجھے بے قراری ہے — ہائے ہائے؛ اے ظالم، تیری وہ غفلت شعاری (بے پروائی کی عادت) کیا ہوئی — ہائے ہائے؟ جو اب جدا ہو چکا اس سے خطاب: تو جو ہمیشہ بے پروا تھا، اب میرے درد پر بے قرار ہے — تیری پرانی ان دیکھی کہاں گئی؟ ہر مصرع ‘ہائے ہائے’ پر ختم — مرثیہ آہنگ۔ مطلع۔",
   "words": {
    "en": [
     [
      "be-qarari",
      "restlessness"
     ],
     [
      "ghaflat-shiari",
      "the habit of heedlessness"
     ],
     [
      "hae hae",
      "alas, alas (a cry of grief)"
     ]
    ],
    "hi": [
     [
      "बे-क़रारी",
      "बेचैनी"
     ],
     [
      "ग़फ़लत-शिआरी",
      "बेपरवाही की आदत"
     ],
     [
      "हाए हाए",
      "अफ़सोस, शोक की पुकार"
     ]
    ],
    "ur": [
     [
      "بے قراری",
      "بے چینی"
     ],
     [
      "غفلت شعاری",
      "بے پروائی کی عادت"
     ],
     [
      "ہائے ہائے",
      "افسوس، سوگ کی پکار"
     ]
    ]
   }
  },
  {
   "en": "If your heart had no courage for the tumult of grief, why then did you ever take on consoling me — alas, alas? If you could not endure sorrow's turmoil, why did you shoulder the task of comforting me, only to leave me grieving now?",
   "hi": "अगर तेरे दिल में आशोब-ए-ग़म (ग़म के हंगामे) का हौसला न था, तो फिर मेरी ग़म-गुसारी (दिलदारी) क्यों की — हाए हाए? ग़म की उथल-पुथल सह न सकते थे, तो मुझे तसल्ली देने का बीड़ा क्यों उठाया — कि अब छोड़ जाओ?",
   "ur": "اگر تیرے دل میں آشوبِ غم (غم کے ہنگامے) کا حوصلہ نہ تھا، تو پھر میری غم گساری (دل داری) کیوں کی — ہائے ہائے؟ غم کی اتھل پتھل سہہ نہ سکتے تھے، تو مجھے تسلی دینے کا بیڑا کیوں اٹھایا — کہ اب چھوڑ جاؤ؟",
   "words": {
    "en": [
     [
      "ashob-e-gham",
      "the tumult of grief"
     ],
     [
      "hausla",
      "courage, spirit"
     ],
     [
      "gham-gusari",
      "consoling, sharing grief"
     ]
    ],
    "hi": [
     [
      "आशोब-ए-ग़म",
      "ग़म का हंगामा"
     ],
     [
      "हौसला",
      "हिम्मत, दम"
     ],
     [
      "ग़म-गुसारी",
      "ग़म बाँटना, दिलदारी"
     ]
    ],
    "ur": [
     [
      "آشوبِ غم",
      "غم کا ہنگامہ"
     ],
     [
      "حوصلہ",
      "ہمت، دم"
     ],
     [
      "غم گساری",
      "غم بانٹنا، دل داری"
     ]
    ]
   }
  },
  {
   "en": "Why did the thought of comforting me ever come to you? Befriending me was really your own undoing — alas, alas. Your kindness toward me proved an enmity to yourself: loving me cost you your life.",
   "hi": "मेरी ग़म-ख़्वारगी (हमदर्दी) का ख़याल तुझे क्यों आया? मुझ से दोस्ती करना दरअसल अपनी ही दुश्मनी था — हाए हाए। मुझ पर मेहरबानी तेरे अपने ही हक़ में दुश्मनी निकली: मुझे चाहना तुझे ले बैठा।",
   "ur": "میری غم خواری (ہمدردی) کا خیال تجھے کیوں آیا؟ مجھ سے دوستی کرنا دراصل اپنی ہی دشمنی تھا — ہائے ہائے۔ مجھ پر مہربانی تیرے اپنے ہی حق میں دشمنی نکلی: مجھے چاہنا تجھے لے بیٹھا۔",
   "words": {
    "en": [
     [
      "gham-khwargi",
      "sympathizing, consoling"
     ],
     [
      "dushmani",
      "enmity"
     ],
     [
      "dostdari",
      "befriending"
     ]
    ],
    "hi": [
     [
      "ग़म-ख़्वार्गी",
      "हमदर्दी, ग़म बाँटना"
     ],
     [
      "दुश्मनी",
      "अदावत"
     ],
     [
      "दोस्त-दारी",
      "दोस्ती निभाना"
     ]
    ],
    "ur": [
     [
      "غم خواری",
      "ہمدردی، غم بانٹنا"
     ],
     [
      "دشمنی",
      "عداوت"
     ],
     [
      "دوست داری",
      "دوستی نبھانا"
     ]
    ]
   }
  },
  {
   "en": "Even if you bound a vow of faith for a whole lifetime — what of it? Life itself has no permanence — alas, alas. A pledge sworn 'for life' is worth little when life itself does not last.",
   "hi": "तू ने उम्र भर का पैमान-ए-वफ़ा (वफ़ा का अहद) बाँधा तो क्या? ख़ुद उम्र को भी तो कोई पाएदारी (टिकाव) नहीं — हाए हाए। ‘ज़िंदगी भर’ का वादा बेकार, जब ज़िंदगी ही पाएदार नहीं।",
   "ur": "تو نے عمر بھر کا پیمانِ وفا (وفا کا عہد) باندھا تو کیا؟ خود عمر کو بھی تو کوئی پائیداری (ٹکاؤ) نہیں — ہائے ہائے۔ ‘زندگی بھر’ کا وعدہ بے کار، جب زندگی ہی پائیدار نہیں۔",
   "words": {
    "en": [
     [
      "paiman-e-vafa",
      "a vow of fidelity"
     ],
     [
      "paedari",
      "permanence, durability"
     ]
    ],
    "hi": [
     [
      "पैमान-ए-वफ़ा",
      "वफ़ा का अहद"
     ],
     [
      "पाएदारी",
      "टिकाव, स्थायित्व"
     ]
    ],
    "ur": [
     [
      "پیمانِ وفا",
      "وفا کا عہد"
     ],
     [
      "پائیداری",
      "ٹکاؤ، دوام"
     ]
    ]
   }
  },
  {
   "en": "The very air and water of life taste like poison to me now — that is, they proved unsuited to you — alas, alas. Life's climate itself feels poisonous, because it turned out to be hostile to the one who died.",
   "hi": "अब ज़िंदगी की आब-ओ-हवा मुझे ज़हर लगती है — या'नी तुझ से इसकी ना-साज़गारी (नाहमवारी) थी — हाए हाए। ज़िंदगी की हवा-पानी ज़हर-सी, क्योंकि वो उसके (मरने वाले के) ख़िलाफ़ पड़ गई।",
   "ur": "اب زندگی کی آب و ہوا مجھے زہر لگتی ہے — یعنی تجھ سے اس کی نا سازگاری (ناہمواری) تھی — ہائے ہائے۔ زندگی کی ہوا پانی زہر سی، کیونکہ وہ اس کے (مرنے والے کے) خلاف پڑ گئی۔",
   "words": {
    "en": [
     [
      "aab-o-hava",
      "air and water, climate"
     ],
     [
      "na-sazgari",
      "incompatibility, being ill-suited"
     ]
    ],
    "hi": [
     [
      "आब-ओ-हवा",
      "हवा-पानी, आबोहवा"
     ],
     [
      "ना-साज़गारी",
      "नाहमवारी, अनुपयुक्तता"
     ]
    ],
    "ur": [
     [
      "آب و ہوا",
      "ہوا پانی، آب و ہوا"
     ],
     [
      "نا سازگاری",
      "ناہمواری، نامناسبت"
     ]
    ]
   }
  },
  {
   "en": "What has become of the rose-scatterings of your coquettish splendour? Your tulip-planting now takes place upon the dust — alas, alas. The flower-strewing grace that once adorned life now blooms only as red wounds upon the dust of your grave.",
   "hi": "तेरे नाज़-ए-जल्वा की गुल-फ़िशानियाँ (फूल बरसाना) कहाँ गईं? तेरी लाला-कारी (लाला उगाना) अब ख़ाक पर होती है — हाए हाए। जो जल्वा कभी ज़िंदगी में फूल बरसाता था, अब तेरी क़ब्र की ख़ाक पर सुर्ख़ ज़ख़्मों-सा खिलता है।",
   "ur": "تیرے نازِ جلوہ کی گل فشانیاں (پھول برسانا) کہاں گئیں؟ تیری لالہ کاری (لالہ اگانا) اب خاک پر ہوتی ہے — ہائے ہائے۔ جو جلوہ کبھی زندگی میں پھول برساتا تھا، اب تیری قبر کی خاک پر سرخ زخموں سا کھلتا ہے۔",
   "words": {
    "en": [
     [
      "gul-fishani",
      "the scattering of roses"
     ],
     [
      "naz-e-jalwa",
      "coquettish splendour"
     ],
     [
      "lala-kari",
      "tulip-planting (here, on the grave)"
     ]
    ],
    "hi": [
     [
      "गुल-फ़िशानी",
      "फूल बरसाना"
     ],
     [
      "नाज़-ए-जल्वा",
      "जल्वे का नाज़"
     ],
     [
      "लाला-कारी",
      "लाला उगाना (क़ब्र पर)"
     ]
    ],
    "ur": [
     [
      "گل فشانی",
      "پھول برسانا"
     ],
     [
      "نازِ جلوہ",
      "جلوے کا ناز"
     ],
     [
      "لالہ کاری",
      "لالہ اگانا (قبر پر)"
     ]
    ]
   }
  },
  {
   "en": "To go and hide in the veil of dust out of shame at disgrace — in you, love's modesty and concealment reach their very end — alas, alas. You hid away in the grave's veil from the shame of exposure; in you, love's instinct to conceal itself is fulfilled to the utmost.",
   "hi": "रुस्वाई की शर्म से नक़ाब-ए-ख़ाक (ख़ाक के पर्दे) में जा छुपना — उल्फ़त की पर्दा-दारी (परदा-पोशी) तुझ पर ख़त्म है — हाए हाए। तू रुस्वाई के डर से क़ब्र के पर्दे में छुप गया; इश्क़ की परदा-पोशी तुझ में अपनी इंतिहा को पहुँची।",
   "ur": "رسوائی کی شرم سے نقابِ خاک (خاک کے پردے) میں جا چھپنا — الفت کی پردہ داری (پردہ پوشی) تجھ پر ختم ہے — ہائے ہائے۔ تو رسوائی کے ڈر سے قبر کے پردے میں چھپ گیا؛ عشق کی پردہ پوشی تجھ میں اپنی انتہا کو پہنچی۔",
   "words": {
    "en": [
     [
      "sharm-e-rusvai",
      "shame at disgrace"
     ],
     [
      "naqab-e-khak",
      "the veil of dust (the grave)"
     ],
     [
      "parda-dari",
      "veiling, concealment"
     ]
    ],
    "hi": [
     [
      "शर्म-ए-रुस्वाई",
      "रुस्वाई की शर्म"
     ],
     [
      "नक़ाब-ए-ख़ाक",
      "ख़ाक का पर्दा (क़ब्र)"
     ],
     [
      "पर्दा-दारी",
      "परदा-पोशी"
     ]
    ],
    "ur": [
     [
      "شرمِ رسوائی",
      "رسوائی کی شرم"
     ],
     [
      "نقابِ خاک",
      "خاک کا پردہ (قبر)"
     ],
     [
      "پردہ داری",
      "پردہ پوشی"
     ]
    ]
   }
  },
  {
   "en": "The honour of love's vow has mingled with the dust; the ways and customs of friendship have risen and gone from the world — alas, alas. With the loved one buried, the sanctity of the pledge of love is buried too, and the very conventions of true friendship vanish from the earth.",
   "hi": "मोहब्बत के पैमान की नामूस (आबरू) ख़ाक में मिल गई; दुनिया से राह-ओ-रस्म-ए-यारी (दोस्ती के रस्म-ओ-रिवाज) उठ गए — हाए हाए। महबूब के दफ़्न होते ही इश्क़ के अहद की आबरू भी दफ़्न, और सच्ची दोस्ती के रस्म-ओ-रिवाज भी दुनिया से रुख़्सत।",
   "ur": "محبت کے پیمان کی ناموس (آبرو) خاک میں مل گئی؛ دنیا سے راہ و رسمِ یاری (دوستی کے رسم و رواج) اٹھ گئے — ہائے ہائے۔ محبوب کے دفن ہوتے ہی عشق کے عہد کی آبرو بھی دفن، اور سچی دوستی کے رسم و رواج بھی دنیا سے رخصت۔",
   "words": {
    "en": [
     [
      "namus",
      "honour, sanctity"
     ],
     [
      "paiman-e-mohabbat",
      "the vow of love"
     ],
     [
      "rah-o-rasm-e-yari",
      "the ways and customs of friendship"
     ]
    ],
    "hi": [
     [
      "नामूस",
      "आबरू, इज़्ज़त"
     ],
     [
      "पैमान-ए-मोहब्बत",
      "मोहब्बत का अहद"
     ],
     [
      "राह-ओ-रस्म-ए-यारी",
      "दोस्ती के रस्म-ओ-रिवाज"
     ]
    ],
    "ur": [
     [
      "ناموس",
      "آبرو، عزت"
     ],
     [
      "پیمانِ محبت",
      "محبت کا عہد"
     ],
     [
      "راہ و رسمِ یاری",
      "دوستی کے رسم و رواج"
     ]
    ]
   }
  },
  {
   "en": "The very sword-hand itself has gone out of commission; not one deep, mortal wound got the chance to land upon the heart — alas, alas. The hand that once wielded the death-dealing sword is now useless, so his heart never received the single killing stroke it longed for.",
   "hi": "तेग़-आज़मा (तलवार चलाने वाले) का हाथ ही काम से जाता रहा; दिल पर एक भी ज़ख़्म-ए-कारी (गहरा, जानलेवा ज़ख़्म) लगने न पाया — हाए हाए। जो हाथ कभी तलवार चलाता था वो बेकार हो गया; सो दिल को वो इकलौता कारी ज़ख़्म नसीब ही न हुआ।",
   "ur": "تیغ آزما (تلوار چلانے والے) کا ہاتھ ہی کام سے جاتا رہا؛ دل پر ایک بھی زخمِ کاری (گہرا، جان لیوا زخم) لگنے نہ پایا — ہائے ہائے۔ جو ہاتھ کبھی تلوار چلاتا تھا وہ بے کار ہو گیا؛ سو دل کو وہ اکلوتا کاری زخم نصیب ہی نہ ہوا۔",
   "words": {
    "en": [
     [
      "teg-azma",
      "one who wields/tries the sword"
     ],
     [
      "zakhm-e-kari",
      "a deep, mortal wound"
     ]
    ],
    "hi": [
     [
      "तेग़-आज़मा",
      "तलवार चलाने वाला"
     ],
     [
      "ज़ख़्म-ए-कारी",
      "गहरा, जानलेवा घाव"
     ]
    ],
    "ur": [
     [
      "تیغ آزما",
      "تلوار چلانے والا"
     ],
     [
      "زخمِ کاری",
      "گہرا، جان لیوا زخم"
     ]
    ]
   }
  },
  {
   "en": "How is one to pass the dark nights of the rainy season? My eye has grown habituated to counting the stars — alas, alas. Sleepless with grief, he drags through long, black monsoon nights whose clouds even hide the stars he has learned to count.",
   "hi": "बर्शिगाल (बरसात) की तार (अँधेरी) रातें कोई किस तरह काटे? नज़र अख़्तर-शुमारी (तारे गिनने) की ख़ू-कर्दा (आदी) हो चुकी है — हाए हाए। ग़म में बेख़्वाब, वो लंबी अँधेरी बरसाती रातें काटते हैं — जिनके बादल उन तारों को भी छुपा देते हैं जिन्हें गिनने की आदत पड़ चुकी।",
   "ur": "برشگال (برسات) کی تار (اندھیری) راتیں کوئی کس طرح کاٹے؟ نظر اختر شماری (تارے گننے) کی خو کردہ (عادی) ہو چکی ہے — ہائے ہائے۔ غم میں بے خواب، وہ لمبی اندھیری برساتی راتیں کاٹتے ہیں — جن کے بادل ان تاروں کو بھی چھپا دیتے ہیں جنہیں گننے کی عادت پڑ چکی۔",
   "words": {
    "en": [
     [
      "shab-ha-e-tar-e-barshigal",
      "the dark nights of the rains"
     ],
     [
      "khu-karda",
      "habituated, accustomed"
     ],
     [
      "akhtar-shumari",
      "star-counting"
     ]
    ],
    "hi": [
     [
      "शब-हा-ए-तार-ए-बर्शिगाल",
      "बरसात की अँधेरी रातें"
     ],
     [
      "ख़ू-कर्दा",
      "आदी, अभ्यस्त"
     ],
     [
      "अख़्तर-शुमारी",
      "तारे गिनना"
     ]
    ],
    "ur": [
     [
      "شب ہائے تارِ برشگال",
      "برسات کی اندھیری راتیں"
     ],
     [
      "خو کردہ",
      "عادی، خوگر"
     ],
     [
      "اختر شماری",
      "تارے گننا"
     ]
    ]
   }
  },
  {
   "en": "The ear deprived of any message, the eye bereft of her beauty; only one heart to bear it — and, on top of that, this hopelessness — alas, alas. His ear gets no word, his eye no sight of the beloved; with just a single heart to endure it all, and despair heaped on besides.",
   "hi": "गोश (कान) पयाम से महजूर (महरूम), और चश्म (आँख) जमाल (हुस्न) से महरूम; ऊपर से एक ही दिल, और ये ना-उम्मीदवारी (मायूसी) — हाए हाए। कान को कोई ख़बर नहीं, आँख को दीदार नहीं; सहने को बस एक दिल, और उस पर ये मायूसी भी।",
   "ur": "گوش (کان) پیام سے مہجور (محروم)، اور چشم (آنکھ) جمال (حسن) سے محروم؛ اوپر سے ایک ہی دل، اور یہ ناامیدواری (مایوسی) — ہائے ہائے۔ کان کو کوئی خبر نہیں، آنکھ کو دیدار نہیں؛ سہنے کو بس ایک دل، اور اس پر یہ مایوسی بھی۔",
   "words": {
    "en": [
     [
      "gosh",
      "the ear"
     ],
     [
      "mahjur",
      "separated, deprived"
     ],
     [
      "chashm",
      "the eye"
     ],
     [
      "na-ummid-wari",
      "hopelessness"
     ]
    ],
    "hi": [
     [
      "गोश",
      "कान"
     ],
     [
      "महजूर",
      "जुदा, महरूम"
     ],
     [
      "चश्म",
      "आँख"
     ],
     [
      "ना-उम्मीद-वारी",
      "मायूसी"
     ]
    ],
    "ur": [
     [
      "گوش",
      "کان"
     ],
     [
      "مہجور",
      "جدا، محروم"
     ],
     [
      "چشم",
      "آنکھ"
     ],
     [
      "ناامیدواری",
      "مایوسی"
     ]
    ]
   }
  },
  {
   "en": "Love had not yet taken on the colour of madness, Ghalib; whatever relish for abasement there was still lay unspent in the heart — alas, alas. His love had not even ripened into full frenzy, and his appetite for self-abasement was still only latent, when the blow of loss fell.",
   "hi": "ग़ालिब, इश्क़ ने अभी वहशत (जुनून) का रंग पकड़ा भी न था; जो कुछ ज़ौक़-ए-ख़्वारी (ज़िल्लत का चाव) था वो अभी दिल में बाक़ी था — हाए हाए। उनका इश्क़ अभी पूरे जुनून तक पहुँचा भी न था, और ख़ुद को ज़लील करने का चाव अभी दिल में सोया हुआ था — कि सदमा आ पड़ा।",
   "ur": "غالب، عشق نے ابھی وحشت (جنون) کا رنگ پکڑا بھی نہ تھا؛ جو کچھ ذوقِ خواری (ذلت کا چاؤ) تھا وہ ابھی دل میں باقی تھا — ہائے ہائے۔ ان کا عشق ابھی پورے جنون تک پہنچا بھی نہ تھا، اور خود کو ذلیل کرنے کا چاؤ ابھی دل میں سویا ہوا تھا — کہ صدمہ آ پڑا۔",
   "words": {
    "en": [
     [
      "vahshat",
      "madness, frenzy"
     ],
     [
      "zauq-e-khwari",
      "the relish of abasement"
     ]
    ],
    "hi": [
     [
      "वहशत",
      "जुनून, दीवानगी"
     ],
     [
      "ज़ौक़-ए-ख़्वारी",
      "ज़िल्लत का चाव"
     ]
    ],
    "ur": [
     [
      "وحشت",
      "جنون، دیوانگی"
     ],
     [
      "ذوقِ خواری",
      "ذلت کا چاؤ"
     ]
    ]
   }
  },
  {
   "en": "If calamity had to come, I would rather have borne it in a foreign land, Asad — did this disgrace have to befall me in my very own Delhi? alas, alas. The closing verse: he grieves that this humiliation struck him at home, where it is hardest to bear, rather than away in exile.",
   "hi": "असद, अगर मुसीबत आनी ही थी तो मैं उसे ग़ुर्बत (परदेस) में झेल लेता — ये ख़्वारी (ज़िल्लत) मेरी अपनी दिल्ली ही में होनी थी? हाए हाए। मक़ता: अफ़सोस कि ये रुस्वाई अपने शहर दिल्ली में हुई, जहाँ सहना सबसे भारी — परदेस में होती तो शायद आसान।",
   "ur": "اسد، اگر مصیبت آنی ہی تھی تو میں اسے غربت (پردیس) میں جھیل لیتا — یہ خواری (ذلت) میری اپنی دلی ہی میں ہونی تھی؟ ہائے ہائے۔ مقطع: افسوس کہ یہ رسوائی اپنے شہر دلی میں ہوئی، جہاں سہنا سب سے بھاری — پردیس میں ہوتی تو شاید آسان۔",
   "words": {
    "en": [
     [
      "musibat",
      "calamity"
     ],
     [
      "ghurbat",
      "exile, a foreign land"
     ],
     [
      "khwari",
      "disgrace, abasement"
     ]
    ],
    "hi": [
     [
      "मुसीबत",
      "आफ़त, मुसीबत"
     ],
     [
      "ग़ुर्बत",
      "परदेस, ग़रीबुल-वतनी"
     ],
     [
      "ख़्वारी",
      "ज़िल्लत, रुस्वाई"
     ]
    ],
    "ur": [
     [
      "مصیبت",
      "آفت، مصیبت"
     ],
     [
      "غربت",
      "پردیس، غریب الوطنی"
     ],
     [
      "خواری",
      "ذلت، رسوائی"
     ]
    ]
   }
  }
 ],
 "127": [
  {
   "en": "An age has passed since I last made the beloved my guest and lit up the whole gathering with the blaze of the wine-cup. He pines for the bygone days of hosting her, the assembly aglow with the sparkle of wine. The opening verse.",
   "hi": "यार को मेहमान किए हुए मुद्दत हो गई — जब जोश-ए-क़दह (प्याले की चमक) से बज़्म (महफ़िल) चराग़ाँ होती थी। वो महबूब की मेहमाननवाज़ी के पुराने दिन याद करते हैं, जब मय की चमक से महफ़िल रौशन हो उठती थी। मतला।",
   "ur": "یار کو مہمان کیے ہوئے مدت ہو گئی — جب جوشِ قدح (پیالے کی چمک) سے بزم (محفل) چراغاں ہوتی تھی۔ وہ محبوب کی مہمان نوازی کے پرانے دن یاد کرتے ہیں، جب مے کی چمک سے محفل روشن ہو اٹھتی تھی۔ مطلع۔",
   "words": {
    "en": [
     [
      "muddat",
      "a long while"
     ],
     [
      "josh-e-qadah",
      "the ferment/sparkle of the cup"
     ],
     [
      "bazm charaghan",
      "the gathering lit up"
     ]
    ],
    "hi": [
     [
      "मुद्दत",
      "लंबा अरसा"
     ],
     [
      "जोश-ए-क़दह",
      "प्याले का जोश/चमक"
     ],
     [
      "बज़्म चराग़ाँ",
      "महफ़िल रौशन"
     ]
    ],
    "ur": [
     [
      "مدت",
      "لمبا عرصہ"
     ],
     [
      "جوشِ قدح",
      "پیالے کا جوش/چمک"
     ],
     [
      "بزم چراغاں",
      "محفل روشن"
     ]
    ]
   }
  },
  {
   "en": "Again I am gathering up the shredded fragments of my liver — it has been a while since I last laid out a feast for her eyelashes. He collects the torn pieces of his liver, long since served up as a banquet to her piercing lashes.",
   "hi": "फिर जिगर के लख़्त-लख़्त (टुकड़े-टुकड़े) जमा कर रहा हूँ; मिज़्गाँ (पलकों) की दावत किए हुए अरसा हो गया। वो फिर अपने चूर-चूर जिगर के टुकड़े बटोरते हैं, जो कभी उसकी पलकों की दावत में पेश हुए थे।",
   "ur": "پھر جگر کے لخت لخت (ٹکڑے ٹکڑے) جمع کر رہا ہوں؛ مژگاں (پلکوں) کی دعوت کیے ہوئے عرصہ ہو گیا۔ وہ پھر اپنے چور چور جگر کے ٹکڑے بٹورتے ہیں، جو کبھی اس کی پلکوں کی دعوت میں پیش ہوئے تھے۔",
   "words": {
    "en": [
     [
      "jigar-e-lakht-lakht",
      "the liver in shreds"
     ],
     [
      "daavat-e-mizhgan",
      "a feast for the eyelashes"
     ]
    ],
    "hi": [
     [
      "जिगर-ए-लख़्त-लख़्त",
      "टुकड़े-टुकड़े जिगर"
     ],
     [
      "दावत-ए-मिज़्गाँ",
      "पलकों की दावत"
     ]
    ],
    "ur": [
     [
      "جگرِ لخت لخت",
      "ٹکڑے ٹکڑے جگر"
     ],
     [
      "دعوتِ مژگاں",
      "پلکوں کی دعوت"
     ]
    ]
   }
  },
  {
   "en": "Again, with the resumed habit of caution, my breath has begun to catch; it has been years since I last tore my collar. Prudence is stifling him once more — it is years since he last gave his madness free rein by rending his collar.",
   "hi": "फिर वज़'-ए-एहतियात (एहतियात की आदत) से दम रुकने लगा है; गरेबाँ चाक किए हुए बरसों हो गए। एहतियात फिर दम घोंटने लगी; जुनून में गरेबाँ फाड़े हुए बरसों बीत गए।",
   "ur": "پھر وضعِ احتیاط (احتیاط کی عادت) سے دم رکنے لگا ہے؛ گریباں چاک کیے ہوئے برسوں ہو گئے۔ احتیاط پھر دم گھونٹنے لگی؛ جنون میں گریباں پھاڑے ہوئے برسوں بیت گئے۔",
   "words": {
    "en": [
     [
      "waz'-e-ehtiyat",
      "the habit/manner of caution"
     ],
     [
      "dam rukna",
      "the breath to choke"
     ],
     [
      "chaak gareban",
      "a torn collar"
     ]
    ],
    "hi": [
     [
      "वज़'-ए-एहतियात",
      "एहतियात का तरीक़ा"
     ],
     [
      "दम रुकना",
      "साँस घुटना"
     ],
     [
      "चाक गरेबाँ",
      "फटा गिरेबान"
     ]
    ],
    "ur": [
     [
      "وضعِ احتیاط",
      "احتیاط کا طریقہ"
     ],
     [
      "دم رکنا",
      "سانس گھٹنا"
     ],
     [
      "چاک گریباں",
      "پھٹا گریبان"
     ]
    ]
   }
  },
  {
   "en": "Again my breath is full of hot, spark-scattering laments; it has been long since I last strolled through a festival of lights. His sighs once more throw off sparks — bright as an illumination he has not walked through in an age.",
   "hi": "फिर मेरा नफ़स (साँस) गर्म, शरर-बार (चिंगारियाँ बरसाते) नालों से भरा है; सैर-ए-चराग़ाँ किए मुद्दत हो गई। उसकी आहें फिर चिंगारियाँ बिखेरती हैं — उस चराग़ाँ-सी रौशन, जिसमें टहले ज़माना हुआ।",
   "ur": "پھر میرا نفس (سانس) گرم، شرر بار (چنگاریاں برساتے) نالوں سے بھرا ہے؛ سیرِ چراغاں کیے مدت ہو گئی۔ اس کی آہیں پھر چنگاریاں بکھیرتی ہیں — اس چراغاں سی روشن، جس میں ٹہلے زمانہ ہوا۔",
   "words": {
    "en": [
     [
      "garm-nala-ha-e-sharar-bar",
      "hot, spark-raining laments"
     ],
     [
      "nafas",
      "the breath"
     ],
     [
      "sair-e-charaghan",
      "a stroll through illuminations"
     ]
    ],
    "hi": [
     [
      "गर्म-नाला-हा-ए-शरर-बार",
      "चिंगारियाँ बरसाते गर्म नाले"
     ],
     [
      "नफ़स",
      "साँस"
     ],
     [
      "सैर-ए-चराग़ाँ",
      "रौशनी में टहलना"
     ]
    ],
    "ur": [
     [
      "گرم نالہ ہائے شرر بار",
      "چنگاریاں برساتے گرم نالے"
     ],
     [
      "نفس",
      "سانس"
     ],
     [
      "سیرِ چراغاں",
      "روشنی میں ٹہلنا"
     ]
    ]
   }
  },
  {
   "en": "Again love has set out to inquire after the heart's wounds — equipped with a hundred thousand salt-cellars. Love comes to 'tend' his wounds, but armed with endless salt to rub into them; its nursing is only fresh torment.",
   "hi": "फिर इश्क़ दिल की जराहत (ज़ख़्मों) की पुर्सिश (ख़बरगीरी) को चला है — लाखों नमक-दान साथ लिए हुए। इश्क़ ज़ख़्मों का हाल पूछने आता है, पर बेशुमार नमक लेकर — उसकी तीमारदारी नया सितम है।",
   "ur": "پھر عشق دل کی جراحت (زخموں) کی پرسش (خبر گیری) کو چلا ہے — لاکھوں نمک دان ساتھ لیے ہوئے۔ عشق زخموں کا حال پوچھنے آتا ہے، پر بے شمار نمک لے کر — اس کی تیمار داری نیا ستم ہے۔",
   "words": {
    "en": [
     [
      "pursish",
      "inquiry, visiting the sick"
     ],
     [
      "jarahat",
      "a wound"
     ],
     [
      "namak-dan",
      "a salt-cellar"
     ]
    ],
    "hi": [
     [
      "पुर्सिश",
      "ख़बरगीरी, हाल पूछना"
     ],
     [
      "जराहत",
      "ज़ख़्म"
     ],
     [
      "नमक-दाँ",
      "नमकदान"
     ]
    ],
    "ur": [
     [
      "پرسش",
      "خبر گیری، حال پوچھنا"
     ],
     [
      "جراحت",
      "زخم"
     ],
     [
      "نمک داں",
      "نمک دان"
     ]
    ]
   }
  },
  {
   "en": "Again I am filling the pen of my eyelashes with the blood of my heart, making ready to embroider my skirt-hem into a garden. He dips the 'pen' of his lashes in heart's blood to paint his garment-hem into a flowering garden of bloody tears.",
   "hi": "फिर ख़ामा-ए-मिज़्गाँ (पलकों की क़लम) को ख़ून-ए-दिल से भर रहा हूँ; दामन को चमन की तरह सजाने (तराज़ी) की तैयारी किए हुए। वो पलकों की क़लम दिल के ख़ून में डुबोकर अपने दामन को ख़ूनी आँसुओं के फूलों-सा गुलज़ार बनाते हैं।",
   "ur": "پھر خامۂ مژگاں (پلکوں کی قلم) کو خونِ دل سے بھر رہا ہوں؛ دامن کو چمن کی طرح سجانے (طرازی) کی تیاری کیے ہوئے۔ وہ پلکوں کی قلم دل کے خون میں ڈبو کر اپنے دامن کو خونی آنسوؤں کے پھولوں سا گلزار بناتے ہیں۔",
   "words": {
    "en": [
     [
      "khama-e-mizhgan",
      "the pen of the eyelashes"
     ],
     [
      "ba-khun-e-dil",
      "with the heart's blood"
     ],
     [
      "chaman-tarazi-e-daaman",
      "adorning the hem like a garden"
     ]
    ],
    "hi": [
     [
      "ख़ामा-ए-मिज़्गाँ",
      "पलकों की क़लम"
     ],
     [
      "ब-ख़ून-ए-दिल",
      "दिल के ख़ून से"
     ],
     [
      "चमन तराज़ी-ए-दामाँ",
      "दामन को चमन-सा सजाना"
     ]
    ],
    "ur": [
     [
      "خامۂ مژگاں",
      "پلکوں کی قلم"
     ],
     [
      "بہ خونِ دل",
      "دل کے خون سے"
     ],
     [
      "چمن طرازیِ داماں",
      "دامن کو چمن سا سجانا"
     ]
    ]
   }
  },
  {
   "en": "Again the heart and the eye have become rivals to one another, each readying its means — the eye for beholding, the heart for imagining. They compete for the beloved: the eye wants to see her, the heart to picture her within.",
   "hi": "फिर दिल और दीदा (आँख) बाहम-दिगर (आपस में) रक़ीब हो गए हैं — एक नज़्ज़ारे (देखने) का सामान किए, दूसरा ख़याल (कल्पना) का। महबूब के लिए दोनों में होड़: आँख देखना चाहे, दिल ख़याल में बसाना।",
   "ur": "پھر دل اور دیدہ (آنکھ) باہم دگر (آپس میں) رقیب ہو گئے ہیں — ایک نظارے (دیکھنے) کا سامان کیے، دوسرا خیال (تصور) کا۔ محبوب کے لیے دونوں میں ہوڑ: آنکھ دیکھنا چاہے، دل خیال میں بسانا۔",
   "words": {
    "en": [
     [
      "baham-digar",
      "with one another"
     ],
     [
      "nazzara",
      "beholding, the sight"
     ],
     [
      "khayal",
      "imagining, thought"
     ]
    ],
    "hi": [
     [
      "बाहम-दिगर",
      "आपस में"
     ],
     [
      "नज़्ज़ारा",
      "देखना, नज़ारा"
     ],
     [
      "ख़याल",
      "कल्पना, ध्यान"
     ]
    ],
    "ur": [
     [
      "باہم دگر",
      "آپس میں"
     ],
     [
      "نظارہ",
      "دیکھنا، نظارہ"
     ],
     [
      "خیال",
      "تصور، خیال"
     ]
    ]
   }
  },
  {
   "en": "Again the heart sets off to circle the lane of reproach, having first laid waste the idol-temple of its own conceit. The heart, having demolished the shrine of its pride, goes on pilgrimage around the street of blame — welcoming disgrace.",
   "hi": "फिर दिल कू-ए-मलामत (निंदा की गली) के तवाफ़ (चक्कर) को जाता है, पिंदार (ग़ुरूर) का सनम-कदा (बुतख़ाना) वीरान करके। दिल अपने ग़ुरूर का मंदिर ढाकर मलामत की गली का तवाफ़ करने चलता है — रुस्वाई को गले लगाते हुए।",
   "ur": "پھر دل کوئے ملامت (نندا کی گلی) کے طواف (چکر) کو جاتا ہے، پندار (غرور) کا صنم کدہ (بت خانہ) ویران کر کے۔ دل اپنے غرور کا مندر ڈھا کر ملامت کی گلی کا طواف کرنے چلتا ہے — رسوائی کو گلے لگاتے ہوئے۔",
   "words": {
    "en": [
     [
      "tawaf",
      "circumambulation"
     ],
     [
      "ku-e-malamat",
      "the lane of reproach"
     ],
     [
      "pindar",
      "conceit, vanity"
     ],
     [
      "sanam-kada",
      "an idol-temple"
     ]
    ],
    "hi": [
     [
      "तवाफ़",
      "परिक्रमा"
     ],
     [
      "कू-ए-मलामत",
      "निंदा की गली"
     ],
     [
      "पिंदार",
      "ग़ुरूर, अहंकार"
     ],
     [
      "सनम-कदा",
      "बुतख़ाना, मंदिर"
     ]
    ],
    "ur": [
     [
      "طواف",
      "طواف، چکر"
     ],
     [
      "کوئے ملامت",
      "ملامت کی گلی"
     ],
     [
      "پندار",
      "غرور، پندار"
     ],
     [
      "صنم کدہ",
      "بت خانہ"
     ]
    ]
   }
  },
  {
   "en": "Again desire is seeking a buyer, having spread out for sale the merchandise of reason, heart and life. Passion once more hawks its wares — intellect, heart, soul — looking for the one purchaser, the beloved.",
   "hi": "फिर शौक़ ख़रीदार की तलब कर रहा है, अक़्ल-ओ-दिल-ओ-जाँ के माल (मता) को पेश (अर्ज़) किए हुए। चाहत फिर अपना सौदा — अक़्ल, दिल, जान — सजाकर कोई ख़रीदार (महबूब) ढूँढती है।",
   "ur": "پھر شوق خریدار کی طلب کر رہا ہے، عقل و دل و جاں کے مال (متاع) کو پیش (عرض) کیے ہوئے۔ چاہت پھر اپنا سودا — عقل، دل، جان — سجا کر کوئی خریدار (محبوب) ڈھونڈتی ہے۔",
   "words": {
    "en": [
     [
      "shauq",
      "desire, longing"
     ],
     [
      "kharidar",
      "a buyer"
     ],
     [
      "arz-e-mata",
      "displaying merchandise"
     ],
     [
      "aql-o-dil-o-jaan",
      "reason, heart and life"
     ]
    ],
    "hi": [
     [
      "शौक़",
      "चाहत, लगन"
     ],
     [
      "ख़रीदार",
      "ख़रीदने वाला"
     ],
     [
      "अर्ज़-ए-मता",
      "माल पेश करना"
     ],
     [
      "अक़्ल-ओ-दिल-ओ-जाँ",
      "अक़्ल, दिल, जान"
     ]
    ],
    "ur": [
     [
      "شوق",
      "چاہت، لگن"
     ],
     [
      "خریدار",
      "خریدنے والا"
     ],
     [
      "عرضِ متاع",
      "مال پیش کرنا"
     ],
     [
      "عقل و دل و جاں",
      "عقل، دل، جان"
     ]
    ]
   }
  },
  {
   "en": "Again my thought runs out to every rose and tulip, its gaze equipped with a hundred gardens. His imagination races to each flower, carrying an eye that sees a hundred gardens in it — the beloved's beauty glimpsed everywhere.",
   "hi": "फिर हर गुल-ओ-लाला पर ख़याल दौड़ता है, निगाह को सद-गुलसिताँ (सौ बाग़ों) का सामान किए हुए। उसकी कल्पना हर फूल की ओर दौड़ती है, ऐसी नज़र लिए जो हर फूल में सौ गुलज़ार देख ले।",
   "ur": "پھر ہر گل و لالہ پر خیال دوڑتا ہے، نگاہ کو صد گلستاں (سو باغوں) کا سامان کیے ہوئے۔ اس کی تخیل ہر پھول کی اور دوڑتی ہے، ایسی نظر لیے جو ہر پھول میں سو گلزار دیکھ لے۔",
   "words": {
    "en": [
     [
      "gul-o-lala",
      "rose and tulip"
     ],
     [
      "sad-gulsitan",
      "a hundred gardens"
     ],
     [
      "nigah ka saman",
      "the apparatus of the gaze"
     ]
    ],
    "hi": [
     [
      "गुल-ओ-लाला",
      "गुलाब और लाला"
     ],
     [
      "सद-गुलसिताँ",
      "सौ गुलिस्तान"
     ],
     [
      "निगाह का सामाँ",
      "निगाह का सामान"
     ]
    ],
    "ur": [
     [
      "گل و لالہ",
      "گلاب اور لالہ"
     ],
     [
      "صد گلستاں",
      "سو گلستان"
     ],
     [
      "نگاہ کا ساماں",
      "نگاہ کا سامان"
     ]
    ]
   }
  },
  {
   "en": "Again I long to open the beloved's letter, having offered my life as a sacrifice to the heart-beguiling charm of its very heading. He yearns to break the seal of her letter, ready to give his life for nothing more than the alluring opening lines.",
   "hi": "फिर नामा-ए-दिलदार (महबूब का ख़त) खोलना चाहता हूँ, जाँ को उनवान (सिरनामे) की दिल-फ़रेबी (दिल लुभाने) पर नज़्र (क़ुर्बान) किए हुए। वो महबूब का ख़त खोलने को बेक़रार, महज़ उसके दिलकश सिरनामे पर जान वारने को तैयार।",
   "ur": "پھر نامۂ دلدار (محبوب کا خط) کھولنا چاہتا ہوں، جاں کو عنوان (سرنامے) کی دل فریبی (دل لبھانے) پر نذر (قربان) کیے ہوئے۔ وہ محبوب کا خط کھولنے کو بے قرار، محض اس کے دلکش سرنامے پر جان وارنے کو تیار۔",
   "words": {
    "en": [
     [
      "nama-e-dildar",
      "the beloved's letter"
     ],
     [
      "nazr",
      "an offering, a sacrifice"
     ],
     [
      "dil-farebi",
      "heart-beguiling charm"
     ],
     [
      "unvan",
      "the heading, the title"
     ]
    ],
    "hi": [
     [
      "नामा-ए-दिलदार",
      "महबूब का ख़त"
     ],
     [
      "नज़्र",
      "भेंट, क़ुर्बानी"
     ],
     [
      "दिल-फ़रेबी",
      "दिल लुभाना"
     ],
     [
      "उनवाँ",
      "सिरनामा, शीर्षक"
     ]
    ],
    "ur": [
     [
      "نامۂ دلدار",
      "محبوب کا خط"
     ],
     [
      "نذر",
      "نذر، قربانی"
     ],
     [
      "دل فریبی",
      "دل لبھانا"
     ],
     [
      "عنواں",
      "سرنامہ، عنوان"
     ]
    ]
   }
  },
  {
   "en": "Again my longing begs for someone to appear at the edge of the rooftop, black tresses scattered over her face. Desire craves once more the sight of her at the roof's edge, dark hair tumbling loose across her cheek.",
   "hi": "फिर हवस (चाहत) किसी को लब-ए-बाम (छत के किनारे) पर माँगती है, ज़ुल्फ़-ए-सियाह (काली लट) रुख़ (चेहरे) पर परेशाँ (बिखरी) किए हुए। चाहत फिर उसे छत के किनारे देखना चाहती है, काली ज़ुल्फ़ें चेहरे पर बिखरी हुईं।",
   "ur": "پھر ہوس (چاہت) کسی کو لبِ بام (چھت کے کنارے) پر مانگتی ہے، زلفِ سیاہ (کالی لٹ) رخ (چہرے) پر پریشاں (بکھری) کیے ہوئے۔ چاہت پھر اسے چھت کے کنارے دیکھنا چاہتی ہے، کالی زلفیں چہرے پر بکھری ہوئیں۔",
   "words": {
    "en": [
     [
      "lab-e-baam",
      "the edge of the roof"
     ],
     [
      "zulf-e-siyah",
      "black tresses"
     ],
     [
      "pareshan",
      "scattered, disheveled"
     ]
    ],
    "hi": [
     [
      "लब-ए-बाम",
      "छत का किनारा"
     ],
     [
      "ज़ुल्फ़-ए-सियाह",
      "काली ज़ुल्फ़"
     ],
     [
      "परेशाँ",
      "बिखरी हुई"
     ]
    ],
    "ur": [
     [
      "لبِ بام",
      "چھت کا کنارہ"
     ],
     [
      "زلفِ سیاہ",
      "کالی زلف"
     ],
     [
      "پریشاں",
      "بکھری ہوئی"
     ]
    ]
   }
  },
  {
   "en": "Again desire wants someone facing me, her dagger of eyelashes whetted keen with kohl. Longing wishes her placed before him, the blades of her lashes sharpened the finer by their line of surma.",
   "hi": "फिर आरज़ू किसी को मुक़ाबिल (सामने) चाहती है, सुरमे से मिज़्गाँ के दश्ना (ख़ंजर) को तेज़ किए हुए। चाहत उसे सामने देखना चाहती है, जिसकी पलकों के ख़ंजर सुरमे से और धारदार हों।",
   "ur": "پھر آرزو کسی کو مقابل (سامنے) چاہتی ہے، سرمے سے مژگاں کے دشنہ (خنجر) کو تیز کیے ہوئے۔ چاہت اسے سامنے دیکھنا چاہتی ہے، جس کی پلکوں کے خنجر سرمے سے اور دھار دار ہوں۔",
   "words": {
    "en": [
     [
      "muqabil",
      "facing, opposite"
     ],
     [
      "dashna-e-mizhgan",
      "the dagger of the eyelashes"
     ],
     [
      "surma",
      "kohl"
     ]
    ],
    "hi": [
     [
      "मुक़ाबिल",
      "सामने"
     ],
     [
      "दश्ना-ए-मिज़्गाँ",
      "पलकों का ख़ंजर"
     ],
     [
      "सुरमा",
      "काजल"
     ]
    ],
    "ur": [
     [
      "مقابل",
      "سامنے"
     ],
     [
      "دشنۂ مژگاں",
      "پلکوں کا خنجر"
     ],
     [
      "سرمہ",
      "کاجل"
     ]
    ]
   }
  },
  {
   "en": "Again my gaze watches for a fresh springtime of coquetry — her face turned into a garden by the glow of wine. The eye waits for a new spring of grace: her cheek flushed garden-bright with the warmth of wine.",
   "hi": "फिर निगाह एक नौ-बहार-ए-नाज़ (नाज़ की नई बहार) को ताकती है — चेहरा फ़रोग़-ए-मय (मय की आभा) से गुलिस्ताँ किए हुए। आँख नाज़ की नई बहार की राह देखती है: मय की गर्मी से दमकता, गुलज़ार-सा चेहरा।",
   "ur": "پھر نگاہ ایک نو بہارِ ناز (ناز کی نئی بہار) کو تاکتی ہے — چہرہ فروغِ مے (مے کی آبہ) سے گلستاں کیے ہوئے۔ آنکھ ناز کی نئی بہار کی راہ دیکھتی ہے: مے کی گرمی سے دمکتا، گلزار سا چہرہ۔",
   "words": {
    "en": [
     [
      "nau-bahar-e-naz",
      "a new spring of coquetry"
     ],
     [
      "farogh-e-mai",
      "the glow of wine"
     ],
     [
      "gulistan",
      "a garden"
     ]
    ],
    "hi": [
     [
      "नौ-बहार-ए-नाज़",
      "नाज़ की नई बहार"
     ],
     [
      "फ़रोग़-ए-मय",
      "मय की आभा"
     ],
     [
      "गुलिस्ताँ",
      "बाग़"
     ]
    ],
    "ur": [
     [
      "نو بہارِ ناز",
      "ناز کی نئی بہار"
     ],
     [
      "فروغِ مے",
      "مے کی آبہ"
     ],
     [
      "گلستاں",
      "باغ"
     ]
    ]
   }
  },
  {
   "en": "Again my heart wishes to lie fallen at someone's door, its head bowed under the burden of the doorkeeper's grudging favour. He longs once more to lie prostrate at her threshold, enduring even the condescension of her gatekeeper.",
   "hi": "फिर जी चाहता है किसी के दर पर पड़े रहें, सर दरबाँ (दरबान) की मिन्नत (एहसान) के बोझ तले झुकाए हुए। वो फिर महबूब की दहलीज़ पर पड़े रहना चाहते हैं, दरबान के एहसान का बोझ उठाते हुए भी।",
   "ur": "پھر جی چاہتا ہے کسی کے در پر پڑے رہیں، سر درباں (دربان) کی منت (احسان) کے بوجھ تلے جھکائے ہوئے۔ وہ پھر محبوب کی دہلیز پر پڑے رہنا چاہتے ہیں، دربان کے احسان کا بوجھ اٹھاتے ہوئے بھی۔",
   "words": {
    "en": [
     [
      "zer-bar",
      "under the burden"
     ],
     [
      "minnat-e-darban",
      "the doorkeeper's grudging favour"
     ]
    ],
    "hi": [
     [
      "ज़ेर-बार",
      "बोझ तले"
     ],
     [
      "मिन्नत-ए-दरबाँ",
      "दरबान का एहसान"
     ]
    ],
    "ur": [
     [
      "زیر بار",
      "بوجھ تلے"
     ],
     [
      "منتِ درباں",
      "دربان کا احسان"
     ]
    ]
   }
  },
  {
   "en": "My heart seeks again that same old leisure — to sit night and day lost in imagining the beloved. He craves the lost freedom to do nothing but dwell, dawn to dusk, on her image. A famous verse.",
   "hi": "जी फिर वही फ़ुर्सत ढूँढता है कि रात-दिन तसव्वुर-ए-जानाँ (महबूब का ख़याल) किए बैठे रहें। वो फिर वही खोई मोहलत चाहते हैं जिसमें दिन-रात बस महबूब के ख़याल में डूबे बैठे रहें। मशहूर शेर।",
   "ur": "جی پھر وہی فرصت ڈھونڈتا ہے کہ رات دن تصورِ جاناں (محبوب کا خیال) کیے بیٹھے رہیں۔ وہ پھر وہی کھوئی مہلت چاہتے ہیں جس میں دن رات بس محبوب کے خیال میں ڈوبے بیٹھے رہیں۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "fursat",
      "leisure, free time"
     ],
     [
      "tasavvur-e-janan",
      "imagining the beloved"
     ]
    ],
    "hi": [
     [
      "फ़ुर्सत",
      "फ़ुरसत, अवकाश"
     ],
     [
      "तसव्वुर-ए-जानाँ",
      "महबूब का ख़याल"
     ]
    ],
    "ur": [
     [
      "فرصت",
      "فرصت، فراغت"
     ],
     [
      "تصورِ جاناں",
      "محبوب کا خیال"
     ]
    ]
   }
  },
  {
   "en": "Ghalib, do not provoke me — for once more, with a surge of tears, I sit poised and ready for a storm. The closing verse: leave him be, for his pent-up weeping is primed to break into a deluge.",
   "hi": "ग़ालिब, हमें मत छेड़ — कि फिर जोश-ए-अश्क (आँसुओं के उबाल) से हम तूफ़ान की तैयारी (तहय्या) किए बैठे हैं। उन्हें मत उकसाओ, क्योंकि रुके आँसू फिर एक सैलाब बनकर फूटने को तैयार हैं। मक़ता।",
   "ur": "غالب، ہمیں مت چھیڑ — کہ پھر جوشِ اشک (آنسوؤں کے ابال) سے ہم طوفان کی تیاری (تہیہ) کیے بیٹھے ہیں۔ انہیں مت اکساؤ، کیونکہ رکے آنسو پھر ایک سیلاب بن کر پھوٹنے کو تیار ہیں۔ مقطع۔",
   "words": {
    "en": [
     [
      "josh-e-ashk",
      "a surge of tears"
     ],
     [
      "tahayya",
      "readiness, preparation"
     ],
     [
      "tufan",
      "a storm"
     ]
    ],
    "hi": [
     [
      "जोश-ए-अश्क",
      "आँसुओं का उबाल"
     ],
     [
      "तहय्या",
      "तैयारी, आमादगी"
     ],
     [
      "तूफ़ाँ",
      "तूफ़ान"
     ]
    ],
    "ur": [
     [
      "جوشِ اشک",
      "آنسوؤں کا ابال"
     ],
     [
      "تہیہ",
      "تیاری، آمادگی"
     ],
     [
      "طوفاں",
      "طوفان"
     ]
    ]
   }
  }
 ],
 "128": [
  {
   "en": "A sigh needs a whole lifetime to take effect — and who lives long enough to see your curl submit? Her disdain is so vast that no span of life, no amount of sighing, could ever soften it; the lover is defeated by sheer time.",
   "hi": "आह को असर करने में एक उम्र लग जाती है — और तेरी ज़ुल्फ़ के क़ाबू में आने तक कौन जीता है? उसकी बेरुख़ी इतनी बड़ी है कि कोई उम्र, कितनी भी आहें, उसे नरम नहीं कर सकतीं; आशिक़ महज़ वक़्त से हार जाता है।",
   "ur": "آہ کو اثر کرنے میں ایک عمر لگ جاتی ہے — اور تیری زلف کے قابو میں آنے تک کون جیتا ہے؟ اس کی بے رخی اتنی بڑی ہے کہ کوئی عمر، کتنی بھی آہیں، اسے نرم نہیں کر سکتیں؛ عاشق محض وقت سے ہار جاتا ہے۔",
   "words": {
    "en": [
     [
      "aah",
      "a sigh, a lament"
     ],
     [
      "zulf",
      "the curl, the tress"
     ],
     [
      "sar hona",
      "to be subdued, brought under control"
     ]
    ],
    "hi": [
     [
      "आह",
      "आह, कराह"
     ],
     [
      "ज़ुल्फ़",
      "केश, लट"
     ],
     [
      "सर होना",
      "क़ाबू में आना, वश में होना"
     ]
    ],
    "ur": [
     [
      "آہ",
      "آہ، کراہ"
     ],
     [
      "زلف",
      "لٹ، گیسو"
     ],
     [
      "سر ہونا",
      "قابو میں آنا، مسخر ہونا"
     ]
    ]
   }
  },
  {
   "en": "In every wave lies a snare of a hundred crocodile-jaws — let's see what befalls the drop before it can become a pearl. Between a raindrop and the pearl it might become lie countless deadly perils; fulfilment is ringed with danger.",
   "hi": "हर मौज में सौ मगरमच्छ के जबड़ों का जाल है — देखें क़तरे पर क्या गुज़रे, गुहर बनने तक। बूँद और उस मोती के बीच जो वो बन सकती है, बेशुमार जानलेवा ख़तरे हैं; हर कामयाबी ख़तरों से घिरी है।",
   "ur": "ہر موج میں سو مگرمچھ کے جبڑوں کا جال ہے — دیکھیں قطرے پر کیا گزرے، گہر بننے تک۔ بوند اور اس موتی کے بیچ جو وہ بن سکتی ہے، بے شمار جان لیوا خطرے ہیں؛ ہر کامیابی خطروں سے گھری ہے۔",
   "words": {
    "en": [
     [
      "daam",
      "a snare, a net"
     ],
     [
      "nahang",
      "a crocodile, a sea-monster"
     ],
     [
      "guhar",
      "a pearl"
     ]
    ],
    "hi": [
     [
      "दाम",
      "जाल, फंदा"
     ],
     [
      "नहंग",
      "मगरमच्छ, जल-दानव"
     ],
     [
      "गुहर",
      "मोती"
     ]
    ],
    "ur": [
     [
      "دام",
      "جال، پھندا"
     ],
     [
      "نہنگ",
      "مگرمچھ، آبی عفریت"
     ],
     [
      "گہر",
      "موتی"
     ]
    ]
   }
  },
  {
   "en": "Love demands patience, and desire is restless — what colour shall I paint the heart until its very blood is spent? Caught between the patience love requires and the impatience of longing, he wears out his heart's blood in the waiting.",
   "hi": "आशिक़ी सब्र माँगती है और तमन्ना बेताब है — दिल को क्या रंग दूँ, जब तक जिगर का ख़ून न हो जाए? इश्क़ के माँगे सब्र और आरज़ू की बेताबी के बीच फँसे, वो इंतज़ार में अपने जिगर का ख़ून कर बैठते हैं।",
   "ur": "عاشقی صبر مانگتی ہے اور تمنا بیتاب ہے — دل کو کیا رنگ دوں، جب تک جگر کا خون نہ ہو جائے؟ عشق کے مانگے صبر اور آرزو کی بیتابی کے بیچ پھنسے، وہ انتظار میں اپنے جگر کا خون کر بیٹھتے ہیں۔",
   "words": {
    "en": [
     [
      "sabr-talab",
      "demanding patience"
     ],
     [
      "khun-e-jigar",
      "the blood of the liver/heart; utmost effort and grief"
     ]
    ],
    "hi": [
     [
      "सब्र-तलब",
      "सब्र की माँग करने वाला"
     ],
     [
      "ख़ून-ए-जिगर",
      "जिगर का ख़ून; अत्यधिक पीड़ा-श्रम"
     ]
    ],
    "ur": [
     [
      "صبر طلب",
      "صبر کی مانگ کرنے والا"
     ],
     [
      "خونِ جگر",
      "جگر کا خون؛ انتہائی کرب و محنت"
     ]
    ]
   }
  },
  {
   "en": "Granted you will not be neglectful — but we shall have turned to dust by the time the news reaches you. Even her eventual, promised attention will come too late; by then the lover is already ashes. Delay itself is the cruelty.",
   "hi": "मान लिया कि तुम बेपरवाही न करोगे — पर जब तक तुम तक ख़बर पहुँचेगी, हम ख़ाक हो चुके होंगे। उसकी वादा की हुई तवज्जोह भी देर से आएगी; तब तक आशिक़ राख हो चुका होगा। देरी ख़ुद ही सितम है।",
   "ur": "مان لیا کہ تم بے پروائی نہ کرو گے — پر جب تک تم تک خبر پہنچے گی، ہم خاک ہو چکے ہوں گے۔ اس کی وعدہ کی ہوئی توجہ بھی دیر سے آئے گی؛ تب تک عاشق راکھ ہو چکا ہوگا۔ دیری خود ہی ستم ہے۔",
   "words": {
    "en": [
     [
      "taghaful",
      "neglect, deliberate inattention"
     ],
     [
      "khaak hona",
      "to turn to dust, to be ruined"
     ]
    ],
    "hi": [
     [
      "तग़ाफ़ुल",
      "बेपरवाही, जानबूझकर अनदेखी"
     ],
     [
      "ख़ाक होना",
      "मिट्टी हो जाना, तबाह होना"
     ]
    ],
    "ur": [
     [
      "تغافل",
      "بے پروائی، جان بوجھ کر نظر انداز کرنا"
     ],
     [
      "خاک ہونا",
      "مٹی ہو جانا، تباہ ہونا"
     ]
    ]
   }
  },
  {
   "en": "From the sun's ray the dewdrop learns the lesson of its own vanishing — I too exist only until a single glance of favour falls. Like dew doomed to evaporate at the sun's touch, the lover's whole existence lasts only as long as the beloved's attention.",
   "hi": "सूरज की किरण से शबनम को अपनी फ़ना का सबक़ मिलता है — मैं भी बस एक इनायत की नज़र पड़ने तक हूँ। जैसे ओस सूरज के छूते ही उड़ जाने को है, वैसे ही आशिक़ की पूरी हस्ती महबूब की तवज्जोह जितनी देर है।",
   "ur": "سورج کی کرن سے شبنم کو اپنی فنا کا سبق ملتا ہے — میں بھی بس ایک عنایت کی نظر پڑنے تک ہوں۔ جیسے اوس سورج کے چھوتے ہی اڑ جانے کو ہے، ویسے ہی عاشق کی پوری ہستی محبوب کی توجہ جتنی دیر ہے۔",
   "words": {
    "en": [
     [
      "partav-e-khur",
      "the ray of the sun"
     ],
     [
      "shabnam",
      "dew"
     ],
     [
      "fana",
      "annihilation, passing away"
     ]
    ],
    "hi": [
     [
      "परतव-ए-ख़ुर",
      "सूरज की किरण"
     ],
     [
      "शबनम",
      "ओस"
     ],
     [
      "फ़ना",
      "विनाश, मिट जाना"
     ]
    ],
    "ur": [
     [
      "پرتوِ خور",
      "سورج کی کرن"
     ],
     [
      "شبنم",
      "اوس"
     ],
     [
      "فنا",
      "مٹ جانا، نیستی"
     ]
    ]
   }
  },
  {
   "en": "Life's whole leisure is no more than a single glance, heedless one — the gathering's warmth lasts only as long as a spark's brief dance. A reminder of how fleeting existence is: the glow of living, like a spark, flashes once and is gone.",
   "hi": "ज़िंदगी की सारी फ़ुर्सत एक नज़र भर है, ऐ ग़ाफ़िल — महफ़िल की गर्मी बस एक शरर के नाचने तक है। हस्ती की नापायदारी की याद: जीने की रौनक़, चिंगारी की तरह, एक बार लपकती है और बुझ जाती है।",
   "ur": "زندگی کی ساری فرصت ایک نظر بھر ہے، اے غافل — محفل کی گرمی بس ایک شرر کے ناچنے تک ہے۔ ہستی کی ناپائیداری کی یاد: جینے کی رونق، چنگاری کی طرح، ایک بار لپکتی ہے اور بجھ جاتی ہے۔",
   "words": {
    "en": [
     [
      "fursat-e-hasti",
      "the brief span of existence"
     ],
     [
      "raqs-e-sharar",
      "the dance of a spark"
     ]
    ],
    "hi": [
     [
      "फ़ुर्सत-ए-हस्ती",
      "ज़िंदगी की मोहलत"
     ],
     [
      "रक़्स-ए-शरर",
      "चिंगारी का नाच"
     ]
    ],
    "ur": [
     [
      "فرصتِ ہستی",
      "زندگی کی مہلت"
     ],
     [
      "رقصِ شرر",
      "چنگاری کا رقص"
     ]
    ]
   }
  },
  {
   "en": "What cure is there for the grief of existence, Asad, but death — the candle burns in every colour only until the dawn. Being alive is itself the sorrow; like a candle that must burn down by daybreak, the only release from the grief of living is to be spent.",
   "hi": "हस्ती के ग़म का, ऐ असद, मौत के सिवा क्या इलाज — शमा हर रंग में जलती है, बस सुब्ह होने तक। ज़िंदा होना ही ग़म है; जैसे शमा सहर तक जल बुझने को है, वैसे ही जीने के ग़म से छुटकारा सिर्फ़ मिट जाने में है।",
   "ur": "ہستی کے غم کا، اے اسد، موت کے سوا کیا علاج — شمع ہر رنگ میں جلتی ہے، بس صبح ہونے تک۔ زندہ ہونا ہی غم ہے؛ جیسے شمع سحر تک جل بجھنے کو ہے، ویسے ہی جینے کے غم سے چھٹکارا صرف مٹ جانے میں ہے۔",
   "words": {
    "en": [
     [
      "gham-e-hasti",
      "the grief of existence"
     ],
     [
      "marg",
      "death"
     ],
     [
      "Asad",
      "Ghalib's earlier pen-name"
     ]
    ],
    "hi": [
     [
      "ग़म-ए-हस्ती",
      "होने का, ज़िंदगी का ग़म"
     ],
     [
      "मर्ग",
      "मौत"
     ],
     [
      "असद",
      "ग़ालिब का पुराना तख़ल्लुस"
     ]
    ],
    "ur": [
     [
      "غمِ ہستی",
      "ہونے کا، زندگی کا غم"
     ],
     [
      "مرگ",
      "موت"
     ],
     [
      "اسد",
      "غالب کا پرانا تخلص"
     ]
    ]
   }
  },
  {
   "en": "Till doomsday my life will pass in the night of separation — even seven days weigh on me as heavily as waiting out one night till dawn. Separation stretches time to an unbearable length: a single night of absence feels endless, and a lifetime of it is eternity.",
   "hi": "क़यामत तक मेरी उम्र शब-ए-फ़ुर्क़त में गुज़र जाएगी — सात दिन भी मुझ पर एक रात सहर तक काटने जितने भारी हैं। हिज्र वक़्त को नाक़ाबिल-ए-बर्दाश्त लंबा कर देता है: एक रात की जुदाई बेपायाँ लगती है, और उम्र भर की जुदाई हमेशगी।",
   "ur": "قیامت تک میری عمر شبِ فرقت میں گزر جائے گی — سات دن بھی مجھ پر ایک رات سحر تک کاٹنے جتنے بھاری ہیں۔ ہجر وقت کو ناقابلِ برداشت لمبا کر دیتا ہے: ایک رات کی جدائی بے پایاں لگتی ہے، اور عمر بھر کی جدائی ہمیشگی۔",
   "words": {
    "en": [
     [
      "shab-e-furqat",
      "the night of separation"
     ],
     [
      "sahar",
      "dawn, daybreak"
     ]
    ],
    "hi": [
     [
      "शब-ए-फ़ुर्क़त",
      "जुदाई की रात"
     ],
     [
      "सहर",
      "सुबह, भोर"
     ]
    ],
    "ur": [
     [
      "شبِ فرقت",
      "جدائی کی رات"
     ],
     [
      "سحر",
      "صبح، پو پھٹنا"
     ]
    ]
   }
  }
 ],
 "133": [
  {
   "en": "Looking into the mirror, the beloved was left crestfallen — such pride she had taken in never giving her heart to anyone! She boasted of her heartlessness, then fell for her own reflection and stood abashed: her pride in giving no heart undone by self-love. A famous opening.",
   "hi": "आईना देखकर महबूब शर्मिंदा-सा रह गया — दिल किसी को न देने पर उसे कितना ग़ुरूर था! वो किसी को दिल न देने पर इतराती थीं, फिर अपने ही अक्स पर रीझ गईं और झेंप गईं — बे-दिली का ग़ुरूर ख़ुद-पसंदी ने तोड़ दिया। मशहूर मतला।",
   "ur": "آئینہ دیکھ کر محبوب شرمندہ سا رہ گیا — دل کسی کو نہ دینے پر اسے کتنا غرور تھا! وہ کسی کو دل نہ دینے پر اتراتی تھیں، پھر اپنے ہی عکس پر ریجھ گئیں اور جھینپ گئیں — بے دلی کا غرور خود پسندی نے توڑ دیا۔ مشہور مطلع۔",
   "words": {
    "en": [
     [
      "apna sa munh le ke rah jana",
      "to be left abashed/crestfallen"
     ],
     [
      "gharur",
      "pride, conceit"
     ]
    ],
    "hi": [
     [
      "अपना सा मुँह ले के रह जाना",
      "शर्मिंदा/झेंपकर रह जाना"
     ],
     [
      "ग़ुरूर",
      "घमंड, अभिमान"
     ]
    ],
    "ur": [
     [
      "اپنا سا منہ لے کے رہ جانا",
      "شرمندہ/جھینپ کر رہ جانا"
     ],
     [
      "غرور",
      "گھمنڈ، تکبر"
     ]
    ]
   }
  },
  {
   "en": "Do not behead the messenger with your own hand — the fault was not his; the error was mine. He pleads for the courier who brought back a bad answer: blame the sender, not the one who merely carried the message.",
   "hi": "क़ासिद की गर्दन अपने हाथ से मत मारिए — ये उसकी ख़ता नहीं, मेरा क़ुसूर था। बुरे जवाब पर क़ासिद को सज़ा न दो; ग़लती भेजने वाले (मेरी) थी, पैग़ाम पहुँचाने वाले की नहीं।",
   "ur": "قاصد کی گردن اپنے ہاتھ سے مت ماریے — یہ اس کی خطا نہیں، میرا قصور تھا۔ برے جواب پر قاصد کو سزا نہ دو؛ غلطی بھیجنے والے (میری) تھی، پیغام پہنچانے والے کی نہیں۔",
   "words": {
    "en": [
     [
      "qasid",
      "a messenger, a courier"
     ],
     [
      "khata",
      "a fault, a lapse"
     ],
     [
      "qusur",
      "a fault, blame"
     ]
    ],
    "hi": [
     [
      "क़ासिद",
      "संदेशवाहक"
     ],
     [
      "ख़ता",
      "ग़लती, चूक"
     ],
     [
      "क़ुसूर",
      "दोष, अपराध"
     ]
    ],
    "ur": [
     [
      "قاصد",
      "پیغام بر"
     ],
     [
      "خطا",
      "غلطی، چوک"
     ],
     [
      "قصور",
      "قصور، خطا"
     ]
    ]
   }
  },
  {
   "en": "In the feebleness of madness, at the moment of agitation, even the door was far away — yet within that one house there was surely a small wilderness. So weak in his frenzy that he could not even reach the door, while the house itself became, to him, a whole little desert to wander.",
   "hi": "जुनून की कमज़ोरी में, तपिश के वक़्त, दरवाज़ा भी दूर था — फिर भी एक घर में एक छोटा-सा बयाबान ज़रूर था। दीवानगी में इतना निढाल कि दर तक न पहुँचे, और वही घर उसके लिए एक नन्हा सहरा बन गया जिसमें वो भटकता रहा।",
   "ur": "جنون کی کمزوری میں، تپش کے وقت، دروازہ بھی دور تھا — پھر بھی ایک گھر میں ایک چھوٹا سا بیابان ضرور تھا۔ دیوانگی میں اتنا نڈھال کہ در تک نہ پہنچے، اور وہی گھر اس کے لیے ایک ننھا صحرا بن گیا جس میں وہ بھٹکتا رہا۔",
   "words": {
    "en": [
     [
      "zof-e-junun",
      "the weakness of madness"
     ],
     [
      "tapish",
      "agitation, burning restlessness"
     ],
     [
      "bayaban",
      "a wilderness, a desert"
     ]
    ],
    "hi": [
     [
      "ज़ोफ़-ए-जुनूँ",
      "जुनून की कमज़ोरी"
     ],
     [
      "तपिश",
      "तड़प, बेक़रारी"
     ],
     [
      "बयाबाँ",
      "वीराना, सहरा"
     ]
    ],
    "ur": [
     [
      "ضعفِ جنوں",
      "جنون کی کمزوری"
     ],
     [
      "تپش",
      "تڑپ، بے قراری"
     ],
     [
      "بیاباں",
      "ویرانہ، صحرا"
     ]
    ]
   }
  },
  {
   "en": "Alas for the heedlessness of the eye of longing — otherwise, here every shard of stone was a fragment of the heart of Mount Sinai. Had the desiring eye not been negligent, it would have seen that each broken stone bore a piece of Mount Tur's heart, which shattered at the divine manifestation — the whole world carries that radiance, but the careless eye misses it.",
   "hi": "ऐ अफ़सोस, निगाह-ए-शौक़ की ग़फ़लत! वरना यहाँ हर पत्थर का टुकड़ा कोह-ए-तूर के दिल का लख़्त (टुकड़ा) था। अगर चाहत की आँख बे-ख़बर न होती, तो देख लेती कि हर संग-पारा उस तूर के दिल का टुकड़ा है जो तजल्ली पर फट गया था — जल्वा हर शय में है, पर ग़ाफ़िल आँख चूक जाती है।",
   "ur": "اے افسوس، نگاہِ شوق کی غفلت! ورنہ یہاں ہر پتھر کا ٹکڑا کوہِ طور کے دل کا لخت (ٹکڑا) تھا۔ اگر چاہت کی آنکھ بے خبر نہ ہوتی، تو دیکھ لیتی کہ ہر سنگ پارہ اس طور کے دل کا ٹکڑا ہے جو تجلی پر پھٹ گیا تھا — جلوہ ہر شے میں ہے، پر غافل آنکھ چوک جاتی ہے۔",
   "words": {
    "en": [
     [
      "ghaflat",
      "heedlessness, negligence"
     ],
     [
      "para-sang",
      "a fragment of stone"
     ],
     [
      "lakht-e-dil",
      "a piece of the heart"
     ],
     [
      "koh-e-tur",
      "Mount Sinai (which shattered at God's light)"
     ]
    ],
    "hi": [
     [
      "ग़फ़लत",
      "बेख़बरी, लापरवाही"
     ],
     [
      "पारा-संग",
      "पत्थर का टुकड़ा"
     ],
     [
      "लख़्त-ए-दिल",
      "दिल का टुकड़ा"
     ],
     [
      "कोह-ए-तूर",
      "कोह-ए-सीना (जो तजल्ली पर फटा)"
     ]
    ],
    "ur": [
     [
      "غفلت",
      "بے خبری، لاپروائی"
     ],
     [
      "پارہ سنگ",
      "پتھر کا ٹکڑا"
     ],
     [
      "لختِ دل",
      "دل کا ٹکڑا"
     ],
     [
      "کوہِ طور",
      "کوہِ سینا (جو تجلی پر پھٹا)"
     ]
    ]
   }
  },
  {
   "en": "The lightning now takes its very lesson in burning from the name of that heart whose pen-name once was 'Patience.' The heart that once called itself Suboor — Endurance — has become so fiery that even the lightning learns agitation from it. A bitter irony.",
   "hi": "बर्क़ (बिजली) अब जिसके नाम से तपिश (जलन) का सबक़ लेती है, वो दिल है जिसका तख़ल्लुस कभी ‘सुबूर’ (सब्र) था। जो दिल कभी ख़ुद को ‘सब्र’ कहता था, अब इतना शोलाबार कि बिजली भी उससे तड़पना सीखती है। एक तल्ख़ तंज़।",
   "ur": "برق (بجلی) اب جس کے نام سے تپش (جلن) کا سبق لیتی ہے، وہ دل ہے جس کا تخلص کبھی ‘صبور’ (صبر) تھا۔ جو دل کبھی خود کو ‘صبر’ کہتا تھا، اب اتنا شعلہ بار کہ بجلی بھی اس سے تڑپنا سیکھتی ہے۔ ایک تلخ طنز۔",
   "words": {
    "en": [
     [
      "dars-e-tapish",
      "the lesson of burning/agitation"
     ],
     [
      "barq",
      "lightning"
     ],
     [
      "takhallus",
      "a poet's pen-name"
     ],
     [
      "suboor",
      "patient, enduring"
     ]
    ],
    "hi": [
     [
      "दर्स-ए-तपिश",
      "जलन/तड़प का सबक़"
     ],
     [
      "बर्क़",
      "बिजली"
     ],
     [
      "तख़ल्लुस",
      "शायर का उपनाम"
     ],
     [
      "सुबूर",
      "सब्र वाला, धैर्यवान"
     ]
    ],
    "ur": [
     [
      "درسِ تپش",
      "جلن/تڑپ کا سبق"
     ],
     [
      "برق",
      "بجلی"
     ],
     [
      "تخلص",
      "شاعر کا قلمی نام"
     ],
     [
      "صبور",
      "صبر والا"
     ]
    ]
   }
  },
  {
   "en": "In every guise Asad burned — he who stirred the whole tumult of waiting — a moth to the flame of the candle of (divine) manifestation. Forever restless in anticipation, Asad burned in form after form, drawn like a moth to the candle of God's self-disclosure.",
   "hi": "हर रंग (रूप) में असद जला — वो जो इंतिज़ार का फ़ित्ना बरपा करता था — शम-ए-ज़ुहूर (ज़ाहिर होने की शमा) की तजल्ली का परवाना था। इंतिज़ार में हरदम बेक़रार असद हर सूरत में जला, उस इलाही जल्वे की शमा का परवाना बनकर।",
   "ur": "ہر رنگ (روپ) میں اسد جلا — وہ جو انتظار کا فتنہ برپا کرتا تھا — شمعِ ظہور (ظاہر ہونے کی شمع) کی تجلی کا پروانہ تھا۔ انتظار میں ہر دم بے قرار اسد ہر صورت میں جلا، اس الٰہی جلوے کی شمع کا پروانہ بن کر۔",
   "words": {
    "en": [
     [
      "fitna-intizar",
      "one who makes a tumult of waiting"
     ],
     [
      "parwana",
      "a moth"
     ],
     [
      "tajalli",
      "manifestation, radiance"
     ],
     [
      "sham-e-zuhur",
      "the candle of (divine) appearance"
     ]
    ],
    "hi": [
     [
      "फ़ित्ना-इन्तिज़ार",
      "इंतिज़ार का फ़ित्ना खड़ा करने वाला"
     ],
     [
      "परवाना",
      "पतंगा"
     ],
     [
      "तजल्ली",
      "जल्वा, तजल्ली"
     ],
     [
      "शम-ए-ज़ुहूर",
      "ज़ुहूर (प्रकटन) की शमा"
     ]
    ],
    "ur": [
     [
      "فتنہ انتظار",
      "انتظار کا فتنہ کھڑا کرنے والا"
     ],
     [
      "پروانہ",
      "پروانہ"
     ],
     [
      "تجلی",
      "جلوہ، تجلی"
     ],
     [
      "شمعِ ظہور",
      "ظہور کی شمع"
     ]
    ]
   }
  },
  {
   "en": "Perhaps it died of seeing your cheek — last night the moon's goblet was brimful of light. The moon, overflowing with radiance as though it had gazed on the beloved's cheek, seemed to spill over and die. A hyperbole on her face outshining the moon.",
   "hi": "शायद तेरे रुख़्सार को देखकर वो मर गया — कल रात माह (चाँद) का पैमाना नूर से लबरेज़ था। चाँद का प्याला रौशनी से इतना भरा (गोया तेरा चेहरा देखकर) कि छलककर मर-सा गया। महबूब के रुख़ के चाँद से बढ़कर होने का मुबालग़ा।",
   "ur": "شاید تیرے رخسار کو دیکھ کر وہ مر گیا — کل رات ماہ (چاند) کا پیمانہ نور سے لبریز تھا۔ چاند کا پیالہ روشنی سے اتنا بھرا (گویا تیرا چہرہ دیکھ کر) کہ چھلک کر مر سا گیا۔ محبوب کے رخ کے چاند سے بڑھ کر ہونے کا مبالغہ۔",
   "words": {
    "en": [
     [
      "rukhsar",
      "the cheek"
     ],
     [
      "paimana",
      "a goblet, a measure"
     ],
     [
      "mah",
      "the moon"
     ],
     [
      "labrez-e-noor",
      "brimming with light"
     ]
    ],
    "hi": [
     [
      "रुख़्सार",
      "गाल, रुख़"
     ],
     [
      "पैमाना",
      "प्याला, पैमाना"
     ],
     [
      "माह",
      "चाँद"
     ],
     [
      "लबरेज़-ए-नूर",
      "नूर से भरा"
     ]
    ],
    "ur": [
     [
      "رخسار",
      "گال، رخ"
     ],
     [
      "پیمانہ",
      "پیالہ، پیمانہ"
     ],
     [
      "ماہ",
      "چاند"
     ],
     [
      "لبریزِ نور",
      "نور سے بھرا"
     ]
    ]
   }
  },
  {
   "en": "Paradise awaits those slain by your sword; the watermark on its blade was the dark outline of the manifestation of the houris' eyelashes. Those cut down by the beloved's sword are awaited in heaven — even the blade's temper-pattern shone like the dark lustre of the houris' lashes, a promise of the reward to come. The closing verse.",
   "hi": "जन्नत तेरी तेग़ (तलवार) के मक़्तूलों की मुंतज़िर है; उस तेग़ का जौहर हूरों की मिज़्गाँ (पलकों) के जल्वे का सवाद (काली आभा) था। तेरी तलवार से क़त्ल होने वाले जन्नत में मतलूब; ब्लेड का जौहर भी हूरों की पलकों की स्याह चमक-सा था — गोया इनाम का वादा। मक़ता।",
   "ur": "جنت تیری تیغ (تلوار) کے مقتولوں کی منتظر ہے؛ اس تیغ کا جوہر حوروں کی مژگاں (پلکوں) کے جلوے کا سواد (کالی آبہ) تھا۔ تیری تلوار سے قتل ہونے والے جنت میں مطلوب؛ بلیڈ کا جوہر بھی حوروں کی پلکوں کی سیاہ چمک سا تھا — گویا انعام کا وعدہ۔ مقطع۔",
   "words": {
    "en": [
     [
      "teg",
      "a sword"
     ],
     [
      "muntazir",
      "awaiting, expectant"
     ],
     [
      "jauhar",
      "the watermark/temper-pattern on a blade"
     ],
     [
      "mizhgan-e-hur",
      "the eyelashes of the houris"
     ]
    ],
    "hi": [
     [
      "तेग़",
      "तलवार"
     ],
     [
      "मुंतज़िर",
      "इंतज़ार करने वाली"
     ],
     [
      "जौहर",
      "तलवार की धार का पानी/नक़्श"
     ],
     [
      "मिज़्गान-ए-हूर",
      "हूरों की पलकें"
     ]
    ],
    "ur": [
     [
      "تیغ",
      "تلوار"
     ],
     [
      "منتظر",
      "انتظار کرنے والی"
     ],
     [
      "جوہر",
      "تلوار کی دھار کا پانی/نقش"
     ],
     [
      "مژگانِ حور",
      "حوروں کی پلکیں"
     ]
    ]
   }
  }
 ],
 "147": [
  {
   "en": "The raindrop's one joy is to be annihilated in the sea; and pain, once it passes beyond all bounds, becomes its own cure. The drop finds its fulfilment by merging into the ocean — self-loss as union — just as grief, pushed past every limit, turns into the remedy for itself. A famous opening.",
   "hi": "क़तरे की ख़ुशी इसी में है कि दरिया में फ़ना हो जाए; और दर्द जब हद से गुज़र जाए तो वही दवा बन जाता है। बूँद समंदर में मिलकर मुकम्मल होती है — फ़ना ही विसाल — और ग़म हर हद पार करके ख़ुद अपना इलाज बन जाता है। एक मशहूर मतला।",
   "ur": "قطرے کی خوشی اسی میں ہے کہ دریا میں فنا ہو جائے؛ اور درد جب حد سے گزر جائے تو وہی دوا بن جاتا ہے۔ بوند سمندر میں مل کر مکمل ہوتی ہے — فنا ہی وصال — اور غم ہر حد پار کر کے خود اپنا علاج بن جاتا ہے۔ ایک مشہور مطلع۔",
   "words": {
    "en": [
     [
      "ishrat-e-qatra",
      "the joy of the raindrop"
     ],
     [
      "fana",
      "annihilation, passing away"
     ],
     [
      "hadd se guzarna",
      "to go beyond all limits"
     ]
    ],
    "hi": [
     [
      "इशरत-ए-क़तरा",
      "बूँद की ख़ुशी"
     ],
     [
      "फ़ना",
      "मिट जाना, नेस्त हो जाना"
     ],
     [
      "हद से गुज़रना",
      "सीमा पार कर जाना"
     ]
    ],
    "ur": [
     [
      "عشرتِ قطرہ",
      "بوند کی خوشی"
     ],
     [
      "فنا",
      "مٹ جانا، نیست ہو جانا"
     ],
     [
      "حد سے گزرنا",
      "حد پار کر جانا"
     ]
    ]
   }
  },
  {
   "en": "With you, in my fate — like the workings of a lettered padlock — it was written: to come apart at the very instant the word is completed. As a letter-lock springs open exactly when the right combination aligns, my destiny with you was to part at the very moment union seemed made.",
   "hi": "तुझ से मेरी क़िस्मत में, क़ुफ़्ल-ए-अबजद (हर्फ़ी ताले) की तरह, यही लिखा था: बात बनते ही जुदा हो जाना। जैसे हर्फ़ी ताला सही तरतीब मिलते ही खुल (अलग हो) जाता है, वैसे ही मिलन की घड़ी आते ही बिछड़ना मेरी तक़दीर थी।",
   "ur": "تجھ سے میری قسمت میں، قفلِ ابجد (حرفی تالے) کی طرح، یہی لکھا تھا: بات بنتے ہی جدا ہو جانا۔ جیسے حرفی تالا صحیح ترتیب ملتے ہی کھل (الگ ہو) جاتا ہے، ویسے ہی ملن کی گھڑی آتے ہی بچھڑنا میری تقدیر تھی۔",
   "words": {
    "en": [
     [
      "qufl-e-abjad",
      "a lettered combination padlock"
     ],
     [
      "bat ke bante hi",
      "the very moment the matter is settled/union forms"
     ]
    ],
    "hi": [
     [
      "क़ुफ़्ल-ए-अबजद",
      "हर्फ़ी तरतीब वाला ताला"
     ],
     [
      "बात के बनते ही",
      "मिलन/बात बनते ही"
     ]
    ],
    "ur": [
     [
      "قفلِ ابجد",
      "حرفی ترتیب والا تالا"
     ],
     [
      "بات کے بنتے ہی",
      "ملن/بات بنتے ہی"
     ]
    ]
   }
  },
  {
   "en": "My heart was wholly spent in the struggle to remedy its own affliction — the untying of this knot wore clean away in the very rubbing. The heart exhausted itself trying to undo its trouble, until the knot's solution was itself erased by the friction of trying.",
   "hi": "दिल चारा-ए-ज़हमत की कश्मकश में पूरा ख़र्च हो गया — इस उक़दे (गिरह) का खुलना घिसने ही में मिट गया। दिल अपनी तकलीफ़ दूर करने की जद्दोजहद में फ़ना हो गया; गिरह सुलझाने की रगड़ में हल ही घिस गया।",
   "ur": "دل چارۂ زحمت کی کشمکش میں پورا خرچ ہو گیا — اس عقدے (گرہ) کا کھلنا گھسنے ہی میں مٹ گیا۔ دل اپنی تکلیف دور کرنے کی جدوجہد میں فنا ہو گیا؛ گرہ سلجھانے کی رگڑ میں حل ہی گھس گیا۔",
   "words": {
    "en": [
     [
      "kashmakash",
      "struggle, tussle"
     ],
     [
      "chara-e-zahmat",
      "the remedy of affliction"
     ],
     [
      "uqda",
      "a knot, a difficulty"
     ],
     [
      "va hona",
      "to open, to be undone"
     ]
    ],
    "hi": [
     [
      "कश्मकश",
      "जद्दोजहद, खींचातानी"
     ],
     [
      "चारा-ए-ज़हमत",
      "तकलीफ़ का इलाज"
     ],
     [
      "उक़दा",
      "गिरह, उलझन"
     ],
     [
      "वा होना",
      "खुलना, सुलझना"
     ]
    ],
    "ur": [
     [
      "کشمکش",
      "جدوجہد، کھینچا تانی"
     ],
     [
      "چارۂ زحمت",
      "تکلیف کا علاج"
     ],
     [
      "عقدہ",
      "گرہ، الجھن"
     ],
     [
      "وا ہونا",
      "کھلنا، سلجھنا"
     ]
    ]
   }
  },
  {
   "en": "Now I am deprived even of her cruelty — God, oh God — to have become so complete an enemy of the people of faithfulness! Even her tyranny has been taken from him; to be shown such extreme hostility, precisely for being faithful, astonishes him.",
   "hi": "अब तो जफ़ा (सितम) से भी महरूम हूँ — अल्लाह अल्लाह — कि अहल-ए-वफ़ा का इतना बड़ा दुश्मन हो जाना! उसका ज़ुल्म तक छिन गया; वफ़ादारों से इस क़दर अदावत — हैरत की बात है।",
   "ur": "اب تو جفا (ستم) سے بھی محروم ہوں — اللہ اللہ — کہ اہلِ وفا کا اتنا بڑا دشمن ہو جانا! اس کا ظلم تک چھن گیا؛ وفاداروں سے اس قدر عداوت — حیرت کی بات ہے۔",
   "words": {
    "en": [
     [
      "jafa",
      "cruelty, tyranny"
     ],
     [
      "mahrum",
      "deprived"
     ],
     [
      "arbab-e-vafa",
      "the people of faithfulness"
     ]
    ],
    "hi": [
     [
      "जफ़ा",
      "सितम, बेवफ़ाई"
     ],
     [
      "महरूम",
      "वंचित"
     ],
     [
      "अरबाब-ए-वफ़ा",
      "वफ़ादार लोग"
     ]
    ],
    "ur": [
     [
      "جفا",
      "ستم، بے وفائی"
     ],
     [
      "محروم",
      "محروم"
     ],
     [
      "اربابِ وفا",
      "وفادار لوگ"
     ]
    ]
   }
  },
  {
   "en": "Through sheer weakness my weeping turned into cold sighs — and so I came to believe that water can truly become air. His tears, from feebleness, evaporated into cold breaths: living proof that water turns to vapour.",
   "hi": "ज़ोफ़ (कमज़ोरी) से मेरा रोना ठंडी आहों में बदल गया — तब यक़ीन आया कि पानी हवा बन सकता है। कमज़ोरी से आँसू सर्द साँसों में तब्दील हो गए; यही सबूत कि पानी भाप बन जाता है।",
   "ur": "ضعف (کمزوری) سے میرا رونا ٹھنڈی آہوں میں بدل گیا — تب یقین آیا کہ پانی ہوا بن سکتا ہے۔ کمزوری سے آنسو سرد سانسوں میں تبدیل ہو گئے؛ یہی ثبوت کہ پانی بھاپ بن جاتا ہے۔",
   "words": {
    "en": [
     [
      "zof",
      "weakness"
     ],
     [
      "girya",
      "weeping"
     ],
     [
      "mubaddal",
      "changed, transformed"
     ],
     [
      "dam-e-sard",
      "a cold sigh"
     ],
     [
      "bavar",
      "belief, conviction"
     ]
    ],
    "hi": [
     [
      "ज़ोफ़",
      "कमज़ोरी"
     ],
     [
      "गिर्या",
      "रोना"
     ],
     [
      "मुबद्दल",
      "बदला हुआ"
     ],
     [
      "दम-ए-सर्द",
      "ठंडी आह"
     ],
     [
      "बावर",
      "यक़ीन"
     ]
    ],
    "ur": [
     [
      "ضعف",
      "کمزوری"
     ],
     [
      "گریہ",
      "رونا"
     ],
     [
      "مبدل",
      "بدلا ہوا"
     ],
     [
      "دمِ سرد",
      "ٹھنڈی آہ"
     ],
     [
      "باور",
      "یقین"
     ]
    ]
   }
  },
  {
   "en": "The fading from my heart of the thought of your henna-stained finger has become like the nail being torn away from the flesh. Even the loss of the memory of her henna-ed finger is as agonising as a fingernail ripped from the flesh.",
   "hi": "तेरी हिनाई उँगली का ख़याल दिल से मिट जाना — गोश्त से नाख़ुन के जुदा होने जैसा हो गया। उसकी मेहँदी-रची उँगली की याद का मिटना भी वैसा ही दर्दनाक, जैसे माँस से नाख़ुन उखड़ना।",
   "ur": "تیری حنائی انگلی کا خیال دل سے مٹ جانا — گوشت سے ناخن کے جدا ہونے جیسا ہو گیا۔ اس کی مہندی رچی انگلی کی یاد کا مٹنا بھی ویسا ہی درد ناک، جیسے ماس سے ناخن اکھڑنا۔",
   "words": {
    "en": [
     [
      "angusht-e-hinai",
      "the henna-stained finger"
     ],
     [
      "gosht",
      "flesh"
     ],
     [
      "nakhun",
      "a fingernail"
     ]
    ],
    "hi": [
     [
      "अंगुश्त-ए-हिनाई",
      "मेहँदी लगी उँगली"
     ],
     [
      "गोश्त",
      "माँस"
     ],
     [
      "नाख़ुन",
      "नाख़ून"
     ]
    ],
    "ur": [
     [
      "انگشتِ حنائی",
      "مہندی لگی انگلی"
     ],
     [
      "گوشت",
      "ماس"
     ],
     [
      "ناخن",
      "ناخن"
     ]
    ]
   }
  },
  {
   "en": "For me, to weep and weep in the grief of separation until I am annihilated is like the spring cloud clearing once it has rained. His dissolving away in tears of separation is, to him, as natural and cleansing as the rain-cloud that lightens and opens after it pours.",
   "hi": "मेरे लिए हिज्र के ग़म में रो-रोकर फ़ना हो जाना — बहार के बादल का बरस कर खुल (छँट) जाना है। जुदाई के आँसुओं में घुल जाना उन्हें वैसा ही लगता है जैसे बरसने के बाद बहारी बादल का हल्का होकर छँट जाना।",
   "ur": "میرے لیے ہجر کے غم میں رو رو کر فنا ہو جانا — بہار کے بادل کا برس کر کھل (چھٹ) جانا ہے۔ جدائی کے آنسوؤں میں گھل جانا انہیں ویسا ہی لگتا ہے جیسے برسنے کے بعد بہاری بادل کا ہلکا ہو کر چھٹ جانا۔",
   "words": {
    "en": [
     [
      "abr-e-bahari",
      "the cloud of spring"
     ],
     [
      "khulna",
      "to clear, to open up"
     ],
     [
      "gham-e-furqat",
      "the grief of separation"
     ]
    ],
    "hi": [
     [
      "अब्र-ए-बहारी",
      "बहार का बादल"
     ],
     [
      "खुलना",
      "छँटना, खिल जाना"
     ],
     [
      "ग़म-ए-फ़ुर्क़त",
      "जुदाई का ग़म"
     ]
    ],
    "ur": [
     [
      "ابرِ بہاری",
      "بہار کا بادل"
     ],
     [
      "کھلنا",
      "چھٹنا، کھل جانا"
     ],
     [
      "غمِ فرقت",
      "جدائی کا غم"
     ]
    ]
   }
  },
  {
   "en": "If the rose's fragrance had no craving for your lane, why would it turn into the dust on the path of the roaming morning breeze? That the scent flings itself as dust after the wandering breeze proves it secretly longs to be carried to your street.",
   "hi": "अगर गुल की ख़ुशबू को तेरे कूचे की हवस न होती, तो वो सबा (सहर की हवा) के जौलान (फिरने) की राह की गर्द क्यों बनती? ख़ुशबू का हवा के पीछे धूल बनकर उड़ना यही बताता है कि उसे तेरी गली तक पहुँचने की चाह है।",
   "ur": "اگر گل کی خوشبو کو تیرے کوچے کی ہوس نہ ہوتی، تو وہ صبا (سحر کی ہوا) کے جولان (پھرنے) کی راہ کی گرد کیوں بنتی؟ خوشبو کا ہوا کے پیچھے دھول بن کر اڑنا یہی بتاتا ہے کہ اسے تیری گلی تک پہنچنے کی چاہ ہے۔",
   "words": {
    "en": [
     [
      "nikhat-e-gul",
      "the rose's fragrance"
     ],
     [
      "havas",
      "craving, longing"
     ],
     [
      "gard-e-rah",
      "the dust of the road"
     ],
     [
      "jaulan-e-saba",
      "the roaming of the morning breeze"
     ]
    ],
    "hi": [
     [
      "निकहत-ए-गुल",
      "फूल की ख़ुशबू"
     ],
     [
      "हवस",
      "चाह, लालसा"
     ],
     [
      "गर्द-ए-रह",
      "रास्ते की धूल"
     ],
     [
      "जौलान-ए-सबा",
      "सबा का फिरना"
     ]
    ],
    "ur": [
     [
      "نکہتِ گل",
      "پھول کی خوشبو"
     ],
     [
      "ہوس",
      "چاہ، للک"
     ],
     [
      "گردِ راہ",
      "راستے کی دھول"
     ],
     [
      "جولانِ صبا",
      "صبا کا پھرنا"
     ]
    ]
   }
  },
  {
   "en": "The splendour of the rose bestows the relish of spectacle, Ghalib; the eye should keep itself open to every colour and condition. Beauty is forever granting the joy of seeing, so the eye's duty is to stay receptive in every hue and guise.",
   "hi": "गुल का जल्वा तमाशे का ज़ौक़ बख़्शता है, ग़ालिब; चश्म (आँख) को हर रंग में वा (खुला) रहना चाहिए। हुस्न लगातार देखने का लुत्फ़ देता है, सो आँख का काम है हर रंग-ओ-हाल में खुली, क़बूल करने वाली रहना।",
   "ur": "گل کا جلوہ تماشے کا ذوق بخشتا ہے، غالب؛ چشم (آنکھ) کو ہر رنگ میں وا (کھلا) رہنا چاہیے۔ حسن مسلسل دیکھنے کا لطف دیتا ہے، سو آنکھ کا کام ہے ہر رنگ و حال میں کھلی، قبول کرنے والی رہنا۔",
   "words": {
    "en": [
     [
      "jalva-e-gul",
      "the splendour of the rose"
     ],
     [
      "zauq-e-tamasha",
      "the relish of spectacle"
     ],
     [
      "chashm",
      "the eye"
     ],
     [
      "va hona",
      "to be open"
     ]
    ],
    "hi": [
     [
      "जल्वा-ए-गुल",
      "फूल की तजल्ली"
     ],
     [
      "ज़ौक़-ए-तमाशा",
      "देखने का चाव"
     ],
     [
      "चश्म",
      "आँख"
     ],
     [
      "वा होना",
      "खुला रहना"
     ]
    ],
    "ur": [
     [
      "جلوۂ گل",
      "پھول کی تجلی"
     ],
     [
      "ذوقِ تماشا",
      "دیکھنے کا چاؤ"
     ],
     [
      "چشم",
      "آنکھ"
     ],
     [
      "وا ہونا",
      "کھلا رہنا"
     ]
    ]
   }
  },
  {
   "en": "So that the miracle of the polisher's breath may be revealed to you, look how, in the rains, the steel mirror turns green. Watch the old steel mirror tarnish green in the monsoon damp, and you will grasp the wondrous power the atmosphere has to transform a thing.",
   "hi": "ताकि तुझ पर हवा-ए-सैक़ल (सैक़ली की हवा/असर) का एजाज़ खुले, देख कि बरसात में सब्ज़ आईने का क्या हाल होता है। पुराने फ़ौलादी आईने को बरसात की नमी में हरा पड़ते देख — तभी समझेगा कि हवा में चीज़ों को बदल देने का कैसा करिश्मा है।",
   "ur": "تاکہ تجھ پر ہوائے صیقل (صیقلی کی ہوا/اثر) کا اعجاز کھلے، دیکھ کہ برسات میں سبز آئینے کا کیا حال ہوتا ہے۔ پرانے فولادی آئینے کو برسات کی نمی میں ہرا پڑتے دیکھ — تبھی سمجھے گا کہ ہوا میں چیزوں کو بدل دینے کا کیسا کرشمہ ہے۔",
   "words": {
    "en": [
     [
      "ejaz",
      "a miracle, a marvel"
     ],
     [
      "hava-e-saiqal",
      "the air/effect of polishing"
     ],
     [
      "sabz aaina",
      "the green (tarnished) mirror"
     ]
    ],
    "hi": [
     [
      "एजाज़",
      "चमत्कार, करिश्मा"
     ],
     [
      "हवा-ए-सैक़ल",
      "सैक़ल (पॉलिश) की हवा/असर"
     ],
     [
      "सब्ज़ आईना",
      "हरा पड़ा (ज़ंग-आलूद) आईना"
     ]
    ],
    "ur": [
     [
      "اعجاز",
      "معجزہ، کرشمہ"
     ],
     [
      "ہوائے صیقل",
      "صیقل (پالش) کی ہوا/اثر"
     ],
     [
      "سبز آئینہ",
      "ہرا پڑا (زنگ آلود) آئینہ"
     ]
    ]
   }
  }
 ],
 "149": [
  {
   "en": "Love is not without hope of taking effect; to lay down one's life in love is not barren like the willow tree. Love does bear fruit, and self-sacrifice in it is not fruitless the way the willow, proverbially, gives no fruit. The opening verse.",
   "hi": "इश्क़ अपने असर से नाउम्मीद नहीं; इश्क़ में जान देना बेद (विलो) के पेड़ की तरह बे-फल नहीं। इश्क़ का असर ज़रूर होता है, और उसमें जान-निसारी बेकार नहीं — बेद की तरह, जो फल नहीं देता। मतला।",
   "ur": "عشق اپنے اثر سے ناامید نہیں؛ عشق میں جان دینا بید (ولو) کے پیڑ کی طرح بے پھل نہیں۔ عشق کا اثر ضرور ہوتا ہے، اور اس میں جان نثاری بے کار نہیں — بید کی طرح، جو پھل نہیں دیتا۔ مطلع۔",
   "words": {
    "en": [
     [
      "tasir",
      "effect, efficacy"
     ],
     [
      "naumed",
      "hopeless, despairing"
     ],
     [
      "jaan-sipari",
      "laying down one's life"
     ],
     [
      "shajar-e-bed",
      "the willow tree (proverbially fruitless)"
     ]
    ],
    "hi": [
     [
      "तासीर",
      "असर, प्रभाव"
     ],
     [
      "नौमेद",
      "नाउम्मीद"
     ],
     [
      "जाँ-सिपारी",
      "जान न्योछावर करना"
     ],
     [
      "शजर-ए-बेद",
      "बेद/विलो का पेड़ (बे-फल)"
     ]
    ],
    "ur": [
     [
      "تاثیر",
      "اثر، تاثیر"
     ],
     [
      "نومید",
      "ناامید"
     ],
     [
      "جاں سپاری",
      "جان نثار کرنا"
     ],
     [
      "شجرِ بید",
      "بید/ولو کا پیڑ (بے پھل)"
     ]
    ]
   }
  },
  {
   "en": "Kingship has only passed from hand to hand down the ages; the wine-cup in my grasp is not Jamshed's legendary seal of power. Dominion is a thing endlessly handed on; the real cup of wine before me is a present delight, not the fabled, vanished ring of Jamshed.",
   "hi": "सल्तनत तो दस्त-ब-दस्त (हाथों-हाथ) चलती आई है; हाथ का जाम-ए-मय जमशेद की (अफ़सानवी) अँगूठी नहीं। बादशाहत बस एक हाथ से दूसरे में जाती रही; सामने का असली प्याला किसी गुज़री हुई शान-ओ-शौकत से बेहतर है।",
   "ur": "سلطنت تو دست بہ دست (ہاتھوں ہاتھ) چلتی آئی ہے؛ ہاتھ کا جامِ مے جمشید کی (افسانوی) انگوٹھی نہیں۔ بادشاہت بس ایک ہاتھ سے دوسرے میں جاتی رہی؛ سامنے کا اصلی پیالہ کسی گزری ہوئی شان و شوکت سے بہتر ہے۔",
   "words": {
    "en": [
     [
      "dast-ba-dast",
      "from hand to hand"
     ],
     [
      "jam-e-mai",
      "the cup of wine"
     ],
     [
      "khatam-e-jamshed",
      "Jamshed's seal-ring (symbol of dominion)"
     ]
    ],
    "hi": [
     [
      "दस्त-ब-दस्त",
      "हाथों-हाथ"
     ],
     [
      "जाम-ए-मय",
      "शराब का प्याला"
     ],
     [
      "ख़ातम-ए-जमशेद",
      "जमशेद की अँगूठी (सल्तनत का प्रतीक)"
     ]
    ],
    "ur": [
     [
      "دست بہ دست",
      "ہاتھوں ہاتھ"
     ],
     [
      "جامِ مے",
      "شراب کا پیالہ"
     ],
     [
      "خاتمِ جمشید",
      "جمشید کی انگوٹھی (سلطنت کی علامت)"
     ]
    ]
   }
  },
  {
   "en": "Your effulgence is the very stuff of existence; not a single mote is seen without the beam of the sun. The beloved's (or the divine) radiance is what constitutes all being — just as no dust-speck shows without a sunbeam, nothing exists without that manifestation.",
   "hi": "तेरी तजल्ली ही वजूद का सामान है; कोई ज़र्रा ख़ुर्शीद की किरन के बग़ैर (नज़र) नहीं आता। महबूब (या ख़ुदा) की तजल्ली ही सारी हस्ती की बुनियाद है — जैसे धूप की किरन बिना ज़र्रा नहीं दिखता, वैसे उस जल्वे बिना कुछ नहीं।",
   "ur": "تیری تجلی ہی وجود کا سامان ہے؛ کوئی ذرہ خورشید کی کرن کے بغیر (نظر) نہیں آتا۔ محبوب (یا خدا) کی تجلی ہی ساری ہستی کی بنیاد ہے — جیسے دھوپ کی کرن بنا ذرہ نہیں دکھتا، ویسے اس جلوے بنا کچھ نہیں۔",
   "words": {
    "en": [
     [
      "tajalli",
      "effulgence, divine manifestation"
     ],
     [
      "saman-e-vujud",
      "the material of existence"
     ],
     [
      "partav-e-khurshed",
      "the beam of the sun"
     ]
    ],
    "hi": [
     [
      "तजल्ली",
      "जलवा, इलाही तजल्ली"
     ],
     [
      "सामान-ए-वजूद",
      "वजूद का सामान"
     ],
     [
      "परतव-ए-ख़ुर्शेद",
      "सूरज की किरन"
     ]
    ],
    "ur": [
     [
      "تجلی",
      "جلوہ، الٰہی تجلی"
     ],
     [
      "سامانِ وجود",
      "وجود کا سامان"
     ],
     [
      "پرتوِ خورشید",
      "سورج کی کرن"
     ]
    ]
   }
  },
  {
   "en": "Only lest the beloved's secret be disgraced do I hold back — otherwise there is nothing hard, no mystery, in dying. He would die in an instant; the one thing that stays him is the fear that his death might expose her secret.",
   "hi": "बस इस डर से कि माशूक़ का राज़ रुस्वा न हो जाए — वरना मर जाने में कोई भेद (मुश्किल) नहीं। वो फ़ौरन जान दे दें; रोकती है तो सिर्फ़ ये फ़िक्र कि उनकी मौत महबूब का भेद न खोल दे।",
   "ur": "بس اس ڈر سے کہ معشوق کا راز رسوا نہ ہو جائے — ورنہ مر جانے میں کوئی بھید (مشکل) نہیں۔ وہ فوراً جان دے دیں؛ روکتی ہے تو صرف یہ فکر کہ ان کی موت محبوب کا بھید نہ کھول دے۔",
   "words": {
    "en": [
     [
      "raz-e-mashuq",
      "the beloved's secret"
     ],
     [
      "rusva",
      "disgraced, exposed"
     ],
     [
      "bhed",
      "a mystery, a difficulty"
     ]
    ],
    "hi": [
     [
      "राज़-ए-माशूक़",
      "महबूब का राज़"
     ],
     [
      "रुस्वा",
      "बदनाम, ज़ाहिर"
     ],
     [
      "भेद",
      "रहस्य, मुश्किल"
     ]
    ],
    "ur": [
     [
      "رازِ معشوق",
      "محبوب کا راز"
     ],
     [
      "رسوا",
      "بدنام، ظاہر"
     ],
     [
      "بھید",
      "راز، مشکل"
     ]
    ]
   }
  },
  {
   "en": "My fear is of the wheeling-away of the colour of joy — not the grief of being deprived for ever. What he dreads is the transience of pleasure, the way happiness revolves and passes, rather than the sorrow of never having it at all.",
   "hi": "मुझे तो तरब (ख़ुशी) के रंग की गर्दिश (बदल जाने) का डर है; जावेद (हमेशा की) महरूमी का ग़म नहीं। डर इस बात का कि ख़ुशी पल में फिर जाती है — न कि इस का कि वो कभी मिली ही नहीं।",
   "ur": "مجھے تو طرب (خوشی) کے رنگ کی گردش (بدل جانے) کا ڈر ہے؛ جاوید (ہمیشہ کی) محرومی کا غم نہیں۔ ڈر اس بات کا کہ خوشی پل میں پھر جاتی ہے — نہ کہ اس کا کہ وہ کبھی ملی ہی نہیں۔",
   "words": {
    "en": [
     [
      "gardish",
      "turning, revolving (of fortune)"
     ],
     [
      "rang-e-tarab",
      "the colour of joy"
     ],
     [
      "mahrumi-e-javed",
      "eternal deprivation"
     ]
    ],
    "hi": [
     [
      "गर्दिश",
      "फिरना, चक्र (क़िस्मत का)"
     ],
     [
      "रंग-ए-तरब",
      "ख़ुशी का रंग"
     ],
     [
      "महरूमी-ए-जावेद",
      "हमेशा की महरूमी"
     ]
    ],
    "ur": [
     [
      "گردش",
      "پھرنا، چکر (قسمت کا)"
     ],
     [
      "رنگِ طرب",
      "خوشی کا رنگ"
     ],
     [
      "محرومیِ جاوید",
      "ہمیشہ کی محرومی"
     ]
    ]
   }
  },
  {
   "en": "They say people live on hope — but I don't even have the hope of living. A famous verse: where others survive on expectation, he lacks even the expectation of life itself.",
   "hi": "कहते हैं कि लोग उम्मीद पर जीते हैं — पर मुझे तो जीने की भी उम्मीद नहीं। एक मशहूर शेर: जहाँ और लोग आस के सहारे जीते हैं, वहाँ उन्हें ज़िंदा रहने की आस तक नहीं।",
   "ur": "کہتے ہیں کہ لوگ امید پر جیتے ہیں — پر مجھے تو جینے کی بھی امید نہیں۔ ایک مشہور شعر: جہاں اور لوگ آس کے سہارے جیتے ہیں، وہاں انہیں زندہ رہنے کی آس تک نہیں۔",
   "words": {
    "en": [
     [
      "ummeed",
      "hope, expectation"
     ]
    ],
    "hi": [
     [
      "उम्मेद",
      "आशा, उम्मीद"
     ]
    ],
    "ur": [
     [
      "امید",
      "آس، امید"
     ]
    ]
   }
  },
  {
   "en": "Do not suppose wine-drinking to be fruitless — wine, Ghalib, is not some insipid willow-water. Drinking is not without worth; wine is no bland, worthless distillation of willow. The closing verse.",
   "hi": "मय-कशी को बे-हासिल मत समझ — बादा (शराब), ग़ालिब, अरक़-ए-बेद (बेद का फीका अर्क़) नहीं है। पीना बेकार नहीं; शराब कोई मामूली, फीका बेद का अर्क़ नहीं। मक़ता।",
   "ur": "مے کشی کو بے حاصل مت سمجھ — بادہ (شراب)، غالب، عرقِ بید (بید کا پھیکا عرق) نہیں ہے۔ پینا بے کار نہیں؛ شراب کوئی معمولی، پھیکا بید کا عرق نہیں۔ مقطع۔",
   "words": {
    "en": [
     [
      "mai-kashi",
      "wine-drinking"
     ],
     [
      "be-hasil",
      "fruitless, profitless"
     ],
     [
      "bada",
      "wine"
     ],
     [
      "araq-e-bed",
      "willow distillate (insipid, worthless)"
     ]
    ],
    "hi": [
     [
      "मय-कशी",
      "शराब-नोशी"
     ],
     [
      "बे-हासिल",
      "बेकार, निष्फल"
     ],
     [
      "बादा",
      "शराब"
     ],
     [
      "अरक़-ए-बेद",
      "बेद का अर्क़ (फीका, बेकार)"
     ]
    ],
    "ur": [
     [
      "مے کشی",
      "شراب نوشی"
     ],
     [
      "بے حاصل",
      "بے کار، بے فائدہ"
     ],
     [
      "بادہ",
      "شراب"
     ],
     [
      "عرقِ بید",
      "بید کا عرق (پھیکا، بے کار)"
     ]
    ]
   }
  }
 ],
 "153": [
  {
   "en": "Out of sheer madness there isn't even an infidel's thread left on my shoulder — meaning, in the collar of my shirt there isn't a single thread at all. His frenzy has torn his garment to shreds; not a thread remains, let alone the sacred cord.",
   "hi": "दीवानगी के मारे कंधे पर ज़ुन्नार तक नहीं — या'नी मेरे गिरेबान में एक धागा भी बाक़ी नहीं। जुनून ने कपड़े तार-तार कर दिए; ज़ुन्नार तो दूर, एक तार तक नहीं बचा।",
   "ur": "دیوانگی کے مارے کندھے پر زنار تک نہیں — یعنی میرے گریبان میں ایک دھاگا بھی باقی نہیں۔ جنون نے کپڑے تار تار کر دیے؛ زنار تو دور، ایک تار تک نہیں بچا۔",
   "words": {
    "en": [
     [
      "divangi",
      "madness, frenzy"
     ],
     [
      "dosh",
      "the shoulder"
     ],
     [
      "zunnar",
      "the sacred thread worn by non-Muslims"
     ],
     [
      "jeb",
      "the collar/opening of the shirt"
     ]
    ],
    "hi": [
     [
      "दीवानगी",
      "पागलपन, जुनून"
     ],
     [
      "दोश",
      "कंधा"
     ],
     [
      "ज़ुन्नार",
      "ग़ैर-मुस्लिमों का जनेऊ/धागा"
     ],
     [
      "जेब",
      "गिरेबान, कुर्ते का गला"
     ]
    ],
    "ur": [
     [
      "دیوانگی",
      "پاگل پن، جنون"
     ],
     [
      "دوش",
      "کندھا"
     ],
     [
      "زنار",
      "غیر مسلموں کا مقدس دھاگا"
     ],
     [
      "جیب",
      "گریبان، کرتے کا گلا"
     ]
    ]
   }
  },
  {
   "en": "I have already offered up my heart to the longing to behold her — and then found I don't even have the strength left to behold. He sacrificed the heart for the wish to see her, only to discover the power of sight itself is gone.",
   "hi": "दिल को तो मैं दीदार की हसरत पर क़ुर्बान कर चुका — और देखा तो मुझ में दीदार की ताक़त ही नहीं। देखने की आरज़ू में दिल वार दिया, और अब देखने का दम ही बाक़ी न रहा।",
   "ur": "دل کو تو میں دیدار کی حسرت پر قربان کر چکا — اور دیکھا تو مجھ میں دیدار کی طاقت ہی نہیں۔ دیکھنے کی آرزو میں دل وار دیا، اور اب دیکھنے کا دم ہی باقی نہ رہا۔",
   "words": {
    "en": [
     [
      "niyaz",
      "an offering, a devotion"
     ],
     [
      "hasrat-e-didar",
      "the longing to behold"
     ],
     [
      "taqat-e-didar",
      "the strength to behold"
     ]
    ],
    "hi": [
     [
      "नियाज़",
      "भेंट, समर्पण"
     ],
     [
      "हसरत-ए-दीदार",
      "देखने की आरज़ू"
     ],
     [
      "ताक़त-ए-दीदार",
      "देखने की ताक़त"
     ]
    ],
    "ur": [
     [
      "نیاز",
      "بھینٹ، نذر"
     ],
     [
      "حسرتِ دیدار",
      "دیکھنے کی آرزو"
     ],
     [
      "طاقتِ دیدار",
      "دیکھنے کی طاقت"
     ]
    ]
   }
  },
  {
   "en": "If meeting you is not easy, that at least is bearable; the real hardship is that it isn't even merely difficult. Her union is not just hard — it is flatly impossible, and that is worse than any difficulty.",
   "hi": "तेरा मिलना अगर आसान नहीं, तो भी ग़नीमत है; असल मुश्किल तो यही है कि वो दुश्वार भी नहीं (यानी नामुमकिन है)। मिलना महज़ कठिन होता तो सहा जाता; यहाँ तो वो मुहाल है, और यही सबसे बड़ी तकलीफ़ है।",
   "ur": "تیرا ملنا اگر آسان نہیں، تو بھی غنیمت ہے؛ اصل مشکل تو یہی ہے کہ وہ دشوار بھی نہیں (یعنی ناممکن ہے)۔ ملنا محض کٹھن ہوتا تو سہا جاتا؛ یہاں تو وہ محال ہے، اور یہی سب سے بڑی تکلیف ہے۔",
   "words": {
    "en": [
     [
      "sahl",
      "easy, light"
     ],
     [
      "dushvar",
      "difficult, hard"
     ]
    ],
    "hi": [
     [
      "सहल",
      "आसान, हल्का"
     ],
     [
      "दुश्वार",
      "कठिन, मुश्किल"
     ]
    ],
    "ur": [
     [
      "سہل",
      "آسان، ہلکا"
     ],
     [
      "دشوار",
      "کٹھن، مشکل"
     ]
    ]
   }
  },
  {
   "en": "Life cannot be passed without love — and yet here I don't even have strength enough to match the pleasure of its torment. He cannot live loveless, but is too drained now even to savour the sweet pain love brings.",
   "hi": "इश्क़ के बग़ैर उम्र कट नहीं सकती — और यहाँ इतनी ताक़त भी नहीं कि उसके आज़ार (तकलीफ़) की लज़्ज़त जितनी हो। बे-इश्क़ जिया नहीं जाता, पर अब इतने निढाल कि इश्क़ के मीठे दर्द का मज़ा उठाने का भी दम नहीं।",
   "ur": "عشق کے بغیر عمر کٹ نہیں سکتی — اور یہاں اتنی طاقت بھی نہیں کہ اس کے آزار (تکلیف) کی لذت جتنی ہو۔ بے عشق جیا نہیں جاتا، پر اب اتنے نڈھال کہ عشق کے میٹھے درد کا مزا اٹھانے کا بھی دم نہیں۔",
   "words": {
    "en": [
     [
      "lazzat-e-azar",
      "the pleasure of torment/pain"
     ]
    ],
    "hi": [
     [
      "लज़्ज़त-ए-आज़ार",
      "तकलीफ़ का मज़ा"
     ]
    ],
    "ur": [
     [
      "لذتِ آزار",
      "تکلیف کا مزا"
     ]
    ]
   }
  },
  {
   "en": "Because of my frenzy my own head is a burden on my shoulders — but, O God, in this wilderness there isn't even a wall to dash it against. Madness makes his head a torment he longs to break, yet the desert offers nothing to strike it on.",
   "hi": "शोरीदगी के मारे मेरा सर कंधे पर बोझ बना है (उसे फोड़ देना चाहता हूँ) — पर ऐ ख़ुदा, इस सहरा में तो कोई दीवार भी नहीं। जुनून सर को अज़ाब बना देता है, और वीराने में उसे मारने को दीवार तक नहीं।",
   "ur": "شوریدگی کے مارے میرا سر کندھے پر بوجھ بنا ہے (اسے پھوڑ دینا چاہتا ہوں) — پر اے خدا، اس صحرا میں تو کوئی دیوار بھی نہیں۔ جنون سر کو عذاب بنا دیتا ہے، اور ویرانے میں اسے مارنے کو دیوار تک نہیں۔",
   "words": {
    "en": [
     [
      "shoridagi",
      "frenzy, distraction"
     ],
     [
      "vabal-e-dosh",
      "a burden on the shoulder"
     ],
     [
      "sahra",
      "a desert, a wilderness"
     ]
    ],
    "hi": [
     [
      "शोरीदगी",
      "जुनून, बेचैनी"
     ],
     [
      "वबाल-ए-दोश",
      "कंधे का बोझ"
     ],
     [
      "सहरा",
      "वीराना, रेगिस्तान"
     ]
    ],
    "ur": [
     [
      "شوریدگی",
      "جنون، بے چینی"
     ],
     [
      "وبالِ دوش",
      "کندھے کا بوجھ"
     ],
     [
      "صحرا",
      "ویرانہ، ریگستان"
     ]
    ]
   }
  },
  {
   "en": "Set the capacity for enmity toward rivals aside — here, from sheer weakness, there isn't even any desire for the beloved left in my heart. He is so spent that longing for her, let alone hating rivals, has drained away.",
   "hi": "अग़्यार से दुश्मनी की गुंजाइश तो एक तरफ़ — यहाँ तो ज़ोफ़ के मारे दिल में यार की हवस (चाहत) तक नहीं। इतने निढाल कि रक़ीबों से बैर तो दूर, महबूब की आरज़ू भी बाक़ी नहीं।",
   "ur": "اغیار سے دشمنی کی گنجائش تو ایک طرف — یہاں تو ضعف کے مارے دل میں یار کی ہوس (چاہت) تک نہیں۔ اتنے نڈھال کہ رقیبوں سے بیر تو دور، محبوب کی آرزو بھی باقی نہیں۔",
   "words": {
    "en": [
     [
      "gunjaish",
      "room, capacity"
     ],
     [
      "adavat",
      "enmity, hostility"
     ],
     [
      "zof",
      "weakness"
     ],
     [
      "havas-e-yar",
      "desire for the beloved"
     ]
    ],
    "hi": [
     [
      "गुंजाइश",
      "जगह, समाई"
     ],
     [
      "अदावत",
      "दुश्मनी"
     ],
     [
      "ज़ोफ़",
      "कमज़ोरी"
     ],
     [
      "हवस-ए-यार",
      "महबूब की चाहत"
     ]
    ],
    "ur": [
     [
      "گنجائش",
      "جگہ، سمائی"
     ],
     [
      "عداوت",
      "دشمنی"
     ],
     [
      "ضعف",
      "کمزوری"
     ],
     [
      "ہوسِ یار",
      "محبوب کی چاہت"
     ]
    ]
   }
  },
  {
   "en": "Fear my piteous wailings — acknowledge my God through them; after all, this is no mere song of a caged bird. His laments are so piercing they ought to make even the cruel own that God exists — far more than a captive bird's chirping.",
   "hi": "मेरे ज़ार नालों से डर, मेरे ख़ुदा को मान — आख़िर ये किसी क़ैदी परिंदे की महज़ चहक नहीं है। उनकी फ़रियाद इतनी असरदार कि संगदिल को भी ख़ुदा का इक़रार करा दे; ये गिरफ़्तार मुर्ग़ की साधारण आवाज़ नहीं।",
   "ur": "میرے زار نالوں سے ڈر، میرے خدا کو مان — آخر یہ کسی قیدی پرندے کی محض چہک نہیں ہے۔ ان کی فریاد اتنی اثر دار کہ سنگ دل کو بھی خدا کا اقرار کرا دے؛ یہ گرفتار مرغ کی سادہ آواز نہیں۔",
   "words": {
    "en": [
     [
      "nala-ha-e-zar",
      "piteous laments"
     ],
     [
      "nava-e-murgh-e-giraftar",
      "the song of a caged bird"
     ]
    ],
    "hi": [
     [
      "नाला-हा-ए-ज़ार",
      "दर्द भरी फ़रियादें"
     ],
     [
      "नवा-ए-मुर्ग़-ए-गिरफ़्तार",
      "क़ैदी परिंदे की आवाज़"
     ]
    ],
    "ur": [
     [
      "نالہ ہائے زار",
      "درد بھری فریادیں"
     ],
     [
      "نوائے مرغِ گرفتار",
      "قیدی پرندے کی آواز"
     ]
    ]
   }
  },
  {
   "en": "In my heart there is a bold rivalry with the ranked rows of the beloved's eyelashes — although I don't even have the strength to bear the prick of a single thorn. His heart dares to face her piercing lashes, yet cannot withstand a thorn's scratch.",
   "hi": "दिल में यार की पलकों की सफ़ से मुक़ाबले की हिम्मत है — हालाँकि मुझ में काँटे की ख़लिश (चुभन) सहने की ताक़त भी नहीं। दिल उसकी तीर-सी पलकों से टक्कर लेना चाहता है, जबकि एक काँटे की चुभन तक बर्दाश्त नहीं।",
   "ur": "دل میں یار کی پلکوں کی صف سے مقابلے کی ہمت ہے — حالانکہ مجھ میں کانٹے کی خلش (چبھن) سہنے کی طاقت بھی نہیں۔ دل اس کی تیر سی پلکوں سے ٹکر لینا چاہتا ہے، جبکہ ایک کانٹے کی چبھن تک برداشت نہیں۔",
   "words": {
    "en": [
     [
      "saf-e-mizhgan",
      "the ranks/rows of eyelashes"
     ],
     [
      "ru-kashi",
      "facing off, rivalry"
     ],
     [
      "khalish-e-khar",
      "the prick of a thorn"
     ]
    ],
    "hi": [
     [
      "सफ़-ए-मिज़्गाँ",
      "पलकों की क़तार"
     ],
     [
      "रू-कशी",
      "मुक़ाबला, टक्कर"
     ],
     [
      "ख़लिश-ए-ख़ार",
      "काँटे की चुभन"
     ]
    ],
    "ur": [
     [
      "صفِ مژگاں",
      "پلکوں کی قطار"
     ],
     [
      "رو کشی",
      "مقابلہ، ٹکر"
     ],
     [
      "خلشِ خار",
      "کانٹے کی چبھن"
     ]
    ]
   }
  },
  {
   "en": "Who would not die for this artless simplicity of hers, O God — she comes to fight, and there isn't even a sword in her hand! Her guileless way — quarrelling with no weapon at all — is so enchanting that one would gladly die for it. A famous verse.",
   "hi": "इस सादगी पर कौन न मर जाए, ऐ ख़ुदा — लड़ने आती है और हाथ में तलवार तक नहीं! उसका भोलापन — बिना किसी हथियार के झगड़ना — इतना दिलकश कि उस पर जान दे दी जाए। एक मशहूर शेर।",
   "ur": "اس سادگی پر کون نہ مر جائے، اے خدا — لڑنے آتی ہے اور ہاتھ میں تلوار تک نہیں! اس کا بھولا پن — بغیر کسی ہتھیار کے جھگڑنا — اتنا دلکش کہ اس پر جان دے دی جائے۔ ایک مشہور شعر۔",
   "words": {
    "en": [
     [
      "sadgi",
      "simplicity, artlessness"
     ],
     [
      "talvar",
      "a sword"
     ]
    ],
    "hi": [
     [
      "सादगी",
      "भोलापन, सरलता"
     ],
     [
      "तलवार",
      "तलवार"
     ]
    ],
    "ur": [
     [
      "سادگی",
      "بھولا پن، سادگی"
     ],
     [
      "تلوار",
      "تلوار"
     ]
    ]
   }
  },
  {
   "en": "I have watched Asad many times, both in solitude and in company: if he is not mad, he is not quite in his senses either. He hovers forever between madness and sanity, belonging fully to neither. The closing verse.",
   "hi": "असद को मैंने ख़ल्वत (तन्हाई) और जल्वत (महफ़िल) में बार-बार देखा: अगर दीवाना नहीं, तो होशियार (होश में) भी नहीं। वो हमेशा जुनून और होश के बीच झूलता है, पूरी तरह किसी का नहीं। मक़ता।",
   "ur": "اسد کو میں نے خلوت (تنہائی) اور جلوت (محفل) میں بار بار دیکھا: اگر دیوانہ نہیں، تو ہوشیار (ہوش میں) بھی نہیں۔ وہ ہمیشہ جنون اور ہوش کے بیچ جھولتا ہے، پوری طرح کسی کا نہیں۔ مقطع۔",
   "words": {
    "en": [
     [
      "khalvat",
      "solitude"
     ],
     [
      "jalvat",
      "company, the public gathering"
     ],
     [
      "hushyar",
      "alert, in one's senses"
     ]
    ],
    "hi": [
     [
      "ख़ल्वत",
      "तन्हाई, एकांत"
     ],
     [
      "जल्वत",
      "महफ़िल, लोगों के बीच"
     ],
     [
      "हुश्यार",
      "होश में, चौकस"
     ]
    ],
    "ur": [
     [
      "خلوت",
      "تنہائی، خلوت"
     ],
     [
      "جلوت",
      "محفل، لوگوں کے بیچ"
     ],
     [
      "ہوشیار",
      "ہوش میں، چوکس"
     ]
    ]
   }
  }
 ],
 "161": [
  {
   "en": "In my heart is the longing to die for her artless simplicity — but I am helpless, for the dagger is, once again, in the killer's own hand. He yearns to die for her guilelessness, yet cannot bring it about, since the weapon rests entirely with her. The opening verse.",
   "hi": "उसकी सादगी पर मर मिटने की हसरत दिल में है — पर बस नहीं चलता, कि ख़ंजर तो फिर क़ातिल ही के हाथ में है। उसके भोलेपन पर जान देने को जी चाहता है, पर कर नहीं पाते, क्योंकि हथियार महबूब के ही पास है। मतला।",
   "ur": "اس کی سادگی پر مر مٹنے کی حسرت دل میں ہے — پر بس نہیں چلتا، کہ خنجر تو پھر قاتل ہی کے ہاتھ میں ہے۔ اس کے بھولے پن پر جان دینے کو جی چاہتا ہے، پر کر نہیں پاتے، کیونکہ ہتھیار محبوب کے ہی پاس ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "hasrat",
      "a longing, an unfulfilled wish"
     ],
     [
      "kaf-e-qatil",
      "the palm/hand of the killer"
     ]
    ],
    "hi": [
     [
      "हसरत",
      "अधूरी आरज़ू"
     ],
     [
      "कफ़-ए-क़ातिल",
      "क़ातिल की हथेली/हाथ"
     ]
    ],
    "ur": [
     [
      "حسرت",
      "ادھوری آرزو"
     ],
     [
      "کفِ قاتل",
      "قاتل کی ہتھیلی/ہاتھ"
     ]
    ]
   }
  },
  {
   "en": "Look at the sheer delight of her speech — whatever she said, I felt as though this too was already there inside my own heart. Her words voiced his feelings so exactly that they seemed to rise from within him. A celebrated verse.",
   "hi": "उसकी तक़रीर (बात) की लज़्ज़त तो देखो — जो उसने कहा, मैंने जाना कि गोया ये भी मेरे ही दिल में है। उसके लफ़्ज़ उनके जज़्बात को इतना ठीक कह गए कि लगा जैसे ये बात ख़ुद उनके भीतर से उठी हो। एक मशहूर शेर।",
   "ur": "اس کی تقریر (بات) کی لذت تو دیکھو — جو اس نے کہا، میں نے جانا کہ گویا یہ بھی میرے ہی دل میں ہے۔ اس کے لفظ ان کے جذبات کو اتنا ٹھیک کہہ گئے کہ لگا جیسے یہ بات خود ان کے بھیتر سے اٹھی ہو۔ ایک مشہور شعر۔",
   "words": {
    "en": [
     [
      "taqrir",
      "speech, utterance"
     ],
     [
      "lazzat",
      "delight, savour"
     ],
     [
      "goya",
      "as if, as though"
     ]
    ],
    "hi": [
     [
      "तक़रीर",
      "बात, कथन"
     ],
     [
      "लज़्ज़त",
      "मज़ा, लुत्फ़"
     ],
     [
      "गोया",
      "मानो, जैसे"
     ]
    ],
    "ur": [
     [
      "تقریر",
      "بات، کہنا"
     ],
     [
      "لذت",
      "مزا، لطف"
     ],
     [
      "گویا",
      "مانو، جیسے"
     ]
    ]
   }
  },
  {
   "en": "Granted I am spoken of with all kinds of ill — yet, for all that, my mention is better off than I am, since it (at least) reaches her gathering. His name is maligned, but even so it is luckier than he, because it enters her assembly where he cannot.",
   "hi": "माना किस-किस बुराई के साथ, पर इस सबके बावजूद — मेरा ज़िक्र मुझसे बेहतर है, कि वो (कम-अज़-कम) उसकी महफ़िल में तो है। नाम भले बदनामी के साथ लिया जाए, फिर भी वो ख़ुश-क़िस्मत, क्योंकि महबूब की महफ़िल तक पहुँचता है, जहाँ वो ख़ुद नहीं।",
   "ur": "مانا کس کس برائی کے ساتھ، پر اس سب کے باوجود — میرا ذکر مجھ سے بہتر ہے، کہ وہ (کم از کم) اس کی محفل میں تو ہے۔ نام بھلے بدنامی کے ساتھ لیا جائے، پھر بھی وہ خوش قسمت، کیونکہ محبوب کی محفل تک پہنچتا ہے، جہاں وہ خود نہیں۔",
   "words": {
    "en": [
     [
      "bain-hama",
      "for all that, nonetheless"
     ],
     [
      "zikr",
      "mention, being spoken of"
     ],
     [
      "mehfil",
      "a gathering, an assembly"
     ]
    ],
    "hi": [
     [
      "बाईं-हमा",
      "इस सबके बावजूद"
     ],
     [
      "ज़िक्र",
      "चर्चा, नाम लिया जाना"
     ],
     [
      "महफ़िल",
      "सभा, मजलिस"
     ]
    ],
    "ur": [
     [
      "بایں ہمہ",
      "اس سب کے باوجود"
     ],
     [
      "ذکر",
      "چرچا، نام لیا جانا"
     ],
     [
      "محفل",
      "مجلس، محفل"
     ]
    ]
   }
  },
  {
   "en": "Soon this whole throng of hopelessness will be ground into dust — this one strange pleasure that lies in my fruitless striving. There is an odd relish in his futile effort, even though all his despair must finally come to nothing.",
   "hi": "बस, ना-उम्मीदी का ये सारा हुजूम एक दिन ख़ाक में मिल जाएगा — ये जो एक अजीब लज़्ज़त मेरी बे-हासिल कोशिश में है। उसकी बेकार कोशिश में भी एक अनोखा मज़ा है, हालाँकि सारी मायूसी आख़िर मिट्टी हो जाएगी।",
   "ur": "بس، ناامیدی کا یہ سارا ہجوم ایک دن خاک میں مل جائے گا — یہ جو ایک عجیب لذت میری بے حاصل کوشش میں ہے۔ اس کی بے کار کوشش میں بھی ایک انوکھا مزا ہے، حالانکہ ساری مایوسی آخر مٹی ہو جائے گی۔",
   "words": {
    "en": [
     [
      "hujum-e-na-umidi",
      "the throng of hopelessness"
     ],
     [
      "sai-e-be-hasil",
      "fruitless striving/effort"
     ]
    ],
    "hi": [
     [
      "हुजूम-ए-ना-उमीदी",
      "मायूसी का हुजूम"
     ],
     [
      "सई-ए-बे-हासिल",
      "बेकार कोशिश"
     ]
    ],
    "ur": [
     [
      "ہجومِ ناامیدی",
      "مایوسی کا ہجوم"
     ],
     [
      "سعیِ بے حاصل",
      "بے کار کوشش"
     ]
    ]
   }
  },
  {
   "en": "Why endure the pains of the road? My very exhaustion is love; the foot of mine that is already at the destination cannot rise to walk. His weariness itself is love, and his foot — as good as arrived — has neither the need nor the power to take another step.",
   "hi": "राह का रंज क्यों उठाऊँ? मेरी वामांदगी (थकन) ही इश्क़ है; मेरा जो क़दम मंज़िल में है, वो उठ ही नहीं सकता। उनकी थकन ख़ुद इश्क़ है, और जो क़दम मानो पहुँच चुका, उसे आगे बढ़ने की न ज़रूरत न ताक़त।",
   "ur": "راہ کا رنج کیوں اٹھاؤں؟ میری واماندگی (تھکن) ہی عشق ہے؛ میرا جو قدم منزل میں ہے، وہ اٹھ ہی نہیں سکتا۔ ان کی تھکن خود عشق ہے، اور جو قدم مانو پہنچ چکا، اسے آگے بڑھنے کی نہ ضرورت نہ طاقت۔",
   "words": {
    "en": [
     [
      "ranj-e-rah",
      "the pain/hardship of the journey"
     ],
     [
      "vamandagi",
      "exhaustion, lagging behind"
     ],
     [
      "manzil",
      "the destination"
     ]
    ],
    "hi": [
     [
      "रंज-ए-रह",
      "सफ़र का दुख"
     ],
     [
      "वामांदगी",
      "थकन, पिछड़ जाना"
     ],
     [
      "मंज़िल",
      "गंतव्य"
     ]
    ],
    "ur": [
     [
      "رنجِ راہ",
      "سفر کا دکھ"
     ],
     [
      "واماندگی",
      "تھکن، پیچھے رہ جانا"
     ],
     [
      "منزل",
      "منزل"
     ]
    ]
   }
  },
  {
   "en": "Granted my heart is a blazing field of hell-fire — but in whose clay and water does the tumult and uproar of Doomsday reside? Even if his heart holds hellfire, a far greater catastrophe — the din of resurrection — lies within her very making.",
   "hi": "माना मेरा दिल दोज़ख़ की आग का जल्वा-ज़ार (भड़कता मैदान) है — पर क़यामत के शोर का फ़ित्ना किसके आब-ओ-गिल (वुजूद) में है? दिल में दोज़ख़ भी हो, तो उससे बड़ी आफ़त — हश्र का हंगामा — तो महबूब की सरिश्त में बसा है।",
   "ur": "مانا میرا دل دوزخ کی آگ کا جلوہ زار (بھڑکتا میدان) ہے — پر قیامت کے شور کا فتنہ کس کے آب و گل (وجود) میں ہے؟ دل میں دوزخ بھی ہو، تو اس سے بڑی آفت — حشر کا ہنگامہ — تو محبوب کی سرشت میں بسا ہے۔",
   "words": {
    "en": [
     [
      "jalva-zar",
      "a field of blazing display"
     ],
     [
      "atish-e-dozakh",
      "the fire of hell"
     ],
     [
      "fitna-e-shor-e-qayamat",
      "the mischief of Doomsday's uproar"
     ],
     [
      "aab-o-gil",
      "water and clay; one's very being"
     ]
    ],
    "hi": [
     [
      "जल्वा-ज़ार",
      "भड़कती तजल्ली का मैदान"
     ],
     [
      "आतिश-ए-दोज़ख़",
      "दोज़ख़ की आग"
     ],
     [
      "फ़ित्ना-ए-शोर-ए-क़यामत",
      "क़यामत के शोर का फ़साद"
     ],
     [
      "आब-ओ-गिल",
      "पानी और मिट्टी; वुजूद"
     ]
    ],
    "ur": [
     [
      "جلوہ زار",
      "بھڑکتی تجلی کا میدان"
     ],
     [
      "آتشِ دوزخ",
      "دوزخ کی آگ"
     ],
     [
      "فتنۂ شورِ قیامت",
      "قیامت کے شور کا فساد"
     ],
     [
      "آب و گل",
      "پانی اور مٹی؛ وجود"
     ]
    ]
   }
  },
  {
   "en": "Ghalib's frenzied heart is a labyrinth of writhing and turmoil; have mercy on your own longing — see what a plight it is caught in. He pities even his own desire, trapped as it is in the maze of his restless heart. The closing verse.",
   "hi": "ग़ालिब का शोरीदा (बेक़रार) दिल पेच-ओ-ताब का तिलिस्म है; अपनी तमन्ना पर रहम कर, कि वो किस मुश्किल में फँसी है। वो अपनी आरज़ू पर भी तरस खाते हैं, जो उनके बेचैन दिल की भूल-भुलैया में उलझी है। मक़ता।",
   "ur": "غالب کا شوریدہ (بے قرار) دل پیچ و تاب کا طلسم ہے؛ اپنی تمنا پر رحم کر، کہ وہ کس مشکل میں پھنسی ہے۔ وہ اپنی آرزو پر بھی ترس کھاتے ہیں، جو ان کے بے چین دل کی بھول بھلیاں میں الجھی ہے۔ مقطع۔",
   "words": {
    "en": [
     [
      "dil-e-shorida",
      "the frenzied, restless heart"
     ],
     [
      "tilism-e-pech-o-tab",
      "a labyrinth of writhing and turmoil"
     ],
     [
      "tamanna",
      "longing, desire"
     ]
    ],
    "hi": [
     [
      "दिल-ए-शोरीदा",
      "बेचैन, बेक़रार दिल"
     ],
     [
      "तिलिस्म-ए-पेच-ओ-ताब",
      "उलझन और तड़प का तिलिस्म"
     ],
     [
      "तमन्ना",
      "आरज़ू, चाह"
     ]
    ],
    "ur": [
     [
      "دلِ شوریدہ",
      "بے چین، بے قرار دل"
     ],
     [
      "طلسمِ پیچ و تاب",
      "الجھن اور تڑپ کا طلسم"
     ],
     [
      "تمنا",
      "آرزو، چاہ"
     ]
    ]
   }
  }
 ],
 "173": [
  {
   "en": "Be kind and call me whenever you please — I am not a moment, once passed, that can never come again. Unlike a lost opportunity, he is always within reach; she need only call. A famous, oft-sung verse.",
   "hi": "मेहरबान होकर जब चाहो मुझे बुला लो — मैं कोई बीता हुआ वक़्त नहीं हूँ कि फिर लौट ही न सकूँ। खोए मौक़े की तरह नहीं; वो हमेशा पास हैं, बस महबूब बुला भर ले। एक मशहूर, अक्सर गाया हुआ शेर।",
   "ur": "مہربان ہو کر جب چاہو مجھے بلا لو — میں کوئی بیتا ہوا وقت نہیں ہوں کہ پھر لوٹ ہی نہ سکوں۔ کھوئے موقع کی طرح نہیں؛ وہ ہمیشہ پاس ہیں، بس محبوب بلا بھر لے۔ ایک مشہور، اکثر گایا ہوا شعر۔",
   "words": {
    "en": [
     [
      "meherban",
      "kind, gracious"
     ],
     [
      "gaya vaqt",
      "a bygone moment, a lost time"
     ]
    ],
    "hi": [
     [
      "मेहरबाँ",
      "दयालु, कृपालु"
     ],
     [
      "गया वक़्त",
      "बीता हुआ समय, खोया मौक़ा"
     ]
    ],
    "ur": [
     [
      "مہرباں",
      "مہربان، شفیق"
     ],
     [
      "گیا وقت",
      "بیتا ہوا وقت، کھویا موقع"
     ]
    ]
   }
  },
  {
   "en": "In my weakness, why even complain of the rivals' taunts? A taunt is not a heavy head that I'm too feeble to lift. He is frail, yes — but a mere jibe is bearable. A pun on 'sar' (a head / a weighty matter).",
   "hi": "कमज़ोरी में अग़्यार के तानों का शिकवा क्या करूँ? ताना कोई भारी सर तो नहीं कि उठा ही न सकूँ। वो निढाल ज़रूर हैं, पर महज़ एक ताना झेला जा सकता है। ‘सर’ पर मा'नी-ख़ेज़ी (सिर / भारी बात)।",
   "ur": "کمزوری میں اغیار کے طعنوں کا شکوہ کیا کروں؟ طعنہ کوئی بھاری سر تو نہیں کہ اٹھا ہی نہ سکوں۔ وہ نڈھال ضرور ہیں، پر محض ایک طعنہ جھیلا جا سکتا ہے۔ ‘سر’ پر معنی خیزی (سر / بھاری بات)۔",
   "words": {
    "en": [
     [
      "zof",
      "weakness, frailty"
     ],
     [
      "tana-e-aghyar",
      "the taunt of rivals/others"
     ],
     [
      "sar",
      "a head; also a weighty matter"
     ]
    ],
    "hi": [
     [
      "ज़ोफ़",
      "कमज़ोरी, निर्बलता"
     ],
     [
      "ताना-ए-अग़्यार",
      "ग़ैरों/रक़ीबों का ताना"
     ],
     [
      "सर",
      "सिर; भारी/अहम बात भी"
     ]
    ],
    "ur": [
     [
      "ضعف",
      "کمزوری، ناتوانی"
     ],
     [
      "طعنۂ اغیار",
      "غیروں/رقیبوں کا طعنہ"
     ],
     [
      "سر",
      "سر؛ بھاری/اہم بات بھی"
     ]
    ]
   }
  },
  {
   "en": "It is only that I cannot get hold of poison, O tyrant — otherwise, is any oath of meeting you one I couldn't 'swallow'? A double pun: swallowing poison, and swearing (an oath). He would gladly take poison; mere lack of it stops him.",
   "hi": "ज़हर मिलता ही नहीं, ऐ सितमगर — वरना तेरे मिलने की ऐसी कौन-सी क़सम है जो मैं खा न सकूँ? ‘खाना’ पर दोहरा मा'नी: ज़हर खाना और क़सम खाना। ज़हर मिल जाए तो वो ख़ुशी से खा लें; रुकावट बस यही कि मिलता नहीं।",
   "ur": "زہر ملتا ہی نہیں، اے ستم گر — ورنہ تیرے ملنے کی ایسی کون سی قسم ہے جو میں کھا نہ سکوں؟ ‘کھانا’ پر دوہرا معنی: زہر کھانا اور قسم کھانا۔ زہر مل جائے تو وہ خوشی سے کھا لیں؛ رکاوٹ بس یہی کہ ملتا نہیں۔",
   "words": {
    "en": [
     [
      "sitamgar",
      "a tyrant, a cruel one"
     ],
     [
      "qasam khana",
      "to swear an oath (lit. to eat an oath)"
     ]
    ],
    "hi": [
     [
      "सितमगर",
      "ज़ालिम, सितम ढाने वाला"
     ],
     [
      "क़सम खाना",
      "शपथ लेना (शा. क़सम खाना)"
     ]
    ],
    "ur": [
     [
      "ستم گر",
      "ظالم، ستم ڈھانے والا"
     ],
     [
      "قسم کھانا",
      "حلف اٹھانا (لفظاً قسم کھانا)"
     ]
    ]
   }
  },
  {
   "en": "I hardly have the self-command to keep away and never come; but do not torment me so much that I can no longer even rise. A plea: let the cruelty stop short of breaking him past the power to stand.",
   "hi": "इतना ज़ब्त मुझ में कहाँ कि कभी आऊँ ही न; पर सितम इतना भी न कीजिए कि मैं उठ भी न सकूँ। गुज़ारिश: ज़ुल्म इस हद तक न पहुँचे कि उठने की ताक़त ही न रहे।",
   "ur": "اتنا ضبط مجھ میں کہاں کہ کبھی آؤں ہی نہ؛ پر ستم اتنا بھی نہ کیجیے کہ میں اٹھ بھی نہ سکوں۔ گزارش: ظلم اس حد تک نہ پہنچے کہ اٹھنے کی طاقت ہی نہ رہے۔",
   "words": {
    "en": [
     [
      "zabt",
      "self-restraint, control"
     ],
     [
      "sitam",
      "cruelty, torment"
     ]
    ],
    "hi": [
     [
      "ज़ब्त",
      "आत्म-संयम, क़ाबू"
     ],
     [
      "सितम",
      "ज़ुल्म, सितम"
     ]
    ],
    "ur": [
     [
      "ضبط",
      "خود ضبطی، قابو"
     ],
     [
      "ستم",
      "ظلم، ستم"
     ]
    ]
   }
  },
  {
   "en": "If the house catches fire, where is the worry in that? It is not the flame of my heart, which I could never put out. An ordinary blaze is nothing; only the heart's fire is truly unquenchable.",
   "hi": "घर को आग लग जाए तो क्या अंदेशा? ये दिल का शो'ला तो नहीं कि बुझा ही न सकूँ। मामूली आग कुछ नहीं; नाक़ाबिल-ए-ख़ामोशी तो सिर्फ़ दिल की आग है।",
   "ur": "گھر کو آگ لگ جائے تو کیا اندیشہ؟ یہ دل کا شعلہ تو نہیں کہ بجھا ہی نہ سکوں۔ معمولی آگ کچھ نہیں؛ ناقابلِ خاموشی تو صرف دل کی آگ ہے۔",
   "words": {
    "en": [
     [
      "andesha",
      "worry, apprehension"
     ],
     [
      "shola-e-dil",
      "the flame of the heart"
     ]
    ],
    "hi": [
     [
      "अंदेशा",
      "चिंता, डर"
     ],
     [
      "शो'ला-ए-दिल",
      "दिल की लौ/आग"
     ]
    ],
    "ur": [
     [
      "اندیشہ",
      "فکر، خدشہ"
     ],
     [
      "شعلۂ دل",
      "دل کی لو/آگ"
     ]
    ]
   }
  },
  {
   "en": "If you will not come, there are a hundred devices for dying; death, at least, is not you — someone I cannot even summon. Bitter wit: death proves more obliging than the beloved, who stays beyond his call.",
   "hi": "तुम न आओगे तो मरने की सौ तदबीरें हैं; मौत कम-अज़-कम तुम तो नहीं कि बुला ही न सकूँ। कड़वा तंज़: मौत महबूब से ज़्यादा मेहरबान निकली, जो बुलाने पर भी नहीं आता।",
   "ur": "تم نہ آؤ گے تو مرنے کی سو تدبیریں ہیں؛ موت کم از کم تم تو نہیں کہ بلا ہی نہ سکوں۔ کڑوا طنز: موت محبوب سے زیادہ مہربان نکلی، جو بلانے پر بھی نہیں آتا۔",
   "words": {
    "en": [
     [
      "tadbir",
      "a device, a means, a plan"
     ],
     [
      "maut",
      "death"
     ]
    ],
    "hi": [
     [
      "तदबीर",
      "उपाय, तरकीब"
     ],
     [
      "मौत",
      "मृत्यु"
     ]
    ],
    "ur": [
     [
      "تدبیر",
      "تدبیر، ترکیب"
     ],
     [
      "موت",
      "موت"
     ]
    ]
   }
  },
  {
   "en": "Call me with a smile and all the heart's grievance will be wiped clean; it is not your image, which I could never erase. Her warmth erases his complaints at once — unlike her picture fixed in his mind, which stays forever.",
   "hi": "हँसकर बुला लो तो दिल का सारा गिला मिट जाएगा; ये तुम्हारा तसव्वुर तो नहीं कि मिटा ही न सकूँ। उनकी गर्मजोशी शिकवे फ़ौरन मिटा देती है — बरख़िलाफ़ उस तस्वीर के जो ज़ेहन में हमेशा के लिए बसी है।",
   "ur": "ہنس کر بلا لو تو دل کا سارا گلہ مٹ جائے گا؛ یہ تمہارا تصور تو نہیں کہ مٹا ہی نہ سکوں۔ ان کی گرم جوشی شکوے فوراً مٹا دیتی ہے — برخلاف اس تصویر کے جو ذہن میں ہمیشہ کے لیے بسی ہے۔",
   "words": {
    "en": [
     [
      "gila",
      "a grievance, a complaint"
     ],
     [
      "tasavvur",
      "an image held in the mind, a conception"
     ]
    ],
    "hi": [
     [
      "गिला",
      "शिकायत, उलाहना"
     ],
     [
      "तसव्वुर",
      "ज़ेहन में बसा अक्स, कल्पना"
     ]
    ],
    "ur": [
     [
      "گلہ",
      "شکایت، اولاہنا"
     ],
     [
      "تصور",
      "ذہن میں بسا عکس، تخیل"
     ]
    ]
   }
  }
 ],
 "174": [
  {
   "en": "Let me now go and settle in a place where there is no one at all — no one to talk with, and no one who shares my tongue. Worn out by the world, he longs for a solitude so complete that not even a listener remains. A famous opening.",
   "hi": "अब चलकर ऐसी जगह रहूँ जहाँ कोई न हो — न कोई बात करने वाला, न कोई मेरी ज़बान समझने वाला। दुनिया से उकताकर वो ऐसी तन्हाई चाहते हैं जहाँ सुनने वाला तक बाक़ी न रहे। एक मशहूर मतला।",
   "ur": "اب چل کر ایسی جگہ رہوں جہاں کوئی نہ ہو — نہ کوئی بات کرنے والا، نہ کوئی میری زبان سمجھنے والا۔ دنیا سے اکتا کر وہ ایسی تنہائی چاہتے ہیں جہاں سننے والا تک باقی نہ رہے۔ ایک مشہور مطلع۔",
   "words": {
    "en": [
     [
      "ham-sukhan",
      "one who converses with you"
     ],
     [
      "ham-zaban",
      "one who shares your tongue/language"
     ]
    ],
    "hi": [
     [
      "हम-सुख़न",
      "बात करने वाला साथी"
     ],
     [
      "हम-ज़बाँ",
      "एक ज़बान बोलने वाला"
     ]
    ],
    "ur": [
     [
      "ہم سخن",
      "بات کرنے والا ساتھی"
     ],
     [
      "ہم زباں",
      "ایک زبان بولنے والا"
     ]
    ]
   }
  },
  {
   "en": "One should build oneself a house with neither doors nor walls — with no neighbour, and no watchman at the gate. A dwelling utterly open and bare, free of all company and all surveillance.",
   "hi": "एक ऐसा घर बनाना चाहिए जिसमें न दरवाज़े हों न दीवारें — न कोई पड़ोसी हो, न कोई पहरेदार। खुला और सादा ठिकाना, हर साथ और हर निगरानी से आज़ाद।",
   "ur": "ایک ایسا گھر بنانا چاہیے جس میں نہ دروازے ہوں نہ دیواریں — نہ کوئی پڑوسی ہو، نہ کوئی پہرے دار۔ کھلا اور سادہ ٹھکانہ، ہر ساتھ اور ہر نگرانی سے آزاد۔",
   "words": {
    "en": [
     [
      "be-dar-o-divar",
      "without doors and walls"
     ],
     [
      "ham-saya",
      "a neighbour"
     ],
     [
      "pasban",
      "a watchman, a guard"
     ]
    ],
    "hi": [
     [
      "बे-दर-ओ-दीवार",
      "बिना दरवाज़े-दीवार के"
     ],
     [
      "हम-साया",
      "पड़ोसी"
     ],
     [
      "पासबाँ",
      "पहरेदार, रखवाला"
     ]
    ],
    "ur": [
     [
      "بے در و دیوار",
      "بغیر دروازے دیوار کے"
     ],
     [
      "ہم سایہ",
      "پڑوسی"
     ],
     [
      "پاسباں",
      "پہرے دار، نگہبان"
     ]
    ]
   }
  },
  {
   "en": "If I fall ill, let there be no one to nurse me; and if I should die, let there be no one to wail in mourning. Solitude pushed to its utter end — no tending in sickness, no lament in death. A famous, desolate close.",
   "hi": "बीमार पड़ूँ तो कोई तीमारदार न हो; और अगर मर जाऊँ तो कोई नौहा करने वाला न हो। तन्हाई की इंतिहा — न बीमारी में सेवा, न मौत पर मातम। एक मशहूर, वीरान मक़ता।",
   "ur": "بیمار پڑوں تو کوئی تیمار دار نہ ہو؛ اور اگر مر جاؤں تو کوئی نوحہ کرنے والا نہ ہو۔ تنہائی کی انتہا — نہ بیماری میں خدمت، نہ موت پر ماتم۔ ایک مشہور، ویران مقطع۔",
   "words": {
    "en": [
     [
      "timardar",
      "one who nurses the sick"
     ],
     [
      "nauha-khwan",
      "one who wails a dirge, a mourner"
     ]
    ],
    "hi": [
     [
      "तीमारदार",
      "बीमार की सेवा करने वाला"
     ],
     [
      "नौहा-ख़्वाँ",
      "मातम/नौहा करने वाला"
     ]
    ],
    "ur": [
     [
      "تیمار دار",
      "بیمار کی خدمت کرنے والا"
     ],
     [
      "نوحہ خواں",
      "ماتم/نوحہ کرنے والا"
     ]
    ]
   }
  }
 ],
 "175": [
  {
   "en": "When my life passed in a shape as wretched as this, Ghalib — how fondly, after all, shall I recall that I once had a God to turn to! Bitter irony edged with doubt: a life this hard makes even the memory of having had God a rueful one.",
   "hi": "ज़िंदगी जब इस (बुरी) शक्ल में गुज़री, ग़ालिब — तो हम भी क्या ख़ुशी से याद करेंगे कि कभी ख़ुदा रखते थे! शक से भरा कड़वा तंज़: इतनी कठिन ज़िंदगी में ‘ख़ुदा था’ की याद भी हसरत बन जाती है।",
   "ur": "زندگی جب اس (بری) شکل میں گزری، غالب — تو ہم بھی کیا خوشی سے یاد کریں گے کہ کبھی خدا رکھتے تھے! شک سے بھرا کڑوا طنز: اتنی کٹھن زندگی میں ‘خدا تھا’ کی یاد بھی حسرت بن جاتی ہے۔",
   "words": {
    "en": [
     [
      "is shakl se",
      "in this (wretched) manner/shape"
     ],
     [
      "khuda rakhte the",
      "we once had a God (to rely on)"
     ]
    ],
    "hi": [
     [
      "इस शक्ल से",
      "इस (बुरी) सूरत में"
     ],
     [
      "ख़ुदा रखते थे",
      "कभी ख़ुदा (का सहारा) था"
     ]
    ],
    "ur": [
     [
      "اس شکل سے",
      "اس (بری) صورت میں"
     ],
     [
      "خدا رکھتے تھے",
      "کبھی خدا (کا سہارا) تھا"
     ]
    ]
   }
  },
  {
   "en": "What else, after all, did I have worth keeping in this world? Only this: in a single verse, I held a certain accomplished grace. His one true possession was the elegance of his poetry — nothing material.",
   "hi": "और इस दुनिया में रखने को हमारे पास था ही क्या? बस इतना कि एक शेर में अंदाज़-ए-रसा (सलीक़ा, ख़ूबी) रखते थे। उनकी इकलौती असल दौलत उनकी शायरी की ख़ूबसूरती थी, कोई माल-ओ-मता नहीं।",
   "ur": "اور اس دنیا میں رکھنے کو ہمارے پاس تھا ہی کیا؟ بس اتنا کہ ایک شعر میں اندازِ رسا (سلیقہ، خوبی) رکھتے تھے۔ ان کی اکلوتی اصل دولت ان کی شاعری کی خوبصورتی تھی، کوئی مال و متاع نہیں۔",
   "words": {
    "en": [
     [
      "dahr",
      "the world, time"
     ],
     [
      "andaz-e-rasa",
      "an accomplished, reaching style/grace"
     ]
    ],
    "hi": [
     [
      "दह्र",
      "दुनिया, ज़माना"
     ],
     [
      "अंदाज़-ए-रसा",
      "सलीक़े भरा, असरदार अंदाज़"
     ]
    ],
    "ur": [
     [
      "دہر",
      "دنیا، زمانہ"
     ],
     [
      "اندازِ رسا",
      "سلیقے بھرا، اثر انگیز انداز"
     ]
    ]
   }
  },
  {
   "en": "And even that fared thus: no true connoisseur of its grace was ever found — I myself would write it, and I myself would keep it safe. No appreciative reader existed, so Ghalib was at once the poet and the sole guardian of his own work.",
   "hi": "और उसका भी ये हाल कि कोई अदा-संज (क़द्रदान) न मिला — आप ही लिखते थे हम, और आप ही उठा रखते थे। कोई समझने-सराहने वाला न था, सो ग़ालिब ख़ुद ही शायर और ख़ुद ही अपने कलाम के निगहबान।",
   "ur": "اور اس کا بھی یہ حال کہ کوئی ادا سنج (قدردان) نہ ملا — آپ ہی لکھتے تھے ہم، اور آپ ہی اٹھا رکھتے تھے۔ کوئی سمجھنے سراہنے والا نہ تھا، سو غالب خود ہی شاعر اور خود ہی اپنے کلام کے نگہبان۔",
   "words": {
    "en": [
     [
      "ada-sanj",
      "a connoisseur, one who weighs grace/nuance"
     ],
     [
      "utha rakhna",
      "to put away and preserve"
     ]
    ],
    "hi": [
     [
      "अदा-संज",
      "क़द्रदान, नज़ाकत परखने वाला"
     ],
     [
      "उठा रखना",
      "सँभालकर रख लेना"
     ]
    ],
    "ur": [
     [
      "ادا سنج",
      "قدردان، نزاکت پرکھنے والا"
     ],
     [
      "اٹھا رکھنا",
      "سنبھال کر رکھ لینا"
     ]
    ]
   }
  }
 ],
 "183": [
  {
   "en": "When she showed faithfulness to me, the rivals brand it as cruelty to them; it has always been the way of the world — the good are called bad. Her kindness to him is denounced as unfairness by others; virtue has forever been maligned. A famous opening.",
   "hi": "उसने मुझ से वफ़ा की, तो ग़ैर उसे (अपने हक़ में) जफ़ा कहते हैं; यही तो होता आया है — अच्छों को बुरा कहते हैं। उसकी मेरे प्रति मेहरबानी को लोग ज़्यादती कहते हैं; नेकी हमेशा से बदनाम होती आई है। एक मशहूर मतला।",
   "ur": "اس نے مجھ سے وفا کی، تو غیر اسے (اپنے حق میں) جفا کہتے ہیں؛ یہی تو ہوتا آیا ہے — اچھوں کو برا کہتے ہیں۔ اس کی میرے ساتھ مہربانی کو لوگ زیادتی کہتے ہیں؛ نیکی ہمیشہ سے بدنام ہوتی آئی ہے۔ ایک مشہور مطلع۔",
   "words": {
    "en": [
     [
      "vafa",
      "faithfulness, loyalty"
     ],
     [
      "jafa",
      "cruelty, injustice"
     ]
    ],
    "hi": [
     [
      "वफ़ा",
      "वफ़ादारी, निष्ठा"
     ],
     [
      "जफ़ा",
      "सितम, ज़्यादती"
     ]
    ],
    "ur": [
     [
      "وفا",
      "وفاداری، نبھانا"
     ],
     [
      "جفا",
      "ستم، زیادتی"
     ]
    ]
   }
  },
  {
   "en": "Today I am at least setting out to tell her of my heart's distress — but let us see what, in the end, I manage to say. He goes to pour out his troubled heart, uncertain whether words will come once he stands before her.",
   "hi": "आज अपने दिल की परेशानी उन से कहने जा तो रहा हूँ — पर देखिए, आख़िर कह क्या पाता हूँ। वो अपने बेक़रार दिल का हाल सुनाने चले हैं, पर पता नहीं सामने जाकर ज़बान साथ देगी या नहीं।",
   "ur": "آج اپنے دل کی پریشانی ان سے کہنے جا تو رہا ہوں — پر دیکھیے، آخر کہہ کیا پاتا ہوں۔ وہ اپنے بے قرار دل کا حال سنانے چلے ہیں، پر پتا نہیں سامنے جا کر زبان ساتھ دے گی یا نہیں۔",
   "words": {
    "en": [
     [
      "pareshani-e-khatir",
      "distress of the heart/mind"
     ]
    ],
    "hi": [
     [
      "परेशानी-ए-ख़ातिर",
      "दिल की परेशानी"
     ]
    ],
    "ur": [
     [
      "پریشانیِ خاطر",
      "دل کی پریشانی"
     ]
    ]
   }
  },
  {
   "en": "These are folk of a bygone age — say nothing to them — who still call wine and song the dispellers of grief. A gentle irony aimed at the old-fashioned, who go on believing that wine and music can banish sorrow.",
   "hi": "ये अगले वक़्तों (पुराने ज़माने) के लोग हैं, इन्हें कुछ मत कहो — जो मय और नग़्मे को अंदोह-रुबा (ग़म मिटाने वाला) कहते हैं। पुराने ख़याल के लोगों पर एक नर्म तंज़, जो अब भी समझते हैं कि शराब और गाना ग़म दूर कर देते हैं।",
   "ur": "یہ اگلے وقتوں (پرانے زمانے) کے لوگ ہیں، انہیں کچھ مت کہو — جو مے اور نغمے کو اندوہ ربا (غم مٹانے والا) کہتے ہیں۔ پرانے خیال کے لوگوں پر ایک نرم طنز، جو اب بھی سمجھتے ہیں کہ شراب اور گانا غم دور کر دیتے ہیں۔",
   "words": {
    "en": [
     [
      "agle vaqton ke",
      "of former/bygone times"
     ],
     [
      "andoh-ruba",
      "grief-dispelling"
     ]
    ],
    "hi": [
     [
      "अगले वक़्तों के",
      "पुराने ज़माने के"
     ],
     [
      "अंदोह-रुबा",
      "ग़म मिटाने वाला"
     ]
    ],
    "ur": [
     [
      "اگلے وقتوں کے",
      "پرانے زمانے کے"
     ],
     [
      "اندوہ ربا",
      "غم مٹانے والا"
     ]
    ]
   }
  },
  {
   "en": "Whenever a moment's respite from swooning comes, grief floods straight back into the heart — so which lament, then, can anyone call one that truly reaches its mark? The instant he revives from fainting, sorrow returns; no wail of his ever has the leisure to be an 'effective' one.",
   "hi": "ग़श (बेहोशी) से जब ज़रा फ़ुर्सत मिलती है तो (ग़म) दिल में आ जाता है — और फिर किस नाले को रसा (असरदार, पहुँचने वाला) कहें? बेहोशी से होश आते ही ग़म लौट आता है; तो उसकी कौन-सी फ़रियाद ‘मक़सद तक पहुँचने वाली’ कहलाए?",
   "ur": "غش (بے ہوشی) سے جب ذرا فرصت ملتی ہے تو (غم) دل میں آ جاتا ہے — اور پھر کس نالے کو رسا (اثر دار، پہنچنے والا) کہیں؟ بے ہوشی سے ہوش آتے ہی غم لوٹ آتا ہے؛ تو اس کی کون سی فریاد ‘مقصد تک پہنچنے والی’ کہلائے؟",
   "words": {
    "en": [
     [
      "ghash",
      "a swoon, fainting"
     ],
     [
      "fursat",
      "respite, leisure"
     ],
     [
      "rasa",
      "reaching, effective"
     ]
    ],
    "hi": [
     [
      "ग़श",
      "बेहोशी, मूर्छा"
     ],
     [
      "फ़ुर्सत",
      "मोहलत, अवकाश"
     ],
     [
      "रसा",
      "पहुँचने वाला, असरदार"
     ]
    ],
    "ur": [
     [
      "غش",
      "بے ہوشی، غشی"
     ],
     [
      "فرصت",
      "مہلت، فرصت"
     ],
     [
      "رسا",
      "پہنچنے والا، اثر دار"
     ]
    ]
   }
  },
  {
   "en": "The One I bow to lies beyond the very frontier of comprehension; the people of insight know the qibla itself is only a pointer toward Him. His object of worship transcends all perception; the discerning treat the physical qibla not as the goal but as a mere compass aimed at the unknowable One.",
   "hi": "मेरा मसजूद (जिसे मैं सजदा करूँ) इदराक (समझ) की सरहद से परे है; अहल-ए-नज़र क़िबले को (महज़) क़िबला-नुमा (दिशा बताने वाला) कहते हैं। उनका माबूद हर इदराक से परे है; बसीरत वाले जानते हैं कि ज़ाहिरी क़िबला मक़सद नहीं, बस उस नादीदा की तरफ़ इशारा है।",
   "ur": "میرا مسجود (جسے میں سجدہ کروں) ادراک (سمجھ) کی سرحد سے پرے ہے؛ اہلِ نظر قبلے کو (محض) قبلہ نما (سمت بتانے والا) کہتے ہیں۔ ان کا معبود ہر ادراک سے پرے ہے؛ بصیرت والے جانتے ہیں کہ ظاہری قبلہ مقصد نہیں، بس اس نادیدہ کی طرف اشارہ ہے۔",
   "words": {
    "en": [
     [
      "par-e-sarhad-e-idrak",
      "beyond the frontier of comprehension"
     ],
     [
      "masjud",
      "the one bowed to in worship"
     ],
     [
      "qibla-numa",
      "a qibla-compass, a direction-pointer"
     ]
    ],
    "hi": [
     [
      "पर-ए-सरहद-ए-इदराक",
      "समझ की सरहद से परे"
     ],
     [
      "मसजूद",
      "जिसे सजदा किया जाए"
     ],
     [
      "क़िबला-नुमा",
      "क़िबला दिखाने वाला कुतुबनुमा"
     ]
    ],
    "ur": [
     [
      "پرِ سرحدِ ادراک",
      "سمجھ کی سرحد سے پرے"
     ],
     [
      "مسجود",
      "جسے سجدہ کیا جائے"
     ],
     [
      "قبلہ نما",
      "قبلہ دکھانے والا قطب نما"
     ]
    ]
   }
  },
  {
   "en": "Ever since you took pity on my wounded feet, I call the thorn of your path a very sun of healing herbs. Her compassion so transforms her road that even its thorns he now blesses as life-giving medicinal plants.",
   "hi": "जब से तुझे मेरे ज़ख़्मी पाँव पर रहम आया है, तब से तेरी राह के काँटे को मैं मेहर-ए-गिया (शिफ़ा देने वाली बूटी का सूरज/मेहरबानी) कहता हूँ। उसकी हमदर्दी ने उसकी राह ऐसी बदली कि अब उसके काँटों को भी मैं शिफ़ा-बख़्श बूटी कहकर सराहता हूँ।",
   "ur": "جب سے تجھے میرے زخمی پاؤں پر رحم آیا ہے، تب سے تیری راہ کے کانٹے کو میں مہرِ گیا (شفا دینے والی بوٹی کا سورج/مہربانی) کہتا ہوں۔ اس کی ہمدردی نے اس کی راہ ایسی بدلی کہ اب اس کے کانٹوں کو بھی میں شفا بخش بوٹی کہہ کر سراہتا ہوں۔",
   "words": {
    "en": [
     [
      "pa-e-afgar",
      "the wounded foot"
     ],
     [
      "khar-e-rah",
      "the thorn of the path"
     ],
     [
      "mehr-e-giya",
      "the sun/grace of a healing herb"
     ]
    ],
    "hi": [
     [
      "पा-ए-अफ़गार",
      "ज़ख़्मी पाँव"
     ],
     [
      "ख़ार-ए-रह",
      "रास्ते का काँटा"
     ],
     [
      "मेहर-ए-गिया",
      "शिफ़ा देने वाली बूटी का सूरज/मेहर"
     ]
    ],
    "ur": [
     [
      "پائے افگار",
      "زخمی پاؤں"
     ],
     [
      "خارِ رہ",
      "راستے کا کانٹا"
     ],
     [
      "مہرِ گیا",
      "شفا دینے والی بوٹی کا سورج/مہر"
     ]
    ]
   }
  },
  {
   "en": "There is only a spark in my heart — who would be alarmed by that? What I truly crave is a blaze, the thing they call the wind that feeds it. A mere spark frightens no one; he wants a full fire of passion, and 'hava' — desire, the wind — is what would fan it.",
   "hi": "दिल में बस एक शरर (चिंगारी) है, उससे कोई घबराएगा क्या? मुझे तो आग मतलूब (मक़सूद) है, जिसे लोग हवा कहते हैं। महज़ चिंगारी से कौन डरे; उन्हें तो भड़कती आग चाहिए — और ‘हवा’ (चाहत/जो आग को हवा दे) ही उसे भड़काती है।",
   "ur": "دل میں بس ایک شرر (چنگاری) ہے، اس سے کوئی گھبرائے گا کیا؟ مجھے تو آگ مطلوب (مقصود) ہے، جسے لوگ ہوا کہتے ہیں۔ محض چنگاری سے کون ڈرے؛ انہیں تو بھڑکتی آگ چاہیے — اور ‘ہوا’ (چاہت/جو آگ کو ہوا دے) ہی اسے بھڑکاتی ہے۔",
   "words": {
    "en": [
     [
      "sharar",
      "a spark"
     ],
     [
      "matlub",
      "desired, sought"
     ],
     [
      "hava",
      "wind; also desire/passion"
     ]
    ],
    "hi": [
     [
      "शरर",
      "चिंगारी"
     ],
     [
      "मतलूब",
      "मक़सूद, चाहा हुआ"
     ],
     [
      "हवा",
      "वायु; चाहत/हवस भी"
     ]
    ],
    "ur": [
     [
      "شرر",
      "چنگاری"
     ],
     [
      "مطلوب",
      "مقصود، چاہا ہوا"
     ],
     [
      "ہوا",
      "ہوا؛ چاہت/ہوس بھی"
     ]
    ]
   }
  },
  {
   "en": "Let us see what colour that coquette's arrogance finally takes — at her every word I keep saying 'God preserve her!' Even as he wonders where her haughtiness will lead, he blesses her every move with admiration to ward off the evil eye.",
   "hi": "देखिए उस शोख़ की नख़वत (ग़ुरूर) क्या रंग लाती है — उसकी हर बात पर हम ‘नाम-ए-ख़ुदा’ (माशाअल्लाह) कहते हैं। वो ताड़ते हैं कि उसका ग़ुरूर कहाँ ले जाएगा, और साथ ही उसकी हर अदा पर नज़र-ए-बद से बचाने को ‘नाम-ए-ख़ुदा’ कहते जाते हैं।",
   "ur": "دیکھیے اس شوخ کی نخوت (غرور) کیا رنگ لاتی ہے — اس کی ہر بات پر ہم ‘نامِ خدا’ (ماشاءاللہ) کہتے ہیں۔ وہ تاڑتے ہیں کہ اس کا غرور کہاں لے جائے گا، اور ساتھ ہی اس کی ہر ادا پر نظرِ بد سے بچانے کو ‘نامِ خدا’ کہتے جاتے ہیں۔",
   "words": {
    "en": [
     [
      "shokh",
      "a coquette, a playful/pert beloved"
     ],
     [
      "nakhvat",
      "arrogance, haughtiness"
     ],
     [
      "nam-e-khuda",
      "'God preserve!' (said in admiration)"
     ]
    ],
    "hi": [
     [
      "शोख़",
      "चंचल/शरारती महबूब"
     ],
     [
      "नख़वत",
      "घमंड, ग़ुरूर"
     ],
     [
      "नाम-ए-ख़ुदा",
      "‘माशाअल्लाह’ (तारीफ़ में)"
     ]
    ],
    "ur": [
     [
      "شوخ",
      "چنچل/شوخ محبوب"
     ],
     [
      "نخوت",
      "غرور، گھمنڈ"
     ],
     [
      "نامِ خدا",
      "‘ماشاءاللہ’ (تعریف میں)"
     ]
    ]
   }
  },
  {
   "en": "Perhaps 'Wahshat' and 'Shefta' will now compose an elegy — word is that Ghalib of the frenzied voice has died. The closing verse names his fellow poets, who, it is said, will mourn the passing of Ghalib, singer of wild, distracted song.",
   "hi": "शायद अब ‘वहशत’ और ‘शेफ़्ता’ मर्सिया (शोक-गीत) कहें — कहते हैं कि ग़ालिब-ए-आशुफ़्ता-नवा (बिखरी आवाज़ वाला ग़ालिब) मर गया। मक़ता में हमअस्र शायरों वहशत और शेफ़्ता का ज़िक्र, जो उसकी मौत पर नौहा कहेंगे।",
   "ur": "شاید اب ‘وحشت’ اور ‘شیفتہ’ مرثیہ (سوگ گیت) کہیں — کہتے ہیں کہ غالبِ آشفتہ نوا (بکھری آواز والا غالب) مر گیا۔ مقطع میں ہم عصر شاعروں وحشت اور شیفتہ کا ذکر، جو اس کی موت پر نوحہ کہیں گے۔",
   "words": {
    "en": [
     [
      "marsiya",
      "an elegy, a dirge"
     ],
     [
      "ashufta-nava",
      "of distracted/frenzied song"
     ]
    ],
    "hi": [
     [
      "मर्सिया",
      "शोक-गीत, नौहा"
     ],
     [
      "आशुफ़्ता-नवा",
      "बिखरी/बेक़रार आवाज़ वाला"
     ]
    ],
    "ur": [
     [
      "مرثیہ",
      "سوگ گیت، نوحہ"
     ],
     [
      "آشفتہ نوا",
      "بکھری/بے قرار آواز والا"
     ]
    ]
   }
  }
 ],
 "186": [
  {
   "en": "Mention of that fairy-faced one, and then my own eloquence in telling it — in the end my confidant, who knew my secret, became my rival. He spoke of the beloved so alluringly that the very friend who shared his secret fell for her and turned into a rival. The opening verse.",
   "hi": "उस परी-वश (परी-जैसी) का ज़िक्र, और फिर मेरा अपना बयान (कहने का अंदाज़) — आख़िर जो मेरा राज़-दाँ था, वही रक़ीब बन गया। उसने महबूब का ज़िक्र इतने दिलकश अंदाज़ में किया कि उसका राज़दार दोस्त ही उस पर रीझकर रक़ीब बन गया। मतला।",
   "ur": "اس پری وش (پری جیسی) کا ذکر، اور پھر میرا اپنا بیان (کہنے کا انداز) — آخر جو میرا راز داں تھا، وہی رقیب بن گیا۔ اس نے محبوب کا ذکر اتنے دلکش انداز میں کیا کہ اس کا رازدار دوست ہی اس پر ریجھ کر رقیب بن گیا۔ مطلع۔",
   "words": {
    "en": [
     [
      "pari-wash",
      "fairy-faced"
     ],
     [
      "bayan",
      "one's manner of telling, eloquence"
     ],
     [
      "raz-dan",
      "a confidant"
     ]
    ],
    "hi": [
     [
      "परी-वश",
      "परी जैसी"
     ],
     [
      "बयाँ",
      "कहने का अंदाज़"
     ],
     [
      "राज़-दाँ",
      "राज़दार"
     ]
    ],
    "ur": [
     [
      "پری وش",
      "پری جیسی"
     ],
     [
      "بیاں",
      "کہنے کا انداز"
     ],
     [
      "راز داں",
      "رازدار"
     ]
    ]
   }
  },
  {
   "en": "Why, O Lord, would she drink so much wine in the rival's gathering — unless today she had resolved to put her own self to the test? Jealous bewilderment: why did she drink so freely at the rival's party — was she testing her own restraint, or flaunting it?",
   "hi": "या रब, वो बज़्म-ए-ग़ैर (रक़ीब की महफ़िल) में इतनी मय क्यूँ पीते — मगर ये कि आज ही उन्हें अपना इम्तिहान मंज़ूर हुआ? जलन-भरी हैरत: रक़ीब की महफ़िल में इतनी शराब क्यों पी — शायद आज अपने ज़ब्त को आज़माने की ठानी।",
   "ur": "یا رب، وہ بزمِ غیر (رقیب کی محفل) میں اتنی مے کیوں پیتے — مگر یہ کہ آج ہی انہیں اپنا امتحان منظور ہوا؟ جلن بھری حیرت: رقیب کی محفل میں اتنی شراب کیوں پی — شاید آج اپنے ضبط کو آزمانے کی ٹھانی۔",
   "words": {
    "en": [
     [
      "bazm-e-ghair",
      "the rival's gathering"
     ],
     [
      "manzur",
      "resolved, intended"
     ],
     [
      "imtihan",
      "a test"
     ]
    ],
    "hi": [
     [
      "बज़्म-ए-ग़ैर",
      "रक़ीब की महफ़िल"
     ],
     [
      "मंज़ूर",
      "तय, क़बूल"
     ],
     [
      "इम्तिहाँ",
      "परीक्षा, आज़माइश"
     ]
    ],
    "ur": [
     [
      "بزمِ غیر",
      "رقیب کی محفل"
     ],
     [
      "منظور",
      "طے، قبول"
     ],
     [
      "امتحاں",
      "امتحان، آزمائش"
     ]
    ]
   }
  },
  {
   "en": "I could have raised my viewing-place higher still — would that my dwelling lay somewhere beyond the very Throne of God! Grand restlessness: no height contents him; he wishes his abode were set even past the divine Throne, to command a loftier view.",
   "hi": "मैं अपना मंज़र (नज़ारागाह) और ऊँचाई पर बना सकता था — काश मेरा मकान अर्श (ख़ुदा के तख़्त) से भी उधर (परे) होता! बुलंद बेक़रारी: कोई ऊँचाई काफ़ी नहीं; चाहते हैं कि उनका ठिकाना अर्श से भी परे हो, ताकि और ऊँचा नज़ारा मिले।",
   "ur": "میں اپنا منظر (نظارہ گاہ) اور اونچائی پر بنا سکتا تھا — کاش میرا مکان عرش (خدا کے تخت) سے بھی ادھر (پرے) ہوتا! بلند بے قراری: کوئی اونچائی کافی نہیں؛ چاہتے ہیں کہ ان کا ٹھکانہ عرش سے بھی پرے ہو، تاکہ اور اونچا نظارہ ملے۔",
   "words": {
    "en": [
     [
      "manzar",
      "a viewing-place, a prospect"
     ],
     [
      "arsh",
      "the divine throne"
     ],
     [
      "makan",
      "a dwelling"
     ]
    ],
    "hi": [
     [
      "मंज़र",
      "नज़ारागाह, दृश्य"
     ],
     [
      "अर्श",
      "ख़ुदा का तख़्त"
     ],
     [
      "मकाँ",
      "घर, ठिकाना"
     ]
    ],
    "ur": [
     [
      "منظر",
      "نظارہ گاہ، منظر"
     ],
     [
      "عرش",
      "خدا کا تخت"
     ],
     [
      "مکاں",
      "گھر، ٹھکانہ"
     ]
    ]
   }
  },
  {
   "en": "However much humiliation she heaps on me, I'll laugh it off; at least her doorkeeper has turned out to be an acquaintance of mine. He will shrug off her insults good-humouredly, consoled by one small gain — that her gatekeeper is a friend who lets him in.",
   "hi": "वो जितनी भी ज़िल्लत दे, हम हँसी में टाल देंगे; बारे (आख़िरकार) उनका पासबाँ (दरबान) हमारा आश्ना (जान-पहचान का) निकला। वो उसके अपमान को ख़ुशदिली से टाल देंगे — तसल्ली बस इतनी कि उसका दरबान जानकार है, सो राह मिल जाती है।",
   "ur": "وہ جتنی بھی ذلت دے، ہم ہنسی میں ٹال دیں گے؛ بارے (آخرکار) ان کا پاسباں (دربان) ہمارا آشنا (جان پہچان کا) نکلا۔ وہ اس کے اپمان کو خوش دلی سے ٹال دیں گے — تسلی بس اتنی کہ اس کا دربان جان کار ہے، سو راہ مل جاتی ہے۔",
   "words": {
    "en": [
     [
      "zillat",
      "humiliation"
     ],
     [
      "hansi mein talna",
      "to laugh (something) off"
     ],
     [
      "ashna",
      "an acquaintance"
     ],
     [
      "pasban",
      "a doorkeeper"
     ]
    ],
    "hi": [
     [
      "ज़िल्लत",
      "अपमान"
     ],
     [
      "हँसी में टालना",
      "मज़ाक़ में टाल देना"
     ],
     [
      "आश्ना",
      "जान-पहचान का"
     ],
     [
      "पासबाँ",
      "दरबान"
     ]
    ],
    "ur": [
     [
      "ذلت",
      "ذلت، اپمان"
     ],
     [
      "ہنسی میں ٹالنا",
      "مذاق میں ٹال دینا"
     ],
     [
      "آشنا",
      "جان پہچان کا"
     ],
     [
      "پاسباں",
      "دربان"
     ]
    ]
   }
  },
  {
   "en": "How long shall I keep writing of my heart's pain? Let me go and show her — my wounded fingers, my blood-dripping pen. Rather than endlessly describe his suffering, he will present the proof itself: fingers torn raw, a pen that drips blood from writing in heart's blood.",
   "hi": "दर्द-ए-दिल कब तक लिखूँ? जाकर उन्हें दिखा ही दूँ — अपनी फ़िगार (ज़ख़्मी) उँगलियाँ और अपना ख़ूँ-चकाँ (ख़ून टपकाता) ख़ामा (क़लम)। लिखने के बजाय सबूत सामने रख दूँ: चूर उँगलियाँ और लहू टपकाता क़लम।",
   "ur": "دردِ دل کب تک لکھوں؟ جا کر انہیں دکھا ہی دوں — اپنی فگار (زخمی) انگلیاں اور اپنا خوں چکاں (خون ٹپکاتا) خامہ (قلم)۔ لکھنے کے بجائے ثبوت سامنے رکھ دوں: چور انگلیاں اور لہو ٹپکاتا قلم۔",
   "words": {
    "en": [
     [
      "dard-e-dil",
      "the pain of the heart"
     ],
     [
      "figar",
      "wounded"
     ],
     [
      "khama",
      "a pen"
     ],
     [
      "khun-chakan",
      "dripping blood"
     ]
    ],
    "hi": [
     [
      "दर्द-ए-दिल",
      "दिल का दर्द"
     ],
     [
      "फ़िगार",
      "ज़ख़्मी"
     ],
     [
      "ख़ामा",
      "क़लम"
     ],
     [
      "ख़ूँ-चकाँ",
      "ख़ून टपकाता"
     ]
    ],
    "ur": [
     [
      "دردِ دل",
      "دل کا درد"
     ],
     [
      "فگار",
      "زخمی"
     ],
     [
      "خامہ",
      "قلم"
     ],
     [
      "خوں چکاں",
      "خون ٹپکاتا"
     ]
    ]
   }
  },
  {
   "en": "It would have worn clean away, rubbed down bit by bit; you changed it for nothing — my prostrations had all but erased your threshold-stone. His constant bowing was wearing the doorstep down to nothing; she needlessly replaced the stone, which was destined to vanish anyway.",
   "hi": "घिसते-घिसते वो मिट ही जाता; आपने बेकार (अबस) बदल दिया — मेरे सज्दों की रगड़ से तुम्हारा संग-ए-आस्ताँ (दहलीज़ का पत्थर) ख़त्म होने ही वाला था। उसके लगातार सज्दे दहलीज़ का पत्थर घिसा रहे थे; महबूब ने बे-वजह बदल दिया, वो तो यूँ भी घिस जाता।",
   "ur": "گھستے گھستے وہ مٹ ہی جاتا؛ آپ نے بے کار (عبث) بدل دیا — میرے سجدوں کی رگڑ سے تمہارا سنگِ آستاں (دہلیز کا پتھر) ختم ہونے ہی والا تھا۔ اس کے مسلسل سجدے دہلیز کا پتھر گھسا رہے تھے؛ محبوب نے بے وجہ بدل دیا، وہ تو یوں بھی گھس جاتا۔",
   "words": {
    "en": [
     [
      "ghiste ghiste",
      "by constant rubbing/wearing"
     ],
     [
      "abas",
      "needlessly, in vain"
     ],
     [
      "nang-e-sajda",
      "the mark/shame of prostration"
     ],
     [
      "sang-e-astan",
      "the threshold-stone"
     ]
    ],
    "hi": [
     [
      "घिसते घिसते",
      "रगड़ते-रगड़ते"
     ],
     [
      "अबस",
      "बेकार, व्यर्थ"
     ],
     [
      "नंग-ए-सज्दा",
      "सज्दे की रगड़/निशान"
     ],
     [
      "संग-ए-आस्ताँ",
      "दहलीज़ का पत्थर"
     ]
    ],
    "ur": [
     [
      "گھستے گھستے",
      "رگڑتے رگڑتے"
     ],
     [
      "عبث",
      "بے کار، فضول"
     ],
     [
      "ننگِ سجدہ",
      "سجدے کی رگڑ/نشان"
     ],
     [
      "سنگِ آستاں",
      "دہلیز کا پتھر"
     ]
    ]
   }
  },
  {
   "en": "So that he might not carry tales, I have made the enemy my own fellow-complainer against the friend. To stop the rival from informing on him, he has co-opted that very enemy as his ally in grumbling about the beloved.",
   "hi": "ता कि वो ग़म्माज़ी (चुग़लख़ोरी) न करे, मैंने दुश्मन ही को — दोस्त (महबूब) की शिकायत में — अपना हम-ज़बाँ (हमराज़) बना लिया है। रक़ीब मुख़बिरी न करे, इसलिए उसी को महबूब की शिकायत में अपना साथी बना लिया।",
   "ur": "تاکہ وہ غمازی (چغل خوری) نہ کرے، میں نے دشمن ہی کو — دوست (محبوب) کی شکایت میں — اپنا ہم زباں (ہم راز) بنا لیا ہے۔ رقیب مخبری نہ کرے، اس لیے اسی کو محبوب کی شکایت میں اپنا ساتھی بنا لیا۔",
   "words": {
    "en": [
     [
      "ghammazi",
      "tale-bearing, informing"
     ],
     [
      "dost",
      "the friend (here, the beloved)"
     ],
     [
      "ham-zaban",
      "of one tongue, an ally/confidant"
     ]
    ],
    "hi": [
     [
      "ग़म्माज़ी",
      "चुग़लख़ोरी, मुख़बिरी"
     ],
     [
      "दोस्त",
      "दोस्त (यहाँ महबूब)"
     ],
     [
      "हम-ज़बाँ",
      "हमराज़, साथी"
     ]
    ],
    "ur": [
     [
      "غمازی",
      "چغل خوری، مخبری"
     ],
     [
      "دوست",
      "دوست (یہاں محبوب)"
     ],
     [
      "ہم زباں",
      "ہم راز، ساتھی"
     ]
    ]
   }
  },
  {
   "en": "What sort of sage was I, in what art was I so peerless? For no reason at all, Ghalib, the heavens turned into my enemy. A self-deprecating close: he was no great wise man, no matchless master — so why has fate turned hostile to him without any cause?",
   "hi": "हम कहाँ के दाना (अक़्लमंद) थे, किस हुनर में यकता (बेमिसाल) थे? बे-सबब (बेवजह), ग़ालिब, आसमान हमारा दुश्मन हो गया। ख़ुद पर तंज़: न वो कोई बड़े दानिश्वर थे, न किसी फ़न में लासानी — फिर भी तक़दीर (आसमान) बे-वजह ख़िलाफ़ हो गई। मक़ता।",
   "ur": "ہم کہاں کے دانا (عقل مند) تھے، کس ہنر میں یکتا (بے مثال) تھے؟ بے سبب (بے وجہ)، غالب، آسمان ہمارا دشمن ہو گیا۔ خود پر طنز: نہ وہ کوئی بڑے دانشور تھے، نہ کسی فن میں لاثانی — پھر بھی تقدیر (آسمان) بے وجہ خلاف ہو گئی۔ مقطع۔",
   "words": {
    "en": [
     [
      "dana",
      "wise, a sage"
     ],
     [
      "yakta",
      "unique, peerless"
     ],
     [
      "be-sabab",
      "without cause"
     ],
     [
      "asman",
      "the sky, fate"
     ]
    ],
    "hi": [
     [
      "दाना",
      "बुद्धिमान, दानिश्वर"
     ],
     [
      "यकता",
      "अद्वितीय, बेमिसाल"
     ],
     [
      "बे-सबब",
      "बेवजह"
     ],
     [
      "आसमाँ",
      "आसमान, तक़दीर"
     ]
    ],
    "ur": [
     [
      "دانا",
      "عقل مند، دانا"
     ],
     [
      "یکتا",
      "بے مثال، یکتا"
     ],
     [
      "بے سبب",
      "بے وجہ"
     ],
     [
      "آسماں",
      "آسمان، تقدیر"
     ]
    ]
   }
  }
 ],
 "188": [
  {
   "en": "At the mere word 'complaint' the unkind one takes offence; so don't even say, 'if one speaks, it turns into a grievance.' The cold beloved bristles at the very idea of a complaint, so he cannot even remark that to speak at all would look like complaining. The opening verse.",
   "hi": "‘शिकवे’ के नाम भर से बे-मेहर (बे-मुरव्वत) ख़फ़ा हो जाता है; ये भी मत कह कि जो कहिए तो गिला (शिकायत) बन जाता है। संगदिल महबूब शिकायत के ख़याल से ही चिढ़ जाता है, सो ये कहना भी मना कि बोलना भी शिकायत-सा लगेगा। मतला।",
   "ur": "‘شکوے’ کے نام بھر سے بے مہر (بے مروت) خفا ہو جاتا ہے؛ یہ بھی مت کہہ کہ جو کہیے تو گلہ (شکایت) بن جاتا ہے۔ سنگ دل محبوب شکایت کے خیال سے ہی چڑ جاتا ہے، سو یہ کہنا بھی منع کہ بولنا بھی شکایت سا لگے گا۔ مطلع۔",
   "words": {
    "en": [
     [
      "shikwa",
      "a complaint"
     ],
     [
      "be-mehr",
      "unkind, loveless"
     ],
     [
      "khafa",
      "displeased"
     ],
     [
      "gila",
      "a grievance"
     ]
    ],
    "hi": [
     [
      "शिकवा",
      "शिकायत"
     ],
     [
      "बे-मेहर",
      "बे-मुरव्वत, निर्मोही"
     ],
     [
      "ख़फ़ा",
      "नाराज़"
     ],
     [
      "गिला",
      "उलाहना"
     ]
    ],
    "ur": [
     [
      "شکوہ",
      "شکایت"
     ],
     [
      "بے مہر",
      "بے مروت، سنگ دل"
     ],
     [
      "خفا",
      "ناراض"
     ],
     [
      "گلہ",
      "اولاہنا"
     ]
    ]
   }
  },
  {
   "en": "I am as full of complaint as an instrument is full of melody; just touch me a little, then see what happens. He is brimming with grievances like a loaded instrument; the slightest provocation will set them all pouring out.",
   "hi": "मैं शिकवे से यूँ भरा हूँ जैसे बाजा राग से; ज़रा-सा छेड़िए, फिर देखिए क्या होता है। वो शिकायतों से लबरेज़, किसी साज़ की तरह; एक हल्की-सी छेड़ और सब फूट पड़ेगा।",
   "ur": "میں شکوے سے یوں بھرا ہوں جیسے باجا راگ سے؛ ذرا سا چھیڑیے، پھر دیکھیے کیا ہوتا ہے۔ وہ شکایتوں سے لبریز، کسی ساز کی طرح؛ ایک ہلکی سی چھیڑ اور سب پھوٹ پڑے گا۔",
   "words": {
    "en": [
     [
      "pur",
      "full, brimming"
     ],
     [
      "raag",
      "a melody"
     ],
     [
      "chhedna",
      "to pluck, to provoke"
     ]
    ],
    "hi": [
     [
      "पुर",
      "भरा हुआ"
     ],
     [
      "राग",
      "धुन, राग"
     ],
     [
      "छेड़ना",
      "छेड़ना, बजाना"
     ]
    ],
    "ur": [
     [
      "پر",
      "بھرا ہوا"
     ],
     [
      "راگ",
      "دھن، راگ"
     ],
     [
      "چھیڑنا",
      "چھیڑنا، بجانا"
     ]
    ]
   }
  },
  {
   "en": "Though she doesn't understand, see the fine 'recompense' of it: at my complaint of cruelty she grows the more zealous in cruelty. An ironic payback — his grievance about her tyranny only spurs her to fresh tyranny.",
   "hi": "गो वो समझती नहीं, पर हुस्न-ए-तलाफ़ी (तलाफ़ी की ख़ूबी) देखो: शिकवा-ए-जौर (सितम की शिकायत) पर वो सरगर्म-ए-जफ़ा (सितम में और तेज़) हो जाती है। तंज़िया ‘हरजाना’: ज़ुल्म की शिकायत उसे और ज़ुल्म पर उकसा देती है।",
   "ur": "گو وہ سمجھتی نہیں، پر حسنِ تلافی (تلافی کی خوبی) دیکھو: شکوۂ جور (ستم کی شکایت) پر وہ سرگرمِ جفا (ستم میں اور تیز) ہو جاتی ہے۔ طنزیہ ‘ہرجانہ’: ظلم کی شکایت اسے اور ظلم پر اکسا دیتی ہے۔",
   "words": {
    "en": [
     [
      "husn-e-talafi",
      "the excellence of (one's) recompense"
     ],
     [
      "shikwa-e-jaur",
      "a complaint of cruelty"
     ],
     [
      "sargarm-e-jafa",
      "zealous in tyranny"
     ]
    ],
    "hi": [
     [
      "हुस्न-ए-तलाफ़ी",
      "तलाफ़ी/हरजाने की ख़ूबी"
     ],
     [
      "शिकवा-ए-जौर",
      "सितम की शिकायत"
     ],
     [
      "सरगर्म-ए-जफ़ा",
      "सितम में सरगर्म"
     ]
    ],
    "ur": [
     [
      "حسنِ تلافی",
      "تلافی کی خوبی"
     ],
     [
      "شکوۂ جور",
      "ستم کی شکایت"
     ],
     [
      "سرگرمِ جفا",
      "ستم میں سرگرم"
     ]
    ]
   }
  },
  {
   "en": "On the road of love the star-studded sky moves at such a pace — slow-footed, like one whose feet are blistered. Even the revolving heaven crawls along love's path like a traveller footsore and blistered: love's road slows all things.",
   "hi": "इश्क़ की राह में चर्ख़-ए-मकोकब (सितारों से भरे आसमान) की वो चाल है — सुस्त-रौ (धीमी), जैसे किसी के पाँव आबला-पा (छालों भरे) हों। गर्दिश करता आसमान भी इश्क़ की राह पर छालों वाले राही-सा धीरे चलता है।",
   "ur": "عشق کی راہ میں چرخِ مکوکب (ستاروں سے بھرے آسمان) کی وہ چال ہے — سست رو (دھیمی)، جیسے کسی کے پاؤں آبلہ پا (چھالوں بھرے) ہوں۔ گردش کرتا آسمان بھی عشق کی راہ پر چھالوں والے راہی سا دھیرے چلتا ہے۔",
   "words": {
    "en": [
     [
      "charkh-e-makaukab",
      "the star-studded sky"
     ],
     [
      "sust-rau",
      "slow-moving"
     ],
     [
      "abla-pa",
      "blister-footed"
     ]
    ],
    "hi": [
     [
      "चर्ख़-ए-मकोकब",
      "सितारों भरा आसमान"
     ],
     [
      "सुस्त-रौ",
      "धीमी चाल वाला"
     ],
     [
      "आबला-पा",
      "छालों भरे पाँव"
     ]
    ],
    "ur": [
     [
      "چرخِ مکوکب",
      "ستاروں بھرا آسمان"
     ],
     [
      "سست رو",
      "دھیمی چال والا"
     ],
     [
      "آبلہ پا",
      "چھالوں بھرے پاؤں"
     ]
    ]
   }
  },
  {
   "en": "Why should I not remain the target of the arrow of cruelty — when I myself go and fetch the arrow if ever it misses? So willing a target of her tyranny is he that he retrieves any stray arrow, to be struck by it again.",
   "hi": "मैं हदफ़-ए-नावक-ए-बेदाद (सितम के तीर का निशाना) क्यों न ठहरूँ, जब तीर ख़ता हो जाए तो मैं ख़ुद उठा लाता हूँ? वो उसके सितम के तीरों का ऐसा राज़ी निशाना कि चूका तीर भी ख़ुद उठा लाते हैं — फिर ज़ख़्म खाने को।",
   "ur": "میں ہدفِ ناوکِ بے داد (ستم کے تیر کا نشانہ) کیوں نہ ٹھہروں، جب تیر خطا ہو جائے تو میں خود اٹھا لاتا ہوں؟ وہ اس کے ستم کے تیروں کا ایسا راضی نشانہ کہ چوکا تیر بھی خود اٹھا لاتے ہیں — پھر زخم کھانے کو۔",
   "words": {
    "en": [
     [
      "hadaf",
      "a target"
     ],
     [
      "navak-e-bedad",
      "the arrow of cruelty"
     ],
     [
      "khata",
      "a miss"
     ]
    ],
    "hi": [
     [
      "हदफ़",
      "निशाना"
     ],
     [
      "नावक-ए-बेदाद",
      "सितम का तीर"
     ],
     [
      "ख़ता",
      "चूक, निशाना चूकना"
     ]
    ],
    "ur": [
     [
      "ہدف",
      "نشانہ"
     ],
     [
      "ناوکِ بے داد",
      "ستم کا تیر"
     ],
     [
      "خطا",
      "چوک، نشانہ چوکنا"
     ]
    ]
   }
  },
  {
   "en": "It would have been better had I been my own ill-wisher from the start — for I wish myself well, and only ill befalls me. Since wishing himself well brings nothing but harm, he reasons he'd have fared better wishing himself ill.",
   "hi": "ख़ूब होता अगर मैं पहले ही से अपना बद-ख़्वाह (बुरा चाहने वाला) होता — कि मैं भला चाहता हूँ और बुरा होता है। अपनी भलाई चाहने से जब बुरा ही होता है, तो बेहतर था शुरू से अपना बुरा ही चाहता।",
   "ur": "خوب ہوتا اگر میں پہلے ہی سے اپنا بد خواہ (برا چاہنے والا) ہوتا — کہ میں بھلا چاہتا ہوں اور برا ہوتا ہے۔ اپنی بھلائی چاہنے سے جب برا ہی ہوتا ہے، تو بہتر تھا شروع سے اپنا برا ہی چاہتا۔",
   "words": {
    "en": [
     [
      "bad-khwah",
      "an ill-wisher"
     ],
     [
      "bhala chahna",
      "to wish well"
     ]
    ],
    "hi": [
     [
      "बद-ख़्वाह",
      "बुरा चाहने वाला"
     ],
     [
      "भला चाहना",
      "भलाई चाहना"
     ]
    ],
    "ur": [
     [
      "بد خواہ",
      "برا چاہنے والا"
     ],
     [
      "بھلا چاہنا",
      "بھلائی چاہنا"
     ]
    ]
   }
  },
  {
   "en": "My lament used to travel beyond the very Throne; and now, if it is 'so effective,' it barely reaches my lips. Ironic measure of his decline: once his cry pierced past heaven, and now his 'far-reaching' wail scarcely rises to his own mouth.",
   "hi": "मेरा नाला पहले अर्श (ख़ुदा के तख़्त) से परे जाता था, और अब — अगर वही ‘रसा’ (पहुँचने वाला) है — तो बस लब तक आता है। ज़वाल का तंज़: कभी फ़रियाद अर्श के पार जाती थी, अब ‘रसाई वाली’ आह बमुश्किल होंठ तक पहुँचती है।",
   "ur": "میرا نالہ پہلے عرش (خدا کے تخت) سے پرے جاتا تھا، اور اب — اگر وہی ‘رسا’ (پہنچنے والا) ہے — تو بس لب تک آتا ہے۔ زوال کا طنز: کبھی فریاد عرش کے پار جاتی تھی، اب ‘رسائی والی’ آہ بمشکل ہونٹ تک پہنچتی ہے۔",
   "words": {
    "en": [
     [
      "nala",
      "a lament"
     ],
     [
      "arsh",
      "the divine throne"
     ],
     [
      "rasa",
      "reaching, far-carrying"
     ]
    ],
    "hi": [
     [
      "नाला",
      "फ़रियाद, कराह"
     ],
     [
      "अर्श",
      "ख़ुदा का तख़्त"
     ],
     [
      "रसा",
      "पहुँचने वाला, असरदार"
     ]
    ],
    "ur": [
     [
      "نالہ",
      "فریاد، کراہ"
     ],
     [
      "عرش",
      "خدا کا تخت"
     ],
     [
      "رسا",
      "پہنچنے والا، اثر دار"
     ]
    ]
   }
  },
  {
   "en": "My pen — which is the Barbad of the assembly of verse — sings out thus in praise of the King. The turn to panegyric: his pen, like the legendary court-minstrel Barbad, breaks into song in the King's honour.",
   "hi": "मेरा ख़ामा (क़लम), जो बज़्म-ए-सुख़न (शायरी की महफ़िल) का बारबुद (उस्ताद मौसीक़ार) है, शाह की मद्ह (तारीफ़) में यूँ नग़्मा-सरा (गाने वाला) होता है। मद्ह की ओर मोड़: उनका क़लम, उस्ताद बारबुद की तरह, बादशाह की ता'रीफ़ में गा उठता है।",
   "ur": "میرا خامہ (قلم)، جو بزمِ سخن (شاعری کی محفل) کا باربد (استاد موسیقار) ہے، شاہ کی مدح (تعریف) میں یوں نغمہ سرا (گانے والا) ہوتا ہے۔ مدح کی اور موڑ: ان کا قلم، استاد باربد کی طرح، بادشاہ کی تعریف میں گا اٹھتا ہے۔",
   "words": {
    "en": [
     [
      "khama",
      "a pen"
     ],
     [
      "barbad",
      "the famed court-musician of Khusrau Parvez"
     ],
     [
      "bazm-e-sukhan",
      "the assembly of verse"
     ],
     [
      "naghma-sara",
      "singing"
     ]
    ],
    "hi": [
     [
      "ख़ामा",
      "क़लम"
     ],
     [
      "बारबुद",
      "ख़ुसरौ परवेज़ का मशहूर मौसीक़ार"
     ],
     [
      "बज़्म-ए-सुख़न",
      "शायरी की महफ़िल"
     ],
     [
      "नग़्मा-सरा",
      "गाने वाला"
     ]
    ],
    "ur": [
     [
      "خامہ",
      "قلم"
     ],
     [
      "باربد",
      "خسرو پرویز کا مشہور موسیقار"
     ],
     [
      "بزمِ سخن",
      "شاعری کی محفل"
     ],
     [
      "نغمہ سرا",
      "گانے والا"
     ]
    ]
   }
  },
  {
   "en": "O Emperor whose armies are the stars and whose banner is the sun — by whom could the due of your bounty ever be repaid? In praise of the King: his hosts are the constellations, his standard the sun, and no one can discharge the debt of his generosity.",
   "hi": "ऐ शहंशाह-ए-कवाकिब-सिपह (सितारों की फ़ौज वाले) और मेहर-अलम (सूरज जिसका परचम है) — तेरे इकराम (इनायत) का हक़ किससे अदा हो? बादशाह की मद्ह: लश्कर सितारे, परचम सूरज; तेरी सख़ावत का क़र्ज़ कोई नहीं चुका सकता।",
   "ur": "اے شہنشاہِ کواکب سپہ (ستاروں کی فوج والے) اور مہر علم (سورج جس کا پرچم ہے) — تیرے اکرام (عنایت) کا حق کس سے ادا ہو؟ بادشاہ کی مدح: لشکر ستارے، پرچم سورج؛ تیری سخاوت کا قرض کوئی نہیں چکا سکتا۔",
   "words": {
    "en": [
     [
      "shahanshah",
      "emperor"
     ],
     [
      "kavakib",
      "stars"
     ],
     [
      "sipah",
      "army"
     ],
     [
      "mehr-alam",
      "sun-bannered"
     ],
     [
      "ikram",
      "bounty, honour"
     ]
    ],
    "hi": [
     [
      "शहंशाह",
      "बादशाहों का बादशाह"
     ],
     [
      "कवाकिब",
      "सितारे"
     ],
     [
      "सिपह",
      "फ़ौज"
     ],
     [
      "मेहर-अलम",
      "सूरज का परचम"
     ],
     [
      "इकराम",
      "इनायत, सम्मान"
     ]
    ],
    "ur": [
     [
      "شہنشاہ",
      "بادشاہوں کا بادشاہ"
     ],
     [
      "کواکب",
      "ستارے"
     ],
     [
      "سپہ",
      "فوج"
     ],
     [
      "مہر علم",
      "سورج کا پرچم"
     ],
     [
      "اکرام",
      "عنایت، اعزاز"
     ]
    ]
   }
  },
  {
   "en": "If the revenue of the seven climes were gathered together, it would come to no more than the price of the shoes of your army's horses. A hyperbole of praise: all the wealth of the whole world would barely cover the cost of shoeing the King's cavalry.",
   "hi": "सात अक़्लीम (पूरी दुनिया) का हासिल (माल-ओ-दौलत) जो इकट्ठा किया जाए, तो वो तेरे लश्कर का नाल-बहा (घोड़ों की नाल की क़ीमत) भर होता है। मुबालग़ा-ए-मद्ह: सारी दुनिया की दौलत तेरी फ़ौज के घोड़ों की नाल की क़ीमत को ही पहुँचे।",
   "ur": "سات اقلیم (پوری دنیا) کا حاصل (مال و دولت) جو اکٹھا کیا جائے، تو وہ تیرے لشکر کا نال بہا (گھوڑوں کی نال کی قیمت) بھر ہوتا ہے۔ مبالغۂ مدح: ساری دنیا کی دولت تیری فوج کے گھوڑوں کی نال کی قیمت کو ہی پہنچے۔",
   "words": {
    "en": [
     [
      "sat aqlim",
      "the seven climes (the whole world)"
     ],
     [
      "hasil",
      "revenue, yield"
     ],
     [
      "lashkar",
      "army"
     ],
     [
      "nal-baha",
      "the price of horseshoes"
     ]
    ],
    "hi": [
     [
      "सात अक़्लीम",
      "सात इक़लीम (पूरी दुनिया)"
     ],
     [
      "हासिल",
      "आमदनी, हासिल"
     ],
     [
      "लश्कर",
      "फ़ौज"
     ],
     [
      "नाल-बहा",
      "घोड़े की नाल की क़ीमत"
     ]
    ],
    "ur": [
     [
      "سات اقلیم",
      "سات اقلیم (پوری دنیا)"
     ],
     [
      "حاصل",
      "آمدنی، حاصل"
     ],
     [
      "لشکر",
      "فوج"
     ],
     [
      "نال بہا",
      "گھوڑے کی نال کی قیمت"
     ]
    ]
   }
  },
  {
   "en": "Each month, when the full moon dwindles to a crescent, it is the moon rubbing its brow in homage upon your threshold. The waning of the moon is imagined as its wearing itself thin from bowing, month after month, at the King's door.",
   "hi": "हर महीने जब बद्र (पूरा चाँद) घटकर हिलाल (नया चाँद) हो जाता है, तो ये चाँद तेरी आस्ताँ (दहलीज़) पर नासिया (माथा) रगड़ता है। चाँद का घटना यूँ कि वो हर महीने बादशाह के दर पर सज्दा करते-करते घिस जाता है।",
   "ur": "ہر مہینے جب بدر (پورا چاند) گھٹ کر ہلال (نیا چاند) ہو جاتا ہے، تو یہ چاند تیری آستاں (دہلیز) پر ناصیہ (ماتھا) رگڑتا ہے۔ چاند کا گھٹنا یوں کہ وہ ہر مہینے بادشاہ کے در پر سجدہ کرتے کرتے گھس جاتا ہے۔",
   "words": {
    "en": [
     [
      "badr",
      "the full moon"
     ],
     [
      "hilal",
      "the crescent moon"
     ],
     [
      "astan",
      "threshold"
     ],
     [
      "nasiya",
      "the forehead, brow"
     ]
    ],
    "hi": [
     [
      "बद्र",
      "पूरा चाँद"
     ],
     [
      "हिलाल",
      "नया चाँद, अर्धचंद्र"
     ],
     [
      "आस्ताँ",
      "दहलीज़"
     ],
     [
      "नासिया",
      "माथा, ललाट"
     ]
    ],
    "ur": [
     [
      "بدر",
      "پورا چاند"
     ],
     [
      "ہلال",
      "نیا چاند، ہلال"
     ],
     [
      "آستاں",
      "دہلیز"
     ],
     [
      "ناصیہ",
      "ماتھا، پیشانی"
     ]
    ]
   }
  },
  {
   "en": "If I am bold in the etiquette of ghazal-singing, this too is your bounty, which only heightens my relish. Even his daring departures from poetic convention, he says, are a gift of the King's favour, which emboldens and sharpens his art.",
   "hi": "मैं जो ग़ज़ल-ख़्वानी (ग़ज़ल कहने) के आईन (आदाब) में गुस्ताख़ हूँ, ये भी तेरा ही करम है जो ज़ौक़-फ़ज़ा (ज़ौक़ बढ़ाने वाला) है। ग़ज़ल के रस्मी आदाब से उनकी बेबाकी भी बादशाह की इनायत का सदक़ा, जो उनके फ़न को उभारती है।",
   "ur": "میں جو غزل خوانی (غزل کہنے) کے آئین (آداب) میں گستاخ ہوں، یہ بھی تیرا ہی کرم ہے جو ذوق فزا (ذوق بڑھانے والا) ہے۔ غزل کے رسمی آداب سے ان کی بے باکی بھی بادشاہ کی عنایت کا صدقہ، جو ان کے فن کو ابھارتی ہے۔",
   "words": {
    "en": [
     [
      "gustakh",
      "bold, presumptuous"
     ],
     [
      "aa'in",
      "code, etiquette"
     ],
     [
      "zauq-faza",
      "taste-enhancing"
     ]
    ],
    "hi": [
     [
      "गुस्ताख़",
      "धृष्ट, बेबाक"
     ],
     [
      "आईन",
      "आदाब, नियम"
     ],
     [
      "ज़ौक़-फ़ज़ा",
      "ज़ौक़ बढ़ाने वाला"
     ]
    ],
    "ur": [
     [
      "گستاخ",
      "گستاخ، بے باک"
     ],
     [
      "آئین",
      "آداب، اصول"
     ],
     [
      "ذوق فزا",
      "ذوق بڑھانے والا"
     ]
    ]
   }
  },
  {
   "en": "Keep me excused, Ghalib, for this bitter-voiced tone; today there is somewhat more pain than usual in my heart. The closing verse: he begs pardon for the bitter notes that crept into the praise — today his heart aches more than it is wont to.",
   "hi": "ग़ालिब, इस तल्ख़-नवाई (कड़वे लहजे) में मुझे मुआफ़ रखना; आज मेरे दिल में कुछ दर्द सिवा (ज़्यादा) होता है। मक़ता: मद्ह के बीच आई तल्ख़ी के लिए माफ़ी — आज दिल मामूल से ज़्यादा दुखता है।",
   "ur": "غالب، اس تلخ نوائی (کڑوے لہجے) میں مجھے معاف رکھنا؛ آج میرے دل میں کچھ درد سوا (زیادہ) ہوتا ہے۔ مقطع: مدح کے بیچ آئی تلخی کے لیے معافی — آج دل معمول سے زیادہ دکھتا ہے۔",
   "words": {
    "en": [
     [
      "talkh-nawai",
      "bitter-voicedness"
     ],
     [
      "muaf",
      "excused, pardoned"
     ],
     [
      "siva",
      "more, in excess"
     ]
    ],
    "hi": [
     [
      "तल्ख़-नवाई",
      "कड़वा लहजा"
     ],
     [
      "मुआ'फ़",
      "माफ़, क्षमा"
     ],
     [
      "सिवा",
      "ज़्यादा, बढ़कर"
     ]
    ],
    "ur": [
     [
      "تلخ نوائی",
      "کڑوا لہجہ"
     ],
     [
      "معاف",
      "معاف، درگزر"
     ],
     [
      "سوا",
      "زیادہ، بڑھ کر"
     ]
    ]
   }
  }
 ],
 "189": [
  {
   "en": "Even had we not wept, our house would still have lain desolate; if the sea were not a sea, it would be a desert. His ruin was fated, tears or no tears — just as the ocean, were it not water, would simply be a wasteland. The opening verse.",
   "hi": "हम रोते न भी तो हमारा घर वीरान ही होता; समंदर अगर समंदर न होता तो बयाबान (रेगिस्तान) होता। उसकी बर्बादी मुक़द्दर थी, आँसू हों या न हों — जैसे समंदर पानी न होता तो वीराना ही होता। मतला।",
   "ur": "ہم روتے نہ بھی تو ہمارا گھر ویران ہی ہوتا؛ سمندر اگر سمندر نہ ہوتا تو بیابان (ریگستان) ہوتا۔ اس کی بربادی مقدر تھی، آنسو ہوں یا نہ ہوں — جیسے سمندر پانی نہ ہوتا تو ویرانہ ہی ہوتا۔ مطلع۔",
   "words": {
    "en": [
     [
      "viran",
      "desolate, ruined"
     ],
     [
      "bahr",
      "the sea"
     ],
     [
      "bayaban",
      "a desert, a wilderness"
     ]
    ],
    "hi": [
     [
      "वीराँ",
      "उजाड़, वीरान"
     ],
     [
      "बहर",
      "समंदर"
     ],
     [
      "बयाबाँ",
      "वीराना, रेगिस्तान"
     ]
    ],
    "ur": [
     [
      "ویراں",
      "اجاڑ، ویران"
     ],
     [
      "بحر",
      "سمندر"
     ],
     [
      "بیاباں",
      "ویرانہ، ریگستان"
     ]
    ]
   }
  },
  {
   "en": "What use complaining of the heart's constriction? This is such a perverse, infidel heart that, had it not been cramped, it would have been distraught instead. There is no satisfying it: hemmed in by grief it aches, and free of grief it would only be scattered and restless.",
   "hi": "तंगी-ए-दिल (दिल की घुटन) का गिला क्या? ये तो ऐसा काफ़िर-दिल है कि अगर तंग न होता तो परेशान होता। इस ज़िद्दी दिल को कुछ रास नहीं आता: ग़म से तंग हो तो दुखता है, और तंग न हो तो यूँ ही बिखरा-परेशान रहता।",
   "ur": "تنگیِ دل (دل کی گھٹن) کا گلہ کیا؟ یہ تو ایسا کافر دل ہے کہ اگر تنگ نہ ہوتا تو پریشان ہوتا۔ اس ضدی دل کو کچھ راس نہیں آتا: غم سے تنگ ہو تو دکھتا ہے، اور تنگ نہ ہو تو یوں ہی بکھرا پریشان رہتا۔",
   "words": {
    "en": [
     [
      "tangi-e-dil",
      "constriction/anguish of the heart"
     ],
     [
      "kafir-dil",
      "an infidel/perverse heart"
     ],
     [
      "pareshan",
      "scattered, distraught"
     ]
    ],
    "hi": [
     [
      "तंगी-ए-दिल",
      "दिल की घुटन/तंगी"
     ],
     [
      "काफ़िर-दिल",
      "ज़िद्दी, काफ़िर दिल"
     ],
     [
      "परेशाँ",
      "बिखरा, व्याकुल"
     ]
    ],
    "ur": [
     [
      "تنگیِ دل",
      "دل کی گھٹن/تنگی"
     ],
     [
      "کافر دل",
      "ضدی، کافر دل"
     ],
     [
      "پریشاں",
      "بکھرا، بے چین"
     ]
    ]
   }
  },
  {
   "en": "After a whole lifetime of piety, he would at least have granted me admittance — would that Rizwan himself had been the keeper of the beloved's door! If paradise's gatekeeper guarded her threshold, a life of abstinence would earn entry; but her own doorkeeper grants none. The closing verse.",
   "hi": "एक उम्र की परहेज़गारी के बाद कम-से-कम बार (रसाई) तो देता — काश रिज़वाँ ही यार के दर का दरबान होता! अगर जन्नत का दरबान रिज़वाँ महबूब की दहलीज़ पर होता, तो ज़िंदगी भर की इबादत कम-अज़-कम दाख़िले का सबब बनती; पर उसका अपना दरबान तो राह ही नहीं देता। मक़ता।",
   "ur": "ایک عمر کی پرہیزگاری کے بعد کم از کم بار (رسائی) تو دیتا — کاش رضواں ہی یار کے در کا دربان ہوتا! اگر جنت کا دربان رضواں محبوب کی دہلیز پر ہوتا، تو زندگی بھر کی عبادت کم از کم داخلے کا سبب بنتی؛ پر اس کا اپنا دربان تو راہ ہی نہیں دیتا۔ مقطع۔",
   "words": {
    "en": [
     [
      "yak-umr-e-wara",
      "a lifetime of piety/abstinence"
     ],
     [
      "bar",
      "admittance"
     ],
     [
      "rizvan",
      "Rizwan, the keeper of paradise"
     ],
     [
      "darban",
      "a doorkeeper"
     ]
    ],
    "hi": [
     [
      "यक-उम्र-ए-वरा'",
      "उम्र भर की परहेज़गारी"
     ],
     [
      "बार",
      "रसाई, दाख़िला"
     ],
     [
      "रिज़वाँ",
      "जन्नत का दरबान रिज़वान"
     ],
     [
      "दरबाँ",
      "दरबान"
     ]
    ],
    "ur": [
     [
      "یک عمرِ ورع",
      "عمر بھر کی پرہیزگاری"
     ],
     [
      "بار",
      "رسائی، داخلہ"
     ],
     [
      "رضواں",
      "جنت کا دربان رضوان"
     ],
     [
      "درباں",
      "دربان"
     ]
    ]
   }
  }
 ],
 "190": [
  {
   "en": "That I might tease her and she would say nothing back — things would have gone somewhere, had she only been drunk on wine. If she had taken wine and loosened up, his teasing might have met no rebuff and actually led somewhere. The opening verse.",
   "hi": "मैं उन्हें छेड़ूँ और वो कुछ न कहें — बात चल निकलती, अगर वो मय पिए होते (नशे में होते)। काश वो शराब पिए होते तो झिझक छोड़ देते, और मेरी छेड़छाड़ रंग लाती।",
   "ur": "میں انہیں چھیڑوں اور وہ کچھ نہ کہیں — بات چل نکلتی، اگر وہ مے پیے ہوتے (نشے میں ہوتے)۔ کاش وہ شراب پیے ہوتے تو جھجک چھوڑ دیتے، اور میری چھیڑ چھاڑ رنگ لاتی۔",
   "words": {
    "en": [
     [
      "chhedna",
      "to tease"
     ],
     [
      "chal nikalna",
      "to take off, to progress"
     ],
     [
      "mai piye hote",
      "had (she) drunk wine"
     ]
    ],
    "hi": [
     [
      "छेड़ना",
      "छेड़छाड़ करना"
     ],
     [
      "चल निकलना",
      "आगे बढ़ना, रंग लाना"
     ],
     [
      "मय पिए होते",
      "शराब पी होती"
     ]
    ],
    "ur": [
     [
      "چھیڑنا",
      "چھیڑ چھاڑ کرنا"
     ],
     [
      "چل نکلنا",
      "آگے بڑھنا"
     ],
     [
      "مے پیے ہوتے",
      "شراب پی ہوتی"
     ]
    ]
   }
  },
  {
   "en": "Be it wrath, or a calamity, or whatever you are — if only you had been mine! However dreadful she may be, he wishes only that she had belonged to him.",
   "hi": "क़हर हो या बला हो, जो कुछ भी हो — काश कि तुम मेरे लिए होते! तुम चाहे जितनी आफ़त हो, बस आरज़ू यही कि तुम मेरे होते।",
   "ur": "قہر ہو یا بلا ہو، جو کچھ بھی ہو — کاش کہ تم میرے لیے ہوتے! تم چاہے جتنی آفت ہو، بس آرزو یہی کہ تم میرے ہوتے۔",
   "words": {
    "en": [
     [
      "qahr",
      "wrath, fury"
     ],
     [
      "bala",
      "a calamity"
     ]
    ],
    "hi": [
     [
      "क़हर",
      "प्रकोप, ग़ुस्सा"
     ],
     [
      "बला",
      "आफ़त, मुसीबत"
     ]
    ],
    "ur": [
     [
      "قہر",
      "قہر، غصہ"
     ],
     [
      "بلا",
      "آفت، مصیبت"
     ]
    ]
   }
  },
  {
   "en": "If this much grief was written in my fate, then, O Lord, you ought to have given me several hearts too. One heart cannot hold so vast a sorrow; he wishes God had issued him extra hearts to bear it.",
   "hi": "अगर मेरी क़िस्मत में इतना ग़म था, तो या रब, मुझे कई दिल भी दे देते! इतना दुख एक दिल में समाता नहीं; काश ख़ुदा ने सहने को कई दिल दिए होते।",
   "ur": "اگر میری قسمت میں اتنا غم تھا، تو یا رب، مجھے کئی دل بھی دے دیتے! اتنا دکھ ایک دل میں سماتا نہیں؛ کاش خدا نے سہنے کو کئی دل دیے ہوتے۔",
   "words": {
    "en": [
     [
      "qismat",
      "fate, destiny"
     ],
     [
      "gham",
      "grief"
     ]
    ],
    "hi": [
     [
      "क़िस्मत",
      "भाग्य, नसीब"
     ],
     [
      "ग़म",
      "दुख"
     ]
    ],
    "ur": [
     [
      "قسمت",
      "قسمت، نصیب"
     ],
     [
      "غم",
      "دکھ"
     ]
    ]
   }
  },
  {
   "en": "She would surely have come round to the right path, Ghalib — if only I had lived a few days more. The famous, poignant close: given just a little more time, the beloved would have relented; but he died too soon to see it.",
   "hi": "वो राह पर आ ही जाता, ग़ालिब — अगर कुछ दिन और जिए होते। मशहूर, दर्द-भरा मक़ता: थोड़ा और वक़्त मिलता तो महबूब मान ही जाता; पर वो इससे पहले ही चल बसे।",
   "ur": "وہ راہ پر آ ہی جاتا، غالب — اگر کچھ دن اور جیے ہوتے۔ مشہور، درد بھرا مقطع: تھوڑا اور وقت ملتا تو محبوب مان ہی جاتا؛ پر وہ اس سے پہلے ہی چل بسے۔",
   "words": {
    "en": [
     [
      "raah par aana",
      "to come round, to relent"
     ],
     [
      "jiye hote",
      "had (I) lived"
     ]
    ],
    "hi": [
     [
      "राह पर आना",
      "मान जाना, सही रास्ते पर आना"
     ],
     [
      "जिए होते",
      "जिया होता"
     ]
    ],
    "ur": [
     [
      "راہ پر آنا",
      "مان جانا، راہ پر آنا"
     ],
     [
      "جیے ہوتے",
      "جیا ہوتا"
     ]
    ]
   }
  }
 ],
 "191": [
  {
   "en": "Now that I have built my house at your door without a word of leave, will you even now refuse to know my house unless I say so? He has settled, uninvited, at her threshold — and asks whether she will keep pretending not to recognize his dwelling. The opening verse.",
   "hi": "जब मैंने तेरे दर पर, कहे बग़ैर (इजाज़त लिए बिना), घर बना ही लिया — तो क्या अब भी तू मेरा घर कहे बग़ैर न जानेगा? वो बिन बुलाए उसकी दहलीज़ पर बस गए; पूछते हैं कि क्या वो अब भी बताए बिना उनका घर पहचानने से इनकार करेगी? मतला।",
   "ur": "جب میں نے تیرے در پر، کہے بغیر (اجازت لیے بنا)، گھر بنا ہی لیا — تو کیا اب بھی تو میرا گھر کہے بغیر نہ جانے گا؟ وہ بن بلائے اس کی دہلیز پر بس گئے؛ پوچھتے ہیں کہ کیا وہ اب بھی بتائے بنا ان کا گھر پہچاننے سے انکار کرے گی؟ مطلع۔",
   "words": {
    "en": [
     [
      "kahe baghair",
      "without saying/telling"
     ],
     [
      "dar",
      "a door, threshold"
     ]
    ],
    "hi": [
     [
      "कहे बग़ैर",
      "कहे बिना, बताए बिना"
     ],
     [
      "दर",
      "दरवाज़ा, दहलीज़"
     ]
    ],
    "ur": [
     [
      "کہے بغیر",
      "کہے بنا، بتائے بنا"
     ],
     [
      "در",
      "دروازہ، دہلیز"
     ]
    ]
   }
  },
  {
   "en": "They say: now that I have no strength left for speech, how am I to know another's heart without its being spoken? Too weak now even to speak, he can neither read another's unspoken heart nor voice his own.",
   "hi": "कहते हैं: जब मुझ में सुख़न (बोलने) की ताक़त ही न रही, तो किसी के दिल की बात कहे बग़ैर मैं कैसे जानूँ? अब इतने निढाल कि बोल नहीं सकते — न किसी का अनकहा दिल पढ़ सकें, न अपना कह सकें।",
   "ur": "کہتے ہیں: جب مجھ میں سخن (بولنے) کی طاقت ہی نہ رہی، تو کسی کے دل کی بات کہے بغیر میں کیسے جانوں؟ اب اتنے نڈھال کہ بول نہیں سکتے — نہ کسی کا ان کہا دل پڑھ سکیں، نہ اپنا کہہ سکیں۔",
   "words": {
    "en": [
     [
      "taqat-e-sukhan",
      "the strength for speech"
     ],
     [
      "kyunkar",
      "how, in what way"
     ]
    ],
    "hi": [
     [
      "ताक़त-ए-सुख़न",
      "बोलने की ताक़त"
     ],
     [
      "क्यूँकर",
      "कैसे"
     ]
    ],
    "ur": [
     [
      "طاقتِ سخن",
      "بولنے کی طاقت"
     ],
     [
      "کیونکر",
      "کیسے"
     ]
    ]
   }
  },
  {
   "en": "I have come to need one whose name no one in the world will utter without adding 'tyrant.' He is dependent on a beloved so cruel that people cannot so much as name her without calling her a tyrant.",
   "hi": "मुझे उससे काम आ पड़ा है जिसका नाम दुनिया में कोई सितमगर कहे बग़ैर नहीं लेता। वो ऐसे महबूब के मोहताज हैं जो इतना ज़ालिम है कि लोग उसका नाम भी ‘सितमगर’ कहे बिना नहीं लेते।",
   "ur": "مجھے اس سے کام آ پڑا ہے جس کا نام دنیا میں کوئی ستم گر کہے بغیر نہیں لیتا۔ وہ ایسے محبوب کے محتاج ہیں جو اتنا ظالم ہے کہ لوگ اس کا نام بھی ‘ستم گر’ کہے بنا نہیں لیتے۔",
   "words": {
    "en": [
     [
      "kaam aa padna",
      "to have to depend on"
     ],
     [
      "sitamgar",
      "a tyrant"
     ]
    ],
    "hi": [
     [
      "काम आ पड़ना",
      "मोहताज हो जाना"
     ],
     [
      "सितमगर",
      "ज़ालिम"
     ]
    ],
    "ur": [
     [
      "کام آ پڑنا",
      "محتاج ہو جانا"
     ],
     [
      "ستم گر",
      "ظالم"
     ]
    ]
   }
  },
  {
   "en": "There is simply nothing left in my heart — otherwise I would not hold back from speaking, whether my head went for it or not. Had any spirit remained in him, he would have spoken out regardless of the cost; but he is utterly spent.",
   "hi": "हमारे जी में अब कुछ (हौसला) बचा ही नहीं, वगरना हम — सर जाए या रहे — कहे बग़ैर न रहते। अगर ज़रा भी दम बाक़ी होता तो वो बोल ही देते, चाहे इसके लिए जान ही क्यों न जाती; पर अब तो ख़ाली हो चुके हैं।",
   "ur": "ہمارے جی میں اب کچھ (حوصلہ) بچا ہی نہیں، ورنہ ہم — سر جائے یا رہے — کہے بغیر نہ رہتے۔ اگر ذرا بھی دم باقی ہوتا تو وہ بول ہی دیتے، چاہے اس کے لیے جان ہی کیوں نہ جاتی؛ پر اب تو خالی ہو چکے ہیں۔",
   "words": {
    "en": [
     [
      "ji mein kuchh hona",
      "to have spirit/courage in one"
     ],
     [
      "sar jaye",
      "the head to be lost (killed)"
     ]
    ],
    "hi": [
     [
      "जी में कुछ होना",
      "हौसला/दम होना"
     ],
     [
      "सर जाए",
      "सर क़लम हो, जान जाए"
     ]
    ],
    "ur": [
     [
      "جی میں کچھ ہونا",
      "حوصلہ/دم ہونا"
     ],
     [
      "سر جائے",
      "سر قلم ہو، جان جائے"
     ]
    ]
   }
  },
  {
   "en": "I will not give up worshipping that infidel idol, even if the world will not leave off calling me an infidel for it. He will keep adoring the 'kafir' beloved, and accepts that people will brand him a kafir in turn.",
   "hi": "मैं उस बुत-ए-काफ़िर (काफ़िर सनम) का पूजना न छोड़ूँगा, चाहे ख़ल्क़ (दुनिया) मुझे काफ़िर कहे बग़ैर न छोड़े। वो उस ‘काफ़िर’ महबूब की परस्तिश नहीं छोड़ेंगे, भले दुनिया उन्हें भी काफ़िर कहती रहे।",
   "ur": "میں اس بتِ کافر (کافر صنم) کا پوجنا نہ چھوڑوں گا، چاہے خلق (دنیا) مجھے کافر کہے بغیر نہ چھوڑے۔ وہ اس ‘کافر’ محبوب کی پرستش نہیں چھوڑیں گے، بھلے دنیا انہیں بھی کافر کہتی رہے۔",
   "words": {
    "en": [
     [
      "but-e-kafir",
      "the infidel idol (the beloved)"
     ],
     [
      "khalq",
      "people, the world"
     ],
     [
      "kafir",
      "an infidel"
     ]
    ],
    "hi": [
     [
      "बुत-ए-काफ़िर",
      "काफ़िर सनम (महबूब)"
     ],
     [
      "ख़ल्क़",
      "लोग, दुनिया"
     ],
     [
      "काफ़र",
      "काफ़िर, नास्तिक"
     ]
    ],
    "ur": [
     [
      "بتِ کافر",
      "کافر صنم (محبوب)"
     ],
     [
      "خلق",
      "لوگ، دنیا"
     ],
     [
      "کافر",
      "کافر، منکر"
     ]
    ]
   }
  },
  {
   "en": "Her aim is coquetry and amorous glancing — yet in conversation her work does not get done without mentioning dagger and knife. Her real intent is flirtation, but her very talk is laced with threats of blade and dagger; cruelty runs through her charm.",
   "hi": "मक़सद तो नाज़-ओ-ग़म्ज़ा (अदा और नाज़) है, पर गुफ़्तुगू में उसका काम दशना-ओ-ख़ंजर (छुरी-ख़ंजर) कहे बग़ैर चलता ही नहीं। चाहती तो नाज़-ओ-अदा है, पर उसकी बात छुरी-ख़ंजर के ज़िक्र बिना पूरी नहीं होती — नाज़ में भी सितम घुला।",
   "ur": "مقصد تو ناز و غمزہ (ادا اور ناز) ہے، پر گفتگو میں اس کا کام دشنہ و خنجر (چھری خنجر) کہے بغیر چلتا ہی نہیں۔ چاہتی تو ناز و ادا ہے، پر اس کی بات چھری خنجر کے ذکر بنا پوری نہیں ہوتی — ناز میں بھی ستم گھلا۔",
   "words": {
    "en": [
     [
      "naz-o-ghamza",
      "coquetry and amorous glancing"
     ],
     [
      "guftugu",
      "conversation"
     ],
     [
      "dashna-o-khanjar",
      "dagger and knife"
     ]
    ],
    "hi": [
     [
      "नाज़-ओ-ग़म्ज़ा",
      "नाज़ और नख़रा/निगाह"
     ],
     [
      "गुफ़्तुगू",
      "बातचीत"
     ],
     [
      "दशना-ओ-ख़ंजर",
      "छुरी और ख़ंजर"
     ]
    ],
    "ur": [
     [
      "ناز و غمزہ",
      "ناز اور نخرہ/نگاہ"
     ],
     [
      "گفتگو",
      "بات چیت"
     ],
     [
      "دشنہ و خنجر",
      "چھری اور خنجر"
     ]
    ]
   }
  },
  {
   "en": "However much there be talk of the direct vision of Truth, it does not come off without mentioning wine and cup. Even the loftiest discourse on witnessing the Divine will not work without the imagery of wine and goblet — mystic intoxication.",
   "hi": "चाहे कितनी ही मुशाहिदा-ए-हक़ (हक़/ख़ुदा के दीदार) की गुफ़्तुगू हो, बादा-ओ-साग़र (मय और प्याला) कहे बग़ैर बात बनती नहीं। हक़ के दीदार की ऊँची बात भी मय और जाम (सूफ़ियाना मस्ती) के इस्तआरे बिना मुकम्मल नहीं होती।",
   "ur": "چاہے کتنی ہی مشاہدۂ حق (حق/خدا کے دیدار) کی گفتگو ہو، بادہ و ساغر (مے اور پیالہ) کہے بغیر بات بنتی نہیں۔ حق کے دیدار کی اونچی بات بھی مے اور جام (صوفیانہ مستی) کے استعارے بنا مکمل نہیں ہوتی۔",
   "words": {
    "en": [
     [
      "mushahida-e-haq",
      "the direct vision of Truth/God"
     ],
     [
      "bada-o-saghar",
      "wine and cup"
     ]
    ],
    "hi": [
     [
      "मुशाहिदा-ए-हक़",
      "हक़/ख़ुदा का दीदार"
     ],
     [
      "बादा-ओ-साग़र",
      "मय और प्याला"
     ]
    ],
    "ur": [
     [
      "مشاہدۂ حق",
      "حق/خدا کا دیدار"
     ],
     [
      "بادہ و ساغر",
      "مے اور پیالہ"
     ]
    ]
   }
  },
  {
   "en": "I am deaf, so the attention shown me ought to be doubled — I do not catch a thing unless it is said twice. A playful plea: his deafness entitles him to double kindness, since she must repeat everything for him to hear.",
   "hi": "मैं बहरा हूँ, सो इल्तिफ़ात (तवज्जोह/मेहरबानी) दूना होना चाहिए; मैं बात मुकर्रर (दोबारा) कहे बग़ैर सुनता ही नहीं। एक शरारती गुज़ारिश: बहरेपन के नाते दुगनी तवज्जोह का हक़, क्योंकि हर बात दोहरानी पड़ेगी।",
   "ur": "میں بہرا ہوں، سو التفات (توجہ/مہربانی) دونا ہونا چاہیے؛ میں بات مکرر (دوبارہ) کہے بغیر سنتا ہی نہیں۔ ایک شرارتی گزارش: بہرے پن کے ناتے دگنی توجہ کا حق، کیونکہ ہر بات دہرانی پڑے گی۔",
   "words": {
    "en": [
     [
      "bahra",
      "deaf"
     ],
     [
      "iltifat",
      "kindness, attention"
     ],
     [
      "mukarrar",
      "repeated, again"
     ]
    ],
    "hi": [
     [
      "बहरा",
      "श्रवण-बाधित"
     ],
     [
      "इल्तिफ़ात",
      "तवज्जोह, मेहरबानी"
     ],
     [
      "मुकर्रर",
      "दोबारा"
     ]
    ],
    "ur": [
     [
      "بہرا",
      "بہرا"
     ],
     [
      "التفات",
      "توجہ، مہربانی"
     ],
     [
      "مکرر",
      "دوبارہ"
     ]
    ]
   }
  },
  {
   "en": "Ghalib, do not keep petitioning her again and again in her presence; your whole condition is plain to her without your saying a word. The closing verse: stop pleading repeatedly — she already sees your state clearly.",
   "hi": "ग़ालिब, हुज़ूर (महबूब के सामने) बार-बार अर्ज़ (गुज़ारिश) मत कर; तेरा सारा हाल उन पर कहे बग़ैर ही ज़ाहिर है। मक़ता: बार-बार मिन्नत मत करो — तुम्हारी पूरी कैफ़ियत उसे बिन कहे ही मालूम है।",
   "ur": "غالب، حضور (محبوب کے سامنے) بار بار عرض (گزارش) مت کر؛ تیرا سارا حال ان پر کہے بغیر ہی ظاہر ہے۔ مقطع: بار بار منت مت کرو — تمہاری پوری کیفیت اسے بن کہے ہی معلوم ہے۔",
   "words": {
    "en": [
     [
      "huzur",
      "the presence (of the beloved)"
     ],
     [
      "arz",
      "a petition, submission"
     ],
     [
      "zahir",
      "evident, plain"
     ]
    ],
    "hi": [
     [
      "हुज़ूर",
      "महबूब की मौजूदगी"
     ],
     [
      "अर्ज़",
      "गुज़ारिश, निवेदन"
     ],
     [
      "ज़ाहिर",
      "स्पष्ट, प्रकट"
     ]
    ],
    "ur": [
     [
      "حضور",
      "محبوب کی موجودگی"
     ],
     [
      "عرض",
      "گزارش، درخواست"
     ],
     [
      "ظاہر",
      "ظاہر، عیاں"
     ]
    ]
   }
  }
 ],
 "194": [
  {
   "en": "If there was a delay, there was some cause for the delay too; you were on your way, but something was holding back the reins. An indulgent excuse for the beloved's lateness: she had set out, but some restraint checked her. The opening verse.",
   "hi": "ताख़ीर (देर) हुई तो कुछ बाइस-ए-ताख़ीर (देर की वजह) भी था; आप आ तो रहे थे, मगर कोई इनाँ-गीर (लगाम थामने वाला) भी था। महबूब की देर का नरम बहाना: वो चल तो पड़े थे, पर किसी ने रोक लिया। मतला।",
   "ur": "تاخیر (دیر) ہوئی تو کچھ باعثِ تاخیر (دیر کی وجہ) بھی تھا؛ آپ آ تو رہے تھے، مگر کوئی عناں گیر (لگام تھامنے والا) بھی تھا۔ محبوب کی دیر کا نرم بہانہ: وہ چل تو پڑے تھے، پر کسی نے روک لیا۔ مطلع۔",
   "words": {
    "en": [
     [
      "taakhir",
      "delay"
     ],
     [
      "bais",
      "a cause, a reason"
     ],
     [
      "inan-gir",
      "one who holds the reins, a restrainer"
     ]
    ],
    "hi": [
     [
      "ताख़ीर",
      "देर, विलंब"
     ],
     [
      "बाइस",
      "वजह, सबब"
     ],
     [
      "इनाँ-गीर",
      "लगाम थामने वाला"
     ]
    ],
    "ur": [
     [
      "تاخیر",
      "دیر، تاخیر"
     ],
     [
      "باعث",
      "وجہ، سبب"
     ],
     [
      "عناں گیر",
      "لگام تھامنے والا"
     ]
    ]
   }
  },
  {
   "en": "It is unjust of me to complain to you of my ruin; in it there was also a tincture of the goodness of my own fate. He should not blame her for his destruction — part of it was, after all, the working of his own destiny.",
   "hi": "तुम से अपनी तबाही का गिला बेजा (नाहक़) है; उसमें कुछ शाइब-ए-ख़ूबी-ए-तक़दीर (तक़दीर की ख़ूबी की आमेज़िश) भी था। अपनी बर्बादी का इल्ज़ाम तुम पर रखना ठीक नहीं; उसमें मेरी अपनी क़िस्मत का भी हाथ था।",
   "ur": "تم سے اپنی تباہی کا گلہ بے جا (ناحق) ہے؛ اس میں کچھ شائبۂ خوبیِ تقدیر (تقدیر کی خوبی کی آمیزش) بھی تھا۔ اپنی بربادی کا الزام تم پر رکھنا ٹھیک نہیں؛ اس میں میری اپنی قسمت کا بھی ہاتھ تھا۔",
   "words": {
    "en": [
     [
      "beja",
      "unjust, improper"
     ],
     [
      "shaiba",
      "a tinge, an admixture"
     ],
     [
      "khubi-e-taqdir",
      "the goodness/working of fate"
     ]
    ],
    "hi": [
     [
      "बेजा",
      "नाहक़, ग़लत"
     ],
     [
      "शाइब",
      "आमेज़िश, मिलावट की झलक"
     ],
     [
      "ख़ूबी-ए-तक़दीर",
      "तक़दीर की ख़ूबी"
     ]
    ],
    "ur": [
     [
      "بے جا",
      "ناحق، غلط"
     ],
     [
      "شائبہ",
      "آمیزش، جھلک"
     ],
     [
      "خوبیِ تقدیر",
      "تقدیر کی خوبی"
     ]
    ]
   }
  },
  {
   "en": "If you have forgotten me, let me give you a clue: once, among your saddle-straps, there was a certain quarry too. He reminds the beloved-huntress that he was once her captured prey, tied to the thong of her saddle.",
   "hi": "अगर तू मुझे भूल गया हो तो पता बता दूँ: कभी तेरे फ़ितराक (शिकार बाँधने की तसमे) में कोई नख़चीर (शिकार) भी था। वो शिकारी महबूब को याद दिलाते हैं कि कभी वो भी उसका फँसाया शिकार था, ज़ीन के तसमे से बँधा।",
   "ur": "اگر تو مجھے بھول گیا ہو تو پتا بتا دوں: کبھی تیرے فتراک (شکار باندھنے کی تسمے) میں کوئی نخچیر (شکار) بھی تھا۔ وہ شکاری محبوب کو یاد دلاتے ہیں کہ کبھی وہ بھی اس کا پھنسایا شکار تھا، زین کے تسمے سے بندھا۔",
   "words": {
    "en": [
     [
      "fitrak",
      "the saddle-thong on which hunters tie game"
     ],
     [
      "nakhchir",
      "quarry, hunted game"
     ]
    ],
    "hi": [
     [
      "फ़ितराक",
      "शिकार बाँधने का तसमा"
     ],
     [
      "नख़चीर",
      "शिकार, अहेर"
     ]
    ],
    "ur": [
     [
      "فتراک",
      "شکار باندھنے کا تسمہ"
     ],
     [
      "نخچیر",
      "شکار، اہیر"
     ]
    ]
   }
  },
  {
   "en": "In your prison, your wild one still holds only that same memory of your tresses; yes, there was also a little grief at the heavy burden of the chain. Imprisoned and crazed, he dwells on her curls; the weight of his actual chain troubles him only a little — the true chain is her hair.",
   "hi": "तेरी क़ैद में तेरे वहशी (दीवाने) को वही ज़ुल्फ़ की याद है; हाँ, कुछ इक रंज-ए-गिराँ-बारी-ए-ज़ंजीर (ज़ंजीर के बोझ का ग़म) भी था। क़ैद-ओ-जुनून में भी उसे तेरी ज़ुल्फ़ याद है; असली ज़ंजीर तो वही ज़ुल्फ़, लोहे की ज़ंजीर का बोझ ज़रा-सा ही खलता है।",
   "ur": "تیری قید میں تیرے وحشی (دیوانے) کو وہی زلف کی یاد ہے؛ ہاں، کچھ اک رنجِ گراں باریِ زنجیر (زنجیر کے بوجھ کا غم) بھی تھا۔ قید و جنون میں بھی اسے تیری زلف یاد ہے؛ اصلی زنجیر تو وہی زلف، لوہے کی زنجیر کا بوجھ ذرا سا ہی کھلتا ہے۔",
   "words": {
    "en": [
     [
      "wahshi",
      "a wild/mad one"
     ],
     [
      "ranj",
      "grief"
     ],
     [
      "giran-bari",
      "heaviness, a heavy burden"
     ],
     [
      "zanjir",
      "a chain"
     ]
    ],
    "hi": [
     [
      "वहशी",
      "दीवाना, जंगली"
     ],
     [
      "रंज",
      "ग़म, दुख"
     ],
     [
      "गिराँ-बारी",
      "बोझ का भारीपन"
     ],
     [
      "ज़ंजीर",
      "बेड़ी, ज़ंजीर"
     ]
    ],
    "ur": [
     [
      "وحشی",
      "دیوانہ، جنگلی"
     ],
     [
      "رنج",
      "غم، دکھ"
     ],
     [
      "گراں باری",
      "بوجھ کا بھاری پن"
     ],
     [
      "زنجیر",
      "بیڑی، زنجیر"
     ]
    ]
   }
  },
  {
   "en": "So what if a flash of lightning streaked before my eyes? You should have spoken — for I was thirsty-lipped for your words too. A fleeting dazzle was not enough; he craved her conversation, not merely the lightning-glimpse of her.",
   "hi": "बिजली एक कौंध आँखों के आगे गई तो क्या? बात तो करते, कि मैं लब-तिश्ना-ए-तक़रीर (बातचीत का प्यासा) भी था। महज़ चौंध काफ़ी नहीं थी; उसे सिर्फ़ झलक नहीं, उसकी गुफ़्तगू की प्यास थी।",
   "ur": "بجلی ایک کوند آنکھوں کے آگے گئی تو کیا؟ بات تو کرتے، کہ میں لب تشنۂ تقریر (بات چیت کا پیاسا) بھی تھا۔ محض چوند کافی نہیں تھی؛ اسے صرف جھلک نہیں، اس کی گفتگو کی پیاس تھی۔",
   "words": {
    "en": [
     [
      "kaund",
      "a flash, a streak"
     ],
     [
      "lab-tishna",
      "thirsty-lipped"
     ],
     [
      "taqrir",
      "speech, talk"
     ]
    ],
    "hi": [
     [
      "कौंद",
      "चमक, कौंध"
     ],
     [
      "लब-तिश्ना",
      "प्यासे होंठ"
     ],
     [
      "तक़रीर",
      "बातचीत, कथन"
     ]
    ],
    "ur": [
     [
      "کوند",
      "چمک، کوند"
     ],
     [
      "لب تشنہ",
      "پیاسے ہونٹ"
     ],
     [
      "تقریر",
      "بات چیت، کہنا"
     ]
    ]
   }
  },
  {
   "en": "I called her a Yusuf, and she said nothing — just as well; had she taken offence, I would have deserved punishment too. He risked likening her beauty to Joseph's; luckily she let it pass, or he'd have merited chastisement.",
   "hi": "मैंने उसे यूसुफ़ कहा और उसने कुछ न कहा — ख़ैर हुई; अगर बिगड़ बैठती तो मैं लाइक़-ए-ताज़ीर (सज़ा के क़ाबिल) भी था। उसके हुस्न को यूसुफ़ से मिलाने का ख़तरा मोल लिया; शुक्र कि उसने बुरा न माना, वरना सज़ा का हक़दार था।",
   "ur": "میں نے اسے یوسف کہا اور اس نے کچھ نہ کہا — خیر ہوئی؛ اگر بگڑ بیٹھتی تو میں لائقِ تعزیر (سزا کے قابل) بھی تھا۔ اس کے حسن کو یوسف سے ملانے کا خطرہ مول لیا؛ شکر کہ اس نے برا نہ مانا، ورنہ سزا کا حق دار تھا۔",
   "words": {
    "en": [
     [
      "yusuf",
      "Joseph, proverbial for beauty"
     ],
     [
      "laiq-e-tazir",
      "deserving of punishment"
     ]
    ],
    "hi": [
     [
      "यूसुफ़",
      "हज़रत यूसुफ़, हुस्न की मिसाल"
     ],
     [
      "लाइक़-ए-ताज़ीर",
      "सज़ा के क़ाबिल"
     ]
    ],
    "ur": [
     [
      "یوسف",
      "حضرت یوسف، حسن کی مثال"
     ],
     [
      "لائقِ تعزیر",
      "سزا کے قابل"
     ]
    ]
   }
  },
  {
   "en": "Seeing the rival favoured, why should my heart not be cooled (in resignation)? I did lament — but I was also a seeker of its effect. Bitterly: watching the rival succeed, his heart settles into cold acceptance; his laments, after all, were aimed at an effect they never produced.",
   "hi": "ग़ैर (रक़ीब) को (नवाज़ा) देखकर कलेजा क्यों न ठंडा हो? नाला तो करता था, वले (पर) तालिब-ए-तासीर (असर का तलबगार) भी था। रक़ीब की क़ुर्बत देखकर दिल ठंडा (क़ाने) हो जाता है; फ़रियाद तो की, पर उसका मक़सद असर था — जो न हुआ।",
   "ur": "غیر (رقیب) کو (نوازا) دیکھ کر کلیجا کیوں نہ ٹھنڈا ہو؟ نالہ تو کرتا تھا، ولے (پر) طالبِ تاثیر (اثر کا طلب گار) بھی تھا۔ رقیب کی قربت دیکھ کر دل ٹھنڈا (قانع) ہو جاتا ہے؛ فریاد تو کی، پر اس کا مقصد اثر تھا — جو نہ ہوا۔",
   "words": {
    "en": [
     [
      "kaleja thanda hona",
      "the heart to be cooled/satisfied"
     ],
     [
      "nala",
      "a lament"
     ],
     [
      "talib-e-tasir",
      "a seeker of effect"
     ]
    ],
    "hi": [
     [
      "कलेजा ठंडा होना",
      "दिल का क़रार/संतोष पाना"
     ],
     [
      "नाला",
      "फ़रियाद, कराह"
     ],
     [
      "तालिब-ए-तासीर",
      "असर का तलबगार"
     ]
    ],
    "ur": [
     [
      "کلیجا ٹھنڈا ہونا",
      "دل کا قرار/تسکین"
     ],
     [
      "نالہ",
      "فریاد، کراہ"
     ],
     [
      "طالبِ تاثیر",
      "اثر کا طلب گار"
     ]
    ]
   }
  },
  {
   "en": "There is no shame in the profession — do not single out Farhad for the name; among us distracted-headed ones, he was just one young chief. Love's madness is an honourable 'trade'; don't name only Farhad, for in the guild of the love-crazed he was merely one youthful leader among many.",
   "hi": "इस पेशे (इश्क़/जुनून) में कोई ऐब नहीं; सिर्फ़ फ़रहाद का नाम मत लीजिए — हम ही आशुफ़्ता-सरों (दीवाने-सरों) में वो एक जवाँ-मीर (नौजवान सरदार) भी था। इश्क़ की दीवानगी बा-इज़्ज़त पेशा है; अकेले फ़रहाद को मत गिनो — दीवानों की जमात में वो बस एक नौजवान सरदार था।",
   "ur": "اس پیشے (عشق/جنون) میں کوئی عیب نہیں؛ صرف فرہاد کا نام مت لیجیے — ہم ہی آشفتہ سروں (دیوانہ سروں) میں وہ ایک جواں میر (نوجوان سردار) بھی تھا۔ عشق کی دیوانگی باعزت پیشہ ہے؛ اکیلے فرہاد کو مت گنو — دیوانوں کی جماعت میں وہ بس ایک نوجوان سردار تھا۔",
   "words": {
    "en": [
     [
      "pesha",
      "a profession, a trade"
     ],
     [
      "farhad",
      "the legendary mountain-carving lover"
     ],
     [
      "ashufta-saran",
      "the distracted-headed, the mad"
     ],
     [
      "jawan-mir",
      "a young chief/leader"
     ]
    ],
    "hi": [
     [
      "पेशा",
      "पेशा, धंधा"
     ],
     [
      "फ़रहाद",
      "पहाड़ काटने वाला आशिक़ फ़रहाद"
     ],
     [
      "आशुफ़्ता-सराँ",
      "दीवाने-सर वाले"
     ],
     [
      "जवाँ-मीर",
      "नौजवान सरदार"
     ]
    ],
    "ur": [
     [
      "پیشہ",
      "پیشہ، دھندا"
     ],
     [
      "فرہاد",
      "پہاڑ کاٹنے والا عاشق فرہاد"
     ],
     [
      "آشفتہ سراں",
      "دیوانہ سر والے"
     ],
     [
      "جواں میر",
      "نوجوان سردار"
     ]
    ]
   }
  },
  {
   "en": "I stood ready to die; she didn't come near — so be it; after all, was there even a single arrow left in that coquette's quiver? He waited to be slain; she kept her distance — perhaps because the quiver of her cruel glances was by now empty.",
   "hi": "मैं मरने को खड़ा था, वो पास न आई — न सही; आख़िर उस शोख़ के तरकश (भाथे) में कोई तीर भी तो था? वो क़त्ल होने को तैयार खड़े रहे, वो न आई — शायद इसलिए कि उसके (नज़रों के) तरकश में अब कोई तीर बाक़ी न था।",
   "ur": "میں مرنے کو کھڑا تھا، وہ پاس نہ آئی — نہ سہی؛ آخر اس شوخ کے ترکش (بھاتھے) میں کوئی تیر بھی تو تھا؟ وہ قتل ہونے کو تیار کھڑے رہے، وہ نہ آئی — شاید اس لیے کہ اس کے (نظروں کے) ترکش میں اب کوئی تیر باقی نہ تھا۔",
   "words": {
    "en": [
     [
      "shokh",
      "a coquette"
     ],
     [
      "tarkash",
      "a quiver"
     ],
     [
      "tir",
      "an arrow"
     ]
    ],
    "hi": [
     [
      "शोख़",
      "चंचल महबूब"
     ],
     [
      "तरकश",
      "भाथा, तीरदान"
     ],
     [
      "तीर",
      "बाण"
     ]
    ],
    "ur": [
     [
      "شوخ",
      "شوخ محبوب"
     ],
     [
      "ترکش",
      "ترکش، تیر دان"
     ],
     [
      "تیر",
      "تیر"
     ]
    ]
   }
  },
  {
   "en": "We are seized unjustly for what the angels wrote — was any human of ours even present at the time of that writing? He protests being held to account for the recording angels' ledger of deeds: no human witnessed the writing, so how can it be fair? A famous verse.",
   "hi": "फ़रिश्तों के लिखे पर हम ना-हक़ (बेजा) पकड़े जाते हैं — भला उस दम-ए-तहरीर (लिखते वक़्त) हमारा कोई आदमी (गवाह) भी था? वो किराम-कातिबीन के आमालनामे पर पकड़े जाने को नाइंसाफ़ी कहते हैं: लिखते वक़्त कोई इंसानी गवाह न था, तो ये कैसा इंसाफ़? मशहूर शेर।",
   "ur": "فرشتوں کے لکھے پر ہم ناحق (بے جا) پکڑے جاتے ہیں — بھلا اس دمِ تحریر (لکھتے وقت) ہمارا کوئی آدمی (گواہ) بھی تھا؟ وہ کرام کاتبین کے اعمال نامے پر پکڑے جانے کو ناانصافی کہتے ہیں: لکھتے وقت کوئی انسانی گواہ نہ تھا، تو یہ کیسا انصاف؟ مشہور شعر۔",
   "words": {
    "en": [
     [
      "farishton ke likhe",
      "what the (recording) angels wrote"
     ],
     [
      "na-haq",
      "unjustly"
     ],
     [
      "dam-e-tahrir",
      "at the moment of writing"
     ]
    ],
    "hi": [
     [
      "फ़रिश्तों के लिखे",
      "फ़रिश्तों का लिखा (आमालनामा)"
     ],
     [
      "ना-हक़",
      "नाहक़, बेजा"
     ],
     [
      "दम-ए-तहरीर",
      "लिखते वक़्त"
     ]
    ],
    "ur": [
     [
      "فرشتوں کے لکھے",
      "فرشتوں کا لکھا (اعمال نامہ)"
     ],
     [
      "ناحق",
      "ناحق، بے جا"
     ],
     [
      "دمِ تحریر",
      "لکھتے وقت"
     ]
    ]
   }
  },
  {
   "en": "You are not the only master of Urdu verse, Ghalib; they say that in an earlier age there was a certain Mir too. The legendary closing verse — a gracious self-deprecation acknowledging the great Mir Taqi Mir as a master who came before him.",
   "hi": "रेख़्ते (उर्दू शायरी) के तुम्हीं अकेले उस्ताद नहीं हो, ग़ालिब; कहते हैं कि पिछले ज़माने में कोई ‘मीर’ भी था। मशहूर मक़ता — एक शाइस्ता ख़ाकसारी, जिसमें वो अपने से पहले के बड़े उस्ताद मीर तक़ी मीर को तस्लीम करते हैं।",
   "ur": "ریختے (اردو شاعری) کے تمہیں اکیلے استاد نہیں ہو، غالب؛ کہتے ہیں کہ پچھلے زمانے میں کوئی ‘میر’ بھی تھا۔ مشہور مقطع — ایک شائستہ خاکساری، جس میں وہ اپنے سے پہلے کے بڑے استاد میر تقی میر کو تسلیم کرتے ہیں۔",
   "words": {
    "en": [
     [
      "rekhta",
      "early Urdu verse"
     ],
     [
      "ustad",
      "a master"
     ],
     [
      "mir",
      "Mir Taqi Mir, the earlier master poet"
     ]
    ],
    "hi": [
     [
      "रेख़्ता",
      "शुरुआती उर्दू शायरी"
     ],
     [
      "उस्ताद",
      "गुरु, माहिर"
     ],
     [
      "मीर",
      "मीर तक़ी मीर (पुराने उस्ताद)"
     ]
    ],
    "ur": [
     [
      "ریختہ",
      "ابتدائی اردو شاعری"
     ],
     [
      "استاد",
      "استاد، ماہر"
     ],
     [
      "میر",
      "میر تقی میر (پرانے استاد)"
     ]
    ]
   }
  }
 ],
 "196": [
  {
   "en": "If a few more days of life remain, so be it — in my own heart I have resolved on something else. Even granting that some life is left, he has privately made up his mind on a different course. The opening verse.",
   "hi": "अगर कुछ दिन ज़िंदगानी और बाक़ी है, तो भी — अपने जी में हम ने कुछ और ही ठान रखा है। माना थोड़ी ज़िंदगी बची हो, पर दिल में उन्होंने कोई और ही फ़ैसला कर लिया है। मतला।",
   "ur": "اگر کچھ دن زندگانی اور باقی ہے، تو بھی — اپنے جی میں ہم نے کچھ اور ہی ٹھان رکھا ہے۔ مانا تھوڑی زندگی بچی ہو، پر دل میں انہوں نے کوئی اور ہی فیصلہ کر لیا ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "zindagani",
      "life"
     ],
     [
      "thani",
      "resolved, determined"
     ]
    ],
    "hi": [
     [
      "ज़िंदगानी",
      "ज़िंदगी"
     ],
     [
      "ठानी",
      "निश्चय किया"
     ]
    ],
    "ur": [
     [
      "زندگانی",
      "زندگی"
     ],
     [
      "ٹھانی",
      "ارادہ کیا"
     ]
    ]
   }
  },
  {
   "en": "Where in the fire of hell is a heat like this? The burning of my hidden griefs is something else altogether. Even hellfire is nothing beside the heat of his secret, unspoken sorrows.",
   "hi": "आतिश-ए-दोज़ख़ (दोज़ख़ की आग) में ये गर्मी कहाँ? सोज़-ए-ग़म-हा-ए-निहानी (छुपे ग़मों की जलन) तो कुछ और ही है। दोज़ख़ की आग भी उनके पोशीदा ग़मों की तपिश के आगे कुछ नहीं।",
   "ur": "آتشِ دوزخ (دوزخ کی آگ) میں یہ گرمی کہاں؟ سوزِ غم ہائے نہانی (چھپے غموں کی جلن) تو کچھ اور ہی ہے۔ دوزخ کی آگ بھی ان کے پوشیدہ غموں کی تپش کے آگے کچھ نہیں۔",
   "words": {
    "en": [
     [
      "atish-e-dozakh",
      "the fire of hell"
     ],
     [
      "soz",
      "burning"
     ],
     [
      "gham-ha-e-nihani",
      "hidden griefs"
     ]
    ],
    "hi": [
     [
      "आतिश-ए-दोज़ख़",
      "दोज़ख़ की आग"
     ],
     [
      "सोज़",
      "जलन, तपिश"
     ],
     [
      "ग़म-हा-ए-निहानी",
      "छुपे हुए ग़म"
     ]
    ],
    "ur": [
     [
      "آتشِ دوزخ",
      "دوزخ کی آگ"
     ],
     [
      "سوز",
      "جلن، تپش"
     ],
     [
      "غم ہائے نہانی",
      "چھپے ہوئے غم"
     ]
    ]
   }
  },
  {
   "en": "Many a time I have seen her displeasures; but this time the coldness is something else. He has weathered her sulks often before, yet this estrangement feels graver than any.",
   "hi": "उनकी रंजिशें (नाराज़गियाँ) बार-बार देखी हैं; पर इस बार की सरगिरानी (बे-रुख़ी) कुछ और ही है। उनके रूठने से वो वाक़िफ़ हैं, पर इस दफ़ा की ख़फ़गी ज़्यादा गहरी लगती है।",
   "ur": "ان کی رنجشیں (ناراضگیاں) بار بار دیکھی ہیں؛ پر اس بار کی سرگرانی (بے رخی) کچھ اور ہی ہے۔ ان کے روٹھنے سے وہ واقف ہیں، پر اس دفعہ کی خفگی زیادہ گہری لگتی ہے۔",
   "words": {
    "en": [
     [
      "ranjish",
      "displeasure, a grudge"
     ],
     [
      "sargirani",
      "coldness, aloofness"
     ]
    ],
    "hi": [
     [
      "रंजिश",
      "नाराज़गी, मनमुटाव"
     ],
     [
      "सरगिरानी",
      "बे-रुख़ी, ख़फ़गी"
     ]
    ],
    "ur": [
     [
      "رنجش",
      "ناراضگی، رنجش"
     ],
     [
      "سرگرانی",
      "بے رخی، خفگی"
     ]
    ]
   }
  },
  {
   "en": "Having handed over the letter, the messenger keeps watching my face — surely there is some further spoken message besides. The courier lingers, eyeing him, as though a verbal message is being withheld or awaited.",
   "hi": "ख़त देकर नामा-बर (क़ासिद) मेरा मुँह ताक रहा है — कुछ तो पैग़ाम-ए-ज़बानी (ज़बानी संदेश) और भी है। क़ासिद ख़त देकर भी चेहरा देखता रहता है, गोया कोई ज़बानी पैग़ाम बाक़ी हो।",
   "ur": "خط دے کر نامہ بر (قاصد) میرا منہ تاک رہا ہے — کچھ تو پیغامِ زبانی (زبانی پیغام) اور بھی ہے۔ قاصد خط دے کر بھی چہرہ دیکھتا رہتا ہے، گویا کوئی زبانی پیغام باقی ہو۔",
   "words": {
    "en": [
     [
      "nama-bar",
      "a messenger"
     ],
     [
      "paigham-e-zabani",
      "a verbal/spoken message"
     ]
    ],
    "hi": [
     [
      "नामा-बर",
      "क़ासिद, संदेशवाहक"
     ],
     [
      "पैग़ाम-ए-ज़बानी",
      "ज़बानी संदेश"
     ]
    ],
    "ur": [
     [
      "نامہ بر",
      "قاصد"
     ],
     [
      "پیغامِ زبانی",
      "زبانی پیغام"
     ]
    ]
   }
  },
  {
   "en": "The stars are often the cutters-short of lifespans — but that heavenly calamity is something else again. The stars may shorten lives, yet she, the 'heavenly affliction,' is a far greater disaster than they.",
   "hi": "नुजूम (सितारे) अक्सर क़ाता-ए-एमार (उम्रें काटने वाले) होते हैं; पर वो बला-ए-आसमानी (आसमानी आफ़त) कुछ और ही है। सितारे उम्र घटाते होंगे, पर वो ‘आसमानी आफ़त’ (महबूब) उनसे बड़ी बला है।",
   "ur": "نجوم (ستارے) اکثر قاطعِ اعمار (عمریں کاٹنے والے) ہوتے ہیں؛ پر وہ بلائے آسمانی (آسمانی آفت) کچھ اور ہی ہے۔ ستارے عمر گھٹاتے ہوں گے، پر وہ ‘آسمانی آفت’ (محبوب) ان سے بڑی بلا ہے۔",
   "words": {
    "en": [
     [
      "qata-e-a'mar",
      "cutter-short of lifespans"
     ],
     [
      "nujum",
      "the stars"
     ],
     [
      "bala-e-asmani",
      "a heavenly calamity"
     ]
    ],
    "hi": [
     [
      "क़ाता-ए-एमार",
      "उम्रें काटने वाला"
     ],
     [
      "नुजूम",
      "सितारे"
     ],
     [
      "बला-ए-आसमानी",
      "आसमानी आफ़त"
     ]
    ],
    "ur": [
     [
      "قاطعِ اعمار",
      "عمریں کاٹنے والا"
     ],
     [
      "نجوم",
      "ستارے"
     ],
     [
      "بلائے آسمانی",
      "آسمانی آفت"
     ]
    ]
   }
  },
  {
   "en": "All the afflictions are over and done with, Ghalib; only one — a sudden death — remains. The closing verse: every calamity has already passed; one last thing, an unlooked-for death, is still to come.",
   "hi": "ग़ालिब, सब बलाएँ (आफ़तें) तमाम हो चुकीं; बस एक मर्ग-ए-ना-गहानी (अचानक मौत) और बाक़ी है। मक़ता: तमाम मुसीबतें गुज़र गईं; बस एक आख़िरी चीज़ — नागहानी मौत — आनी बाक़ी है।",
   "ur": "غالب، سب بلائیں (آفتیں) تمام ہو چکیں؛ بس ایک مرگِ ناگہانی (اچانک موت) اور باقی ہے۔ مقطع: تمام مصیبتیں گزر گئیں؛ بس ایک آخری چیز — ناگہانی موت — آنی باقی ہے۔",
   "words": {
    "en": [
     [
      "balayen",
      "afflictions, calamities"
     ],
     [
      "marg-e-na-gahani",
      "a sudden, unexpected death"
     ]
    ],
    "hi": [
     [
      "बलाएँ",
      "आफ़तें, मुसीबतें"
     ],
     [
      "मर्ग-ए-ना-गहानी",
      "अचानक मौत"
     ]
    ],
    "ur": [
     [
      "بلائیں",
      "آفتیں، مصیبتیں"
     ],
     [
      "مرگِ ناگہانی",
      "اچانک موت"
     ]
    ]
   }
  }
 ],
 "197": [
  {
   "en": "Though the moon's beauty is fine when it is at the full — finer still to me is my sun-faced beloved. He sets her above even the full moon: she has the moon's loveliness and the sun's brilliance at once.",
   "hi": "माना कि चाँद का हुस्न अपने कमाल पर अच्छा है — पर उससे बढ़कर मेरा सूरज-सा चेहरे वाला महबूब अच्छा है। वो महबूब को पूरे चाँद से भी ऊपर रखते हैं: उसमें चाँद की दिलकशी और सूरज की तजल्ली एक साथ है।",
   "ur": "مانا کہ چاند کا حُسن اپنے کمال پر اچھا ہے — پر اس سے بڑھ کر میرا سورج سا چہرے والا محبوب اچھا ہے۔ وہ محبوب کو پورے چاند سے بھی اوپر رکھتے ہیں: اس میں چاند کی دلکشی اور سورج کی تجلی ایک ساتھ ہے۔",
   "words": {
    "en": [
     [
      "husn-e-mah",
      "the beauty of the moon"
     ],
     [
      "ba-hangam-e-kamal",
      "at the moment of fullness/perfection"
     ],
     [
      "mah-e-khurshid-jamal",
      "a moon with sun-like beauty"
     ]
    ],
    "hi": [
     [
      "हुस्न-ए-मह",
      "चाँद का हुस्न"
     ],
     [
      "ब-हंगाम-ए-कमाल",
      "पूरे/उरूज के वक़्त"
     ],
     [
      "मह-ए-ख़ुर्शीद-जमाल",
      "सूरज जैसे हुस्न वाला चाँद"
     ]
    ],
    "ur": [
     [
      "حُسنِ مہ",
      "چاند کا حُسن"
     ],
     [
      "بہنگامِ کمال",
      "پورے/عروج کے وقت"
     ],
     [
      "مہِ خورشید جمال",
      "سورج جیسے حُسن والا چاند"
     ]
    ]
   }
  },
  {
   "en": "She gives no kiss, yet keeps her eye on my heart every moment — thinking to herself, if it comes free, the goods are worth having. Wry comedy: she won't give, but she will gladly take his heart for nothing.",
   "hi": "बोसा देती नहीं, और हर लम्हा दिल पर नज़र रखे है — जी ही जी में सोचती है कि मुफ़्त मिले तो माल अच्छा है। एक तंज़-भरा मज़ाह: देती कुछ नहीं, पर दिल मुफ़्त में लेने को तैयार है।",
   "ur": "بوسہ دیتی نہیں، اور ہر لمحہ دل پر نظر رکھے ہے — جی ہی جی میں سوچتی ہے کہ مفت ملے تو مال اچھا ہے۔ ایک طنز بھرا مزاح: دیتی کچھ نہیں، پر دل مفت میں لینے کو تیار ہے۔",
   "words": {
    "en": [
     [
      "bosa",
      "a kiss"
     ],
     [
      "lahza",
      "a moment"
     ],
     [
      "muft",
      "free, at no cost"
     ],
     [
      "mal",
      "goods, property"
     ]
    ],
    "hi": [
     [
      "बोसा",
      "चुंबन"
     ],
     [
      "लहज़ा",
      "पल"
     ],
     [
      "मुफ़्त",
      "बिना दाम"
     ],
     [
      "माल",
      "माल, जायदाद"
     ]
    ],
    "ur": [
     [
      "بوسہ",
      "چومنا"
     ],
     [
      "لحظہ",
      "پل"
     ],
     [
      "مفت",
      "بغیر دام"
     ],
     [
      "مال",
      "مال، جائیداد"
     ]
    ]
   }
  },
  {
   "en": "If it breaks, we can fetch another from the market — my clay cup is better than Jamshed's famed goblet. He prefers the humble, replaceable clay cup to the legendary magic goblet: the real and the ordinary over the fabled.",
   "hi": "टूट जाए तो बाज़ार से और ले आएँ — जमशेद के साग़र से मेरा मिट्टी का जाम अच्छा है। वो अदना, आसानी से बदला जाने वाला मिट्टी का प्याला उस दास्तानी जादुई जाम पर तरजीह देते हैं: असल और मामूली, अफ़सानवी पर भारी।",
   "ur": "ٹوٹ جائے تو بازار سے اور لے آئیں — جمشید کے ساغر سے میرا مٹی کا جام اچھا ہے۔ وہ ادنیٰ، آسانی سے بدلا جانے والا مٹی کا پیالہ اس داستانی جادوئی جام پر ترجیح دیتے ہیں: اصل اور معمولی، افسانوی پر بھاری۔",
   "words": {
    "en": [
     [
      "saghar-e-jam",
      "Jamshed's cup"
     ],
     [
      "jaam-e-sifal",
      "a cup of clay"
     ]
    ],
    "hi": [
     [
      "साग़र-ए-जम",
      "जमशेद का प्याला"
     ],
     [
      "जाम-ए-सिफ़ाल",
      "मिट्टी का प्याला"
     ]
    ],
    "ur": [
     [
      "ساغرِ جم",
      "جمشید کا پیالہ"
     ],
     [
      "جامِ سفال",
      "مٹی کا پیالہ"
     ]
    ]
   }
  },
  {
   "en": "If it is given unasked, the pleasure in it is far greater — that beggar is the good one who has no habit of asking. Grace that comes unbegged is sweeter, and true dignity lies in not having to ask at all.",
   "hi": "बे-माँगे मिल जाए तो उसमें मज़ा कहीं ज़्यादा है — वो गदा अच्छा है जिसे सवाल की आदत न हो। बिन माँगे मिली इनायत ज़्यादा मीठी है, और असल वक़ार न माँगने में है।",
   "ur": "بے مانگے مل جائے تو اس میں مزا کہیں زیادہ ہے — وہ گدا اچھا ہے جسے سوال کی عادت نہ ہو۔ بن مانگے ملی عنایت زیادہ میٹھی ہے، اور اصل وقار نہ مانگنے میں ہے۔",
   "words": {
    "en": [
     [
      "be-talab",
      "without asking, unrequested"
     ],
     [
      "gada",
      "a beggar"
     ],
     [
      "khu-e-saval",
      "the habit of begging"
     ]
    ],
    "hi": [
     [
      "बे-तलब",
      "बिना माँगे"
     ],
     [
      "गदा",
      "भिखारी"
     ],
     [
      "ख़ू-ए-सवाल",
      "माँगने की आदत"
     ]
    ],
    "ur": [
     [
      "بے طلب",
      "بغیر مانگے"
     ],
     [
      "گدا",
      "بھکاری"
     ],
     [
      "خوئے سوال",
      "مانگنے کی عادت"
     ]
    ]
   }
  },
  {
   "en": "The glow that comes to my face at the sight of her — she takes it to mean the patient is doing well. A lover's dramatic irony: his lovesick flush at seeing her, which is really the fever of love, she misreads as recovery.",
   "hi": "उन्हें देखकर जो मुँह पर रौनक़ आ जाती है — वो समझती हैं कि बीमार का हाल अच्छा है। इश्क़ की तल्ख़ ज़राफ़त: उन्हें देखकर जो चेहरे पर सुर्ख़ी आती है, वो असल में इश्क़ का बुख़ार है, जिसे महबूब सेहत समझ लेती है।",
   "ur": "انہیں دیکھ کر جو منہ پر رونق آ جاتی ہے — وہ سمجھتی ہیں کہ بیمار کا حال اچھا ہے۔ عشق کی تلخ ظرافت: انہیں دیکھ کر جو چہرے پر سرخی آتی ہے، وہ اصل میں عشق کا بخار ہے، جسے محبوب صحت سمجھ لیتی ہے۔",
   "words": {
    "en": [
     [
      "raunaq",
      "glow, bloom, brightness"
     ],
     [
      "bimar",
      "a patient, a sick one"
     ]
    ],
    "hi": [
     [
      "रौनक़",
      "चमक, सुर्ख़ी"
     ],
     [
      "बीमार",
      "रोगी, मरीज़"
     ]
    ],
    "ur": [
     [
      "رونق",
      "چمک، سرخی"
     ],
     [
      "بیمار",
      "مریض"
     ]
    ]
   }
  },
  {
   "en": "Let us see what grace lovers get from idols this year — a Brahmin has pronounced that this is a good year. Half-playful: the 'idols' are beloveds, and a Brahmin's almanac calls the year auspicious, so perhaps lovers will fare well.",
   "hi": "देखें इस बरस आशिक़ बुतों से क्या फ़ैज़ पाते हैं — एक बरहमन ने कहा है कि ये साल अच्छा है। आधा-शरारती: ‘बुत’ यानी महबूब, और एक बरहमन की जंत्री कहती है कि साल शुभ है, सो शायद आशिक़ों का भला हो।",
   "ur": "دیکھیں اس برس عاشق بتوں سے کیا فیض پاتے ہیں — ایک برہمن نے کہا ہے کہ یہ سال اچھا ہے۔ آدھا شرارتی: ‘بت’ یعنی محبوب، اور ایک برہمن کی جنتری کہتی ہے کہ سال اچھا ہے، سو شاید عاشقوں کا بھلا ہو۔",
   "words": {
    "en": [
     [
      "ushshaq",
      "lovers"
     ],
     [
      "faiz",
      "grace, bounty"
     ],
     [
      "barhaman",
      "a Brahmin"
     ]
    ],
    "hi": [
     [
      "उश्शाक़",
      "आशिक़ लोग"
     ],
     [
      "फ़ैज़",
      "कृपा, लाभ"
     ],
     [
      "बरहमन",
      "ब्राह्मण"
     ]
    ],
    "ur": [
     [
      "عشاق",
      "عاشق لوگ"
     ],
     [
      "فیض",
      "فیض، بخشش"
     ],
     [
      "برہمن",
      "برہمن"
     ]
    ]
   }
  },
  {
   "en": "The axe made Farhad a companion-in-speech with Shirin — whatever skill a person has, is good. Farhad's skill with the axe won him nearness to Shirin; any real talent, put to use, serves the one who has it. (Draws on the Farhad–Shirin legend.)",
   "hi": "तेशे ने फ़रहाद को शीरीं का हम-सुख़न बना दिया — किसी में जिस तरह का भी कमाल हो, अच्छा है। फ़रहाद के तेशे के हुनर ने उसे शीरीं की क़ुर्बत दिलाई; जो भी सच्चा हुनर हो, काम आता है। (फ़रहाद-शीरीं की दास्तान पर।)",
   "ur": "تیشے نے فرہاد کو شیریں کا ہم سخن بنا دیا — کسی میں جس طرح کا بھی کمال ہو، اچھا ہے۔ فرہاد کے تیشے کے ہنر نے اسے شیریں کی قربت دلائی؛ جو بھی سچا ہنر ہو، کام آتا ہے۔ (فرہاد شیریں کی داستان پر۔)",
   "words": {
    "en": [
     [
      "ham-sukhan",
      "in conversation with, intimate"
     ],
     [
      "tesha",
      "an axe, an adze"
     ],
     [
      "kamal",
      "skill, excellence"
     ]
    ],
    "hi": [
     [
      "हम-सुख़न",
      "बातचीत करने वाला, नज़दीकी"
     ],
     [
      "तेशा",
      "तेशा, कुल्हाड़ी"
     ],
     [
      "कमाल",
      "हुनर, महारत"
     ]
    ],
    "ur": [
     [
      "ہم سخن",
      "گفتگو کرنے والا، قریبی"
     ],
     [
      "تیشہ",
      "تیشہ، کلہاڑی"
     ],
     [
      "کمال",
      "ہنر، مہارت"
     ]
    ]
   }
  },
  {
   "en": "A drop, once it merges in the sea, becomes the sea — good is that work whose end is good. Self-loss in the greater whole is the goal: like the drop vanishing into the ocean, a deed is judged by the outcome it reaches.",
   "hi": "क़तरा दरिया में मिल जाए तो दरिया हो जाए — अच्छा वो काम है जिसका अंजाम अच्छा हो। बड़े में फ़ना हो जाना ही मक़सद है: जैसे क़तरा समंदर में गुम होकर समंदर हो जाए, वैसे ही अमल अपने अंजाम से परखा जाता है।",
   "ur": "قطرہ دریا میں مل جائے تو دریا ہو جائے — اچھا وہ کام ہے جس کا انجام اچھا ہو۔ بڑے میں فنا ہو جانا ہی مقصد ہے: جیسے قطرہ سمندر میں گم ہو کر سمندر ہو جائے، ویسے ہی عمل اپنے انجام سے پرکھا جاتا ہے۔",
   "words": {
    "en": [
     [
      "qatra",
      "a drop"
     ],
     [
      "maal",
      "outcome, end, result"
     ]
    ],
    "hi": [
     [
      "क़तरा",
      "बूँद"
     ],
     [
      "मआल",
      "अंजाम, नतीजा"
     ]
    ],
    "ur": [
     [
      "قطرہ",
      "بوند"
     ],
     [
      "مآل",
      "انجام، نتیجہ"
     ]
    ]
   }
  },
  {
   "en": "May the great Creator keep Khizr Sultan green and flourishing — this fresh young sapling in the king's garden is fine. A courtly blessing for Prince Khizr Sultan (a son of Bahadur Shah Zafar), likened to a thriving sapling.",
   "hi": "ख़ालिक़-ए-अकबर ख़िज़्र-सुल्ताँ को सरसब्ज़ रखे — शाह के बाग़ का ये ताज़ा निहाल अच्छा है। शहज़ादा ख़िज़्र सुल्तान (बहादुर शाह ज़फ़र के बेटे) के लिए दरबारी दुआ, जिसे फलते-फूलते पौधे से मिलाया गया है।",
   "ur": "خالقِ اکبر خضر سلطاں کو سرسبز رکھے — شاہ کے باغ کا یہ تازہ نہال اچھا ہے۔ شہزادہ خضر سلطان (بہادر شاہ ظفر کے بیٹے) کے لیے درباری دعا، جسے پھلتے پھولتے پودے سے ملایا گیا ہے۔",
   "words": {
    "en": [
     [
      "khizr-sultan",
      "a Mughal prince, son of Bahadur Shah Zafar"
     ],
     [
      "sarsabz",
      "green, flourishing"
     ],
     [
      "nihal",
      "a sapling, a young tree"
     ]
    ],
    "hi": [
     [
      "ख़िज़्र-सुल्ताँ",
      "एक मुग़ल शहज़ादा (ज़फ़र का बेटा)"
     ],
     [
      "सरसब्ज़",
      "हरा-भरा, फलता-फूलता"
     ],
     [
      "निहाल",
      "पौधा, नया पेड़"
     ]
    ],
    "ur": [
     [
      "خضر سلطاں",
      "ایک مغل شہزادہ (ظفر کا بیٹا)"
     ],
     [
      "سرسبز",
      "ہرا بھرا، شاداب"
     ],
     [
      "نہال",
      "پودا، نیا درخت"
     ]
    ]
   }
  },
  {
   "en": "I know full well the reality of paradise — but to keep the heart happy, Ghalib, this is a pleasant fancy. His most quoted maqta: a wry scepticism about the promise of heaven, which he keeps anyway as a consoling idea to cheer the heart.",
   "hi": "मुझे जन्नत की हक़ीक़त ख़ूब मालूम है — लेकिन दिल ख़ुश रखने को, ग़ालिब, ये ख़याल अच्छा है। उनका सबसे मशहूर मक़्ता: जन्नत के वादे पर एक तंज़-भरा शक, जिसे वो फिर भी दिल बहलाने का ख़ुशगवार ख़याल मानकर रखते हैं।",
   "ur": "مجھے جنت کی حقیقت خوب معلوم ہے — لیکن دل خوش رکھنے کو، غالب، یہ خیال اچھا ہے۔ ان کا سب سے مشہور مقطع: جنت کے وعدے پر ایک طنز بھرا شک، جسے وہ پھر بھی دل بہلانے کا خوشگوار خیال مان کر رکھتے ہیں۔",
   "words": {
    "en": [
     [
      "jannat",
      "paradise"
     ],
     [
      "haqiqat",
      "reality, truth"
     ],
     [
      "khayal",
      "a fancy, a thought"
     ]
    ],
    "hi": [
     [
      "जन्नत",
      "स्वर्ग"
     ],
     [
      "हक़ीक़त",
      "सच्चाई, असलियत"
     ],
     [
      "ख़याल",
      "ख़याल, कल्पना"
     ]
    ],
    "ur": [
     [
      "جنت",
      "بہشت"
     ],
     [
      "حقیقت",
      "سچائی، اصلیت"
     ],
     [
      "خیال",
      "خیال، تصور"
     ]
    ]
   }
  }
 ],
 "198": [
  {
   "en": "Let someone be the Son of Mary if they wish — let someone just cure this pain of mine. He is unmoved by miracle-workers; the reviving Messiah is no use to him unless he can heal this particular grief.",
   "hi": "कोई इब्न-ए-मरियम (ईसा) हुआ करे — मुझे तो कोई मेरे दुख की दवा करे। उन्हें मोजज़े दिखाने वालों से ग़रज़ नहीं; ज़िंदा करने वाला मसीहा भी बेकार अगर वो इस ख़ास ग़म का इलाज न कर सके।",
   "ur": "کوئی ابنِ مریم (عیسیٰ) ہوا کرے — مجھے تو کوئی میرے دکھ کی دوا کرے۔ انہیں معجزے دکھانے والوں سے غرض نہیں؛ زندہ کرنے والا مسیحا بھی بے کار اگر وہ اس خاص غم کا علاج نہ کر سکے۔",
   "words": {
    "en": [
     [
      "ibn-e-maryam",
      "the Son of Mary, i.e. Jesus the Messiah"
     ],
     [
      "dava",
      "cure, remedy"
     ]
    ],
    "hi": [
     [
      "इब्न-ए-मरियम",
      "मरियम का बेटा, यानी ईसा"
     ],
     [
      "दवा",
      "इलाज"
     ]
    ],
    "ur": [
     [
      "ابنِ مریم",
      "مریم کا بیٹا، یعنی عیسیٰ"
     ],
     [
      "دوا",
      "علاج"
     ]
    ]
   }
  },
  {
   "en": "Granted that law and custom rest on their rules — but what is anyone to do about such a killer? The beloved murders her lovers and yet stands wholly outside the reach of any law or statute.",
   "hi": "माना कि शरअ' और आईन अपने क़ायदों पर क़ायम हैं — पर ऐसे क़ातिल का कोई क्या करे? महबूब आशिक़ों को क़त्ल करती है, फिर भी किसी शरीयत या क़ानून की पकड़ में नहीं आती।",
   "ur": "مانا کہ شرع اور آئین اپنے قاعدوں پر قائم ہیں — پر ایسے قاتل کا کوئی کیا کرے؟ محبوب عاشقوں کو قتل کرتی ہے، پھر بھی کسی شریعت یا قانون کی پکڑ میں نہیں آتی۔",
   "words": {
    "en": [
     [
      "shara",
      "religious law"
     ],
     [
      "ain",
      "statute, custom"
     ],
     [
      "madar",
      "basis, dependence"
     ],
     [
      "qatil",
      "killer; here, the beloved"
     ]
    ],
    "hi": [
     [
      "शरअ'",
      "शरीयत, धर्म-विधान"
     ],
     [
      "आईन",
      "क़ानून, दस्तूर"
     ],
     [
      "मदार",
      "आधार, निर्भरता"
     ],
     [
      "क़ातिल",
      "हत्यारा; यहाँ महबूब"
     ]
    ],
    "ur": [
     [
      "شرع",
      "شریعت، دین کا قانون"
     ],
     [
      "آئین",
      "قانون، دستور"
     ],
     [
      "مدار",
      "بنیاد، انحصار"
     ],
     [
      "قاتل",
      "قاتل؛ یہاں محبوب"
     ]
    ]
   }
  },
  {
   "en": "Her gait is like an arrow loosed from a taut bow — would that one could lodge in the heart the way it does. Her walk shoots straight to the heart; he wishes he could take hold of a heart as surely as she does.",
   "hi": "उसकी चाल जैसे कड़ी कमान का तीर — काश कोई दिल में उसी तरह जगह कर पाए। उसका चलना सीधे दिल में उतर जाता है; काश कोई दिल में यूँ ही पैठ बना सके जैसे वो बनाती है।",
   "ur": "اس کی چال جیسے کڑی کمان کا تیر — کاش کوئی دل میں اسی طرح جگہ کر پائے۔ اس کا چلنا سیدھے دل میں اتر جاتا ہے؛ کاش کوئی دل میں یوں ہی پیٹھ بنا سکے جیسے وہ بناتی ہے۔",
   "words": {
    "en": [
     [
      "kadi kaman",
      "a stiff, taut bow"
     ],
     [
      "ja karna",
      "to lodge, to find a place"
     ]
    ],
    "hi": [
     [
      "कड़ी कमान",
      "कसी हुई धनुष"
     ],
     [
      "जा करना",
      "जगह बनाना, समाना"
     ]
    ],
    "ur": [
     [
      "کڑی کمان",
      "کسی ہوئی کمان"
     ],
     [
      "جا کرنا",
      "جگہ بنانا، سمانا"
     ]
    ]
   }
  },
  {
   "en": "There, a tongue is cut off at a single word — she alone may speak, and one must only listen. She tolerates no reply: the lover is reduced to silence while she says what she pleases.",
   "hi": "वहाँ (उसके पास) एक बात पर ज़बान कट जाती है — वो कहें और सुनने वाला बस सुना करे। वो कोई जवाब गवारा नहीं करती; आशिक़ ख़ामोश रहे और वो जो चाहे कहे।",
   "ur": "وہاں (اس کے پاس) ایک بات پر زبان کٹ جاتی ہے — وہ کہیں اور سننے والا بس سنا کرے۔ وہ کوئی جواب گوارا نہیں کرتی؛ عاشق خاموش رہے اور وہ جو چاہے کہے۔",
   "words": {
    "en": [
     [
      "zaban katna",
      "to have one's tongue cut off; to be silenced"
     ]
    ],
    "hi": [
     [
      "ज़बान कटना",
      "ज़बान कट जाना; चुप करा दिया जाना"
     ]
    ],
    "ur": [
     [
      "زبان کٹنا",
      "زبان کٹ جانا؛ خاموش کرا دینا"
     ]
    ]
   }
  },
  {
   "en": "In my madness I am babbling who knows what — God grant that no one makes sense of a word of it. In his frenzy he blurts out his secrets, and anxiously prays they stay unintelligible to everyone.",
   "hi": "जुनून में मैं क्या-क्या बके जा रहा हूँ — ख़ुदा करे कोई कुछ न समझे। दीवानगी में वो अपने राज़ उगल रहे हैं, और घबराकर दुआ करते हैं कि कोई एक लफ़्ज़ भी न समझे।",
   "ur": "جنون میں میں کیا کیا بکے جا رہا ہوں — خدا کرے کوئی کچھ نہ سمجھے۔ دیوانگی میں وہ اپنے راز اگل رہے ہیں، اور گھبرا کر دعا کرتے ہیں کہ کوئی ایک لفظ بھی نہ سمجھے۔",
   "words": {
    "en": [
     [
      "bak raha hun",
      "I am raving, babbling"
     ],
     [
      "junun",
      "madness, frenzy"
     ]
    ],
    "hi": [
     [
      "बक रहा हूँ",
      "बड़बड़ा रहा हूँ"
     ],
     [
      "जुनूँ",
      "पागलपन, दीवानगी"
     ]
    ],
    "ur": [
     [
      "بک رہا ہوں",
      "بڑبڑا رہا ہوں"
     ],
     [
      "جنوں",
      "پاگل پن، دیوانگی"
     ]
    ]
   }
  },
  {
   "en": "Do not listen if someone speaks ill; do not speak if someone acts ill. A verse of plain moral counsel: turn a deaf ear to slander, and do not retaliate against another's wrongdoing.",
   "hi": "अगर कोई बुरा कहे तो सुनो मत; अगर कोई बुरा करे तो कहो मत। एक सीधी अख़लाक़ी नसीहत: बदगोई को अनसुना करो, और किसी की बुराई का बदला ज़बान से मत लो।",
   "ur": "اگر کوئی برا کہے تو سنو مت؛ اگر کوئی برا کرے تو کہو مت۔ ایک سیدھی اخلاقی نصیحت: بدگوئی کو ان سنا کرو، اور کسی کی برائی کا بدلہ زبان سے مت لو۔",
   "words": {
    "en": [
     [
      "bura kahe",
      "speaks ill, slanders"
     ],
     [
      "bura kare",
      "does wrong"
     ]
    ],
    "hi": [
     [
      "बुरा कहे",
      "बुरा बोले, निंदा करे"
     ],
     [
      "बुरा करे",
      "बुरा काम करे"
     ]
    ],
    "ur": [
     [
      "برا کہے",
      "برا بولے، بدگوئی کرے"
     ],
     [
      "برا کرے",
      "برا کام کرے"
     ]
    ]
   }
  },
  {
   "en": "Hold someone back if they go astray; forgive them if they commit a fault. The gentle ethical counsel continues: restrain the one who errs, and pardon the one who slips.",
   "hi": "अगर कोई ग़लत चले तो रोक लो; अगर कोई ख़ता करे तो बख़्श दो। नरम अख़लाक़ी नसीहत जारी है: भटकने वाले को रोको, और ख़ता करने वाले को माफ़ कर दो।",
   "ur": "اگر کوئی غلط چلے تو روک لو؛ اگر کوئی خطا کرے تو بخش دو۔ نرم اخلاقی نصیحت جاری ہے: بھٹکنے والے کو روکو، اور خطا کرنے والے کو معاف کر دو۔",
   "words": {
    "en": [
     [
      "ghalat chale",
      "goes astray"
     ],
     [
      "khata",
      "a fault, an error"
     ]
    ],
    "hi": [
     [
      "ग़लत चले",
      "भटके, ग़लत राह जाए"
     ],
     [
      "ख़ता",
      "ग़लती, चूक"
     ]
    ],
    "ur": [
     [
      "غلط چلے",
      "بھٹکے، غلط راہ جائے"
     ],
     [
      "خطا",
      "غلطی، چوک"
     ]
    ]
   }
  },
  {
   "en": "Who is there that is not in need — so whose need, then, could anyone ever fulfil? Everyone alike is wanting; no one stands secure enough to satisfy another's need. A levelling truth.",
   "hi": "कौन है जो हाजत-मंद नहीं — तो किसकी हाजत कोई रवा करे? हर कोई मोहताज है; कोई इतना बे-नियाज़ नहीं कि दूसरे की ज़रूरत पूरी कर सके। एक बराबरी दिखाता सच।",
   "ur": "کون ہے جو حاجت مند نہیں — تو کس کی حاجت کوئی روا کرے؟ ہر کوئی محتاج ہے؛ کوئی اتنا بے نیاز نہیں کہ دوسرے کی ضرورت پوری کر سکے۔ ایک برابری دکھاتا سچ۔",
   "words": {
    "en": [
     [
      "hajat-mand",
      "needy, in want"
     ],
     [
      "hajat rava",
      "fulfilling a need"
     ]
    ],
    "hi": [
     [
      "हाजत-मंद",
      "ज़रूरतमंद"
     ],
     [
      "हाजत रवा",
      "ज़रूरत पूरी करना"
     ]
    ],
    "ur": [
     [
      "حاجت مند",
      "ضرورت مند"
     ],
     [
      "حاجت روا",
      "ضرورت پوری کرنا"
     ]
    ]
   }
  },
  {
   "en": "What good did Khizr do for Alexander — so now whom should anyone take as a guide? Even the deathless guide Khizr could not win Alexander the water of life; so to trust any guide is pointless. (Draws on the Khizr–Sikandar legend.)",
   "hi": "ख़िज़्र ने सिकंदर के साथ किया ही क्या — अब किसी को रहनुमा कोई क्यों बनाए? अमर रहनुमा ख़िज़्र भी सिकंदर को आब-ए-हयात न दिला सका; सो किसी रहबर पर भरोसा बेकार है। (ख़िज़्र-सिकंदर की दास्तान पर।)",
   "ur": "خضر نے سکندر کے ساتھ کیا ہی کیا — اب کسی کو رہنما کوئی کیوں بنائے؟ امر رہنما خضر بھی سکندر کو آبِ حیات نہ دلا سکا؛ سو کسی رہبر پر بھروسا بے کار ہے۔ (خضر سکندر کی داستان پر۔)",
   "words": {
    "en": [
     [
      "khizr",
      "the deathless guide of legend"
     ],
     [
      "sikandar",
      "Alexander"
     ],
     [
      "rahnuma",
      "a guide, a leader"
     ]
    ],
    "hi": [
     [
      "ख़िज़्र",
      "दास्तान का अमर रहनुमा"
     ],
     [
      "सिकंदर",
      "सिकंदर, एलेक्ज़ेंडर"
     ],
     [
      "रहनुमा",
      "मार्गदर्शक, रहबर"
     ]
    ],
    "ur": [
     [
      "خضر",
      "داستان کا امر رہنما"
     ],
     [
      "سکندر",
      "سکندر"
     ],
     [
      "رہنما",
      "رہبر، رہنما"
     ]
    ]
   }
  },
  {
   "en": "When expectation itself has fallen away, Ghalib — why should anyone complain of anyone? Once you expect nothing from people, there is no ground left for grievance. A resigned, strangely freeing close.",
   "hi": "जब तवक़्क़ो' ही उठ गई, ग़ालिब — तो कोई किसी का गिला क्यों करे? जब लोगों से कोई उम्मीद ही न रहे, तो शिकायत की कोई बुनियाद नहीं बचती। एक सब्र-भरा, अजीब तरह आज़ाद करता मक़्ता।",
   "ur": "جب توقع ہی اٹھ گئی، غالب — تو کوئی کسی کا گلہ کیوں کرے؟ جب لوگوں سے کوئی امید ہی نہ رہے، تو شکایت کی کوئی بنیاد نہیں بچتی۔ ایک صبر بھرا، عجیب طرح آزاد کرتا مقطع۔",
   "words": {
    "en": [
     [
      "tavaqqo",
      "expectation, hope"
     ],
     [
      "gila",
      "a complaint, a reproach"
     ]
    ],
    "hi": [
     [
      "तवक़्क़ो'",
      "उम्मीद, आशा"
     ],
     [
      "गिला",
      "शिकायत, उलाहना"
     ]
    ],
    "ur": [
     [
      "توقع",
      "امید، آس"
     ],
     [
      "گلہ",
      "شکایت، شکوہ"
     ]
    ]
   }
  }
 ],
 "199": [
  {
   "en": "When there was nothing, God was; were there nothing, God would still be — it was my own being that drowned me; had I not existed, what would I be? The metaphysical opening blames selfhood itself: existence is the fall, and non-being would have left him untroubled in God.",
   "hi": "जब कुछ न था तब ख़ुदा था, कुछ न होता तब भी ख़ुदा होता — मुझे तो मेरे ‘होने’ ने डुबोया; मैं न होता तो क्या होता? ये फ़लसफ़ियाना मतला ख़ुदी को ही इल्ज़ाम देता है: हस्ती ही गिरावट है, और नेस्ती मुझे ख़ुदा में बे-फ़िक्र छोड़ देती।",
   "ur": "جب کچھ نہ تھا تب خدا تھا، کچھ نہ ہوتا تب بھی خدا ہوتا — مجھے تو میرے ‘ہونے’ نے ڈبویا؛ میں نہ ہوتا تو کیا ہوتا؟ یہ فلسفیانہ مطلع خودی کو ہی الزام دیتا ہے: ہستی ہی گراوٹ ہے، اور نیستی مجھے خدا میں بے فکر چھوڑ دیتی۔",
   "words": {
    "en": [
     [
      "hona",
      "being, existence, selfhood"
     ],
     [
      "duboya",
      "drowned, sank"
     ]
    ],
    "hi": [
     [
      "होना",
      "अस्तित्व, हस्ती, ख़ुदी"
     ],
     [
      "डुबोया",
      "डुबा दिया"
     ]
    ],
    "ur": [
     [
      "ہونا",
      "وجود، ہستی، خودی"
     ],
     [
      "ڈبویا",
      "ڈبو دیا"
     ]
    ]
   }
  },
  {
   "en": "When grief had made me this numb, what grief is there in my head being cut off? Had it not been severed from the body, it would only be resting on my knee anyway. His sorrow-bowed head, sunk on his knee, is already as good as lost — so even beheading would change nothing.",
   "hi": "जब ग़म से मैं यूँ बे-हिस हो गया, तो सर कटने का ग़म ही क्या? अगर वो तन से जुदा न होता, तो यूँ भी ज़ानू पर धरा होता। ग़म से झुका उनका सर घुटने पर टिका है, पहले ही खोया-सा — सो सर कटना भी कुछ नहीं बदलता।",
   "ur": "جب غم سے میں یوں بے حس ہو گیا، تو سر کٹنے کا غم ہی کیا؟ اگر وہ تن سے جدا نہ ہوتا، تو یوں بھی زانو پر دھرا ہوتا۔ غم سے جھکا ان کا سر گھٹنے پر ٹکا ہے، پہلے ہی کھویا سا — سو سر کٹنا بھی کچھ نہیں بدلتا۔",
   "words": {
    "en": [
     [
      "be-his",
      "numb, insensible"
     ],
     [
      "zanu",
      "the knee"
     ]
    ],
    "hi": [
     [
      "बे-हिस",
      "सुन्न, बेहिस"
     ],
     [
      "ज़ानू",
      "घुटना"
     ]
    ],
    "ur": [
     [
      "بے حس",
      "سن، بے حس"
     ],
     [
      "زانو",
      "گھٹنا"
     ]
    ]
   }
  },
  {
   "en": "It is long since Ghalib died, yet one still remembers that way he had of saying, at every little thing, 'if it were thus, what would it be.' He pictures himself already dead and fondly recalled for his habit of wistful 'what-if' musing — the very phrase that opened the ghazal.",
   "hi": "मुद्दत हुई कि ग़ालिब मर गया, पर आज भी याद आता है वो हर बात पर कहना — ‘यूँ होता तो क्या होता।’ वो ख़ुद को पहले से मरा हुआ और प्यार से याद किया जाता तसव्वुर करते हैं, अपनी उसी ‘क्या होता’ वाली आदत के लिए — वही फ़िक़रा जिससे ग़ज़ल शुरू हुई।",
   "ur": "مدت ہوئی کہ غالب مر گیا، پر آج بھی یاد آتا ہے وہ ہر بات پر کہنا — ‘یوں ہوتا تو کیا ہوتا۔’ وہ خود کو پہلے سے مرا ہوا اور پیار سے یاد کیا جاتا تصور کرتے ہیں، اپنی اسی ‘کیا ہوتا’ والی عادت کے لیے — وہی فقرہ جس سے غزل شروع ہوئی۔",
   "words": {
    "en": [
     [
      "muddat",
      "a long while"
     ],
     [
      "yaad aana",
      "to be remembered"
     ]
    ],
    "hi": [
     [
      "मुद्दत",
      "लंबा अरसा"
     ],
     [
      "याद आना",
      "स्मरण होना"
     ]
    ],
    "ur": [
     [
      "مدت",
      "لمبا عرصہ"
     ],
     [
      "یاد آنا",
      "یاد آنا"
     ]
    ]
   }
  }
 ],
 "200": [
  {
   "en": "At every single thing I say, you retort 'and who are you?' — you yourself tell me, what manner of conversation is this? He protests her contemptuous, dismissive 'what are you' flung at his every word.",
   "hi": "हर एक बात पर तुम कह देते हो ‘तू क्या है’ — तुम्हीं बताओ, ये कैसा गुफ़्तुगू का अंदाज़ है? वो महबूब के हर बात पर ‘तू क्या है’ कहकर टाल देने, और उस हिक़ारत पर एतराज़ करते हैं।",
   "ur": "ہر ایک بات پر تم کہہ دیتے ہو ‘تو کیا ہے’ — تمہیں بتاؤ، یہ کیسا گفتگو کا انداز ہے؟ وہ محبوب کے ہر بات پر ‘تو کیا ہے’ کہہ کر ٹال دینے، اور اس حقارت پر اعتراض کرتے ہیں۔",
   "words": {
    "en": [
     [
      "andaz-e-guftugu",
      "manner or style of speaking"
     ]
    ],
    "hi": [
     [
      "अंदाज़-ए-गुफ़्तुगू",
      "बात करने का ढंग"
     ]
    ],
    "ur": [
     [
      "اندازِ گفتگو",
      "بات کرنے کا ڈھنگ"
     ]
    ]
   }
  },
  {
   "en": "Neither does a flame hold this marvel, nor lightning this grace — someone tell me, what is that fierce-tempered coquette? Her dazzling, volatile beauty outdoes flame and lightning; he cannot say what she even is.",
   "hi": "न शो'ले में ये करिश्मा है, न बिजली में ये अदा — कोई बताओ, वो तेज़-मिज़ाज शोख़ क्या चीज़ है? उसका चौंधियाता, बेक़रार हुस्न शो'ले और बिजली से भी बढ़कर है; वो तय ही नहीं कर पाते कि वो है क्या।",
   "ur": "نہ شعلے میں یہ کرشمہ ہے، نہ بجلی میں یہ ادا — کوئی بتاؤ، وہ تیز مزاج شوخ کیا چیز ہے؟ اس کا چوندھیاتا، بے قرار حُسن شعلے اور بجلی سے بھی بڑھ کر ہے؛ وہ طے ہی نہیں کر پاتے کہ وہ ہے کیا۔",
   "words": {
    "en": [
     [
      "karishma",
      "a marvel, a wonder"
     ],
     [
      "barq",
      "lightning"
     ],
     [
      "shokh-e-tund-khu",
      "a fierce-natured, playful beauty"
     ]
    ],
    "hi": [
     [
      "करिश्मा",
      "करामात, अजूबा"
     ],
     [
      "बर्क़",
      "बिजली"
     ],
     [
      "शोख़-ए-तुंद-ख़ू",
      "तेज़-मिज़ाज शोख़"
     ]
    ],
    "ur": [
     [
      "کرشمہ",
      "کرامت، عجوبہ"
     ],
     [
      "برق",
      "بجلی"
     ],
     [
      "شوخِ تند خو",
      "تیز مزاج شوخ"
     ]
    ]
   }
  },
  {
   "en": "It is only jealousy that he, the rival, gets to converse with you — otherwise what fear is there of an enemy's ill-teaching? He admits, honestly, that his objection to the rival is pure envy, not any real worry that the rival will corrupt her.",
   "hi": "ये तो रश्क है कि वो (रक़ीब) तुमसे हम-सुख़न होता है — वरना अदू की बद-आमोज़ी का क्या ख़ौफ़? वो साफ़ मान लेते हैं कि रक़ीब पर उनका एतराज़ महज़ जलन है, कोई सच्चा डर नहीं कि वो महबूब को बहका देगा।",
   "ur": "یہ تو رشک ہے کہ وہ (رقیب) تم سے ہم سخن ہوتا ہے — ورنہ عدو کی بد آموزی کا کیا خوف؟ وہ صاف مان لیتے ہیں کہ رقیب پر ان کا اعتراض محض جلن ہے، کوئی سچا ڈر نہیں کہ وہ محبوب کو بہکا دے گا۔",
   "words": {
    "en": [
     [
      "rashk",
      "jealousy, envy"
     ],
     [
      "bad-amozi",
      "ill-teaching, leading astray"
     ],
     [
      "adu",
      "a rival, an enemy"
     ]
    ],
    "hi": [
     [
      "रश्क",
      "जलन, ईर्ष्या"
     ],
     [
      "बद-आमोज़ी",
      "बुरी सीख, बहकाना"
     ],
     [
      "अदू",
      "रक़ीब, दुश्मन"
     ]
    ],
    "ur": [
     [
      "رشک",
      "جلن، حسد"
     ],
     [
      "بد آموزی",
      "بری تعلیم، بہکانا"
     ],
     [
      "عدو",
      "رقیب، دشمن"
     ]
    ]
   }
  },
  {
   "en": "The shirt is clinging to my body with blood — what need does my collar have now of darning? His wounds have soaked the shirt onto his skin; mending the torn collar is pointless when the body itself is one wound.",
   "hi": "बदन पर पैराहन लहू से चिपक रहा है — अब मेरे गिरेबान को रफ़ू की क्या हाजत? ज़ख़्मों ने क़मीज़ को जिस्म से चिपका दिया; जब सारा बदन ही ज़ख़्म है तो फटे गिरेबान की सिलाई बेकार है।",
   "ur": "بدن پر پیراہن لہو سے چپک رہا ہے — اب میرے گریبان کو رفو کی کیا حاجت؟ زخموں نے قمیض کو جسم سے چپکا دیا؛ جب سارا بدن ہی زخم ہے تو پھٹے گریبان کی سلائی بے کار ہے۔",
   "words": {
    "en": [
     [
      "pairahan",
      "a shirt, a garment"
     ],
     [
      "jaib",
      "the collar, the breast of a garment"
     ],
     [
      "hajat-e-rafu",
      "need of darning"
     ]
    ],
    "hi": [
     [
      "पैराहन",
      "क़मीज़, लिबास"
     ],
     [
      "जैब",
      "गिरेबान"
     ],
     [
      "हाजत-ए-रफ़ू",
      "रफ़ू की ज़रूरत"
     ]
    ],
    "ur": [
     [
      "پیراہن",
      "قمیض، لباس"
     ],
     [
      "جیب",
      "گریبان"
     ],
     [
      "حاجتِ رفو",
      "رفو کی ضرورت"
     ]
    ]
   }
  },
  {
   "en": "Where the body has burned, the heart too must have burned — so what are you searching for, now raking the ashes? Everything has already been consumed by the fire of love; her late searching among the ashes is futile.",
   "hi": "जहाँ जिस्म जल गया, वहाँ दिल भी जल गया होगा — अब राख कुरेदते हुए क्या ढूँढते हो? इश्क़ की आग सब कुछ पहले ही भस्म कर चुकी; अब राख में उसका तलाशना बेकार है।",
   "ur": "جہاں جسم جل گیا، وہاں دل بھی جل گیا ہوگا — اب راکھ کریدتے ہوئے کیا ڈھونڈتے ہو؟ عشق کی آگ سب کچھ پہلے ہی بھسم کر چکی؛ اب راکھ میں اس کا تلاشنا بے کار ہے۔",
   "words": {
    "en": [
     [
      "justuju",
      "a search, a seeking"
     ]
    ],
    "hi": [
     [
      "जुस्तुजू",
      "तलाश, खोज"
     ]
    ],
    "ur": [
     [
      "جستجو",
      "تلاش، کھوج"
     ]
    ]
   }
  },
  {
   "en": "I don't accept mere blood racing about in the veins — if it hasn't dripped from the eye, then what sort of blood is it? True blood, the blood of passion, must spill as tears; blood that stays safely in the veins is worthless to him.",
   "hi": "रगों में दौड़ते-फिरते रहने को मैं लहू नहीं मानता — जब आँख ही से न टपका तो फिर लहू क्या है? असल लहू, इश्क़ का लहू, आँसू बनकर बहना चाहिए; जो लहू रगों में महफ़ूज़ रहे वो उनके नज़दीक बेकार है।",
   "ur": "رگوں میں دوڑتے پھرتے رہنے کو میں لہو نہیں مانتا — جب آنکھ ہی سے نہ ٹپکا تو پھر لہو کیا ہے؟ اصل لہو، عشق کا لہو، آنسو بن کر بہنا چاہیے؛ جو لہو رگوں میں محفوظ رہے وہ ان کے نزدیک بے کار ہے۔",
   "words": {
    "en": [
     [
      "qail",
      "convinced, accepting"
     ],
     [
      "lahu",
      "blood"
     ]
    ],
    "hi": [
     [
      "क़ाइल",
      "मानने वाला, क़बूल करने वाला"
     ],
     [
      "लहू",
      "ख़ून"
     ]
    ],
    "ur": [
     [
      "قائل",
      "ماننے والا"
     ],
     [
      "لہو",
      "خون"
     ]
    ]
   }
  },
  {
   "en": "That thing for whose sake paradise would be dear to us — what is it but rose-coloured, musk-scented wine? He values heaven only for the wine it promises; piety is slyly reframed as the hope of a good drink.",
   "hi": "वो चीज़ जिसके लिए हमें बहिश्त अज़ीज़ हो — सिवाए गुलरंग, मुश्क-बू शराब के और क्या है? वो जन्नत को सिर्फ़ उसकी शराब के लिए चाहते हैं; तक़वे को चालाकी से मय की उम्मीद में बदल देते हैं।",
   "ur": "وہ چیز جس کے لیے ہمیں بہشت عزیز ہو — سوائے گل رنگ، مشک بو شراب کے اور کیا ہے؟ وہ جنت کو صرف اس کی شراب کے لیے چاہتے ہیں؛ تقویٰ کو چالاکی سے مے کی امید میں بدل دیتے ہیں۔",
   "words": {
    "en": [
     [
      "bahisht",
      "paradise"
     ],
     [
      "bada-e-gulfam-e-mushk-bu",
      "rose-hued, musk-scented wine"
     ]
    ],
    "hi": [
     [
      "बहिश्त",
      "स्वर्ग, जन्नत"
     ],
     [
      "बादा-ए-गुलफ़ाम-ए-मुश्क-बू",
      "गुलरंग, कस्तूरी-गंध शराब"
     ]
    ],
    "ur": [
     [
      "بہشت",
      "جنت"
     ],
     [
      "بادۂ گلفامِ مشک بو",
      "گل رنگ، مشک بو شراب"
     ]
    ]
   }
  },
  {
   "en": "I would drink wine even if I caught sight of a few whole vats — what are these mere glass, cup, bowl and flask? His thirst is so vast that the little vessels count for nothing; he would drink by the vatful.",
   "hi": "शराब तो मैं तब भी पियूँ जब दो-चार ख़ुम भी देख लूँ — ये शीशा, क़दह, कूज़ा और सुबू क्या हैं? उनकी प्यास इतनी बड़ी है कि ये छोटे बर्तन कुछ नहीं; वो तो ख़ुम के ख़ुम पी जाएँ।",
   "ur": "شراب تو میں تب بھی پیوں جب دو چار خم بھی دیکھ لوں — یہ شیشہ، قدح، کوزہ اور سبو کیا ہیں؟ ان کی پیاس اتنی بڑی ہے کہ یہ چھوٹے برتن کچھ نہیں؛ وہ تو خم کے خم پی جائیں۔",
   "words": {
    "en": [
     [
      "khum",
      "a large wine-vat or jar"
     ],
     [
      "qadah, kuza, subu",
      "cup, earthen bowl, flask"
     ]
    ],
    "hi": [
     [
      "ख़ुम",
      "शराब का बड़ा मटका"
     ],
     [
      "क़दह, कूज़ा, सुबू",
      "प्याला, मिट्टी का कटोरा, सुराही"
     ]
    ],
    "ur": [
     [
      "خم",
      "شراب کا بڑا مٹکا"
     ],
     [
      "قدح، کوزہ، سبو",
      "پیالہ، مٹی کا کٹورا، صراحی"
     ]
    ]
   }
  },
  {
   "en": "No strength to speak remains, and even if it did — on what hope should I say what my desire is? Both the power and the point of voicing his longing are gone; there is no one left who might answer it.",
   "hi": "अब बोलने की ताक़त नहीं रही, और अगर हो भी — तो किस उम्मीद पर कहूँ कि आरज़ू क्या है? उनकी आरज़ू कहने की ताक़त भी गई और मक़सद भी; कोई ऐसा बचा ही नहीं जो उसका जवाब दे।",
   "ur": "اب بولنے کی طاقت نہیں رہی، اور اگر ہو بھی — تو کس امید پر کہوں کہ آرزو کیا ہے؟ ان کی آرزو کہنے کی طاقت بھی گئی اور مقصد بھی؛ کوئی ایسا بچا ہی نہیں جو اس کا جواب دے۔",
   "words": {
    "en": [
     [
      "taqat-e-guftar",
      "the power of speech"
     ],
     [
      "aarzu",
      "desire, longing"
     ]
    ],
    "hi": [
     [
      "ताक़त-ए-गुफ़्तार",
      "बोलने की ताक़त"
     ],
     [
      "आरज़ू",
      "चाह, तमन्ना"
     ]
    ],
    "ur": [
     [
      "طاقتِ گفتار",
      "بولنے کی طاقت"
     ],
     [
      "آرزو",
      "چاہ، تمنا"
     ]
    ]
   }
  },
  {
   "en": "He has become the king's courtier and goes about strutting — otherwise what honour does Ghalib have in the city? A self-mocking close: his standing rests entirely on royal favour; strip that away and little is left.",
   "hi": "वो शाह का मुसाहिब बन गया है, सो इतराता फिरता है — वरना शहर में ग़ालिब की आबरू ही क्या है? एक ख़ुद पर तंज़ वाला मक़्ता: उनका मक़ाम बस शाही क़ुर्बत पर टिका है; वो हट जाए तो कुछ ख़ास नहीं बचता।",
   "ur": "وہ شاہ کا مصاحب بن گیا ہے، سو اتراتا پھرتا ہے — ورنہ شہر میں غالب کی آبرو ہی کیا ہے؟ ایک خود پر طنز والا مقطع: ان کا مقام بس شاہی قربت پر ٹکا ہے؛ وہ ہٹ جائے تو کچھ خاص نہیں بچتا۔",
   "words": {
    "en": [
     [
      "musahib",
      "a courtier, a royal companion"
     ],
     [
      "aabru",
      "honour, standing, reputation"
     ]
    ],
    "hi": [
     [
      "मुसाहिब",
      "दरबारी, साथी"
     ],
     [
      "आबरू",
      "इज़्ज़त, मान"
     ]
    ],
    "ur": [
     [
      "مصاحب",
      "درباری، ہم نشیں"
     ],
     [
      "آبرو",
      "عزت، مان"
     ]
    ]
   }
  }
 ],
 "201": [
  {
   "en": "It was never in my fate that union with the beloved should come to be — had I gone on living longer, the very same waiting would simply have continued. Fate denied him union; more life would have meant only more waiting, not fulfilment.",
   "hi": "ये हमारी क़िस्मत में था ही नहीं कि यार से विसाल हो — और जीते रहते तो यही इंतिज़ार चलता रहता। क़िस्मत ने मिलन न दिया; और उम्र मिलती तो बस और इंतज़ार होता, वस्ल नहीं।",
   "ur": "یہ ہماری قسمت میں تھا ہی نہیں کہ یار سے وصال ہو — اور جیتے رہتے تو یہی انتظار چلتا رہتا۔ قسمت نے ملن نہ دیا؛ اور عمر ملتی تو بس اور انتظار ہوتا، وصل نہیں۔",
   "words": {
    "en": [
     [
      "visal-e-yar",
      "union with the beloved"
     ],
     [
      "intizar",
      "waiting"
     ]
    ],
    "hi": [
     [
      "विसाल-ए-यार",
      "महबूब से मिलन"
     ],
     [
      "इंतिज़ार",
      "प्रतीक्षा"
     ]
    ],
    "ur": [
     [
      "وصالِ یار",
      "محبوب سے ملن"
     ],
     [
      "انتظار",
      "انتظار"
     ]
    ]
   }
  },
  {
   "en": "If you think I lived on by your promise, then count this a lie — for I would have died of sheer joy, had I truly believed it. His survival is proof that he never really trusted her word; genuine belief would have killed him with happiness.",
   "hi": "अगर समझो कि मैं तेरे वादे पर जिया, तो इसे झूठ जानो — क्योंकि अगर मुझे यक़ीन होता तो मैं ख़ुशी से ही मर न जाता? उनका ज़िंदा रहना ही सबूत है कि उन्हें कभी यक़ीन न था; सच्चा ए'तिबार होता तो ख़ुशी से दम निकल जाता।",
   "ur": "اگر سمجھو کہ میں تیرے وعدے پر جیا، تو اسے جھوٹ جانو — کیونکہ اگر مجھے یقین ہوتا تو میں خوشی سے ہی مر نہ جاتا؟ ان کا زندہ رہنا ہی ثبوت ہے کہ انہیں کبھی یقین نہ تھا؛ سچا اعتبار ہوتا تو خوشی سے دم نکل جاتا۔",
   "words": {
    "en": [
     [
      "vaada",
      "a promise"
     ],
     [
      "etibar",
      "trust, belief"
     ]
    ],
    "hi": [
     [
      "वा'दा",
      "वचन, वादा"
     ],
     [
      "ए'तिबार",
      "भरोसा, यक़ीन"
     ]
    ],
    "ur": [
     [
      "وعدہ",
      "وعدہ"
     ],
     [
      "اعتبار",
      "بھروسا، یقین"
     ]
    ]
   }
  },
  {
   "en": "From your very delicacy I knew the vow was flimsy — you could never have broken it, had it been firmly made. Her frailty betrayed that the promise was never solid; a vow of real substance she would have been unable to snap.",
   "hi": "तेरी नाज़ुकी से ही जान लिया कि अहद बोदा था — तू कभी तोड़ न सकती अगर वो उस्तुवार होता। उसकी नज़ाकत ने ख़बर दे दी कि वादा कभी मज़बूत था ही नहीं; ठोस होता तो वो उसे तोड़ न पाती।",
   "ur": "تیری نازکی سے ہی جان لیا کہ عہد بودا تھا — تو کبھی توڑ نہ سکتی اگر وہ استوار ہوتا۔ اس کی نزاکت نے خبر دے دی کہ وعدہ کبھی مضبوط تھا ہی نہیں؛ ٹھوس ہوتا تو وہ اسے توڑ نہ پاتی۔",
   "words": {
    "en": [
     [
      "nazuki",
      "delicacy, frailty"
     ],
     [
      "ahd",
      "a vow, a pledge"
     ],
     [
      "boda",
      "flimsy, weak"
     ],
     [
      "ustuvar",
      "firm, solid"
     ]
    ],
    "hi": [
     [
      "नाज़ुकी",
      "कोमलता, नज़ाकत"
     ],
     [
      "अहद",
      "वचन, क़सम"
     ],
     [
      "बोदा",
      "कमज़ोर, ढीला"
     ],
     [
      "उस्तुवार",
      "मज़बूत, पक्का"
     ]
    ],
    "ur": [
     [
      "نازکی",
      "نزاکت"
     ],
     [
      "عہد",
      "عہد، قسم"
     ],
     [
      "بودا",
      "کمزور، ڈھیلا"
     ],
     [
      "استوار",
      "مضبوط، پکا"
     ]
    ]
   }
  },
  {
   "en": "Let someone ask my heart about your half-drawn arrow — where would this sweet, lingering sting have come from, had it passed clean through the liver? An arrow lodged halfway leaves a lasting ache; a clean shot would have ended everything. He prizes the prolonging pain over release.",
   "hi": "कोई मेरे दिल से पूछे तेरे तीर-ए-नीम-कश को — ये ख़लिश कहाँ से होती अगर वो जिगर के पार हो जाता? आधा खिंचा तीर देर तक टीसता है; आर-पार हो जाता तो सब ख़त्म। उन्हें रिहाई से ज़्यादा ये तड़पाती चुभन अज़ीज़ है।",
   "ur": "کوئی میرے دل سے پوچھے تیرے تیرِ نیم کش کو — یہ خلش کہاں سے ہوتی اگر وہ جگر کے پار ہو جاتا؟ آدھا کھنچا تیر دیر تک ٹیستا ہے؛ آر پار ہو جاتا تو سب ختم۔ انہیں رہائی سے زیادہ یہ تڑپاتی چبھن عزیز ہے۔",
   "words": {
    "en": [
     [
      "tir-e-nim-kash",
      "the half-drawn arrow"
     ],
     [
      "khalish",
      "a pricking, lingering pain"
     ],
     [
      "jigar",
      "the liver"
     ]
    ],
    "hi": [
     [
      "तीर-ए-नीम-कश",
      "आधा खिंचा तीर"
     ],
     [
      "ख़लिश",
      "टीस, चुभन"
     ],
     [
      "जिगर",
      "कलेजा"
     ]
    ],
    "ur": [
     [
      "تیرِ نیم کش",
      "آدھا کھنچا تیر"
     ],
     [
      "خلش",
      "ٹیس، چبھن"
     ],
     [
      "جگر",
      "کلیجہ"
     ]
    ]
   }
  },
  {
   "en": "What sort of friendship is this, that my friends have turned into preachers — if only there were some healer, some sharer of my grief. He wanted comfort, not counsel; the ones who should console him lecture him instead.",
   "hi": "ये कैसी दोस्ती है कि दोस्त नासेह बन गए — काश कोई चारासाज़ होता, कोई ग़म-गुसार होता। उन्हें तसल्ली चाहिए थी, नसीहत नहीं; जिन्हें ढाढस देना था वो उपदेश देने लगे।",
   "ur": "یہ کیسی دوستی ہے کہ دوست ناصح بن گئے — کاش کوئی چارہ ساز ہوتا، کوئی غم گسار ہوتا۔ انہیں تسلی چاہیے تھی، نصیحت نہیں؛ جنہیں ڈھارس دینا تھا وہ اپدیش دینے لگے۔",
   "words": {
    "en": [
     [
      "naseh",
      "an adviser, admonisher"
     ],
     [
      "chara-saz",
      "a healer"
     ],
     [
      "gham-gusar",
      "one who shares and eases grief"
     ]
    ],
    "hi": [
     [
      "नासेह",
      "नसीहत करने वाला"
     ],
     [
      "चारासाज़",
      "इलाज करने वाला"
     ],
     [
      "ग़म-गुसार",
      "ग़म बाँटने वाला"
     ]
    ],
    "ur": [
     [
      "ناصح",
      "نصیحت کرنے والا"
     ],
     [
      "چارہ ساز",
      "علاج کرنے والا"
     ],
     [
      "غم گسار",
      "غم بانٹنے والا"
     ]
    ]
   }
  },
  {
   "en": "Blood would drip from the vein of a stone and never stop — if what you take for grief were, in fact, a spark. His sorrow is really a fire: were it understood for what it is, it would make even stone bleed endlessly.",
   "hi": "पत्थर की रग से वो लहू टपकता जो फिर न थमता — जिसे तुम ग़म समझ रहे हो, अगर वो शरार होता। उनका ग़म असल में आग है: जो उसकी हक़ीक़त समझे तो पत्थर भी बे-थमे लहू बहाए।",
   "ur": "پتھر کی رگ سے وہ لہو ٹپکتا جو پھر نہ تھمتا — جسے تم غم سمجھ رہے ہو، اگر وہ شرار ہوتا۔ ان کا غم اصل میں آگ ہے: جو اس کی حقیقت سمجھے تو پتھر بھی بے تھمے لہو بہائے۔",
   "words": {
    "en": [
     [
      "rag-e-sang",
      "the vein of a stone"
     ],
     [
      "sharar",
      "a spark"
     ]
    ],
    "hi": [
     [
      "रग-ए-संग",
      "पत्थर की रग"
     ],
     [
      "शरार",
      "चिंगारी"
     ]
    ],
    "ur": [
     [
      "رگِ سنگ",
      "پتھر کی رگ"
     ],
     [
      "شرار",
      "چنگاری"
     ]
    ]
   }
  },
  {
   "en": "Though grief wears the soul away, where can one escape it, so long as there is a heart — were there no grief of love, there would be the grief of making a living. Sorrow is inescapable while one has a heart; if not the pain of love, then the grind of the world.",
   "hi": "ग़म अगरचे जान घिसता है, पर कहाँ बचें जब दिल है — इश्क़ का ग़म न होता तो रोज़गार का ग़म होता। जब तक दिल है, ग़म से बचाव नहीं; इश्क़ का दर्द न सही तो दुनियादारी का।",
   "ur": "غم اگرچہ جان گھستا ہے، پر کہاں بچیں جب دل ہے — عشق کا غم نہ ہوتا تو روزگار کا غم ہوتا۔ جب تک دل ہے، غم سے بچاؤ نہیں؛ عشق کا درد نہ سہی تو دنیاداری کا۔",
   "words": {
    "en": [
     [
      "jaan-gusil",
      "soul-wearing, exhausting"
     ],
     [
      "gham-e-rozgar",
      "the grief of livelihood"
     ]
    ],
    "hi": [
     [
      "जाँ-गुसिल",
      "जान घिसने वाला"
     ],
     [
      "ग़म-ए-रोज़गार",
      "रोज़ी-रोटी का ग़म"
     ]
    ],
    "ur": [
     [
      "جاں گسل",
      "جان گھسنے والا"
     ],
     [
      "غمِ روزگار",
      "روزی روٹی کا غم"
     ]
    ]
   }
  },
  {
   "en": "To whom can I say what the night of grief is — a terrible affliction? Dying would not have been so hard for me, had it only come once. The night of grief kills him again and again; a single death would have been a mercy.",
   "hi": "किससे कहूँ कि शब-ए-ग़म क्या है — बुरी बला है? मुझे मरना बुरा न लगता, अगर वो एक बार होता। ग़म की रात उन्हें बार-बार मारती है; एक बार की मौत तो रहम होती।",
   "ur": "کس سے کہوں کہ شبِ غم کیا ہے — بری بلا ہے؟ مجھے مرنا برا نہ لگتا، اگر وہ ایک بار ہوتا۔ غم کی رات انہیں بار بار مارتی ہے؛ ایک بار کی موت تو رحم ہوتی۔",
   "words": {
    "en": [
     [
      "shab-e-gham",
      "the night of grief"
     ],
     [
      "bala",
      "an affliction, a calamity"
     ]
    ],
    "hi": [
     [
      "शब-ए-ग़म",
      "ग़म की रात"
     ],
     [
      "बला",
      "आफ़त, मुसीबत"
     ]
    ],
    "ur": [
     [
      "شبِ غم",
      "غم کی رات"
     ],
     [
      "بلا",
      "آفت، مصیبت"
     ]
    ]
   }
  },
  {
   "en": "Dying, I was only disgraced — why did I not instead drown in the river? Then no funeral would be raised and no tomb would stand anywhere. Even his death brought shame; drowning would at least have erased every trace of him.",
   "hi": "मर कर भी हम रुस्वा ही हुए — क्यों न दरिया में डूब गए? तब न जनाज़ा उठता, न कहीं मज़ार होता। मौत में भी ज़िल्लत मिली; डूब जाते तो कम-से-कम कोई निशान न बचता।",
   "ur": "مر کر بھی ہم رسوا ہی ہوئے — کیوں نہ دریا میں ڈوب گئے؟ تب نہ جنازہ اٹھتا، نہ کہیں مزار ہوتا۔ موت میں بھی ذلت ملی؛ ڈوب جاتے تو کم از کم کوئی نشان نہ بچتا۔",
   "words": {
    "en": [
     [
      "rusva",
      "disgraced, dishonoured"
     ],
     [
      "gharq-e-darya",
      "drowned in the river"
     ],
     [
      "mazar",
      "a tomb, a grave"
     ]
    ],
    "hi": [
     [
      "रुस्वा",
      "बदनाम, ज़लील"
     ],
     [
      "ग़र्क़-ए-दरिया",
      "दरिया में डूबा"
     ],
     [
      "मज़ार",
      "क़ब्र, मक़बरा"
     ]
    ],
    "ur": [
     [
      "رسوا",
      "بدنام، ذلیل"
     ],
     [
      "غرقِ دریا",
      "دریا میں ڈوبا"
     ],
     [
      "مزار",
      "قبر، مقبرہ"
     ]
    ]
   }
  },
  {
   "en": "Who could ever see Him, for He is unique, utterly one — were there even a scent of duality, He would be met somewhere. A mystical turn: the One cannot be an object of sight precisely because there is no second; only duality could make Him visible.",
   "hi": "उसे कौन देख सकता है, कि वो यगाना है, यकता — अगर दुई की ज़रा भी बू होती तो कहीं दो-चार होता। एक सूफ़ियाना नुक्ता: वो वाहिद इसलिए दिखाई नहीं देता कि कोई दूसरा है ही नहीं; दुई होती तभी वो नज़र आता।",
   "ur": "اسے کون دیکھ سکتا ہے، کہ وہ یگانہ ہے، یکتا — اگر دوئی کی ذرا بھی بو ہوتی تو کہیں دو چار ہوتا۔ ایک صوفیانہ نکتہ: وہ واحد اس لیے دکھائی نہیں دیتا کہ کوئی دوسرا ہے ہی نہیں؛ دوئی ہوتی تبھی وہ نظر آتا۔",
   "words": {
    "en": [
     [
      "yagana",
      "unique, without peer"
     ],
     [
      "yakta",
      "the one and only"
     ],
     [
      "dui",
      "duality, two-ness"
     ]
    ],
    "hi": [
     [
      "यगाना",
      "अनन्य, बेमिसाल"
     ],
     [
      "यकता",
      "एकमात्र, अकेला"
     ],
     [
      "दुई",
      "द्वैत, दोपन"
     ]
    ],
    "ur": [
     [
      "یگانہ",
      "یکتا، بے مثل"
     ],
     [
      "یکتا",
      "واحد، اکیلا"
     ],
     [
      "دوئی",
      "دوئی، دو پن"
     ]
    ]
   }
  },
  {
   "en": "These questions of mysticism, this eloquent discourse of yours, Ghalib — we would have taken you for a saint, had you not been a wine-drinker. The closing verse's self-mocking wit: his mystical brilliance would pass for sainthood, but for his well-known drinking.",
   "hi": "ये तसव्वुफ़ के मसले, ये तेरा बयान, ग़ालिब — हम तुझे वली समझ लेते, अगर तू बादा-ख़्वार न होता। आख़िरी शेर की ख़ुद पर चोट: उनकी सूफ़ियाना फ़साहत वली बना देती, अगर उनकी मशहूर मयनोशी न होती।",
   "ur": "یہ تصوف کے مسئلے، یہ تیرا بیان، غالب — ہم تجھے ولی سمجھ لیتے، اگر تو بادہ خوار نہ ہوتا۔ آخری شعر کی خود پر چوٹ: ان کی صوفیانہ فصاحت ولی بنا دیتی، اگر ان کی مشہور مے نوشی نہ ہوتی۔",
   "words": {
    "en": [
     [
      "masail-e-tasavvuf",
      "the questions of Sufism/mysticism"
     ],
     [
      "vali",
      "a saint, a friend of God"
     ],
     [
      "bada-khwar",
      "a wine-drinker"
     ]
    ],
    "hi": [
     [
      "मसाईल-ए-तसव्वुफ़",
      "तसव्वुफ़ के सवाल"
     ],
     [
      "वली",
      "संत, ख़ुदा का दोस्त"
     ],
     [
      "बादा-ख़्वार",
      "शराब पीने वाला"
     ]
    ],
    "ur": [
     [
      "مسائلِ تصوف",
      "تصوف کے سوال"
     ],
     [
      "ولی",
      "ولی، خدا کا دوست"
     ],
     [
      "بادہ خوار",
      "شراب پینے والا"
     ]
    ]
   }
  }
 ],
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
 ],
 "204": [
  {
   "en": "I'm bewildered whether to weep for my heart or beat my breast over the liver; if I could afford it, I'd keep a hired mourner by my side. Grief is so vast he can't manage the mourning alone — he'd engage a professional wailer if means allowed. The opening verse.",
   "hi": "हैरान हूँ कि दिल को रोऊँ या जिगर को पीटूँ; अगर मक़्दूर (बिसात) हो तो एक नौहागर (मातम करने वाला) साथ रखूँ। ग़म इतना बड़ा कि अकेले मातम न हो पाए — वस की होती तो किराए का रोने वाला रख लेते। मतला।",
   "ur": "حیران ہوں کہ دل کو روؤں یا جگر کو پیٹوں؛ اگر مقدور (بساط) ہو تو ایک نوحہ گر (ماتم کرنے والا) ساتھ رکھوں۔ غم اتنا بڑا کہ اکیلے ماتم نہ ہو پائے — وس کی ہوتی تو کرائے کا رونے والا رکھ لیتے۔ مطلع۔",
   "words": {
    "en": [
     [
      "maqdur",
      "means, capacity"
     ],
     [
      "nauhagar",
      "a professional mourner"
     ]
    ],
    "hi": [
     [
      "मक़्दूर",
      "बिसात, सामर्थ्य"
     ],
     [
      "नौहागर",
      "मातम/नौहा करने वाला"
     ]
    ],
    "ur": [
     [
      "مقدور",
      "بساط، استطاعت"
     ],
     [
      "نوحہ گر",
      "ماتم/نوحہ کرنے والا"
     ]
    ]
   }
  },
  {
   "en": "Jealousy would not let me even name your house aloud — so I go asking everyone which way I should turn. His possessive secrecy forbids him to utter her address, so he wanders, vaguely asking strangers for directions.",
   "hi": "रश्क ने इतना भी न छोड़ा कि तेरे घर का नाम लूँ — सो हर किसी से पूछता फिरता हूँ कि किधर जाऊँ। ग़ैरत/जलन उसे महबूब का पता ज़बान पर लाने नहीं देती, सो वो यूँ ही सबसे राह पूछता भटकता है।",
   "ur": "رشک نے اتنا بھی نہ چھوڑا کہ تیرے گھر کا نام لوں — سو ہر کسی سے پوچھتا پھرتا ہوں کہ کدھر جاؤں۔ غیرت/جلن اسے محبوب کا پتا زبان پر لانے نہیں دیتی، سو وہ یوں ہی سب سے راہ پوچھتا بھٹکتا ہے۔",
   "words": {
    "en": [
     [
      "rashk",
      "jealousy, envy"
     ],
     [
      "kidhar",
      "which way"
     ]
    ],
    "hi": [
     [
      "रश्क",
      "जलन, ईर्ष्या"
     ],
     [
      "किधर",
      "किस ओर"
     ]
    ],
    "ur": [
     [
      "رشک",
      "جلن، حسد"
     ],
     [
      "کدھر",
      "کس اور"
     ]
    ]
   }
  },
  {
   "en": "I had to go to the rival's door a thousand times — would that I had never known the road to you! Because her street runs past his, the search for her kept dragging him to the rival's door; he rues ever learning her path.",
   "hi": "रक़ीब के दर पर हज़ार बार जाना पड़ा — काश मैं तेरी रहगुज़र (रास्ता) जानता ही न! महबूब की गली रक़ीब के पास थी, सो उसे ढूँढते हुए बार-बार रक़ीब के दरवाज़े जाना पड़ा; अब उस राह को जानने पर अफ़सोस है।",
   "ur": "رقیب کے در پر ہزار بار جانا پڑا — کاش میں تیری رہگزر (راستہ) جانتا ہی نہ! محبوب کی گلی رقیب کے پاس تھی، سو اسے ڈھونڈتے ہوئے بار بار رقیب کے دروازے جانا پڑا؛ اب اس راہ کو جاننے پر افسوس ہے۔",
   "words": {
    "en": [
     [
      "raqib",
      "the rival"
     ],
     [
      "rah-guzar",
      "a pathway, the road one takes"
     ]
    ],
    "hi": [
     [
      "रक़ीब",
      "प्रतिद्वंद्वी"
     ],
     [
      "रह-गुज़र",
      "रास्ता, गुज़रगाह"
     ]
    ],
    "ur": [
     [
      "رقیب",
      "حریف"
     ],
     [
      "رہگزر",
      "راستہ، گزرگاہ"
     ]
    ]
   }
  },
  {
   "en": "What is it, really, that — bound up so tight — should put me in awe? As though I don't already know your waist! A teasing, playful verse: her waist is proverbially so slender as to be almost nothing, so its being girded impresses him not at all.",
   "hi": "ऐसा क्या है जो कस के बाँध दिया जाए तो मेरी बला डरे — क्या मैं तुम्हारी कमर को जानता नहीं? एक शरारती शेर: उसकी कमर इतनी बारीक (मशहूरन ‘न के बराबर’) कि उसके कसे जाने से उसे कोई रौब नहीं।",
   "ur": "ایسا کیا ہے جو کس کے باندھ دیا جائے تو میری بلا ڈرے — کیا میں تمہاری کمر کو جانتا نہیں؟ ایک شرارتی شعر: اس کی کمر اتنی باریک (مشہوراً ‘نہ کے برابر’) کہ اس کے کسے جانے سے اسے کوئی رعب نہیں۔",
   "words": {
    "en": [
     [
      "kas ke bandhna",
      "to bind tightly"
     ],
     [
      "bala",
      "a calamity; here 'as if I care'"
     ],
     [
      "kamar",
      "the waist"
     ]
    ],
    "hi": [
     [
      "कस के बाँधना",
      "कसकर बाँधना"
     ],
     [
      "बला",
      "आफ़त; यहाँ ‘मेरी बला से’"
     ],
     [
      "कमर",
      "कमर"
     ]
    ],
    "ur": [
     [
      "کس کے باندھنا",
      "کس کر باندھنا"
     ],
     [
      "بلا",
      "آفت؛ یہاں ‘میری بلا سے’"
     ],
     [
      "کمر",
      "کمر"
     ]
    ]
   }
  },
  {
   "en": "Now even she says this man is without honour or name — had I known this, I would never have squandered my home. Even the beloved now calls him disreputable; had he foreseen such disgrace, he'd not have ruined himself for love.",
   "hi": "लो, अब वो भी कहती हैं कि ये बे-नंग-ओ-नाम (बे-इज़्ज़त) है — ये जानता तो घर न लुटाता। अब महबूब तक उसे बेआबरू कहता है; अगर पहले से मालूम होता कि इश्क़ ऐसी रुस्वाई लाएगा, तो अपना घर बर्बाद न करता।",
   "ur": "لو، اب وہ بھی کہتی ہیں کہ یہ بے ننگ و نام (بے عزت) ہے — یہ جانتا تو گھر نہ لٹاتا۔ اب محبوب تک اسے بے آبرو کہتا ہے؛ اگر پہلے سے معلوم ہوتا کہ عشق ایسی رسوائی لائے گا، تو اپنا گھر برباد نہ کرتا۔",
   "words": {
    "en": [
     [
      "be-nang-o-nam",
      "without honour or name"
     ],
     [
      "lutana",
      "to squander, to ruin"
     ]
    ],
    "hi": [
     [
      "बे-नंग-ओ-नाम",
      "बे-इज़्ज़त, बदनाम"
     ],
     [
      "लुटाना",
      "बर्बाद करना, गँवाना"
     ]
    ],
    "ur": [
     [
      "بے ننگ و نام",
      "بے عزت، بدنام"
     ],
     [
      "لٹانا",
      "برباد کرنا، گنوانا"
     ]
    ]
   }
  },
  {
   "en": "I walk a little way with every swift-footed traveller; I still haven't recognised my true guide. Rudderless, he keeps falling in behind anyone who moves fast, never yet having found the real guide to follow.",
   "hi": "मैं हर तेज़-रौ (तेज़ चलने वाले) के साथ थोड़ी दूर चल पड़ता हूँ; अभी तक अपने राहबर (रहनुमा) को पहचाना नहीं। बे-समत होकर हर तेज़ चलने वाले के पीछे कुछ दूर हो लेता है, क्योंकि सच्चा रहनुमा अब तक नहीं मिला।",
   "ur": "میں ہر تیز رو (تیز چلنے والے) کے ساتھ تھوڑی دور چل پڑتا ہوں؛ ابھی تک اپنے راہبر (رہنما) کو پہچانا نہیں۔ بے سمت ہو کر ہر تیز چلنے والے کے پیچھے کچھ دور ہو لیتا ہے، کیونکہ سچا رہنما اب تک نہیں ملا۔",
   "words": {
    "en": [
     [
      "tez-rau",
      "fast-moving, swift-footed"
     ],
     [
      "rahbar",
      "a guide, a leader"
     ]
    ],
    "hi": [
     [
      "तेज़-रौ",
      "तेज़ चलने वाला"
     ],
     [
      "राहबर",
      "रहनुमा, मार्गदर्शक"
     ]
    ],
    "ur": [
     [
      "تیز رو",
      "تیز چلنے والا"
     ],
     [
      "راہبر",
      "رہنما، رہبر"
     ]
    ]
   }
  },
  {
   "en": "Fools have declared my desire to be worship — do I really worship that tyrant idol? He rejects the charge of idolatry: his longing for the cruel beloved is not devotion of that kind.",
   "hi": "अहमक़ों ने (मेरी) ख़्वाहिश को परस्तिश (पूजा) क़रार दे दिया — क्या मैं उस बुत-ए-बेदादगर (ज़ालिम सनम) को पूजता हूँ? वो बुत-परस्ती के इल्ज़ाम को रद करते हैं: उस ज़ालिम महबूब की चाहत कोई इबादत नहीं।",
   "ur": "احمقوں نے (میری) خواہش کو پرستش (پوجا) قرار دے دیا — کیا میں اس بتِ بے داد گر (ظالم صنم) کو پوجتا ہوں؟ وہ بت پرستی کے الزام کو رد کرتے ہیں: اس ظالم محبوب کی چاہت کوئی عبادت نہیں۔",
   "words": {
    "en": [
     [
      "khwahish",
      "desire"
     ],
     [
      "parastish",
      "worship"
     ],
     [
      "but-e-bedad-gar",
      "the tyrant idol (the cruel beloved)"
     ]
    ],
    "hi": [
     [
      "ख़्वाहिश",
      "चाह, इच्छा"
     ],
     [
      "परस्तिश",
      "पूजा, इबादत"
     ],
     [
      "बुत-ए-बेदाद-गर",
      "ज़ालिम सनम (महबूब)"
     ]
    ],
    "ur": [
     [
      "خواہش",
      "چاہ، آرزو"
     ],
     [
      "پرستش",
      "پوجا، عبادت"
     ],
     [
      "بتِ بے داد گر",
      "ظالم صنم (محبوب)"
     ]
    ]
   }
  },
  {
   "en": "Again, lost in self-oblivion, I forgot the way to the beloved's lane — otherwise one day I'd have gone there to get news of my own self. His self lies in her street; in his ecstatic self-loss he forgot the path, or he'd have gone to recover himself.",
   "hi": "फिर बे-ख़ुदी में यार के कूचे की राह भूल गया — वरना एक दिन अपनी ख़बर लेने (अपने आप को ढूँढने) ज़रूर जाता। उसका अपना आप महबूब की गली में है; बे-ख़ुदी में राह भूल गया, वरना ख़ुद को पाने वहीं जाता।",
   "ur": "پھر بے خودی میں یار کے کوچے کی راہ بھول گیا — ورنہ ایک دن اپنی خبر لینے (اپنے آپ کو ڈھونڈنے) ضرور جاتا۔ اس کا اپنا آپ محبوب کی گلی میں ہے؛ بے خودی میں راہ بھول گیا، ورنہ خود کو پانے وہیں جاتا۔",
   "words": {
    "en": [
     [
      "be-khudi",
      "self-oblivion, ecstasy"
     ],
     [
      "rah-e-ku-e-yar",
      "the way to the beloved's lane"
     ],
     [
      "apni khabar",
      "news of one's own self"
     ]
    ],
    "hi": [
     [
      "बे-ख़ुदी",
      "आत्म-विस्मृति, मस्ती"
     ],
     [
      "राह-ए-कू-ए-यार",
      "महबूब की गली की राह"
     ],
     [
      "अपनी ख़बर",
      "अपने आप की ख़बर"
     ]
    ],
    "ur": [
     [
      "بے خودی",
      "خود فراموشی، مستی"
     ],
     [
      "راہِ کوئے یار",
      "محبوب کی گلی کی راہ"
     ],
     [
      "اپنی خبر",
      "اپنے آپ کی خبر"
     ]
    ]
   }
  },
  {
   "en": "I am judging the people of the world by my own measure — I have taken the wares of art to be something the heart prizes. He wrongly gauges the worldly by himself, supposing that they, like him, treasure the merchandise of talent (when they do not).",
   "hi": "अहल-ए-दहर (दुनिया वालों) का क़यास मैं अपने ऊपर कर रहा हूँ — मता-ए-हुनर (फ़न की पूँजी) को दिल-पज़ीर (पसंदीदा) समझ बैठा हूँ। वो दुनियादारों को अपने पैमाने से नापते हैं, ये मानकर कि उन्हें भी हुनर की क़द्र है — जो नहीं है।",
   "ur": "اہلِ دہر (دنیا والوں) کا قیاس میں اپنے اوپر کر رہا ہوں — متاعِ ہنر (فن کی پونجی) کو دل پذیر (پسندیدہ) سمجھ بیٹھا ہوں۔ وہ دنیا داروں کو اپنے پیمانے سے ناپتے ہیں، یہ مان کر کہ انہیں بھی ہنر کی قدر ہے — جو نہیں ہے۔",
   "words": {
    "en": [
     [
      "qayas",
      "to judge, to measure by analogy"
     ],
     [
      "ahl-e-dahr",
      "the people of the world"
     ],
     [
      "mata-e-hunar",
      "the merchandise of art/skill"
     ],
     [
      "dil-pazir",
      "heart-pleasing, prized"
     ]
    ],
    "hi": [
     [
      "क़यास",
      "अंदाज़ा, अपने से नापना"
     ],
     [
      "अहल-ए-दहर",
      "दुनिया वाले"
     ],
     [
      "मता-ए-हुनर",
      "फ़न/हुनर की पूँजी"
     ],
     [
      "दिल-पज़ीर",
      "दिल को भाने वाला"
     ]
    ],
    "ur": [
     [
      "قیاس",
      "اندازہ، اپنے سے ناپنا"
     ],
     [
      "اہلِ دہر",
      "دنیا والے"
     ],
     [
      "متاعِ ہنر",
      "فن/ہنر کی پونجی"
     ],
     [
      "دل پذیر",
      "دل کو بھانے والا"
     ]
    ]
   }
  },
  {
   "en": "Ghalib, God grant that I may behold Ali Bahadur of noble lineage, mounted upon the steed of grace. A closing verse of praise, wishing to see his patron, Nawab Ali Bahadur, riding in splendour.",
   "hi": "ग़ालिब, ख़ुदा करे कि मैं अली बहादुर-ए-आली-गुहर (ऊँचे ख़ानदान वाले) को समंद-ए-नाज़ (नाज़ के घोड़े) पर सवार देखूँ। एक मक़ता जो उनके मम्दूह (सरपरस्त) नवाब अली बहादुर को शान से सवार देखने की तमन्ना करता है।",
   "ur": "غالب، خدا کرے کہ میں علی بہادرِ عالی گہر (اونچے خاندان والے) کو سمندِ ناز (ناز کے گھوڑے) پر سوار دیکھوں۔ ایک مقطع جو ان کے ممدوح (سرپرست) نواب علی بہادر کو شان سے سوار دیکھنے کی تمنا کرتا ہے۔",
   "words": {
    "en": [
     [
      "savar-e-samand-naz",
      "mounted on the steed of grace/pride"
     ],
     [
      "ali-guhar",
      "of noble essence/lineage"
     ]
    ],
    "hi": [
     [
      "सवार-ए-समंद-नाज़",
      "नाज़ के घोड़े पर सवार"
     ],
     [
      "आली-गुहर",
      "ऊँचे ख़ानदान/गौहर वाला"
     ]
    ],
    "ur": [
     [
      "سوارِ سمندِ ناز",
      "ناز کے گھوڑے پر سوار"
     ],
     [
      "عالی گہر",
      "اونچے خاندان/گوہر والا"
     ]
    ]
   }
  }
 ],
 "205": [
  {
   "en": "I am not one lying forever at your door; a curse on a life like that — I am not a stone! He resents being taken for granted, like a stone fixed at her threshold; he has feeling and self-respect. A famous opening.",
   "hi": "मैं तेरे दर पर दाइम (हमेशा) पड़ा रहने वाला नहीं हूँ; ऐसी ज़िंदगी पर ख़ाक (लानत) — मैं कोई पत्थर तो नहीं! वो इस बात पर ख़फ़ा हैं कि उन्हें दहलीज़ के पत्थर-सा बे-एहसास समझ लिया जाए; उनमें भी ख़ुद्दारी और एहसास है। मशहूर मतला।",
   "ur": "میں تیرے در پر دائم (ہمیشہ) پڑا رہنے والا نہیں ہوں؛ ایسی زندگی پر خاک (لعنت) — میں کوئی پتھر تو نہیں! وہ اس بات پر خفا ہیں کہ انہیں دہلیز کے پتھر سا بے احساس سمجھ لیا جائے؛ ان میں بھی خودداری اور احساس ہے۔ مشہور مطلع۔",
   "words": {
    "en": [
     [
      "daim",
      "perpetually, always"
     ],
     [
      "khak aisi zindagi pe",
      "a curse (lit. dust) on such a life"
     ]
    ],
    "hi": [
     [
      "दाइम",
      "हमेशा, निरंतर"
     ],
     [
      "ख़ाक ऐसी ज़िंदगी पे",
      "ऐसी ज़िंदगी पर लानत"
     ]
    ],
    "ur": [
     [
      "دائم",
      "ہمیشہ، مسلسل"
     ],
     [
      "خاک ایسی زندگی پہ",
      "ایسی زندگی پر لعنت"
     ]
    ]
   }
  },
  {
   "en": "Why should the heart not grow weary of this ceaseless revolving? I am a human being — I am not a cup or goblet to be passed round and round. The constant churn of fortune wears him out; he is a man of feeling, not a wine-cup made to be whirled about.",
   "hi": "गर्दिश-ए-मुदाम (लगातार चक्कर) से दिल घबरा न जाए तो क्या? मैं इंसान हूँ, कोई पियाला या साग़र (जाम) नहीं कि घुमाया जाता रहूँ। मुसलसल उथल-पुथल थका देती है; वो जज़्बे वाले इंसान हैं, घुमाए जाने वाला जाम नहीं।",
   "ur": "گردشِ مدام (مسلسل چکر) سے دل گھبرا نہ جائے تو کیا؟ میں انسان ہوں، کوئی پیالہ یا ساغر (جام) نہیں کہ گھمایا جاتا رہوں۔ مسلسل اتھل پتھل تھکا دیتی ہے؛ وہ جذبے والے انسان ہیں، گھمائے جانے والا جام نہیں۔",
   "words": {
    "en": [
     [
      "gardish-e-mudam",
      "perpetual revolving (of fortune)"
     ],
     [
      "piyala-o-saghar",
      "cup and goblet"
     ]
    ],
    "hi": [
     [
      "गर्दिश-ए-मुदाम",
      "लगातार चक्कर/गर्दिश"
     ],
     [
      "पियाला ओ साग़र",
      "प्याला और जाम"
     ]
    ],
    "ur": [
     [
      "گردشِ مدام",
      "مسلسل گردش"
     ],
     [
      "پیالہ و ساغر",
      "پیالہ اور جام"
     ]
    ]
   }
  },
  {
   "en": "O Lord, for what reason does the age keep erasing me? I am no repeated letter on the tablet of the world. He protests being wiped out: he is unique, not a redundant word to be struck from the world's slate. A famous verse.",
   "hi": "या रब, ज़माना मुझे किसलिए मिटाता रहता है? मैं लौह-ए-जहाँ (दुनिया की तख़्ती) पर कोई हर्फ़-ए-मुकर्रर (दोहराया हुआ अक्षर) नहीं हूँ। वो मिटाए जाने पर एतराज़ करते हैं: वो बे-मिसाल हैं, कोई फ़ालतू लफ़्ज़ नहीं जिसे काट दिया जाए। मशहूर शेर।",
   "ur": "یا رب، زمانہ مجھے کس لیے مٹاتا رہتا ہے؟ میں لوحِ جہاں (دنیا کی تختی) پر کوئی حرفِ مکرر (دہرایا ہوا حرف) نہیں ہوں۔ وہ مٹائے جانے پر اعتراض کرتے ہیں: وہ بے مثال ہیں، کوئی فالتو لفظ نہیں جسے کاٹ دیا جائے۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "lauh-e-jahan",
      "the tablet of the world"
     ],
     [
      "harf-e-mukarrar",
      "a repeated/duplicated letter"
     ]
    ],
    "hi": [
     [
      "लौह-ए-जहाँ",
      "दुनिया की तख़्ती"
     ],
     [
      "हर्फ़-ए-मुकर्रर",
      "दोहराया हुआ अक्षर"
     ]
    ],
    "ur": [
     [
      "لوحِ جہاں",
      "دنیا کی تختی"
     ],
     [
      "حرفِ مکرر",
      "دہرایا ہوا حرف"
     ]
    ]
   }
  },
  {
   "en": "There ought to be a limit to the torment in punishment — after all I am a sinner, not an infidel. Even a sinner merits proportionate punishment; he is no unbeliever, to deserve endless torture.",
   "hi": "सज़ा में उक़ूबत (अज़ाब) की भी कोई हद होनी चाहिए — आख़िर मैं गुनाहगार हूँ, काफ़िर तो नहीं। गुनाहगार को भी मुनासिब सज़ा मिले; वो कोई काफ़िर नहीं कि बे-इंतिहा अज़ाब झेले।",
   "ur": "سزا میں عقوبت (عذاب) کی بھی کوئی حد ہونی چاہیے — آخر میں گناہ گار ہوں، کافر تو نہیں۔ گناہ گار کو بھی مناسب سزا ملے؛ وہ کوئی کافر نہیں کہ بے انتہا عذاب جھیلے۔",
   "words": {
    "en": [
     [
      "uqubat",
      "torment, severe punishment"
     ],
     [
      "gunahgar",
      "a sinner"
     ],
     [
      "kafir",
      "an infidel, unbeliever"
     ]
    ],
    "hi": [
     [
      "उक़ूबत",
      "अज़ाब, कठोर दंड"
     ],
     [
      "गुनाहगार",
      "पापी"
     ],
     [
      "काफ़िर",
      "नास्तिक, अधर्मी"
     ]
    ],
    "ur": [
     [
      "عقوبت",
      "عذاب، سخت سزا"
     ],
     [
      "گناہ گار",
      "گناہ گار"
     ],
     [
      "کافر",
      "کافر، منکر"
     ]
    ]
   }
  },
  {
   "en": "For what reason do you not hold me dear? I am not a ruby, an emerald, gold or a pearl. A reproach: is he valued only by the measure of wealth? He is no jewel — and perhaps that is why the worldly do not prize him.",
   "hi": "किस वजह से तुम मुझे अज़ीज़ (क़ीमती) नहीं जानते? मैं कोई लअ'ल, ज़मुर्रद, ज़र या गौहर तो नहीं। एक गिला: क्या सिर्फ़ दौलत से क़द्र होती है? वो जवाहर नहीं — शायद इसी से दुनियादार उन्हें नहीं सराहते।",
   "ur": "کس وجہ سے تم مجھے عزیز (قیمتی) نہیں جانتے؟ میں کوئی لعل، زمرد، زر یا گوہر تو نہیں۔ ایک گلہ: کیا صرف دولت سے قدر ہوتی ہے؟ وہ جواہر نہیں — شاید اسی سے دنیا دار انہیں نہیں سراہتے۔",
   "words": {
    "en": [
     [
      "aziz",
      "dear, precious"
     ],
     [
      "laal",
      "a ruby"
     ],
     [
      "zumurrud",
      "an emerald"
     ],
     [
      "zar-o-gauhar",
      "gold and pearl"
     ]
    ],
    "hi": [
     [
      "अज़ीज़",
      "प्यारा, क़ीमती"
     ],
     [
      "लअ'ल",
      "माणिक"
     ],
     [
      "ज़मुर्रद",
      "पन्ना"
     ],
     [
      "ज़र ओ गौहर",
      "सोना और मोती"
     ]
    ],
    "ur": [
     [
      "عزیز",
      "پیارا، قیمتی"
     ],
     [
      "لعل",
      "لعل، یاقوت"
     ],
     [
      "زمرد",
      "زمرد"
     ],
     [
      "زر و گوہر",
      "سونا اور موتی"
     ]
    ]
   }
  },
  {
   "en": "Why do you withhold your foot from my eyes? In rank I am no lower than the sun and the moon. He begs the honour of placing her foot on his eyes; in station he is no less than the sun or moon, who are not denied her light.",
   "hi": "तुम अपना क़दम मेरी आँखों से क्यूँ दरेग़ (वापस) रखते हो? रुत्बे में मैं महर-ओ-माह (सूरज-चाँद) से कम नहीं। वो क़दम आँखों पर रखने का शरफ़ माँगते हैं; मर्तबे में वो सूरज-चाँद से कमतर नहीं, जिन्हें ये रौशनी मयस्सर है।",
   "ur": "تم اپنا قدم میری آنکھوں سے کیوں دریغ (واپس) رکھتے ہو؟ رتبے میں میں مہر و ماہ (سورج چاند) سے کم نہیں۔ وہ قدم آنکھوں پر رکھنے کا شرف مانگتے ہیں؛ مرتبے میں وہ سورج چاند سے کمتر نہیں، جنہیں یہ روشنی میسر ہے۔",
   "words": {
    "en": [
     [
      "daregh",
      "withholding, grudging"
     ],
     [
      "rutba",
      "rank, station"
     ],
     [
      "mehr-o-mah",
      "sun and moon"
     ]
    ],
    "hi": [
     [
      "दरेग़",
      "रोक रखना, कंजूसी"
     ],
     [
      "रुत्बा",
      "मर्तबा, दर्जा"
     ],
     [
      "महर-ओ-माह",
      "सूरज और चाँद"
     ]
    ],
    "ur": [
     [
      "دریغ",
      "روک رکھنا، بخل"
     ],
     [
      "رتبہ",
      "مرتبہ، درجہ"
     ],
     [
      "مہر و ماہ",
      "سورج اور چاند"
     ]
    ]
   }
  },
  {
   "en": "Why do you forbid me to kiss your feet? Am I not even the equal of the sky? He protests the ban on kissing her feet: the very sky bends low to her — is he reckoned lower than the sky?",
   "hi": "तुम मुझे क़दम-बोसी (पाँव चूमने) से क्यूँ मनअ करते हो? क्या मैं आसमान के भी बराबर नहीं हूँ? वो पाँव चूमने की मनाही पर एतराज़ करते हैं: आसमान तक तेरे आगे झुकता है — क्या मैं उससे भी कमतर हूँ?",
   "ur": "تم مجھے قدم بوسی (پاؤں چومنے) سے کیوں منع کرتے ہو؟ کیا میں آسمان کے بھی برابر نہیں ہوں؟ وہ پاؤں چومنے کی ممانعت پر اعتراض کرتے ہیں: آسمان تک تیرے آگے جھکتا ہے — کیا میں اس سے بھی کمتر ہوں؟",
   "words": {
    "en": [
     [
      "mana-e-qadam-bos",
      "forbidding the kissing of feet"
     ],
     [
      "asman",
      "the sky"
     ]
    ],
    "hi": [
     [
      "मनअ-ए-क़दम-बोस",
      "पाँव चूमने की मनाही"
     ],
     [
      "आसमान",
      "आकाश"
     ]
    ],
    "ur": [
     [
      "منعِ قدم بوس",
      "پاؤں چومنے کی ممانعت"
     ],
     [
      "آسمان",
      "آسمان"
     ]
    ]
   }
  },
  {
   "en": "Ghalib, you are a pensioner now — so pray for the King; gone are the days when you used to say 'I am no one's servant.' The closing verse, wryly: now a stipendiary of the court, he must bless the King; his old proud independence is a thing of the past.",
   "hi": "ग़ालिब, अब तुम वज़ीफ़ा-ख़्वार (पेंशनयाफ़्ता) हो — सो शाह को दुआ दो; वो दिन गए जब कहते थे ‘मैं किसी का नौकर नहीं’। मक़ता, तंज़ के साथ: अब दरबार के वज़ीफ़े पर हैं तो बादशाह को दुआ देनी है; पुरानी ख़ुद्दार आज़ादी अब बाक़ी नहीं।",
   "ur": "غالب، اب تم وظیفہ خوار (پنشن یافتہ) ہو — سو شاہ کو دعا دو؛ وہ دن گئے جب کہتے تھے ‘میں کسی کا نوکر نہیں’۔ مقطع، طنز کے ساتھ: اب دربار کے وظیفے پر ہیں تو بادشاہ کو دعا دینی ہے؛ پرانی خوددار آزادی اب باقی نہیں۔",
   "words": {
    "en": [
     [
      "wazifa-khwar",
      "a pensioner, a stipendiary"
     ],
     [
      "shah",
      "the king"
     ],
     [
      "naukar",
      "a servant"
     ]
    ],
    "hi": [
     [
      "वज़ीफ़ा-ख़्वार",
      "पेंशनयाफ़्ता, वज़ीफ़े वाला"
     ],
     [
      "शाह",
      "बादशाह"
     ],
     [
      "नौकर",
      "सेवक"
     ]
    ],
    "ur": [
     [
      "وظیفہ خوار",
      "پنشن یافتہ، وظیفے والا"
     ],
     [
      "شاہ",
      "بادشاہ"
     ],
     [
      "نوکر",
      "نوکر، خادم"
     ]
    ]
   }
  }
 ],
 "206": [
  {
   "en": "You all say, calmly, that the musk-haired idol has come; just once, let someone cry it out in a flurry — 'She's here!' He wants the news of the beloved's arrival announced not with composure but with breathless, agitated joy. The opening verse.",
   "hi": "तुम सब कहते तो हो कि बुत-ए-ग़ालिया-मू (ख़ुशबूदार ज़ुल्फ़ों वाला सनम) आए; एक बार कोई घबराकर कहे तो, कि ‘वो आए!’ वो चाहते हैं कि महबूब के आने की ख़बर इत्मीनान से नहीं, बे-ताबी और हड़बड़ाहट में दी जाए। मतला।",
   "ur": "تم سب کہتے تو ہو کہ بتِ غالیہ مو (خوشبودار زلفوں والا صنم) آئے؛ ایک بار کوئی گھبرا کر کہے تو، کہ ‘وہ آئے!’ وہ چاہتے ہیں کہ محبوب کے آنے کی خبر اطمینان سے نہیں، بے تابی اور ہڑبڑاہٹ میں دی جائے۔ مطلع۔",
   "words": {
    "en": [
     [
      "but-e-ghaliya-mu",
      "the idol with musk-scented tresses"
     ],
     [
      "yak martaba",
      "once"
     ],
     [
      "ghabra ke",
      "in agitation, flurried"
     ]
    ],
    "hi": [
     [
      "बुत-ए-ग़ालिया-मू",
      "ख़ुशबूदार ज़ुल्फ़ों वाला सनम"
     ],
     [
      "यक मर्तबा",
      "एक बार"
     ],
     [
      "घबरा के",
      "घबराकर, बेताबी से"
     ]
    ],
    "ur": [
     [
      "بتِ غالیہ مو",
      "خوشبودار زلفوں والا صنم"
     ],
     [
      "یک مرتبہ",
      "ایک بار"
     ],
     [
      "گھبرا کے",
      "گھبرا کر، بے تابی سے"
     ]
    ]
   }
  },
  {
   "en": "I am in the tussle of the death-throes; yes, O drawing-power of love — let it be that I can say nothing, yet she comes to ask after me. Dying and speechless, he still hopes the sheer force of love will bring her to his side.",
   "hi": "मैं नज़अ' (मौत) की कशमकश में हूँ; हाँ, ऐ जज़्ब-ए-मोहब्बत — भले कुछ कह न सकूँ, पर वो मेरे पूछने (हाल पूछने) को आ जाए। दम तोड़ते, ख़ामोश — फिर भी उम्मीद कि इश्क़ की कशिश उन्हें सिरहाने ले आए।",
   "ur": "میں نزع (موت) کی کشمکش میں ہوں؛ ہاں، اے جذبِ محبت — بھلے کچھ کہہ نہ سکوں، پر وہ میرے پوچھنے (حال پوچھنے) کو آ جائے۔ دم توڑتے، خاموش — پھر بھی امید کہ عشق کی کشش انہیں سرہانے لے آئے۔",
   "words": {
    "en": [
     [
      "kashmakash-e-naza",
      "the struggle of the death-throes"
     ],
     [
      "jazb-e-mohabbat",
      "the drawing-power of love"
     ]
    ],
    "hi": [
     [
      "कशमकश-ए-नज़अ'",
      "मौत की कशमकश"
     ],
     [
      "जज़्ब-ए-मोहब्बत",
      "मोहब्बत की कशिश"
     ]
    ],
    "ur": [
     [
      "کشمکشِ نزع",
      "موت کی کشمکش"
     ],
     [
      "جذبِ محبت",
      "محبت کی کشش"
     ]
    ]
   }
  },
  {
   "en": "It is a condition of lightning, flame and quicksilver; her very coming I cannot even grasp — though she does come. Her arrival is so dazzling and swift — like a thunderbolt, a flame, running mercury — that he cannot comprehend it even as it happens.",
   "hi": "ये तो साइक़ा (बिजली), शो'ला और सीमाब (पारा) का-सा आलम है; उसका आना मेरी समझ में आता ही नहीं, गो (वो) आए। उसकी आमद इतनी चौंधियाने वाली और तेज़ — बिजली, आग, बहते पारे-सी — कि आते हुए भी पकड़ में नहीं आती।",
   "ur": "یہ تو صاعقہ (بجلی)، شعلہ اور سیماب (پارہ) کا سا عالم ہے؛ اس کا آنا میری سمجھ میں آتا ہی نہیں، گو (وہ) آئے۔ اس کی آمد اتنی چوندھیانے والی اور تیز — بجلی، آگ، بہتے پارے سی — کہ آتے ہوئے بھی پکڑ میں نہیں آتی۔",
   "words": {
    "en": [
     [
      "saiqa",
      "lightning, a thunderbolt"
     ],
     [
      "shola",
      "a flame"
     ],
     [
      "simab",
      "quicksilver, mercury"
     ]
    ],
    "hi": [
     [
      "साइक़ा",
      "बिजली, वज्र"
     ],
     [
      "शो'ला",
      "लौ, ज्वाला"
     ],
     [
      "सीमाब",
      "पारा"
     ]
    ],
    "ur": [
     [
      "صاعقہ",
      "بجلی، آسمانی بجلی"
     ],
     [
      "شعلہ",
      "لو، شعلہ"
     ],
     [
      "سیماب",
      "پارہ"
     ]
    ]
   }
  },
  {
   "en": "It is plain the two questioning angels won't flee in alarm from me — yes, but what if the smell of last night's wine should come from my mouth! A flash of irreverent wit: the grave-angels won't recoil from him in dread, only — perhaps — at the wine still on his breath.",
   "hi": "ज़ाहिर है कि नकीरैन (क़ब्र में सवाल करने वाले दो फ़रिश्ते) मुझ से घबराकर न भागेंगे — हाँ, मगर (क्या अजब) मुँह से बादा-ए-दोशीना (कल रात की शराब) की बू आ जाए! एक गुस्ताख़ाना तंज़: फ़रिश्ते उससे डरकर नहीं भागेंगे, हाँ शायद उसकी शराबी साँस से ज़रूर हिचकें।",
   "ur": "ظاہر ہے کہ نکیرین (قبر میں سوال کرنے والے دو فرشتے) مجھ سے گھبرا کر نہ بھاگیں گے — ہاں، مگر (کیا عجب) منہ سے بادۂ دوشینہ (کل رات کی شراب) کی بو آ جائے! ایک گستاخانہ طنز: فرشتے اس سے ڈر کر نہیں بھاگیں گے، ہاں شاید اس کی شرابی سانس سے ضرور ہچکیں۔",
   "words": {
    "en": [
     [
      "nakirain",
      "the two angels who question the dead"
     ],
     [
      "bada-e-doshina",
      "last night's wine"
     ],
     [
      "bu",
      "a smell, an odour"
     ]
    ],
    "hi": [
     [
      "नकीरैन",
      "क़ब्र के दो सवाल करने वाले फ़रिश्ते"
     ],
     [
      "बादा-ए-दोशीना",
      "कल रात की शराब"
     ],
     [
      "बू",
      "गंध, महक"
     ]
    ],
    "ur": [
     [
      "نکیرین",
      "قبر کے دو سوال کرنے والے فرشتے"
     ],
     [
      "بادۂ دوشینہ",
      "کل رات کی شراب"
     ],
     [
      "بو",
      "بو، مہک"
     ]
    ]
   }
  },
  {
   "en": "I neither fear the executioner nor quarrel with the preacher; I have recognized Him, in whatever guise and whoever comes. Beyond fear of death or dispute with the moralist, he perceives the one Divine reality behind every form that appears.",
   "hi": "न जल्लाद से डरता हूँ, न वाइज़ से झगड़ता हूँ; मैं तो उसे पहचान चुका हूँ — जिस भेस में, जो भी आए। मौत का ख़ौफ़ न वाइज़ से बहस: वो हर सूरत के पीछे एक ही हक़ीक़त को पहचानते हैं।",
   "ur": "نہ جلاد سے ڈرتا ہوں، نہ واعظ سے جھگڑتا ہوں؛ میں تو اسے پہچان چکا ہوں — جس بھیس میں، جو بھی آئے۔ موت کا خوف نہ واعظ سے بحث: وہ ہر صورت کے پیچھے ایک ہی حقیقت کو پہچانتے ہیں۔",
   "words": {
    "en": [
     [
      "jallad",
      "the executioner"
     ],
     [
      "waiz",
      "the preacher, moralist"
     ],
     [
      "bhes",
      "a disguise, a guise"
     ]
    ],
    "hi": [
     [
      "जल्लाद",
      "वधिक, जल्लाद"
     ],
     [
      "वाइ'ज़",
      "उपदेशक, वाइज़"
     ],
     [
      "भेस",
      "वेश, रूप"
     ]
    ],
    "ur": [
     [
      "جلاد",
      "جلاد"
     ],
     [
      "واعظ",
      "واعظ، ناصح"
     ],
     [
      "بھیس",
      "بھیس، روپ"
     ]
    ]
   }
  },
  {
   "en": "Yes, O seekers — who will stomach the taunt of 'not finding'? Seeing that He is not to be found, I went and lost my own self. The mystic turn: rather than endure the reproach of failing to find the Divine, the seeker annihilates the self — and that self-loss is itself the finding.",
   "hi": "हाँ, ऐ अहल-ए-तलब (तलाश करने वालो) — ‘न मिलने’ का ताना कौन सुने? देखा कि वो मिलता नहीं, तो अपने ही आप को खो आए। सूफ़ियाना मोड़: माबूद के न मिलने के ताने सहने के बजाय तालिब ख़ुद को मिटा देता है — यही फ़ना ही पाना है।",
   "ur": "ہاں، اے اہلِ طلب (تلاش کرنے والو) — ‘نہ ملنے’ کا طعنہ کون سنے؟ دیکھا کہ وہ ملتا نہیں، تو اپنے ہی آپ کو کھو آئے۔ صوفیانہ موڑ: معبود کے نہ ملنے کے طعنے سہنے کے بجائے طالب خود کو مٹا دیتا ہے — یہی فنا ہی پانا ہے۔",
   "words": {
    "en": [
     [
      "ahl-e-talab",
      "the seekers"
     ],
     [
      "tana-e-na-yaft",
      "the taunt of not-finding"
     ],
     [
      "apne ko kho aana",
      "to lose one's own self"
     ]
    ],
    "hi": [
     [
      "अहल-ए-तलब",
      "तलाश करने वाले"
     ],
     [
      "ताना-ए-ना-याफ़्त",
      "न पाने का ताना"
     ],
     [
      "अपने को खो आना",
      "ख़ुद को खो देना"
     ]
    ],
    "ur": [
     [
      "اہلِ طلب",
      "تلاش کرنے والے"
     ],
     [
      "طعنۂ نایافت",
      "نہ پانے کا طعنہ"
     ],
     [
      "اپنے کو کھو آنا",
      "خود کو کھو دینا"
     ]
    ]
   }
  },
  {
   "en": "It is not my way to sit idle in comfort; if there's no admittance at that door, then let me at least go round the Kaaba. Restless in devotion: denied the beloved's threshold, he turns his pilgrimage to the Kaaba — he must be found worshipping at some door.",
   "hi": "आराम से बैठ रहना मेरा शेवा (तरीक़ा) नहीं; उस (महबूब के) दर पर बार (रसाई) न हो तो का'बे ही का तवाफ़ कर आएँ। बेक़रार बंदगी: महबूब की दहलीज़ न मिले तो का'बे की ओर रुख़ — किसी न किसी दर पर सजदा तो करना ही है।",
   "ur": "آرام سے بیٹھ رہنا میرا شیوہ (طریقہ) نہیں؛ اس (محبوب کے) در پر بار (رسائی) نہ ہو تو کعبے ہی کا طواف کر آئیں۔ بے قرار بندگی: محبوب کی دہلیز نہ ملے تو کعبے کی اور رخ — کسی نہ کسی در پر سجدہ تو کرنا ہی ہے۔",
   "words": {
    "en": [
     [
      "shewa",
      "a way, a habit"
     ],
     [
      "bar",
      "admittance, access"
     ],
     [
      "kaaba",
      "the Kaaba at Mecca"
     ]
    ],
    "hi": [
     [
      "शेवा",
      "तरीक़ा, आदत"
     ],
     [
      "बार",
      "रसाई, पहुँच"
     ],
     [
      "का'बा",
      "मक्का का का'बा"
     ]
    ],
    "ur": [
     [
      "شیوہ",
      "طریقہ، عادت"
     ],
     [
      "بار",
      "رسائی، باریابی"
     ],
     [
      "کعبہ",
      "مکہ کا کعبہ"
     ]
    ]
   }
  },
  {
   "en": "My companions made a fine speech about the power of my weeping; they themselves stayed dry — but they drowned me by it. His friends discoursed learnedly on the effect of his tears, untouched themselves, while their very talk only drowned him the deeper.",
   "hi": "हम-नफ़सों (साथियों) ने मेरे गिर्या (रोने) के असर पर तक़रीर (भाषण) की; अच्छे रहे आप (ख़ुश्क रहे), मगर मुझे डुबो आए। दोस्तों ने उसके आँसुओं के असर पर इल्मी बातें कीं — ख़ुद सूखे रहे, और उनकी बातों ने उसे और गहरा डुबो दिया।",
   "ur": "ہم نفسوں (ساتھیوں) نے میرے گریہ (رونے) کے اثر پر تقریر (بھاشن) کی؛ اچھے رہے آپ (خشک رہے)، مگر مجھے ڈبو آئے۔ دوستوں نے اس کے آنسوؤں کے اثر پر علمی باتیں کیں — خود سوکھے رہے، اور ان کی باتوں نے اسے اور گہرا ڈبو دیا۔",
   "words": {
    "en": [
     [
      "ham-nafas",
      "a companion, an intimate"
     ],
     [
      "asar-e-girya",
      "the effect of weeping"
     ],
     [
      "taqrir",
      "a speech, a discourse"
     ]
    ],
    "hi": [
     [
      "हम-नफ़स",
      "हमदम, साथी"
     ],
     [
      "असर-ए-गिर्या",
      "रोने का असर"
     ],
     [
      "तक़रीर",
      "भाषण, बयान"
     ]
    ],
    "ur": [
     [
      "ہم نفس",
      "ہم دم، ساتھی"
     ],
     [
      "اثرِ گریہ",
      "رونے کا اثر"
     ],
     [
      "تقریر",
      "تقریر، بیان"
     ]
    ]
   }
  },
  {
   "en": "What is there to say of that assembly of coquetry, Ghalib? I too went there — and came back weeping over your fate. The closing verse: the beloved's dazzling gathering is beyond description; he went, and returned only to shed tears over Ghalib's own ill-fortune.",
   "hi": "उस अंजुमन-ए-नाज़ (नाज़ की महफ़िल) की क्या बात, ग़ालिब? हम भी वहाँ गए और तेरी तक़दीर को रो आए। मक़ता: महबूब की जगमगाती महफ़िल बयान से बाहर; वो गए, और लौटकर बस अपनी (ग़ालिब की) क़िस्मत पर रो दिए।",
   "ur": "اس انجمنِ ناز (ناز کی محفل) کی کیا بات، غالب؟ ہم بھی وہاں گئے اور تیری تقدیر کو رو آئے۔ مقطع: محبوب کی جگمگاتی محفل بیان سے باہر؛ وہ گئے، اور لوٹ کر بس اپنی (غالب کی) قسمت پر رو دیے۔",
   "words": {
    "en": [
     [
      "anjuman-e-naz",
      "the assembly of coquetry"
     ],
     [
      "taqdir",
      "fate, destiny"
     ]
    ],
    "hi": [
     [
      "अंजुमन-ए-नाज़",
      "नाज़ की महफ़िल"
     ],
     [
      "तक़दीर",
      "क़िस्मत, भाग्य"
     ]
    ],
    "ur": [
     [
      "انجمنِ ناز",
      "ناز کی محفل"
     ],
     [
      "تقدیر",
      "قسمت، نصیب"
     ]
    ]
   }
  }
 ],
 "212": [
  {
   "en": "It was only right that you should have watched the road for me a few days more; why did you go on alone — now wait, alone, a few days more. Addressed to the young dead: you should have waited for me, not left so soon; now tarry a little, for I will follow. The opening verse of an elegy.",
   "hi": "लाज़िम था कि तुम कुछ दिन और मेरी राह देखते; तन्हा (अकेले) क्यों चले गए — अब कुछ दिन और तन्हा ही रहो (ठहरो)। मरने वाले (आरिफ़) से ख़िताब: तुम्हें मेरा इंतज़ार करना था, इतनी जल्दी न जाना था; अब ज़रा ठहरो, मैं भी आता हूँ। मर्सिये का मतला।",
   "ur": "لازم تھا کہ تم کچھ دن اور میری راہ دیکھتے؛ تنہا (اکیلے) کیوں چلے گئے — اب کچھ دن اور تنہا ہی رہو (ٹھہرو)۔ مرنے والے (عارف) سے خطاب: تمہیں میرا انتظار کرنا تھا، اتنی جلدی نہ جانا تھا؛ اب ذرا ٹھہرو، میں بھی آتا ہوں۔ مرثیے کا مطلع۔",
   "words": {
    "en": [
     [
      "lazim",
      "incumbent, fitting"
     ],
     [
      "rasta dekhna",
      "to await, watch the road"
     ],
     [
      "tanha",
      "alone"
     ]
    ],
    "hi": [
     [
      "लाज़िम",
      "ज़रूरी, मुनासिब"
     ],
     [
      "रस्ता देखना",
      "इंतज़ार करना"
     ],
     [
      "तन्हा",
      "अकेला"
     ]
    ],
    "ur": [
     [
      "لازم",
      "ضروری، مناسب"
     ],
     [
      "رستہ دیکھنا",
      "انتظار کرنا"
     ],
     [
      "تنہا",
      "اکیلا"
     ]
    ]
   }
  },
  {
   "en": "My head will wear away even if your threshold-stone does not; I am here, rubbing my forehead at your door, a few days more. He will go on prostrating at the grave's stone until his own head is ground to nothing.",
   "hi": "सर घिस-घिसकर मिट जाएगा, पर तेरा पत्थर (संग-ए-आस्ताँ) न घिसेगा; मैं तेरे दर पर नासिया-फ़रसा (माथा रगड़ता) हूँ कुछ दिन और। वो क़ब्र के पत्थर पर सज्दे करते रहेंगे, यहाँ तक कि उनका अपना सर घिसकर मिट जाए।",
   "ur": "سر گھس گھس کر مٹ جائے گا، پر تیرا پتھر (سنگِ آستاں) نہ گھسے گا؛ میں تیرے در پر ناصیہ فرسا (ماتھا رگڑتا) ہوں کچھ دن اور۔ وہ قبر کے پتھر پر سجدے کرتے رہیں گے، یہاں تک کہ ان کا اپنا سر گھس کر مٹ جائے۔",
   "words": {
    "en": [
     [
      "sar",
      "the head"
     ],
     [
      "nasiya-farsa",
      "rubbing the forehead (in homage)"
     ]
    ],
    "hi": [
     [
      "सर",
      "सिर"
     ],
     [
      "नासिया-फ़रसा",
      "माथा रगड़ने वाला"
     ]
    ],
    "ur": [
     [
      "سر",
      "سر"
     ],
     [
      "ناصیہ فرسا",
      "ماتھا رگڑنے والا"
     ]
    ]
   }
  },
  {
   "en": "You came only yesterday, and today you already say 'let me go'; granted that forever is not good — but stay a few days more. A reproach to the one taken so soon: you arrived only just now, why leave already — not for ever, only a little longer.",
   "hi": "कल ही तो आए थे और आज ही कहते हो कि चला जाऊँ; माना कि हमेशा (रहना) अच्छा नहीं — पर कुछ दिन और (रुको)। जल्दी रुख़्सत होने वाले से गिला: अभी तो आए थे, इतनी जल्दी क्यों जाना — हमेशा नहीं, बस थोड़ा और।",
   "ur": "کل ہی تو آئے تھے اور آج ہی کہتے ہو کہ چلا جاؤں؛ مانا کہ ہمیشہ (رہنا) اچھا نہیں — پر کچھ دن اور (رکو)۔ جلدی رخصت ہونے والے سے گلہ: ابھی تو آئے تھے، اتنی جلدی کیوں جانا — ہمیشہ نہیں، بس تھوڑا اور۔",
   "words": {
    "en": [
     [
      "kal",
      "yesterday"
     ],
     [
      "hamesha",
      "forever, always"
     ]
    ],
    "hi": [
     [
      "कल",
      "बीता कल"
     ],
     [
      "हमेशा",
      "सदा, हमेशा"
     ]
    ],
    "ur": [
     [
      "کل",
      "گزرا کل"
     ],
     [
      "ہمیشہ",
      "سدا، ہمیشہ"
     ]
    ]
   }
  },
  {
   "en": "As you leave, you say 'we'll meet on Doomsday' — how splendid! as though Doomsday were just some other near day. Bitter irony: his 'see you at the Resurrection' treats that unimaginably distant day as if it were merely a little while away.",
   "hi": "जाते हुए कहते हो ‘क़यामत को मिलेंगे’; क्या ख़ूब — गोया क़यामत भी बस कोई (नज़दीकी) दिन और है! तल्ख़ तंज़: ‘हश्र के दिन मिलेंगे’ — जैसे वो बे-इंतिहा दूर दिन महज़ ‘कुछ दिन और’ हो।",
   "ur": "جاتے ہوئے کہتے ہو ‘قیامت کو ملیں گے’؛ کیا خوب — گویا قیامت بھی بس کوئی (نزدیکی) دن اور ہے! تلخ طنز: ‘حشر کے دن ملیں گے’ — جیسے وہ بے انتہا دور دن محض ‘کچھ دن اور’ ہو۔",
   "words": {
    "en": [
     [
      "qayamat",
      "Doomsday, the Resurrection"
     ],
     [
      "goya",
      "as if, as though"
     ]
    ],
    "hi": [
     [
      "क़यामत",
      "हश्र, महाप्रलय"
     ],
     [
      "गोया",
      "मानो, जैसे"
     ]
    ],
    "ur": [
     [
      "قیامت",
      "حشر، قیامت"
     ],
     [
      "گویا",
      "مانو، جیسے"
     ]
    ]
   }
  },
  {
   "en": "Yes, O aged heaven — Arif was still young; what would it have cost you had he not died for a few days more? Naming the dead boy at last: he was so young — would it have harmed the old, cruel sky to grant him even a little more life? A verse of piercing grief.",
   "hi": "हाँ, ऐ फ़लक-ए-पीर (बूढ़े आसमान) — आरिफ़ अभी जवान था; तेरा क्या बिगड़ जाता जो वो कुछ दिन और न मरता? आख़िर आरिफ़ का नाम: वो इतना कम-उम्र था — बूढ़े, ज़ालिम आसमान का क्या घटता जो उसे ज़रा और जीने देता? दर्द से भरा शेर।",
   "ur": "ہاں، اے فلکِ پیر (بوڑھے آسمان) — عارف ابھی جوان تھا؛ تیرا کیا بگڑ جاتا جو وہ کچھ دن اور نہ مرتا؟ آخر عارف کا نام: وہ اتنا کم عمر تھا — بوڑھے، ظالم آسمان کا کیا گھٹتا جو اسے ذرا اور جینے دیتا؟ درد سے بھرا شعر۔",
   "words": {
    "en": [
     [
      "falak-e-pir",
      "the aged heaven/sky"
     ],
     [
      "javan",
      "young"
     ],
     [
      "arif",
      "Arif, the poet's young kinsman"
     ]
    ],
    "hi": [
     [
      "फ़लक-ए-पीर",
      "बूढ़ा आसमान"
     ],
     [
      "जवाँ",
      "जवान, नौजवान"
     ],
     [
      "आरिफ़",
      "आरिफ़ (ग़ालिब का नौजवान अज़ीज़)"
     ]
    ],
    "ur": [
     [
      "فلکِ پیر",
      "بوڑھا آسمان"
     ],
     [
      "جواں",
      "جوان، نوجوان"
     ],
     [
      "عارف",
      "عارف (غالب کا نوجوان عزیز)"
     ]
    ]
   }
  },
  {
   "en": "You were the full moon of the fourteenth night to my house; then why did that look of the house not last a few days more? Arif was the radiant full moon lighting his home — and the poet asks why that brightness could not remain even a little longer.",
   "hi": "तुम मेरे घर के माह-ए-शब-ए-चार-दहुम (चौदहवीं रात के चाँद) थे; फिर घर का वो नक़्शा (रौनक़) कुछ दिन और क्यों न रहा? आरिफ़ घर को रौशन करता पूरा चाँद था; वो चमक ज़रा और क्यों न ठहरी?",
   "ur": "تم میرے گھر کے ماہِ شبِ چاردہم (چودھویں رات کے چاند) تھے؛ پھر گھر کا وہ نقشہ (رونق) کچھ دن اور کیوں نہ رہا؟ عارف گھر کو روشن کرتا پورا چاند تھا؛ وہ چمک ذرا اور کیوں نہ ٹھہری؟",
   "words": {
    "en": [
     [
      "mah-e-shab-e-char-dahum",
      "the moon of the fourteenth night (the full moon)"
     ],
     [
      "naqsha",
      "look, aspect, appearance"
     ]
    ],
    "hi": [
     [
      "माह-ए-शब-ए-चार-दहुम",
      "चौदहवीं रात का (पूरा) चाँद"
     ],
     [
      "नक़्शा",
      "रूप, रौनक़, नक़्शा"
     ]
    ],
    "ur": [
     [
      "ماہِ شبِ چاردہم",
      "چودھویں رات کا (پورا) چاند"
     ],
     [
      "نقشہ",
      "روپ، رونق، نقشہ"
     ]
    ]
   }
  },
  {
   "en": "What strict accounts of give-and-take did you have, that the Angel of Death had to press the claim now — he could have waited a few days more? Why was Death in such haste to collect him, as if dunning an urgent debt that could not wait?",
   "hi": "तुम्हारे ऐसे कौन-से खरे दाद-ओ-सितद (लेन-देन के पक्के हिसाब) थे, कि मलक-उल-मौत (मौत का फ़रिश्ता) कुछ दिन और ठहरकर तक़ाज़ा (वसूली) करता? मौत को उसे ले जाने की इतनी क्या जल्दी थी, गोया कोई फ़ौरी क़र्ज़ वसूलना हो?",
   "ur": "تمہارے ایسے کون سے کھرے داد و ستد (لین دین کے پکے حساب) تھے، کہ ملک الموت (موت کا فرشتہ) کچھ دن اور ٹھہر کر تقاضا (وصولی) کرتا؟ موت کو اسے لے جانے کی اتنی کیا جلدی تھی، گویا کوئی فوری قرض وصولنا ہو؟",
   "words": {
    "en": [
     [
      "khara",
      "exacting, strict"
     ],
     [
      "dad-o-sitad",
      "give and take, dealings"
     ],
     [
      "malak-ul-maut",
      "the Angel of Death"
     ],
     [
      "taqaza",
      "a demand, dunning"
     ]
    ],
    "hi": [
     [
      "खरा",
      "पक्का, सख़्त"
     ],
     [
      "दाद-ओ-सितद",
      "लेन-देन"
     ],
     [
      "मलक-उल-मौत",
      "मौत का फ़रिश्ता"
     ],
     [
      "तक़ाज़ा",
      "वसूली, माँग"
     ]
    ],
    "ur": [
     [
      "کھرا",
      "پکا، سخت"
     ],
     [
      "داد و ستد",
      "لین دین"
     ],
     [
      "ملک الموت",
      "موت کا فرشتہ"
     ],
     [
      "تقاضا",
      "وصولی، مانگ"
     ]
    ]
   }
  },
  {
   "en": "Granted you hated me and had a quarrel with Nayyar — but could you not have watched the children's play even a few days more? Arif left young sons behind; the poet asks fate: even if you loathed me, why not let him enjoy watching his children a little longer?",
   "hi": "माना मुझ से तुझे नफ़रत थी और नय्यर से लड़ाई — पर बच्चों का तमाशा (खेल) भी कुछ दिन और न देखा? आरिफ़ पीछे नन्हे बेटे छोड़ गया; शायर तक़दीर से कहते हैं: मुझ से बैर सही, पर उसे अपने बच्चों को देखते रहने का थोड़ा वक़्त तो देते।",
   "ur": "مانا مجھ سے تجھے نفرت تھی اور نیر سے لڑائی — پر بچوں کا تماشا (کھیل) بھی کچھ دن اور نہ دیکھا؟ عارف پیچھے ننھے بیٹے چھوڑ گیا؛ شاعر تقدیر سے کہتے ہیں: مجھ سے بیر سہی، پر اسے اپنے بچوں کو دیکھتے رہنے کا تھوڑا وقت تو دیتے۔",
   "words": {
    "en": [
     [
      "nafrat",
      "hatred"
     ],
     [
      "nayyar",
      "Nayyar (a kinsman)"
     ],
     [
      "bachchon ka tamasha",
      "the children's play/doings"
     ]
    ],
    "hi": [
     [
      "नफ़रत",
      "घृणा, बैर"
     ],
     [
      "नय्यर",
      "नय्यर (एक अज़ीज़)"
     ],
     [
      "बच्चों का तमाशा",
      "बच्चों का खेल/चहल"
     ]
    ],
    "ur": [
     [
      "نفرت",
      "نفرت، بیر"
     ],
     [
      "نیر",
      "نیر (ایک عزیز)"
     ],
     [
      "بچوں کا تماشا",
      "بچوں کا کھیل/چہل"
     ]
    ]
   }
  },
  {
   "en": "In any case this span of life passed, happy or unhappy; O you who died young, you might as well have gotten by a few days more. Life passes somehow, whatever its mix of joy and sorrow — so the young-dead one could just as well have endured it a little longer.",
   "hi": "ये मुद्दत (ज़िंदगी का अरसा) बहरहाल गुज़री, ख़ुश हो या ना-ख़ुश; ऐ जवाँ-मर्ग (कम-उम्री में मरने वाले), कुछ दिन और गुज़ारा कर लेते। ज़िंदगी यूँ भी किसी तरह कट ही जाती है, ख़ुशी-ग़म जैसा भी हो — तो थोड़ा और निभा लेते।",
   "ur": "یہ مدت (زندگی کا عرصہ) بہرحال گزری، خوش ہو یا ناخوش؛ اے جواں مرگ (کم عمری میں مرنے والے)، کچھ دن اور گزارا کر لیتے۔ زندگی یوں بھی کسی طرح کٹ ہی جاتی ہے، خوشی غم جیسا بھی ہو — تو تھوڑا اور نبھا لیتے۔",
   "words": {
    "en": [
     [
      "ba-har-hal",
      "in any case"
     ],
     [
      "muddat",
      "a span, a period"
     ],
     [
      "javan-marg",
      "one who dies young"
     ],
     [
      "guzara",
      "to get by, to manage"
     ]
    ],
    "hi": [
     [
      "ब-हर-हाल",
      "बहरहाल, हर हाल में"
     ],
     [
      "मुद्दत",
      "अरसा, अवधि"
     ],
     [
      "जवाँ-मर्ग",
      "कम-उम्री में मरने वाला"
     ],
     [
      "गुज़ारा",
      "निभाना, काट लेना"
     ]
    ],
    "ur": [
     [
      "بہرحال",
      "ہر حال میں"
     ],
     [
      "مدت",
      "عرصہ، مدت"
     ],
     [
      "جواں مرگ",
      "کم عمری میں مرنے والا"
     ],
     [
      "گزارا",
      "نبھانا، کاٹ لینا"
     ]
    ]
   }
  },
  {
   "en": "You are naive if you ask why Ghalib goes on living; it is written in my fate to keep, a few days more, the longing to die. The close: do not ask why he still lives — his very lot is to go on yearning for a death that is withheld, a little longer yet.",
   "hi": "नादान हो जो पूछते हो कि ग़ालिब क्यों जीता है; मेरी क़िस्मत में तो मरने की तमन्ना कुछ दिन और (रखना) है। मक़ता: मत पूछो कि वो अब भी क्यों ज़िंदा है — उनके नसीब में तो मौत की आरज़ू को कुछ दिन और पालना लिखा है (मौत मिलती भी नहीं)।",
   "ur": "ناداں ہو جو پوچھتے ہو کہ غالب کیوں جیتا ہے؛ میری قسمت میں تو مرنے کی تمنا کچھ دن اور (رکھنا) ہے۔ مقطع: مت پوچھو کہ وہ اب بھی کیوں زندہ ہے — ان کے نصیب میں تو موت کی آرزو کو کچھ دن اور پالنا لکھا ہے (موت ملتی بھی نہیں)۔",
   "words": {
    "en": [
     [
      "nadan",
      "naive, foolish"
     ],
     [
      "qismat",
      "fate"
     ],
     [
      "tamanna",
      "longing, wish"
     ]
    ],
    "hi": [
     [
      "नादाँ",
      "नासमझ, भोला"
     ],
     [
      "क़िस्मत",
      "भाग्य, नसीब"
     ],
     [
      "तमन्ना",
      "आरज़ू, चाह"
     ]
    ],
    "ur": [
     [
      "ناداں",
      "ناسمجھ، بھولا"
     ],
     [
      "قسمت",
      "قسمت، نصیب"
     ],
     [
      "تمنا",
      "آرزو، چاہ"
     ]
    ]
   }
  }
 ],
 "213": [
  {
   "en": "In each of her gestures there lies yet another hidden sign; even when she makes love, one more suspicion arises. Her every hint carries a further layer of meaning, so that even her affection breeds fresh doubt. The opening verse.",
   "hi": "उसके हर इशारे में एक और (छुपा) निशान है; जब वो मोहब्बत करती है, तब भी एक और गुमान (शक) गुज़र जाता है। उसके इशारे इतने परत-दर-परत कि मोहब्बत भी नया शक पैदा कर देती है। मतला।",
   "ur": "اس کے ہر اشارے میں ایک اور (چھپا) نشان ہے؛ جب وہ محبت کرتی ہے، تب بھی ایک اور گمان (شک) گزر جاتا ہے۔ اس کے اشارے اتنے پرت در پرت کہ محبت بھی نیا شک پیدا کر دیتی ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "nishan",
      "a sign, a mark"
     ],
     [
      "guman",
      "suspicion, surmise"
     ]
    ],
    "hi": [
     [
      "निशाँ",
      "निशान, संकेत"
     ],
     [
      "गुमाँ",
      "शक, अनुमान"
     ]
    ],
    "ur": [
     [
      "نشاں",
      "نشان، اشارہ"
     ],
     [
      "گماں",
      "شک، گمان"
     ]
    ]
   }
  },
  {
   "en": "O Lord, she has not understood and will not understand my words — so either give her another heart, or give me another tongue. A famous verse on utter failure to communicate: change her heart so it can grasp him, or give him a new tongue to make himself clear.",
   "hi": "या रब, न वो मेरी बात समझी है न समझेगी — सो या तो उसे कोई और दिल दे दे, या मुझे कोई और ज़बान। बात पहुँचती ही नहीं: या तो उसका दिल बदल जो समझ सके, या मेरी ज़बान बदल जो समझा सके। मशहूर शेर।",
   "ur": "یا رب، نہ وہ میری بات سمجھی ہے نہ سمجھے گی — سو یا تو اسے کوئی اور دل دے دے، یا مجھے کوئی اور زبان۔ بات پہنچتی ہی نہیں: یا تو اس کا دل بدل جو سمجھ سکے، یا میری زبان بدل جو سمجھا سکے۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "samajhna",
      "to understand"
     ],
     [
      "zaban",
      "a tongue, speech"
     ]
    ],
    "hi": [
     [
      "समझना",
      "समझना"
     ],
     [
      "ज़बाँ",
      "जीभ, ज़बान"
     ]
    ],
    "ur": [
     [
      "سمجھنا",
      "سمجھنا"
     ],
     [
      "زباں",
      "زبان"
     ]
    ]
   }
  },
  {
   "en": "What connection has that coquettish glance with the eyebrow? The arrow is fixed and certain — but its bow is something else. Her amorous glance seems loosed from the bow of her eyebrow, yet in truth the arrow of that gaze is shot from quite another source: her coquetry itself.",
   "hi": "उस निगाह-ए-नाज़ का अबरू (भौं) से क्या पैवंद (जोड़)? तीर तो मुक़र्रर (तय) है, मगर उसकी कमान कोई और है। लगता है उसकी नाज़-भरी निगाह भौं की कमान से चली, पर उस तीर की कमान दरअसल कुछ और — उसकी शोख़ी ही — है।",
   "ur": "اس نگاہِ ناز کا ابرو (بھوں) سے کیا پیوند (جوڑ)؟ تیر تو مقرر (طے) ہے، مگر اس کی کمان کوئی اور ہے۔ لگتا ہے اس کی ناز بھری نگاہ بھوں کی کمان سے چلی، پر اس تیر کی کمان دراصل کچھ اور — اس کی شوخی ہی — ہے۔",
   "words": {
    "en": [
     [
      "abru",
      "the eyebrow"
     ],
     [
      "nigah-e-naz",
      "a coquettish glance"
     ],
     [
      "paivand",
      "a join, a connection"
     ],
     [
      "kaman",
      "a bow"
     ]
    ],
    "hi": [
     [
      "अबरू",
      "भौंह"
     ],
     [
      "निगह-ए-नाज़",
      "नाज़-भरी निगाह"
     ],
     [
      "पैवंद",
      "जोड़, मेल"
     ],
     [
      "कमाँ",
      "धनुष, कमान"
     ]
    ],
    "ur": [
     [
      "ابرو",
      "بھوں"
     ],
     [
      "نگہِ ناز",
      "ناز بھری نگاہ"
     ],
     [
      "پیوند",
      "جوڑ، میل"
     ],
     [
      "کماں",
      "کمان"
     ]
    ]
   }
  },
  {
   "en": "As long as you are in the city, what grief have I? Whenever my heart and soul are spent, I'll just go and fetch another from the bazaar. A playful hyperbole: with the beloved present, losing one's heart and life is no loss — fresh ones can always be bought in the market her presence has filled.",
   "hi": "जब तक तुम शहर में हो, मुझे क्या ग़म? जब (दिल ओ जाँ) जाते रहेंगे, तो बाज़ार से जाकर एक और दिल और जान ले आएँगे। महबूब के शहर में होते हुए दिल-ओ-जाँ का जाना कोई नुक़सान नहीं — बाज़ार से नया ख़रीद लाएँगे। शोख़ मुबालग़ा।",
   "ur": "جب تک تم شہر میں ہو، مجھے کیا غم؟ جب (دل و جاں) جاتے رہیں گے، تو بازار سے جا کر ایک اور دل اور جان لے آئیں گے۔ محبوب کے شہر میں ہوتے ہوئے دل و جاں کا جانا کوئی نقصان نہیں — بازار سے نیا خرید لائیں گے۔ شوخ مبالغہ۔",
   "words": {
    "en": [
     [
      "shahr",
      "the city"
     ],
     [
      "dil-o-jaan",
      "heart and soul/life"
     ],
     [
      "bazar",
      "the market"
     ]
    ],
    "hi": [
     [
      "शहर",
      "नगर"
     ],
     [
      "दिल ओ जाँ",
      "दिल और जान"
     ],
     [
      "बाज़ार",
      "बाज़ार"
     ]
    ],
    "ur": [
     [
      "شہر",
      "شہر"
     ],
     [
      "دل و جاں",
      "دل اور جان"
     ],
     [
      "بازار",
      "بازار"
     ]
    ]
   }
  },
  {
   "en": "However deft-handed I have grown at idol-breaking, as long as I myself exist there is still a heavier stone-idol on the road ahead. Skilled though he is at smashing the idols of desire, the greatest idol of all — his own self — remains to be broken.",
   "hi": "चाहे मैं बुत-शिकनी (मूर्ति तोड़ने) में कितना ही सुबुक-दस्त (माहिर) हो गया हूँ, जब तक मैं हूँ, राह में अभी एक और संग-ए-गिराँ (भारी पत्थर/बुत) बाक़ी है। ख़्वाहिशों के बुत तोड़ने में माहिर सही, पर सबसे बड़ा बुत — ख़ुद ‘मैं’ — अभी बाक़ी है।",
   "ur": "چاہے میں بت شکنی (مورتی توڑنے) میں کتنا ہی سبک دست (ماہر) ہو گیا ہوں، جب تک میں ہوں، راہ میں ابھی ایک اور سنگِ گراں (بھاری پتھر/بت) باقی ہے۔ خواہشوں کے بت توڑنے میں ماہر سہی، پر سب سے بڑا بت — خود ‘میں’ — ابھی باقی ہے۔",
   "words": {
    "en": [
     [
      "subuk-dast",
      "deft-handed, skilful"
     ],
     [
      "but-shikani",
      "idol-breaking"
     ],
     [
      "sang-e-giran",
      "a heavy stone"
     ]
    ],
    "hi": [
     [
      "सुबुक-दस्त",
      "फुर्तीले हाथ वाला, माहिर"
     ],
     [
      "बुत-शिकनी",
      "मूर्ति तोड़ना"
     ],
     [
      "संग-ए-गिराँ",
      "भारी पत्थर"
     ]
    ],
    "ur": [
     [
      "سبک دست",
      "ماہر، تیز ہاتھ"
     ],
     [
      "بت شکنی",
      "بت توڑنا"
     ],
     [
      "سنگِ گراں",
      "بھاری پتھر"
     ]
    ]
   }
  },
  {
   "en": "The blood of the liver is at its boil; the heart would weep its fill — if only there were several more eyes to rain tears of blood. His grief is so vast that two eyes cannot pour it out; he longs for many more blood-weeping eyes.",
   "hi": "जिगर का ख़ून जोश में है, दिल खुलकर रोता — काश कई और दीदा-ए-ख़ूँनाबा-फ़िशाँ (ख़ून बरसाती आँखें) होतीं। ग़म इतना कि दो आँखें काफ़ी नहीं; वो कई और ख़ून रोती आँखों की तमन्ना करते हैं।",
   "ur": "جگر کا خون جوش میں ہے، دل کھل کر روتا — کاش کئی اور دیدۂ خوں نابہ فشاں (خون برساتی آنکھیں) ہوتیں۔ غم اتنا کہ دو آنکھیں کافی نہیں؛ وہ کئی اور خون روتی آنکھوں کی تمنا کرتے ہیں۔",
   "words": {
    "en": [
     [
      "khun-e-jigar",
      "the blood of the liver"
     ],
     [
      "josh",
      "ferment, surge"
     ],
     [
      "dida-e-khunaba-fishan",
      "eyes that rain tears of blood"
     ]
    ],
    "hi": [
     [
      "ख़ून-ए-जिगर",
      "जिगर का ख़ून"
     ],
     [
      "जोश",
      "उबाल, जोश"
     ],
     [
      "दीदा-ए-ख़ूँनाबा-फ़िशाँ",
      "ख़ून बरसाती आँखें"
     ]
    ],
    "ur": [
     [
      "خونِ جگر",
      "جگر کا خون"
     ],
     [
      "جوش",
      "ابال، جوش"
     ],
     [
      "دیدۂ خوں نابہ فشاں",
      "خون برساتی آنکھیں"
     ]
    ]
   }
  },
  {
   "en": "I would die for that voice, even if my head should fly off — if only she kept saying to the executioner, 'Yes — more!' He would gladly be beheaded so long as the beloved urges his killer on; even her cruel encouragement is something he craves.",
   "hi": "उस आवाज़ पर मरता हूँ, चाहे सर उड़ जाए — बस वो जल्लाद से कहती जाएँ कि ‘हाँ, और!’ वो ख़ुशी से क़त्ल हो जाएँ, बशर्ते महबूब जल्लाद को उकसाती रहे; उसका ज़ालिमाना ‘और’ कहना भी मतलूब है।",
   "ur": "اس آواز پر مرتا ہوں، چاہے سر اڑ جائے — بس وہ جلاد سے کہتی جائیں کہ ‘ہاں، اور!’ وہ خوشی سے قتل ہو جائیں، بشرطیکہ محبوب جلاد کو اکساتی رہے؛ اس کا ظالمانہ ‘اور’ کہنا بھی مطلوب ہے۔",
   "words": {
    "en": [
     [
      "jallad",
      "the executioner"
     ],
     [
      "sar udna",
      "the head to fly off (beheading)"
     ]
    ],
    "hi": [
     [
      "जल्लाद",
      "जल्लाद, वधिक"
     ],
     [
      "सर उड़ना",
      "सर क़लम होना"
     ]
    ],
    "ur": [
     [
      "جلاد",
      "جلاد"
     ],
     [
      "سر اڑنا",
      "سر قلم ہونا"
     ]
    ]
   }
  },
  {
   "en": "People are deceived into taking it for the world-illuminating sun — but every day I am displaying one more hidden scar. What the world mistakes for the radiant sun is really one of his concealed wounds, which he unveils anew each day; his inner scars blaze like the sun. A famous verse.",
   "hi": "लोगों को ख़ुर्शीद-ए-जहाँ-ताब (दुनिया रौशन करने वाले सूरज) का धोका है; दरअसल मैं हर रोज़ एक और दाग़-ए-निहाँ (छुपा ज़ख़्म) दिखाता हूँ। जिसे लोग चमकता सूरज समझते हैं वो उनका छुपा ज़ख़्म है, जो वो रोज़ नया करके दिखाते हैं। मशहूर शेर।",
   "ur": "لوگوں کو خورشیدِ جہاں تاب (دنیا روشن کرنے والے سورج) کا دھوکا ہے؛ دراصل میں ہر روز ایک اور داغِ نہاں (چھپا زخم) دکھاتا ہوں۔ جسے لوگ چمکتا سورج سمجھتے ہیں وہ ان کا چھپا زخم ہے، جو وہ روز نیا کر کے دکھاتے ہیں۔ مشہور شعر۔",
   "words": {
    "en": [
     [
      "khurshid-e-jahan-tab",
      "the world-illuminating sun"
     ],
     [
      "dagh-e-nihan",
      "a hidden scar/wound"
     ]
    ],
    "hi": [
     [
      "ख़ुर्शीद-ए-जहाँ-ताब",
      "दुनिया रौशन करता सूरज"
     ],
     [
      "दाग़-ए-निहाँ",
      "छुपा हुआ ज़ख़्म/दाग़"
     ]
    ],
    "ur": [
     [
      "خورشیدِ جہاں تاب",
      "دنیا روشن کرتا سورج"
     ],
     [
      "داغِ نہاں",
      "چھپا ہوا زخم/داغ"
     ]
    ]
   }
  },
  {
   "en": "Had the heart not fallen for you, it might have given me a moment's peace; had I not been dying, I'd have had more days to wail and lament. Two rueful paradoxes: love itself robbed him of calm, and only his dying cuts short the lamenting he would otherwise go on with.",
   "hi": "अगर दिल तुम्हें न ले बैठता (तुम पर न आता), तो कुछ दम चैन देता; और अगर मैं मर न रहा होता, तो कुछ दिन और आह-ओ-फ़ुग़ाँ (रोना-गाना) करता। दो हसरत-भरे तज़ाद: इश्क़ ने चैन छीना, और मौत ही उस रोने को रोक रही है जो वो वरना जारी रखते।",
   "ur": "اگر دل تمہیں نہ لے بیٹھتا (تم پر نہ آتا)، تو کچھ دم چین دیتا؛ اور اگر میں مر نہ رہا ہوتا، تو کچھ دن اور آہ و فغاں (رونا گانا) کرتا۔ دو حسرت بھرے تضاد: عشق نے چین چھینا، اور موت ہی اس رونے کو روک رہی ہے جو وہ ورنہ جاری رکھتے۔",
   "words": {
    "en": [
     [
      "dam",
      "a breath, a moment"
     ],
     [
      "chain",
      "peace, rest"
     ],
     [
      "aah-o-fughan",
      "sighing and lamenting"
     ]
    ],
    "hi": [
     [
      "दम",
      "पल, साँस"
     ],
     [
      "चैन",
      "सुकून, आराम"
     ],
     [
      "आह-ओ-फ़ुग़ाँ",
      "आहें और फ़रियाद"
     ]
    ],
    "ur": [
     [
      "دم",
      "پل، سانس"
     ],
     [
      "چین",
      "سکون، آرام"
     ],
     [
      "آہ و فغاں",
      "آہیں اور فریاد"
     ]
    ]
   }
  },
  {
   "en": "When they find no outlet, the laments only climb higher; when my nature is dammed up, it flows all the more strongly. Obstruction does not still him — blocked, his cries rise, and his very temperament (and poetry) runs stronger against the check.",
   "hi": "जब राह (निकास) नहीं मिलती तो नाले और चढ़ जाते हैं; मेरी तब्अ' (तबीयत) रुकती है तो और रवाँ हो जाती है। रुकावट उसे थामती नहीं — रुकने पर फ़रियाद ऊँची हो जाती है, और मिज़ाज (व शायरी) और ज़ोर से बहता है।",
   "ur": "جب راہ (نکاس) نہیں ملتی تو نالے اور چڑھ جاتے ہیں؛ میری طبع (طبیعت) رکتی ہے تو اور رواں ہو جاتی ہے۔ رکاوٹ اسے تھامتی نہیں — رکنے پر فریاد اونچی ہو جاتی ہے، اور مزاج (و شاعری) اور زور سے بہتا ہے۔",
   "words": {
    "en": [
     [
      "nale",
      "laments"
     ],
     [
      "tab'a",
      "temperament, nature (poetic bent)"
     ],
     [
      "ravan",
      "flowing"
     ]
    ],
    "hi": [
     [
      "नाले",
      "फ़रियादें, कराहें"
     ],
     [
      "तब्अ'",
      "तबीयत, मिज़ाज (शायराना)"
     ],
     [
      "रवाँ",
      "बहता हुआ"
     ]
    ],
    "ur": [
     [
      "نالے",
      "فریادیں، کراہیں"
     ],
     [
      "طبع",
      "طبیعت، مزاج (شاعرانہ)"
     ],
     [
      "رواں",
      "بہتا ہوا"
     ]
    ]
   }
  },
  {
   "en": "There are many other very fine poets in the world — and yet they say that Ghalib's manner of expression is something else entirely. The legendary closing verse: granting that other great poets exist, it concedes that Ghalib's way of saying things stands in a class of its own.",
   "hi": "दुनिया में और भी बहुत अच्छे सुख़न-वर (शायर) हैं; फिर भी कहते हैं कि ग़ालिब का अंदाज़-ए-बयाँ कुछ और ही है। मशहूर मक़ता: और बड़े शायरों के होते हुए भी, ग़ालिब के कहने का ढंग अपनी मिसाल आप है।",
   "ur": "دنیا میں اور بھی بہت اچھے سخن ور (شاعر) ہیں؛ پھر بھی کہتے ہیں کہ غالب کا اندازِ بیاں کچھ اور ہی ہے۔ مشہور مقطع: اور بڑے شاعروں کے ہوتے ہوئے بھی، غالب کے کہنے کا ڈھنگ اپنی مثال آپ ہے۔",
   "words": {
    "en": [
     [
      "sukhan-var",
      "a poet, a master of speech"
     ],
     [
      "andaz-e-bayan",
      "the style/manner of expression"
     ]
    ],
    "hi": [
     [
      "सुख़न-वर",
      "शायर, सुख़न का माहिर"
     ],
     [
      "अंदाज़-ए-बयाँ",
      "कहने का ढंग"
     ]
    ],
    "ur": [
     [
      "سخن ور",
      "شاعر، سخن کا ماہر"
     ],
     [
      "اندازِ بیاں",
      "کہنے کا ڈھنگ"
     ]
    ]
   }
  }
 ],
 "215": [
  {
   "en": "She is a fault-finder, so the grief of my heart cannot be told to her — how can anything come right where even careful speech fails? She picks at every word, so he can never voice his sorrow; nothing can be arranged with one so critical.",
   "hi": "वो नुक्ता-चीं है, सो दिल का ग़म उसे सुनाया नहीं जाता — बात कैसे बने जहाँ बात बनाए भी न बने? वो हर लफ़्ज़ में ऐब निकालती है, सो वो अपना ग़म कह ही नहीं पाते; ऐसी नुक्ता-चीं से कुछ तय नहीं होता।",
   "ur": "وہ نکتہ چیں ہے، سو دل کا غم اسے سنایا نہیں جاتا — بات کیسے بنے جہاں بات بنائے بھی نہ بنے؟ وہ ہر لفظ میں عیب نکالتی ہے، سو وہ اپنا غم کہہ ہی نہیں پاتے؛ ایسی نکتہ چیں سے کچھ طے نہیں ہوتا۔",
   "words": {
    "en": [
     [
      "nukta-chin",
      "a fault-finder, a nitpicker"
     ],
     [
      "baat banana",
      "to put something well, to manage a matter"
     ]
    ],
    "hi": [
     [
      "नुक्ता-चीं",
      "नुक्ताचीनी करने वाला, ऐब निकालने वाला"
     ],
     [
      "बात बनाना",
      "बात सँवारना, मामला सुलझाना"
     ]
    ],
    "ur": [
     [
      "نکتہ چیں",
      "عیب نکالنے والا"
     ],
     [
      "بات بنانا",
      "بات سنوارنا، معاملہ سلجھانا"
     ]
    ]
   }
  },
  {
   "en": "I do call her, yet O passion of my heart — may something come over her such that she cannot help but come. He summons her; but he wishes his own heart's longing could put her in a state where coming is her only choice.",
   "hi": "मैं बुलाता तो हूँ उसे, मगर ऐ जज़्बा-ए-दिल — उस पर कुछ ऐसी बन जाए कि बिन आए न रहे। वो उसे बुलाते हैं; पर चाहते हैं कि उनके दिल की तड़प महबूब को ऐसी हालत में डाल दे कि आए बग़ैर चारा ही न रहे।",
   "ur": "میں بلاتا تو ہوں اسے، مگر اے جذبۂ دل — اس پر کچھ ایسی بن جائے کہ بن آئے نہ رہے۔ وہ اسے بلاتے ہیں؛ پر چاہتے ہیں کہ ان کے دل کی تڑپ محبوب کو ایسی حالت میں ڈال دے کہ آئے بغیر چارہ ہی نہ رہے۔",
   "words": {
    "en": [
     [
      "jazba-e-dil",
      "the passion, the pull of the heart"
     ]
    ],
    "hi": [
     [
      "जज़्बा-ए-दिल",
      "दिल का जज़्बा, कशिश"
     ]
    ],
    "ur": [
     [
      "جذبۂ دل",
      "دل کا جذبہ، کشش"
     ]
    ]
   }
  },
  {
   "en": "She thinks it a game — I fear she may drop me, forget me; would it were even so that she could not do without tormenting me. He would rather be tortured than forgotten; let her at least need to keep tormenting him.",
   "hi": "उसने इसे खेल समझा है — कहीं छोड़ न दे, भूल न जाए; काश यूँ भी हो कि मेरे सताए बिना उसे चैन न पड़े। वो भूले जाने से बेहतर सताया जाना समझते हैं; कम-से-कम उसे उन्हें तड़पाने की ज़रूरत तो रहे।",
   "ur": "اس نے اسے کھیل سمجھا ہے — کہیں چھوڑ نہ دے، بھول نہ جائے؛ کاش یوں بھی ہو کہ میرے ستائے بنا اسے چین نہ پڑے۔ وہ بھولے جانے سے بہتر ستایا جانا سمجھتے ہیں؛ کم از کم اسے انہیں تڑپانے کی ضرورت تو رہے۔",
   "words": {
    "en": [
     [
      "khel samajhna",
      "to take as a game"
     ],
     [
      "satana",
      "to torment, to tease"
     ]
    ],
    "hi": [
     [
      "खेल समझना",
      "खेल समझ लेना"
     ],
     [
      "सताना",
      "तकलीफ़ देना, छेड़ना"
     ]
    ],
    "ur": [
     [
      "کھیل سمجھنا",
      "کھیل سمجھ لینا"
     ],
     [
      "ستانا",
      "تکلیف دینا، چھیڑنا"
     ]
    ]
   }
  },
  {
   "en": "The rival wanders about carrying your letter so openly that, if anyone asked 'what is this,' he could not hide it. A pang of jealousy: the rival flaunts the beloved's letter shamelessly, unable and unwilling to conceal the favour.",
   "hi": "ग़ैर तेरा ख़त यूँ लिए फिरता है कि अगर कोई पूछे ‘ये क्या है’ तो छुपाए न बने। एक रश्क की चुभन: रक़ीब महबूब का ख़त बे-शर्मी से दिखाता फिरता है, न छुपा सकता है न छुपाना चाहता है।",
   "ur": "غیر تیرا خط یوں لیے پھرتا ہے کہ اگر کوئی پوچھے ‘یہ کیا ہے’ تو چھپائے نہ بنے۔ ایک رشک کی چبھن: رقیب محبوب کا خط بے شرمی سے دکھاتا پھرتا ہے، نہ چھپا سکتا ہے نہ چھپانا چاہتا ہے۔",
   "words": {
    "en": [
     [
      "ghair",
      "the rival, the other"
     ],
     [
      "khat",
      "a letter"
     ]
    ],
    "hi": [
     [
      "ग़ैर",
      "रक़ीब, ग़ैर"
     ],
     [
      "ख़त",
      "पत्र, चिट्ठी"
     ]
    ],
    "ur": [
     [
      "غیر",
      "رقیب، غیر"
     ],
     [
      "خط",
      "خط، چٹھی"
     ]
    ]
   }
  },
  {
   "en": "A curse on this delicacy of hers — fine, she is lovely, but so what? Even if she came to hand, one could not lay a hand on her. She is so fragile that her very attainability is useless: to touch her would be to break her.",
   "hi": "इस नज़ाकत का बुरा हो — वो ख़ूबसूरत हैं तो क्या? हाथ भी आ जाएँ तो उन्हें हाथ लगाए न बने। वो इतनी नाज़ुक हैं कि पास आ जाना भी बेकार: छूना मानो तोड़ देना हो।",
   "ur": "اس نزاکت کا برا ہو — وہ خوبصورت ہیں تو کیا؟ ہاتھ بھی آ جائیں تو انہیں ہاتھ لگائے نہ بنے۔ وہ اتنی نازک ہیں کہ پاس آ جانا بھی بے کار: چھونا مانو توڑ دینا ہو۔",
   "words": {
    "en": [
     [
      "nazakat",
      "delicacy, fragility"
     ]
    ],
    "hi": [
     [
      "नज़ाकत",
      "कोमलता, नज़ुकी"
     ]
    ],
    "ur": [
     [
      "نزاکت",
      "نزاکت، نرمی"
     ]
    ]
   }
  },
  {
   "en": "Who can say whose display of splendour this is — she has let fall such a veil that it cannot be lifted. The divine or beloved manifestation fills everything yet stays so veiled that none can unveil or even name it. A mystical turn.",
   "hi": "कौन कह सके कि ये जल्वागरी किसकी है — उसने ऐसा पर्दा डाला है कि उठाए न उठे। वो ख़ुदाई/महबूब की तजल्ली हर ओर है फिर भी ऐसे पर्दे में कि कोई उसे न उठा सके, न नाम दे सके। एक सूफ़ियाना मोड़।",
   "ur": "کون کہہ سکے کہ یہ جلوہ گری کس کی ہے — اس نے ایسا پردہ ڈالا ہے کہ اٹھائے نہ اٹھے۔ وہ خدائی/محبوب کی تجلی ہر اور ہے پھر بھی ایسے پردے میں کہ کوئی اسے نہ اٹھا سکے، نہ نام دے سکے۔ ایک صوفیانہ موڑ۔",
   "words": {
    "en": [
     [
      "jalva-gari",
      "a display of splendour, a manifestation"
     ],
     [
      "parda",
      "a veil"
     ]
    ],
    "hi": [
     [
      "जल्वागरी",
      "जल्वा दिखाना, तजल्ली"
     ],
     [
      "पर्दा",
      "आवरण, पर्दा"
     ]
    ],
    "ur": [
     [
      "جلوہ گری",
      "جلوہ دکھانا، تجلی"
     ],
     [
      "پردہ",
      "پردہ، حجاب"
     ]
    ]
   }
  },
  {
   "en": "I need not watch for death, for it never fails to come — but I long for you, who, if you will not come, cannot even be summoned. Death arrives unbidden; the beloved will not, and cannot be compelled — the whole cruelty held in that contrast.",
   "hi": "मौत की राह क्या देखूँ, वो तो बिन बुलाए आ ही जाती है — पर तुम्हें चाहूँ, जो न आओ तो बुलाए भी न बने। मौत ख़ुद चली आती है; महबूब नहीं आता और उसे मजबूर भी नहीं किया जा सकता — सारा सितम इसी फ़र्क़ में है।",
   "ur": "موت کی راہ کیا دیکھوں، وہ تو بن بلائے آ ہی جاتی ہے — پر تمہیں چاہوں، جو نہ آؤ تو بلائے بھی نہ بنے۔ موت خود چلی آتی ہے؛ محبوب نہیں آتا اور اسے مجبور بھی نہیں کیا جا سکتا — سارا ستم اسی فرق میں ہے۔",
   "words": {
    "en": [
     [
      "maut ki rah dekhna",
      "to watch and wait for death"
     ],
     [
      "bulana",
      "to call, to summon"
     ]
    ],
    "hi": [
     [
      "मौत की राह देखना",
      "मौत का इंतज़ार करना"
     ],
     [
      "बुलाना",
      "पुकारना, बुलावा देना"
     ]
    ],
    "ur": [
     [
      "موت کی راہ دیکھنا",
      "موت کا انتظار کرنا"
     ],
     [
      "بلانا",
      "پکارنا، بلاوا دینا"
     ]
    ]
   }
  },
  {
   "en": "Such a burden has slipped from my head that it cannot be lifted; such a task has befallen me that it cannot be set right. He is utterly overwhelmed — a weight he can neither carry nor put down, a matter he can neither finish nor mend.",
   "hi": "सर से ऐसा बोझ गिरा है कि उठाए न उठे — ऐसा काम आन पड़ा है कि बनाए न बने। वो बिलकुल बेबस हैं — एक बोझ जो न उठता है न उतरता, एक काम जो न सँवरता है न पूरा होता।",
   "ur": "سر سے ایسا بوجھ گرا ہے کہ اٹھائے نہ اٹھے — ایسا کام آن پڑا ہے کہ بنائے نہ بنے۔ وہ بالکل بے بس ہیں — ایک بوجھ جو نہ اٹھتا ہے نہ اترتا، ایک کام جو نہ سنورتا ہے نہ پورا ہوتا۔",
   "words": {
    "en": [
     [
      "bojh",
      "a burden, a weight"
     ],
     [
      "aan padna",
      "to befall suddenly"
     ]
    ],
    "hi": [
     [
      "बोझ",
      "भार, बोझ"
     ],
     [
      "आन पड़ना",
      "अचानक आ पड़ना"
     ]
    ],
    "ur": [
     [
      "بوجھ",
      "بوجھ، بار"
     ],
     [
      "آن پڑنا",
      "اچانک آ پڑنا"
     ]
    ]
   }
  },
  {
   "en": "Love is not within one's power, Ghalib — it is that fire which will not catch when you set it, nor be put out when you try. The famous close: love is a flame beyond the will, impossible to kindle at command or to quench once lit.",
   "hi": "इश्क़ पर किसी का ज़ोर नहीं, ग़ालिब — ये वो आग है जो लगाए न लगे, और बुझाए न बुझे। मशहूर मक़्ता: इश्क़ इरादे से परे एक आग है, न हुक्म से जलती है, न जल उठने के बाद बुझती है।",
   "ur": "عشق پر کسی کا زور نہیں، غالب — یہ وہ آگ ہے جو لگائے نہ لگے، اور بجھائے نہ بجھے۔ مشہور مقطع: عشق ارادے سے پرے ایک آگ ہے، نہ حکم سے جلتی ہے، نہ جل اٹھنے کے بعد بجھتی ہے۔",
   "words": {
    "en": [
     [
      "atish",
      "fire"
     ],
     [
      "bujhana",
      "to extinguish, to put out"
     ]
    ],
    "hi": [
     [
      "आतिश",
      "आग"
     ],
     [
      "बुझाना",
      "बुझा देना"
     ]
    ],
    "ur": [
     [
      "آتش",
      "آگ"
     ],
     [
      "بجھانا",
      "بجھا دینا"
     ]
    ]
   }
  }
 ],
 "216": [
  {
   "en": "My pain never stooped to being obliged to any medicine — so I neither got well nor got worse. His suffering was too self-sufficient to be cured, leaving him suspended between recovery and death. A celebrated opening verse.",
   "hi": "मेरा दर्द कभी दवा का एहसानमंद न हुआ — सो मैं न अच्छा हुआ, न बुरा हुआ। उसका ग़म इतना ख़ुद-मुख़्तार था कि दवा का मोहताज न बना, और वो सेहत और मौत के बीच अटका रह गया। एक मशहूर मतला।",
   "ur": "میرا درد کبھی دوا کا احسان مند نہ ہوا — سو میں نہ اچھا ہوا، نہ برا ہوا۔ اس کا غم اتنا خود مختار تھا کہ دوا کا محتاج نہ بنا، اور وہ صحت اور موت کے بیچ اٹکا رہ گیا۔ ایک مشہور مطلع۔",
   "words": {
    "en": [
     [
      "minnat-kash",
      "obliged, beholden to"
     ],
     [
      "dava",
      "medicine, cure"
     ]
    ],
    "hi": [
     [
      "मिन्नत-कश",
      "एहसानमंद, आभारी"
     ],
     [
      "दवा",
      "औषधि, इलाज"
     ]
    ],
    "ur": [
     [
      "منت کش",
      "احسان مند، شکر گزار"
     ],
     [
      "دوا",
      "علاج"
     ]
    ]
   }
  },
  {
   "en": "Why do you gather all my rivals together to hear me out? It turned into a public spectacle, not the private complaint I meant to make. By assembling the rivals, she turned his grievance into entertainment.",
   "hi": "तुम मेरे रक़ीबों को इकट्ठा क्यों कर लेते हो? जो शिकायत करनी थी वो एक तमाशा बन गई, गिला न रही। रक़ीबों को जमा करके उन्होंने उसकी फ़रियाद को तमाशा बना दिया।",
   "ur": "تم میرے رقیبوں کو اکٹھا کیوں کر لیتے ہو؟ جو شکایت کرنی تھی وہ ایک تماشا بن گئی، گلہ نہ رہی۔ رقیبوں کو جمع کر کے انہوں نے اس کی فریاد کو تماشا بنا دیا۔",
   "words": {
    "en": [
     [
      "jama karna",
      "to gather, to collect"
     ],
     [
      "raqib",
      "a rival in love"
     ],
     [
      "gila",
      "a complaint, a reproach"
     ]
    ],
    "hi": [
     [
      "जम्अ' करना",
      "इकट्ठा करना"
     ],
     [
      "रक़ीब",
      "इश्क़ का प्रतिद्वंद्वी"
     ],
     [
      "गिला",
      "शिकायत, उलाहना"
     ]
    ],
    "ur": [
     [
      "جمع کرنا",
      "اکٹھا کرنا"
     ],
     [
      "رقیب",
      "عشق کا حریف"
     ],
     [
      "گلہ",
      "شکایت، اولاہنا"
     ]
    ]
   }
  },
  {
   "en": "Where am I to go to try my fortune, when you yourself never even tried your dagger on me? He longed to die by her hand; she won't grant him even that. So no other test of fate is left to attempt.",
   "hi": "मैं क़िस्मत आज़माने और कहाँ जाऊँ, जब तू ने ख़ुद अपना ख़ंजर ही न आज़माया मुझ पर? वो उसके हाथों मरना चाहते थे; उसने वो भी न दिया। तो अब तक़दीर का कोई और इम्तिहान बाक़ी ही नहीं।",
   "ur": "میں قسمت آزمانے اور کہاں جاؤں، جب تو نے خود اپنا خنجر ہی نہ آزمایا مجھ پر؟ وہ اس کے ہاتھوں مرنا چاہتے تھے؛ اس نے وہ بھی نہ دیا۔ تو اب تقدیر کا کوئی اور امتحان باقی ہی نہیں۔",
   "words": {
    "en": [
     [
      "qismat azmana",
      "to try one's luck"
     ],
     [
      "khanjar-azma",
      "one who tries out the dagger"
     ]
    ],
    "hi": [
     [
      "क़िस्मत आज़माना",
      "भाग्य परखना"
     ],
     [
      "ख़ंजर-आज़मा",
      "ख़ंजर चलाकर देखने वाला"
     ]
    ],
    "ur": [
     [
      "قسمت آزمانا",
      "نصیب پرکھنا"
     ],
     [
      "خنجر آزما",
      "خنجر چلا کر دیکھنے والا"
     ]
    ]
   }
  },
  {
   "en": "How sweet your lips must be, that even the rival — after swallowing curses from them — did not come away without relish. Abuse itself turns delicious when it issues from the beloved's lips.",
   "hi": "तेरे होंठ कितने शीरीं हैं कि रक़ीब भी — उनसे गालियाँ खाकर — बे-मज़ा न रहा। गाली भी महबूब के लबों से निकले तो लज़ीज़ हो जाती है।",
   "ur": "تیرے ہونٹ کتنے شیریں ہیں کہ رقیب بھی — ان سے گالیاں کھا کر — بے مزہ نہ رہا۔ گالی بھی محبوب کے لبوں سے نکلے تو لذیذ ہو جاتی ہے۔",
   "words": {
    "en": [
     [
      "shirin",
      "sweet"
     ],
     [
      "lab",
      "lips"
     ],
     [
      "be-maza",
      "without relish, unpleasant"
     ]
    ],
    "hi": [
     [
      "शीरीं",
      "मीठा"
     ],
     [
      "लब",
      "होंठ"
     ],
     [
      "बे-मज़ा",
      "बे-स्वाद, फीका"
     ]
    ],
    "ur": [
     [
      "شیریں",
      "میٹھا"
     ],
     [
      "لب",
      "ہونٹ"
     ],
     [
      "بے مزہ",
      "بے لطف، پھیکا"
     ]
    ]
   }
  },
  {
   "en": "The news is hot that she is coming — and on this very day there is not even a reed-mat in my house. On the one day the beloved might visit, his poverty leaves him nothing, not so much as a mat to offer.",
   "hi": "उनके आने की ख़बर गर्म है — और ऐन आज ही घर में बोरिया तक नहीं। जिस दिन महबूब आ सकता है, उसी दिन ग़ुरबत ने कुछ न छोड़ा, बिछाने को एक चटाई तक नहीं।",
   "ur": "ان کے آنے کی خبر گرم ہے — اور عین آج ہی گھر میں بوریا تک نہیں۔ جس دن محبوب آ سکتا ہے، اسی دن غربت نے کچھ نہ چھوڑا، بچھانے کو ایک چٹائی تک نہیں۔",
   "words": {
    "en": [
     [
      "khabar garm",
      "hot/fresh news"
     ],
     [
      "boriya",
      "a reed-mat"
     ]
    ],
    "hi": [
     [
      "ख़बर गर्म",
      "ताज़ा ख़बर"
     ],
     [
      "बोरिया",
      "चटाई, टाट"
     ]
    ],
    "ur": [
     [
      "خبر گرم",
      "تازہ خبر"
     ],
     [
      "بوریا",
      "چٹائی، ٹاٹ"
     ]
    ]
   }
  },
  {
   "en": "Was that the false divinity of Nimrod that I served — for my devotion did me no good at all? His sincere worship earned nothing, as though he had bowed, uselessly, before a false god. Nimrod being the tyrant who claimed godhood.",
   "hi": "क्या वो नमरूद की झूठी ख़ुदाई थी जिसे मैं पूजता रहा — कि मेरी बंदगी से मेरा कोई भला न हुआ? उसकी सच्ची इबादत बे-सूद गई, गोया किसी झूठे ख़ुदा के आगे बेकार सर झुकाया हो। नमरूद वो ज़ालिम जिसने ख़ुदाई का दावा किया।",
   "ur": "کیا وہ نمرود کی جھوٹی خدائی تھی جسے میں پوجتا رہا — کہ میری بندگی سے میرا کوئی بھلا نہ ہوا؟ اس کی سچی عبادت بے سود گئی، گویا کسی جھوٹے خدا کے آگے بے کار سر جھکایا ہو۔ نمرود وہ ظالم جس نے خدائی کا دعوی کیا۔",
   "words": {
    "en": [
     [
      "namrud",
      "Nimrod, the king who falsely claimed godhood"
     ],
     [
      "khudai",
      "godhood, divinity"
     ],
     [
      "bandagi",
      "worship, servitude"
     ]
    ],
    "hi": [
     [
      "नमरूद",
      "नमरूद, जिसने झूठा ख़ुदाई का दावा किया"
     ],
     [
      "ख़ुदाई",
      "ईश्वरत्व, प्रभुता"
     ],
     [
      "बंदगी",
      "इबादत, दासता"
     ]
    ],
    "ur": [
     [
      "نمرود",
      "نمرود، جس نے جھوٹا خدائی کا دعوی کیا"
     ],
     [
      "خدائی",
      "خدا ہونا، حکمرانی"
     ],
     [
      "بندگی",
      "عبادت، غلامی"
     ]
    ]
   }
  },
  {
   "en": "I gave up my life — but even that life was only His gift to begin with; the truth is, the debt still went unpaid. Returning a God-given life does not even settle what is owed. A philosophical, much-quoted verse.",
   "hi": "मैंने जान दे दी — पर वो जान भी तो उसी की दी हुई थी; हक़ तो यही है कि हक़ अब भी अदा न हुआ। ख़ुदा की दी हुई जान लौटाने से भी क़र्ज़ नहीं चुकता। एक फ़लसफ़ियाना, मशहूर शेर।",
   "ur": "میں نے جان دے دی — پر وہ جان بھی تو اسی کی دی ہوئی تھی؛ حق تو یہی ہے کہ حق اب بھی ادا نہ ہوا۔ خدا کی دی ہوئی جان لوٹانے سے بھی قرض نہیں چکتا۔ ایک فلسفیانہ، مشہور شعر۔",
   "words": {
    "en": [
     [
      "jaan dena",
      "to give up one's life"
     ],
     [
      "haq",
      "a due, a debt owed; truth"
     ],
     [
      "ada hona",
      "to be discharged, paid off"
     ]
    ],
    "hi": [
     [
      "जान देना",
      "प्राण न्योछावर करना"
     ],
     [
      "हक़",
      "देय, क़र्ज़; सच"
     ],
     [
      "अदा होना",
      "चुकता होना"
     ]
    ],
    "ur": [
     [
      "جان دینا",
      "جان نچھاور کرنا"
     ],
     [
      "حق",
      "واجب، قرض؛ سچ"
     ],
     [
      "ادا ہونا",
      "چکتا ہونا"
     ]
    ]
   }
  },
  {
   "en": "If the wound closed over, the blood still did not stop; if the work came to a halt, it was not truly carried through. A surface fix settles nothing while the underlying flow runs on.",
   "hi": "ज़ख़्म अगर दब भी गया तो लहू न थमा; काम अगर रुक भी गया तो वो पूरा न हुआ, जायज़ न ठहरा। ऊपरी मरहम कुछ हल नहीं करता जब अंदरूनी बहाव जारी रहे।",
   "ur": "زخم اگر دب بھی گیا تو لہو نہ تھما؛ کام اگر رک بھی گیا تو وہ پورا نہ ہوا، جائز نہ ٹھہرا۔ اوپری مرہم کچھ حل نہیں کرتا جب اندرونی بہاؤ جاری رہے۔",
   "words": {
    "en": [
     [
      "zakhm",
      "a wound"
     ],
     [
      "lahu",
      "blood"
     ],
     [
      "rava",
      "permitted; carried through"
     ]
    ],
    "hi": [
     [
      "ज़ख़्म",
      "घाव"
     ],
     [
      "लहू",
      "ख़ून"
     ],
     [
      "रवा",
      "जायज़; पूरा हुआ"
     ]
    ],
    "ur": [
     [
      "زخم",
      "گھاؤ"
     ],
     [
      "لہو",
      "خون"
     ],
     [
      "روا",
      "جائز؛ پورا ہوا"
     ]
    ]
   }
  },
  {
   "en": "Is this highway robbery, or is it heart-stealing? Having taken my heart, the heart-thief simply set off and left. A pun turns a lover's theft into the beloved's cool departure with the spoils.",
   "hi": "ये रहज़नी है या दिल-सितानी? मेरा दिल लेकर वो दिल-चुराने वाला रवाना हो गया। एक मा'नी-ख़ेज़ी: आशिक़ की चोरी और महबूब का दिल लेकर यूँ चल देना एक साथ।",
   "ur": "یہ رہزنی ہے یا دل ستانی؟ میرا دل لے کر وہ دل چرانے والا روانہ ہو گیا۔ ایک معنی خیزی: عاشق کی چوری اور محبوب کا دل لے کر یوں چل دینا ایک ساتھ۔",
   "words": {
    "en": [
     [
      "rahzani",
      "highway robbery"
     ],
     [
      "dil-sitani",
      "heart-stealing"
     ],
     [
      "dil-sitan",
      "the heart-stealer; the beloved"
     ]
    ],
    "hi": [
     [
      "रहज़नी",
      "राहज़नी, लूट"
     ],
     [
      "दिल-सितानी",
      "दिल चुराना"
     ],
     [
      "दिल-सिताँ",
      "दिल चुराने वाला; महबूब"
     ]
    ],
    "ur": [
     [
      "رہزنی",
      "لوٹ مار"
     ],
     [
      "دل ستانی",
      "دل چرانا"
     ],
     [
      "دل ستاں",
      "دل چرانے والا؛ محبوب"
     ]
    ]
   }
  },
  {
   "en": "Do recite at least something, for people are saying that today Ghalib was in no mood to sing a ghazal. A light, self-aware close: break the silence, lest they think your voice has failed.",
   "hi": "कुछ तो पढ़िए, क्योंकि लोग कह रहे हैं कि आज ग़ालिब ग़ज़ल कहने के मूड में न था। एक हल्का, ख़ुद-आगाह मक़ता: ख़ामोशी तोड़ो, वरना लोग समझेंगे आवाज़ चुप हो गई।",
   "ur": "کچھ تو پڑھیے، کیونکہ لوگ کہہ رہے ہیں کہ آج غالب غزل کہنے کے موڈ میں نہ تھا۔ ایک ہلکا، خود آگاہ مقطع: خاموشی توڑو، ورنہ لوگ سمجھیں گے آواز چپ ہو گئی۔",
   "words": {
    "en": [
     [
      "ghazal-sara",
      "one who sings/recites ghazals"
     ]
    ],
    "hi": [
     [
      "ग़ज़ल-सरा",
      "ग़ज़ल कहने/गाने वाला"
     ]
    ],
    "ur": [
     [
      "غزل سرا",
      "غزل کہنے/گانے والا"
     ]
    ]
   }
  }
 ],
 "218": [
  {
   "en": "If I tell you how I feel, you say 'state what you want'; you tell me — if you talk like this, what am I even to say? When he pours out his condition, she dismisses it as angling for something, leaving him no way to speak at all. The opening verse.",
   "hi": "मैं अपना हाल कहूँ तो तुम कहते हो ‘मुद्दआ (मतलब) कहो’; तुम्हीं बताओ, जो तुम यूँ कहो तो मैं क्या कहूँ? वो दिल का हाल सुनाते हैं तो महबूब उसे ‘कुछ माँगना’ समझकर टाल देता है; अब कहने को कुछ बचता ही नहीं। मतला।",
   "ur": "میں اپنا حال کہوں تو تم کہتے ہو ‘مدعا (مطلب) کہو’؛ تمہی بتاؤ، جو تم یوں کہو تو میں کیا کہوں؟ وہ دل کا حال سناتے ہیں تو محبوب اسے ‘کچھ مانگنا’ سمجھ کر ٹال دیتا ہے؛ اب کہنے کو کچھ بچتا ہی نہیں۔ مطلع۔",
   "words": {
    "en": [
     [
      "hal",
      "condition, state"
     ],
     [
      "mudda'a",
      "purpose, demand"
     ]
    ],
    "hi": [
     [
      "हाल",
      "हालत, कैफ़ियत"
     ],
     [
      "मुद्दआ'",
      "मतलब, माँग"
     ]
    ],
    "ur": [
     [
      "حال",
      "حالت، کیفیت"
     ],
     [
      "مدعا",
      "مطلب، مانگ"
     ]
    ]
   }
  },
  {
   "en": "Then don't taunt me that I'm the one calling you a tyrant; it's my habit that whatever you say, I call it apt. He reminds her: if 'tyrant' ever passed his lips, it's only because he agrees with her every word — so she prompted it herself.",
   "hi": "फिर ता'ने से ये मत कहना कि हम (तुम्हें) सितमगर कहते हैं; मुझे तो ख़ू (आदत) है कि जो कुछ तुम कहो, उसे बजा (ठीक) कहूँ। अगर ‘सितमगर’ कहा भी तो इसलिए कि मेरी आदत है हर बात में तुमसे हाँ मिलाना — यानी तुम्हीं ने कहलवाया।",
   "ur": "پھر طعنے سے یہ مت کہنا کہ ہم (تمہیں) ستم گر کہتے ہیں؛ مجھے تو خو (عادت) ہے کہ جو کچھ تم کہو، اسے بجا (ٹھیک) کہوں۔ اگر ‘ستم گر’ کہا بھی تو اس لیے کہ میری عادت ہے ہر بات میں تم سے ہاں ملانا — یعنی تمہی نے کہلوایا۔",
   "words": {
    "en": [
     [
      "tana",
      "a taunt"
     ],
     [
      "sitamgar",
      "a tyrant"
     ],
     [
      "khu",
      "a habit"
     ],
     [
      "baja",
      "apt, right"
     ]
    ],
    "hi": [
     [
      "ता'न",
      "ताना, उलाहना"
     ],
     [
      "सितमगर",
      "ज़ालिम"
     ],
     [
      "ख़ू",
      "आदत"
     ],
     [
      "बजा",
      "ठीक, दुरुस्त"
     ]
    ],
    "ur": [
     [
      "طعن",
      "طعنہ، اولاہنا"
     ],
     [
      "ستم گر",
      "ظالم"
     ],
     [
      "خو",
      "عادت"
     ],
     [
      "بجا",
      "ٹھیک، درست"
     ]
    ]
   }
  },
  {
   "en": "Granted it is a lancet — but once it has sunk into the heart, why not call the coquettish glance an intimate friend? Her glance may be a piercing blade, yet having lodged itself deep in his heart, it is as good as an old companion.",
   "hi": "माना वो नेश्तर (नुकीला औज़ार) है, पर जब दिल में उतर जाए, तो निगाह-ए-नाज़ (नाज़-भरी निगाह) को आश्ना (हमराज़) क्यों न कहें? उसकी निगाह तीर सही, पर दिल में धँस जाने के बाद वो अपने ही जैसी हो गई।",
   "ur": "مانا وہ نشتر (نوکیلا اوزار) ہے، پر جب دل میں اتر جائے، تو نگاہِ ناز (ناز بھری نگاہ) کو آشنا (ہم راز) کیوں نہ کہیں؟ اس کی نگاہ تیر سہی، پر دل میں دھنس جانے کے بعد وہ اپنے ہی جیسی ہو گئی۔",
   "words": {
    "en": [
     [
      "neshtar",
      "a lancet"
     ],
     [
      "nigah-e-naz",
      "a coquettish glance"
     ],
     [
      "ashna",
      "an intimate, an acquaintance"
     ]
    ],
    "hi": [
     [
      "नेश्तर",
      "नश्तर, नुकीला औज़ार"
     ],
     [
      "निगाह-ए-नाज़",
      "नाज़-भरी निगाह"
     ],
     [
      "आश्ना",
      "हमराज़, जान-पहचान का"
     ]
    ],
    "ur": [
     [
      "نشتر",
      "نشتر، نوکیلا اوزار"
     ],
     [
      "نگاہِ ناز",
      "ناز بھری نگاہ"
     ],
     [
      "آشنا",
      "ہم راز، جان پہچان کا"
     ]
    ]
   }
  },
  {
   "en": "The wound of the arrowhead is no source of comfort; it is only that sword-wound which one may call heart-expanding. Not every wound delights: the arrow's gives no ease; only the beloved's sword-stroke is the joy that opens the heart.",
   "hi": "जराहत-ए-पैकाँ (तीर की नोक का ज़ख़्म) राहत का ज़रीया नहीं; वो तो ज़ख़्म-ए-तेग़ (तलवार का घाव) है जिसे दिल-कुशा (दिल खोलने वाला) कहें। हर ज़ख़्म लज़्ज़त नहीं देता — तीर का घाव बे-राहत; सिर्फ़ महबूब की तेग़ का ज़ख़्म दिल-कुशा है।",
   "ur": "جراحتِ پیکاں (تیر کی نوک کا زخم) راحت کا ذریعہ نہیں؛ وہ تو زخمِ تیغ (تلوار کا گھاؤ) ہے جسے دل کشا (دل کھولنے والا) کہیں۔ ہر زخم لذت نہیں دیتا — تیر کا گھاؤ بے راحت؛ صرف محبوب کی تیغ کا زخم دل کشا ہے۔",
   "words": {
    "en": [
     [
      "jarahat-e-paikan",
      "the wound of the arrowhead"
     ],
     [
      "zariya-e-rahat",
      "a means of comfort"
     ],
     [
      "zakhm-e-teg",
      "a sword-wound"
     ],
     [
      "dil-kusha",
      "heart-expanding"
     ]
    ],
    "hi": [
     [
      "जराहत-ए-पैकाँ",
      "तीर की नोक का ज़ख़्म"
     ],
     [
      "ज़रीया-ए-राहत",
      "राहत का साधन"
     ],
     [
      "ज़ख़्म-ए-तेग़",
      "तलवार का घाव"
     ],
     [
      "दिल-कुशा",
      "दिल खोलने वाला"
     ]
    ],
    "ur": [
     [
      "جراحتِ پیکاں",
      "تیر کی نوک کا زخم"
     ],
     [
      "ذریعۂ راحت",
      "راحت کا ذریعہ"
     ],
     [
      "زخمِ تیغ",
      "تلوار کا گھاؤ"
     ],
     [
      "دل کشا",
      "دل کھولنے والا"
     ]
    ]
   }
  },
  {
   "en": "Do not become the adversary of one who becomes your adversary; one who speaks unbecomingly, do not answer him unbecomingly. A counsel of forbearance: return neither hostility for hostility, nor abuse for abuse.",
   "hi": "जो तुम्हारा मुद्दई' (दुश्मन) बने, उसके मुद्दई' मत बनो; जो ना-सज़ा (नामुनासिब) कहे, उसे ना-सज़ा मत कहो। बुर्दबारी की नसीहत: दुश्मनी के बदले दुश्मनी और गाली के बदले गाली मत दो।",
   "ur": "جو تمہارا مدعی (دشمن) بنے، اس کے مدعی مت بنو؛ جو ناسزا (نامناسب) کہے، اسے ناسزا مت کہو۔ بردباری کی نصیحت: دشمنی کے بدلے دشمنی اور گالی کے بدلے گالی مت دو۔",
   "words": {
    "en": [
     [
      "mudda'i",
      "an adversary, a plaintiff"
     ],
     [
      "na-saza",
      "unbecoming, abusive"
     ]
    ],
    "hi": [
     [
      "मुद्दई'",
      "वादी, दुश्मन"
     ],
     [
      "ना-सज़ा",
      "नामुनासिब, अपशब्द"
     ]
    ],
    "ur": [
     [
      "مدعی",
      "مدعی، دشمن"
     ],
     [
      "ناسزا",
      "نامناسب، گالی"
     ]
    ]
   }
  },
  {
   "en": "Here write of the reality of the life-wasting disease; there tell of the affliction that the medicine does not agree. He catalogues his woes: the illness wears his very life away, and even the cure fails him — a double misery.",
   "hi": "कहीं जाँ-काही-ए-मरज़ (जान घुलाने वाली बीमारी) की हक़ीक़त लिखिए; कहीं ना-साज़ी-ए-दवा (दवा के रास न आने) की मुसीबत कहिए। वो अपने दुखों की फ़ेहरिस्त बनाते हैं: मरज़ जान घुलाता है, और दवा भी रास नहीं आती — दोहरी आफ़त।",
   "ur": "کہیں جاں کاہیِ مرض (جان گھلانے والی بیماری) کی حقیقت لکھیے؛ کہیں ناسازیِ دوا (دوا کے راس نہ آنے) کی مصیبت کہیے۔ وہ اپنے دکھوں کی فہرست بناتے ہیں: مرض جان گھلاتا ہے، اور دوا بھی راس نہیں آتی — دوہری آفت۔",
   "words": {
    "en": [
     [
      "jan-kahi",
      "life-wasting"
     ],
     [
      "maraz",
      "disease"
     ],
     [
      "na-sazi-e-dava",
      "the medicine's failure to agree"
     ]
    ],
    "hi": [
     [
      "जाँ-काही",
      "जान घुलाना"
     ],
     [
      "मरज़",
      "रोग, बीमारी"
     ],
     [
      "ना-साज़ी-ए-दवा",
      "दवा का रास न आना"
     ]
    ],
    "ur": [
     [
      "جاں کاہی",
      "جان گھلانا"
     ],
     [
      "مرض",
      "بیماری"
     ],
     [
      "ناسازیِ دوا",
      "دوا کا راس نہ آنا"
     ]
    ]
   }
  },
  {
   "en": "Sometimes complain of the deep-seated, heavy grief; sometimes tell the tale of patience that is quick to take flight. Now bewail the sorrow lodged heavy within, now recount how his fugitive patience keeps slipping away.",
   "hi": "कभी रंज-ए-गिराँ-नशीं (गहरे बैठे भारी ग़म) की शिकायत कीजे; कभी सब्र-ए-गुरेज़-पा (भागने को तैयार सब्र) की हिकायत (कहानी) कहिए। कभी अंदर जमे भारी ग़म का गिला, कभी उस सब्र की दास्तान जो पल-पल फिसलता है।",
   "ur": "کبھی رنجِ گراں نشیں (گہرے بیٹھے بھاری غم) کی شکایت کیجے؛ کبھی صبرِ گریز پا (بھاگنے کو تیار صبر) کی حکایت (کہانی) کہیے۔ کبھی اندر جمے بھاری غم کا گلہ، کبھی اس صبر کی داستان جو پل پل پھسلتا ہے۔",
   "words": {
    "en": [
     [
      "ranj-e-giran-nashin",
      "deep-seated, heavy grief"
     ],
     [
      "hikayat",
      "a tale"
     ],
     [
      "sabr-e-gurez-pa",
      "fleet-footed, fleeting patience"
     ]
    ],
    "hi": [
     [
      "रंज-ए-गिराँ-नशीं",
      "गहरे बैठा भारी ग़म"
     ],
     [
      "हिकायत",
      "किस्सा, कहानी"
     ],
     [
      "सब्र-ए-गुरेज़-पा",
      "भागने वाला सब्र"
     ]
    ],
    "ur": [
     [
      "رنجِ گراں نشیں",
      "گہرے بیٹھا بھاری غم"
     ],
     [
      "حکایت",
      "قصہ، کہانی"
     ],
     [
      "صبرِ گریز پا",
      "بھاگنے والا صبر"
     ]
    ]
   }
  },
  {
   "en": "If life does not remain, give the killer the blood-money; if the tongue is cut off, say 'welcome!' to the dagger. Devotion carried to its extreme: pay your own murderer, bless the blade — accept the beloved's violence with gratitude.",
   "hi": "जान न रहे तो क़ातिल को ख़ूँ-बहा (ख़ून की क़ीमत) दीजे; ज़बान कट जाए तो ख़ंजर को ‘मर्हबा’ (ख़ुशआमदीद) कहिए। इश्क़ की इंतिहा: अपने क़ातिल को मुआवज़ा दो, ख़ंजर को सराहो — महबूब के सितम को शुक्रिये के साथ क़बूल करो।",
   "ur": "جان نہ رہے تو قاتل کو خوں بہا (خون کی قیمت) دیجے؛ زبان کٹ جائے تو خنجر کو ‘مرحبا’ (خوش آمدید) کہیے۔ عشق کی انتہا: اپنے قاتل کو معاوضہ دو، خنجر کو سراہو — محبوب کے ستم کو شکریے کے ساتھ قبول کرو۔",
   "words": {
    "en": [
     [
      "khun-baha",
      "blood-money"
     ],
     [
      "khanjar",
      "a dagger"
     ],
     [
      "marhaba",
      "welcome, bravo"
     ]
    ],
    "hi": [
     [
      "ख़ूँ-बहा",
      "ख़ून की क़ीमत"
     ],
     [
      "ख़ंजर",
      "ख़ंजर"
     ],
     [
      "मर्हबा",
      "ख़ुशआमदीद, वाह"
     ]
    ],
    "ur": [
     [
      "خوں بہا",
      "خون کی قیمت"
     ],
     [
      "خنجر",
      "خنجر"
     ],
     [
      "مرحبا",
      "خوش آمدید، واہ"
     ]
    ]
   }
  },
  {
   "en": "If the beloved has no love for me — she is not merely that; speak instead of the flow of her gait and the intoxication of her every grace. Even without her love, she exists as sheer beauty: her gliding walk and heady manner are joys in themselves.",
   "hi": "निगार (महबूब) को उल्फ़त (मोहब्बत) नहीं, तो न हो — पर निगार तो है; उसकी रवानी-ए-रविश (चाल की रवानी) और मस्ती-ए-अदा (अदा की मस्ती) की बात कीजे। उसका इश्क़ न सही, उसका हुस्न तो है — उसकी बहती चाल और नशीली अदा ख़ुद एक लुत्फ़।",
   "ur": "نگار (محبوب) کو الفت (محبت) نہیں، تو نہ ہو — پر نگار تو ہے؛ اس کی روانیِ روش (چال کی روانی) اور مستیِ ادا (ادا کی مستی) کی بات کیجے۔ اس کا عشق نہ سہی، اس کا حسن تو ہے — اس کی بہتی چال اور نشیلی ادا خود ایک لطف۔",
   "words": {
    "en": [
     [
      "nigar",
      "the beloved"
     ],
     [
      "ulfat",
      "love, affection"
     ],
     [
      "ravani-e-ravish",
      "the flow of (her) gait"
     ],
     [
      "masti-e-ada",
      "the intoxication of (her) manner"
     ]
    ],
    "hi": [
     [
      "निगार",
      "महबूब"
     ],
     [
      "उल्फ़त",
      "मोहब्बत"
     ],
     [
      "रवानी-ए-रविश",
      "चाल की रवानी"
     ],
     [
      "मस्ती-ए-अदा",
      "अदा की मस्ती"
     ]
    ],
    "ur": [
     [
      "نگار",
      "محبوب"
     ],
     [
      "الفت",
      "محبت"
     ],
     [
      "روانیِ روش",
      "چال کی روانی"
     ],
     [
      "مستیِ ادا",
      "ادا کی مستی"
     ]
    ]
   }
  },
  {
   "en": "If spring has no leisure for me — spring still exists; speak of the freshness of the garden and the fineness of the air. As with the beloved, so with the season: even if spring pays him no heed, its mere being — the garden's dew-freshness, the lovely breeze — is a delight.",
   "hi": "बहार को फ़ुर्सत नहीं, तो न हो — पर बहार तो है; तरावत-ए-चमन (चमन की ताज़गी) और ख़ूबी-ए-हवा (हवा की ख़ूबी) की बात कीजे। महबूब की तरह मौसम भी: बहार तवज्जोह न दे तो क्या, उसका होना ही — चमन की ताज़गी, ख़ुशगवार हवा — एक लुत्फ़ है।",
   "ur": "بہار کو فرصت نہیں، تو نہ ہو — پر بہار تو ہے؛ طراوتِ چمن (چمن کی تازگی) اور خوبیِ ہوا (ہوا کی خوبی) کی بات کیجے۔ محبوب کی طرح موسم بھی: بہار توجہ نہ دے تو کیا، اس کا ہونا ہی — چمن کی تازگی، خوشگوار ہوا — ایک لطف ہے۔",
   "words": {
    "en": [
     [
      "fursat",
      "leisure"
     ],
     [
      "tarawat-e-chaman",
      "the freshness of the garden"
     ],
     [
      "khubi-e-hava",
      "the fineness of the air"
     ]
    ],
    "hi": [
     [
      "फ़ुर्सत",
      "फ़ुरसत, अवकाश"
     ],
     [
      "तरावत-ए-चमन",
      "चमन की ताज़गी"
     ],
     [
      "ख़ूबी-ए-हवा",
      "हवा की ख़ूबी"
     ]
    ],
    "ur": [
     [
      "فرصت",
      "فرصت، فراغت"
     ],
     [
      "طراوتِ چمن",
      "چمن کی تازگی"
     ],
     [
      "خوبیِ ہوا",
      "ہوا کی خوبی"
     ]
    ]
   }
  },
  {
   "en": "Once the boat has already come to rest at the shore, Ghalib, why complain to God of the cruelty and tyranny of the boatman? The closing verse: with the crossing safely over, there is no point in grieving to God about the harsh captain — the ordeal is behind him.",
   "hi": "जब सफ़ीना (कश्ती) किनारे आ ही लगी, ग़ालिब, तो ख़ुदा से ना-ख़ुदा (मल्लाह) के सितम-ओ-जौर का क्या गिला करें? मक़ता: दरिया पार होकर किनारे लग गए, तो अब ख़ुदा से मल्लाह की सख़्ती का शिकवा बेकार — आज़माइश ख़त्म।",
   "ur": "جب سفینہ (کشتی) کنارے آ ہی لگی، غالب، تو خدا سے ناخدا (ملاح) کے ستم و جور کا کیا گلہ کریں؟ مقطع: دریا پار ہو کر کنارے لگ گئے، تو اب خدا سے ملاح کی سختی کا شکوہ بے کار — آزمائش ختم۔",
   "words": {
    "en": [
     [
      "safina",
      "a boat"
     ],
     [
      "kinara",
      "the shore"
     ],
     [
      "sitam-o-jaur",
      "cruelty and tyranny"
     ],
     [
      "na-khuda",
      "the boatman, the captain"
     ]
    ],
    "hi": [
     [
      "सफ़ीना",
      "कश्ती, नाव"
     ],
     [
      "किनारा",
      "तट"
     ],
     [
      "सितम-ओ-जौर",
      "सितम और ज़ुल्म"
     ],
     [
      "ना-ख़ुदा",
      "मल्लाह, नाविक"
     ]
    ],
    "ur": [
     [
      "سفینہ",
      "کشتی، ناؤ"
     ],
     [
      "کنارہ",
      "کنارہ"
     ],
     [
      "ستم و جور",
      "ستم اور ظلم"
     ],
     [
      "ناخدا",
      "ملاح، ناخدا"
     ]
    ]
   }
  }
 ],
 "219": [
  {
   "en": "Those days are gone when even talking was possible — so how could there be conversation now? Speaking never changed anything before; if I speak again, how would it help? The bond has decayed past the point where words can mend it.",
   "hi": "वो बात ही जाती रही कि कभी बातचीत हो सकती थी — तो अब गुफ़्तुगू कैसे हो? पहले कहने से कुछ न बदला; फिर कहूँ भी तो क्या फ़ायदा? रिश्ता उस हद तक बिगड़ चुका है जहाँ लफ़्ज़ उसे जोड़ नहीं सकते।",
   "ur": "وہ بات ہی جاتی رہی کہ کبھی بات چیت ہو سکتی تھی — تو اب گفتگو کیسے ہو؟ پہلے کہنے سے کچھ نہ بدلا؛ پھر کہوں بھی تو کیا فائدہ؟ رشتہ اس حد تک بگڑ چکا ہے جہاں لفظ اسے جوڑ نہیں سکتے۔",
   "words": {
    "en": [
     [
      "guftugu",
      "conversation, talk"
     ],
     [
      "kyunkar",
      "how, in what way"
     ]
    ],
    "hi": [
     [
      "गुफ़्तुगू",
      "बातचीत"
     ],
     [
      "क्यूँकर",
      "कैसे, किस तरह"
     ]
    ],
    "ur": [
     [
      "گفتگو",
      "بات چیت"
     ],
     [
      "کیونکر",
      "کیسے، کس طرح"
     ]
    ]
   }
  },
  {
   "en": "In my mind, that single anxious thought goes by the name of 'union': if it never comes, where am I to go — and if it does come, how will I ever bear it? Union is at once the thing he cannot live without and the thing he cannot survive.",
   "hi": "मेरे ज़ेहन में उस एक फ़िक्र का नाम ही ‘विसाल’ है: अगर वो न हो तो कहाँ जाऊँ — और अगर हो जाए तो उसे सहूँ कैसे? मिलन वो चीज़ है जिसके बिना भी जिया नहीं जाता और जिसे झेलना भी मुमकिन नहीं।",
   "ur": "میرے ذہن میں اس ایک فکر کا نام ہی ‘وصال’ ہے: اگر وہ نہ ہو تو کہاں جاؤں — اور اگر ہو جائے تو اسے سہوں کیسے؟ ملن وہ چیز ہے جس کے بغیر بھی جیا نہیں جاتا اور جسے جھیلنا بھی ممکن نہیں۔",
   "words": {
    "en": [
     [
      "zehn",
      "the mind"
     ],
     [
      "visal",
      "union, meeting with the beloved"
     ]
    ],
    "hi": [
     [
      "ज़ेहन",
      "मन, दिमाग़"
     ],
     [
      "विसाल",
      "मिलन, महबूब से मुलाक़ात"
     ]
    ],
    "ur": [
     [
      "ذہن",
      "من، دماغ"
     ],
     [
      "وصال",
      "ملن، محبوب سے ملاقات"
     ]
    ]
   }
  },
  {
   "en": "There is decorum on one side and this very struggle on the other — so what is to be done? There is modesty, and yet this hesitation — so how can anything ever happen? Restraint and shyness hold both lovers frozen in place.",
   "hi": "एक ओर अदब है और दूसरी ओर यही खींचातानी — तो क्या किया जाए? हया है, और फिर यही पसोपेश — तो बात बने कैसे? शराफ़त और शर्म दोनों आशिक़ों को जहाँ के तहाँ रोक देती है।",
   "ur": "ایک اور ادب ہے اور دوسری اور یہی کھینچا تانی — تو کیا کیا جائے؟ حیا ہے، اور پھر یہی پس و پیش — تو بات بنے کیسے؟ شرافت اور شرم دونوں عاشقوں کو جہاں کے تہاں روک دیتی ہے۔",
   "words": {
    "en": [
     [
      "adab",
      "respect, decorum"
     ],
     [
      "kashmakash",
      "struggle, inner tension"
     ],
     [
      "haya",
      "modesty, bashfulness"
     ],
     [
      "gu-magu",
      "hesitation, indecision"
     ]
    ],
    "hi": [
     [
      "अदब",
      "आदर, शालीनता"
     ],
     [
      "कश्मकश",
      "खींचातानी, उलझन"
     ],
     [
      "हया",
      "शर्म, लाज"
     ],
     [
      "गू-मगू",
      "पसोपेश, दुविधा"
     ]
    ],
    "ur": [
     [
      "ادب",
      "عزت، شائستگی"
     ],
     [
      "کشمکش",
      "کھینچا تانی، الجھن"
     ],
     [
      "حیا",
      "شرم، لاج"
     ],
     [
      "گو مگو",
      "پس و پیش، تذبذب"
     ]
    ]
   }
  },
  {
   "en": "You tell me yourself — how are the worshippers of idols (lovers) to get by, if the idols (the beloveds) have exactly this kind of temper? If the beloved is this unyielding, how is love to survive at all?",
   "hi": "तुम ही बताओ — सनम-परस्तों (आशिक़ों) का गुज़ारा कैसे हो, अगर बुतों (महबूबों) की आदत ऐसी ही हो? महबूब अगर इतना ही बे-रुख़ हो तो इश्क़ चले कैसे?",
   "ur": "تم ہی بتاؤ — صنم پرستوں (عاشقوں) کا گزارا کیسے ہو، اگر بتوں (محبوبوں) کی عادت ایسی ہی ہو؟ محبوب اگر اتنا ہی بے رخ ہو تو عشق چلے کیسے؟",
   "words": {
    "en": [
     [
      "sanam-parast",
      "idol-worshipper; a lover"
     ],
     [
      "but",
      "an idol; the beloved"
     ],
     [
      "khu",
      "habit, temper"
     ]
    ],
    "hi": [
     [
      "सनम-परस्त",
      "बुत-पूजक; आशिक़"
     ],
     [
      "बुत",
      "मूर्ति; महबूब"
     ],
     [
      "ख़ू",
      "आदत, मिज़ाज"
     ]
    ],
    "ur": [
     [
      "صنم پرست",
      "بت پرست؛ عاشق"
     ],
     [
      "بت",
      "مورتی؛ محبوب"
     ],
     [
      "خو",
      "عادت، مزاج"
     ]
    ]
   }
  },
  {
   "en": "You bristle even at the sight of a mirror, jealous of your own reflection as if it were a rival — so if there were one or two others in the city as lovely as you, how on earth would you manage? A teasing jab at the beloved's boundless vanity.",
   "hi": "तुम तो आईना देखकर ही उलझ पड़ते हो, अपने ही अक्स से रक़ीब की तरह जलते हुए — तो शहर में अगर एकाध और तुम-जैसे हसीन हों तो तुम करोगे क्या? महबूब के बे-इंतिहा ग़ुरूर पर एक शरारती चुटकी।",
   "ur": "تم تو آئینہ دیکھ کر ہی الجھ پڑتے ہو، اپنے ہی عکس سے رقیب کی طرح جلتے ہوئے — تو شہر میں اگر ایک آدھ اور تم جیسے حسین ہوں تو تم کرو گے کیا؟ محبوب کے بے انتہا غرور پر ایک شرارتی چٹکی۔",
   "words": {
    "en": [
     [
      "ulajhna",
      "to bristle, to get entangled"
     ],
     [
      "aaina",
      "a mirror"
     ]
    ],
    "hi": [
     [
      "उलझना",
      "चिढ़ना, झगड़ पड़ना"
     ],
     [
      "आईना",
      "दर्पण"
     ]
    ],
    "ur": [
     [
      "الجھنا",
      "چڑنا، جھگڑ پڑنا"
     ],
     [
      "آئینہ",
      "آئینہ"
     ]
    ]
   }
  },
  {
   "en": "Anyone whose lot is a black day like mine — how could that person not call the daytime 'night'? His days are so dark with grief that there is nothing left to tell them apart from night.",
   "hi": "जिसकी क़िस्मत में मेरे जैसा काला दिन हो — वो शख़्स दिन को रात न कहे तो क्या कहे? उसके दिन ग़म से इतने स्याह हैं कि उन्हें रात से अलग करने को कुछ बचा ही नहीं।",
   "ur": "جس کی قسمت میں میرے جیسا کالا دن ہو — وہ شخص دن کو رات نہ کہے تو کیا کہے؟ اس کے دن غم سے اتنے سیاہ ہیں کہ انہیں رات سے الگ کرنے کو کچھ بچا ہی نہیں۔",
   "words": {
    "en": [
     [
      "roz-e-siyah",
      "a black day; a wretched fate"
     ]
    ],
    "hi": [
     [
      "रोज़-ए-सियाह",
      "काला दिन; अभागी क़िस्मत"
     ]
    ],
    "ur": [
     [
      "روزِ سیاہ",
      "کالا دن؛ بدنصیبی"
     ]
    ]
   }
  },
  {
   "en": "Here I am, still hoping from her, and expecting her to value me — but when she will not so much as ask after me or my words, how is any of that to come about? His hope and his claim on her regard both founder on her total indifference.",
   "hi": "एक मैं हूँ जो अब भी उनसे उम्मीद रखता हूँ, और चाहता हूँ कि वो मेरी क़द्र करें — पर जब वो मेरी बात तक न पूछें, तो ये सब हो कैसे? उसकी उम्मीद और उसका हक़ दोनों महबूब की सरासर बे-रुख़ी पर टूट जाते हैं।",
   "ur": "ایک میں ہوں جو اب بھی ان سے امید رکھتا ہوں، اور چاہتا ہوں کہ وہ میری قدر کریں — پر جب وہ میری بات تک نہ پوچھیں، تو یہ سب ہو کیسے؟ اس کی امید اور اس کا حق دونوں محبوب کی سراسر بے رخی پر ٹوٹ جاتے ہیں۔",
   "words": {
    "en": [
     [
      "umid",
      "hope"
     ],
     [
      "qadr",
      "worth, esteem"
     ]
    ],
    "hi": [
     [
      "उमीद",
      "आशा"
     ],
     [
      "क़द्र",
      "मूल्य, इज़्ज़त"
     ]
    ],
    "ur": [
     [
      "امید",
      "آس"
     ],
     [
      "قدر",
      "قیمت، عزت"
     ]
    ]
   }
  },
  {
   "en": "My guess that a letter would console me was not mistaken — but if the eye that hungers for a real sight of her will not accept it, how can mere words satisfy it? A letter cannot stand in for seeing the beloved face to face.",
   "hi": "ख़त से तसल्ली हो जाएगी — मेरा ये गुमान ग़लत न था; पर जो आँख दीदार की प्यासी हो, वो न माने तो महज़ लफ़्ज़ उसे कैसे भर दें? ख़त आमने-सामने के दीदार की जगह नहीं ले सकता।",
   "ur": "خط سے تسلی ہو جائے گی — میرا یہ گمان غلط نہ تھا؛ پر جو آنکھ دیدار کی پیاسی ہو، وہ نہ مانے تو محض لفظ اسے کیسے بھر دیں؟ خط آمنے سامنے کے دیدار کی جگہ نہیں لے سکتا۔",
   "words": {
    "en": [
     [
      "guman",
      "a guess, a supposition"
     ],
     [
      "tasalli",
      "consolation"
     ],
     [
      "dida-e-didar",
      "the eye that longs to behold"
     ]
    ],
    "hi": [
     [
      "गुमाँ",
      "अनुमान, ख़याल"
     ],
     [
      "तसल्ली",
      "दिलासा"
     ],
     [
      "दीदा-ए-दीदार",
      "दीदार की प्यासी आँख"
     ]
    ],
    "ur": [
     [
      "گماں",
      "اندازہ، خیال"
     ],
     [
      "تسلی",
      "دلاسہ"
     ],
     [
      "دیدۂ دیدار",
      "دیدار کی پیاسی آنکھ"
     ]
    ]
   }
  },
  {
   "en": "Tell me — seeing that eyelash of hers, how could I ever have peace, when that lancet-like sting is sunk deep into the vein of my very life? Her glance is a needle lodged in his life-vein; rest is impossible.",
   "hi": "बताओ तो — उस पलक को देखकर मुझे क़रार कैसे हो, जब वो नश्तर-सा डंक मेरी रग-ए-जाँ में उतर चुका हो? उसकी निगाह जान की रग में धँसी सूई है; सुकून नामुमकिन है।",
   "ur": "بتاؤ تو — اس پلک کو دیکھ کر مجھے قرار کیسے ہو، جب وہ نشتر سا ڈنک میری رگِ جاں میں اتر چکا ہو؟ اس کی نگاہ جان کی رگ میں دھنسی سوئی ہے؛ سکون ناممکن ہے۔",
   "words": {
    "en": [
     [
      "miza",
      "an eyelash"
     ],
     [
      "qarar",
      "rest, peace"
     ],
     [
      "nish",
      "a sting, a lancet"
     ],
     [
      "rag-e-jaan",
      "the vein of life"
     ]
    ],
    "hi": [
     [
      "मिज़ा",
      "पलक, बरौनी"
     ],
     [
      "क़रार",
      "चैन, सुकून"
     ],
     [
      "नीश",
      "डंक, नश्तर"
     ],
     [
      "रग-ए-जाँ",
      "जान की रग"
     ]
    ],
    "ur": [
     [
      "مژہ",
      "پلک، برونی"
     ],
     [
      "قرار",
      "چین، سکون"
     ],
     [
      "نیش",
      "ڈنک، نشتر"
     ],
     [
      "رگِ جاں",
      "جان کی رگ"
     ]
    ]
   }
  },
  {
   "en": "I am not mad, Ghalib — but, as you yourself say, sir, how could there ever be any solace in separation from the beloved? Even a sane man finds no calm in her absence; madness is not required for that.",
   "hi": "मुझे जुनून नहीं है, ग़ालिब — पर हुज़ूर, आप ही के क़ौल के मुताबिक़, यार की जुदाई में तस्कीन हो भी तो कैसे? बे-जुनून आदमी को भी महबूब की ग़ैर-मौजूदगी में चैन नहीं मिलता।",
   "ur": "مجھے جنون نہیں ہے، غالب — پر حضور، آپ ہی کے قول کے مطابق، یار کی جدائی میں تسکین ہو بھی تو کیسے؟ بے جنون آدمی کو بھی محبوب کی غیر موجودگی میں چین نہیں ملتا۔",
   "words": {
    "en": [
     [
      "junun",
      "madness, frenzy"
     ],
     [
      "ba-qaul-e-huzur",
      "as you yourself say, sir"
     ],
     [
      "firaq-e-yar",
      "separation from the beloved"
     ],
     [
      "taskin",
      "solace, calm"
     ]
    ],
    "hi": [
     [
      "जुनूँ",
      "पागलपन, दीवानगी"
     ],
     [
      "ब-क़ौल-ए-हुज़ूर",
      "आप ही के कहे मुताबिक़"
     ],
     [
      "फ़िराक़-ए-यार",
      "महबूब की जुदाई"
     ],
     [
      "तस्कीन",
      "सुकून, चैन"
     ]
    ],
    "ur": [
     [
      "جنوں",
      "پاگل پن، دیوانگی"
     ],
     [
      "بقولِ حضور",
      "آپ ہی کے کہے مطابق"
     ],
     [
      "فراقِ یار",
      "محبوب کی جدائی"
     ],
     [
      "تسکین",
      "سکون، چین"
     ]
    ]
   }
  }
 ],
 "221": [
  {
   "en": "Let the rivals take, in the gathering, the very kisses of the wine-cup — while I sit on like this, parched-lipped, waiting merely for a message. Others enjoy the cup and her favour, while he is left thirsting for so much as a word. The opening verse.",
   "hi": "ग़ैर महफ़िल में जाम के बोसे लें — और हम यूँ ही तिश्ना-लब (प्यासे होंठ) महज़ पैग़ाम के इंतज़ार में रहें। रक़ीब प्याला (और महबूब की इनायत) लूटते रहें, और मैं एक पैग़ाम तक को तरसता रह जाऊँ। मतला।",
   "ur": "غیر محفل میں جام کے بوسے لیں — اور ہم یوں ہی تشنہ لب (پیاسے ہونٹ) محض پیغام کے انتظار میں رہیں۔ رقیب پیالہ (اور محبوب کی عنایت) لوٹتے رہیں، اور میں ایک پیغام تک کو ترستا رہ جاؤں۔ مطلع۔",
   "words": {
    "en": [
     [
      "bosa",
      "a kiss"
     ],
     [
      "jam",
      "the wine-cup"
     ],
     [
      "tishna-lab",
      "thirsty-lipped"
     ],
     [
      "paigham",
      "a message"
     ]
    ],
    "hi": [
     [
      "बोसा",
      "चुंबन"
     ],
     [
      "जाम",
      "मय का प्याला"
     ],
     [
      "तिश्ना-लब",
      "प्यासे होंठ"
     ],
     [
      "पैग़ाम",
      "संदेश"
     ]
    ],
    "ur": [
     [
      "بوسہ",
      "چومنا"
     ],
     [
      "جام",
      "مے کا پیالہ"
     ],
     [
      "تشنہ لب",
      "پیاسے ہونٹ"
     ],
     [
      "پیغام",
      "پیغام"
     ]
    ]
   }
  },
  {
   "en": "What complaint of my brokenness should I even make to you? These are the tricks of the blue-hued sky. He refuses to blame the beloved for his ruin — it is all the contrivance of the blue heavens, of fate.",
   "hi": "अपनी ख़स्तगी (टूट-फूट) का तुम से क्या शिकवा — ये तो चर्ख़-ए-नीली-फ़ाम (नीले आसमान/क़िस्मत) के हथकंडे हैं। वो अपनी बर्बादी का इल्ज़ाम महबूब पर नहीं रखते — ये सब नीले आसमान (तक़दीर) की चालें हैं।",
   "ur": "اپنی خستگی (ٹوٹ پھوٹ) کا تم سے کیا شکوہ — یہ تو چرخِ نیلی فام (نیلے آسمان/قسمت) کے ہتھکنڈے ہیں۔ وہ اپنی بربادی کا الزام محبوب پر نہیں رکھتے — یہ سب نیلے آسمان (تقدیر) کی چالیں ہیں۔",
   "words": {
    "en": [
     [
      "khastagi",
      "brokenness, exhaustion"
     ],
     [
      "hathkande",
      "tricks, contrivances"
     ],
     [
      "charkh-e-nili-fam",
      "the blue-coloured sky (fate)"
     ]
    ],
    "hi": [
     [
      "ख़स्तगी",
      "टूटन, निढालपन"
     ],
     [
      "हथकण्डे",
      "चालें, हथकंडे"
     ],
     [
      "चर्ख़-ए-नीली-फ़ाम",
      "नीले रंग का आसमान (तक़दीर)"
     ]
    ],
    "ur": [
     [
      "خستگی",
      "ٹوٹن، نڈھال پن"
     ],
     [
      "ہتھکنڈے",
      "چالیں، ہتھکنڈے"
     ],
     [
      "چرخِ نیلی فام",
      "نیلے رنگ کا آسمان (تقدیر)"
     ]
    ]
   }
  },
  {
   "en": "I will go on writing you letters even if there is no purpose in it at all — after all, I am a lover merely of your name. The fond absurdity of it: he writes pointless letters because he is in love with her very name. A charming verse.",
   "hi": "ख़त लिखते रहेंगे, चाहे कोई मतलब (मक़सद) न हो — हम तो तुम्हारे नाम के ही आशिक़ हैं। बे-मक़सद ख़त लिखने की प्यारी बेतुकी: वो महबूब के नाम तक के आशिक़ हैं।",
   "ur": "خط لکھتے رہیں گے، چاہے کوئی مطلب (مقصد) نہ ہو — ہم تو تمہارے نام کے ہی عاشق ہیں۔ بے مقصد خط لکھنے کی پیاری بے تکی: وہ محبوب کے نام تک کے عاشق ہیں۔",
   "words": {
    "en": [
     [
      "khat",
      "a letter"
     ],
     [
      "matlab",
      "purpose, meaning"
     ],
     [
      "ashiq",
      "a lover"
     ]
    ],
    "hi": [
     [
      "ख़त",
      "पत्र"
     ],
     [
      "मतलब",
      "मक़सद, अर्थ"
     ],
     [
      "आशिक़",
      "प्रेमी"
     ]
    ],
    "ur": [
     [
      "خط",
      "خط"
     ],
     [
      "مطلب",
      "مقصد، معنی"
     ],
     [
      "عاشق",
      "عاشق"
     ]
    ]
   }
  },
  {
   "en": "At night I drank wine beside the Zamzam well, and at dawn I washed the stains off my pilgrim's robe. An irreverent flash of wit: he caroused by the sacred spring and, come morning, simply laundered the evidence from his ihram.",
   "hi": "रात ज़मज़म (मक्का के पवित्र कुएँ) के पास मय पी, और सुबह-दम एहराम (हाजी के लिबास) के धब्बे धो डाले। एक गुस्ताख़ाना तंज़: मुक़द्दस ज़मज़म के पास शराब पी और सुबह चुपके से एहराम के दाग़ धो दिए।",
   "ur": "رات زمزم (مکہ کے مقدس کنویں) کے پاس مے پی، اور صبح دم احرام (حاجی کے لباس) کے دھبے دھو ڈالے۔ ایک گستاخانہ طنز: مقدس زمزم کے پاس شراب پی اور صبح چپکے سے احرام کے داغ دھو دیے۔",
   "words": {
    "en": [
     [
      "zamzam",
      "the sacred well at Mecca"
     ],
     [
      "subh-dam",
      "at dawn"
     ],
     [
      "jama-e-ehram",
      "the pilgrim's seamless robe"
     ]
    ],
    "hi": [
     [
      "ज़मज़म",
      "मक्का का पवित्र कुआँ"
     ],
     [
      "सुब्ह-दम",
      "भोर, सुबह-सवेरे"
     ],
     [
      "जामा-ए-एहराम",
      "हज का लिबास (एहराम)"
     ]
    ],
    "ur": [
     [
      "زمزم",
      "مکہ کا مقدس کنواں"
     ],
     [
      "صبح دم",
      "صبح سویرے"
     ],
     [
      "جامۂ احرام",
      "حج کا لباس (احرام)"
     ]
    ]
   }
  },
  {
   "en": "Did the eyes really ensnare the heart? No — these too are just the loops of your net. His own eyes did not trap his heart; they are merely rings in the snare the beloved had already set.",
   "hi": "दिल को आँखों ने फँसाया, ऐसा क्या? नहीं — ये (आँखें) भी तो तुम्हारे दाम (जाल) के ही हल्क़े (फंदे) हैं। उसकी अपनी आँखों ने दिल नहीं फँसाया; वो तो महबूब के बिछाए जाल की कड़ियाँ भर हैं।",
   "ur": "دل کو آنکھوں نے پھنسایا، ایسا کیا؟ نہیں — یہ (آنکھیں) بھی تو تمہارے دام (جال) کے ہی حلقے (پھندے) ہیں۔ اس کی اپنی آنکھوں نے دل نہیں پھنسایا؛ وہ تو محبوب کے بچھائے جال کی کڑیاں بھر ہیں۔",
   "words": {
    "en": [
     [
      "phansana",
      "to ensnare, to trap"
     ],
     [
      "halqe",
      "loops, rings"
     ],
     [
      "daam",
      "a net, a snare"
     ]
    ],
    "hi": [
     [
      "फँसाना",
      "जाल में फँसाना"
     ],
     [
      "हल्क़े",
      "फंदे, कड़ियाँ"
     ],
     [
      "दाम",
      "जाल, फंदा"
     ]
    ],
    "ur": [
     [
      "پھنسانا",
      "جال میں پھنسانا"
     ],
     [
      "حلقے",
      "پھندے، کڑیاں"
     ],
     [
      "دام",
      "جال، پھندا"
     ]
    ]
   }
  },
  {
   "en": "There is news of the King's bath of recovery — let us see when the bath-house's own days will turn for the better. An occasional verse: the king is recovering, and the poet half-hopes his own luck (and the bathhouse's custom) will likewise improve.",
   "hi": "बादशाह के ग़ुस्ल-ए-सेह्हत (तंदुरुस्ती के ग़ुस्ल) की ख़बर है — देखिए, हम्माम (ग़ुस्लख़ाने) के दिन कब फिरें। एक मौक़ा-महल का शेर: बादशाह सेहतयाब हो रहे हैं, और शायर को उम्मीद कि इसी बहाने उनके (और हम्माम के) दिन भी बदलें।",
   "ur": "بادشاہ کے غسلِ صحت (تندرستی کے غسل) کی خبر ہے — دیکھیے، حمام (غسل خانے) کے دن کب پھریں۔ ایک موقع محل کا شعر: بادشاہ صحت یاب ہو رہے ہیں، اور شاعر کو امید کہ اسی بہانے ان کے (اور حمام کے) دن بھی بدلیں۔",
   "words": {
    "en": [
     [
      "ghusl-e-sehhat",
      "the bath marking recovery"
     ],
     [
      "din phirna",
      "for one's fortunes to turn"
     ],
     [
      "hammam",
      "a bath-house"
     ]
    ],
    "hi": [
     [
      "ग़ुस्ल-ए-सेह्हत",
      "सेहतयाबी का ग़ुस्ल"
     ],
     [
      "दिन फिरना",
      "क़िस्मत बदलना"
     ],
     [
      "हम्माम",
      "ग़ुस्लख़ाना, हमाम"
     ]
    ],
    "ur": [
     [
      "غسلِ صحت",
      "صحت یابی کا غسل"
     ],
     [
      "دن پھرنا",
      "قسمت بدلنا"
     ],
     [
      "حمام",
      "غسل خانہ، حمام"
     ]
    ]
   }
  },
  {
   "en": "Love has made Ghalib utterly good-for-nothing — otherwise, once, I too was a man of use. The legendary closing verse: passion ruined him for every practical purpose, though he had once been a capable man.",
   "hi": "इश्क़ ने ग़ालिब को निकम्मा कर दिया — वरना हम भी कभी काम के आदमी थे। मशहूर मक़ता: इश्क़ ने उन्हें हर काम के लायक़ न छोड़ा, जबकि कभी वो भी एक कारआमद शख़्स थे।",
   "ur": "عشق نے غالب کو نکما کر دیا — ورنہ ہم بھی کبھی کام کے آدمی تھے۔ مشہور مقطع: عشق نے انہیں ہر کام کے لائق نہ چھوڑا، جبکہ کبھی وہ بھی ایک کارآمد شخص تھے۔",
   "words": {
    "en": [
     [
      "nikamma",
      "worthless, good-for-nothing"
     ],
     [
      "kaam ke",
      "useful, of use"
     ]
    ],
    "hi": [
     [
      "निकम्मा",
      "बेकार, नाकारा"
     ],
     [
      "काम के",
      "कारआमद, उपयोगी"
     ]
    ],
    "ur": [
     [
      "نکما",
      "بے کار، ناکارہ"
     ],
     [
      "کام کے",
      "کارآمد، مفید"
     ]
    ]
   }
  }
 ],
 "222": [
  {
   "en": "It is only a heart, not stone or brick — why shouldn't it fill up with pain? I will weep a thousand times; why should anyone torment me for it? He claims the plain human right to feel and to grieve, and resents being punished for it.",
   "hi": "ये तो बस एक दिल है, कोई पत्थर या ईंट नहीं — ये दर्द से क्यों न भर आए? हम हज़ार बार रोएँगे; कोई हमें इस पर सताए क्यों? वो महज़ इंसानी हक़ जताते हैं कि दिल महसूस करे और रोए, और इस पर सितम सहना गवारा नहीं।",
   "ur": "یہ تو بس ایک دل ہے، کوئی پتھر یا اینٹ نہیں — یہ درد سے کیوں نہ بھر آئے؟ ہم ہزار بار روئیں گے؛ کوئی ہمیں اس پر ستائے کیوں؟ وہ محض انسانی حق جتاتے ہیں کہ دل محسوس کرے اور روئے، اور اس پر ستم سہنا گوارا نہیں۔",
   "words": {
    "en": [
     [
      "sang-o-khisht",
      "stone and brick"
     ],
     [
      "satae",
      "torments, harasses"
     ]
    ],
    "hi": [
     [
      "संग-ओ-ख़िश्त",
      "पत्थर और ईंट"
     ],
     [
      "सताए",
      "तकलीफ़ दे"
     ]
    ],
    "ur": [
     [
      "سنگ و خشت",
      "پتھر اور اینٹ"
     ],
     [
      "ستائے",
      "تکلیف دے"
     ]
    ]
   }
  },
  {
   "en": "Not a temple, not a mosque, not a doorway, not a threshold — I sit on the open road; why should a stranger make me get up? He belongs to no sacred ground that anyone owns, so no one has the right to move him on from the public path.",
   "hi": "न मंदिर, न मस्जिद, न दर, न आस्ताना — हम तो खुली रहगुज़र पर बैठे हैं; ग़ैर हमें उठाए क्यों? वो किसी के मालिकाना मुक़द्दस ठिकाने पर नहीं, सो खुली राह से उन्हें उठाने का हक़ किसी को नहीं।",
   "ur": "نہ مندر، نہ مسجد، نہ در، نہ آستانہ — ہم تو کھلی رہگزر پر بیٹھے ہیں؛ غیر ہمیں اٹھائے کیوں؟ وہ کسی کے مالکانہ مقدس ٹھکانے پر نہیں، سو کھلی راہ سے انہیں اٹھانے کا حق کسی کو نہیں۔",
   "words": {
    "en": [
     [
      "dair",
      "temple"
     ],
     [
      "haram",
      "sanctuary, mosque"
     ],
     [
      "astan",
      "threshold"
     ],
     [
      "rahguzar",
      "a pathway, a road"
     ],
     [
      "ghair",
      "a stranger, another"
     ]
    ],
    "hi": [
     [
      "दैर",
      "मंदिर"
     ],
     [
      "हरम",
      "मस्जिद, पवित्र स्थान"
     ],
     [
      "आस्ताँ",
      "दहलीज़"
     ],
     [
      "रहगुज़र",
      "रास्ता"
     ],
     [
      "ग़ैर",
      "अजनबी, पराया"
     ]
    ],
    "ur": [
     [
      "دیر",
      "مندر"
     ],
     [
      "حرم",
      "مسجد، مقدس مقام"
     ],
     [
      "آستاں",
      "دہلیز"
     ],
     [
      "رہگزر",
      "راستہ"
     ],
     [
      "غیر",
      "اجنبی، پرایا"
     ]
    ]
   }
  },
  {
   "en": "When that heart-kindling beauty is like the face of the noonday sun — when she herself dazzles every eye, why hide her face behind a veil? Her radiance cannot be concealed; the veil is pointless before so blinding a light.",
   "hi": "जब वो दिल रौशन करता हुस्न दोपहर के सूरज-सा हो — जब वो ख़ुद हर निगाह को चौंधिया दे, तो पर्दे में मुँह क्यों छुपाए? उसकी तजल्ली छुपाई नहीं जा सकती; ऐसी चकाचौंध के आगे पर्दा बेमानी है।",
   "ur": "جب وہ دل روشن کرتا حُسن دوپہر کے سورج سا ہو — جب وہ خود ہر نگاہ کو چوندھیا دے، تو پردے میں منہ کیوں چھپائے؟ اس کی تجلی چھپائی نہیں جا سکتی؛ ایسی چکا چوند کے آگے پردہ بے معنی ہے۔",
   "words": {
    "en": [
     [
      "jamal-e-dil-faroz",
      "heart-kindling beauty"
     ],
     [
      "mehr-e-nimroz",
      "the noonday sun"
     ],
     [
      "nazara-soz",
      "sight-dazzling, burning to behold"
     ]
    ],
    "hi": [
     [
      "जमाल-ए-दिल-फ़रोज़",
      "दिल रौशन करता हुस्न"
     ],
     [
      "मेहर-ए-नीमरोज़",
      "दोपहर का सूरज"
     ],
     [
      "नज़ारा-सोज़",
      "निगाह चौंधियाने वाला"
     ]
    ],
    "ur": [
     [
      "جمالِ دل فروز",
      "دل روشن کرتا حُسن"
     ],
     [
      "مہرِ نیم روز",
      "دوپہر کا سورج"
     ],
     [
      "نظارہ سوز",
      "نگاہ چوندھیانے والا"
     ]
    ]
   }
  },
  {
   "en": "The dagger of your glance takes life, the arrow of your coquetry spares no one — so even your own reflected face, why should it come before you? Her beauty is so deadly that not even her mirror-image dares to meet her eyes.",
   "hi": "तेरे ग़म्ज़े का ख़ंजर जान लेता है, तेरे नाज़ का तीर किसी को नहीं बख़्शता — सो तेरा अपना अक्स-ए-रुख़ भी तेरे सामने क्यों आए? तेरा हुस्न इतना क़ातिल है कि आईने में तेरी अपनी सूरत तक तुझसे नज़र नहीं मिला सकती।",
   "ur": "تیرے غمزے کا خنجر جان لیتا ہے، تیرے ناز کا تیر کسی کو نہیں بخشتا — سو تیرا اپنا عکسِ رخ بھی تیرے سامنے کیوں آئے؟ تیرا حُسن اتنا قاتل ہے کہ آئینے میں تیری اپنی صورت تک تجھ سے نظر نہیں ملا سکتی۔",
   "words": {
    "en": [
     [
      "dashna-e-ghamza",
      "the dagger of the amorous glance"
     ],
     [
      "jaan-sitan",
      "life-taking"
     ],
     [
      "navak-e-naz",
      "the arrow of coquetry"
     ],
     [
      "aks-e-rukh",
      "the reflection of the face"
     ]
    ],
    "hi": [
     [
      "दश्ना-ए-ग़म्ज़ा",
      "ग़म्ज़े का ख़ंजर"
     ],
     [
      "जाँ-सिताँ",
      "जान लेने वाला"
     ],
     [
      "नावक-ए-नाज़",
      "नाज़ का तीर"
     ],
     [
      "अक्स-ए-रुख़",
      "चेहरे का अक्स"
     ]
    ],
    "ur": [
     [
      "دشنۂ غمزہ",
      "غمزے کا خنجر"
     ],
     [
      "جاں ستاں",
      "جان لینے والا"
     ],
     [
      "ناوکِ ناز",
      "ناز کا تیر"
     ],
     [
      "عکسِ رخ",
      "چہرے کا عکس"
     ]
    ]
   }
  },
  {
   "en": "The prison of life and the bondage of grief are, in truth, one and the same — so why should a man win release from grief before death? To be alive is itself the sentence; only death can end the grief, because living and grieving are the same captivity.",
   "hi": "क़ैद-ए-हयात और बंद-ए-ग़म असल में दोनों एक ही हैं — तो आदमी मौत से पहले ग़म से नजात क्यों पाए? ज़िंदा होना ही सज़ा है; ग़म सिर्फ़ मौत से ख़त्म होता है, क्योंकि जीना और ग़म खाना एक ही क़ैद है।",
   "ur": "قیدِ حیات اور بندِ غم اصل میں دونوں ایک ہی ہیں — تو آدمی موت سے پہلے غم سے نجات کیوں پائے؟ زندہ ہونا ہی سزا ہے؛ غم صرف موت سے ختم ہوتا ہے، کیونکہ جینا اور غم کھانا ایک ہی قید ہے۔",
   "words": {
    "en": [
     [
      "qaid-e-hayat",
      "the prison of life"
     ],
     [
      "band-e-gham",
      "the bondage of grief"
     ],
     [
      "najat",
      "release, deliverance"
     ]
    ],
    "hi": [
     [
      "क़ैद-ए-हयात",
      "ज़िंदगी की क़ैद"
     ],
     [
      "बंद-ए-ग़म",
      "ग़म का बंधन"
     ],
     [
      "नजात",
      "छुटकारा, मुक्ति"
     ]
    ],
    "ur": [
     [
      "قیدِ حیات",
      "زندگی کی قید"
     ],
     [
      "بندِ غم",
      "غم کا بندھن"
     ],
     [
      "نجات",
      "چھٹکارا، رہائی"
     ]
    ]
   }
  },
  {
   "en": "Beauty — and on top of it her good opinion of herself — left the lustful man ashamed; she trusts her own worth, so why would she test a rival? So sure is she of herself that she needs no proof from anyone, and the greedy pretender is put to shame.",
   "hi": "हुस्न, और उस पर अपने बारे में उसका हुस्न-ए-ज़न — बुल-हवस की शर्म रह गई; उसे अपने आप पर ए'तिमाद है, तो ग़ैर को क्यों आज़माए? वो अपने आप पर इतनी यक़ीन रखती है कि किसी से सबूत नहीं चाहती, और लालची दावेदार शर्मिंदा रह जाता है।",
   "ur": "حُسن، اور اس پر اپنے بارے میں اس کا حُسنِ ظن — بُل ہوس کی شرم رہ گئی؛ اسے اپنے آپ پر اعتماد ہے، تو غیر کو کیوں آزمائے؟ وہ اپنے آپ پر اتنی یقین رکھتی ہے کہ کسی سے ثبوت نہیں چاہتی، اور لالچی دعویدار شرمندہ رہ جاتا ہے۔",
   "words": {
    "en": [
     [
      "husn-e-zan",
      "a good opinion, favourable assumption"
     ],
     [
      "bul-havas",
      "the lustful, greedy one"
     ],
     [
      "etimad",
      "trust, self-confidence"
     ]
    ],
    "hi": [
     [
      "हुस्न-ए-ज़न",
      "अच्छा गुमान, भरोसा"
     ],
     [
      "बुल-हवस",
      "हवस-भरा, लालची"
     ],
     [
      "ए'तिमाद",
      "भरोसा, आत्मविश्वास"
     ]
    ],
    "ur": [
     [
      "حُسنِ ظن",
      "اچھا گمان، بھروسا"
     ],
     [
      "بُل ہوس",
      "ہوس بھرا، لالچی"
     ],
     [
      "اعتماد",
      "بھروسا، خود اعتمادی"
     ]
    ]
   }
  },
  {
   "en": "There, her pride of coy modesty; here, my veil of regard for propriety — so where on the road could we meet, and why would she call me to the gathering? Both are locked inside their own decorum, and that very correctness makes any meeting impossible.",
   "hi": "वहाँ उसका इज्ज़-ओ-नाज़ का ग़ुरूर, यहाँ मेरा वज़्अ की पासदारी का हिजाब — तो राह में हम कहाँ मिलें, और बज़्म में वो क्यों बुलाए? दोनों अपने-अपने अदब में बँधे हैं, और यही दुरुस्ती किसी मुलाक़ात को नामुमकिन बना देती है।",
   "ur": "وہاں اس کا عجز و ناز کا غرور، یہاں میرا وضع کی پاسداری کا حجاب — تو راہ میں ہم کہاں ملیں، اور بزم میں وہ کیوں بلائے؟ دونوں اپنے اپنے ادب میں بندھے ہیں، اور یہی درستی کسی ملاقات کو ناممکن بنا دیتی ہے۔",
   "words": {
    "en": [
     [
      "ghurur-e-ijz-o-naz",
      "pride of humility and coquetry"
     ],
     [
      "hijab",
      "a veil, reserve"
     ],
     [
      "pas-e-vaza",
      "regard for propriety/decorum"
     ]
    ],
    "hi": [
     [
      "ग़ुरूर",
      "घमंड, नाज़"
     ],
     [
      "हिजाब",
      "पर्दा, झिझक"
     ],
     [
      "पास-ए-वज़अ",
      "आचरण/मर्यादा का लिहाज़"
     ]
    ],
    "ur": [
     [
      "غرور",
      "گھمنڈ، ناز"
     ],
     [
      "حجاب",
      "پردہ، جھجک"
     ],
     [
      "پاسِ وضع",
      "وضع/مریادا کا لحاظ"
     ]
    ]
   }
  },
  {
   "en": "Yes, she does not worship God; very well, grant that she is faithless — but one who holds his faith and his heart dear, why should he walk into her lane? A quiet warning to himself: her street will cost him both his religion and his heart, so he should stay away.",
   "hi": "हाँ, वो ख़ुदा-परस्त नहीं; चलो मान लो वो बेवफ़ा सही — पर जिसे अपना दीन और दिल अज़ीज़ हो, वो उसकी गली में जाए क्यों? अपने आप को एक हल्की तंबीह: उसकी गली दीन और दिल दोनों ले लेगी, सो वहाँ न जाना ही बेहतर।",
   "ur": "ہاں، وہ خدا پرست نہیں؛ چلو مان لو وہ بے وفا سہی — پر جسے اپنا دین اور دل عزیز ہو، وہ اس کی گلی میں جائے کیوں؟ اپنے آپ کو ایک ہلکی تنبیہ: اس کی گلی دین اور دل دونوں لے لے گی، سو وہاں نہ جانا ہی بہتر۔",
   "words": {
    "en": [
     [
      "khuda-parast",
      "God-worshipping"
     ],
     [
      "bevafa",
      "faithless"
     ],
     [
      "din",
      "faith, religion"
     ],
     [
      "aziz",
      "dear, precious"
     ]
    ],
    "hi": [
     [
      "ख़ुदा-परस्त",
      "ख़ुदा को पूजने वाला"
     ],
     [
      "बेवफ़ा",
      "विश्वासघाती"
     ],
     [
      "दीन",
      "धर्म, मज़हब"
     ],
     [
      "अज़ीज़",
      "प्यारा, क़ीमती"
     ]
    ],
    "ur": [
     [
      "خدا پرست",
      "خدا کو پوجنے والا"
     ],
     [
      "بے وفا",
      "بے وفا"
     ],
     [
      "دین",
      "مذہب"
     ],
     [
      "عزیز",
      "پیارا، قیمتی"
     ]
    ]
   }
  },
  {
   "en": "Without the broken Ghalib, which tasks of the world come to a stop? So why weep bitterly, why keep wailing 'alas, alas'? The closing verse mocks his own self-pity: the world will not halt for him, so the grand lamenting is wasted.",
   "hi": "ख़स्ता ग़ालिब के बग़ैर दुनिया के कौन-से काम रुक जाते हैं? तो ज़ार-ज़ार क्यों रोएँ, हाय-हाय क्या करें? आख़िरी शेर उनकी अपनी ख़ुद-तरसी का मज़ाक़ उड़ाता है: दुनिया उनके लिए नहीं रुकेगी, सो ये बड़ा मातम बेकार है।",
   "ur": "خستہ غالب کے بغیر دنیا کے کون سے کام رک جاتے ہیں؟ تو زار زار کیوں روئیں، ہائے ہائے کیا کریں؟ آخری شعر ان کی اپنی خود ترسی کا مذاق اڑاتا ہے: دنیا ان کے لیے نہیں رکے گی، سو یہ بڑا ماتم بے کار ہے۔",
   "words": {
    "en": [
     [
      "khasta",
      "broken, worn-out"
     ],
     [
      "zar zar",
      "bitterly, profusely (of weeping)"
     ]
    ],
    "hi": [
     [
      "ख़स्ता",
      "टूटा, बेहाल"
     ],
     [
      "ज़ार ज़ार",
      "फूट-फूट कर (रोना)"
     ]
    ],
    "ur": [
     [
      "خستہ",
      "ٹوٹا، بے حال"
     ],
     [
      "زار زار",
      "پھوٹ پھوٹ کر (رونا)"
     ]
    ]
   }
  }
 ],
 "223": [
  {
   "en": "The world is a children's playground before me; night and day a spectacle unfolds in front of me. Ghalib takes a lofty, half-divine detachment: the whole bustle of existence is child's play to a mind that has seen through it.",
   "hi": "दुनिया मेरे आगे बच्चों का खेल है; रात-दिन मेरे सामने एक तमाशा चलता रहता है। ग़ालिब एक बुलंद, क़रीब-क़रीब ख़ुदाई बेनियाज़ी अपनाते हैं: हस्ती की सारी चहल-पहल उस ज़हन के लिए बचकाना है जिसने उसकी हक़ीक़त जान ली।",
   "ur": "دنیا میرے آگے بچوں کا کھیل ہے؛ رات دن میرے سامنے ایک تماشا چلتا رہتا ہے۔ غالب ایک بلند، قریب قریب خدائی بے نیازی اپناتے ہیں: ہستی کی ساری چہل پہل اس ذہن کے لیے بچکانہ ہے جس نے اس کی حقیقت جان لی۔",
   "words": {
    "en": [
     [
      "bazicha-e-atfal",
      "a children's plaything or playground"
     ],
     [
      "shab-o-roz",
      "night and day"
     ]
    ],
    "hi": [
     [
      "बाज़ीचा-ए-अतफ़ाल",
      "बच्चों का खेल, खेल का मैदान"
     ],
     [
      "शब-ओ-रोज़",
      "रात-दिन"
     ]
    ],
    "ur": [
     [
      "بازیچۂ اطفال",
      "بچوں کا کھیل، کھیل کا میدان"
     ],
     [
      "شب و روز",
      "رات دن"
     ]
    ]
   }
  },
  {
   "en": "Solomon's throne is a mere game to me; the Messiah's miracle just a passing word before me. The grandest powers of kingship and prophecy are shrunk to trifles by a vision that measures everything against a greater reality.",
   "hi": "सुलैमान का तख़्त मेरे नज़दीक एक खेल है; मसीहा का मोजज़ा मेरे आगे बस एक बात है। बादशाहत और नुबूवत की सबसे बड़ी ताक़तें भी उस नज़र के सामने मामूली पड़ जाती हैं जो हर चीज़ को किसी बड़ी हक़ीक़त से तौलती है।",
   "ur": "سلیمان کا تخت میرے نزدیک ایک کھیل ہے؛ مسیحا کا معجزہ میرے آگے بس ایک بات ہے۔ بادشاہت اور نبوت کی سب سے بڑی طاقتیں بھی اس نظر کے سامنے معمولی پڑ جاتی ہیں جو ہر چیز کو کسی بڑی حقیقت سے تولتی ہے۔",
   "words": {
    "en": [
     [
      "aurang-e-sulaiman",
      "the throne of Solomon"
     ],
     [
      "ejaz-e-masiha",
      "the miracle of the Messiah (Jesus)"
     ]
    ],
    "hi": [
     [
      "औरंग-ए-सुलैमाँ",
      "सुलैमान का तख़्त"
     ],
     [
      "एजाज़-ए-मसीहा",
      "ईसा का मोजज़ा"
     ]
    ],
    "ur": [
     [
      "اورنگِ سلیماں",
      "سلیمان کا تخت"
     ],
     [
      "اعجازِ مسیحا",
      "عیسیٰ کا معجزہ"
     ]
    ]
   }
  },
  {
   "en": "The face of the world is to me nothing but a name; the existence of things, nothing but illusion before me. A near-Vedantic line: the visible world is mere appearance, a veil of names and fancies over the one reality.",
   "hi": "दुनिया की सूरत मुझे बस एक नाम भर मंज़ूर है; चीज़ों की हस्ती मेरे आगे महज़ वहम है। क़रीब-क़रीब वेदांती शेर: नज़र आने वाली दुनिया महज़ नुमूद है, नामों और वहमों का पर्दा जो एक ही हक़ीक़त पर पड़ा है।",
   "ur": "دنیا کی صورت مجھے بس ایک نام بھر منظور ہے؛ چیزوں کی ہستی میرے آگے محض وہم ہے۔ قریب قریب ویدانتی شعر: نظر آنے والی دنیا محض نمود ہے، ناموں اور وہموں کا پردہ جو ایک ہی حقیقت پر پڑا ہے۔",
   "words": {
    "en": [
     [
      "surat-e-alam",
      "the form or face of the world"
     ],
     [
      "hasti-e-ashiya",
      "the existence of things"
     ],
     [
      "vahm",
      "illusion, baseless fancy"
     ]
    ],
    "hi": [
     [
      "सूरत-ए-आलम",
      "दुनिया की शक्ल"
     ],
     [
      "हस्ती-ए-अशिया",
      "चीज़ों का वुजूद"
     ],
     [
      "वहम",
      "भ्रम, निराधार कल्पना"
     ]
    ],
    "ur": [
     [
      "صورتِ عالم",
      "دنیا کی شکل"
     ],
     [
      "ہستیِ اشیا",
      "چیزوں کا وجود"
     ],
     [
      "وہم",
      "بھرم، بے بنیاد خیال"
     ]
    ]
   }
  },
  {
   "en": "While I exist, the desert hides itself in dust for shame; the river grinds its brow in the dirt before me. Nature's vastness is humbled by the far greater turmoil and expanse of the poet's inner state.",
   "hi": "जब तक मैं हूँ, सहरा शर्म से गर्द में छुप जाता है; दरिया मेरे आगे अपनी पेशानी ख़ाक पर रगड़ता है। क़ुदरत की विशालता भी शायर की अंदरूनी बेचैनी और वुसअत के सामने झुक जाती है।",
   "ur": "جب تک میں ہوں، صحرا شرم سے گرد میں چھپ جاتا ہے؛ دریا میرے آگے اپنی پیشانی خاک پر رگڑتا ہے۔ قدرت کی وسعت بھی شاعر کی اندرونی بے چینی اور وسعت کے سامنے جھک جاتی ہے۔",
   "words": {
    "en": [
     [
      "sahra",
      "the desert"
     ],
     [
      "jabin",
      "the forehead, the brow"
     ],
     [
      "darya",
      "the river, the sea"
     ]
    ],
    "hi": [
     [
      "सहरा",
      "रेगिस्तान"
     ],
     [
      "जबीं",
      "माथा, पेशानी"
     ],
     [
      "दरिया",
      "नदी, समंदर"
     ]
    ],
    "ur": [
     [
      "صحرا",
      "ریگستان"
     ],
     [
      "جبیں",
      "ماتھا، پیشانی"
     ],
     [
      "دریا",
      "ندی، سمندر"
     ]
    ]
   }
  },
  {
   "en": "Don't ask what state I am in behind you; just look what colour you yourself turn before me. A sudden, intimate retort: his suffering in her absence is nothing beside how she falters, changes colour, when she faces him.",
   "hi": "ये मत पूछ कि तेरे पीछे मेरा क्या हाल है; बस ये देख कि मेरे सामने तेरा क्या रंग होता है। एक अचानक, बेतकल्लुफ़ पलटवार: उसकी ग़ैर-मौजूदगी में शायर की तकलीफ़ उस बात के आगे कुछ नहीं कि सामने आते ही उसका रंग उड़ जाता है।",
   "ur": "یہ مت پوچھ کہ تیرے پیچھے میرا کیا حال ہے؛ بس یہ دیکھ کہ میرے سامنے تیرا کیا رنگ ہوتا ہے۔ ایک اچانک، بے تکلف پلٹ وار: اس کی غیر موجودگی میں شاعر کی تکلیف اس بات کے آگے کچھ نہیں کہ سامنے آتے ہی اس کا رنگ اڑ جاتا ہے۔",
   "words": {
    "en": [
     [
      "rang",
      "colour; here, complexion / state"
     ]
    ],
    "hi": [
     [
      "रंग",
      "रंगत; यहाँ चेहरे का हाल"
     ]
    ],
    "ur": [
     [
      "رنگ",
      "رنگت؛ یہاں چہرے کا حال"
     ]
    ]
   }
  },
  {
   "en": "You rightly call me self-regarding and self-adorning — why shouldn't I be, when a mirror-faced idol sits before me? If his beloved is a mirror, then gazing at her is only gazing at himself; his vanity is her beauty reflected.",
   "hi": "तुम सच कहते हो कि मैं ख़ुद-बीन और ख़ुद-आरा हूँ — क्यों न हूँ, जब मेरे सामने आईने-से चेहरे वाला बुत बैठा हो? अगर महबूब आईना है, तो उसे देखना ख़ुद को ही देखना है; उनकी ख़ुदबीनी दरअसल महबूब के हुस्न का अक्स है।",
   "ur": "تم سچ کہتے ہو کہ میں خود بین اور خود آرا ہوں — کیوں نہ ہوں، جب میرے سامنے آئینے سے چہرے والا بت بیٹھا ہو؟ اگر محبوب آئینہ ہے، تو اسے دیکھنا خود کو ہی دیکھنا ہے؛ ان کی خودبینی دراصل محبوب کے حُسن کا عکس ہے۔",
   "words": {
    "en": [
     [
      "khud-bin",
      "self-regarding, vain"
     ],
     [
      "khud-ara",
      "self-adorning"
     ],
     [
      "but-e-aaina-sima",
      "an idol with a mirror-like face"
     ]
    ],
    "hi": [
     [
      "ख़ुद-बीन",
      "अपने को देखने वाला, घमंडी"
     ],
     [
      "ख़ुद-आरा",
      "अपने को सजाने वाला"
     ],
     [
      "बुत-ए-आइना-सीमा",
      "आईने जैसे चेहरे वाला बुत"
     ]
    ],
    "ur": [
     [
      "خود بین",
      "اپنے کو دیکھنے والا، مغرور"
     ],
     [
      "خود آرا",
      "اپنے کو سنوارنے والا"
     ],
     [
      "بتِ آئینہ سیما",
      "آئینے جیسے چہرے والا بت"
     ]
    ]
   }
  },
  {
   "en": "Then watch the flower-scattering of my speech — let someone just set a cup of wine before me. Give him wine and his words will bloom like scattered roses: he ties his poetic gift openly to the intoxication of the cup.",
   "hi": "फिर देखना मेरी गुफ़्तगू की गुल-अफ़्शानी — कोई ज़रा शराब का पैमाना मेरे आगे रख दे। उसे मय मिल जाए तो उसके अलफ़ाज़ बिखरे फूलों की तरह खिल उठें: वो अपने शायराना कमाल को खुलकर जाम के नशे से जोड़ देते हैं।",
   "ur": "پھر دیکھنا میری گفتگو کی گل افشانی — کوئی ذرا شراب کا پیمانہ میرے آگے رکھ دے۔ اسے مے مل جائے تو اس کے الفاظ بکھرے پھولوں کی طرح کھل اٹھیں: وہ اپنے شاعرانہ کمال کو کھل کر جام کے نشے سے جوڑ دیتے ہیں۔",
   "words": {
    "en": [
     [
      "gul-afshani-e-guftar",
      "the flower-scattering of speech"
     ],
     [
      "paimana-e-sahba",
      "a cup of wine"
     ]
    ],
    "hi": [
     [
      "गुल-अफ़्शानी-ए-गुफ़्तार",
      "बातों से फूल बरसाना"
     ],
     [
      "पैमाना-ए-सहबा",
      "शराब का प्याला"
     ]
    ],
    "ur": [
     [
      "گل افشانیِ گفتار",
      "باتوں سے پھول برسانا"
     ],
     [
      "پیمانۂ صہبا",
      "شراب کا پیالہ"
     ]
    ]
   }
  },
  {
   "en": "You'd take it for hatred, but I have passed beyond even envy — how can I say, don't speak her name before me? He can't bear to hear the beloved's name from another's mouth; it is not hatred but a jealousy so fierce it looks like loathing.",
   "hi": "तुम इसे नफ़रत समझोगे, पर मैं तो रश्क से भी आगे निकल चुका — मैं कैसे कहूँ कि मेरे सामने उसका नाम न लो? वो महबूब का नाम किसी और के मुँह से सुन नहीं सकते; ये नफ़रत नहीं, इतना सख़्त रश्क है जो नफ़रत-सा दिखता है।",
   "ur": "تم اسے نفرت سمجھو گے، پر میں تو رشک سے بھی آگے نکل چکا — میں کیسے کہوں کہ میرے سامنے اس کا نام نہ لو؟ وہ محبوب کا نام کسی اور کے منہ سے سن نہیں سکتے؛ یہ نفرت نہیں، اتنا سخت رشک ہے جو نفرت سا دکھتا ہے۔",
   "words": {
    "en": [
     [
      "nafrat",
      "hatred, loathing"
     ],
     [
      "rashk",
      "jealousy, envy"
     ]
    ],
    "hi": [
     [
      "नफ़रत",
      "घृणा, बैर"
     ],
     [
      "रश्क",
      "जलन, ईर्ष्या"
     ]
    ],
    "ur": [
     [
      "نفرت",
      "گھرنا، بیر"
     ],
     [
      "رشک",
      "جلن، حسد"
     ]
    ]
   }
  },
  {
   "en": "Faith holds me back while disbelief draws me on — the Kaaba is behind me, the church ahead of me. He is caught exactly between two pulls, torn between the mosque and the temple of love, unable to belong wholly to either.",
   "hi": "ईमान मुझे रोकता है और कुफ़्र मुझे खींचता है — का'बा मेरे पीछे है, कलीसा मेरे आगे। वो ठीक दो कशिशों के बीच फँसे हैं, मस्जिद और इश्क़ के बुतख़ाने के दरमियान बँटे, किसी एक के पूरी तरह न हो पाते।",
   "ur": "ایمان مجھے روکتا ہے اور کفر مجھے کھینچتا ہے — کعبہ میرے پیچھے ہے، کلیسا میرے آگے۔ وہ ٹھیک دو کششوں کے بیچ پھنسے ہیں، مسجد اور عشق کے بت خانے کے درمیان بٹے، کسی ایک کے پوری طرح نہ ہو پاتے۔",
   "words": {
    "en": [
     [
      "iman",
      "faith"
     ],
     [
      "kufr",
      "disbelief, infidelity"
     ],
     [
      "kalisa",
      "the church"
     ]
    ],
    "hi": [
     [
      "ईमाँ",
      "आस्था, विश्वास"
     ],
     [
      "कुफ़्र",
      "नास्तिकता, इनकार"
     ],
     [
      "कलीसा",
      "गिरजाघर"
     ]
    ],
    "ur": [
     [
      "ایماں",
      "عقیدہ، ایمان"
     ],
     [
      "کفر",
      "انکار، بے دینی"
     ],
     [
      "کلیسا",
      "گرجا"
     ]
    ]
   }
  },
  {
   "en": "I am a lover, yet deceiving the beloved is my trade — before me, Laila herself calls Majnun a fool. He is so cunning a lover that even the legendary mad-lover Majnun looks naive beside him; love and guile mix in him.",
   "hi": "मैं आशिक़ हूँ, पर माशूक़ को फ़रेब देना मेरा काम है — मेरे आगे ख़ुद लैला मजनूँ को बेवक़ूफ़ कहती है। वो इतने चालाक आशिक़ हैं कि दीवाना मजनूँ भी उनके सामने भोला लगता है; उनमें इश्क़ और चतुराई दोनों घुले हैं।",
   "ur": "میں عاشق ہوں، پر معشوق کو فریب دینا میرا کام ہے — میرے آگے خود لیلیٰ مجنوں کو بے وقوف کہتی ہے۔ وہ اتنے چالاک عاشق ہیں کہ دیوانہ مجنوں بھی ان کے سامنے بھولا لگتا ہے؛ ان میں عشق اور چالاکی دونوں گھلے ہیں۔",
   "words": {
    "en": [
     [
      "mashuq-farebi",
      "deceiving the beloved"
     ],
     [
      "Laila-Majnun",
      "the archetypal lovers of legend"
     ]
    ],
    "hi": [
     [
      "माशूक़-फ़रेबी",
      "महबूब को धोखा देना"
     ],
     [
      "लैला-मजनूँ",
      "रिवायत के आदर्श आशिक़"
     ]
    ],
    "ur": [
     [
      "معشوق فریبی",
      "محبوب کو دھوکا دینا"
     ],
     [
      "لیلیٰ مجنوں",
      "روایت کے مثالی عاشق"
     ]
    ]
   }
  },
  {
   "en": "One is glad at union, but doesn't simply die of it like this — before me came the longing for the night of separation. A perverse Ghalibian wish: even in union he hankers after the exquisite pain of separation, as if joy alone were not enough.",
   "hi": "वस्ल में ख़ुशी तो होती है, पर यूँ मर नहीं जाते — मेरे आगे तो शब-ए-हिज्राँ की तमन्ना आ खड़ी हुई। एक अजीब ग़ालिबाना ख़्वाहिश: वस्ल में भी वो जुदाई की नायाब तड़प को तरसते हैं, जैसे अकेली ख़ुशी काफ़ी ही न हो।",
   "ur": "وصل میں خوشی تو ہوتی ہے، پر یوں مر نہیں جاتے — میرے آگے تو شبِ ہجراں کی تمنا آ کھڑی ہوئی۔ ایک عجیب غالبانہ خواہش: وصل میں بھی وہ جدائی کی نایاب تڑپ کو ترستے ہیں، جیسے اکیلی خوشی کافی ہی نہ ہو۔",
   "words": {
    "en": [
     [
      "vasl",
      "union, meeting with the beloved"
     ],
     [
      "shab-e-hijran",
      "the night of separation"
     ]
    ],
    "hi": [
     [
      "वस्ल",
      "मिलन, महबूब से मुलाक़ात"
     ],
     [
      "शब-ए-हिज्राँ",
      "जुदाई की रात"
     ]
    ],
    "ur": [
     [
      "وصل",
      "ملن، محبوب سے ملاقات"
     ],
     [
      "شبِ ہجراں",
      "جدائی کی رات"
     ]
    ]
   }
  },
  {
   "en": "A whole sea of blood is surging — and I wish this were all; who knows what more is yet to come before me. His anguish is already an ocean of blood, yet he suspects the worst is still ahead: dread of a future even bleaker than the ruinous present.",
   "hi": "ख़ून का एक पूरा समंदर मौजें मार रहा है — काश यही सब हो; देखिए अभी और क्या-क्या मेरे सामने आना है। उनका दर्द पहले ही ख़ून का क़ुल्ज़ुम है, फिर भी उन्हें डर है कि बुरा अभी बाक़ी है: तबाह हाल पर भी उससे अँधेरे आने वाले कल का ख़ौफ़।",
   "ur": "خون کا ایک پورا سمندر موجیں مار رہا ہے — کاش یہی سب ہو؛ دیکھیے ابھی اور کیا کیا میرے سامنے آنا ہے۔ ان کا درد پہلے ہی خون کا قلزم ہے، پھر بھی انہیں ڈر ہے کہ برا ابھی باقی ہے: تباہ حال پر بھی اس سے اندھیرے آنے والے کل کا خوف۔",
   "words": {
    "en": [
     [
      "qulzum-e-khun",
      "a sea of blood"
     ],
     [
      "maujzan",
      "surging, billowing"
     ]
    ],
    "hi": [
     [
      "क़ुल्ज़ुम-ए-ख़ूँ",
      "ख़ून का समंदर"
     ],
     [
      "मौजज़न",
      "लहरें मारता, उमड़ता"
     ]
    ],
    "ur": [
     [
      "قلزمِ خوں",
      "خون کا سمندر"
     ],
     [
      "موجزن",
      "لہریں مارتا، امڈتا"
     ]
    ]
   }
  },
  {
   "en": "Though my hand has no strength to move, there is still life in my eyes — so leave the cup and the flask of wine before me a while longer. Broken and dying, he still wants to gaze at the wine even if he can no longer lift it: the eye drinks when the hand cannot.",
   "hi": "हाथ में हिलने की ताक़त नहीं, पर आँखों में अभी दम है — सो साग़र और मीना थोड़ी देर और मेरे आगे रहने दो। टूटे और मरते हुए भी वो शराब को देखते रहना चाहते हैं, चाहे उठा न सकें: जब हाथ नहीं पी सकता, तब आँख पीती है।",
   "ur": "ہاتھ میں ہلنے کی طاقت نہیں، پر آنکھوں میں ابھی دم ہے — سو ساغر اور مینا تھوڑی دیر اور میرے آگے رہنے دو۔ ٹوٹے اور مرتے ہوئے بھی وہ شراب کو دیکھتے رہنا چاہتے ہیں، چاہے اٹھا نہ سکیں: جب ہاتھ نہیں پی سکتا، تب آنکھ پیتی ہے۔",
   "words": {
    "en": [
     [
      "jumbish",
      "movement, stirring"
     ],
     [
      "saghar-o-mina",
      "the cup and the wine-flask"
     ]
    ],
    "hi": [
     [
      "जुम्बिश",
      "हरकत, हिलना"
     ],
     [
      "साग़र-ओ-मीना",
      "प्याला और सुराही"
     ]
    ],
    "ur": [
     [
      "جنبش",
      "حرکت، ہلنا"
     ],
     [
      "ساغر و مینا",
      "پیالہ اور صراحی"
     ]
    ]
   }
  },
  {
   "en": "He is my fellow in trade, in drink and in secrets — so why call Ghalib bad; call him good, before me. The maqta defends the poet in his own voice: Ghalib is my comrade in craft, wine and confidences, so speak well of him to my face.",
   "hi": "वो मेरा हम-पेशा, हम-मशरब और हमराज़ है — सो ग़ालिब को बुरा क्यों कहो, मेरे आगे तो अच्छा कहो। मक़्ता शायर की अपनी ज़बान में उनका दिफ़ा करता है: ग़ालिब फ़न, मय और राज़ का साथी है, सो मेरे सामने उसकी तारीफ़ ही करो।",
   "ur": "وہ میرا ہم پیشہ، ہم مشرب اور ہم راز ہے — سو غالب کو برا کیوں کہو، میرے آگے تو اچھا کہو۔ مقطع شاعر کی اپنی زبان میں ان کا دفاع کرتا ہے: غالب فن، مے اور راز کا ساتھی ہے، سو میرے سامنے اس کی تعریف ہی کرو۔",
   "words": {
    "en": [
     [
      "ham-pesha",
      "of the same profession"
     ],
     [
      "ham-mashrab",
      "of the same drink or disposition"
     ],
     [
      "hamraz",
      "a confidant, a keeper of secrets"
     ]
    ],
    "hi": [
     [
      "हम-पेशा",
      "एक ही पेशे वाला"
     ],
     [
      "हम-मशरब",
      "एक ही मशरब/मिज़ाज वाला"
     ],
     [
      "हमराज़",
      "राज़दार, भेद साझा करने वाला"
     ]
    ],
    "ur": [
     [
      "ہم پیشہ",
      "ایک ہی پیشے والا"
     ],
     [
      "ہم مشرب",
      "ایک ہی مشرب/مزاج والا"
     ],
     [
      "ہم راز",
      "رازدار، بھید بانٹنے والا"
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
 "225": [
  {
   "en": "When no one else proved so fit a target for wrath and fury as I, then what is wrong in saying that no one quite like me was ever born? He is uniquely deserving of (fate's or the beloved's) anger — so the proud boast 'none like me was created' turns out, ironically, to be true. The opening verse.",
   "hi": "जब क़हर-ओ-ग़ज़ब (ग़ुस्से) के लायक़ कोई हम-सा न निकला, तो फिर ये कहना ग़लत क्या है कि हम-सा कोई पैदा ही न हुआ? वो (तक़दीर या महबूब के) ग़ुस्से के इकलौते हक़दार हैं — सो ये फ़ख़्र कि ‘मुझ-सा कोई न जन्मा’ तंज़न सच ठहरता है। मतला।",
   "ur": "جب قہر و غضب (غصے) کے لائق کوئی ہم سا نہ نکلا، تو پھر یہ کہنا غلط کیا ہے کہ ہم سا کوئی پیدا ہی نہ ہوا؟ وہ (تقدیر یا محبوب کے) غصے کے اکلوتے حق دار ہیں — سو یہ فخر کہ ‘مجھ سا کوئی نہ جنما’ طنزاً سچ ٹھہرتا ہے۔ مطلع۔",
   "words": {
    "en": [
     [
      "dar-khur",
      "worthy of, fit for"
     ],
     [
      "qahr-o-ghazab",
      "wrath and fury"
     ]
    ],
    "hi": [
     [
      "दर-ख़ुर",
      "लायक़, योग्य"
     ],
     [
      "क़हर-ओ-ग़ज़ब",
      "क़हर और ग़ुस्सा"
     ]
    ],
    "ur": [
     [
      "در خور",
      "لائق، قابل"
     ],
     [
      "قہر و غضب",
      "قہر اور غصہ"
     ]
    ]
   }
  },
  {
   "en": "Even in worship I am so free-spirited and self-regarding that I would turn straight back from the Kaaba's door if it did not open for me. His pride survives even his devotion: he will not wait humbly at the threshold — if the door of the Kaaba isn't already open, he walks away.",
   "hi": "बंदगी में भी मैं इतना आज़ाद-मिज़ाज और ख़ुद-बीं हूँ कि अगर का'बे का दर न खुला तो उल्टे पाँव लौट आऊँ। इबादत में भी ग़ुरूर बरक़रार: आजिज़ी से दहलीज़ पर रुकना नहीं — का'बे का दरवाज़ा खुला न मिले तो मुड़ जाएँ।",
   "ur": "بندگی میں بھی میں اتنا آزاد مزاج اور خود بیں ہوں کہ اگر کعبے کا در نہ کھلا تو الٹے پاؤں لوٹ آؤں۔ عبادت میں بھی غرور برقرار: عاجزی سے دہلیز پر رکنا نہیں — کعبے کا دروازہ کھلا نہ ملے تو مڑ جائیں۔",
   "words": {
    "en": [
     [
      "bandagi",
      "worship, devotion"
     ],
     [
      "azada",
      "free-spirited, independent"
     ],
     [
      "khud-bin",
      "self-regarding, proud"
     ],
     [
      "va",
      "open"
     ]
    ],
    "hi": [
     [
      "बंदगी",
      "इबादत, भक्ति"
     ],
     [
      "आज़ादा",
      "आज़ाद-मिज़ाज, बेबाक"
     ],
     [
      "ख़ुद-बीं",
      "ख़ुद-पसंद, मग़रूर"
     ],
     [
      "वा",
      "खुला"
     ]
    ],
    "ur": [
     [
      "بندگی",
      "عبادت، بندگی"
     ],
     [
      "آزادہ",
      "آزاد مزاج، بے باک"
     ],
     [
      "خود بیں",
      "خود پسند، مغرور"
     ],
     [
      "وا",
      "کھلا"
     ]
    ]
   }
  },
  {
   "en": "Everyone accepts the claim of Your oneness; no mirror-browed idol ever stood face to face with You as an equal. The universal acceptance of God's unity rests on this: no rival 'idol', however radiant, ever appeared opposite Him as a second. A verse on divine oneness.",
   "hi": "तेरी यकताई (एकता) का दावा सबको मक़बूल है; कोई बुत-ए-आइना-सीमा (आईने-से माथे वाला सनम) तेरे रू-ब-रू (बराबर) न हुआ। ख़ुदा की वहदत सब मानते हैं, क्योंकि कोई रौशन सनम कभी उसके मुक़ाबिल दूसरा बनकर सामने न आया।",
   "ur": "تیری یکتائی (یگانگت) کا دعوی سب کو مقبول ہے؛ کوئی بتِ آئینہ سیما (آئینے سے ماتھے والا صنم) تیرے رو بہ رو (برابر) نہ ہوا۔ خدا کی وحدت سب مانتے ہیں، کیونکہ کوئی روشن صنم کبھی اس کے مقابل دوسرا بن کر سامنے نہ آیا۔",
   "words": {
    "en": [
     [
      "yaktai",
      "oneness, uniqueness"
     ],
     [
      "maqbul",
      "accepted, approved"
     ],
     [
      "but-e-aaina-sima",
      "an idol with a mirror-like brow"
     ]
    ],
    "hi": [
     [
      "यकताई",
      "एकता, अद्वितीयता"
     ],
     [
      "मक़्बूल",
      "क़बूल, स्वीकार"
     ],
     [
      "बुत-ए-आइना-सीमा",
      "आईने-से माथे वाला सनम"
     ]
    ],
    "ur": [
     [
      "یکتائی",
      "یگانگت، وحدانیت"
     ],
     [
      "مقبول",
      "قبول، تسلیم"
     ],
     [
      "بتِ آئینہ سیما",
      "آئینے سے ماتھے والا صنم"
     ]
    ]
   }
  },
  {
   "en": "It is no small pride to share a name with the eye of the lovely — so what is wrong with your sick one, even if he is never cured? A play on 'bimar': it means both the ailing lover and the beloved's languid, intoxicated eye. He is proud that his sickness bears the same name as her bewitching eye — so being incurably 'bimar' is an honour, not a defect.",
   "hi": "ख़ूबाँ (हसीनों) की चश्म (आँख) का हमनाम होना कम फ़ख़्र नहीं — सो तेरा बीमार बुरा क्या, अगर वो अच्छा न भी हो? ‘बीमार’ का दोहरा मा'नी: बीमार आशिक़ और महबूब की नशीली, बीमार (मदहोश) आँख। उन्हें नाज़ कि उनकी बीमारी का नाम उसकी आँख-सा है, सो ला-इलाज रहना ऐब नहीं, शरफ़ है।",
   "ur": "خوباں (حسینوں) کی چشم (آنکھ) کا ہم نام ہونا کم فخر نہیں — سو تیرا بیمار برا کیا، اگر وہ اچھا نہ بھی ہو؟ ‘بیمار’ کا دوہرا معنی: بیمار عاشق اور محبوب کی نشیلی، بیمار (مدہوش) آنکھ۔ انہیں ناز کہ ان کی بیماری کا نام اس کی آنکھ سا ہے، سو لاعلاج رہنا عیب نہیں، شرف ہے۔",
   "words": {
    "en": [
     [
      "nazish",
      "pride, boast"
     ],
     [
      "hamnami",
      "sharing a name"
     ],
     [
      "chashm-e-khuban",
      "the eye of the beautiful"
     ],
     [
      "bimar",
      "sick; also the languid/intoxicated eye"
     ]
    ],
    "hi": [
     [
      "नाज़िश",
      "फ़ख़्र, गर्व"
     ],
     [
      "हमनामी",
      "एक ही नाम का होना"
     ],
     [
      "चश्म-ए-ख़ूबाँ",
      "हसीनों की आँख"
     ],
     [
      "बीमार",
      "रोगी; नशीली/मदहोश आँख भी"
     ]
    ],
    "ur": [
     [
      "نازش",
      "فخر، ناز"
     ],
     [
      "ہم نامی",
      "ایک ہی نام کا ہونا"
     ],
     [
      "چشمِ خوباں",
      "حسینوں کی آنکھ"
     ],
     [
      "بیمار",
      "مریض؛ نشیلی/مدہوش آنکھ بھی"
     ]
    ]
   }
  },
  {
   "en": "That lament which never reached the lips is a scar left on the breast; that drop which never became a river is but food for the dust. A sigh left unuttered festers inward as a wound; a teardrop that never flowed on to the sea is wasted, swallowed by the earth. Two parallel images of the unfulfilled.",
   "hi": "वो नाला जो लब तक न पहुँचा, सीने का दाग़ है; वो क़तरा जो दरिया न बना, ख़ाक की ख़ुराक है। अनकही आह अंदर ही घाव बन जाती है; जो आँसू बहकर समंदर तक न गया, वो ज़ाया — मिट्टी में जज़्ब। अधूरेपन की दो तस्वीरें।",
   "ur": "وہ نالہ جو لب تک نہ پہنچا، سینے کا داغ ہے؛ وہ قطرہ جو دریا نہ بنا، خاک کی خوراک ہے۔ ان کہی آہ اندر ہی گھاؤ بن جاتی ہے؛ جو آنسو بہہ کر سمندر تک نہ گیا، وہ زیاں — مٹی میں جذب۔ ادھورے پن کی دو تصویریں۔",
   "words": {
    "en": [
     [
      "dagh",
      "a scar, a brand"
     ],
     [
      "nala",
      "a lament, a wail"
     ],
     [
      "rizq",
      "sustenance, food"
     ],
     [
      "qatra",
      "a drop"
     ]
    ],
    "hi": [
     [
      "दाग़",
      "घाव, निशान"
     ],
     [
      "नाला",
      "कराह, फ़रियाद"
     ],
     [
      "रिज़्क़",
      "ख़ुराक, रोज़ी"
     ],
     [
      "क़तरा",
      "बूँद"
     ]
    ],
    "ur": [
     [
      "داغ",
      "گھاؤ، نشان"
     ],
     [
      "نالہ",
      "کراہ، فریاد"
     ],
     [
      "رزق",
      "خوراک، روزی"
     ],
     [
      "قطرہ",
      "بوند"
     ]
    ]
   }
  },
  {
   "en": "The grief that goes by my name is one no one else was ever given; the mischief latent in my doings is one that never (fully) broke out. His sorrow is uniquely his own, and the upheaval his life was capable of stirring never actually erupted.",
   "hi": "जो दुख मेरे नाम का है, वो किसी और को न मिला; जो फ़ित्ना मेरे काम में है, वो (पूरी तरह) बरपा न हुआ। उनका ग़म सरासर उन्हीं का; और जो हंगामा उनकी ज़िंदगी में छुपा था, वो कभी फूटा ही नहीं।",
   "ur": "جو دکھ میرے نام کا ہے، وہ کسی اور کو نہ ملا؛ جو فتنہ میرے کام میں ہے، وہ (پوری طرح) برپا نہ ہوا۔ ان کا غم سراسر انہی کا؛ اور جو ہنگامہ ان کی زندگی میں چھپا تھا، وہ کبھی پھوٹا ہی نہیں۔",
   "words": {
    "en": [
     [
      "fitna",
      "mischief, turmoil, calamity"
     ],
     [
      "barpa",
      "stirred up, broken out"
     ]
    ],
    "hi": [
     [
      "फ़ित्ना",
      "फ़साद, हंगामा, आफ़त"
     ],
     [
      "बरपा",
      "खड़ा होना, फूट पड़ना"
     ]
    ],
    "ur": [
     [
      "فتنہ",
      "فساد، ہنگامہ، آفت"
     ],
     [
      "برپا",
      "کھڑا ہونا، پھوٹ پڑنا"
     ]
    ]
   }
  },
  {
   "en": "If pure blood does not drip from every root of hair at the very mention of love, then it was merely the tale of Hamza — not a true discourse of love. Real love-talk should make blood ooze from every pore; anything less is just a fanciful epic romance, not genuine passion.",
   "hi": "ज़िक्र-ए-इश्क़ के वक़्त अगर हर बाल की जड़ से ख़ूँ-नाब (ख़ालिस ख़ून) न टपके, तो वो हम्ज़ा का क़िस्सा हुआ — इश्क़ का चर्चा न हुआ। सच्ची इश्क़ की बात हर रोंगटे से लहू टपकाए; वरना वो महज़ दास्तान-ए-अमीर हम्ज़ा जैसी कहानी है, असल इश्क़ नहीं।",
   "ur": "ذکرِ عشق کے وقت اگر ہر بال کی جڑ سے خوں ناب (خالص خون) نہ ٹپکے، تو وہ حمزہ کا قصہ ہوا — عشق کا چرچا نہ ہوا۔ سچی عشق کی بات ہر رونگٹے سے لہو ٹپکائے؛ ورنہ وہ محض داستانِ امیر حمزہ جیسی کہانی ہے، اصل عشق نہیں۔",
   "words": {
    "en": [
     [
      "har-bun-e-mu",
      "every root of hair, every pore"
     ],
     [
      "khun-naab",
      "pure, clear blood"
     ],
     [
      "qissa-e-hamza",
      "the epic romance of Amir Hamza (here: mere fiction)"
     ]
    ],
    "hi": [
     [
      "हर-बुन-ए-मू",
      "हर बाल की जड़, हर रोंगटा"
     ],
     [
      "ख़ूँ-नाब",
      "ख़ालिस, साफ़ ख़ून"
     ],
     [
      "हम्ज़ा का क़िस्सा",
      "दास्तान-ए-अमीर हम्ज़ा (यानी महज़ अफ़साना)"
     ]
    ],
    "ur": [
     [
      "ہر بنِ مو",
      "ہر بال کی جڑ، ہر رونگٹا"
     ],
     [
      "خوں ناب",
      "خالص، صاف خون"
     ],
     [
      "حمزہ کا قصہ",
      "داستانِ امیر حمزہ (یعنی محض افسانہ)"
     ]
    ]
   }
  },
  {
   "en": "If the Tigris is not seen in a single drop, and the whole in the part, then it is children's play — not the truly discerning eye. The perceptive eye should behold the river within the drop, the entirety within the fragment; failing that, perception is mere child's games.",
   "hi": "अगर क़तरे में दजला (दरिया) न दिखे, और जुज़्व (हिस्से) में कुल (सब), तो वो बच्चों का खेल हुआ — दीदा-ए-बीना (देखने वाली आँख) न हुई। बसीरत वाली आँख बूँद में दरिया और हिस्से में पूरा देख लेती है; वरना ये महज़ बच्चों का खेल है, असल नज़र नहीं।",
   "ur": "اگر قطرے میں دجلہ (دریا) نہ دکھے، اور جزو (حصے) میں کل (سب)، تو وہ بچوں کا کھیل ہوا — دیدۂ بینا (دیکھنے والی آنکھ) نہ ہوئی۔ بصیرت والی آنکھ بوند میں دریا اور حصے میں پورا دیکھ لیتی ہے؛ ورنہ یہ محض بچوں کا کھیل ہے، اصل نظر نہیں۔",
   "words": {
    "en": [
     [
      "dajla",
      "the river Tigris"
     ],
     [
      "juzv",
      "a part, a fragment"
     ],
     [
      "kull",
      "the whole, all"
     ],
     [
      "dida-e-bina",
      "the discerning, seeing eye"
     ]
    ],
    "hi": [
     [
      "दजला",
      "दरिया-ए-दजला (टाइग्रिस)"
     ],
     [
      "जुज़्व",
      "हिस्सा, अंश"
     ],
     [
      "कुल",
      "समस्त, पूरा"
     ],
     [
      "दीदा-ए-बीना",
      "देखने/समझने वाली आँख"
     ]
    ],
    "ur": [
     [
      "دجلہ",
      "دریائے دجلہ (ٹائیگرس)"
     ],
     [
      "جزو",
      "حصہ، جز"
     ],
     [
      "کل",
      "سب، پورا"
     ],
     [
      "دیدۂ بینا",
      "دیکھنے/سمجھنے والی آنکھ"
     ]
    ]
   }
  },
  {
   "en": "The news was hot that Ghalib would be torn to shreds — I too went along to watch, but there turned out to be no spectacle. The famous close: rumour had it he would be publicly destroyed; he went, as a spectator, to see his own undoing — and nothing happened. He splits himself, with wry detachment, into show and onlooker.",
   "hi": "ख़बर गर्म थी कि ग़ालिब के पुर्ज़े उड़ेंगे (सरेआम तबाही होगी); देखने हम भी गए थे, पर तमाशा न हुआ। मशहूर मक़ता: अफ़वाह थी कि उसकी रुस्वाई/तबाही होगी; वो ख़ुद तमाशाई बनकर देखने गए — और कुछ न हुआ। ख़ुद को तमाशे और तमाशाई में बाँटता तंज़िया अलगाव।",
   "ur": "خبر گرم تھی کہ غالب کے پرزے اڑیں گے (سرِ عام تباہی ہوگی)؛ دیکھنے ہم بھی گئے تھے، پر تماشا نہ ہوا۔ مشہور مقطع: افواہ تھی کہ اس کی رسوائی/تباہی ہوگی؛ وہ خود تماشائی بن کر دیکھنے گئے — اور کچھ نہ ہوا۔ خود کو تماشے اور تماشائی میں بانٹتا طنزیہ الگاؤ۔",
   "words": {
    "en": [
     [
      "khabar garm",
      "hot/fresh news"
     ],
     [
      "purze udna",
      "to be torn to pieces"
     ],
     [
      "tamasha",
      "a spectacle, a show"
     ]
    ],
    "hi": [
     [
      "ख़बर गर्म",
      "ताज़ा/गरम ख़बर"
     ],
     [
      "पुर्ज़े उड़ना",
      "टुकड़े-टुकड़े होना, तबाही"
     ],
     [
      "तमाशा",
      "नज़ारा, खेल"
     ]
    ],
    "ur": [
     [
      "خبر گرم",
      "تازہ/گرم خبر"
     ],
     [
      "پرزے اڑنا",
      "ٹکڑے ٹکڑے ہونا، تباہی"
     ],
     [
      "تماشا",
      "نظارہ، کھیل"
     ]
    ]
   }
  }
 ],
 "226": [
  {
   "en": "You tell me to give up suffering your cruelty — but how am I to give it up? You say, 'show me your face' — but with what face am I to show myself? Caught between her command to stop loving and her demand that he appear, he has neither the power to quit nor a face fit to be seen. The opening verse.",
   "hi": "जौर (सितम) से बाज़ आ जाऊँ — पर बाज़ आऊँ भी तो कैसे? तुम कहती हो मुँह दिखाओ — पर इस (बेहाल) सूरत के साथ मुँह दिखाऊँ क्या? न इश्क़ छोड़ने का बस, न ऐसी हालत में सामने आने का हौसला। मतला।",
   "ur": "جور (ستم) سے باز آ جاؤں — پر باز آؤں بھی تو کیسے؟ تم کہتی ہو منہ دکھاؤ — پر اس (بے حال) صورت کے ساتھ منہ دکھاؤں کیا؟ نہ عشق چھوڑنے کا بس، نہ ایسی حالت میں سامنے آنے کا حوصلہ۔ مطلع۔",
   "words": {
    "en": [
     [
      "jaur",
      "cruelty, tyranny"
     ],
     [
      "baz aana",
      "to desist, to give up"
     ]
    ],
    "hi": [
     [
      "जौर",
      "सितम, ज़ुल्म"
     ],
     [
      "बाज़ आना",
      "रुक जाना, छोड़ देना"
     ]
    ],
    "ur": [
     [
      "جور",
      "ستم، ظلم"
     ],
     [
      "باز آنا",
      "رک جانا، چھوڑ دینا"
     ]
    ]
   }
  },
  {
   "en": "Night and day the seven heavens keep turning; something or other is bound to come of it — so why be anxious? The cosmos revolves ceaselessly and some outcome will surely emerge; there is no use in panic. A note of fatalistic calm.",
   "hi": "रात-दिन सातों आसमान गर्दिश में हैं; कुछ न कुछ तो हो ही रहेगा — घबराएँ क्यों? कायनात लगातार घूम रही है, कोई न कोई नतीजा निकलेगा ही; सो परेशान होने से क्या फ़ायदा। एक तक़दीर-पसंद सुकून।",
   "ur": "رات دن ساتوں آسمان گردش میں ہیں؛ کچھ نہ کچھ تو ہو ہی رہے گا — گھبرائیں کیوں؟ کائنات مسلسل گھوم رہی ہے، کوئی نہ کوئی نتیجہ نکلے گا ہی؛ سو پریشان ہونے سے کیا فائدہ۔ ایک تقدیر پسند سکون۔",
   "words": {
    "en": [
     [
      "gardish",
      "revolving, turning (of the heavens/fate)"
     ],
     [
      "sat asman",
      "the seven heavens"
     ]
    ],
    "hi": [
     [
      "गर्दिश",
      "घूमना, चक्कर (आसमान/क़िस्मत का)"
     ],
     [
      "सात आसमाँ",
      "सातों आसमान"
     ]
    ],
    "ur": [
     [
      "گردش",
      "گھومنا، چکر (آسمان/قسمت کا)"
     ],
     [
      "سات آسماں",
      "ساتوں آسمان"
     ]
    ]
   }
  },
  {
   "en": "If there were even animosity, I would read it as attachment; but when there is nothing at all, what is there even to deceive myself about? Her enmity would at least be a connection he could mistake for love — but her utter blankness leaves him not even that false comfort.",
   "hi": "अगर (उसकी ओर से) कोई लाग (बैर) भी होती, तो मैं उसे लगाव समझ लेता; पर जब कुछ भी नहीं, तो धोखा भी किस बात का खाऊँ? उसकी दुश्मनी भी एक रिश्ता होती जिसे वो मोहब्बत समझ लेता; पर सरासर बे-तवज्जोही में तो ख़ुद को बहलाने को भी कुछ नहीं।",
   "ur": "اگر (اس کی اور سے) کوئی لاگ (بیر) بھی ہوتی، تو میں اسے لگاؤ سمجھ لیتا؛ پر جب کچھ بھی نہیں، تو دھوکا بھی کس بات کا کھاؤں؟ اس کی دشمنی بھی ایک رشتہ ہوتی جسے وہ محبت سمجھ لیتا؛ پر سراسر بے توجہی میں تو خود کو بہلانے کو بھی کچھ نہیں۔",
   "words": {
    "en": [
     [
      "laag",
      "animosity, a grudge"
     ],
     [
      "lagav",
      "attachment, affection"
     ]
    ],
    "hi": [
     [
      "लाग",
      "बैर, अदावत"
     ],
     [
      "लगाव",
      "चाहत, जुड़ाव"
     ]
    ],
    "ur": [
     [
      "لاگ",
      "بیر، عداوت"
     ],
     [
      "لگاؤ",
      "چاہت، جڑاؤ"
     ]
    ]
   }
  },
  {
   "en": "Why did I set off walking right alongside the messenger? O Lord, am I now to deliver my own letter myself? His foolish eagerness made him trail the letter-carrier, so that he seems to be delivering his own love-letter — defeating its whole purpose.",
   "hi": "मैं नामा-बर (क़ासिद) के साथ-साथ क्यों हो लिया? या रब, अब क्या अपना ख़त मैं ख़ुद ही पहुँचाऊँ? बेसब्री में क़ासिद के पीछे चल पड़े, अब लगता है जैसे अपना ख़त ख़ुद पहुँचाने जा रहे हों — सारा मक़सद ही ख़राब।",
   "ur": "میں نامہ بر (قاصد) کے ساتھ ساتھ کیوں ہو لیا؟ یا رب، اب کیا اپنا خط میں خود ہی پہنچاؤں؟ بے صبری میں قاصد کے پیچھے چل پڑے، اب لگتا ہے جیسے اپنا خط خود پہنچانے جا رہے ہوں — سارا مقصد ہی خراب۔",
   "words": {
    "en": [
     [
      "nama-bar",
      "a letter-carrier, a messenger"
     ],
     [
      "khat",
      "a letter"
     ]
    ],
    "hi": [
     [
      "नामा-बर",
      "क़ासिद, संदेशवाहक"
     ],
     [
      "ख़त",
      "पत्र"
     ]
    ],
    "ur": [
     [
      "نامہ بر",
      "قاصد، پیغام بر"
     ],
     [
      "خط",
      "خط، چٹھی"
     ]
    ]
   }
  },
  {
   "en": "Even if the wave of blood sweeps clean over my head, why should I ever rise and leave the beloved's threshold? Though a flood of blood — death itself — pass over him, he will not quit her doorstep. Devotion held to the very end.",
   "hi": "ख़ून की मौज सर से गुज़र भी जाए तो क्या — मैं यार के आस्ताँ (दहलीज़) से उठ क्यों जाऊँ? लहू का सैलाब (यानी मौत) सर के ऊपर से गुज़रे तब भी वो महबूब की दहलीज़ नहीं छोड़ेंगे। आख़िरी दम तक वफ़ा।",
   "ur": "خون کی موج سر سے گزر بھی جائے تو کیا — میں یار کے آستاں (دہلیز) سے اٹھ کیوں جاؤں؟ لہو کا سیلاب (یعنی موت) سر کے اوپر سے گزرے تب بھی وہ محبوب کی دہلیز نہیں چھوڑیں گے۔ آخری دم تک وفا۔",
   "words": {
    "en": [
     [
      "mauj-e-khun",
      "a wave/flood of blood"
     ],
     [
      "astan-e-yar",
      "the beloved's threshold"
     ]
    ],
    "hi": [
     [
      "मौज-ए-ख़ूँ",
      "ख़ून की लहर/सैलाब"
     ],
     [
      "आस्तान-ए-यार",
      "महबूब की दहलीज़"
     ]
    ],
    "ur": [
     [
      "موجِ خوں",
      "خون کی لہر/سیلاب"
     ],
     [
      "آستانِ یار",
      "محبوب کی دہلیز"
     ]
    ]
   }
  },
  {
   "en": "All my life I watched the road, awaiting death; now that I have died — let's see what else there is left to show. He spent a lifetime longing for death; now, dead at last, he wonders, with grim irony, what he still has to display.",
   "hi": "उम्र भर मरने की राह तकता रहा; अब मर गया — तो देखिए अब और दिखाने को क्या है। ज़िंदगी भर मौत का इंतज़ार किया; अब मौत आ गई, तो तंज़ के साथ सोचते हैं कि और दिखाने को बचा ही क्या।",
   "ur": "عمر بھر مرنے کی راہ تکتا رہا؛ اب مر گیا — تو دیکھیے اب اور دکھانے کو کیا ہے۔ زندگی بھر موت کا انتظار کیا؛ اب موت آ گئی، تو طنز کے ساتھ سوچتے ہیں کہ اور دکھانے کو بچا ہی کیا۔",
   "words": {
    "en": [
     [
      "marne ki rah dekhna",
      "to watch the road for (await) death"
     ]
    ],
    "hi": [
     [
      "मरने की राह देखना",
      "मौत का इंतज़ार करना"
     ]
    ],
    "ur": [
     [
      "مرنے کی راہ دیکھنا",
      "موت کا انتظار کرنا"
     ]
    ]
   }
  },
  {
   "en": "She asks, 'Who is this Ghalib?' — somebody tell me, what am I to tell her? The celebrated closing verse: the beloved, feigning not to know him, asks who Ghalib is — and he stands at a loss, unsure how to explain, or define, his own self.",
   "hi": "वो पूछती हैं कि ‘ग़ालिब कौन है?’ — कोई बताओ तो, कि मैं क्या बताऊँ? मशहूर मक़ता: महबूब (अनजान बनकर) पूछता है ग़ालिब कौन है, और वो हैरान — ख़ुद को बयान करे तो कैसे, ख़ुद की ता'रीफ़ करे तो क्या।",
   "ur": "وہ پوچھتی ہیں کہ ‘غالب کون ہے؟’ — کوئی بتاؤ تو، کہ میں کیا بتاؤں؟ مشہور مقطع: محبوب (انجان بن کر) پوچھتا ہے غالب کون ہے، اور وہ حیران — خود کو بیان کرے تو کیسے، خود کی تعریف کرے تو کیا۔",
   "words": {
    "en": [
     [
      "poochhna",
      "to ask"
     ],
     [
      "batlana",
      "to tell, to explain"
     ]
    ],
    "hi": [
     [
      "पूछना",
      "पूछना"
     ],
     [
      "बतलाना",
      "बताना, समझाना"
     ]
    ],
    "ur": [
     [
      "پوچھنا",
      "پوچھنا"
     ],
     [
      "بتلانا",
      "بتانا، سمجھانا"
     ]
    ]
   }
  }
 ],
 "227": [
  {
   "en": "Having given away one's heart, why then be a singer of laments? When the heart itself is no longer in the breast, why should there even be a tongue in the mouth? Once he has surrendered the heart, complaint is pointless — a heartless lover should have no voice to wail with either.",
   "hi": "किसी को दिल देकर फिर कोई फ़ुग़ाँ का नग़्मा-गर क्यों बने? जब दिल ही सीने में न रहा, तो मुँह में ज़बान क्यों हो? जब दिल सौंप ही दिया तो शिकवा बेकार — बे-दिल आशिक़ के पास रोने को आवाज़ भी क्यों हो।",
   "ur": "کسی کو دل دے کر پھر کوئی فغاں کا نغمہ گر کیوں بنے؟ جب دل ہی سینے میں نہ رہا، تو منہ میں زبان کیوں ہو؟ جب دل سونپ ہی دیا تو شکوہ بے کار — بے دل عاشق کے پاس رونے کو آواز بھی کیوں ہو۔",
   "words": {
    "en": [
     [
      "nava-sanj-e-fughan",
      "a singer or maker of laments"
     ],
     [
      "zaban",
      "the tongue"
     ]
    ],
    "hi": [
     [
      "नवा-संज-ए-फ़ुग़ाँ",
      "फ़ुग़ाँ/फ़रियाद का गाने वाला"
     ],
     [
      "ज़बाँ",
      "जीभ, ज़बान"
     ]
    ],
    "ur": [
     [
      "نوا سنجِ فغاں",
      "فغاں/فریاد کا گانے والا"
     ],
     [
      "زباں",
      "زبان"
     ]
    ]
   }
  },
  {
   "en": "She will not give up her ways, so why should I give up my own manner? Why, cheapening myself, should I ask her why she is cross with me? Dignified pride: he refuses to demean himself by begging to know the cause of her displeasure.",
   "hi": "वो अपनी आदत न छोड़ेगी, हम अपनी वज़्अ क्यों छोड़ें? सुबुक-सर बनकर क्या पूछें कि हमसे क्यों ख़फ़ा हो? ख़ुद्दारी भरा ग़ुरूर: वो अपने आप को गिराकर उसकी नाराज़ी की वजह पूछने को तैयार नहीं।",
   "ur": "وہ اپنی عادت نہ چھوڑے گی، ہم اپنی وضع کیوں چھوڑیں؟ سبک سر بن کر کیا پوچھیں کہ ہم سے کیوں خفا ہو؟ خودداری بھرا غرور: وہ اپنے آپ کو گرا کر اس کی ناراضی کی وجہ پوچھنے کو تیار نہیں۔",
   "words": {
    "en": [
     [
      "khu",
      "habit, nature"
     ],
     [
      "vaza",
      "manner, bearing"
     ],
     [
      "subuk-sar",
      "undignified, light-headed"
     ],
     [
      "sar-giran",
      "displeased, cross"
     ]
    ],
    "hi": [
     [
      "ख़ू",
      "आदत, स्वभाव"
     ],
     [
      "वज़्अ",
      "ढंग, तौर"
     ],
     [
      "सुबुक-सर",
      "हल्का, बे-वक़ार"
     ],
     [
      "सरगिराँ",
      "ख़फ़ा, नाराज़"
     ]
    ],
    "ur": [
     [
      "خو",
      "عادت، فطرت"
     ],
     [
      "وضع",
      "ڈھنگ، طور"
     ],
     [
      "سبک سر",
      "ہلکا، بے وقار"
     ],
     [
      "سرگراں",
      "خفا، ناراض"
     ]
    ]
   }
  },
  {
   "en": "My sympathiser disgraced me — may this love catch fire! Why should one who cannot bear the weight of grief be my confidant? The friend who could not keep the secret exposed him; a true confidant must be able to withstand the grief.",
   "hi": "ग़म-ख़्वार ने मुझे रुस्वा कर दिया — इस मोहब्बत को आग लगे! जो ग़म की ताब न ला सके, वो मेरा राज़-दाँ क्यों हो? जिस दोस्त ने राज़ न सँभाला उसने उन्हें रुस्वा किया; राज़-दाँ वही जो ग़म का बोझ उठा सके।",
   "ur": "غم خوار نے مجھے رسوا کر دیا — اس محبت کو آگ لگے! جو غم کی تاب نہ لا سکے، وہ میرا راز داں کیوں ہو؟ جس دوست نے راز نہ سنبھالا اس نے انہیں رسوا کیا؛ راز داں وہی جو غم کا بوجھ اٹھا سکے۔",
   "words": {
    "en": [
     [
      "gham-khwar",
      "a sympathiser, a consoler"
     ],
     [
      "rusva",
      "disgraced"
     ],
     [
      "tab",
      "endurance, capacity to bear"
     ],
     [
      "raz-dan",
      "a confidant"
     ]
    ],
    "hi": [
     [
      "ग़म-ख़्वार",
      "हमदर्द, ग़म बाँटने वाला"
     ],
     [
      "रुस्वा",
      "बदनाम"
     ],
     [
      "ताब",
      "सहने की ताक़त"
     ],
     [
      "राज़-दाँ",
      "राज़दार"
     ]
    ],
    "ur": [
     [
      "غم خوار",
      "ہمدرد، غم بانٹنے والا"
     ],
     [
      "رسوا",
      "بدنام"
     ],
     [
      "تاب",
      "سہنے کی طاقت"
     ],
     [
      "راز داں",
      "رازدار"
     ]
    ]
   }
  },
  {
   "en": "What faithfulness, what love, when it has come down to beating my head on stone? Then, O stone-heart, why must it be your threshold-stone alone? If love means only dashing his head, any stone would serve — so why worship her doorstep in particular? Bitter.",
   "hi": "कैसी वफ़ा, कहाँ का इश्क़, जब बात सर फोड़ने तक आ पहुँची? तो फिर ऐ संग-दिल, तेरा ही संग-ए-आस्ताँ क्यों हो? अगर इश्क़ का मतलब सिर्फ़ सर पटकना है, तो कोई भी पत्थर काफ़ी — तेरी ही दहलीज़ क्यों पूजें। तल्ख़।",
   "ur": "کیسی وفا، کہاں کا عشق، جب بات سر پھوڑنے تک آ پہنچی؟ تو پھر اے سنگ دل، تیرا ہی سنگِ آستاں کیوں ہو؟ اگر عشق کا مطلب صرف سر پٹکنا ہے، تو کوئی بھی پتھر کافی — تیری ہی دہلیز کیوں پوجیں۔ تلخ۔",
   "words": {
    "en": [
     [
      "sang-dil",
      "stone-hearted"
     ],
     [
      "sang-e-astan",
      "the threshold-stone"
     ]
    ],
    "hi": [
     [
      "संग-दिल",
      "पत्थर-दिल"
     ],
     [
      "संग-ए-आस्ताँ",
      "दहलीज़ का पत्थर"
     ]
    ],
    "ur": [
     [
      "سنگ دل",
      "پتھر دل"
     ],
     [
      "سنگِ آستاں",
      "دہلیز کا پتھر"
     ]
    ]
   }
  },
  {
   "en": "In the cage, do not fear to tell me the news of the garden, my friend — why should the nest the lightning struck yesterday be mine? He pretends the ruined nest surely wasn't his, bracing himself even as he asks for the garden's news. A caged bird's forced bravado.",
   "hi": "क़फ़स में मुझसे चमन की रूदाद कहते डरो मत, हमदम — कल जिस पर बिजली गिरी, वो मेरा आशियाँ क्यों हो? वो दिखावे को कहते हैं कि उजड़ा घोंसला भला मेरा थोड़ी होगा, पर चमन की ख़बर माँगते हुए दिल कड़ा कर रहे हैं। पिंजरे के पंछी की ज़बरन दिलेरी।",
   "ur": "قفس میں مجھ سے چمن کی روداد کہتے ڈرو مت، ہمدم — کل جس پر بجلی گری، وہ میرا آشیاں کیوں ہو؟ وہ دکھاوے کو کہتے ہیں کہ اجڑا گھونسلا بھلا میرا تھوڑی ہوگا، پر چمن کی خبر مانگتے ہوئے دل کڑا کر رہے ہیں۔ پنجرے کے پنچھی کی زبردستی دلیری۔",
   "words": {
    "en": [
     [
      "qafas",
      "a cage"
     ],
     [
      "rudad-e-chaman",
      "the news/tale of the garden"
     ],
     [
      "ashiyan",
      "a nest"
     ]
    ],
    "hi": [
     [
      "क़फ़स",
      "पिंजरा"
     ],
     [
      "रूदाद-ए-चमन",
      "चमन का हाल, ख़बर"
     ],
     [
      "आशियाँ",
      "घोंसला"
     ]
    ],
    "ur": [
     [
      "قفس",
      "پنجرا"
     ],
     [
      "رودادِ چمن",
      "چمن کا حال، خبر"
     ],
     [
      "آشیاں",
      "گھونسلا"
     ]
    ]
   }
  },
  {
   "en": "You can say that you are not in my heart — but tell me this: when it is you and only you within my heart, why are you hidden from my eyes? She denies dwelling in his heart; yet if she fills it entirely, why can he not see her? A lover's paradox.",
   "hi": "तुम कह सकते हो कि हम दिल में नहीं — पर ये बताओ कि जब दिल में तुम्हीं तुम हो तो आँखों से ओझल क्यों हो? वो दिल में होने से इनकार करती हैं; पर अगर वही दिल में बसी हैं तो नज़र क्यों नहीं आतीं? आशिक़ की एक पहेली।",
   "ur": "تم کہہ سکتے ہو کہ ہم دل میں نہیں — پر یہ بتاؤ کہ جب دل میں تمہی تم ہو تو آنکھوں سے اوجھل کیوں ہو؟ وہ دل میں ہونے سے انکار کرتی ہیں؛ پر اگر وہی دل میں بسی ہیں تو نظر کیوں نہیں آتیں؟ عاشق کی ایک پہیلی۔",
   "words": {
    "en": [
     [
      "nihan",
      "hidden, concealed"
     ]
    ],
    "hi": [
     [
      "निहाँ",
      "छुपा, ओझल"
     ]
    ],
    "ur": [
     [
      "نہاں",
      "چھپا، اوجھل"
     ]
    ]
   }
  },
  {
   "en": "The complaint against my heart's attraction is unjust — look whose fault it really is: if you did not keep pulling away, why would there be this tug-of-war between us? He blames her withdrawal, not his heart's pull, for the strain between them.",
   "hi": "दिल की कशिश का शिकवा ग़लत है — देखो, जुर्म किसका है: अगर तुम अपने आप को न खींचो, तो दरमियान ये कशाकश क्यों हो? वो इस तनाव का इल्ज़ाम अपने दिल की कशिश पर नहीं, महबूब के पीछे हटने पर रखते हैं।",
   "ur": "دل کی کشش کا شکوہ غلط ہے — دیکھو، جرم کس کا ہے: اگر تم اپنے آپ کو نہ کھینچو، تو درمیان یہ کشاکش کیوں ہو؟ وہ اس تناؤ کا الزام اپنے دل کی کشش پر نہیں، محبوب کے پیچھے ہٹنے پر رکھتے ہیں۔",
   "words": {
    "en": [
     [
      "jazb-e-dil",
      "the heart's attraction, pull"
     ],
     [
      "shikva",
      "a complaint"
     ],
     [
      "kashakash",
      "a tug-of-war, struggle"
     ]
    ],
    "hi": [
     [
      "जज़्ब-ए-दिल",
      "दिल की कशिश"
     ],
     [
      "शिकवा",
      "शिकायत"
     ],
     [
      "कशाकश",
      "खींचातानी, तनाव"
     ]
    ],
    "ur": [
     [
      "جذبِ دل",
      "دل کی کشش"
     ],
     [
      "شکوہ",
      "شکایت"
     ],
     [
      "کشاکش",
      "کھینچا تانی، تناؤ"
     ]
    ]
   }
  },
  {
   "en": "Is this mischief not enough to lay a man's home waste? The one whose friend you have become — why would he need the heavens as an enemy? Her 'friendship' is ruin enough: a man you befriend requires no other foe, not even hostile fate. A famous, biting verse.",
   "hi": "ये फ़ित्ना आदमी की ख़ाना-वीरानी को क्या कम है? जिसके तुम दोस्त हुए, उसका आसमाँ दुश्मन क्यों हो? तुम्हारी ‘दोस्ती’ ही बर्बादी के लिए काफ़ी है; जिसे तुम दोस्त बना लो उसे फिर किसी दुश्मन की, यहाँ तक कि आसमान की, ज़रूरत नहीं। एक मशहूर, तीखा शेर।",
   "ur": "یہ فتنہ آدمی کی خانہ ویرانی کو کیا کم ہے؟ جس کے تم دوست ہوئے، اس کا آسماں دشمن کیوں ہو؟ تمہاری ‘دوستی’ ہی بربادی کے لیے کافی ہے؛ جسے تم دوست بنا لو اسے پھر کسی دشمن کی، یہاں تک کہ آسمان کی، ضرورت نہیں۔ ایک مشہور، تیکھا شعر۔",
   "words": {
    "en": [
     [
      "fitna",
      "mischief, calamity"
     ],
     [
      "khana-virani",
      "the ruin of one's home"
     ],
     [
      "asman",
      "the sky; fate as adversary"
     ]
    ],
    "hi": [
     [
      "फ़ित्ना",
      "फ़साद, आफ़त"
     ],
     [
      "ख़ाना-वीरानी",
      "घर का उजड़ना"
     ],
     [
      "आसमाँ",
      "आसमान; तक़दीर (दुश्मन के तौर पर)"
     ]
    ],
    "ur": [
     [
      "فتنہ",
      "فساد، آفت"
     ],
     [
      "خانہ ویرانی",
      "گھر کا اجڑنا"
     ],
     [
      "آسماں",
      "آسمان؛ تقدیر (دشمن کے طور پر)"
     ]
    ]
   }
  },
  {
   "en": "If this is 'testing,' then what do they call tormenting? When you have already gone over to my rival, why put me to the test? Her so-called test is sheer cruelty; having chosen the rival, there is nothing left in him to examine.",
   "hi": "अगर इसी को आज़माना कहते हैं, तो सताना किसे कहते हैं? जब तुम अदू के हो लिए, तो मेरा इम्तिहाँ क्यों हो? उसका कथित इम्तिहान महज़ सितम है; रक़ीब को चुन लेने के बाद उन्हें परखने को बचा ही क्या है।",
   "ur": "اگر اسی کو آزمانا کہتے ہیں، تو ستانا کسے کہتے ہیں؟ جب تم عدو کے ہو لیے، تو میرا امتحاں کیوں ہو؟ اس کا نام نہاد امتحان محض ستم ہے؛ رقیب کو چن لینے کے بعد انہیں پرکھنے کو بچا ہی کیا ہے۔",
   "words": {
    "en": [
     [
      "azmana",
      "to test, to try"
     ],
     [
      "adu",
      "a rival, an enemy"
     ],
     [
      "imtihan",
      "an examination, a test"
     ]
    ],
    "hi": [
     [
      "आज़माना",
      "परखना, जाँचना"
     ],
     [
      "अदू",
      "रक़ीब, दुश्मन"
     ],
     [
      "इम्तिहाँ",
      "परीक्षा, आज़माइश"
     ]
    ],
    "ur": [
     [
      "آزمانا",
      "پرکھنا، جانچنا"
     ],
     [
      "عدو",
      "رقیب، دشمن"
     ],
     [
      "امتحاں",
      "امتحان، آزمائش"
     ]
    ]
   }
  },
  {
   "en": "You said, 'why should there be any disgrace in meeting the rival?' — you speak rightly, you speak truly; now say once more, 'why indeed?' Heavy sarcasm: he mock-agrees with her shameless excuse and dares her to repeat it to his face.",
   "hi": "तुमने कहा, ‘ग़ैर से मिलने में रुस्वाई क्यों हो?’ — बजा कहते हो, सच कहते हो; अब फिर कहना कि ‘हाँ, क्यों हो?’ भारी तंज़: वो उसकी बे-शर्म दलील से बनावटी इत्तिफ़ाक़ करते हैं और ललकारते हैं कि ज़रा दोबारा कहो।",
   "ur": "تم نے کہا، ‘غیر سے ملنے میں رسوائی کیوں ہو؟’ — بجا کہتے ہو، سچ کہتے ہو؛ اب پھر کہنا کہ ‘ہاں، کیوں ہو؟’ بھاری طنز: وہ اس کی بے شرم دلیل سے بناوٹی اتفاق کرتے ہیں اور للکارتے ہیں کہ ذرا دوبارہ کہو۔",
   "words": {
    "en": [
     [
      "rusvai",
      "disgrace, dishonour"
     ],
     [
      "baja",
      "right, apt, fitting"
     ]
    ],
    "hi": [
     [
      "रुस्वाई",
      "बदनामी, ज़िल्लत"
     ],
     [
      "बजा",
      "ठीक, दुरुस्त"
     ]
    ],
    "ur": [
     [
      "رسوائی",
      "بدنامی، ذلت"
     ],
     [
      "بجا",
      "ٹھیک، درست"
     ]
    ]
   }
  },
  {
   "en": "Do you hope to get your way by taunts, Ghalib? Why would she grow kind to you just because you call her unkind? The closing self-rebuke: reproaching the beloved as heartless will never win her tenderness.",
   "hi": "क्या तू ता'नों से काम निकालना चाहता है, ग़ालिब? तेरे ‘बे-मेहर’ कहने से वो तुझ पर मेहरबान क्यों हो? आख़िरी ख़ुद-मलामत: महबूब को बे-मुरव्वत कहकर उसकी मेहरबानी कभी नहीं मिलती।",
   "ur": "کیا تو طعنوں سے کام نکالنا چاہتا ہے، غالب؟ تیرے ‘بے مہر’ کہنے سے وہ تجھ پر مہربان کیوں ہو؟ آخری خود ملامت: محبوب کو بے مروت کہہ کر اس کی مہربانی کبھی نہیں ملتی۔",
   "words": {
    "en": [
     [
      "tane",
      "taunts, reproaches"
     ],
     [
      "be-mehr",
      "unkind, loveless"
     ],
     [
      "mehrban",
      "kind, gracious"
     ]
    ],
    "hi": [
     [
      "ता'ने",
      "ताने, उलाहने"
     ],
     [
      "बे-मेहर",
      "बे-मुरव्वत, निर्मोही"
     ],
     [
      "मेहरबाँ",
      "दयालु, मेहरबान"
     ]
    ],
    "ur": [
     [
      "طعنے",
      "طعنے، اولاہنے"
     ],
     [
      "بے مہر",
      "بے مروت، سنگ دل"
     ],
     [
      "مہرباں",
      "مہربان، شفیق"
     ]
    ]
   }
  }
 ],
 "231": [
  {
   "en": "It is not that I have no belief in Doomsday — it is that the Day of Judgment is no greater than one night of separation. He does believe in the Resurrection; but all its terror is nothing beside a single night of parting from the beloved. The opening verse.",
   "hi": "ऐसा नहीं कि मुझे क़यामत का ए'तिक़ाद (यक़ीन) नहीं; बात ये है कि रोज़-ए-जज़ा (हश्र का दिन) शब-ए-फ़िराक़ (जुदाई की रात) से ज़्यादा (भारी) नहीं। वो क़यामत पर यक़ीन रखते हैं, पर उसकी सारी दहशत एक रात की जुदाई के आगे कुछ नहीं। मतला।",
   "ur": "ایسا نہیں کہ مجھے قیامت کا اعتقاد (یقین) نہیں؛ بات یہ ہے کہ روزِ جزا (حشر کا دن) شبِ فراق (جدائی کی رات) سے زیادہ (بھاری) نہیں۔ وہ قیامت پر یقین رکھتے ہیں، پر اس کی ساری دہشت ایک رات کی جدائی کے آگے کچھ نہیں۔ مطلع۔",
   "words": {
    "en": [
     [
      "etiqad",
      "belief, conviction"
     ],
     [
      "shab-e-firaq",
      "the night of separation"
     ],
     [
      "roz-e-jaza",
      "the Day of Recompense"
     ],
     [
      "ziyad",
      "more, greater"
     ]
    ],
    "hi": [
     [
      "ए'तिक़ाद",
      "यक़ीन, आस्था"
     ],
     [
      "शब-ए-फ़िराक़",
      "जुदाई की रात"
     ],
     [
      "रोज़-ए-जज़ा",
      "हश्र/बदले का दिन"
     ],
     [
      "ज़ियाद",
      "ज़्यादा, बढ़कर"
     ]
    ],
    "ur": [
     [
      "اعتقاد",
      "یقین، اعتقاد"
     ],
     [
      "شبِ فراق",
      "جدائی کی رات"
     ],
     [
      "روزِ جزا",
      "حشر/بدلے کا دن"
     ],
     [
      "زیاد",
      "زیادہ، بڑھ کر"
     ]
    ]
   }
  },
  {
   "en": "Someone may say, 'what harm is there in a moonlit night?' — never mind, today, if the day has no cloud and no breeze. Let another praise the fine, clear night; in his grief he is indifferent even to a flawless, cloudless, windless day — nothing can cheer him.",
   "hi": "कोई कहे कि शब-ए-मह (चाँदनी रात) में क्या बुराई है — बला से, आज अगर दिन को अब्र-ओ-बाद (बादल और हवा) नहीं। कोई चाँदनी रात सराहे; ग़म में उन्हें साफ़, बे-बादल, बे-हवा दिन की भी परवाह नहीं — कुछ भी नहीं भाता।",
   "ur": "کوئی کہے کہ شبِ مہ (چاندنی رات) میں کیا برائی ہے — بلا سے، آج اگر دن کو ابر و باد (بادل اور ہوا) نہیں۔ کوئی چاندنی رات سراہے؛ غم میں انہیں صاف، بے بادل، بے ہوا دن کی بھی پروا نہیں — کچھ بھی نہیں بھاتا۔",
   "words": {
    "en": [
     [
      "shab-e-mah",
      "a moonlit night"
     ],
     [
      "bala se",
      "who cares, never mind"
     ],
     [
      "abr-o-bad",
      "cloud and wind"
     ]
    ],
    "hi": [
     [
      "शब-ए-मह",
      "चाँदनी रात"
     ],
     [
      "बला से",
      "परवाह नहीं, जाए भाड़ में"
     ],
     [
      "अब्र ओ बाद",
      "बादल और हवा"
     ]
    ],
    "ur": [
     [
      "شبِ مہ",
      "چاندنی رات"
     ],
     [
      "بلا سے",
      "پروا نہیں، جائے بھاڑ میں"
     ],
     [
      "ابر و باد",
      "بادل اور ہوا"
     ]
    ]
   }
  },
  {
   "en": "When I come before her, she won't say 'welcome'; and when I leave there for somewhere, there's not even a 'farewell.' Her indifference is complete — neither a greeting on his arrival nor a send-off on his departure.",
   "hi": "जो मैं उनके सामने आऊँ तो ‘मर्हबा’ (ख़ुशआमदीद) न कहें; जो वहाँ से कहीं जाऊँ तो ‘ख़ैर-बाद’ (अलविदा) भी नहीं। उनकी बे-एतिनाई मुकम्मल: न आने पर ख़ैर-मक़दम, न जाने पर रुख़्सती का एक लफ़्ज़।",
   "ur": "جو میں ان کے سامنے آؤں تو ‘مرحبا’ (خوش آمدید) نہ کہیں؛ جو وہاں سے کہیں جاؤں تو ‘خیر باد’ (الوداع) بھی نہیں۔ ان کی بے اعتنائی مکمل: نہ آنے پر خیر مقدم، نہ جانے پر رخصتی کا ایک لفظ۔",
   "words": {
    "en": [
     [
      "marhaba",
      "welcome"
     ],
     [
      "khair-bad",
      "farewell, goodbye"
     ]
    ],
    "hi": [
     [
      "मर्हबा",
      "ख़ुशआमदीद, स्वागत"
     ],
     [
      "ख़ैर-बाद",
      "अलविदा"
     ]
    ],
    "ur": [
     [
      "مرحبا",
      "خوش آمدید"
     ],
     [
      "خیر باد",
      "الوداع"
     ]
    ]
   }
  },
  {
   "en": "If ever I even come to her mind, she remarks: 'there's no mischief or disturbance in the gathering today.' He is remembered only as a troublemaker — his very absence noted as 'no commotion today.'",
   "hi": "कभी अगर मैं याद भी आता हूँ तो कहती हैं: ‘आज बज़्म (महफ़िल) में कुछ फ़ित्ना-ओ-फ़साद (हंगामा) नहीं।’ उन्हें वो सिर्फ़ फ़साद के हवाले से याद — ग़ैर-हाज़िरी भी यूँ कि ‘आज कोई हंगामा नहीं’।",
   "ur": "کبھی اگر میں یاد بھی آتا ہوں تو کہتی ہیں: ‘آج بزم (محفل) میں کچھ فتنہ و فساد (ہنگامہ) نہیں۔’ انہیں وہ صرف فساد کے حوالے سے یاد — غیر حاضری بھی یوں کہ ‘آج کوئی ہنگامہ نہیں’۔",
   "words": {
    "en": [
     [
      "bazm",
      "a gathering"
     ],
     [
      "fitna-o-fasad",
      "mischief and disturbance"
     ]
    ],
    "hi": [
     [
      "बज़्म",
      "महफ़िल, सभा"
     ],
     [
      "फ़ित्ना-ओ-फ़साद",
      "फ़साद और हंगामा"
     ]
    ],
    "ur": [
     [
      "بزم",
      "محفل، مجلس"
     ],
     [
      "فتنہ و فساد",
      "فساد اور ہنگامہ"
     ]
    ]
   }
  },
  {
   "en": "Besides Eid, wine is to be had on other days too; the beggar of the tavern-lane is never left unfulfilled. Unlike the one who waits for a festival, the devotee of the wine-house gets his wine any day — his longing is never disappointed.",
   "hi": "ईद के अलावा और दिनों में भी शराब मिल जाती है; गदा-ए-कूच-ए-मय-ख़ाना (मय-ख़ाने की गली का भिखारी) ना-मुराद (महरूम) नहीं रहता। जो ईद का मोहताज नहीं, वो मय-ख़ाने का गदा हर रोज़ मय पाता है — उसकी मुराद कभी अधूरी नहीं।",
   "ur": "عید کے علاوہ اور دنوں میں بھی شراب مل جاتی ہے؛ گدائے کوچۂ مے خانہ (مے خانے کی گلی کا بھکاری) نامراد (محروم) نہیں رہتا۔ جو عید کا محتاج نہیں، وہ مے خانے کا گدا ہر روز مے پاتا ہے — اس کی مراد کبھی ادھوری نہیں۔",
   "words": {
    "en": [
     [
      "ilava",
      "besides, apart from"
     ],
     [
      "gada",
      "a beggar"
     ],
     [
      "kucha-e-mai-khana",
      "the tavern lane"
     ],
     [
      "na-murad",
      "disappointed, unfulfilled"
     ]
    ],
    "hi": [
     [
      "अलावा",
      "सिवा, के अलावा"
     ],
     [
      "गदा",
      "भिखारी"
     ],
     [
      "कूच-ए-मय-ख़ाना",
      "मय-ख़ाने की गली"
     ],
     [
      "ना-मुराद",
      "महरूम, निराश"
     ]
    ],
    "ur": [
     [
      "علاوہ",
      "سوا، کے علاوہ"
     ],
     [
      "گدا",
      "بھکاری"
     ],
     [
      "کوچۂ مے خانہ",
      "مے خانے کی گلی"
     ],
     [
      "نامراد",
      "محروم، ناکام"
     ]
    ]
   }
  },
  {
   "en": "What have I to do with the world, where grief and joy are mingled together? God has given me such a heart that it is simply never glad. He stands apart from the world's blend of sorrow and delight — his heart is, by its very making, joyless, so neither can move it.",
   "hi": "दुनिया में ग़म-ओ-शादी (ग़म और ख़ुशी) आपस में घुले हों, हमें क्या? ख़ुदा ने हमें वो दिल दिया है जो शाद (ख़ुश) ही नहीं होता। वो दुनिया की ग़म-ख़ुशी की आमेज़िश से परे — दिल ही ऐसा जो कभी ख़ुश नहीं होता, सो दोनों बे-असर।",
   "ur": "دنیا میں غم و شادی (غم اور خوشی) آپس میں گھلے ہوں، ہمیں کیا؟ خدا نے ہمیں وہ دل دیا ہے جو شاد (خوش) ہی نہیں ہوتا۔ وہ دنیا کی غم خوشی کی آمیزش سے پرے — دل ہی ایسا جو کبھی خوش نہیں ہوتا، سو دونوں بے اثر۔",
   "words": {
    "en": [
     [
      "gham-o-shadi",
      "grief and joy"
     ],
     [
      "baham",
      "together, mingled"
     ],
     [
      "shad",
      "glad, happy"
     ]
    ],
    "hi": [
     [
      "ग़म-ओ-शादी",
      "ग़म और ख़ुशी"
     ],
     [
      "बहम",
      "आपस में, मिला हुआ"
     ],
     [
      "शाद",
      "ख़ुश, प्रसन्न"
     ]
    ],
    "ur": [
     [
      "غم و شادی",
      "غم اور خوشی"
     ],
     [
      "بہم",
      "آپس میں، ملا ہوا"
     ],
     [
      "شاد",
      "خوش، مسرور"
     ]
    ]
   }
  },
  {
   "en": "Why do you even mention her promise to her, Ghalib? What is the use — you remind her, and she says, 'I don't remember.' The closing verse: do not bring up her broken promise; she will only claim to have forgotten it.",
   "hi": "तुम उनके वा'दे का ज़िक्र उन्हीं से क्यों करते हो, ग़ालिब? ये क्या कि तुम याद दिलाओ और वो कहें ‘याद नहीं’। मक़ता: उसके टूटे वादे को मत छेड़ो; वो बस भूल जाने का बहाना कर देगी।",
   "ur": "تم ان کے وعدے کا ذکر انہی سے کیوں کرتے ہو، غالب؟ یہ کیا کہ تم یاد دلاؤ اور وہ کہیں ‘یاد نہیں’۔ مقطع: اس کے ٹوٹے وعدے کو مت چھیڑو؛ وہ بس بھول جانے کا بہانہ کر دے گی۔",
   "words": {
    "en": [
     [
      "vaada",
      "a promise"
     ],
     [
      "zikr",
      "mention"
     ],
     [
      "yaad nahin",
      "do not remember"
     ]
    ],
    "hi": [
     [
      "वा'दा",
      "वादा, क़ौल"
     ],
     [
      "ज़िक्र",
      "चर्चा, ज़िक्र"
     ],
     [
      "याद नहीं",
      "याद नहीं"
     ]
    ],
    "ur": [
     [
      "وعدہ",
      "وعدہ، قول"
     ],
     [
      "ذکر",
      "ذکر، چرچا"
     ],
     [
      "یاد نہیں",
      "یاد نہیں"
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
