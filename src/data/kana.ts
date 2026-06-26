export type KanaChar = {
  char: string;
  romaji: string;
  type: "hiragana" | "katakana";
  group: "gojuon" | "dakuten" | "handakuten" | "yoon";
  row: string;
  example?: { word: string; meaning: string; reading: string };
};

const hiraganaGojuon: KanaChar[] = [
  { char: "あ", romaji: "a", type: "hiragana", group: "gojuon", row: "a", example: { word: "あめ", meaning: "rain", reading: "ame" } },
  { char: "い", romaji: "i", type: "hiragana", group: "gojuon", row: "a", example: { word: "いぬ", meaning: "dog", reading: "inu" } },
  { char: "う", romaji: "u", type: "hiragana", group: "gojuon", row: "a", example: { word: "うみ", meaning: "sea", reading: "umi" } },
  { char: "え", romaji: "e", type: "hiragana", group: "gojuon", row: "a", example: { word: "えき", meaning: "station", reading: "eki" } },
  { char: "お", romaji: "o", type: "hiragana", group: "gojuon", row: "a", example: { word: "おと", meaning: "sound", reading: "oto" } },
  { char: "か", romaji: "ka", type: "hiragana", group: "gojuon", row: "ka", example: { word: "かさ", meaning: "umbrella", reading: "kasa" } },
  { char: "き", romaji: "ki", type: "hiragana", group: "gojuon", row: "ka", example: { word: "きく", meaning: "to listen", reading: "kiku" } },
  { char: "く", romaji: "ku", type: "hiragana", group: "gojuon", row: "ka", example: { word: "くも", meaning: "cloud", reading: "kumo" } },
  { char: "け", romaji: "ke", type: "hiragana", group: "gojuon", row: "ka", example: { word: "けさ", meaning: "this morning", reading: "kesa" } },
  { char: "こ", romaji: "ko", type: "hiragana", group: "gojuon", row: "ka", example: { word: "こえ", meaning: "voice", reading: "koe" } },
  { char: "さ", romaji: "sa", type: "hiragana", group: "gojuon", row: "sa", example: { word: "さくら", meaning: "cherry blossom", reading: "sakura" } },
  { char: "し", romaji: "shi", type: "hiragana", group: "gojuon", row: "sa", example: { word: "しろ", meaning: "white", reading: "shiro" } },
  { char: "す", romaji: "su", type: "hiragana", group: "gojuon", row: "sa", example: { word: "すし", meaning: "sushi", reading: "sushi" } },
  { char: "せ", romaji: "se", type: "hiragana", group: "gojuon", row: "sa", example: { word: "せかい", meaning: "world", reading: "sekai" } },
  { char: "そ", romaji: "so", type: "hiragana", group: "gojuon", row: "sa", example: { word: "そら", meaning: "sky", reading: "sora" } },
  { char: "た", romaji: "ta", type: "hiragana", group: "gojuon", row: "ta", example: { word: "たべる", meaning: "to eat", reading: "taberu" } },
  { char: "ち", romaji: "chi", type: "hiragana", group: "gojuon", row: "ta", example: { word: "ちず", meaning: "map", reading: "chizu" } },
  { char: "つ", romaji: "tsu", type: "hiragana", group: "gojuon", row: "ta", example: { word: "つき", meaning: "moon", reading: "tsuki" } },
  { char: "て", romaji: "te", type: "hiragana", group: "gojuon", row: "ta", example: { word: "てがみ", meaning: "letter", reading: "tegami" } },
  { char: "と", romaji: "to", type: "hiragana", group: "gojuon", row: "ta", example: { word: "とり", meaning: "bird", reading: "tori" } },
  { char: "な", romaji: "na", type: "hiragana", group: "gojuon", row: "na", example: { word: "なつ", meaning: "summer", reading: "natsu" } },
  { char: "に", romaji: "ni", type: "hiragana", group: "gojuon", row: "na", example: { word: "にほん", meaning: "Japan", reading: "nihon" } },
  { char: "ぬ", romaji: "nu", type: "hiragana", group: "gojuon", row: "na", example: { word: "ぬの", meaning: "cloth", reading: "nuno" } },
  { char: "ね", romaji: "ne", type: "hiragana", group: "gojuon", row: "na", example: { word: "ねこ", meaning: "cat", reading: "neko" } },
  { char: "の", romaji: "no", type: "hiragana", group: "gojuon", row: "na", example: { word: "のみもの", meaning: "drink", reading: "nomimono" } },
  { char: "は", romaji: "ha", type: "hiragana", group: "gojuon", row: "ha", example: { word: "はな", meaning: "flower", reading: "hana" } },
  { char: "ひ", romaji: "hi", type: "hiragana", group: "gojuon", row: "ha", example: { word: "ひと", meaning: "person", reading: "hito" } },
  { char: "ふ", romaji: "fu", type: "hiragana", group: "gojuon", row: "ha", example: { word: "ふゆ", meaning: "winter", reading: "fuyu" } },
  { char: "へ", romaji: "he", type: "hiragana", group: "gojuon", row: "ha", example: { word: "へや", meaning: "room", reading: "heya" } },
  { char: "ほ", romaji: "ho", type: "hiragana", group: "gojuon", row: "ha", example: { word: "ほん", meaning: "book", reading: "hon" } },
  { char: "ま", romaji: "ma", type: "hiragana", group: "gojuon", row: "ma", example: { word: "まど", meaning: "window", reading: "mado" } },
  { char: "み", romaji: "mi", type: "hiragana", group: "gojuon", row: "ma", example: { word: "みず", meaning: "water", reading: "mizu" } },
  { char: "む", romaji: "mu", type: "hiragana", group: "gojuon", row: "ma", example: { word: "むし", meaning: "insect", reading: "mushi" } },
  { char: "め", romaji: "me", type: "hiragana", group: "gojuon", row: "ma", example: { word: "め", meaning: "eye", reading: "me" } },
  { char: "も", romaji: "mo", type: "hiragana", group: "gojuon", row: "ma", example: { word: "もり", meaning: "forest", reading: "mori" } },
  { char: "や", romaji: "ya", type: "hiragana", group: "gojuon", row: "ya", example: { word: "やま", meaning: "mountain", reading: "yama" } },
  { char: "ゆ", romaji: "yu", type: "hiragana", group: "gojuon", row: "ya", example: { word: "ゆき", meaning: "snow", reading: "yuki" } },
  { char: "よ", romaji: "yo", type: "hiragana", group: "gojuon", row: "ya", example: { word: "よる", meaning: "night", reading: "yoru" } },
  { char: "ら", romaji: "ra", type: "hiragana", group: "gojuon", row: "ra", example: { word: "らいねん", meaning: "next year", reading: "rainen" } },
  { char: "り", romaji: "ri", type: "hiragana", group: "gojuon", row: "ra", example: { word: "りんご", meaning: "apple", reading: "ringo" } },
  { char: "る", romaji: "ru", type: "hiragana", group: "gojuon", row: "ra", example: { word: "るす", meaning: "absence", reading: "rusu" } },
  { char: "れ", romaji: "re", type: "hiragana", group: "gojuon", row: "ra", example: { word: "れきし", meaning: "history", reading: "rekishi" } },
  { char: "ろ", romaji: "ro", type: "hiragana", group: "gojuon", row: "ra", example: { word: "ろく", meaning: "six", reading: "roku" } },
  { char: "わ", romaji: "wa", type: "hiragana", group: "gojuon", row: "wa", example: { word: "わたし", meaning: "I/me", reading: "watashi" } },
  { char: "を", romaji: "wo", type: "hiragana", group: "gojuon", row: "wa", example: { word: "を", meaning: "(object particle)", reading: "wo" } },
  { char: "ん", romaji: "n", type: "hiragana", group: "gojuon", row: "n", example: { word: "にほん", meaning: "Japan", reading: "nihon" } },
];

