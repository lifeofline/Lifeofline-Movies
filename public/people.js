// People in Ghalib's life and work, for the "Ghalib's world" page. Built from our episode scripts:
// eps = [episode number, where the name comes up: g ghazal talk, K letter, Q anecdote, Z chapter opening].
// Pictures are public-domain period art and photographs of places (not portraits of these people); credits in series/ghalib/people/CREDITS.txt.
export const PEOPLE_GROUPS = [["family", "Family & teachers", "घर-परिवार और उस्ताद"], ["court", "Kings, courts & patrons", "बादशाह, दरबार और सरपरस्त"], ["friends", "Friends, pupils & letters", "दोस्त, शागिर्द और ख़त"], ["rivals", "Rivals & poets of his time", "हरीफ़ और उस दौर के शायर"], ["masters", "Poets before him", "उनसे पहले के शायर"], ["legends", "Legends in his shers", "शेरों के किरदार"]];
export const PEOPLE = [
{
"id": "father",
"g": "family",
"name": "Mirza Abdullah Baig Khan",
"dev": "मिर्ज़ा अब्दुल्लाह बेग ख़ाँ",
"yrs": "d. c.1802",
"tag": "Father",
"intro": "A soldier who served several courts. He was killed in a battle at Alwar when Ghalib was about five.",
"pic": "Delhi Gate of Agra Fort, 1860s",
"img": "series/ghalib/people/father.jpg",
"links": [
"uncle"
],
"eps": [
[
1,
"Z"
]
],
"more": "He served the Nawab of Awadh in Lucknow and later the Maharaja of Alwar, and was buried at Rajgarh in Alwar.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
],
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "वालिद",
"intro_hi": "कई रियासतों में फ़ौजी रहे। ग़ालिब कोई पाँच बरस के थे जब अलवर की एक लड़ाई में मारे गए।",
"more_hi": "उन्होंने लखनऊ में अवध के नवाब की, और बाद में अलवर के महाराजा की नौकरी की। अलवर के राजगढ़ में दफ़न हुए।"
},
{
"id": "uncle",
"g": "family",
"name": "Nasrullah Baig Khan",
"dev": "नसरुल्लाह बेग ख़ाँ",
"yrs": "d. 1806",
"tag": "Uncle who raised him",
"intro": "Took in the orphaned boy in Agra. He died four years later, and the family pension he left became Ghalib's lifelong battle.",
"pic": "Gateway to the Taj Mahal, Agra, 1796",
"img": "series/ghalib/people/uncle.jpg",
"links": [
"father",
"ahmad_bakhsh"
],
"eps": [
[
1,
"Z"
]
],
"more": "In 1803 he commanded Agra Fort under the Marathas, then handed it to the British general Lake and was given command of 400 horsemen. After his death in 1806 his dependants, including Ghalib, got a pension of ₹10,000 a year from Ahmad Bakhsh Khan's estate, which was soon cut to half.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
],
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "चचा, जिन्होंने पाला",
"intro_hi": "यतीम बच्चे को आगरे में सहारा दिया। चार बरस बाद गुज़र गए, और उनकी जो पेंशन मिली वही ग़ालिब की उम्र भर की लड़ाई बन गई।",
"more_hi": "1803 में मराठों की तरफ़ से आगरे के क़िले के क़िलेदार थे, फिर क़िला अंग्रेज़ जनरल लेक को सौंपा और चार सौ सवारों के रिसालदार बने। 1806 में हाथी से गिरकर मरे। उनके घरवालों, ग़ालिब समेत, को नवाब अहमद बख़्श ख़ाँ की रियासत से दस हज़ार सालाना पेंशन मिली, जो जल्द आधी कर दी गई।"
},
{
"id": "umrao",
"g": "family",
"name": "Umrao Begum",
"dev": "उमराव बेगम",
"yrs": "c.1800–1870",
"tag": "Wife",
"intro": "Married to Ghalib in 1810, when he was thirteen. None of their seven children lived. She was buried near him a year after his death.",
"pic": "A bride's covered litter, Delhi, 1843",
"img": "series/ghalib/people/umrao.jpg",
"links": [
"maroof",
"arif"
],
"eps": [
[
1,
"Z"
],
[
259,
"Z"
]
],
"more": "She was the niece of the Nawab of Loharu and about eleven at the wedding on 8 August 1810. Ghalib joked that marriage was his life sentence, yet they shared fifty-nine years. In 1857 she sent the family's valuables to Kale Sahib's house for safety, and they were lost. She died on 4 February 1870.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
],
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "बीवी",
"intro_hi": "1810 में तेरह बरस के ग़ालिब से ब्याही गईं। सात बच्चे हुए, एक भी न बचा। ग़ालिब के एक बरस बाद गुज़रीं और उन्हीं के पास दफ़न हुईं।",
"more_hi": "लोहारू के नवाब की भतीजी, शादी के वक़्त कोई ग्यारह बरस की। ग़ालिब शादी को उम्रक़ैद कहकर छेड़ते थे, फिर भी साथ उनसठ बरस का रहा। 1857 में घर का क़ीमती सामान हिफ़ाज़त के लिए काले साहब के घर भेजा, और वो लुट गया। 4 फ़रवरी 1870 को इंतक़ाल हुआ।"
},
{
"id": "maroof",
"g": "family",
"name": "Nawab Ilahi Bakhsh Khan ‘Maroof’",
"dev": "नवाब इलाही बख़्श ख़ाँ ‘मारूफ़’",
"yrs": "d. 1826",
"tag": "Father-in-law",
"intro": "A Delhi nobleman of the Loharu family, poet and Sufi. His marriage alliance brought Ghalib from Agra to Delhi.",
"pic": "Chandni Chowk, from the Delhi Panorama, 1846",
"img": "series/ghalib/people/maroof.jpg",
"links": [
"umrao",
"ziauddin"
],
"eps": [
[
1,
"Z"
],
[
3,
"Q"
]
],
"more": "A younger brother of Nawab Ahmad Bakhsh Khan, and a poet with a mystic bent. He died in 1826, the same year Ghalib's brother lost his mind.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
],
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "ससुर",
"intro_hi": "लोहारू घराने के दिल्ली के रईस, शायर और सूफ़ी मिज़ाज। इसी रिश्ते ने ग़ालिब को आगरे से दिल्ली पहुँचाया।",
"more_hi": "नवाब अहमद बख़्श ख़ाँ के छोटे भाई। 1826 में गुज़रे, उसी बरस जब ग़ालिब के भाई का दिमाग़ फिर गया।"
},
{
"id": "yusuf_bro",
"g": "family",
"name": "Mirza Yusuf",
"dev": "मिर्ज़ा यूसुफ़",
"yrs": "1799–1857",
"tag": "Younger brother",
"intro": "Lost his mind as a young man and lived in Ghalib's care. He died in the chaos of 1857.",
"pic": "Ruined gateway, Delhi, 1860s",
"img": "series/ghalib/people/yusuf_bro.jpg",
"links": [],
"eps": [
[
150,
"g"
],
[
232,
"Z"
]
],
"more": "Born in 1799, he went mad around 1826 and lived on in Ghalib's care. Ghalib wrote that he died of fever on 18 October 1857; others said a British soldier shot him when he wandered out of the house.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "छोटा भाई",
"intro_hi": "जवानी में ही होश खो बैठे और ग़ालिब की देखरेख में रहे। 1857 की उथल-पुथल में गुज़रे।",
"more_hi": "1799 में पैदा हुए, 1826 के आसपास दिमाग़ी हालत बिगड़ी। ग़ालिब ने लिखा कि 18 अक्टूबर 1857 को बुख़ार से मरे; कुछ लोगों का कहना है कि घर से बाहर निकले तो एक अंग्रेज़ सिपाही ने गोली मार दी।"
},
{
"id": "arif",
"g": "family",
"name": "Zainul Abidin Khan ‘Arif’",
"dev": "ज़ैनुल आबिदीन ख़ाँ ‘आरिफ़’",
"yrs": "d. 1852",
"tag": "Adopted son",
"intro": "His wife's nephew, whom Ghalib loved as a son, and a poet himself. His early death drew the elegy “Lazim tha ki dekho mera rasta koi din aur”.",
"pic": "A tomb in Delhi, c.1860",
"img": "series/ghalib/people/arif.jpg",
"links": [
"arif_sons",
"umrao"
],
"eps": [
[
186,
"Z"
],
[
212,
"g"
],
[
228,
"K"
]
],
"more": "A nephew of Umrao Begum, he lived with Ghalib and his wife as their son. His wife Zainab died a few months before him in 1852. He was a poet himself; some of his verses survive on Rekhta.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
],
[
"Zain-ul-Abideen Khan Arif, Rekhta",
"https://rekhta.org/poets/zain-ul-abideen-khan-arif"
]
],
"tag_hi": "मुँह-बोला बेटा",
"intro_hi": "बेगम का भतीजा, जिसे ग़ालिब बेटे की तरह चाहते थे, ख़ुद भी शायर। उसकी जवान मौत पर मरसिया लिखा: “लाज़िम था कि देखो मिरा रस्ता कोई दिन और”।",
"more_hi": "उमराव बेगम का भतीजा, ग़ालिब के घर बेटा बनकर रहा। उसकी बीवी ज़ैनब 1852 में उससे कुछ महीने पहले गुज़र गई। उसके कुछ शेर रेख़्ता पर मौजूद हैं।"
},
{
"id": "arif_sons",
"g": "family",
"name": "Baqar Ali Khan & Husain Ali Khan",
"dev": "बाक़र अली ख़ाँ, हुसैन अली ख़ाँ",
"yrs": "",
"tag": "Grandsons he raised",
"intro": "Arif's two boys. After their father died, Ghalib brought them up in his own house.",
"pic": "A colonnade in Delhi, 1860s",
"img": "series/ghalib/people/arif_sons.jpg",
"links": [
"arif"
],
"eps": [
[
241,
"K"
]
],
"more": "Baqir Ali Khan and Husain Ali Khan grew up in Ghalib's house after 1852. It was at their urging that Ghalib came home from Rampur in 1860.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "पोते, जिन्हें पाला",
"intro_hi": "आरिफ़ के दो बेटे। बाप के जाने के बाद ग़ालिब ने इन्हें अपने घर में पाला।",
"more_hi": "बाक़र अली ख़ाँ और हुसैन अली ख़ाँ 1852 के बाद ग़ालिब के घर बड़े हुए। 1860 में इन्हीं के कहने पर ग़ालिब रामपुर से दिल्ली लौट आए।"
},
{
"id": "ahmad_bakhsh",
"g": "family",
"name": "Nawab Ahmad Bakhsh Khan",
"dev": "नवाब अहमद बख़्श ख़ाँ",
"yrs": "d. 1827",
"tag": "Pension in his hands",
"intro": "Ruler of Loharu and Ferozepur Jhirka, related by marriage. He controlled the family pension, and Ghalib spent decades disputing his settlement.",
"pic": "Akbar II's darbar with the British Resident, c.1812",
"img": "series/ghalib/people/ahmad_bakhsh.jpg",
"links": [
"uncle",
"ziauddin"
],
"eps": [
[
248,
"K"
]
],
"more": "In June 1806 he cut the uncle's pension to ₹5,000 and handed half to one Khwaja Haji. Ghalib's long fight to restore it took him to Firozpur Jhirka, Bharatpur and finally Calcutta. Ahmad Bakhsh abdicated in 1826 and died in 1827.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "पेंशन जिनके हाथ",
"intro_hi": "लोहारू और फ़ीरोज़पुर झिरका के नवाब, शादी से रिश्तेदार। ख़ानदानी पेंशन उन्हीं के हाथ में थी, और ग़ालिब दशकों उनके बँटवारे से लड़ते रहे।",
"more_hi": "जून 1806 में चचा की पेंशन घटाकर पाँच हज़ार की और आधी ख़्वाजा हाजी नाम के शख़्स को दे दी। उसी को बहाल कराने के लिए ग़ालिब फ़ीरोज़पुर झिरका, भरतपुर और आख़िर कलकत्ते तक गए। 1826 में गद्दी छोड़ी, 1827 में गुज़रे।"
},
{
"id": "ziauddin",
"g": "family",
"name": "Nawab Ziauddin Ahmad Khan ‘Nayyar’",
"dev": "नवाब ज़ियाउद्दीन अहमद ख़ाँ ‘नय्यर’",
"yrs": "",
"tag": "Kinsman who kept his verses",
"intro": "A Loharu nobleman and scholar from his wife's family. He wrote down Ghalib's verses as they were spoken and kept copies safe.",
"pic": "Diwan-e-Ghalib, printed 1886",
"img": "series/ghalib/people/ziauddin.jpg",
"links": [
"maroof",
"husain_mirza"
],
"eps": [
[
212,
"g"
],
[
234,
"K"
],
[
236,
"K"
],
[
246,
"K"
]
],
"more": "Younger brother of the ruler of Loharu. He oversaw the printing of Ghalib's Persian diwan (1834–35) and wrote the endnote to the first Urdu Diwan of 1841.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "रिश्तेदार, जिन्होंने शेर सँभाले",
"intro_hi": "बेगम के घराने के लोहारू के रईस और आलिम। ग़ालिब जो कहते वो लिख लेते और नक़लें सँभाल कर रखते।",
"more_hi": "लोहारू के नवाब के छोटे भाई। ग़ालिब के फ़ारसी दीवान (1834–35) की छपाई की देखरेख की, और 1841 के पहले उर्दू दीवान का आख़िरी नोट लिखा।"
},
{
"id": "mother",
"g": "family",
"name": "Izzat-un-Nisa Begum",
"dev": "इज़्ज़तुन्निसा बेगम",
"yrs": "d. c.1840",
"tag": "Mother",
"intro": "From a well-off Kashmiri family of Agra. After her husband's death she raised the children in her family's house there.",
"pic": "The Taj Mahal, Agra, aquatint, 1801",
"img": "series/ghalib/people/mother.jpg",
"links": [
"father"
],
"eps": [],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "वालिदा",
"intro_hi": "आगरे के एक खाते-पीते कश्मीरी घराने से। शौहर के बाद बच्चों को आगरे में अपने मायके में पाला।"
},
{
"id": "samad",
"g": "family",
"name": "Mulla Abdus Samad (Hurmuzd)",
"dev": "मुल्ला अब्दुस्समद (हुरमुज़)",
"yrs": "",
"tag": "His Persian teacher",
"intro": "A Persian traveller, born Zoroastrian and later a Muslim, who is said to have reached Agra in 1811 and taught the boy Persian for about two years.",
"pic": "A Persian quatrain (ruba'i) of Hafiz, calligraphy",
"img": "series/ghalib/people/samad.jpg",
"links": [
"muazzam"
],
"eps": [],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "फ़ारसी के उस्ताद",
"intro_hi": "एक ईरानी मुसाफ़िर, पहले पारसी फिर मुसलमान, जिनके बारे में कहा जाता है कि 1811 में आगरे आए और दो बरस लड़के को फ़ारसी पढ़ाई।"
},
{
"id": "muazzam",
"g": "family",
"name": "Maulvi Muhammad Muazzam",
"dev": "मौलवी मुहम्मद मुअज़्ज़म",
"yrs": "",
"tag": "First teacher in Agra",
"intro": "An Agra scholar at whose maktab (school) young Asad is said to have first studied Persian.",
"pic": "Persian calligraphy page",
"img": "series/ghalib/people/muazzam.jpg",
"links": [
"samad"
],
"eps": [],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "आगरे के पहले उस्ताद",
"intro_hi": "आगरे के आलिम, जिनके मकतब में नन्हे असद ने पहले-पहल फ़ारसी पढ़ी।"
},
{
"id": "fakhru",
"g": "court",
"name": "Mirza Fakhru (Ghulam Fakhruddin)",
"dev": "मिर्ज़ा फ़ख़रू",
"yrs": "d. 1856",
"tag": "The crown prince",
"intro": "Zafar's heir, who paid Ghalib ₹400 a year and studied verse with him. He died of cholera in 1856, two years after the arrangement began.",
"pic": "Zafar enthroned with Mirza Fakhruddin, 1837",
"img": "series/ghalib/people/fakhru.jpg",
"links": [
"zafar"
],
"eps": [
[
248,
"K"
]
],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "वली-अहद",
"intro_hi": "ज़फ़र के वारिस, जो ग़ालिब को चार सौ सालाना देते थे और उनसे शेर की इस्लाह लेते थे। 1856 में हैज़े से गुज़र गए।"
},
{
"id": "kale",
"g": "friends",
"name": "Miyan Kale Sahib",
"dev": "मियाँ काले साहब",
"yrs": "",
"tag": "Gave him shelter",
"intro": "A respected elder (Maulana Nasiruddin) in whose house Ghalib lived after his release from jail in 1847. In 1857 Umrao Begum sent the family's valuables there for safety, and they were lost.",
"pic": "A Delhi house front on Chandni Chowk, 1858",
"img": "series/ghalib/people/kale.jpg",
"links": [
"umrao"
],
"eps": [
[
181,
"Q"
],
[
234,
"K"
],
[
244,
"K"
]
],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "जिन्होंने पनाह दी",
"intro_hi": "एक बुज़ुर्ग (मौलाना नसीरुद्दीन), जिनके घर ग़ालिब 1847 में जेल से छूटकर रहे। 1857 में उमराव बेगम ने घर का क़ीमती सामान वहीं भेजा, और वो लुट गया।"
},
{
"id": "mahmud",
"g": "friends",
"name": "Hakim Mahmud Khan",
"dev": "हकीम महमूद ख़ाँ",
"yrs": "",
"tag": "Neighbour and landlord",
"intro": "The physician who owned Ghalib's rented house in Ballimaran. In 1857 the Raja of Patiala's guard protected the lane of the Hakims, and Ghalib with it.",
"pic": "Chandni Chowk, Delhi, 1858",
"img": "series/ghalib/people/mahmud.jpg",
"links": [],
"eps": [
[
232,
"K"
],
[
233,
"K"
]
],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "पड़ोसी और मकान-मालिक",
"intro_hi": "वो हकीम जिनका मकान बल्लीमारान में ग़ालिब किराये पर रहते थे। 1857 में पटियाला के राजा के सिपाहियों ने हकीमों की गली की हिफ़ाज़त की, और ग़ालिब भी बचे रहे।"
},
{
"id": "syed",
"g": "rivals",
"name": "Sir Syed Ahmad Khan",
"dev": "सर सय्यद अहमद ख़ाँ",
"yrs": "1817–1898",
"tag": "The modern-minded younger friend",
"intro": "In 1855 he asked Ghalib to praise his edition of Ain-e-Akbari; Ghalib wrote a poem telling him to look at the new age instead. They stayed on good terms, and in 1860 Sir Syed hosted him at Moradabad.",
"pic": "The Delhi Institute, c.1860",
"img": "series/ghalib/people/syed.jpg",
"links": [
"hali"
],
"eps": [],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "नए ज़माने वाला दोस्त",
"intro_hi": "1855 में उन्होंने आईन-ए-अकबरी के अपने एडिशन पर ग़ालिब से तारीफ़ माँगी; ग़ालिब ने नज़्म में कहा कि नए ज़माने को देखो। फिर भी ताल्लुक़ अच्छे रहे, और 1860 में मुरादाबाद में मेज़बानी की।"
},
{
"id": "qateel",
"g": "rivals",
"name": "Mirza Muhammad Hasan ‘Qateel’",
"dev": "मिर्ज़ा मुहम्मद हसन ‘क़तील’",
"yrs": "d. 1817",
"tag": "The Calcutta quarrel",
"intro": "An Indian authority on Persian. In Calcutta (1828) his followers attacked Ghalib's Persian usage; Ghalib replied in a poem that Indian-born writers were no authority on Persian.",
"pic": "Calcutta from Garden Reach, c.1810",
"img": "series/ghalib/people/qateel.jpg",
"links": [],
"eps": [],
"more": "",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "कलकत्ते का झगड़ा",
"intro_hi": "फ़ारसी के हिंदुस्तानी आलिम। 1828 में कलकत्ते में उनके शागिर्दों ने ग़ालिब की फ़ारसी पर एतराज़ किए; ग़ालिब ने नज़्म में जवाब दिया कि हिंदुस्तान में पैदा हुए लोग फ़ारसी की सनद नहीं।"
},
{
"id": "zafar",
"g": "court",
"name": "Bahadur Shah Zafar",
"dev": "बहादुर शाह ‘ज़फ़र’",
"yrs": "1775–1862",
"tag": "The last Mughal emperor",
"intro": "Poet-king of Delhi. In 1850 he made Ghalib court historian, and after Zauq died, his master in verse. Exiled to Rangoon after 1857.",
"pic": "Bahadur Shah II as calligrapher, c.1850",
"img": "series/ghalib/people/zafar.jpg",
"links": [
"zauq",
"zinat",
"ahsanullah"
],
"eps": [
[
186,
"Z"
],
[
188,
"g"
],
[
207,
"Q"
],
[
209,
"g"
],
[
210,
"g"
],
[
230,
"K"
],
[
237,
"K"
],
[
240,
"K"
],
[
246,
"K"
],
[
253,
"K"
]
],
"more": "He ascended the throne in 1837. On 4 July 1850 he engaged Ghalib to write the Timurid history, with ₹600 a year and three titles. In 1851–52 a quarrel over a wedding poem (sehra) set Ghalib against Zauq at court. After 1857 the British tried Zafar and exiled him to Rangoon, where he died in 1862.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
],
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "आख़िरी मुग़ल बादशाह",
"intro_hi": "दिल्ली के शायर-बादशाह। 1850 में ग़ालिब को शाही मुअर्रिख़ बनाया, और ज़ौक़ के बाद अपना उस्ताद। 1857 के बाद रंगून भेज दिए गए।",
"more_hi": "1837 में तख़्त पर बैठे। 4 जुलाई 1850 को ग़ालिब को तैमूरी तारीख़ लिखने पर रखा, छह सौ सालाना और तीन ख़िताबों के साथ। 1851–52 में एक सेहरे पर दरबार में ग़ालिब और ज़ौक़ की ठन गई। 1857 के बाद अंग्रेज़ों ने मुक़दमा चलाकर रंगून भेजा, जहाँ 1862 में इंतक़ाल हुआ।"
},
{
"id": "zinat",
"g": "court",
"name": "Zinat Mahal",
"dev": "ज़ीनत महल",
"yrs": "1823–1886",
"tag": "The emperor's queen",
"intro": "Zafar's favourite wife and a power at court in the last Mughal years.",
"pic": "Her marriage certificate, 1840",
"img": "series/ghalib/people/zinat.jpg",
"links": [
"zafar"
],
"eps": [
[
230,
"K"
]
],
"more": "She commissioned the 1852 sehra for the wedding of her son, Crown Prince Jawan Bakht: the poem that set off the Ghalib–Zauq quarrel.",
"src": [
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "बादशाह की मलिका",
"intro_hi": "ज़फ़र की चहेती बेगम, और मुग़लिया दौर के आख़िरी बरसों में दरबार की ताक़त।",
"more_hi": "उन्होंने 1852 में अपने बेटे, वली-अहद जवाँ बख़्त, की शादी का सेहरा लिखवाया: वही सेहरा जिससे ग़ालिब-ज़ौक़ का झगड़ा उठा।"
},
{
"id": "ahsanullah",
"g": "court",
"name": "Hakim Ahsanullah Khan",
"dev": "हकीम अहसनुल्लाह ख़ाँ",
"yrs": "",
"tag": "The king's physician",
"intro": "Royal doctor and chief adviser to Zafar, and a link for Ghalib inside the Red Fort.",
"pic": "Emperor's private quarters, Red Fort, 1843",
"img": "series/ghalib/people/ahsanullah.jpg",
"links": [
"zafar"
],
"eps": [
[
209,
"K"
],
[
234,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "बादशाह के हकीम",
"intro_hi": "ज़फ़र के शाही हकीम और ख़ास सलाहकार, और लाल क़िले में ग़ालिब का एक सहारा।"
},
{
"id": "wajid",
"g": "court",
"name": "Wajid Ali Shah",
"dev": "वाजिद अली शाह",
"yrs": "1822–1887",
"tag": "King of Awadh",
"intro": "The Lucknow king paid Ghalib a yearly gift for his praise poems, until Awadh was annexed in 1856.",
"pic": "Farhat Bakhsh palace, Lucknow, 1858",
"img": "series/ghalib/people/wajid.jpg",
"links": [],
"eps": [
[
248,
"K"
]
],
"more": "He granted Ghalib cash and a pension in 1855. On 7 February 1856 the British dethroned him and annexed Awadh, and the money stopped.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "अवध के बादशाह",
"intro_hi": "लखनऊ के बादशाह ग़ालिब को उनके क़सीदों के लिए सालाना इनाम देते थे, 1856 में अवध छिन जाने तक।",
"more_hi": "1855 में ग़ालिब को नक़द और पेंशन दी। 7 फ़रवरी 1856 को अंग्रेज़ों ने गद्दी से उतारा, अवध हड़प लिया, और रक़म बंद हो गई।"
},
{
"id": "rampur",
"g": "court",
"name": "Nawab Yusuf Ali Khan of Rampur",
"dev": "नवाब यूसुफ़ अली ख़ाँ, रामपुर",
"yrs": "1816–1865",
"tag": "Pupil and patron",
"intro": "Ruler of Rampur and Ghalib's pupil. After 1857 he sent ₹100 every month, which kept Ghalib going in his last years.",
"pic": "Delhi street with the mail-coach office, 1860s",
"img": "series/ghalib/people/rampur.jpg",
"links": [
"kalbeali"
],
"eps": [
[
242,
"K"
],
[
244,
"Z"
],
[
245,
"K"
],
[
247,
"K"
],
[
248,
"K"
],
[
256,
"Q"
],
[
257,
"K"
]
],
"more": "He wrote verse as ‘Nazim’ and became Ghalib's pupil on 5 February 1857. From July 1859 he paid ₹100 a month. Ghalib visited Rampur in January 1860. Rampur also kept copies of Ghalib's verse when most Delhi copies were lost in 1857. He died on 21 April 1865.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "शागिर्द और सरपरस्त",
"intro_hi": "रामपुर के नवाब और ग़ालिब के शागिर्द। 1857 के बाद हर महीने सौ रुपये भेजते रहे, जिससे आख़िरी बरस कटे।",
"more_hi": "‘नाज़िम’ तख़ल्लुस से शेर कहते थे, 5 फ़रवरी 1857 को ग़ालिब के शागिर्द बने। जुलाई 1859 से सौ रुपये महीना। ग़ालिब जनवरी 1860 में रामपुर गए। 1857 में दिल्ली की नक़लें लुट गईं तो रामपुर में ग़ालिब का कलाम बचा रहा। 21 अप्रैल 1865 को गुज़रे।"
},
{
"id": "kalbeali",
"g": "court",
"name": "Nawab Kalb-e-Ali Khan of Rampur",
"dev": "नवाब कल्ब-ए-अली ख़ाँ",
"yrs": "1832–1887",
"tag": "Kept the stipend going",
"intro": "Yusuf Ali Khan's son and successor, who continued the monthly allowance.",
"pic": "A royal decree of the period, c.1848",
"img": "series/ghalib/people/kalbeali.jpg",
"links": [
"rampur"
],
"eps": [
[
256,
"Q"
]
],
"more": "Ghalib travelled to Rampur for his coronation in October 1865, fell ill at Moradabad on the way back and reached Delhi only in January 1866.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "वज़ीफ़ा जारी रखा",
"intro_hi": "यूसुफ़ अली ख़ाँ के बेटे और जानशीन, जिन्होंने माहाना वज़ीफ़ा जारी रखा।",
"more_hi": "अक्टूबर 1865 में ग़ालिब इनकी ताजपोशी के लिए रामपुर गए, लौटते में मुरादाबाद में बीमार पड़े और जनवरी 1866 में दिल्ली पहुँचे।"
},
{
"id": "majrooh",
"g": "friends",
"name": "Mir Mehdi ‘Majrooh’",
"dev": "मीर मेहदी ‘मजरूह’",
"yrs": "1833–1903",
"tag": "Pupil, like a son",
"intro": "Young Delhi poet and Ghalib's most frequent correspondent. The letters to him are the record of Delhi's ruin after 1857.",
"pic": "Delhi from the Jama Masjid, c.1860",
"img": "series/ghalib/people/majrooh.jpg",
"links": [
"sarfaraz"
],
"eps": [
[
233,
"K"
],
[
235,
"K"
],
[
236,
"K"
],
[
238,
"K"
],
[
239,
"K"
],
[
241,
"K"
],
[
242,
"K"
],
[
243,
"K"
],
[
244,
"K"
],
[
245,
"K"
],
[
250,
"K"
],
[
251,
"K"
],
[
252,
"K"
],
[
254,
"K"
],
[
257,
"Q"
]
],
"more": "Born Mir Mehdi Hasan in Delhi, son of Mir Husain ‘Nigar’. 1857 drove him to Panipat and Alwar. He lived until 15 May 1903, and his own diwan was printed in 1898.",
"src": [
[
"Meer Mehdi Majrooh, Rekhta",
"https://www.rekhta.org/poets/meer-mehdi-majrooh/profile"
]
],
"tag_hi": "शागिर्द, बेटे जैसा",
"intro_hi": "दिल्ली का नौजवान शायर और ग़ालिब का सबसे ज़्यादा ख़त पाने वाला। उसके नाम के ख़त 1857 के बाद दिल्ली की बर्बादी का बयान हैं।",
"more_hi": "असल नाम मीर मेहदी हसन, दिल्ली के, मीर हुसैन ‘निगार’ के बेटे। 1857 ने उन्हें पानीपत और अलवर भेज दिया। 15 मई 1903 तक जिए; उनका अपना दीवान 1898 में छपा।"
},
{
"id": "sarfaraz",
"g": "friends",
"name": "Mir Sarfaraz Husain",
"dev": "मीर सरफ़राज़ हुसैन",
"yrs": "",
"tag": "Sent love in every letter",
"intro": "A dear young friend in Majrooh's circle. Ghalib's letters keep ending with prayers and hugs for him.",
"pic": "Chandni Chowk, 1860s",
"img": "series/ghalib/people/sarfaraz.jpg",
"links": [
"majrooh"
],
"eps": [
[
233,
"K"
],
[
238,
"K"
],
[
239,
"K"
],
[
241,
"K"
],
[
243,
"K"
],
[
244,
"K"
],
[
245,
"K"
],
[
250,
"K"
],
[
251,
"K"
],
[
252,
"K"
],
[
254,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "हर ख़त में दुआ",
"intro_hi": "मजरूह के हलक़े का एक प्यारा नौजवान। ग़ालिब के ख़त अक्सर उसके लिए दुआ और प्यार पर ख़त्म होते हैं।"
},
{
"id": "tafta",
"g": "friends",
"name": "Munshi Hargopal ‘Tafta’",
"dev": "मुंशी हरगोपाल ‘तफ़्ता’",
"yrs": "1799–1879",
"tag": "His dearest pupil",
"intro": "A Hindu poet from Sikandarabad whom Ghalib fondly called “Mirza Tafta”. Dozens of letters correct his verse and tease him.",
"pic": "A letter from Ghalib to Tafta, in his own hand",
"img": "series/ghalib/people/tafta.jpg",
"links": [
"umrao_singh"
],
"eps": [
[
211,
"K"
],
[
232,
"K"
],
[
234,
"K"
],
[
236,
"K"
],
[
249,
"K"
],
[
250,
"Q"
],
[
258,
"K"
]
],
"more": "Born 1799 or 1800, died 1879; from Sikandrabad. His collections include Deewan-e-Tufta (1857) and Deewan-e-Tilmeez-e-Ghalib (1869), the diwan of ‘Ghalib's pupil’.",
"src": [
[
"Hargopal Tafta, Rekhta",
"https://rekhta.org/poets/hargopal-tufta"
]
],
"tag_hi": "सबसे प्यारा शागिर्द",
"intro_hi": "सिकंदराबाद के हिंदू शायर, जिन्हें ग़ालिब प्यार से “मिर्ज़ा तफ़्ता” कहते थे। दर्जनों ख़तों में उनके शेर सुधारे भी, छेड़ा भी।",
"more_hi": "1799/1800 में पैदा, 1879 में गुज़रे; सिकंदराबाद के। उनके दीवानों में ‘दीवान-ए-तफ़्ता’ (1857) और ‘दीवान-ए-तिल्मीज़-ए-ग़ालिब’ (1869) हैं, यानी “ग़ालिब के शागिर्द का दीवान”।"
},
{
"id": "umrao_singh",
"g": "friends",
"name": "Umrao Singh ‘Jauhar’",
"dev": "उमराव सिंह ‘जौहर’",
"yrs": "",
"tag": "Tafta's relative",
"intro": "When his second wife died, Ghalib wrote to Tafta the famous line about the noose that never breaks.",
"pic": "Old observatory near Delhi, 1858",
"img": "series/ghalib/people/umrao_singh.jpg",
"links": [
"tafta"
],
"eps": [
[
250,
"Q"
]
],
"more": "",
"src": [],
"tag_hi": "तफ़्ता के रिश्तेदार",
"intro_hi": "जब उनकी दूसरी बीवी गुज़री, तो ग़ालिब ने तफ़्ता को वो मशहूर बात लिखी: न फंदा टूटता है, न दम निकलता है।"
},
{
"id": "haqir",
"g": "friends",
"name": "Munshi Nabi Bakhsh ‘Haqir’",
"dev": "मुंशी नबी बख़्श ‘हक़ीर’",
"yrs": "",
"tag": "Old friend in Agra",
"intro": "His friend from Agra days. The letters to him hold the last bright years of Mughal Delhi.",
"pic": "The Taj Mahal, Agra, 1859",
"img": "series/ghalib/people/haqir.jpg",
"links": [
"aram",
"mehr"
],
"eps": [
[
186,
"Z"
],
[
209,
"K"
],
[
210,
"K"
],
[
211,
"K"
],
[
217,
"K"
],
[
220,
"K"
],
[
228,
"K"
],
[
230,
"K"
],
[
232,
"K"
],
[
234,
"K"
],
[
248,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "आगरे का पुराना यार",
"intro_hi": "आगरे के दिनों के दोस्त। उनके नाम के ख़तों में मुग़ल दिल्ली के आख़िरी रौशन बरस हैं।"
},
{
"id": "aram",
"g": "friends",
"name": "Munshi Shiv Narain ‘Aram’",
"dev": "मुंशी शिव नारायण ‘आराम’",
"yrs": "",
"tag": "Young admirer in Agra",
"intro": "An Agra youngster who collected Ghalib's Urdu ghazals for printing; Ghalib calls him “barkhurdar”.",
"pic": "The Taj Mahal from the garden, 1865",
"img": "series/ghalib/people/aram.jpg",
"links": [
"haqir"
],
"eps": [
[
237,
"K"
],
[
241,
"K"
],
[
242,
"K"
],
[
255,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "आगरे का नौजवान चाहने वाला",
"intro_hi": "आगरे का एक नौजवान जिसने ग़ालिब की उर्दू ग़ज़लें छपवाने को जमा कीं; ग़ालिब उसे “बरख़ुरदार” कहते हैं।"
},
{
"id": "mehr",
"g": "friends",
"name": "Mirza Hatim Ali ‘Mehr’",
"dev": "मिर्ज़ा हातिम अली ‘मेह्र’",
"yrs": "",
"tag": "Agra poet and friend",
"intro": "Poet of Agra and a friend of Tafta. Ghalib's letters to him mix comfort with jokes.",
"pic": "Gateway to the Taj Mahal, 1796",
"img": "series/ghalib/people/mehr.jpg",
"links": [
"tafta",
"haqir"
],
"eps": [
[
234,
"K"
],
[
236,
"K"
],
[
237,
"K"
],
[
242,
"K"
],
[
256,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "आगरे के शायर, दोस्त",
"intro_hi": "आगरे के शायर और तफ़्ता के दोस्त। उनके नाम ग़ालिब के ख़तों में तसल्ली भी है, मज़ाक़ भी।"
},
{
"id": "suroor",
"g": "friends",
"name": "Chaudhri Abdul Ghafoor ‘Suroor’",
"dev": "चौधरी अब्दुल ग़फ़ूर ‘सुरूर’",
"yrs": "",
"tag": "Friend in Marehra",
"intro": "A gentleman of Marehra who wrote often. To him Ghalib explains why a dead man cannot write poems.",
"pic": "Persian calligraphy, a quatrain on patience",
"img": "series/ghalib/people/suroor.jpg",
"links": [],
"eps": [
[
240,
"K"
],
[
247,
"K"
],
[
248,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "मारहरे के दोस्त",
"intro_hi": "मारहरे के एक शरीफ़ जो अक्सर लिखते। उन्हीं को ग़ालिब समझाते हैं कि मुर्दा शेर नहीं कह सकता।"
},
{
"id": "bekhabar",
"g": "friends",
"name": "Khwaja Ghulam Ghaus Khan ‘Bekhabar’",
"dev": "ख़्वाजा ग़ुलाम ग़ौस ख़ाँ ‘बेख़बर’",
"yrs": "",
"tag": "Friend in the British office",
"intro": "A senior munshi in the Lieutenant-Governor's office who helped with Ghalib's pension petitions.",
"pic": "Metcalfe House, Delhi, 1843",
"img": "series/ghalib/people/bekhabar.jpg",
"links": [],
"eps": [
[
238,
"K"
],
[
245,
"K"
],
[
249,
"K"
],
[
257,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "अंग्रेज़ी दफ़्तर में दोस्त",
"intro_hi": "लेफ़्टिनेंट गवर्नर के दफ़्तर के बड़े मुंशी, जिन्होंने ग़ालिब की पेंशन की अर्ज़ियों में मदद की।"
},
{
"id": "najaf",
"g": "friends",
"name": "Hakim Ghulam Najaf Khan",
"dev": "हकीम ग़ुलाम नजफ़ ख़ाँ",
"yrs": "",
"tag": "Doctor and dear pupil",
"intro": "A Delhi physician close to Ghalib. Letters to him joke about marriage as a life sentence.",
"pic": "A medical treatise of the period",
"img": "series/ghalib/people/najaf.jpg",
"links": [],
"eps": [
[
233,
"K"
],
[
234,
"K"
],
[
235,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "हकीम और प्यारे शागिर्द",
"intro_hi": "दिल्ली के हकीम, ग़ालिब के क़रीबी। उनके नाम के ख़तों में शादी को उम्रक़ैद कहने वाला मज़ाक़ है।"
},
{
"id": "sayyah",
"g": "friends",
"name": "Mian Dad Khan ‘Sayyah’",
"dev": "मियाँ दाद ख़ाँ ‘सय्याह’",
"yrs": "",
"tag": "The travelling pupil",
"intro": "A pupil who wandered far and wrote back. Ghalib's letters to him run to his last years.",
"pic": "Bullock cart in Delhi, 1863",
"img": "series/ghalib/people/sayyah.jpg",
"links": [],
"eps": [
[
248,
"K"
],
[
255,
"K"
],
[
258,
"K"
]
],
"more": "A pamphlet in the Qate-e-Burhan controversy, Lataif-e-Ghaibi (1864), was published under his name; it is generally thought to be Ghalib's own.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "घुमक्कड़ शागिर्द",
"intro_hi": "एक शागिर्द जो दूर-दूर घूमता और ख़त लिखता। उसके नाम ख़त ग़ालिब के आख़िरी बरसों तक चलते हैं।",
"more_hi": "क़ाते-ए-बुरहान के झगड़े में एक पर्चा, ‘लताइफ़-ए-ग़ैबी’ (1864), इनके नाम से छपा; माना जाता है कि वो ख़ुद ग़ालिब का लिखा था।"
},
{
"id": "shafaq",
"g": "friends",
"name": "Nawab Anwaruddaula ‘Shafaq’",
"dev": "नवाब अनवरुद्दौला ‘शफ़क़’",
"yrs": "",
"tag": "Friend in Kalpi",
"intro": "A Persian poet-nobleman. To him Ghalib describes the five armies that fell on Delhi.",
"pic": "The Red Fort and Salimgarh, 1858",
"img": "series/ghalib/people/shafaq.jpg",
"links": [],
"eps": [
[
244,
"K"
],
[
246,
"K"
],
[
247,
"K"
],
[
253,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "कालपी के दोस्त",
"intro_hi": "फ़ारसी के शायर-रईस। उन्हीं को ग़ालिब बताते हैं कि दिल्ली पर पाँच लश्कर टूटे।"
},
{
"id": "husain_mirza",
"g": "friends",
"name": "Nawab Husain Mirza",
"dev": "नवाब हुसैन मिर्ज़ा",
"yrs": "",
"tag": "Friend who kept his verses",
"intro": "A Delhi friend who, with Ziauddin, wrote down whatever Ghalib recited. Setting of the Ramazan paan story.",
"pic": "Emperor's Eid procession, 1843",
"img": "series/ghalib/people/husain_mirza.jpg",
"links": [
"ziauddin"
],
"eps": [
[
207,
"Q"
],
[
236,
"K"
],
[
238,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "दोस्त, जो शेर लिख लेते",
"intro_hi": "दिल्ली के दोस्त जो ज़ियाउद्दीन के साथ ग़ालिब का कहा हुआ लिख लेते। रमज़ान वाले पान के क़िस्से की जगह इन्हीं का घर।"
},
{
"id": "azurda",
"g": "friends",
"name": "Mufti Sadruddin ‘Azurda’",
"dev": "मुफ़्ती सदरुद्दीन ‘आज़ुर्दा’",
"yrs": "1789–1868",
"tag": "Judge and friend",
"intro": "Chief judge of Delhi, scholar and poet, and one of Ghalib's closest friends. Ghalib joked that no Mufti sits in God's court.",
"pic": "The Jama Masjid, Delhi, 1858",
"img": "series/ghalib/people/azurda.jpg",
"links": [
"shefta"
],
"eps": [
[
180,
"Q"
],
[
234,
"K"
],
[
241,
"K"
],
[
243,
"K"
],
[
256,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "क़ाज़ी और दोस्त",
"intro_hi": "दिल्ली के सदरुस्सुदूर, आलिम और शायर, ग़ालिब के सबसे क़रीबी दोस्तों में। ग़ालिब ने मज़ाक़ किया कि ख़ुदा के दरबार में कोई मुफ़्ती नहीं बैठा।"
},
{
"id": "shefta",
"g": "friends",
"name": "Nawab Mustafa Khan ‘Shefta’",
"dev": "नवाब मुस्तफ़ा ख़ाँ ‘शेफ़्ता’",
"yrs": "1809–1869",
"tag": "Friend and critic",
"intro": "Poet, critic and nobleman whose praise mattered to Ghalib. Jailed after 1857; Ghalib ran to Meerut for him.",
"pic": "Safdarjung's tomb, Delhi, 1858",
"img": "series/ghalib/people/shefta.jpg",
"links": [
"azurda"
],
"eps": [
[
183,
"g"
],
[
235,
"K"
],
[
243,
"K"
]
],
"more": "Ghalib's friendship with him dates from about 1832. When Ghalib was jailed in 1847, Shefta was the one friend who stayed loyal; in the Qate-e-Burhan quarrel of the 1860s only he and Hali backed Ghalib.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "दोस्त और नक़्क़ाद",
"intro_hi": "शायर, नक़्क़ाद और रईस, जिनकी दाद ग़ालिब के लिए मायने रखती थी। 1857 के बाद क़ैद हुए; ग़ालिब उनके लिए मेरठ दौड़े।",
"more_hi": "दोस्ती 1832 के आसपास शुरू हुई। 1847 में ग़ालिब जेल गए तो शेफ़्ता अकेले दोस्त थे जो साथ खड़े रहे; 1860 के दशक के क़ाते-ए-बुरहान झगड़े में सिर्फ़ वो और हाली ग़ालिब के साथ थे।"
},
{
"id": "razi",
"g": "friends",
"name": "Hakim Raziuddin Khan",
"dev": "हकीम रज़ीउद्दीन ख़ाँ",
"yrs": "d. 1857",
"tag": "Friend who hated mangoes",
"intro": "The friend in the mango story, who disliked mangoes. Shot in the killings of 1857.",
"pic": "Mango sellers, 19th century",
"img": "series/ghalib/people/razi.jpg",
"links": [],
"eps": [
[
187,
"Q"
],
[
244,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "आम न खाने वाले दोस्त",
"intro_hi": "आम वाले क़िस्से के दोस्त, जिन्हें आम पसंद नहीं थे। 1857 के क़त्ल-ए-आम में गोली से मारे गए।"
},
{
"id": "karamat",
"g": "friends",
"name": "Maulvi Karamat Ali",
"dev": "मौलवी करामत अली",
"yrs": "",
"tag": "Asked whose verse it was",
"intro": "Ghalib wrote to him sorting out which verses were truly his and which were Lucknow poets'.",
"pic": "Persian calligraphy by Mir Imad",
"img": "series/ghalib/people/karamat.jpg",
"links": [
"nasikh"
],
"eps": [
[
256,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "पूछा, ये शेर किसका",
"intro_hi": "उन्हें लिखकर ग़ालिब ने छाँटा कि कौन से शेर सच में उनके हैं और कौन से लखनऊ के शायरों के।"
},
{
"id": "aziz",
"g": "friends",
"name": "Azizuddin",
"dev": "अज़ीज़ुद्दीन",
"yrs": "",
"tag": "Friend away from Delhi",
"intro": "Ghalib's letter to him walks through the lampless, empty lanes of Delhi in 1858.",
"pic": "A gateway of Delhi, c.1860",
"img": "series/ghalib/people/aziz.jpg",
"links": [],
"eps": [
[
234,
"K"
],
[
253,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "दिल्ली से दूर दोस्त",
"intro_hi": "उनके नाम ग़ालिब का ख़त 1858 की बिना चिराग़ की, सूनी दिल्ली की गलियों में घुमाता है।"
},
{
"id": "baqar",
"g": "friends",
"name": "Maulvi Muhammad Baqar",
"dev": "मौलवी मुहम्मद बाक़र",
"yrs": "d. 1857",
"tag": "Editor, Zauq's man",
"intro": "Editor of the Delhi Urdu Akhbar and a devotee of Zauq. Executed in 1857.",
"pic": "Delhi before the siege, 1858",
"img": "series/ghalib/people/baqar.jpg",
"links": [
"zauq"
],
"eps": [
[
240,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "अख़बार वाले, ज़ौक़ के मुरीद",
"intro_hi": "‘देहली उर्दू अख़बार’ के एडिटर और ज़ौक़ के अक़ीदतमंद। 1857 में फाँसी दी गई।"
},
{
"id": "zauq",
"g": "rivals",
"name": "Shaikh Ibrahim ‘Zauq’",
"dev": "शेख़ इब्राहीम ‘ज़ौक़’",
"yrs": "1789–1854",
"tag": "The royal rival",
"intro": "Poet-laureate and master of Zafar. Simpler and more popular than Ghalib in their day; Ghalib took his place only after Zauq died.",
"pic": "The Diwan-i-Khas, Red Fort, 1843",
"img": "series/ghalib/people/zauq.jpg",
"links": [
"zafar",
"baqar",
"momin"
],
"eps": [
[
186,
"Z"
],
[
240,
"K"
]
],
"more": "Born in Delhi to a poor soldier's family, he rose to teach Zafar from his princely days, on ₹4 a month at first. Zafar gave him the title Khaqani-e-Hind. In his day he was the more popular poet, with a smoother flow; Ghalib the deeper thinker. Much of his work was lost in 1857. He died on 16 November 1854, and his grave is in Delhi.",
"src": [
[
"Mohammad Ibrahim Zauq, Wikipedia",
"https://en.wikipedia.org/wiki/Mohammad_Ibrahim_Zauq"
],
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "शाही हरीफ़",
"intro_hi": "मलिकुश्शुअरा और ज़फ़र के उस्ताद। अपने दौर में ग़ालिब से ज़्यादा मशहूर और आसान; ग़ालिब को उनकी जगह ज़ौक़ के जाने के बाद मिली।",
"more_hi": "दिल्ली के एक ग़रीब सिपाही के घर पैदा हुए, और ज़फ़र को शहज़ादगी के दिनों से पढ़ाया, पहले चार रुपये महीने पर। ज़फ़र ने ‘ख़ाक़ानी-ए-हिंद’ का ख़िताब दिया। अपने वक़्त में वो ज़्यादा मक़बूल थे, रवानी में बढ़कर; ग़ालिब ज़्यादा गहरे सोचने वाले। उनका बहुत कलाम 1857 में खो गया। 16 नवंबर 1854 को गुज़रे; क़ब्र दिल्ली में है।"
},
{
"id": "momin",
"g": "rivals",
"name": "Momin Khan ‘Momin’",
"dev": "मोमिन ख़ाँ ‘मोमिन’",
"yrs": "1800–1851",
"tag": "Admired rival",
"intro": "The third great Delhi poet of the age. Ghalib is said to have offered his whole diwan for one of Momin's verses.",
"pic": "Persian calligraphy",
"img": "series/ghalib/people/momin.jpg",
"links": [
"zauq"
],
"eps": [],
"more": "When Ghalib was jailed in 1847, Momin is said to have petitioned for his release.",
"src": [
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "जिन्हें ग़ालिब भी मानते",
"intro_hi": "उस दौर के दिल्ली के तीसरे बड़े शायर। कहते हैं ग़ालिब ने मोमिन के एक शेर के बदले अपना पूरा दीवान देने की बात कही।",
"more_hi": "कहा जाता है कि 1847 में ग़ालिब जेल गए तो मोमिन ने उनकी रिहाई के लिए अर्ज़ी दी।"
},
{
"id": "nasikh",
"g": "rivals",
"name": "Imam Bakhsh ‘Nasikh’",
"dev": "इमाम बख़्श ‘नासिख़’",
"yrs": "d. 1838",
"tag": "Lucknow master",
"intro": "Leading poet of Lucknow. Ghalib paid him respect in a sher, and guessed that verses passed off as his own were probably Nasikh's.",
"pic": "Qadam Rasul, Lucknow, 1858",
"img": "series/ghalib/people/nasikh.jpg",
"links": [
"mir",
"karamat"
],
"eps": [
[
139,
"g"
],
[
256,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "लखनऊ के उस्ताद",
"intro_hi": "लखनऊ के बड़े शायर। ग़ालिब ने एक शेर में उन्हें अदब दिया, और अंदाज़ा लगाया कि उनके नाम से चल रहे कुछ शेर असल में नासिख़ के होंगे।"
},
{
"id": "hali",
"g": "rivals",
"name": "Altaf Husain ‘Hali’",
"dev": "अल्ताफ़ हुसैन ‘हाली’",
"yrs": "1837–1914",
"tag": "Pupil and biographer",
"intro": "Ghalib's young pupil, whose Yadgar-e-Ghalib (1897) is the first life of the poet.",
"pic": "A Delhi interior, c.1860",
"img": "series/ghalib/people/hali.jpg",
"links": [],
"eps": [],
"more": "He and Shefta were the only ones who supported Ghalib's side in the Qate-e-Burhan controversy. His Yadgar-e-Ghalib is the main early source for many of the stories about Ghalib.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "शागिर्द और सवानेह-निगार",
"intro_hi": "ग़ालिब के नौजवान शागिर्द, जिनकी ‘यादगार-ए-ग़ालिब’ (1897) शायर की पहली जीवनी है।",
"more_hi": "क़ाते-ए-बुरहान के झगड़े में सिर्फ़ वो और शेफ़्ता ग़ालिब के साथ थे। ग़ालिब के बहुत से क़िस्सों का पहला ज़रिया उनकी ‘यादगार-ए-ग़ालिब’ ही है।"
},
{
"id": "mir",
"g": "masters",
"name": "Mir Taqi ‘Mir’",
"dev": "मीर तक़ी ‘मीर’",
"yrs": "1723–1810",
"tag": "The master before him",
"intro": "The great Urdu poet of the 1700s. Ghalib: “You are not the only master of Rekhta, Ghalib; they say there was once a Mir.”",
"pic": "Persian calligraphy folio",
"img": "series/ghalib/people/mir.jpg",
"links": [
"dard",
"nasikh"
],
"eps": [
[
139,
"g"
],
[
194,
"g"
]
],
"more": "Mir died in 1810, the year Ghalib married. A story that Mir heard the boy's verse and predicted greatness is famous, but doubtful.",
"src": [
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
],
[
"The tale of Mir and Ghalib, Rekhta",
"https://rekhta.org/scholar/the-tale-of-mir-and-ghalib-did-mir-really-make-a-prediction-during-ghalib-s-childhood/"
]
],
"tag_hi": "उनसे पहले के उस्ताद",
"intro_hi": "1700 के दशक के उर्दू के महान शायर। ग़ालिब: “रेख़्ते के तुम्हीं उस्ताद नहीं हो ‘ग़ालिब’, कहते हैं अगले ज़माने में कोई ‘मीर’ भी था।”",
"more_hi": "मीर 1810 में गुज़रे, जिस बरस ग़ालिब की शादी हुई। ये क़िस्सा मशहूर है कि मीर ने लड़के के शेर सुनकर बड़ा शायर बनने की पेशीनगोई की, मगर इस पर शक है।"
},
{
"id": "dard",
"g": "masters",
"name": "Khwaja Mir ‘Dard’",
"dev": "ख़्वाजा मीर ‘दर्द’",
"yrs": "1721–1785",
"tag": "Sufi poet of Delhi",
"intro": "Delhi's Sufi master-poet. Ghalib quotes his verse in a letter.",
"pic": "Dervishes before divines, Mughal painting",
"img": "series/ghalib/people/dard.jpg",
"links": [
"mir"
],
"eps": [
[
241,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "दिल्ली के सूफ़ी शायर",
"intro_hi": "दिल्ली के सूफ़ी उस्ताद-शायर। ग़ालिब एक ख़त में उनका शेर लिखते हैं।"
},
{
"id": "bedil",
"g": "masters",
"name": "Abdul Qadir ‘Bedil’",
"dev": "अब्दुल क़ादिर ‘बेदिल’",
"yrs": "1642–1720",
"tag": "His model in youth",
"intro": "Persian poet of Delhi whose difficult imagery shaped young Ghalib. Chapter 2 is named after his shadow.",
"pic": "Persian calligraphy",
"img": "series/ghalib/people/bedil.jpg",
"links": [],
"eps": [
[
13,
"g"
],
[
35,
"g"
],
[
42,
"g"
],
[
73,
"g"
],
[
82,
"Z"
],
[
88,
"g"
],
[
235,
"K"
],
[
248,
"K"
]
],
"more": "With Saib Tabrizi, Bedil was the model for the dense, image-packed style of Ghalib's early divans (c.1816–1825).",
"src": [
[
"Life of Ghalib, Wikipedia",
"https://en.wikipedia.org/wiki/Life_of_Ghalib"
]
],
"tag_hi": "जवानी का आदर्श",
"intro_hi": "दिल्ली के फ़ारसी शायर, जिनकी पेचीदा तस्वीरों ने नौजवान ग़ालिब को गढ़ा। दूसरा अध्याय उन्हीं के साये के नाम है।",
"more_hi": "साइब तबरेज़ी के साथ बेदिल ही ग़ालिब के शुरुआती दीवानों (1816–1825) के घने अंदाज़ का नमूना थे।"
},
{
"id": "saadi",
"g": "masters",
"name": "Saadi of Shiraz",
"dev": "सादी शीराज़ी",
"yrs": "c.1210–1291",
"tag": "Persian classic",
"intro": "Author of the Bustan and Gulistan. Ghalib asks what fame ever gave Saadi.",
"pic": "Persian verses, calligraphy",
"img": "series/ghalib/people/saadi.jpg",
"links": [
"urfi"
],
"eps": [
[
249,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "फ़ारसी का क्लासिक",
"intro_hi": "‘बोस्ताँ’ और ‘गुलिस्ताँ’ के लेखक। ग़ालिब पूछते हैं कि शोहरत ने सादी को क्या दिया।"
},
{
"id": "urfi",
"g": "masters",
"name": "Urfi Shirazi",
"dev": "उर्फ़ी शीराज़ी",
"yrs": "1555–1591",
"tag": "Persian master",
"intro": "A Persian poet at Akbar's court, famous for his qasidas. Ghalib uses him to joke about fame.",
"pic": "Nastaliq quatrain",
"img": "series/ghalib/people/urfi.jpg",
"links": [
"saadi",
"zahuri"
],
"eps": [
[
249,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "फ़ारसी के उस्ताद",
"intro_hi": "अकबर के दरबार के फ़ारसी शायर, क़सीदों के लिए मशहूर। ग़ालिब शोहरत पर तंज़ में उनका नाम लेते हैं।"
},
{
"id": "zahuri",
"g": "masters",
"name": "Zahuri",
"dev": "ज़ुहूरी",
"yrs": "d. 1616",
"tag": "Persian master",
"intro": "A Persian poet of the Deccan. Ghalib measures himself against him and quotes him on a point of grammar.",
"pic": "Persian manuscript page",
"img": "series/ghalib/people/zahuri.jpg",
"links": [
"urfi"
],
"eps": [
[
155,
"g"
],
[
256,
"K"
]
],
"more": "",
"src": [],
"tag_hi": "फ़ारसी के उस्ताद",
"intro_hi": "दकन के फ़ारसी शायर। ग़ालिब ख़ुद को उनके मुक़ाबले रखते हैं, और व्याकरण की एक बात में उनका हवाला देते हैं।"
},
{
"id": "nizamuddin",
"g": "masters",
"name": "Nizamuddin Auliya",
"dev": "निज़ामुद्दीन औलिया",
"yrs": "1238–1325",
"tag": "Where he rests",
"intro": "The great Sufi saint of Delhi. Ghalib is buried near his shrine, and Umrao Begum beside him.",
"pic": "Nizamuddin's tomb, c.1860",
"img": "series/ghalib/people/nizamuddin.jpg",
"links": [
"umrao"
],
"eps": [
[
259,
"Z"
]
],
"more": "Ghalib was buried at Nizamuddin, in the graveyard of the Loharu family, on 15 February 1869. The present tomb was built in 1955.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "जहाँ वो सोए हैं",
"intro_hi": "दिल्ली के महान सूफ़ी बुज़ुर्ग। ग़ालिब उनकी दरगाह के पास दफ़न हैं, और उमराव बेगम उनके पास।",
"more_hi": "15 फ़रवरी 1869 को ग़ालिब निज़ामुद्दीन में लोहारू ख़ानदान के क़ब्रिस्तान में दफ़न हुए। आज का मक़बरा 1955 में बना।"
},
{
"id": "majnun",
"g": "legends",
"name": "Laila & Majnun",
"dev": "लैला-मजनूँ",
"yrs": "",
"tag": "Love's madness",
"intro": "Qais went mad for Laila and wandered the desert. In Ghalib he is the model of the lover who breaks with the world.",
"pic": "Majnun with the wild animals, Persian painting",
"img": "series/ghalib/people/majnun.jpg",
"links": [
"farhad"
],
"eps": [
[
5,
"g"
],
[
11,
"g"
],
[
31,
"g"
],
[
37,
"g"
],
[
43,
"g"
],
[
47,
"g"
],
[
53,
"g"
],
[
85,
"g"
],
[
100,
"g"
],
[
102,
"g"
],
[
103,
"g"
],
[
110,
"g"
],
[
116,
"g"
],
[
121,
"g"
],
[
131,
"g"
],
[
132,
"g"
],
[
195,
"g"
],
[
209,
"g"
],
[
223,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "इश्क़ का जुनून",
"intro_hi": "क़ैस लैला के इश्क़ में दीवाना होकर सहरा में भटका। ग़ालिब के यहाँ वो उस आशिक़ का नमूना है जो दुनिया से नाता तोड़ ले।"
},
{
"id": "farhad",
"g": "legends",
"name": "Farhad & Shirin",
"dev": "फ़रहाद-शीरीं",
"yrs": "",
"tag": "The mountain-cutter",
"intro": "Farhad cut through a mountain for Shirin and died of the lie that she was dead. Ghalib calls him Kohkan and teases him.",
"pic": "Lovers, Indian painting, 18th century",
"img": "series/ghalib/people/farhad.jpg",
"links": [
"majnun"
],
"eps": [
[
24,
"g"
],
[
27,
"g"
],
[
43,
"g"
],
[
68,
"g"
],
[
73,
"g"
],
[
78,
"g"
],
[
131,
"g"
],
[
132,
"g"
],
[
154,
"g"
],
[
176,
"g"
],
[
194,
"g"
],
[
197,
"g"
],
[
209,
"g"
],
[
216,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "पहाड़ काटने वाला",
"intro_hi": "फ़रहाद ने शीरीं के लिए पहाड़ काटा और उसके मरने के झूठ पर जान दे दी। ग़ालिब उसे कोहकन कहकर छेड़ते हैं।"
},
{
"id": "khizr",
"g": "legends",
"name": "Khizr & Sikandar",
"dev": "ख़िज़्र, सिकंदर",
"yrs": "",
"tag": "The eternal guide",
"intro": "Khizr, the immortal guide, led Alexander to the water of life. Ghalib asks what good endless life is.",
"pic": "Khwaja Khizr, Indian painting, c.1760",
"img": "series/ghalib/people/khizr.jpg",
"links": [],
"eps": [
[
35,
"g"
],
[
37,
"g"
],
[
87,
"g"
],
[
180,
"g"
],
[
193,
"g"
],
[
195,
"g"
],
[
198,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "हमेशा का रहनुमा",
"intro_hi": "अमर रहनुमा ख़िज़्र, जो सिकंदर को आब-ए-हयात तक ले गए। ग़ालिब पूछते हैं, अनंत उम्र का क्या फ़ायदा।"
},
{
"id": "yusuf",
"g": "legends",
"name": "Yusuf & Zulaikha",
"dev": "यूसुफ़-ज़ुलेख़ा",
"yrs": "",
"tag": "Beauty itself",
"intro": "Joseph, so beautiful he was sold and jailed, and Zulaikha who loved him. Ghalib also punned on his brother's name.",
"pic": "The dream of Zulaikha, Mughal painting",
"img": "series/ghalib/people/yusuf.jpg",
"links": [
"yusuf_bro"
],
"eps": [
[
4,
"g"
],
[
31,
"g"
],
[
47,
"g"
],
[
52,
"g"
],
[
150,
"g"
],
[
159,
"g"
],
[
194,
"g"
],
[
209,
"g"
],
[
214,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "हुस्न ख़ुद",
"intro_hi": "यूसुफ़, इतने हसीन कि बेचे गए, क़ैद हुए; और ज़ुलेख़ा जो उन पर फ़िदा थी। ग़ालिब ने अपने भाई के नाम पर भी इससे खेल किया।"
},
{
"id": "jamshed",
"g": "legends",
"name": "Jamshed",
"dev": "जमशेद",
"yrs": "",
"tag": "The cup that showed the world",
"intro": "Persian king whose cup (jaam-e-jam) showed the whole world. Ghalib would rather have a clay cup of wine.",
"pic": "Dervishes at a hermitage, Mughal painting",
"img": "series/ghalib/people/jamshed.jpg",
"links": [],
"eps": [
[
197,
"g"
],
[
224,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "दुनिया दिखाने वाला प्याला",
"intro_hi": "ईरान का बादशाह जिसका जाम पूरी दुनिया दिखाता था। ग़ालिब को मिट्टी का प्याला और शराब ज़्यादा प्यारी।"
},
{
"id": "isa",
"g": "legends",
"name": "Isa (Jesus), the Masiha",
"dev": "ईसा, मसीहा",
"yrs": "",
"tag": "Breath that heals",
"intro": "His breath raised the dead. For Ghalib the beloved's lips are the Masiha, and still don't cure him.",
"pic": "Angels feed Jesus, Mughal painting",
"img": "series/ghalib/people/isa.jpg",
"links": [],
"eps": [
[
57,
"g"
],
[
71,
"g"
],
[
115,
"g"
],
[
163,
"g"
],
[
223,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "साँस जो शिफ़ा दे",
"intro_hi": "उनकी साँस मुर्दे जिला देती थी। ग़ालिब के लिए महबूब के होंठ मसीहा हैं, और फिर भी शिफ़ा नहीं देते।"
},
{
"id": "musa",
"g": "legends",
"name": "Musa at Mount Tur",
"dev": "मूसा, कोह-ए-तूर",
"yrs": "",
"tag": "The lightning on the mountain",
"intro": "Moses asked to see God and the mountain burned. Ghalib wishes the lightning had fallen on him.",
"pic": "A kneeling holy man, 1558",
"img": "series/ghalib/people/musa.jpg",
"links": [],
"eps": [
[
133,
"g"
],
[
170,
"g"
],
[
207,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "पहाड़ पर बिजली",
"intro_hi": "मूसा ने ख़ुदा को देखना चाहा और तूर का पहाड़ जल गया। ग़ालिब चाहते हैं कि बिजली उन पर गिरती।"
},
{
"id": "adam",
"g": "legends",
"name": "Adam",
"dev": "आदम",
"yrs": "",
"tag": "Thrown out of paradise",
"intro": "“We've heard of Adam leaving Eden, but I left your lane far more disgraced.”",
"pic": "An angel, Mughal painting",
"img": "series/ghalib/people/adam.jpg",
"links": [],
"eps": [
[
224,
"g"
]
],
"more": "",
"src": [],
"tag_hi": "जन्नत से निकाले गए",
"intro_hi": "“निकलना ख़ुल्द से आदम का सुनते आए हैं लेकिन, बहुत बे-आबरू होकर तेरे कूचे से हम निकले।”"
}
];
