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
"pic": "The courtyard of Ghalib ki Haveli, Ballimaran — the home they shared",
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
"more": "Izzat-un-Nisa Begum came from a prosperous Kashmiri family settled in Agra. After her husband was killed she did not raise the children alone and poor, as an orphan's story might suggest: she brought them up in her own father's well-to-do household, and Ghalib's childhood was comfortable, full of the kites, chess and company of a wealthy Agra home. That early ease, and the pension lost when the shelter ended, shadowed the money troubles of all his later life.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "वालिदा",
"intro_hi": "आगरे के एक खाते-पीते कश्मीरी घराने से। शौहर के बाद बच्चों को आगरे में अपने मायके में पाला।",
"more_hi": "इज़्ज़त-उन-निसा बेगम आगरा में बसे एक ख़ुशहाल कश्मीरी ख़ानदान से थीं। शौहर के क़त्ल के बाद उन्होंने बच्चों को तन्हा और ग़रीबी में नहीं पाला, जैसा यतीमी का क़िस्सा सुझाए — उन्होंने उन्हें अपने वालिद के मालदार घराने में पाला, और ग़ालिब का बचपन आसूदा रहा, एक दौलतमंद आगरा घर की पतंगों, शतरंज और सोहबत से भरा। वही शुरुआती आसाइश, और जो वज़ीफ़ा उस पनाह के ख़त्म होने पर छूटा, उनकी सारी बाद की ज़िंदगी की माली उलझनों पर साया डालता रहा।"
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
"more": "Mulla Abdus Samad is the Persian teacher Ghalib credited with his learning — a traveller said to have been born a Zoroastrian named Hurmuzd, turned Muslim, who reached Agra around 1811 and taught the boy for about two years. Scholars have long doubted whether he existed at all: some think Ghalib half-invented a glamorous master to explain a gift he would rather not trace to ordinary schooling. Real or imagined, the figure tells us how Ghalib wished his Persian to be seen — as something handed down by a rare wanderer, not learned at a desk.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "फ़ारसी के उस्ताद",
"intro_hi": "एक ईरानी मुसाफ़िर, पहले पारसी फिर मुसलमान, जिनके बारे में कहा जाता है कि 1811 में आगरे आए और दो बरस लड़के को फ़ारसी पढ़ाई।",
"more_hi": "मुल्ला अब्दुस्समद वो फ़ारसी उस्ताद हैं जिन्हें ग़ालिब अपने इल्म का सबब बताते थे — एक सय्याह, कहा जाता है कि पैदाइशी ज़रतुश्ती 'हुरमुज़द' थे, फिर मुसलमान हुए, जो क़रीब 1811 में आगरा पहुँचे और लड़के को दो बरस पढ़ाया। अहल-ए-इल्म मुद्दत से शक करते हैं कि वो थे भी या नहीं — कुछ समझते हैं कि ग़ालिब ने एक पुरशकोह उस्ताद आधा ख़ुद गढ़ लिया, ताकि उस देन को समझा सकें जिसे वो मामूली मकतब से जोड़ना न चाहते थे। हक़ीक़ी हों या ख़याली, यह किरदार बताता है कि ग़ालिब अपनी फ़ारसी को कैसे देखा जाना चाहते थे — एक नादिर सय्याह की सौंपी हुई चीज़, न कि मेज़ पर सीखी हुई।"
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
"more": "Maulvi Muhammad Muazzam kept a maktab, a traditional school, in Agra, and it is remembered as the place where the boy still called Asad first bent over Persian letters. Little else is known of him, which is itself the point: before the famous wandering tutor and the legend of a gifted child, there was an ordinary Agra schoolmaster and the ordinary first grind of the alphabet.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "आगरे के पहले उस्ताद",
"intro_hi": "आगरे के आलिम, जिनके मकतब में नन्हे असद ने पहले-पहल फ़ारसी पढ़ी।",
"more_hi": "मौलवी मुहम्मद मुअज़्ज़म आगरा में एक मकतब, एक रिवायती मदरसा चलाते थे, और उसे उस जगह के तौर पर याद किया जाता है जहाँ वो लड़का, जो तब तक 'असद' कहलाता था, पहली बार फ़ारसी हुरूफ़ पर झुका। उनके बारे में और कुछ ख़ास मालूम नहीं, और यही असल बात है — मशहूर सय्याह उस्ताद और बाप्रतिभा बच्चे की दास्तान से पहले, एक मामूली आगरा का उस्ताद था और हुरूफ़ की मामूली पहली मशक़्क़त।"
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
"more": "Mirza Fakhru became Zafar's heir after his elder brothers were gone, and in 1853 the British recognised him as successor — on their own terms, which chipped further at what the throne would mean. He studied verse with Ghalib and paid him ₹400 a year. Then cholera took him in 1856, barely two years into the arrangement, and the succession fell open again — the opening Zinat Mahal pressed hard for her own son, in the last, fraught season before 1857 swept the question away entirely.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "वली-अहद",
"intro_hi": "ज़फ़र के वारिस, जो ग़ालिब को चार सौ सालाना देते थे और उनसे शेर की इस्लाह लेते थे। 1856 में हैज़े से गुज़र गए।",
"more_hi": "मिर्ज़ा फ़ख़रू अपने बड़े भाइयों के जाने के बाद ज़फ़र के वली-अहद बने, और 1853 में अंग्रेज़ों ने उन्हें जाँनशीन माना — अपनी शर्तों पर, जिसने तख़्त के मअनी को और घटा दिया। वो ग़ालिब से शेर की तालीम लेते और उन्हें साल के ₹400 देते। फिर 1856 में हैज़े ने उन्हें ले लिया, इस बंदोबस्त के मुश्किल से दो बरस बाद, और जाँनशीनी का सवाल फिर खुल गया — वही मौक़ा जिसे ज़ीनत महल ने अपने बेटे के लिए ज़ोर से दबाया, 1857 से ठीक पहले के उस तनावभरे मौसम में, जिसके बाद यह सवाल ही बह गया।"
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
"more": "Miyan Kale Sahib — Maulana Nasiruddin — was a revered elder of Delhi in whose house Ghalib took shelter after his release from jail in 1847, a low point he never quite stopped feeling. The trust ran deep enough that in 1857, when the city turned to fire and looting, Umrao Begum sent the family's valuables to Kale Sahib's house as the safest place she knew. They were lost there all the same — one small line in the year's enormous ledger of loss.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "जिन्होंने पनाह दी",
"intro_hi": "एक बुज़ुर्ग (मौलाना नसीरुद्दीन), जिनके घर ग़ालिब 1847 में जेल से छूटकर रहे। 1857 में उमराव बेगम ने घर का क़ीमती सामान वहीं भेजा, और वो लुट गया।",
"more_hi": "मियाँ काले साहब — मौलाना नसीरुद्दीन — दिल्ली के एक मोअज़्ज़ज़ बुज़ुर्ग थे, जिनके घर में ग़ालिब ने 1847 की क़ैद से रिहाई के बाद पनाह ली, एक ऐसा बुरा वक़्त जिसका एहसास उन्हें मुद्दत तक रहा। भरोसा इतना गहरा था कि 1857 में, जब शहर आग और लूट की तरफ़ मुड़ा, उमराव बेगम ने ख़ानदान की क़ीमती चीज़ें काले साहब के घर भेज दीं, जो उन्हें सबसे महफ़ूज़ जगह लगी। फिर भी वो वहीं खो गईं — उस बरस के नुक़सान के बेपनाह हिसाब की एक छोटी-सी सतर।"
},
{
"id": "mahmud",
"g": "friends",
"name": "Hakim Mahmud Khan",
"dev": "हकीम महमूद ख़ाँ",
"yrs": "",
"tag": "Neighbour and landlord",
"intro": "The physician who owned Ghalib's rented house in Ballimaran. In 1857 the Raja of Patiala's guard protected the lane of the Hakims, and Ghalib with it.",
"pic": "Ghalib ki Haveli, his home in Ballimaran, Old Delhi",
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
"more": "Hakim Mahmud Khan owned the rented house in Ballimaran where Ghalib spent his Delhi years, so he was at once landlord and neighbour in the lane of the physicians. That address may have saved Ghalib's life: in the sack of 1857 the Raja of Patiala's men guarded the Hakims' quarter for their own reasons, and the protection that kept the doctors' lane also covered the poet living in it.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "पड़ोसी और मकान-मालिक",
"intro_hi": "वो हकीम जिनका मकान बल्लीमारान में ग़ालिब किराये पर रहते थे। 1857 में पटियाला के राजा के सिपाहियों ने हकीमों की गली की हिफ़ाज़त की, और ग़ालिब भी बचे रहे।",
"more_hi": "हकीम महमूद ख़ाँ का वो किराए का मकान था जहाँ ग़ालिब ने अपने दिल्ली के बरस गुज़ारे, सो वो हकीमों की गली में एक साथ मकान-मालिक और पड़ोसी थे। यह पता शायद ग़ालिब की जान बचा गया — 1857 की तबाही में पटियाला के राजा के आदमियों ने अपने सबब से हकीमों के मोहल्ले की हिफ़ाज़त की, और जिस हिफ़ाज़त ने तबीबों की गली को बचाया, उसी ने उसमें रहने वाले शायर को भी ढाँप लिया।"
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
"more": "Sir Syed Ahmad Khan belonged to the next generation and the next India. When he brought out his careful edition of Abul Fazl's Ain-e-Akbari in 1855 and asked Ghalib for a prefatory poem of praise, Ghalib gave him instead a famous one that pointed away from the Mughal past and toward the new age the English had brought — look at them, not at this old register of a vanished court. The two stayed warm; in 1860 Sir Syed had Ghalib as his guest at Moradabad. Afterwards Sir Syed built the college at Aligarh that carried his modernising mission into the century Ghalib did not live to see.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "नए ज़माने वाला दोस्त",
"intro_hi": "1855 में उन्होंने आईन-ए-अकबरी के अपने एडिशन पर ग़ालिब से तारीफ़ माँगी; ग़ालिब ने नज़्म में कहा कि नए ज़माने को देखो। फिर भी ताल्लुक़ अच्छे रहे, और 1860 में मुरादाबाद में मेज़बानी की।",
"more_hi": "सर सय्यद अहमद ख़ाँ अगली नस्ल और अगले हिंदुस्तान से थे। जब उन्होंने 1855 में अबुल-फ़ज़्ल की 'आईन-ए-अकबरी' का अपना एहतियाती एडिशन निकाला और ग़ालिब से तारीफ़ी मंज़ूम दीबाचा माँगा, तो ग़ालिब ने इसके बजाय एक मशहूर नज़्म दी जो मुग़ल माज़ी से हटकर उस नए दौर की तरफ़ इशारा करती थी जो अंग्रेज़ लाए थे — उन्हें देखो, इस मिटी हुई दरबार की पुरानी बही को नहीं। दोनों में गर्मजोशी क़ायम रही; 1860 में सर सय्यद ने ग़ालिब को मुरादाबाद में मेहमान रखा। आगे चलकर सर सय्यद ने अलीगढ़ का कॉलेज बनाया जिसने उनका तजद्दुद का मिशन उस सदी में ले गया जो ग़ालिब ने नहीं देखी।"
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
"more": "Mirza Muhammad Hasan 'Qateel' was an Indian-born authority on Persian whose followers, during Ghalib's hard Calcutta years around 1828, publicly attacked his Persian usage. Ghalib answered in a poem with a bold and provoking claim: that Persian belonged to the Iranians, and an Indian-born writer like Qateel — however learned — was no final authority on it, least of all over a man of Ghalib's Turkish descent and Persian schooling. The quarrel marked him; the question of who owns a language ran through his sense of himself for years.",
"src": [
[
"A Desertful of Roses: Ghalib timeline (F. W. Pritchett, Columbia University)",
"https://franpritchett.com/00ghalib/about/txt_timeline.html"
]
],
"tag_hi": "कलकत्ते का झगड़ा",
"intro_hi": "फ़ारसी के हिंदुस्तानी आलिम। 1828 में कलकत्ते में उनके शागिर्दों ने ग़ालिब की फ़ारसी पर एतराज़ किए; ग़ालिब ने नज़्म में जवाब दिया कि हिंदुस्तान में पैदा हुए लोग फ़ारसी की सनद नहीं।",
"more_hi": "मिर्ज़ा मुहम्मद हसन 'क़तील' हिंदुस्तान में पैदा हुए फ़ारसी के एक माहिर थे, जिनके पैरोकारों ने ग़ालिब के कठिन कलकत्ता के बरसों में, क़रीब 1828 में, उनके फ़ारसी इस्तेमाल पर सरेआम हमला किया। ग़ालिब ने एक नज़्म में जुरअतमंद और भड़काने वाला दावा किया — कि फ़ारसी ईरानियों की है, और क़तील जैसा हिंदुस्तानी-उल-असल लिखने वाला, चाहे कितना ही आलिम हो, उस पर आख़िरी सनद नहीं, ख़ासकर ग़ालिब जैसे तुर्की-उल-नस्ल और फ़ारसी-तालीमयाफ़्ता शख़्स पर। इस झगड़े ने उन पर निशान छोड़ा; ज़बान किसकी है, यह सवाल बरसों उनके अपने एहसास में दौड़ता रहा।"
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
"more": "Hakim Ahsanullah Khan was Zafar's personal physician and his most trusted counsellor — in effect the hand that ran much of the palace's business, and a useful door for Ghalib into the Red Fort. His closeness to the throne made him a target: in the upheaval of 1857 the rebel soldiers suspected him of leaning to the British, and his house was plundered. He survived the fall of Delhi and later gave evidence at the emperor's trial, a reminder of how tangled loyalty became in that year.",
"src": [],
"tag_hi": "बादशाह के हकीम",
"intro_hi": "ज़फ़र के शाही हकीम और ख़ास सलाहकार, और लाल क़िले में ग़ालिब का एक सहारा।",
"more_hi": "हकीम अहसनुल्लाह ख़ाँ ज़फ़र के ज़ाती तबीब और उनके सबसे मोतबर मुशीर थे — दरअसल वही हाथ जो महल का बहुत-सा काम चलाता था, और ग़ालिब के लिए लाल क़िले का एक काम का दरवाज़ा। तख़्त से उनकी क़ुर्बत ने उन्हें निशाना बना दिया — 1857 की उथल-पुथल में बाग़ी सिपाहियों ने उन्हें अंग्रेज़ों की तरफ़ झुका समझा, और उनका घर लूट लिया गया। वो दिल्ली के सुक़ूत से बचे और बाद में बादशाह के मुक़दमे में गवाही दी — इस बात की याद कि उस बरस वफ़ादारी कितनी उलझ गई थी।"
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
"more": "Mir Sarfaraz Husain was one of the young men of Majrooh's circle whom Ghalib loved almost as family. He is less a figure of events than a warmth in the letters: Ghalib keeps closing to him with blessings, messages and embraces, the small tenderness of an old man toward the young friends who made his last, battered years in Delhi bearable.",
"src": [],
"tag_hi": "हर ख़त में दुआ",
"intro_hi": "मजरूह के हलक़े का एक प्यारा नौजवान। ग़ालिब के ख़त अक्सर उसके लिए दुआ और प्यार पर ख़त्म होते हैं।",
"more_hi": "मीर सरफ़राज़ हुसैन मजरूह के हलक़े के उन नौजवानों में थे जिन्हें ग़ालिब क़रीब-क़रीब घर वालों की तरह चाहते थे। वो वाक़िआत का किरदार कम और ख़तों की एक गर्मजोशी ज़्यादा हैं — ग़ालिब उन्हें बार-बार दुआओं, पैग़ामों और गले लगाने पर ख़त्म करते हैं, एक बूढ़े की उन जवान दोस्तों के लिए छोटी-सी शफ़क़त जिन्होंने दिल्ली में उनके आख़िरी, ज़ख़्मी बरसों को क़ाबिल-ए-बर्दाश्त बनाया।"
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
"more": "Umrao Singh 'Jauhar' was a relative of Ghalib's beloved pupil Tafta. When his second wife died, Ghalib wrote to console him and reached, as he so often did, past comfort into dark wit — the line about the noose of life that tightens but never quite breaks, so that one goes on living through loss after loss. It is consolation in Ghalib's own key: no false brightness, only the grim company of a man who had buried more than most.",
"src": [],
"tag_hi": "तफ़्ता के रिश्तेदार",
"intro_hi": "जब उनकी दूसरी बीवी गुज़री, तो ग़ालिब ने तफ़्ता को वो मशहूर बात लिखी: न फंदा टूटता है, न दम निकलता है।",
"more_hi": "उमराव सिंह 'जौहर' ग़ालिब के अज़ीज़ शागिर्द तफ़्ता के रिश्तेदार थे। जब उनकी दूसरी बीवी का इंतक़ाल हुआ, ग़ालिब ने तसल्ली का ख़त लिखा और, जैसा वो अक्सर करते, तसल्ली से आगे तारीक ज़राफ़त तक पहुँचे — ज़िंदगी के उस फंदे की सतर, जो कसता तो है पर पूरा टूटता नहीं, कि इंसान नुक़सान-दर-नुक़सान जीता चला जाए। यह ग़ालिब के अपने सुर में तसल्ली है — कोई झूठी रौशनी नहीं, बस उस शख़्स की संजीदा रिफ़ाक़त जिसने औरों से ज़्यादा दफ़नाया था।"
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
"more": "Munshi Nabi Bakhsh 'Haqir' was a friend from the Agra days who stayed close by letter for the rest of Ghalib's life. The notes that passed between them hold the ordinary texture of the last bright years of Mughal Delhi — verse corrected, gossip traded, invitations and complaints — the everyday that the catastrophe of 1857 would make suddenly precious in hindsight.",
"src": [],
"tag_hi": "आगरे का पुराना यार",
"intro_hi": "आगरे के दिनों के दोस्त। उनके नाम के ख़तों में मुग़ल दिल्ली के आख़िरी रौशन बरस हैं।",
"more_hi": "मुंशी नबी बख़्श 'हक़ीर' आगरा के दिनों के दोस्त थे जो ग़ालिब की बाक़ी ज़िंदगी ख़तों के ज़रिए क़रीब रहे। उनके बीच आने-जाने वाली चिट्ठियाँ मुग़ल दिल्ली के आख़िरी रौशन बरसों की आम बुनावट रखती हैं — शेर की इस्लाह, गप, दावतें और शिकवे — वो रोज़मर्रा जिसे 1857 की क़यामत बाद में अचानक क़ीमती बना देगी।"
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
"more": "Munshi Shiv Narain 'Aram' was a young man of Agra who gathered up Ghalib's Urdu ghazals for printing — one of the admirers whose care, as much as the poet's own, is why the verse survives. Ghalib writes to him with the easy affection of an elder, calling him 'barkhurdar', my dear boy, the tone he kept for the young who looked after his work.",
"src": [],
"tag_hi": "आगरे का नौजवान चाहने वाला",
"intro_hi": "आगरे का एक नौजवान जिसने ग़ालिब की उर्दू ग़ज़लें छपवाने को जमा कीं; ग़ालिब उसे “बरख़ुरदार” कहते हैं।",
"more_hi": "मुंशी शिव नारायण 'आराम' आगरा के एक नौजवान थे जिन्होंने ग़ालिब की उर्दू ग़ज़लें छपाई के लिए जमा कीं — उन चाहने वालों में से एक जिनकी देखभाल, शायर की अपनी जितनी ही, इस बात का सबब है कि कलाम बचा रहा। ग़ालिब उन्हें एक बुज़ुर्ग की बेतकल्लुफ़ मुहब्बत से लिखते हैं, 'बरख़ुरदार' कहकर — मेरे प्यारे बेटे — वही लहजा जो वो अपने काम का ख़याल रखने वाले नौजवानों के लिए रखते।"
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
"more": "Mirza Hatim Ali 'Mehr' was a poet of Agra and a friend of Tafta's, and one more of the correspondents who kept Ghalib company on paper across the miles. The letters to him do what Ghalib's letters do best — slide from real comfort in grief to sudden jokes and back — so that reading them is like sitting with him as he moves, in a breath, from the graveside to the pun.",
"src": [],
"tag_hi": "आगरे के शायर, दोस्त",
"intro_hi": "आगरे के शायर और तफ़्ता के दोस्त। उनके नाम ग़ालिब के ख़तों में तसल्ली भी है, मज़ाक़ भी।",
"more_hi": "मिर्ज़ा हातिम अली 'मेहर' आगरा के एक शायर और तफ़्ता के दोस्त थे, और उन ख़तो-किताबत करने वालों में एक, जो मीलों के फ़ासले पर काग़ज़ पर ग़ालिब का साथ देते रहे। उन्हें लिखे ख़त वही करते हैं जो ग़ालिब के ख़त सबसे अच्छे करते हैं — ग़म में सच्ची तसल्ली से अचानक मज़ाह और वापस — कि उन्हें पढ़ना ऐसा है जैसे उनके पास बैठे हों जब वो एक साँस में क़ब्र से नुक्ते तक आ जाते हैं।"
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
"more": "Chaudhri Abdul Ghafoor 'Suroor' was a gentleman of Marehra who wrote to Ghalib often. To him belongs one of the small comic masterpieces of the letters: pressed once too often for verse he had no heart to write, Ghalib explains, deadpan, that the man they are asking is as good as dead, and a dead man cannot be expected to turn out poems — grief dressed as a joke, which was Ghalib's whole art in prose.",
"src": [],
"tag_hi": "मारहरे के दोस्त",
"intro_hi": "मारहरे के एक शरीफ़ जो अक्सर लिखते। उन्हीं को ग़ालिब समझाते हैं कि मुर्दा शेर नहीं कह सकता।",
"more_hi": "चौधरी अब्दुल ग़फ़ूर 'सुरूर' मड़ेहरा के एक शरीफ़ थे जो ग़ालिब को अक्सर लिखते। उन्हीं के नाम ख़तों के छोटे कॉमिक शाहकारों में से एक है — एक बार हद से ज़्यादा उस शेर का तक़ाज़ा हुआ जो लिखने का दिल न था, तो ग़ालिब संजीदा सूरत से समझाते हैं कि जिससे वो माँग रहे हैं वो तो मुर्दा-सा है, और मुर्दे से शेर कहलवाने की उम्मीद नहीं की जाती — मज़ाह के भेस में ग़म, जो नस्र में ग़ालिब का पूरा फ़न था।"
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
"more": "Khwaja Ghulam Ghaus Khan 'Bekhabar' was a senior clerk in the Lieutenant-Governor's office, well placed to help Ghalib thread the endless paperwork of his pension claims through the British administration. He stands for a whole side of Ghalib's later life that the ghazals hide: the petitions, the waiting, the dependence on friends inside the offices who could move a file or put in a word.",
"src": [],
"tag_hi": "अंग्रेज़ी दफ़्तर में दोस्त",
"intro_hi": "लेफ़्टिनेंट गवर्नर के दफ़्तर के बड़े मुंशी, जिन्होंने ग़ालिब की पेंशन की अर्ज़ियों में मदद की।",
"more_hi": "ख़्वाजा ग़ुलाम ग़ौस ख़ाँ 'बेख़बर' लेफ़्टिनेंट-गवर्नर के दफ़्तर में एक आला मुंशी थे, इस मक़ाम पर कि ग़ालिब के वज़ीफ़े के दावों की बेपनाह काग़ज़ी कार्रवाई को अंग्रेज़ी निज़ाम में से निकलवाने में मदद कर सकें। वो ग़ालिब की बाद की ज़िंदगी के उस पूरे पहलू की नुमाइंदगी करते हैं जिसे ग़ज़लें छुपाती हैं — अर्ज़ियाँ, इंतज़ार, और दफ़्तरों के अंदर बैठे उन दोस्तों पर इनहिसार जो कोई फ़ाइल सरका दें या एक लफ़्ज़ कह दें।"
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
"more": "Hakim Ghulam Najaf Khan was a Delhi physician and a dear pupil, close enough that Ghalib wrote to him in the frankest comic vein — the running joke about marriage as a life sentence he had served without parole among them. The ease of those letters is its own record: of how much Ghalib's pleasure in living leaned, at the end, on a handful of younger men who let him be funny about his sorrows.",
"src": [],
"tag_hi": "हकीम और प्यारे शागिर्द",
"intro_hi": "दिल्ली के हकीम, ग़ालिब के क़रीबी। उनके नाम के ख़तों में शादी को उम्रक़ैद कहने वाला मज़ाक़ है।",
"more_hi": "हकीम ग़ुलाम नजफ़ ख़ाँ दिल्ली के एक तबीब और अज़ीज़ शागिर्द थे, इतने क़रीब कि ग़ालिब उन्हें सबसे बेबाक कॉमिक अंदाज़ में लिखते — निकाह को उम्रक़ैद कहने वाला चलता मज़ाक़ भी उन्हीं के बीच। उन ख़तों की बेतकल्लुफ़ी ख़ुद एक रिकॉर्ड है — कि आख़िर में ग़ालिब का जीने का लुत्फ़ कितना चंद नौजवानों पर टिका था, जो उन्हें अपने ग़मों पर हँसने देते थे।"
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
"more": "Nawab Anwaruddaula 'Shafaq' was a Persian-writing poet and nobleman of Kalpi and one of Ghalib's correspondents through the catastrophe. It is to him that Ghalib gives the stark image of the five armies that fell on Delhi in 1857 — the rebels and the British and the hungry hangers-on of each — a city eaten alive from several sides at once, set down in a few plain sentences more terrible than any lament.",
"src": [],
"tag_hi": "कालपी के दोस्त",
"intro_hi": "फ़ारसी के शायर-रईस। उन्हीं को ग़ालिब बताते हैं कि दिल्ली पर पाँच लश्कर टूटे।",
"more_hi": "नवाब अनवरुद्दौला 'शफ़क़' कालपी के एक फ़ारसी-गो शायर और रईस थे, और क़यामत के दौर में ग़ालिब के मुकातबों में से एक। उन्हीं को ग़ालिब वो सख़्त तस्वीर देते हैं — पाँच लश्कर जो 1857 में दिल्ली पर टूट पड़े — बाग़ी, अंग्रेज़, और दोनों के भूखे लटके — एक शहर जो कई तरफ़ से एक साथ ज़िंदा निगला गया, चंद सादा जुमलों में दर्ज, जो किसी मर्सिये से ज़्यादा हौलनाक हैं।"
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
"more": "Nawab Husain Mirza was a Delhi friend who, with Ziauddin, made himself one of Ghalib's unpaid scribes, writing down whatever the poet recited so the lines would not be lost to his own carelessness. His house is the setting of the much-loved Ramazan paan story, one of the anecdotes in which Ghalib's wit about his own loose observance of the fast becomes a small comedy of faith and appetite.",
"src": [],
"tag_hi": "दोस्त, जो शेर लिख लेते",
"intro_hi": "दिल्ली के दोस्त जो ज़ियाउद्दीन के साथ ग़ालिब का कहा हुआ लिख लेते। रमज़ान वाले पान के क़िस्से की जगह इन्हीं का घर।",
"more_hi": "नवाब हुसैन मिर्ज़ा एक दिल्ली के दोस्त थे जिन्होंने, ज़ियाउद्दीन के साथ, ख़ुद को ग़ालिब के बे-मुआवज़ा कातिबों में से एक बना लिया, जो कुछ शायर कहते उसे लिख लेते ताकि शेर उनकी अपनी लापरवाही में खो न जाएँ। उनका घर मशहूर रमज़ान-पान के क़िस्से की जगह है, उन लतीफ़ों में से एक जिनमें रोज़े की अपनी ढीली पाबंदी पर ग़ालिब की ज़राफ़त ईमान और भूख की एक छोटी कॉमेडी बन जाती है।"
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
"more": "Mufti Sadruddin 'Azurda' was the chief judge of Delhi, a scholar and poet and one of Ghalib's closest and steadiest friends across decades. He helped Ghalib more than once out of real trouble, and took the famous teasing in good part — Ghalib's crack that there can be no Mufti in God's own court, since there the Judge needs no second opinion. After 1857 Azurda too was caught in the reprisals and briefly stripped of his place, another respectable life the year did not spare.",
"src": [],
"tag_hi": "क़ाज़ी और दोस्त",
"intro_hi": "दिल्ली के सदरुस्सुदूर, आलिम और शायर, ग़ालिब के सबसे क़रीबी दोस्तों में। ग़ालिब ने मज़ाक़ किया कि ख़ुदा के दरबार में कोई मुफ़्ती नहीं बैठा।",
"more_hi": "मुफ़्ती सदरुद्दीन 'आज़ुर्दा' दिल्ली के क़ाज़ी-उल-क़ुज़ात, एक आलिम और शायर, और दहाइयों तक ग़ालिब के सबसे क़रीबी और साबित-क़दम दोस्तों में से एक थे। उन्होंने एक से ज़्यादा बार ग़ालिब को सच्ची मुसीबत से निकाला, और मशहूर छेड़ को ख़ुशदिली से लिया — ग़ालिब का वो फ़िक़रा कि ख़ुदा की अपनी अदालत में कोई मुफ़्ती नहीं हो सकता, क्योंकि वहाँ मुंसिफ़ को किसी दूसरी राय की ज़रूरत नहीं। 1857 के बाद आज़ुर्दा भी इंतक़ामी कार्रवाई में फँसे और कुछ अरसे को अपने ओहदे से हटा दिए गए — एक और मोअज़्ज़ज़ ज़िंदगी जिसे उस बरस ने नहीं बख़्शा।"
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
"more": "Hakim Raziuddin Khan was the friend at the centre of Ghalib's most famous joke about mangoes. When Ghalib praised the fruit he loved past all reason, Raziuddin — who could not stand mangoes — pointed at a donkey passing a heap of them untouched; and Ghalib shot back that yes, donkeys don't eat mangoes. The teasing marks a real friendship, which makes its end harder to read: Raziuddin was shot in the Delhi killings of 1857, one more face at the table that the year emptied.",
"src": [],
"tag_hi": "आम न खाने वाले दोस्त",
"intro_hi": "आम वाले क़िस्से के दोस्त, जिन्हें आम पसंद नहीं थे। 1857 के क़त्ल-ए-आम में गोली से मारे गए।",
"more_hi": "हकीम रज़ीउद्दीन ख़ाँ वो दोस्त थे जो आमों के बारे में ग़ालिब के सबसे मशहूर लतीफ़े के बीच में हैं। जब ग़ालिब ने उस फल की हद से ज़्यादा तारीफ़ की जिसे वो बेतहाशा चाहते थे, तो रज़ीउद्दीन — जिन्हें आम बिलकुल पसंद न थे — ने आमों के ढेर को बग़ैर छुए गुज़रते एक गधे की तरफ़ इशारा किया; और ग़ालिब ने फ़ौरन कहा, हाँ, गधे आम नहीं खाते। यह छेड़ एक सच्ची दोस्ती की निशानी है, जो उसके अंजाम को और भारी बना देती है — रज़ीउद्दीन 1857 की दिल्ली की ख़ूँरेज़ी में गोली से मारे गए, उस दस्तरख़्वान का एक और चेहरा जिसे उस बरस ने ख़ाली कर दिया।"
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
"more": "Maulvi Karamat Ali was the friend to whom Ghalib wrote one of his most revealing letters about authorship — sorting, verse by verse, which lines were truly his and which had drifted to his name from the Lucknow poets. In an age before fixed texts, when ghazals travelled mouth to mouth and were freely mis-attributed, that patient sorting is Ghalib minding his own legacy, deciding what he would and would not answer for.",
"src": [],
"tag_hi": "पूछा, ये शेर किसका",
"intro_hi": "उन्हें लिखकर ग़ालिब ने छाँटा कि कौन से शेर सच में उनके हैं और कौन से लखनऊ के शायरों के।",
"more_hi": "मौलवी करामत अली वो दोस्त थे जिन्हें ग़ालिब ने शायरी की नुसबत के बारे में अपने सबसे ख़ुलासा करने वाले ख़तों में से एक लिखा — शेर-दर-शेर छाँटते हुए कि कौन-सी सतरें सचमुच उनकी हैं और कौन-सी लखनऊ के शायरों से उनके नाम आ लगीं। मुक़र्रर मतन से पहले के उस दौर में, जब ग़ज़लें मुँह-दर-मुँह सफ़र करतीं और आज़ादी से ग़लत मंसूब होतीं, वह सब्र से छाँटना ग़ालिब का अपनी विरासत की निगरानी करना है — यह तय करना कि किसके लिए वो जवाबदेह हैं और किसके लिए नहीं।"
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
"more": "Azizuddin was a friend away from the city during the ruin, and to him Ghalib sent one of the most desolate of all his word-pictures of Delhi after 1857: the great lanes gone dark and empty, no lamp, no voice, no neighbour — the living capital turned to a shell he walks through like a ghost. In a few lines to a distant friend, Ghalib wrote the elegy for a whole world.",
"src": [],
"tag_hi": "दिल्ली से दूर दोस्त",
"intro_hi": "उनके नाम ग़ालिब का ख़त 1858 की बिना चिराग़ की, सूनी दिल्ली की गलियों में घुमाता है।",
"more_hi": "अज़ीज़ुद्दीन तबाही के दौरान शहर से दूर एक दोस्त थे, और उन्हीं को ग़ालिब ने 1857 के बाद की दिल्ली की अपनी सबसे वीरान लफ़्ज़ी तस्वीरों में से एक भेजी — बड़ी-बड़ी गलियाँ तारीक और सुनसान, न चराग़, न आवाज़, न पड़ोसी — ज़िंदा दारुल-सल्तनत एक ख़ोल बन गई जिसमें वो किसी भूत की तरह चलते हैं। एक दूर के दोस्त को चंद सतरों में, ग़ालिब ने एक पूरी दुनिया का मर्सिया लिख दिया।"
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
"more": "Maulvi Muhammad Baqar edited the Dehli Urdu Akhbar, one of the city's early Urdu newspapers, and was a devoted follower of Ghalib's rival Zauq. He belongs to the tragic roll of 1857: among the first Indians to run a newspaper, he was seized after the British retook Delhi and executed — one of the earliest journalists killed for what the press had carried, and a measure of how wide the year's reprisals reached.",
"src": [],
"tag_hi": "अख़बार वाले, ज़ौक़ के मुरीद",
"intro_hi": "‘देहली उर्दू अख़बार’ के एडिटर और ज़ौक़ के अक़ीदतमंद। 1857 में फाँसी दी गई।",
"more_hi": "मौलवी मुहम्मद बाक़र 'देहली उर्दू अख़बार' के एडिटर थे, शहर के शुरुआती उर्दू अख़बारों में से एक, और ग़ालिब के रक़ीब ज़ौक़ के सरसपुर्दा पैरोकार। वो 1857 की दर्दनाक फ़ेहरिस्त से हैं — अख़बार चलाने वाले पहले हिंदुस्तानियों में से एक, जिन्हें अंग्रेज़ों के दिल्ली दोबारा लेने के बाद पकड़कर क़त्ल कर दिया गया — प्रेस ने जो छापा उसके लिए मारे गए सबसे पहले सहाफ़ियों में से एक, और इस बात का पैमाना कि उस बरस का इंतक़ाम कितनी दूर तक पहुँचा।"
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
"more": "Imam Bakhsh Nasikh led the Lucknow school of the Urdu ghazal and set its taste for the age: a polished, heavily Persianised diction, 'cleaned' of the rougher idiom the Delhi poets kept. With his rival Atish he defined what Lucknow prized — surface, finish, correctness — against Delhi's plainer depth. Ghalib paid him respect in a sher even so, and when verses not his own were fathered on him, he guessed shrewdly that the real author was probably Nasikh.",
"src": [],
"tag_hi": "लखनऊ के उस्ताद",
"intro_hi": "लखनऊ के बड़े शायर। ग़ालिब ने एक शेर में उन्हें अदब दिया, और अंदाज़ा लगाया कि उनके नाम से चल रहे कुछ शेर असल में नासिख़ के होंगे।",
"more_hi": "इमाम बख़्श 'नासिख़' लखनऊ के उर्दू ग़ज़ल स्कूल के सरबराह थे और उन्होंने उस दौर का मज़ाक़ तय किया — एक सँवरी, भारी फ़ारसी-आमेज़ ज़बान, उस खुरदरे मुहावरे से 'पाक' जिसे दिल्ली वाले रखते थे। अपने रक़ीब आतिश के साथ उन्होंने तय किया कि लखनऊ किसे अहमियत दे — सतह, पख़्तगी, दुरुस्ती — दिल्ली की सादा गहराई के मुक़ाबिल। फिर भी ग़ालिब ने एक शेर में उन्हें एहतराम दिया, और जब दूसरों के शेर उनके नाम मंसूब हुए, तो ग़ालिब ने समझदारी से ताड़ लिया कि असल शायर शायद नासिख़ ही हैं।"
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
"more": "Khwaja Mir Dard was Delhi's great Sufi poet and, with Mir and Sauda, one of the three pillars on whom the early Urdu ghazal rested. He led the Naqshbandi order his father had founded and wrote from inside that discipline: spare, inward verse about the self, longing and the nearness of God, free of ornament. Where Mir gave Urdu its grief and Sauda its sting, Dard gave it stillness. Ghalib, a century later, still reached for his lines, quoting Dard in a letter as one master acknowledging another.",
"src": [],
"tag_hi": "दिल्ली के सूफ़ी शायर",
"intro_hi": "दिल्ली के सूफ़ी उस्ताद-शायर। ग़ालिब एक ख़त में उनका शेर लिखते हैं।",
"more_hi": "ख़्वाजा मीर 'दर्द' दिल्ली के बड़े सूफ़ी शायर थे और मीर व सौदा के साथ उन तीन सतूनों में से एक, जिन पर शुरुआती उर्दू ग़ज़ल टिकी थी। वो अपने वालिद की क़ायम की हुई नक़्शबंदी सिलसिले की रहनुमाई करते और उसी रियाज़त के अंदर से लिखते — सादा, अंदरूनी शायरी, ज़ात, आरज़ू और ख़ुदा की क़ुर्बत पर, बे-तकल्लुफ़। जहाँ मीर ने उर्दू को ग़म दिया और सौदा ने तीखापन, दर्द ने उसे ठहराव दिया। एक सदी बाद भी ग़ालिब उनके शेर की तरफ़ हाथ बढ़ाते हैं, एक ख़त में दर्द को यूँ नक़्ल करते हैं जैसे एक उस्ताद दूसरे को माने।"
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
"more": "Saadi of Shiraz stood at the head of the Persian tradition Ghalib measured himself against. After years of travel across the medieval Muslim world, he came home to write the Bustan in verse and the Gulistan in rhymed prose — the 'orchard' and the 'rose-garden', storehouses of story, ethics and wit that schoolchildren across the Persianate world learned by heart for six centuries. He is the 'nightingale of Shiraz', buried there still. Ghalib invokes him to prick the vanity of fame: if even Saadi's name could not keep Saadi, what is a reputation worth?",
"src": [],
"tag_hi": "फ़ारसी का क्लासिक",
"intro_hi": "‘बोस्ताँ’ और ‘गुलिस्ताँ’ के लेखक। ग़ालिब पूछते हैं कि शोहरत ने सादी को क्या दिया।",
"more_hi": "शीराज़ के सादी उस फ़ारसी रिवायत के सरे-फ़ेहरिस्त थे जिससे ग़ालिब अपने आप को तौलते थे। बरसों पूरी इस्लामी दुनिया घूमने के बाद वो शीराज़ लौटे और नज़्म में 'बोस्तान' और मुक़फ़्फ़ा नस्र में 'गुलिस्ताँ' लिखा — क़िस्से, अख़लाक़ और ज़राफ़त के ख़ज़ाने, जिन्हें फ़ारसी-दाँ दुनिया के बच्चे छह सदियों तक ज़बानी याद करते रहे। वो 'बुलबुल-ए-शीराज़' हैं, आज भी वहीं दफ़न। ग़ालिब उन्हें शोहरत की ख़ुदबीनी पर चोट के लिए याद करते हैं — जब सादी का नाम भी सादी को न रख सका, तो नामवरी की क़ीमत क्या?"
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
"more": "Urfi Shirazi left Persia young and made his name in India, at the court of Akbar among Faizi and Abul Fazl, in the brilliant circle that shaped the 'Indian style' of Persian verse. His pride was as famous as his qasidas: he carried himself as the equal of the old masters and said so in his poems, before dying of dysentery in Lahore at about thirty-six. That towering self-regard is exactly why Ghalib reaches for him — to joke about fame and about his own standing, setting his claim beside Urfi's with a straight face.",
"src": [],
"tag_hi": "फ़ारसी के उस्ताद",
"intro_hi": "अकबर के दरबार के फ़ारसी शायर, क़सीदों के लिए मशहूर। ग़ालिब शोहरत पर तंज़ में उनका नाम लेते हैं।",
"more_hi": "उर्फ़ी शीराज़ी जवानी में ईरान छोड़कर हिंदुस्तान में नामवर हुए, अकबर के दरबार में फ़ैज़ी और अबुल-फ़ज़्ल के बीच, उस रौशन हलक़े में जिसने फ़ारसी शायरी का 'सबक-ए-हिंदी' गढ़ा। उनका ग़ुरूर उनकी क़सीदों जितना मशहूर था — वो ख़ुद को पुराने उस्तादों के बराबर समझते और अपने अशआर में कहते भी, फिर क़रीब छत्तीस बरस की उम्र में लाहौर में पेचिश से चल बसे। यही बुलंद ख़ुदबीनी वजह है कि ग़ालिब उन्हें याद करते हैं — शोहरत पर और अपने मक़ाम पर मज़ाह के लिए, अपना दावा उर्फ़ी के बराबर संजीदगी से रखते हुए।"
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
"more": "Zahuri Turshizi was a Persian poet who, like many of his age, found his patrons not in Iran but in the Deccan, at the Nizam Shahi and Adil Shahi courts of Ahmadnagar and Bijapur. He was prized as much for his ornate prose — the famous Sih Nasr, 'three prose pieces' — as for his qasidas, and became a standard that later writers were measured against. Ghalib, sure of his own Persian, measures himself against Zahuri in turn, and quotes him on a fine point of grammar as one craftsman citing another.",
"src": [],
"tag_hi": "फ़ारसी के उस्ताद",
"intro_hi": "दकन के फ़ारसी शायर। ग़ालिब ख़ुद को उनके मुक़ाबले रखते हैं, और व्याकरण की एक बात में उनका हवाला देते हैं।",
"more_hi": "ज़हूरी तुरशेज़ी एक फ़ारसी शायर थे जिन्होंने, अपने दौर के कई लोगों की तरह, अपने सरपरस्त ईरान में नहीं बल्कि दक्कन में पाए — अहमदनगर और बीजापुर के निज़ामशाही और आदिलशाही दरबारों में। उनकी मुज़य्यन नस्र — मशहूर 'सेह नस्र' यानी 'तीन नस्र-पारे' — उनके क़सीदों जितनी ही सराही गई, और वो एक मेयार बन गए जिससे बाद के लिखने वाले तौले जाते। ग़ालिब, अपनी फ़ारसी पर यक़ीन रखते हुए, ख़ुद को ज़हूरी के मुक़ाबिल रखते हैं, और गरामर के एक बारीक नुक्ते पर उन्हें यूँ नक़्ल करते हैं जैसे एक कारीगर दूसरे का हवाला दे।"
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
"more": "Qais, a youth of the Banu Amir, loved Laila so openly that the tribe nicknamed him Majnun, 'the possessed'. Forbidden her, he left his people and wandered the desert half-naked, reciting verses to the stones and living among wild animals who no longer feared him. Nizami's Persian masnavi fixed the tale, and in Urdu it became the measure of all love: to be Majnun is to lose the self in the beloved. Ghalib takes the image and pushes past it — his own madness is older and larger, so that the desert itself feels small, and Majnun becomes a junior he can smile at: a madman who still kept the decency of clothes.",
"src": [],
"tag_hi": "इश्क़ का जुनून",
"intro_hi": "क़ैस लैला के इश्क़ में दीवाना होकर सहरा में भटका। ग़ालिब के यहाँ वो उस आशिक़ का नमूना है जो दुनिया से नाता तोड़ ले।",
"more_hi": "क़ैस, बनू आमिर क़बीले का एक नौजवान, लैला से इस क़दर खुलकर मुहब्बत करता था कि लोगों ने उसे मजनूँ यानी 'दीवाना' कह दिया। लैला से रोके जाने पर उसने अपने लोग छोड़े और अधनंगा सहरा में भटकता रहा, पत्थरों को शेर सुनाता और जंगली जानवरों के बीच रहता जो अब उससे नहीं डरते थे। निज़ामी की फ़ारसी मसनवी ने इस क़िस्से को अमर कर दिया, और उर्दू में यह इश्क़ की कसौटी बन गया। ग़ालिब इस किरदार को लेकर उससे आगे निकल जाते हैं — उनका जुनून और पुराना, और बड़ा है, सहरा भी छोटा लगता है, और मजनूँ एक छोटा भाई-सा रह जाता है जिस पर वो मुस्कुरा सकें।"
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
"more": "Farhad was a stonemason who loved Shirin, queen of the Sasanian king Khusrau Parviz. To be rid of a rival, Khusrau set him an impossible task: to cut a channel through Mount Bisutun. Farhad swung his axe (teesha) for years, carving her likeness into the rock as he went; when a messenger brought the false news that Shirin was dead, he struck himself with the same axe and died. Ghalib calls him Kohkan, 'the mountain-digger', and needles him gently: the real labour of love is not splitting stone but bearing the heart, and a man who could move a mountain still could not survive one lie.",
"src": [],
"tag_hi": "पहाड़ काटने वाला",
"intro_hi": "फ़रहाद ने शीरीं के लिए पहाड़ काटा और उसके मरने के झूठ पर जान दे दी। ग़ालिब उसे कोहकन कहकर छेड़ते हैं।",
"more_hi": "फ़रहाद एक संगतराश था जो सासानी बादशाह ख़ुसरो परवेज़ की मलिका शीरीं से मुहब्बत करता था। रक़ीब को हटाने के लिए ख़ुसरो ने उसे नामुमकिन काम सौंपा — बेसुतून पहाड़ को काटकर नहर निकालना। फ़रहाद बरसों तेशा चलाता रहा, चट्टान में शीरीं की सूरत तराशता गया; जब एक क़ासिद ने झूठी ख़बर दी कि शीरीं मर चुकी, उसने उसी तेशे से अपने आप को मारा। ग़ालिब उसे 'कोहकन' यानी पहाड़ खोदने वाला कहते हैं और हल्के से छेड़ते हैं — इश्क़ की असल मेहनत पत्थर तोड़ना नहीं, दिल सँभालना है; और जो पहाड़ हिला सका, वो एक झूठ न सह सका।"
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
"more": "Khizr, 'the green one', is the deathless guide of legend who found the water of life (aab-e-hayat) in the land of darkness and drank it, so that he lives on through every age to help travellers who lose their way. Sikandar — Alexander — marched armies into the same darkness to drink it and came back with nothing. Poets make Khizr the rescuer who appears on the lost road; Ghalib turns the picture over. He mistrusts a guide who has never been in danger, and he cannot see the gift in a life that never ends — better one short draught of real living, he says, than Khizr's long, cautious, unfinished walk.",
"src": [],
"tag_hi": "हमेशा का रहनुमा",
"intro_hi": "अमर रहनुमा ख़िज़्र, जो सिकंदर को आब-ए-हयात तक ले गए। ग़ालिब पूछते हैं, अनंत उम्र का क्या फ़ायदा।",
"more_hi": "ख़िज़्र यानी 'सब्ज़ पोश', रिवायत का वो अमर रहनुमा है जिसने अंधेरों की सरज़मीन में आब-ए-हयात पाया और पी लिया, और हर दौर में भटके मुसाफ़िरों की मदद को ज़िंदा रहता है। सिकंदर उसी अंधेरे में लश्कर ले गया कि वो पानी पिए, पर ख़ाली हाथ लौटा। शायर ख़िज़्र को खोई राह पर आने वाला नजातदहिंदा बनाते हैं; ग़ालिब तस्वीर उलट देते हैं। वो उस रहबर पर भरोसा नहीं करते जो कभी ख़तरे में पड़ा ही नहीं, और उस ज़िंदगी में तोहफ़ा नहीं देखते जो कभी ख़त्म न हो — कहते हैं, ख़िज़्र की लंबी एहतियाती राह से बेहतर है असल जीने का एक छोटा घूँट।"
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
"more": "Yusuf — the Joseph of scripture — was so beautiful that his brothers threw him in a well out of envy and he was sold in the slave-market of Egypt for a few coins. Zulaikha, his master's wife, loved him to ruin; he was jailed on her false word, read the king's dreams in prison, and rose to rule Egypt. The Quran calls his the most beautiful of stories, and poetry makes him beauty itself — the face in the well, the price in the bazaar, the torn shirt. Ghalib reaches for all of it, and plays on the name too, so that the beloved's beauty and Yusuf's are weighed in the same breath.",
"src": [],
"tag_hi": "हुस्न ख़ुद",
"intro_hi": "यूसुफ़, इतने हसीन कि बेचे गए, क़ैद हुए; और ज़ुलेख़ा जो उन पर फ़िदा थी। ग़ालिब ने अपने भाई के नाम पर भी इससे खेल किया।",
"more_hi": "यूसुफ़ — किताबों के यूसुफ़ — इतने हसीन थे कि भाइयों ने हसद में उन्हें कुएँ में डाल दिया और मिस्र के ग़ुलाम-बाज़ार में चंद सिक्कों में बेच दिया। मालिक की बीवी ज़ुलैख़ा उन पर फ़िदा हो गई; उसके झूठ पर वो क़ैद हुए, जेल में बादशाह के ख़्वाब की ताबीर बताई, और फिर मिस्र के हाकिम बने। क़ुरआन इसे 'अहसन-उल-क़सस' यानी सबसे हसीन क़िस्सा कहता है, और शायरी में यूसुफ़ ख़ुद हुस्न का नाम बन गए — कुएँ का चेहरा, बाज़ार की क़ीमत, फटा गिरेबान। ग़ालिब यह सब बरतते हैं, और नाम पर भी नुक्ता बाँधते हैं, कि महबूब और यूसुफ़ का हुस्न एक ही साँस में तुल जाए।"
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
"more": "Jamshed was a king of Persia's first, legendary dynasty, remembered above all for his cup — the jaam-e-jam — in whose wine he could see the whole world and read what was hidden. It is the oldest image of worldly glory and worldly knowing, and of how both pass: the cup is long gone, and so is the king. Ghalib keeps the cup only to refuse it. He would rather hold a rough clay bowl filled with real wine now than own Jamshed's magic goblet, because the clay cup pours, and the magic one only shows.",
"src": [],
"tag_hi": "दुनिया दिखाने वाला प्याला",
"intro_hi": "ईरान का बादशाह जिसका जाम पूरी दुनिया दिखाता था। ग़ालिब को मिट्टी का प्याला और शराब ज़्यादा प्यारी।",
"more_hi": "जमशेद ईरान के पहले, दास्तानी ख़ानदान का बादशाह था, जिसे सबसे ज़्यादा उसके जाम — जाम-ए-जम — के लिए याद किया जाता है, जिसकी शराब में वो सारी दुनिया देख लेता और छुपी बातें पढ़ लेता। यह दुनियावी शान और दुनियावी इल्म की, और दोनों के मिट जाने की सबसे पुरानी तस्वीर है — जाम भी गया, बादशाह भी। ग़ालिब जाम को सिर्फ़ ठुकराने के लिए रखते हैं। वो जमशेद के जादुई प्याले के बजाय मिट्टी का खुरदरा सिफ़ाल पसंद करते हैं जिसमें अभी असल शराब हो — क्योंकि मिट्टी का प्याला ढालता है, और जादू वाला सिर्फ़ दिखाता है।"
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
"more": "Isa — Jesus, called the Masiha — is remembered in this tradition for a breath that could raise the dead and heal the sick, a gift of God carried on the air he spoke. Lovers' poetry borrows it endlessly: the beloved's lip becomes the Masiha, the one mouth that could bring a dying man back. Ghalib works the irony hard. The lip that could cure him chooses not to; a healing breath is wasted on a patient the beloved would rather keep dying, so that the miracle itself becomes one more proof of cruelty.",
"src": [],
"tag_hi": "साँस जो शिफ़ा दे",
"intro_hi": "उनकी साँस मुर्दे जिला देती थी। ग़ालिब के लिए महबूब के होंठ मसीहा हैं, और फिर भी शिफ़ा नहीं देते।",
"more_hi": "ईसा — यानी मसीहा — इस रिवायत में उस साँस के लिए याद किए जाते हैं जो मुर्दों को ज़िंदा और बीमारों को शिफ़ा दे सकती थी, एक ख़ुदाई देन जो उनके बोलने की हवा में थी। आशिक़ाना शायरी इसे बार-बार उधार लेती है — महबूब का लब मसीहा बन जाता है, वो इकलौता मुँह जो मरते को लौटा सके। ग़ालिब इस तंज़ को ख़ूब बरतते हैं। जो लब उन्हें शिफ़ा दे सकता है, वो देना नहीं चाहता; शिफ़ा देती साँस उस मरीज़ पर ज़ाया है जिसे महबूब मरता ही देखना चाहे — यूँ मोजज़ा ख़ुद एक और सितम का सबूत बन जाता है।"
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
"more": "On Mount Tur — Sinai — Moses, Musa, asked to see God. The answer was that he could not bear it: God turned His light upon the mountain instead, and the mountain could not bear it either and was shattered, while Musa fell senseless. That single flash, the barq-e-tajalli, is poetry's image of a glory too great to survive meeting. Ghalib envies the mountain its ruin. Let the lightning that broke Tur fall on me, he says — on my harvest, my house, my self — for to be destroyed by that light is the only seeing worth asking for.",
"src": [],
"tag_hi": "पहाड़ पर बिजली",
"intro_hi": "मूसा ने ख़ुदा को देखना चाहा और तूर का पहाड़ जल गया। ग़ालिब चाहते हैं कि बिजली उन पर गिरती।",
"more_hi": "कोह-ए-तूर — सीना — पर मूसा ने ख़ुदा को देखना चाहा। जवाब मिला कि वो इसकी ताब न ला सकेंगे — ख़ुदा ने अपना नूर पहाड़ पर डाला, और पहाड़ भी न सह सका, रेज़ा-रेज़ा हो गया, और मूसा बेहोश गिर पड़े। वही एक चमक, बर्क़-ए-तजल्ली, शायरी में उस जलवे की तस्वीर है जिससे मिलना जान लेकर ही होता है। ग़ालिब पहाड़ की उस तबाही पर रश्क करते हैं। कहते हैं, जो बिजली तूर पर गिरी वो मुझ पर गिरे — मेरी खेती, मेरे घर, मेरी ज़ात पर — क्योंकि उस नूर से मिटना ही इकलौता देखना है जो माँगने लायक़ है।"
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
"more": "Adam, the first man, was made to live in paradise and lost it for a single forbidden taste, sent down to the earth and to time. His fall is the oldest story of exile — of a home you cannot return to, and a disgrace you carry out of the gate with you. Ghalib sets his own exile beside it in one of his most quoted couplets: we have all heard how Adam was turned out of Eden, he says, but I left your street in far deeper disgrace. The beloved's lane, losing it, outdoes paradise.",
"src": [],
"tag_hi": "जन्नत से निकाले गए",
"intro_hi": "“निकलना ख़ुल्द से आदम का सुनते आए हैं लेकिन, बहुत बे-आबरू होकर तेरे कूचे से हम निकले।”",
"more_hi": "आदम, पहला इंसान, जन्नत में बसाया गया और एक ममनूअ लुक़्मे पर उसे खो बैठा, ज़मीन और वक़्त की तरफ़ उतार दिया गया। उसका गिरना जिलावतनी की सबसे पुरानी दास्तान है — उस घर की जहाँ लौटा नहीं जा सकता, और उस रुसवाई की जो दरवाज़े से बाहर साथ ले जाई जाती है। ग़ालिब अपने सबसे मशहूर शेरों में से एक में अपनी जिलावतनी इसके बराबर रखते हैं — कहते हैं, आदम का जन्नत से निकलना तो सब सुनते आए हैं, पर मैं तेरे कूचे से कहीं ज़्यादा बेआबरू होकर निकला। महबूब की गली, उसका खोना, जन्नत पर भारी पड़ता है।"
}
];