const hiraganaDakuten: KanaChar[] = [
  { char: "が", romaji: "ga", type: "hiragana", group: "dakuten", row: "ga", example: { word: "がっこう", meaning: "school", reading: "gakkou" } },
  { char: "ぎ", romaji: "gi", type: "hiragana", group: "dakuten", row: "ga", example: { word: "ぎんこう", meaning: "bank", reading: "ginkou" } },
  { char: "ぐ", romaji: "gu", type: "hiragana", group: "dakuten", row: "ga", example: { word: "ぐんて", meaning: "gloves", reading: "gunte" } },
  { char: "げ", romaji: "ge", type: "hiragana", group: "dakuten", row: "ga", example: { word: "げんき", meaning: "healthy", reading: "genki" } },
  { char: "ご", romaji: "go", type: "hiragana", group: "dakuten", row: "ga", example: { word: "ごご", meaning: "afternoon", reading: "gogo" } },
  { char: "ざ", romaji: "za", type: "hiragana", group: "dakuten", row: "za", example: { word: "ざっし", meaning: "magazine", reading: "zasshi" } },
  { char: "じ", romaji: "ji", type: "hiragana", group: "dakuten", row: "za", example: { word: "じかん", meaning: "time", reading: "jikan" } },
  { char: "ず", romaji: "zu", type: "hiragana", group: "dakuten", row: "za", example: { word: "ずつう", meaning: "headache", reading: "zutsuu" } },
  { char: "ぜ", romaji: "ze", type: "hiragana", group: "dakuten", row: "za", example: { word: "ぜんぶ", meaning: "all", reading: "zenbu" } },
  { char: "ぞ", romaji: "zo", type: "hiragana", group: "dakuten", row: "za", example: { word: "ぞう", meaning: "elephant", reading: "zou" } },
  { char: "だ", romaji: "da", type: "hiragana", group: "dakuten", row: "da", example: { word: "だいがく", meaning: "university", reading: "daigaku" } },
  { char: "ぢ", romaji: "di", type: "hiragana", group: "dakuten", row: "da" },
  { char: "づ", romaji: "du", type: "hiragana", group: "dakuten", row: "da" },
  { char: "で", romaji: "de", type: "hiragana", group: "dakuten", row: "da", example: { word: "でんわ", meaning: "telephone", reading: "denwa" } },
  { char: "ど", romaji: "do", type: "hiragana", group: "dakuten", row: "da", example: { word: "どうぶつ", meaning: "animal", reading: "doubutsu" } },
  { char: "ば", romaji: "ba", type: "hiragana", group: "dakuten", row: "ba", example: { word: "ばん", meaning: "evening", reading: "ban" } },
  { char: "び", romaji: "bi", type: "hiragana", group: "dakuten", row: "ba", example: { word: "びじゅつ", meaning: "art", reading: "bijutsu" } },
  { char: "ぶ", romaji: "bu", type: "hiragana", group: "dakuten", row: "ba", example: { word: "ぶんか", meaning: "culture", reading: "bunka" } },
  { char: "べ", romaji: "be", type: "hiragana", group: "dakuten", row: "ba", example: { word: "べんきょう", meaning: "study", reading: "benkyou" } },
  { char: "ぼ", romaji: "bo", type: "hiragana", group: "dakuten", row: "ba", example: { word: "ぼうし", meaning: "hat", reading: "boushi" } },
];

