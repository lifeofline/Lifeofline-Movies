// People in Ghalib's life and work, for the "Ghalib's world" page. Built from our episode scripts:
// eps = [episode number, where the name comes up: g ghazal talk, K letter, Q anecdote, Z chapter opening].
// Pictures are public-domain period art and photographs of places (not portraits of these people); credits in series/ghalib/people/CREDITS.txt.
export const PEOPLE_GROUPS = [["family", "Family"], ["court", "Kings, courts & patrons"], ["friends", "Friends, pupils & letters"], ["rivals", "Rivals & poets of his time"], ["masters", "Poets before him"], ["legends", "Legends in his shers"]];
export const PEOPLE = [
{
"id": "father",
"g": "family",
"name": "Mirza Abdullah Baig Khan",
"dev": "मिर्ज़ा अब्दुल्लाह बेग ख़ाँ",
"yrs": "d. 1802",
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
]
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
]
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
]
},
{
"id": "maroof",
"g": "family",
"name": "Nawab Ilahi Bakhsh Khan ‘Maroof’",
"dev": "नवाब इलाही बख़्श ख़ाँ ‘मारूफ़’",
"yrs": "",
"tag": "Father-in-law",
"intro": "A Delhi nobleman of the Loharu family, poet and Sufi. His marriage alliance brought Ghalib from Agra to Delhi.",
"pic": "A house on Chandni Chowk, 1858",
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
]
},
{
"id": "yusuf_bro",
"g": "family",
"name": "Mirza Yusuf",
"dev": "मिर्ज़ा यूसुफ़",
"yrs": "d. 1857",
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
},
{
"id": "tafta",
"g": "friends",
"name": "Munshi Hargopal ‘Tafta’",
"dev": "मुंशी हरगोपाल ‘तफ़्ता’",
"yrs": "",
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
},
{
"id": "zauq",
"g": "rivals",
"name": "Shaikh Ibrahim ‘Zauq’",
"dev": "शेख़ इब्राहीम ‘ज़ौक़’",
"yrs": "1790–1854",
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
]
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
"eps": []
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
]
},
{
"id": "hali",
"g": "rivals",
"name": "Altaf Husain ‘Hali’",
"dev": "अल्ताफ़ हुसैन ‘हाली’",
"yrs": "1837–1914",
"tag": "Pupil and biographer",
"intro": "Ghalib's young pupil, whose Yadgar-e-Ghalib (1897) is the first life of the poet.",
"pic": "The Delhi Institute, c.1860",
"img": "series/ghalib/people/hali.jpg",
"links": [],
"eps": []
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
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
]
}
];
