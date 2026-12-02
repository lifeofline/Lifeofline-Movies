// Mir's world: the people in his life and in his verse, each linked to the episodes where they come up.
// Pictures are period paintings (public domain, Wikimedia Commons) unless named; credits in series/mir/people/CREDITS.txt.
export const PEOPLE_GROUPS = [["family", "Family & teachers", "घर-परिवार और उस्ताद"], ["court", "Kings, invaders & patrons", "बादशाह, हमलावर और सरपरस्त"], ["rivals", "Poets of his time", "उनके दौर के शायर"], ["masters", "Poets before and after him", "उनसे पहले और बाद के शायर"], ["legends", "Legends in his shers", "शेरों के किरदार"]];
export const PEOPLE = [
{
"id": "father",
"g": "family",
"name": "Mir Muhammad Ali, ‘Ali Muttaqi’",
"dev": "मीर मुहम्मद अली, ‘अली मुत्तक़ी’",
"yrs": "d. c.1733",
"tag": "Father, a dervish",
"tag_hi": "वालिद, एक दरवेश",
"intro": "A Sufi of Agra so devout that people called him Ali Muttaqi, ‘Ali the God-fearing’. He taught his young son that love is what keeps the world turning.",
"intro_hi": "आगरे के एक सूफ़ी, इतने परहेज़गार कि लोग उन्हें अली मुत्तक़ी कहते थे। बेटे को सिखाया कि इश्क़ ही इस कारख़ाने को चलाता है।",
"more": "He died when Mir was about ten or eleven, leaving debts and a library of books that Mir's elder half-brother took for himself. Mir opens his memoir Zikr-e-Mir with long, loving pages about him.",
"more_hi": "वो तब चल बसे जब मीर कोई दस-ग्यारह बरस के थे; पीछे क़र्ज़ और किताबें छोड़ीं, जो बड़े सौतेले भाई ने ले लीं। मीर अपनी आत्मकथा ज़िक्र-ए-मीर की शुरुआत उन्हीं के ज़िक्र से करते हैं।",
"pic": "Seated portrait of the Sufi saint Sharaf Bu Ali Qalandar, Delhi c.1750, British Museum",
"img": "series/mir/people/father.jpg",
"links": [
"uncle",
"brother"
],
"eps": [
[
4,
"Z"
]
],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "uncle",
"g": "family",
"name": "Sayyid Amanullah, ‘Uncle’",
"dev": "सैयद अमानुल्लाह, ‘चचा’",
"yrs": "d. c.1730",
"tag": "His father's disciple",
"tag_hi": "वालिद के मुरीद",
"intro": "A young Sayyid who became his father's disciple and lived in the household. He taught the seven-year-old Mir to read the Quran, and Mir called him ‘uncle’.",
"intro_hi": "एक नौजवान सैयद जो वालिद के मुरीद बने और घर ही में रहे। सात बरस के मीर को क़ुरआन पढ़ना उन्होंने सिखाया; मीर उन्हें ‘चचा’ कहते थे।",
"more": "When he died, Mir's father grieved so wildly that, Mir writes, he tore his shirt and beat his chest. It is one of the first losses in a life that would be full of them.",
"more_hi": "उनके जाने पर वालिद ऐसे रोए कि, मीर लिखते हैं, गरेबाँ चाक कर लिया। ये मीर की ज़िंदगी के पहले बिछड़ने में से एक था।",
"pic": "Dervishes at Hermitage; Provincial Mughal; 18th century CE; Indian Museum Kolkata",
"img": "series/mir/people/uncle.jpg",
"links": [
"father"
],
"eps": [
[
4,
"Z"
]
],
"src": []
},
{
"id": "brother",
"g": "family",
"name": "Hafiz Muhammad Hasan",
"dev": "हाफ़िज़ मुहम्मद हसन",
"yrs": "",
"tag": "Elder half-brother",
"tag_hi": "बड़े सौतेले भाई",
"intro": "His father's son by an earlier marriage. After the father's death he took the inheritance, including the books, and gave the boy nothing.",
"intro_hi": "वालिद की पहली बीवी से बेटे। वालिद के बाद सारा तरका, किताबें तक, अपने क़ब्ज़े में ले लिया और लड़के को कुछ न दिया।",
"more": "In Zikr-e-Mir, Mir goes as far as to accuse him of plotting against him with Khan-e-Arzu. The bitterness of ‘apnon ki berukhi’ — his own people's coldness — runs through his early life.",
"more_hi": "ज़िक्र-ए-मीर में मीर यहाँ तक इल्ज़ाम लगाते हैं कि इन्होंने ख़ान-ए-आरज़ू के साथ मिलकर उनके ख़िलाफ़ साज़िश की। ‘अपनों की बेरुख़ी’ की कड़वाहट उनकी शुरुआती ज़िंदगी में घुली है।",
"pic": "Dying Inayat Khan",
"img": "series/mir/people/brother.jpg",
"links": [
"arzu",
"father"
],
"eps": [
[
4,
"Z"
]
],
"src": [
[
"Rekhta: Meer Taqi Meer",
"https://rekhta.org/tribute/meer-taqi-meer"
]
]
},
{
"id": "arzu",
"g": "family",
"name": "Sirajuddin Ali Khan ‘Arzu’",
"dev": "सिराजुद्दीन अली ख़ान ‘आरज़ू’",
"yrs": "1687–1756",
"tag": "Step-uncle and teacher in Delhi",
"tag_hi": "सौतेले मामूँ, देहली में उस्ताद",
"intro": "A great Persian scholar and poet of Delhi, the half-brother's maternal uncle. Mir lived with him on coming to Delhi and learned from him.",
"intro_hi": "देहली के बड़े फ़ारसी आलिम और शायर, सौतेले भाई के मामूँ। देहली आकर मीर इन्हीं के यहाँ रहे और इनसे पढ़ा।",
"more": "In his tazkira of Urdu poets Mir praises him; in Zikr-e-Mir he accuses him of tormenting him. Many readers link this troubled house to the spell of madness Mir describes in his youth.",
"more_hi": "उर्दू शायरों के अपने तज़्किरे में मीर उनकी तारीफ़ करते हैं; ज़िक्र-ए-मीर में उन पर सताने का इल्ज़ाम लगाते हैं। बहुत से लोग जवानी के उनके जुनून को इसी घर से जोड़ते हैं।",
"pic": "Shaykh Sa'di seated with a musician, India, Provincial Mughal, Awadh, circa 1760",
"img": "series/mir/people/arzu.jpg",
"links": [
"brother"
],
"eps": [
[
4,
"Z"
]
],
"src": [
[
"Rekhta: Meer Taqi Meer",
"https://rekhta.org/tribute/meer-taqi-meer"
],
[
"Dawn: Mir and Arzu",
"https://www.dawn.com/news/1747959"
]
]
},
{
"id": "faiz",
"g": "family",
"name": "Mir Faiz Ali",
"dev": "मीर फ़ैज़ अली",
"yrs": "d. before 1810",
"tag": "Son",
"tag_hi": "बेटे",
"intro": "Mir's eldest son, for whom he wrote Faiz-e-Mir, five little stories of Sufis and dervishes. He died a few years before his father.",
"intro_hi": "मीर के बड़े बेटे, जिनके लिए उन्होंने फ़ैज़-ए-मीर लिखी, सूफ़ियों और फ़क़ीरों की पाँच कहानियाँ। बाप से कुछ बरस पहले चल बसे।",
"more": "In Lucknow Mir lost his daughter, his son and his wife one after another. The fifth diwan is written in that silence.",
"more_hi": "लखनऊ में मीर ने एक के बाद एक बेटी, बेटा और बीवी को खोया। पाँचवाँ दीवान उसी ख़ामोशी में लिखा गया।",
"pic": "Govardhan. The Dying Inayat Khan, ca 1618, Bodleian Library, Oxford",
"img": "series/mir/people/faiz.jpg",
"links": [
"father"
],
"eps": [
[
1519,
"Z"
]
],
"src": [
[
"Rekhta: Meer Taqi Meer",
"https://rekhta.org/tribute/meer-taqi-meer"
]
]
},
{
"id": "khandauran",
"g": "court",
"name": "Samsam-ud-Daula Khan-i-Dauran",
"dev": "समसामुद्दौला ख़ान-ए-दौराँ",
"yrs": "d. 1739",
"tag": "First patron in Delhi",
"tag_hi": "देहली में पहले सरपरस्त",
"intro": "The Mughal Mir Bakhshi, paymaster of the empire, who gave the young Mir a daily allowance when he first came to Delhi.",
"intro_hi": "मुग़ल सल्तनत के मीर बख़्शी, जिन्होंने देहली आए नौजवान मीर का रोज़ीना मुक़र्रर किया।",
"more": "He was mortally wounded at Karnal in 1739 fighting Nadir Shah, and with him went Mir's first living.",
"more_hi": "1739 में करनाल में नादिर शाह से लड़ते हुए ज़ख़्मी होकर चल बसे, और उनके साथ मीर की पहली रोज़ी भी गई।",
"pic": "Emperor Farrukhsiyar Bestows a Jewel on a Nobleman",
"img": "series/mir/people/khandauran.jpg",
"links": [
"nadir",
"muhammadshah"
],
"eps": [],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "muhammadshah",
"g": "court",
"name": "Emperor Muhammad Shah ‘Rangila’",
"dev": "मुहम्मद शाह ‘रंगीला’",
"yrs": "r. 1719–1748",
"tag": "Mughal emperor of his youth",
"tag_hi": "जवानी के दौर के बादशाह",
"intro": "The pleasure-loving emperor whose Delhi was full of music and poetry, and whose army collapsed before Nadir Shah in 1739.",
"intro_hi": "रंगीले बादशाह, जिनकी देहली मौसीक़ी और शायरी से भरी थी, और जिनकी फ़ौज 1739 में नादिर शाह के आगे ढह गई।",
"more": "",
"more_hi": "",
"pic": "Muhammad Shah and Nadir Shah, 1740, Musée Guimet",
"img": "series/mir/people/muhammadshah.jpg",
"links": [
"nadir"
],
"eps": [],
"src": []
},
{
"id": "nadir",
"g": "court",
"name": "Nadir Shah",
"dev": "नादिर शाह",
"yrs": "1688–1747",
"tag": "Invader of 1739",
"tag_hi": "1739 का हमलावर",
"intro": "The ruler of Persia who defeated the Mughals at Karnal and sacked Delhi in 1739, massacring its people and carrying off the Peacock Throne.",
"intro_hi": "ईरान का बादशाह जिसने करनाल में मुग़लों को हराया और 1739 में देहली को लूटा; क़त्ल-ए-आम किया और तख़्त-ए-ताऊस ले गया।",
"more": "For Mir, the plunder of Delhi begins here. ‘Ye nagar sau martaba loota gaya’ — this city was looted a hundred times.",
"more_hi": "मीर के लिए देहली की लूट यहीं से शुरू होती है — ‘ये नगर सौ मर्तबा लूटा गया’।",
"pic": "Muhammad Shah and Nadir Shah, 1740, Musée Guimet",
"img": "series/mir/people/nadir.jpg",
"links": [
"abdali",
"muhammadshah"
],
"eps": [
[
674,
"Z"
]
],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "abdali",
"g": "court",
"name": "Ahmad Shah Abdali",
"dev": "अहमद शाह अब्दाली",
"yrs": "1722–1772",
"tag": "Invader of Delhi again and again",
"tag_hi": "बार-बार देहली पर हमलावर",
"intro": "The Afghan king who invaded India repeatedly from 1748, sacking Delhi in 1757 and defeating the Marathas at Panipat in 1761.",
"intro_hi": "अफ़ग़ान बादशाह जो 1748 से बार-बार हिंदुस्तान पर चढ़ा; 1757 में देहली लूटी और 1761 में पानीपत में मराठों को हराया।",
"more": "Between his raids came the Marathas, the Jats and the Rohillas. Mir lost his house and his living, and his second diwan is written among the ruins.",
"more_hi": "उसके हमलों के बीच मराठे, जाट और रुहेले आए। मीर का घर भी गया, रोज़ी भी; दूसरा दीवान उन्हीं खंडहरों में लिखा गया।",
"pic": "William Hodges - A View of the Ruins of a Palace at Gazipoor (Ghazipler) on the River Ganges - B1978.43.1722 - Yale Center for British Art",
"img": "series/mir/people/abdali.jpg",
"links": [
"nadir",
"nagarmal"
],
"eps": [
[
674,
"Z"
]
],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "nagarmal",
"g": "court",
"name": "Raja Nagar Mal",
"dev": "राजा नागर मल",
"yrs": "",
"tag": "Patron in the bad years",
"tag_hi": "बुरे बरसों के सरपरस्त",
"intro": "A deputy minister at the Mughal court who took Mir into his service. Mir travelled with him from place to place as Delhi fell apart.",
"intro_hi": "मुग़ल दरबार के नायब वज़ीर, जिन्होंने मीर को अपने साथ रखा। देहली बिखरती रही और मीर उनके साथ शहर-शहर फिरते रहे।",
"more": "Mir's many patrons in these years came and went with the fortunes of the court; he names them carefully in Zikr-e-Mir.",
"more_hi": "इन बरसों में मीर के सरपरस्त दरबार की क़िस्मत के साथ बदलते रहे; ज़िक्र-ए-मीर में वो सबका नाम लेते हैं।",
"pic": "Jaunpurbridge William Hodges 1774",
"img": "series/mir/people/nagarmal.jpg",
"links": [
"abdali"
],
"eps": [
[
674,
"Z"
]
],
"src": [
[
"Dawn: Mir's patrons",
"https://www.dawn.com/news/amp/1434446"
]
]
},
{
"id": "asaf",
"g": "court",
"name": "Nawab Asaf-ud-Daula",
"dev": "नवाब आसफ़-उद-दौला",
"yrs": "r. 1775–1797",
"tag": "Nawab of Awadh, his Lucknow patron",
"tag_hi": "अवध के नवाब, लखनऊ के सरपरस्त",
"intro": "The lavish Nawab of Awadh who built Lucknow's great Imambara. In 1782 he invited the old poet from ruined Delhi, and gave him honour and a stipend.",
"intro_hi": "अवध के दरियादिल नवाब, जिन्होंने लखनऊ का बड़ा इमामबाड़ा बनवाया। 1782 में उजड़ी देहली से बूढ़े शायर को बुलाया, इज़्ज़त दी, वज़ीफ़ा दिया।",
"more": "Mir's proud temper never quite fitted the court, and he drew away from it in his last years; but the stipend went on.",
"more_hi": "मीर का ख़ुद्दार मिज़ाज दरबार से कभी पूरा न मिला, और आख़िरी बरसों में वो उससे दूर हो गए; मगर वज़ीफ़ा जारी रहा।",
"pic": "Asif musicians 1812",
"img": "series/mir/people/asaf.jpg",
"links": [
"saadat"
],
"eps": [
[
1043,
"Z"
],
[
1299,
"Z"
]
],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "saadat",
"g": "court",
"name": "Nawab Saadat Ali Khan",
"dev": "नवाब सआदत अली ख़ान",
"yrs": "r. 1798–1814",
"tag": "The next Nawab",
"tag_hi": "अगले नवाब",
"intro": "Asaf-ud-Daula's successor, who kept up Mir's stipend. Mir, by one well-known story, once sent back the robes and money he offered.",
"intro_hi": "आसफ़-उद-दौला के जानशीन, जिन्होंने मीर का वज़ीफ़ा जारी रखा। एक मशहूर क़िस्से के मुताबिक़ मीर ने एक बार उनका भेजा ख़िलअत और रुपया लौटा दिया।",
"more": "",
"more_hi": "",
"pic": "Portrait of Muhammad 'Ali Khan, Nawab of Arcot and Prince of the Carnatic (1718–1795) (by John Smart)",
"img": "series/mir/people/saadat.jpg",
"links": [
"asaf"
],
"eps": [],
"src": [
[
"New Age Islam: Mir, romancer of Delhi",
"https://newageislam.com/islamic-personalities/mir-taqi-mir-romancer-delhi/d/108832"
]
]
},
{
"id": "sauda",
"g": "rivals",
"name": "Mirza Muhammad Rafi ‘Sauda’",
"dev": "मिर्ज़ा मुहम्मद रफ़ी ‘सौदा’",
"yrs": "d. 1781",
"tag": "The other great poet of Delhi",
"tag_hi": "देहली के दूसरे बड़े शायर",
"intro": "Mir's great contemporary, master of the qasida and of biting satire. Delhi's poetry of the age is usually spoken of as ‘Mir and Sauda’.",
"intro_hi": "मीर के बड़े हमअसर, क़सीदे और तीखी हजो के उस्ताद। उस दौर की देहली की शायरी को अक्सर ‘मीर और सौदा’ कहकर याद किया जाता है।",
"more": "He too left Delhi for the east and died in Lucknow in 1781, the year before Mir arrived there.",
"more_hi": "वो भी देहली छोड़कर पूरब गए और 1781 में लखनऊ में चल बसे, मीर के वहाँ पहुँचने से एक साल पहले।",
"pic": "Amir Hasan Dihlavi - A Garden Scene with a Man (Probably the Poet Himself) Kissing the Prince's Feet - Walters W650113A - Open Reverse",
"img": "series/mir/people/sauda.jpg",
"links": [
"dard",
"mazhar"
],
"eps": [],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "dard",
"g": "rivals",
"name": "Khwaja Mir ‘Dard’",
"dev": "ख़्वाजा मीर ‘दर्द’",
"yrs": "1721–1785",
"tag": "Sufi poet of Delhi",
"tag_hi": "देहली के सूफ़ी शायर",
"intro": "Delhi's great Sufi poet, who stayed on in the ruined city when others left. His short, pure ghazals are counted with Mir's and Sauda's.",
"intro_hi": "देहली के बड़े सूफ़ी शायर, जो सबके जाने के बाद भी उजड़े शहर में रहे। उनकी छोटी, पाक ग़ज़लें मीर और सौदा के साथ गिनी जाती हैं।",
"more": "",
"more_hi": "",
"pic": "Khwaja Mir Dard, period portrait. Public domain, via Wikimedia Commons",
"img": "series/mir/people/dard.jpg",
"links": [
"sauda",
"mazhar"
],
"eps": [],
"src": []
},
{
"id": "mazhar",
"g": "rivals",
"name": "Mirza Mazhar Jan-e-Janan",
"dev": "मिर्ज़ा मज़हर जान-ए-जानाँ",
"yrs": "1699–1781",
"tag": "Sufi master and poet",
"tag_hi": "सूफ़ी पीर और शायर",
"intro": "A Naqshbandi Sufi master and poet of Delhi, one of the reformers who cleaned up the Urdu ghazal in Mir's youth. He was murdered in 1781.",
"intro_hi": "देहली के नक़्शबंदी सूफ़ी पीर और शायर, जिन्होंने मीर की जवानी में उर्दू ग़ज़ल की ज़बान सँवारी। 1781 में क़त्ल किए गए।",
"more": "",
"more_hi": "",
"pic": "Govardhan. Astrologer and Holy Men. A page from the Late Shah Jahan Album. ca. 1650, Musee Guimet, Paris",
"img": "series/mir/people/mazhar.jpg",
"links": [
"dard",
"sauda"
],
"eps": [],
"src": []
},
{
"id": "mirhasan",
"g": "rivals",
"name": "Mir Hasan",
"dev": "मीर हसन",
"yrs": "c.1727–1786",
"tag": "Poet of the great masnavi",
"tag_hi": "बड़ी मसनवी के शायर",
"intro": "A Delhi poet who also moved to Awadh, author of the much-loved masnavi Sihr-ul-Bayan.",
"intro_hi": "देहली के शायर जो अवध चले गए; मशहूर मसनवी सेहर-उल-बयान के ख़ालिक़।",
"more": "",
"more_hi": "",
"pic": "Portrait of Prince Sam Mirza Safavid",
"img": "series/mir/people/mirhasan.jpg",
"links": [
"sauda"
],
"eps": [],
"src": []
},
{
"id": "saadatali",
"g": "rivals",
"name": "Sayyid Sa'adat Ali of Amroha",
"dev": "अमरोहा के सैयद सआदत अली",
"yrs": "",
"tag": "Who set him on Urdu verse",
"tag_hi": "जिन्होंने उर्दू शेर की राह दिखाई",
"intro": "A Sayyid from Amroha who, Mir says, urged him to write poetry in Rekhta, the Urdu of Delhi, in the manner of Persian verse.",
"intro_hi": "अमरोहा के एक सैयद, जिन्होंने, मीर कहते हैं, उन्हें फ़ारसी के अंदाज़ में रेख़्ता यानी उर्दू में शेर कहने पर लगाया।",
"more": "",
"more_hi": "",
"pic": "Amarsingh",
"img": "series/mir/people/saadatali.jpg",
"links": [],
"eps": [],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "wali",
"g": "masters",
"name": "Wali Dakhani",
"dev": "वली दकनी",
"yrs": "c.1667–1707",
"tag": "Father of the Urdu ghazal",
"tag_hi": "उर्दू ग़ज़ल के बाबा",
"intro": "The poet from the Deccan whose diwan, arriving in Delhi early in the 18th century, showed the city's poets that the ghazal could be written in their own spoken tongue.",
"intro_hi": "दकन के शायर जिनका दीवान अठारहवीं सदी की शुरुआत में देहली पहुँचा, और देहली के शायरों ने देखा कि ग़ज़ल अपनी बोली में भी कही जा सकती है।",
"more": "",
"more_hi": "",
"pic": "Album Page with Three Poems (6125081096)",
"img": "series/mir/people/wali.jpg",
"links": [],
"eps": [],
"src": []
},
{
"id": "ghalib",
"g": "masters",
"name": "Mirza Ghalib",
"dev": "मिर्ज़ा ग़ालिब",
"yrs": "1797–1869",
"tag": "The great poet after him",
"tag_hi": "उनके बाद के बड़े शायर",
"intro": "Born the century after Mir, Ghalib bowed to him: ‘You are not the only master of Rekhta, Ghalib; they say in the old days there was one Mir too.’",
"intro_hi": "मीर के एक सदी बाद पैदा हुए ग़ालिब ने उनके आगे सर झुकाया: ‘रेख़्ते के तुम्हीं उस्ताद नहीं हो ग़ालिब, कहते हैं अगले ज़माने में कोई मीर भी था।’",
"more": "His own series, Ghalib Zinda Hai, is on Lifeofline Movies.",
"more_hi": "उनकी अपनी सीरीज़, ग़ालिब ज़िंदा है, लाइफ़ऑफ़लाइन मूवीज़ पर है।",
"pic": "Mirza Ghalib, photograph, 1869",
"img": "series/mir/people/ghalib.jpg",
"links": [],
"eps": [],
"src": [
[
"Wikipedia: Mir Taqi Mir",
"https://en.wikipedia.org/wiki/Mir_Taqi_Mir"
]
]
},
{
"id": "majnun",
"g": "legends",
"name": "Laila & Majnun",
"dev": "लैला-मजनूँ",
"yrs": "",
"tag": "Love's madness",
"tag_hi": "इश्क़ का जुनून",
"intro": "Qais, who loved Laila so much he was called Majnun, the madman, and wandered the desert with the wild animals. Mir, who knew madness himself, returns to him again and again.",
"intro_hi": "क़ैस, जिसने लैला से ऐसा इश्क़ किया कि मजनूँ यानी दीवाना कहलाया और सहरा में जानवरों के साथ फिरा। ख़ुद जुनून झेल चुके मीर बार-बार उसके पास लौटते हैं।",
"more": "",
"more_hi": "",
"pic": "Majnun with the wild animals, Persian painting",
"img": "series/mir/people/majnun.jpg",
"links": [
"farhad"
],
"eps": [
[
77,
"g"
],
[
129,
"g"
],
[
133,
"g"
],
[
292,
"g"
],
[
551,
"g"
],
[
703,
"g"
],
[
707,
"g"
],
[
779,
"g"
],
[
893,
"g"
]
],
"src": []
},
{
"id": "farhad",
"g": "legends",
"name": "Farhad & Shirin",
"dev": "फ़रहाद-शीरीं",
"yrs": "",
"tag": "The mountain-cutter",
"tag_hi": "पहाड़ काटने वाला",
"intro": "The stonecutter who, for love of the princess Shirin, was set to cut a channel through a mountain — and died by his own axe on a false report of her death. Called Kohkan, the mountain-digger.",
"intro_hi": "संगतराश जिसे शीरीं की ख़ातिर पहाड़ काटकर नहर लाने पर लगाया गया, और जो उसकी मौत की झूठी ख़बर सुनकर अपने ही तेशे से मर गया। कोहकन कहलाया।",
"more": "",
"more_hi": "",
"pic": "Lovers, Indian painting, 18th century",
"img": "series/mir/people/farhad.jpg",
"links": [
"majnun"
],
"eps": [
[
200,
"g"
],
[
292,
"g"
],
[
507,
"g"
],
[
551,
"g"
],
[
707,
"g"
],
[
779,
"g"
]
],
"src": []
},
{
"id": "yusuf",
"g": "legends",
"name": "Yusuf & Zulaikha",
"dev": "यूसुफ़-ज़ुलेख़ा",
"yrs": "",
"tag": "Beauty itself",
"tag_hi": "हुस्न ख़ुद",
"intro": "Joseph of scripture, so beautiful he was sold in Egypt's slave-market and loved to ruin by Zulaikha, his master's wife. In the ghazal he is beauty, and its price.",
"intro_hi": "यूसुफ़, इतने हसीन कि मिस्र के बाज़ार में बिके और मालिक की बीवी ज़ुलेख़ा उन पर फ़िदा हो गई। ग़ज़ल में वो हुस्न भी हैं और हुस्न की क़ीमत भी।",
"more": "",
"more_hi": "",
"pic": "The dream of Zulaikha, Mughal painting",
"img": "series/mir/people/yusuf.jpg",
"links": [],
"eps": [
[
26,
"g"
],
[
71,
"g"
],
[
779,
"g"
]
],
"src": []
},
{
"id": "mansur",
"g": "legends",
"name": "Mansur al-Hallaj",
"dev": "मंसूर हल्लाज",
"yrs": "858–922",
"tag": "Hanged for the truth",
"tag_hi": "सच के लिए सूली",
"intro": "The Sufi of Baghdad who cried ‘Ana'l-Haqq’ — ‘I am the Truth’ — and was executed for it. For Mir he is the man who is hanged for speaking the truth.",
"intro_hi": "बग़दाद का सूफ़ी जिसने ‘अनल-हक़’ — ‘मैं हक़ हूँ’ — कहा और सूली चढ़ा। मीर के लिए वो है जो सच बोलने पर दार पर खींचा जाता है।",
"more": "",
"more_hi": "",
"pic": "Dervishes dancing before a group of Muslim divines (6125090208)",
"img": "series/mir/people/mansur.jpg",
"links": [],
"eps": [
[
77,
"g"
],
[
341,
"g"
]
],
"src": []
},
{
"id": "khizr",
"g": "legends",
"name": "Khizr, Sikandar & Isa",
"dev": "ख़िज़्र, सिकंदर, ईसा",
"yrs": "",
"tag": "The undying guide, the king, the healer",
"tag_hi": "अमर रहनुमा, बादशाह, मसीहा",
"intro": "Khizr found the water of life and never dies; Sikandar, Alexander, went looking for it and failed; Isa, Jesus, raised the dead with his breath. Mir sets them all beside the beloved — and finds them wanting.",
"intro_hi": "ख़िज़्र ने आब-ए-हयात पाया और अमर हुए; सिकंदर ढूँढने निकला और ख़ाली लौटा; ईसा की साँस मुर्दे जिला देती थी। मीर इन सबको महबूब के आगे रखते हैं — और कम पाते हैं।",
"more": "",
"more_hi": "",
"pic": "Khwaja Khizr, Indian painting, c.1760",
"img": "series/mir/people/khizr.jpg",
"links": [],
"eps": [
[
106,
"g"
],
[
465,
"g"
],
[
551,
"g"
],
[
789,
"g"
]
],
"src": []
},
{
"id": "musa",
"g": "legends",
"name": "Musa at Mount Tur",
"dev": "मूसा, कोह-ए-तूर",
"yrs": "",
"tag": "The flame on the mountain",
"tag_hi": "पहाड़ पर शोला",
"intro": "On Mount Sinai Moses asked to see God, and the mountain burst into flame. Mir finds that same flame hidden even in a pebble.",
"intro_hi": "कोह-ए-तूर पर मूसा ने ख़ुदा का दीदार माँगा और पहाड़ पर शोला भड़का। मीर वही शोला एक कंकर में भी छिपा पाते हैं।",
"more": "",
"more_hi": "",
"pic": "A kneeling holy man, 1558",
"img": "series/mir/people/musa.jpg",
"links": [],
"eps": [
[
536,
"g"
]
],
"src": []
}
];