const hiraganaHandakuten: KanaChar[] = [
  { char: "ぱ", romaji: "pa", type: "hiragana", group: "handakuten", row: "pa", example: { word: "ぱん", meaning: "bread", reading: "pan" } },
  { char: "ぴ", romaji: "pi", type: "hiragana", group: "handakuten", row: "pa", example: { word: "ぴあの", meaning: "piano", reading: "piano" } },
  { char: "ぷ", romaji: "pu", type: "hiragana", group: "handakuten", row: "pa" },
  { char: "ぺ", romaji: "pe", type: "hiragana", group: "handakuten", row: "pa", example: { word: "ぺん", meaning: "pen", reading: "pen" } },
  { char: "ぽ", romaji: "po", type: "hiragana", group: "handakuten", row: "pa" },
];

const hiraganaYoon: KanaChar[] = [
  { char: "きゃ", romaji: "kya", type: "hiragana", group: "yoon", row: "kya" },
  { char: "きゅ", romaji: "kyu", type: "hiragana", group: "yoon", row: "kya" },
  { char: "きょ", romaji: "kyo", type: "hiragana", group: "yoon", row: "kya" },
  { char: "しゃ", romaji: "sha", type: "hiragana", group: "yoon", row: "sha" },
  { char: "しゅ", romaji: "shu", type: "hiragana", group: "yoon", row: "sha" },
  { char: "しょ", romaji: "sho", type: "hiragana", group: "yoon", row: "sha" },
  { char: "ちゃ", romaji: "cha", type: "hiragana", group: "yoon", row: "cha" },
  { char: "ちゅ", romaji: "chu", type: "hiragana", group: "yoon", row: "cha" },
  { char: "ちょ", romaji: "cho", type: "hiragana", group: "yoon", row: "cha" },
  { char: "にゃ", romaji: "nya", type: "hiragana", group: "yoon", row: "nya" },
  { char: "にゅ", romaji: "nyu", type: "hiragana", group: "yoon", row: "nya" },
  { char: "にょ", romaji: "nyo", type: "hiragana", group: "yoon", row: "nya" },
  { char: "ひゃ", romaji: "hya", type: "hiragana", group: "yoon", row: "hya" },
  { char: "ひゅ", romaji: "hyu", type: "hiragana", group: "yoon", row: "hya" },
  { char: "ひょ", romaji: "hyo", type: "hiragana", group: "yoon", row: "hya" },
  { char: "みゃ", romaji: "mya", type: "hiragana", group: "yoon", row: "mya" },
  { char: "みゅ", romaji: "myu", type: "hiragana", group: "yoon", row: "mya" },
  { char: "みょ", romaji: "myo", type: "hiragana", group: "yoon", row: "mya" },
  { char: "りゃ", romaji: "rya", type: "hiragana", group: "yoon", row: "rya" },
  { char: "りゅ", romaji: "ryu", type: "hiragana", group: "yoon", row: "rya" },
  { char: "りょ", romaji: "ryo", type: "hiragana", group: "yoon", row: "rya" },
  { char: "ぎゃ", romaji: "gya", type: "hiragana", group: "yoon", row: "gya" },
  { char: "ぎゅ", romaji: "gyu", type: "hiragana", group: "yoon", row: "gya" },
  { char: "ぎょ", romaji: "gyo", type: "hiragana", group: "yoon", row: "gya" },
  { char: "じゃ", romaji: "ja", type: "hiragana", group: "yoon", row: "ja" },
  { char: "じゅ", romaji: "ju", type: "hiragana", group: "yoon", row: "ja" },
  { char: "じょ", romaji: "jo", type: "hiragana", group: "yoon", row: "ja" },
  { char: "びゃ", romaji: "bya", type: "hiragana", group: "yoon", row: "bya" },
  { char: "びゅ", romaji: "byu", type: "hiragana", group: "yoon", row: "bya" },
  { char: "びょ", romaji: "byo", type: "hiragana", group: "yoon", row: "bya" },
  { char: "ぴゃ", romaji: "pya", type: "hiragana", group: "yoon", row: "pya" },
  { char: "ぴゅ", romaji: "pyu", type: "hiragana", group: "yoon", row: "pya" },
  { char: "ぴょ", romaji: "pyo", type: "hiragana", group: "yoon", row: "pya" },
];

