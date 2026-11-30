// ─────────────────────────────────────────────────────────────────────────────
// Sher meanings  ·  the "meaning layer" (pilot).
//
// A plain-language explanation for each sher, so a listener can tap to understand
// what a verse means while they hear it. Keyed by the ghazal's production number
// (see ghalib.js / the sher-timings files), then by sher position (1-based, in the
// order they are recited). Each entry:
//   en    – a short paraphrase in English
//   hi    – the same in Hindi/Urdu (Devanagari)
//   words – a few difficult words glossed: [term, meaning]
//
// PILOT: only ghazal 202 ("Dil-e-Nadan", Episode 1) is filled in. Ghazals without
// an entry simply show no "meaning" control — nothing else changes. To switch the
// whole feature off, set MEANING_LAYER = false in player.js.
//
// REMOVING THIS FEATURE: delete this file and remove the comment-fenced
// [MEANING_LAYER] blocks in player.js and styles.css.
// ─────────────────────────────────────────────────────────────────────────────

export const MEANINGS = {
  // 202 · Dil-e-Nadan tujhe hua kya hai
  "202": [
    { en: "O foolish heart, what has come over you? After all — is there even a cure for this pain? He scolds his own heart, half-tender, half-exasperated: the ache of love may have no remedy at all.",
      hi: "ऐ नादान दिल, तुझे आख़िर हुआ क्या है? इस दर्द की दवा है भी तो क्या? शायर अपने ही दिल से उलझता है — इश्क़ के इस दर्द का शायद कोई इलाज है ही नहीं।",
      words: [["दिल-ए-नादाँ", "the foolish, innocent heart"], ["दवा", "cure, remedy"]] },
    { en: "I am all longing; she is all indifference. Lord, what kind of affair is this? The lover yearns, the beloved stays cold — and the imbalance baffles him.",
      hi: "मैं तो मुश्ताक़ (बेताब) हूँ और वो बेज़ार (बेरुख़) — या ख़ुदा, ये माजरा क्या है!",
      words: [["मुश्ताक़", "longing, eager"], ["बे-ज़ार", "weary, averse"], ["माजरा", "affair, matter"]] },
    { en: "I too have a tongue in my mouth — if only you would ask me what it is I want. He can speak his desire; he only needs to be asked. A quiet plea.",
      hi: "मेरे मुँह में भी ज़बान है — काश तुम पूछो कि मेरा मुद्दआ (मक़सद) क्या है।",
      words: [["मुद्दआ'", "purpose, what one wants"]] },
    { en: "When nothing exists except You — then what, O God, is all this clamour? A mystical turn: if only the Divine is truly real, what is this whole uproar of the world and its beauties?",
      hi: "जब तेरे सिवा कुछ है ही नहीं, तो ऐ ख़ुदा ये सारा हंगामा (दुनिया का शोर) फिर क्या है?",
      words: [["मौजूद", "existing, present"], ["हंगामा", "clamour, uproar"]] },
    { en: "Then these fairy-faced people — what are they? And these coquettish glances, airs and graces? Following on: if only God exists, where do these bewitching beauties and their flirtations come from?",
      hi: "फिर ये परी जैसे चेहरे वाले लोग कौन हैं? और ये ग़म्ज़ा, इश्वा, अदा (नाज़-नख़रे) क्या हैं?",
      words: [["परी-चेहरा", "fairy-faced"], ["ग़म्ज़ा", "a coquettish glance"], ["इश्वा", "coquetry"], ["अदा", "a graceful gesture"]] },
    { en: "Why this curl in the amber-scented tresses, this glance from kohl-dark eyes? The wonder at the beloved's beauty goes on — each feature a marvel he cannot account for.",
      hi: "अंबर-सी महकती ज़ुल्फ़ में ये बल (शिकन) क्यों है? सुरमा लगी आँख की ये निगाह क्या है?",
      words: [["शिकन", "a fold, a curl"], ["ज़ुल्फ़-ए-अंबरीं", "amber-scented tresses"], ["चश्म-ए-सुरमा", "a kohl-lined eye"]] },
    { en: "And where have the green grass and the roses come from — what is this cloud, what is this breeze? The wonder widens from the beloved to the whole of nature, which should not exist if only God does.",
      hi: "ये हरियाली और फूल कहाँ से आए? बादल क्या चीज़ है, और हवा क्या है?",
      words: [["सब्ज़ा", "greenery"], ["गुल", "rose, flower"], ["अब्र", "cloud"]] },
    { en: "I hope for faithfulness from the very one who doesn't even know what faithfulness is. A wry, clear-eyed lament about hope placed where it can't be met.",
      hi: "मैं उनसे वफ़ा की उम्मीद रखता हूँ — जो जानते ही नहीं कि वफ़ा होती क्या है।",
      words: [["वफ़ा", "faithfulness, loyalty"]] },
    { en: "“Do good and good will come to you” — and what else is a dervish's cry anyway? He half-mocks the street-beggar's easy refrain; such ready wisdom is all a dervish has to call out.",
      hi: "‘भला कर, तेरा भला होगा’ — बस यही तो दरवेश की सदा (पुकार) है, और क्या!",
      words: [["दरवेश", "a wandering ascetic or beggar"], ["सदा", "a call, a cry"]] },
    { en: "I lay my life down for you — I know no prayer finer than that. To sacrifice himself for the beloved is the only blessing he knows how to offer.",
      hi: "मैं अपनी जान तुम पर निसार (क़ुर्बान) करता हूँ — इससे बड़ी दुआ मैं जानता ही नहीं।",
      words: [["निसार करना", "to sacrifice"], ["दुआ", "prayer, blessing"]] },
    { en: "I grant that Ghalib is worth nothing — but if he comes free of charge, where's the harm? The closing signature-sher: self-deprecating and sly — take me, I'm worthless, yet I cost you nothing.",
      hi: "मान लिया कि ‘ग़ालिब’ कुछ भी नहीं — पर अगर मुफ़्त में मिल जाए, तो बुरा क्या है!",
      words: [["मुफ़्त", "free, at no cost"]] },
  ],
};

// Return the meaning for sher `n` (1-based) of a ghazal, or null if none is filed.
export function meaningFor(ghazalNo, n) {
  if (!ghazalNo || !n) return null;
  const g = MEANINGS[String(parseInt(ghazalNo, 10))];
  return (g && g[n - 1]) || null;
}
