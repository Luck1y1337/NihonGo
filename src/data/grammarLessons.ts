export type GrammarLesson = {
  id: string;
  title: string;
  jlpt: string;
  content: string;
  quiz: Array<{
    question: string;
    options: string[];
    correct: number;
  }>;
};

export const grammarLessons: GrammarLesson[] = [
  {
    id: "n5-01-desu",
    title: "です (desu) — The Copula",
    jlpt: "N5",
    content: `# です (desu) — The Copula

**です** is the most fundamental Japanese grammar point. It functions like "is/am/are" in English.

## Basic Pattern
\`\`\`
[Noun] は [Noun] です。
[Topic] wa [something] desu.
\`\`\`

## Examples
- わたし**は**がくせい**です**。— I **am** a student.
- これ**は**ほん**です**。— This **is** a book.
- せんせい**は**にほんじん**です**。— The teacher **is** Japanese.

## Negative Form: じゃないです / ではありません
- がくせい**じゃないです**。— I am **not** a student.
- にほんじん**ではありません**。— (I) am **not** Japanese. (more formal)

## Past Form: でした
- きのうはあめ**でした**。— Yesterday **was** rainy.

## Past Negative: じゃなかったです
- きのうはあめ**じゃなかったです**。— Yesterday **was not** rainy.
`,
    quiz: [
      { question: "How do you say 'I am a student' in Japanese?", options: ["わたしはがくせいです", "わたしのがくせいです", "わたしをがくせいです", "わたしにがくせいです"], correct: 0 },
      { question: "What is the negative of です?", options: ["でした", "じゃないです", "ですか", "でしょう"], correct: 1 },
      { question: "What is the past form of です?", options: ["でしょう", "ですか", "でした", "じゃないです"], correct: 2 },
      { question: "'これはほんじゃないです' means:", options: ["This is a book", "This is not a book", "That is a book", "Is this a book?"], correct: 1 },
      { question: "Which particle marks the topic?", options: ["が", "を", "に", "は"], correct: 3 },
    ],
  },
  {
    id: "n5-02-masu",
    title: "ます (masu) — Polite Verb Form",
    jlpt: "N5",
    content: `# ます (masu) — Polite Verb Form

**ます** is added to the verb stem to make it polite. This is the standard form used in daily conversation.

## Forms
| Form | Pattern | Example |
|------|---------|---------|
| Present/Future | Verb stem + ます | たべ**ます** (I eat / will eat) |
| Negative | Verb stem + ません | たべ**ません** (I don't eat) |
| Past | Verb stem + ました | たべ**ました** (I ate) |
| Past Negative | Verb stem + ませんでした | たべ**ませんでした** (I didn't eat) |

## Examples
- まいにちにほんごを**べんきょうします**。— I study Japanese every day.
- あしたがっこうに**いきます**。— I will go to school tomorrow.
- きのうえいがを**みました**。— I watched a movie yesterday.
- コーヒーを**のみません**。— I don't drink coffee.
`,
    quiz: [
      { question: "What is the negative ます form of たべます?", options: ["たべました", "たべません", "たべませんでした", "たべる"], correct: 1 },
      { question: "How do you say 'I went' (polite)?", options: ["いきます", "いきません", "いきました", "いきませんでした"], correct: 2 },
      { question: "'のみませんでした' means:", options: ["I drink", "I don't drink", "I drank", "I didn't drink"], correct: 3 },
      { question: "Which is the polite present form?", options: ["たべる", "たべた", "たべます", "たべない"], correct: 2 },
      { question: "'べんきょうします' means:", options: ["studied", "don't study", "study/will study", "didn't study"], correct: 2 },
    ],
  },
  {
    id: "n5-03-wa",
    title: "は (wa) — Topic Particle",
    jlpt: "N5",
    content: `# は (wa) — Topic Particle

**は** (pronounced "wa" when used as a particle) marks the **topic** of the sentence — what you're talking about.

## Pattern
\`\`\`
[Topic] は [comment].
\`\`\`

## Examples
- わたし**は**がくせいです。— As for me, I am a student.
- にほんご**は**おもしろいです。— Japanese is interesting.
- きょう**は**あめです。— Today is rainy.

## は vs が
- **は** marks the topic (known information)
- **が** marks the subject (new/focused information)

Compare:
- だれ**が**せんせいですか。— **Who** is the teacher? (が highlights "who")
- たなかさん**は**せんせいです。— Tanaka **is** the teacher. (は = topic)
`,
    quiz: [
      { question: "How is は pronounced as a particle?", options: ["ha", "wa", "ba", "pa"], correct: 1 },
      { question: "What does は mark?", options: ["Object", "Direction", "Topic", "Time"], correct: 2 },
      { question: "'にほんごはおもしろいです' means:", options: ["Japanese is difficult", "Japanese is interesting", "Japanese is easy", "Japanese is boring"], correct: 1 },
      { question: "Which particle highlights NEW information?", options: ["は", "を", "が", "に"], correct: 2 },
      { question: "Fill in: わたし___がくせいです", options: ["が", "を", "は", "に"], correct: 2 },
    ],
  },
  {
    id: "n5-04-wo",
    title: "を (wo) — Object Particle",
    jlpt: "N5",
    content: `# を (wo) — Object Particle

**を** (pronounced "o") marks the **direct object** of an action verb — the thing being acted upon.

## Pattern
\`\`\`
[Object] を [Verb]
\`\`\`

## Examples
- ほん**を**よみます。— I read **a book**.
- みず**を**のみます。— I drink **water**.
- にほんご**を**べんきょうします。— I study **Japanese**.
- てがみ**を**かきます。— I write **a letter**.

## Important Notes
- を is only used with action verbs (not with です)
- The object comes BEFORE the verb in Japanese
`,
    quiz: [
      { question: "What does を mark?", options: ["Topic", "Direction", "Direct object", "Location"], correct: 2 },
      { question: "'みずをのみます' means:", options: ["I drink water", "Water is cold", "I like water", "Water is here"], correct: 0 },
      { question: "How is を pronounced?", options: ["wu", "wo/o", "we", "wa"], correct: 1 },
      { question: "Fill in: ほん___よみます", options: ["は", "が", "に", "を"], correct: 3 },
      { question: "Where does the object come in Japanese?", options: ["After the verb", "Before the verb", "At the start", "At the end"], correct: 1 },
    ],
  },
  {
    id: "n5-05-ni",
    title: "に (ni) — Direction/Time Particle",
    jlpt: "N5",
    content: `# に (ni) — Direction/Time Particle

**に** has several uses: marking **destination**, **time**, **location of existence**, and **indirect object**.

## Destination (= "to")
- がっこう**に**いきます。— I go **to** school.
- にほん**に**いきたいです。— I want to go **to** Japan.

## Time (= "at/on/in")
- しちじ**に**おきます。— I wake up **at** 7.
- にちようび**に**あいます。— We meet **on** Sunday.

## Location of Existence
- へや**に**ねこがいます。— There is a cat **in** the room.

## Note: に vs で
- **に**: static location (いる/ある) or destination
- **で**: location where an action takes place
`,
    quiz: [
      { question: "'がっこうにいきます' means:", options: ["I am at school", "I go to school", "School is here", "I study at school"], correct: 1 },
      { question: "Which particle marks the time?", options: ["は", "で", "を", "に"], correct: 3 },
      { question: "Fill in: しちじ___おきます", options: ["を", "で", "に", "は"], correct: 2 },
      { question: "に marks location of existence with:", options: ["する", "いる/ある", "いく", "たべる"], correct: 1 },
      { question: "'へやにねこがいます' means:", options: ["The cat goes to the room", "There is a cat in the room", "I like the room", "The room is big"], correct: 1 },
    ],
  },
  {
    id: "n5-06-de",
    title: "で (de) — Location/Means Particle",
    jlpt: "N5",
    content: `# で (de) — Location/Means Particle

**で** marks the **location where an action takes place** or the **means/method** used.

## Location of Action (= "at/in")
- としょかん**で**べんきょうします。— I study **at** the library.
- レストラン**で**たべます。— I eat **at** a restaurant.

## Means/Method (= "by/with")
- でんしゃ**で**いきます。— I go **by** train.
- はし**で**たべます。— I eat **with** chopsticks.
- にほんご**で**はなします。— I speak **in** Japanese.
`,
    quiz: [
      { question: "'でんしゃでいきます' means:", options: ["I go to the train", "I go by train", "The train goes", "I like trains"], correct: 1 },
      { question: "で marks:", options: ["Topic", "Time", "Location of action / means", "Object"], correct: 2 },
      { question: "Fill in: としょかん___べんきょうします", options: ["に", "で", "を", "は"], correct: 1 },
      { question: "'はしでたべます' means:", options: ["I eat chopsticks", "I eat with chopsticks", "Chopsticks are here", "I buy chopsticks"], correct: 1 },
      { question: "Difference between に and で for location?", options: ["Same thing", "に=action, で=existence", "に=existence/destination, で=action", "No difference"], correct: 2 },
    ],
  },
  {
    id: "n5-07-ka",
    title: "か (ka) — Question Particle",
    jlpt: "N5",
    content: `# か (ka) — Question Particle

**か** turns a statement into a question. Simply add it to the end.

## Pattern
\`\`\`
[Statement] か。
\`\`\`

## Examples
- がくせいです**か**。— Are you a student**?**
- これはなんです**か**。— What is this**?**
- にほんごがわかります**か**。— Do you understand Japanese**?**

## Question Words
- **なに/なん** — what
- **だれ** — who
- **どこ** — where
- **いつ** — when
- **どう** — how
- **なぜ/どうして** — why
`,
    quiz: [
      { question: "How do you form a question?", options: ["Add は", "Add を", "Add か", "Add に"], correct: 2 },
      { question: "'がくせいですか' means:", options: ["I am a student", "Are you a student?", "Student", "Not a student"], correct: 1 },
      { question: "What does なに mean?", options: ["Who", "Where", "What", "When"], correct: 2 },
      { question: "What does だれ mean?", options: ["What", "Who", "Where", "How"], correct: 1 },
      { question: "'どこにいきますか' means:", options: ["When do you go?", "How do you go?", "Where do you go?", "Who goes?"], correct: 2 },
    ],
  },
  {
    id: "n5-08-adjectives-i",
    title: "い-Adjectives",
    jlpt: "N5",
    content: `# い-Adjectives

Japanese has two types of adjectives. **い-adjectives** end in い and conjugate directly.

## Conjugation
| Form | Pattern | Example |
|------|---------|---------|
| Present | おおき**い** | big |
| Negative | おおき**くない** | not big |
| Past | おおき**かった** | was big |
| Past Neg | おおき**くなかった** | was not big |

## Before a Noun
- **たかい**やま — a **tall** mountain
- **おいしい**りょうり — **delicious** food

## Examples
- このほんは**おもしろい**です。— This book is **interesting**.
- きのうは**さむかった**です。— Yesterday was **cold**.
- あのレストランは**たかくない**です。— That restaurant is **not expensive**.
`,
    quiz: [
      { question: "What is the negative of おおきい?", options: ["おおきくない", "おおきじゃない", "おおきかった", "おおきです"], correct: 0 },
      { question: "What is the past of さむい?", options: ["さむくない", "さむかった", "さむいでした", "さむじゃなかった"], correct: 1 },
      { question: "い-adjectives end in:", options: ["な", "い", "の", "だ"], correct: 1 },
      { question: "'おいしくなかったです' means:", options: ["It was delicious", "It is not delicious", "It was not delicious", "It is delicious"], correct: 2 },
      { question: "How do you say 'tall mountain'?", options: ["やまたかい", "たかいやま", "やまのたかい", "たかなやま"], correct: 1 },
    ],
  },
  {
    id: "n5-09-adjectives-na",
    title: "な-Adjectives",
    jlpt: "N5",
    content: `# な-Adjectives

**な-adjectives** use **な** when placed before a noun and conjugate like nouns (using です).

## Conjugation
| Form | Pattern | Example |
|------|---------|---------|
| Present | しずか**です** | is quiet |
| Negative | しずか**じゃないです** | is not quiet |
| Past | しずか**でした** | was quiet |
| Past Neg | しずか**じゃなかったです** | was not quiet |

## Before a Noun
- しずか**な**ところ — a quiet place
- きれい**な**はな — a beautiful flower
- ゆうめい**な**ひと — a famous person

## Common な-Adjectives
- げんき (energetic), すき (like), きらい (dislike), しずか (quiet), きれい (beautiful), べんり (convenient)
`,
    quiz: [
      { question: "な-adjectives use ___ before nouns:", options: ["い", "な", "の", "を"], correct: 1 },
      { question: "What is the negative of しずかです?", options: ["しずかくない", "しずかじゃないです", "しずかいないです", "しずかではない"], correct: 1 },
      { question: "How do you say 'beautiful flower'?", options: ["きれいはな", "きれいなはな", "きれいのはな", "はなきれい"], correct: 1 },
      { question: "'げんきでした' means:", options: ["is energetic", "was energetic", "is not energetic", "was not energetic"], correct: 1 },
      { question: "Which is a な-adjective?", options: ["おおきい", "たかい", "すき", "あつい"], correct: 2 },
    ],
  },
  {
    id: "n5-10-verb-groups",
    title: "Verb Groups (う/る/Irregular)",
    jlpt: "N5",
    content: `# Verb Groups

Japanese verbs are divided into three groups based on their conjugation patterns.

## Group 1: う-verbs (Godan)
Dictionary form ends in an う-row kana: く、ぐ、す、つ、ぬ、ぶ、む、る、う
- かく (write), のむ (drink), いく (go), はなす (speak)

## Group 2: る-verbs (Ichidan)
Dictionary form ends in いる or える:
- たべる (eat), みる (see), おきる (wake up), でる (exit)

## Group 3: Irregular Verbs
Only two: **する** (to do) and **くる** (to come)

## Making ます-form
| Group | Rule | Example |
|-------|------|---------|
| Group 1 | Change last う→い + ます | かく → かき**ます** |
| Group 2 | Drop る + ます | たべる → たべ**ます** |
| Irregular | する → し**ます**, くる → き**ます** | |
`,
    quiz: [
      { question: "How many verb groups are there?", options: ["1", "2", "3", "4"], correct: 2 },
      { question: "Which is an irregular verb?", options: ["たべる", "かく", "する", "のむ"], correct: 2 },
      { question: "What is the ます-form of かく?", options: ["かきます", "かくます", "かけます", "かます"], correct: 0 },
      { question: "What is the ます-form of たべる?", options: ["たべります", "たべます", "たべるます", "たます"], correct: 1 },
      { question: "くる → ます form is:", options: ["くります", "きます", "くます", "こます"], correct: 1 },
    ],
  },
  {
    id: "n5-11-te-form",
    title: "て-form (te-form)",
    jlpt: "N5",
    content: `# て-form

The **て-form** is one of the most useful verb forms. It's used for requests, linking sentences, and progressive tense.

## How to Make て-form

### Group 2 (る-verbs): Drop る → て
- たべる → たべ**て**
- みる → み**て**

### Group 1 (う-verbs): It depends on the ending
| Ending | Change | Example |
|--------|--------|---------|
| く | いて | かく → か**いて** |
| ぐ | いで | およぐ → およ**いで** |
| す | して | はなす → はな**して** |
| つ/る/う | って | まつ → ま**って** |
| ぬ/ぶ/む | んで | のむ → の**んで** |

### Irregular
- する → **して**
- くる → **きて**
- いく → **いって** (exception!)

## Uses
- **Request**: たべ**てください** — Please eat
- **Progressive**: たべ**ています** — I am eating
`,
    quiz: [
      { question: "What is the て-form of たべる?", options: ["たべて", "たべって", "たべいて", "たべして"], correct: 0 },
      { question: "What is the て-form of かく?", options: ["かくて", "かして", "かいて", "かって"], correct: 2 },
      { question: "What is the て-form of のむ?", options: ["のんで", "のみて", "のむて", "のって"], correct: 0 },
      { question: "'たべてください' means:", options: ["I eat", "Please eat", "Don't eat", "I ate"], correct: 1 },
      { question: "What is the て-form of いく?", options: ["いいて", "いって", "いきて", "いくて"], correct: 1 },
    ],
  },
  {
    id: "n5-12-progressive",
    title: "ている (Progressive/State)",
    jlpt: "N5",
    content: `# ている — Progressive & State

**て-form + いる/います** expresses ongoing actions or resulting states.

## Ongoing Action (= "-ing")
- いまごはんを**たべています**。— I **am eating** a meal now.
- にほんごを**べんきょうしています**。— I **am studying** Japanese.

## Resulting State
- けっこん**しています**。— I **am married** (result of marrying).
- とうきょうに**すんでいます**。— I **live** in Tokyo (result of moving).

## Negative
- たべ**ていません** — am not eating
`,
    quiz: [
      { question: "'たべています' means:", options: ["I ate", "I am eating", "I will eat", "I don't eat"], correct: 1 },
      { question: "How to form progressive?", options: ["て + です", "て + います", "て + ます", "て + でした"], correct: 1 },
      { question: "'すんでいます' means:", options: ["I will live", "I am living", "I lived", "I want to live"], correct: 1 },
      { question: "What's the negative of ています?", options: ["ていました", "ていません", "てじゃない", "てなかった"], correct: 1 },
      { question: "'べんきょうしています' means:", options: ["I studied", "I study (habitual)", "I am studying", "I will study"], correct: 2 },
    ],
  },
  {
    id: "n5-13-tai",
    title: "たい (Want to ~)",
    jlpt: "N5",
    content: `# たい — Want to ~

**Verb stem + たい** expresses the speaker's desire to do something.

## Pattern
\`\`\`
Verb stem + たいです
\`\`\`

## Examples
- にほんに**いきたい**です。— I **want to go** to Japan.
- すしを**たべたい**です。— I **want to eat** sushi.
- にほんごを**はなしたい**です。— I **want to speak** Japanese.

## Conjugation (like い-adjective)
- たべたい (want to eat)
- たべたくない (don't want to eat)
- たべたかった (wanted to eat)
- たべたくなかった (didn't want to eat)

## Note
たい is only for **your own** desires. For others, use たがっている.
`,
    quiz: [
      { question: "'いきたいです' means:", options: ["I go", "I went", "I want to go", "Please go"], correct: 2 },
      { question: "How to form 'want to eat'?", options: ["たべたい", "たべたくない", "たべたかった", "たべてたい"], correct: 0 },
      { question: "Negative of たべたい:", options: ["たべたくない", "たべません", "たべないたい", "たべたかった"], correct: 0 },
      { question: "たい conjugates like:", options: ["な-adjective", "Noun", "い-adjective", "Verb"], correct: 2 },
      { question: "'のみたくなかったです' means:", options: ["I want to drink", "I don't want to drink", "I wanted to drink", "I didn't want to drink"], correct: 3 },
    ],
  },
  {
    id: "n5-14-counters",
    title: "Counters (つ、人、本、枚)",
    jlpt: "N5",
    content: `# Counters

Japanese uses **counters** when counting things. Different objects use different counters.

## Generic Counter: つ
Used for general objects:
ひとつ (1), ふたつ (2), みっつ (3), よっつ (4), いつつ (5), むっつ (6), ななつ (7), やっつ (8), ここのつ (9), とお (10)

## Common Counters
| Counter | Used for | Example |
|---------|----------|---------|
| 人 (にん) | People | さんにん (3 people) |
| 本 (ほん) | Long objects | にほん (2 pens) |
| 枚 (まい) | Flat objects | さんまい (3 sheets) |
| 匹 (ひき) | Small animals | にひき (2 cats) |
| 台 (だい) | Machines | いちだい (1 car) |
| 冊 (さつ) | Books | いっさつ (1 book) |

## Special Readings for 人
- ひとり (1 person), ふたり (2 people), さんにん (3 people)...
`,
    quiz: [
      { question: "How do you say 'one thing' (generic)?", options: ["いちつ", "ひとつ", "いっこ", "ひとり"], correct: 1 },
      { question: "What counter is used for people?", options: ["本", "枚", "人", "匹"], correct: 2 },
      { question: "How do you say '2 people'?", options: ["ににん", "ふたり", "にひと", "ふたにん"], correct: 1 },
      { question: "本 is used for:", options: ["Books", "Long thin objects", "People", "Flat objects"], correct: 1 },
      { question: "枚 is used for:", options: ["Animals", "Long objects", "Flat objects", "Machines"], correct: 2 },
    ],
  },
  {
    id: "n5-15-comparison",
    title: "Comparison (より、ほう、いちばん)",
    jlpt: "N5",
    content: `# Comparison

## "A is more ~ than B"
\`\`\`
A は B より [adjective] です。
\`\`\`
- にほんごは えいご**より** むずかしいです。— Japanese is more difficult **than** English.

## "A is more ~" (between two)
\`\`\`
A の ほうが [adjective] です。
\`\`\`
- にほんご**のほうが** むずかしいです。— Japanese is **the more** difficult one.

## Superlative: いちばん (= "most/best")
\`\`\`
[Group] で いちばん [adjective]
\`\`\`
- くだもので**いちばん**すきなのは りんごです。— Among fruits, I like apples **the most**.
- にほんで**いちばん**たかいやまは ふじさんです。— The **tallest** mountain in Japan is Mt. Fuji.
`,
    quiz: [
      { question: "What does より mean?", options: ["Most", "More than", "Less than", "Same as"], correct: 1 },
      { question: "'AはBよりたかいです' means:", options: ["A is cheaper than B", "A is taller than B", "B is taller than A", "A and B are the same"], correct: 1 },
      { question: "How do you say 'the most'?", options: ["より", "ほう", "いちばん", "もっと"], correct: 2 },
      { question: "のほうが is used to:", options: ["Compare (prefer one)", "Say the most", "Say the least", "Equal comparison"], correct: 0 },
      { question: "'いちばんすきなたべものは？' means:", options: ["What food do you like?", "What's your favorite food?", "Do you like food?", "What food don't you like?"], correct: 1 },
    ],
  },
];