function toKatakana(h: KanaChar[]): KanaChar[] {
  const map: Record<string, string> = {
    "あ": "ア", "い": "イ", "う": "ウ", "え": "エ", "お": "オ",
    "か": "カ", "き": "キ", "く": "ク", "け": "ケ", "こ": "コ",
    "さ": "サ", "し": "シ", "す": "ス", "せ": "セ", "そ": "ソ",
    "た": "タ", "ち": "チ", "つ": "ツ", "て": "テ", "と": "ト",
    "な": "ナ", "に": "ニ", "ぬ": "ヌ", "ね": "ネ", "の": "ノ",
    "は": "ハ", "ひ": "ヒ", "ふ": "フ", "へ": "ヘ", "ほ": "ホ",
    "ま": "マ", "み": "ミ", "む": "ム", "め": "メ", "も": "モ",
    "や": "ヤ", "ゆ": "ユ", "よ": "ヨ",
    "ら": "ラ", "り": "リ", "る": "ル", "れ": "レ", "ろ": "ロ",
    "わ": "ワ", "を": "ヲ", "ん": "ン",
    "が": "ガ", "ぎ": "ギ", "ぐ": "グ", "げ": "ゲ", "ご": "ゴ",
    "ざ": "ザ", "じ": "ジ", "ず": "ズ", "ぜ": "ゼ", "ぞ": "ゾ",
    "だ": "ダ", "ぢ": "ヂ", "づ": "ヅ", "で": "デ", "ど": "ド",
    "ば": "バ", "び": "ビ", "ぶ": "ブ", "べ": "ベ", "ぼ": "ボ",
    "ぱ": "パ", "ぴ": "ピ", "ぷ": "プ", "ぺ": "ペ", "ぽ": "ポ",
  };
  const yoonMap: Record<string, string> = {
    "ゃ": "ャ", "ゅ": "ュ", "ょ": "ョ",
  };

  return h.map((k) => {
    let katakanaChar = "";
    for (const c of k.char) {
      katakanaChar += map[c] ?? yoonMap[c] ?? c;
    }
    return { ...k, char: katakanaChar, type: "katakana" as const };
  });
}

export const hiragana: KanaChar[] = [
  ...hiraganaGojuon,
  ...hiraganaDakuten,
  ...hiraganaHandakuten,
  ...hiraganaYoon,
];

export const katakana: KanaChar[] = toKatakana([
  ...hiraganaGojuon,
  ...hiraganaDakuten,
  ...hiraganaHandakuten,
  ...hiraganaYoon,
]);

export const allKana: KanaChar[] = [...hiragana, ...katakana];
