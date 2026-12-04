// Original diagnostic items. Stage allocation is a Tracegram learning guide, not an official grade standard.
export const DIAGNOSTIC_STAGES=[
  {
    "id": 1,
    "name": "中学1年修了",
    "description": "基本文・現在形・過去形・疑問文"
  },
  {
    "id": 2,
    "name": "中学2年修了",
    "description": "助動詞・未来・比較・不定詞・動名詞"
  },
  {
    "id": 3,
    "name": "中学3年修了",
    "description": "完了形・受動態・関係詞・分詞・仮定法"
  },
  {
    "id": 4,
    "name": "高校1年修了",
    "description": "文型・完了形の発展・関係詞・分詞構文"
  },
  {
    "id": 5,
    "name": "高校2年修了",
    "description": "助動詞の発展・受動態・比較・仮定法"
  },
  {
    "id": 6,
    "name": "高校3年修了",
    "description": "倒置・同格・複合関係詞・話法"
  },
  {
    "id": 7,
    "name": "大学受験準備",
    "description": "複雑な構文・語法・総合確認"
  }
];
export const DIAGNOSTIC_BANK=[
  {
    "id": "GD-1-01",
    "stage": 1,
    "topic": "g_be_verb",
    "prompt": "My parents ___ at home now.",
    "answer": "are",
    "options": [
      "are",
      "is",
      "am",
      "be"
    ],
    "explanation": "複数主語 My parents には are を使います。"
  },
  {
    "id": "GD-1-02",
    "stage": 1,
    "topic": "g_be_verb",
    "prompt": "I ___ a member of the tennis club.",
    "answer": "am",
    "options": [
      "am",
      "is",
      "are",
      "be"
    ],
    "explanation": "主語 I に対応する現在形は am です。"
  },
  {
    "id": "GD-1-03",
    "stage": 1,
    "topic": "g_present_simple",
    "prompt": "My sister ___ breakfast at seven every day.",
    "answer": "eats",
    "options": [
      "eats",
      "eat",
      "eating",
      "is eat"
    ],
    "explanation": "三人称単数の現在形は eats です。"
  },
  {
    "id": "GD-1-04",
    "stage": 1,
    "topic": "g_present_simple",
    "prompt": "We ___ English after school every Monday.",
    "answer": "study",
    "options": [
      "study",
      "studies",
      "studying",
      "are study"
    ],
    "explanation": "複数主語 We には一般動詞の原形 study を使います。"
  },
  {
    "id": "GD-1-05",
    "stage": 1,
    "topic": "g_past_simple",
    "prompt": "We ___ the museum yesterday.",
    "answer": "visited",
    "options": [
      "visited",
      "visit",
      "visits",
      "visiting"
    ],
    "explanation": "yesterday は過去の時を示し、visited を使います。"
  },
  {
    "id": "GD-1-06",
    "stage": 1,
    "topic": "g_past_simple",
    "prompt": "He ___ his bag on the bus last night.",
    "answer": "left",
    "options": [
      "left",
      "leaves",
      "leave",
      "leaving"
    ],
    "explanation": "leave の過去形は left です。"
  },
  {
    "id": "GD-1-07",
    "stage": 1,
    "topic": "g_questions",
    "prompt": "___ does your brother live? — In Osaka.",
    "answer": "Where",
    "options": [
      "Where",
      "When",
      "Who",
      "How many"
    ],
    "explanation": "場所を尋ねる疑問詞は Where です。"
  },
  {
    "id": "GD-1-08",
    "stage": 1,
    "topic": "g_questions",
    "prompt": "___ you play soccer every Sunday?",
    "answer": "Do",
    "options": [
      "Do",
      "Does",
      "Are",
      "Is"
    ],
    "explanation": "一般動詞 play の現在の疑問文では Do を使います。"
  },
  {
    "id": "GD-1-09",
    "stage": 1,
    "topic": "g_negative",
    "prompt": "She ___ like carrots.",
    "answer": "does not",
    "options": [
      "does not",
      "do not",
      "is not",
      "are not"
    ],
    "explanation": "三人称単数の一般動詞の否定は does not＋原形です。"
  },
  {
    "id": "GD-1-10",
    "stage": 1,
    "topic": "g_negative",
    "prompt": "We ___ watch TV last night.",
    "answer": "did not",
    "options": [
      "did not",
      "does not",
      "are not",
      "were not"
    ],
    "explanation": "過去の一般動詞の否定は did not＋原形です。"
  },
  {
    "id": "GD-1-11",
    "stage": 1,
    "topic": "g_pronouns",
    "prompt": "This is Ken. I know ___ well.",
    "answer": "him",
    "options": [
      "him",
      "he",
      "his",
      "himself"
    ],
    "explanation": "know の目的語には目的格 him を使います。"
  },
  {
    "id": "GD-1-12",
    "stage": 1,
    "topic": "g_pronouns",
    "prompt": "These are ___ books. They belong to us.",
    "answer": "our",
    "options": [
      "our",
      "we",
      "us",
      "ours"
    ],
    "explanation": "名詞 books の前には所有格 our を置きます。"
  },
  {
    "id": "GD-1-13",
    "stage": 1,
    "topic": "g_present_progressive",
    "prompt": "Listen! The birds ___ outside.",
    "answer": "are singing",
    "options": [
      "are singing",
      "singing",
      "is singing",
      "sang"
    ],
    "explanation": "今まさに進行している動作を are＋現在分詞で表します。"
  },
  {
    "id": "GD-1-14",
    "stage": 1,
    "topic": "g_prepositions",
    "prompt": "The class starts ___ nine o'clock.",
    "answer": "at",
    "options": [
      "at",
      "in",
      "on",
      "from"
    ],
    "explanation": "時刻を示す前置詞は at です。"
  },
  {
    "id": "GD-1-15",
    "stage": 1,
    "topic": "g_articles_nouns",
    "prompt": "I have two ___ in my bag.",
    "answer": "notebooks",
    "options": [
      "notebooks",
      "notebook",
      "notebookes",
      "a notebook"
    ],
    "explanation": "two の後には可算名詞の複数形を置きます。"
  },
  {
    "id": "GD-1-16",
    "stage": 1,
    "topic": "g_imperative",
    "prompt": "___ quiet in the library, please.",
    "answer": "Be",
    "options": [
      "Be",
      "Are",
      "Is",
      "Being"
    ],
    "explanation": "命令文は動詞の原形から始めます。"
  },
  {
    "id": "GD-2-01",
    "stage": 2,
    "topic": "g_future_forms",
    "prompt": "Look at those dark clouds! It is ___ rain.",
    "answer": "going to",
    "options": [
      "going to",
      "go to",
      "gone to",
      "going"
    ],
    "explanation": "be going to＋動詞の原形で未来を表します。"
  },
  {
    "id": "GD-2-02",
    "stage": 2,
    "topic": "g_future_forms",
    "prompt": "I promise I ___ call you tomorrow.",
    "answer": "will",
    "options": [
      "will",
      "am",
      "did",
      "have"
    ],
    "explanation": "will＋動詞の原形で未来の約束を表します。"
  },
  {
    "id": "GD-2-03",
    "stage": 2,
    "topic": "g_modal_basic",
    "prompt": "You ___ wear a helmet. It is required by law.",
    "answer": "must",
    "options": [
      "must",
      "may",
      "might",
      "would"
    ],
    "explanation": "義務を表す must が文脈に合います。"
  },
  {
    "id": "GD-2-04",
    "stage": 2,
    "topic": "g_modal_basic",
    "prompt": "Mia can ___ very fast.",
    "answer": "run",
    "options": [
      "run",
      "runs",
      "ran",
      "running"
    ],
    "explanation": "助動詞 can の後は動詞の原形です。"
  },
  {
    "id": "GD-2-05",
    "stage": 2,
    "topic": "g_comparison_degree",
    "prompt": "This box is ___ than that one.",
    "answer": "heavier",
    "options": [
      "heavier",
      "heavy",
      "heaviest",
      "more heavier"
    ],
    "explanation": "heavy の比較級は heavier です。"
  },
  {
    "id": "GD-2-06",
    "stage": 2,
    "topic": "g_comparison_degree",
    "prompt": "Of the three runners, Leo is the ___.",
    "answer": "fastest",
    "options": [
      "fastest",
      "faster",
      "fast",
      "more fast"
    ],
    "explanation": "3人の中で最も速いことを表す最上級です。"
  },
  {
    "id": "GD-2-07",
    "stage": 2,
    "topic": "g_inf_noun",
    "prompt": "I hope ___ a nurse someday.",
    "answer": "to become",
    "options": [
      "to become",
      "become",
      "became",
      "becomes"
    ],
    "explanation": "hope は to不定詞を目的語に取ります。"
  },
  {
    "id": "GD-2-08",
    "stage": 2,
    "topic": "g_inf_adv",
    "prompt": "We went to the library ___ some books.",
    "answer": "to borrow",
    "options": [
      "to borrow",
      "borrow",
      "borrowed",
      "borrows"
    ],
    "explanation": "目的を表す副詞的用法の to不定詞です。"
  },
  {
    "id": "GD-2-09",
    "stage": 2,
    "topic": "g_gerund",
    "prompt": "My father enjoys ___ in the garden.",
    "answer": "working",
    "options": [
      "working",
      "to work",
      "work",
      "worked"
    ],
    "explanation": "enjoy の目的語には動名詞を用います。"
  },
  {
    "id": "GD-2-10",
    "stage": 2,
    "topic": "g_gerund",
    "prompt": "___ English every day helps me improve.",
    "answer": "Practicing",
    "options": [
      "Practicing",
      "Practice",
      "Practiced",
      "Practices"
    ],
    "explanation": "動名詞 Practicing が主語になります。"
  },
  {
    "id": "GD-2-11",
    "stage": 2,
    "topic": "g_conjunction_sub",
    "prompt": "I stayed home ___ I had a fever.",
    "answer": "because",
    "options": [
      "because",
      "but",
      "or",
      "so"
    ],
    "explanation": "理由を導く because が適切です。"
  },
  {
    "id": "GD-2-12",
    "stage": 2,
    "topic": "g_conjunction_sub",
    "prompt": "Please wash your hands ___ you eat.",
    "answer": "before",
    "options": [
      "before",
      "so",
      "but",
      "and"
    ],
    "explanation": "before が「食べる前に」という時を表します。"
  },
  {
    "id": "GD-2-13",
    "stage": 2,
    "topic": "g_past_progressive",
    "prompt": "At eight last night, I ___ dinner.",
    "answer": "was cooking",
    "options": [
      "was cooking",
      "am cooking",
      "were cooking",
      "cooking"
    ],
    "explanation": "過去の特定時点に進行中だった動作は was＋現在分詞で表します。"
  },
  {
    "id": "GD-2-14",
    "stage": 2,
    "topic": "g_comparison_equal",
    "prompt": "My bicycle is as ___ as yours.",
    "answer": "old",
    "options": [
      "old",
      "older",
      "oldest",
      "more old"
    ],
    "explanation": "as ... as の間には原級を置きます。"
  },
  {
    "id": "GD-2-15",
    "stage": 2,
    "topic": "g_inf_adj",
    "prompt": "I need something ___ for lunch.",
    "answer": "to eat",
    "options": [
      "to eat",
      "eat",
      "ate",
      "eats"
    ],
    "explanation": "to eat は something を後ろから修飾する形容詞的用法です。"
  },
  {
    "id": "GD-2-16",
    "stage": 2,
    "topic": "g_there_it",
    "prompt": "There ___ three chairs in this room.",
    "answer": "are",
    "options": [
      "are",
      "is",
      "am",
      "be"
    ],
    "explanation": "there 構文では後続の複数名詞に合わせ are を使います。"
  },
  {
    "id": "GD-3-01",
    "stage": 3,
    "topic": "g_present_perfect",
    "prompt": "I ___ this book twice so far.",
    "answer": "have read",
    "options": [
      "have read",
      "readed",
      "am read",
      "was reading"
    ],
    "explanation": "so far と経験を表す現在完了を組み合わせます。"
  },
  {
    "id": "GD-3-02",
    "stage": 3,
    "topic": "g_perfect_progressive",
    "prompt": "She ___ for two hours and is still studying.",
    "answer": "has been studying",
    "options": [
      "has been studying",
      "has studying",
      "is study",
      "had study"
    ],
    "explanation": "現在まで続く動作には現在完了進行形が適切です。"
  },
  {
    "id": "GD-3-03",
    "stage": 3,
    "topic": "verb_passive",
    "prompt": "This bridge ___ in 1990.",
    "answer": "was built",
    "options": [
      "was built",
      "built",
      "is building",
      "was build"
    ],
    "explanation": "過去の受動態は was＋過去分詞です。"
  },
  {
    "id": "GD-3-04",
    "stage": 3,
    "topic": "verb_passive",
    "prompt": "English ___ in many countries.",
    "answer": "is spoken",
    "options": [
      "is spoken",
      "speaks",
      "is speaking",
      "is spoke"
    ],
    "explanation": "主語 English は話される側なので受動態です。"
  },
  {
    "id": "GD-3-05",
    "stage": 3,
    "topic": "g_relative_subject",
    "prompt": "The girl ___ lives next door is my friend.",
    "answer": "who",
    "options": [
      "who",
      "where",
      "when",
      "what"
    ],
    "explanation": "人を先行詞とする主格の関係代名詞 who です。"
  },
  {
    "id": "GD-3-06",
    "stage": 3,
    "topic": "g_relative_object",
    "prompt": "This is the book ___ I bought yesterday.",
    "answer": "that",
    "options": [
      "that",
      "where",
      "when",
      "what"
    ],
    "explanation": "bought の目的語に対応する関係代名詞 that です。"
  },
  {
    "id": "GD-3-07",
    "stage": 3,
    "topic": "g_present_part_modifier",
    "prompt": "Look at the boy ___ under the tree.",
    "answer": "sleeping",
    "options": [
      "sleeping",
      "slept",
      "sleeps",
      "is sleep"
    ],
    "explanation": "現在分詞 sleeping が boy を後ろから修飾します。"
  },
  {
    "id": "GD-3-08",
    "stage": 3,
    "topic": "g_past_part_modifier",
    "prompt": "The picture ___ by my sister won a prize.",
    "answer": "painted",
    "options": [
      "painted",
      "painting",
      "paints",
      "was paint"
    ],
    "explanation": "picture は描かれる側なので過去分詞 painted を使います。"
  },
  {
    "id": "GD-3-09",
    "stage": 3,
    "topic": "g_noun_clause",
    "prompt": "Do you know ___?",
    "answer": "where she lives",
    "options": [
      "where she lives",
      "where does she live",
      "where lives she",
      "where is she live"
    ],
    "explanation": "間接疑問文では疑問詞＋主語＋動詞の語順です。"
  },
  {
    "id": "GD-3-10",
    "stage": 3,
    "topic": "g_noun_clause",
    "prompt": "I don't know ___ he will come or not.",
    "answer": "whether",
    "options": [
      "whether",
      "what",
      "which",
      "who"
    ],
    "explanation": "whether ... or not で「〜かどうか」を表します。"
  },
  {
    "id": "GD-3-11",
    "stage": 3,
    "topic": "g_subjunctive_past",
    "prompt": "If I had more time now, I ___ learn French.",
    "answer": "would",
    "options": [
      "would",
      "will",
      "did",
      "have"
    ],
    "explanation": "現在の事実と異なる仮定には would＋原形を使います。"
  },
  {
    "id": "GD-3-12",
    "stage": 3,
    "topic": "g_subjunctive_past",
    "prompt": "I wish I ___ taller now.",
    "answer": "were",
    "options": [
      "were",
      "will be",
      "have been",
      "am"
    ],
    "explanation": "現在の事実と異なる願望は wish＋仮定法過去です。"
  },
  {
    "id": "GD-3-13",
    "stage": 3,
    "topic": "g_wh_inf",
    "prompt": "Please show me ___ this machine.",
    "answer": "how to use",
    "options": [
      "how to use",
      "how use",
      "how using",
      "how used"
    ],
    "explanation": "疑問詞＋to不定詞で「どのように使うか」を表します。"
  },
  {
    "id": "GD-3-14",
    "stage": 3,
    "topic": "g_svoc_inf",
    "prompt": "My mother told me ___ the window.",
    "answer": "to close",
    "options": [
      "to close",
      "closed",
      "closes",
      "to closing"
    ],
    "explanation": "tell＋目的語＋to不定詞の形です。"
  },
  {
    "id": "GD-3-15",
    "stage": 3,
    "topic": "comp_svoc",
    "prompt": "The news made us happy.",
    "answer": "happy",
    "options": [
      "happy",
      "The news",
      "made",
      "us"
    ],
    "explanation": "happy は目的語 us の状態を示す補語です。",
    "instruction": "目的語がどんな状態になったかを説明する部分を選ぼう。"
  },
  {
    "id": "GD-3-16",
    "stage": 3,
    "topic": "g_present_perfect",
    "prompt": "We ___ each other since 2020.",
    "answer": "have known",
    "options": [
      "have known",
      "are knowing",
      "have knew",
      "know since"
    ],
    "explanation": "過去から現在まで続く状態には現在完了を用います。"
  },
  {
    "id": "GD-4-01",
    "stage": 4,
    "topic": "basic_5patterns",
    "prompt": "The soup tastes delicious.",
    "answer": "delicious",
    "options": [
      "delicious",
      "The soup",
      "tastes",
      "The"
    ],
    "explanation": "delicious は主語の状態を説明する補語です。",
    "instruction": "主語がどんな状態かを表す部分（補語）を選ぼう。"
  },
  {
    "id": "GD-4-02",
    "stage": 4,
    "topic": "obj_svoo",
    "prompt": "Ella gave her brother a watch.",
    "answer": "her brother",
    "options": [
      "her brother",
      "Ella",
      "gave",
      "a watch"
    ],
    "explanation": "第4文型の間接目的語は受け取る相手です。",
    "instruction": "「誰に」に当たる受け取る相手を選ぼう。"
  },
  {
    "id": "GD-4-03",
    "stage": 4,
    "topic": "g_past_future_perfect",
    "prompt": "By the time we arrived, the train ___ already left.",
    "answer": "had",
    "options": [
      "had",
      "has",
      "is",
      "will have"
    ],
    "explanation": "過去の到着より前の出来事は過去完了です。"
  },
  {
    "id": "GD-4-04",
    "stage": 4,
    "topic": "g_past_future_perfect",
    "prompt": "By next Friday, we ___ finished the project.",
    "answer": "will have",
    "options": [
      "will have",
      "had",
      "are",
      "were"
    ],
    "explanation": "未来のある時点までの完了は will have＋過去分詞です。"
  },
  {
    "id": "GD-4-05",
    "stage": 4,
    "topic": "g_inf_advanced",
    "prompt": "It is important ___ us to listen carefully.",
    "answer": "for",
    "options": [
      "for",
      "of",
      "at",
      "by"
    ],
    "explanation": "不定詞の意味上の主語を for us で示します。"
  },
  {
    "id": "GD-4-06",
    "stage": 4,
    "topic": "g_inf_advanced",
    "prompt": "The box is too heavy for me ___.",
    "answer": "to lift",
    "options": [
      "to lift",
      "lift",
      "lifting",
      "lifted"
    ],
    "explanation": "too ... to は「〜すぎて…できない」という構文です。"
  },
  {
    "id": "GD-4-07",
    "stage": 4,
    "topic": "g_relative_adverb",
    "prompt": "This is the town ___ I was born.",
    "answer": "where",
    "options": [
      "where",
      "which",
      "what",
      "who"
    ],
    "explanation": "場所を先行詞とし、節内の場所を表す関係副詞 where です。"
  },
  {
    "id": "GD-4-08",
    "stage": 4,
    "topic": "g_relative_what",
    "prompt": "___ she said surprised everyone.",
    "answer": "What",
    "options": [
      "What",
      "Which",
      "Whoever",
      "Where"
    ],
    "explanation": "what は先行詞を含み「彼女が言ったこと」を表します。"
  },
  {
    "id": "GD-4-09",
    "stage": 4,
    "topic": "mod_participle",
    "prompt": "___ the door, I heard a strange noise.",
    "answer": "Opening",
    "options": [
      "Opening",
      "Opened",
      "To opened",
      "Open"
    ],
    "explanation": "主節と主語 I を共有する能動の分詞構文です。"
  },
  {
    "id": "GD-4-10",
    "stage": 4,
    "topic": "mod_participle",
    "prompt": "___ in simple English, the article was easy to read.",
    "answer": "Written",
    "options": [
      "Written",
      "Writing",
      "Write",
      "Wrote"
    ],
    "explanation": "記事は書かれる側なので過去分詞を用います。"
  },
  {
    "id": "GD-4-11",
    "stage": 4,
    "topic": "g_svoc_inf",
    "prompt": "The teacher asked us ___ quietly.",
    "answer": "to wait",
    "options": [
      "to wait",
      "waiting",
      "waited",
      "waits"
    ],
    "explanation": "ask＋目的語＋to不定詞の形です。"
  },
  {
    "id": "GD-4-12",
    "stage": 4,
    "topic": "comp_causative",
    "prompt": "The funny story made everyone ___.",
    "answer": "laugh",
    "options": [
      "laugh",
      "to laugh",
      "laughed",
      "laughs"
    ],
    "explanation": "make＋目的語＋原形不定詞の使役構文です。"
  },
  {
    "id": "GD-4-13",
    "stage": 4,
    "topic": "g_conjunction_coord",
    "prompt": "I wanted to join them, ___ I was too busy.",
    "answer": "but",
    "options": [
      "but",
      "or",
      "so",
      "unless"
    ],
    "explanation": "参加したかったが忙しかった、という対比を but で表します。"
  },
  {
    "id": "GD-4-14",
    "stage": 4,
    "topic": "g_adjectives_adverbs",
    "prompt": "She answered the question ___.",
    "answer": "carefully",
    "options": [
      "carefully",
      "careful",
      "care",
      "carefulness"
    ],
    "explanation": "動詞 answered を修飾する副詞 carefully が適切です。"
  },
  {
    "id": "GD-4-15",
    "stage": 4,
    "topic": "subj_it",
    "prompt": "It is easy to read this book.",
    "answer": "to read this book",
    "options": [
      "to read this book",
      "It",
      "easy",
      "is"
    ],
    "explanation": "形式主語 It に対応する真主語は to read this book です。",
    "instruction": "it が表す本当の主語を選ぼう。"
  },
  {
    "id": "GD-4-16",
    "stage": 4,
    "topic": "mod_adv",
    "prompt": "We played tennis after school.",
    "answer": "after school",
    "options": [
      "after school",
      "We",
      "played",
      "tennis"
    ],
    "explanation": "after school は時を示す副詞句です。",
    "instruction": "「いつ」に当たる部分を選ぼう。"
  },
  {
    "id": "GD-5-01",
    "stage": 5,
    "topic": "g_modal_perfect",
    "prompt": "You ___ told me earlier. Now it is too late.",
    "answer": "should have",
    "options": [
      "should have",
      "should be",
      "must be",
      "will be"
    ],
    "explanation": "should have＋過去分詞は過去にすべきだったことを表します。"
  },
  {
    "id": "GD-5-02",
    "stage": 5,
    "topic": "g_modal_perfect",
    "prompt": "Her bag is here, so she ___ arrived already.",
    "answer": "must have",
    "options": [
      "must have",
      "must be",
      "should be",
      "will be"
    ],
    "explanation": "must have＋過去分詞は過去についての強い推量です。"
  },
  {
    "id": "GD-5-03",
    "stage": 5,
    "topic": "g_passive_advanced",
    "prompt": "The road ___ repaired right now.",
    "answer": "is being",
    "options": [
      "is being",
      "has being",
      "is been",
      "was been"
    ],
    "explanation": "進行中の受動態は be being＋過去分詞です。"
  },
  {
    "id": "GD-5-04",
    "stage": 5,
    "topic": "g_passive_advanced",
    "prompt": "The documents ___ checked before they can be sent.",
    "answer": "must be",
    "options": [
      "must be",
      "must being",
      "must been",
      "must have being"
    ],
    "explanation": "助動詞を使った受動態は must be＋過去分詞です。"
  },
  {
    "id": "GD-5-05",
    "stage": 5,
    "topic": "g_relative_possessive",
    "prompt": "I met a woman ___ son is a pilot.",
    "answer": "whose",
    "options": [
      "whose",
      "who",
      "whom",
      "which"
    ],
    "explanation": "whose は先行詞と後続名詞の所有関係を示します。"
  },
  {
    "id": "GD-5-06",
    "stage": 5,
    "topic": "g_relative_nonrestrictive",
    "prompt": "My aunt, ___ lives in Kyoto, is visiting us.",
    "answer": "who",
    "options": [
      "who",
      "that",
      "where",
      "what"
    ],
    "explanation": "コンマを伴う人の非制限用法には who を使います。"
  },
  {
    "id": "GD-5-07",
    "stage": 5,
    "topic": "g_gerund_advanced",
    "prompt": "He denied ___ the window before the teacher arrived.",
    "answer": "having broken",
    "options": [
      "having broken",
      "to have broken",
      "to break",
      "have broken"
    ],
    "explanation": "deny は動名詞を取り、先行する動作には having＋過去分詞を使えます。"
  },
  {
    "id": "GD-5-08",
    "stage": 5,
    "topic": "g_gerund_advanced",
    "prompt": "She dislikes ___ unfairly.",
    "answer": "being treated",
    "options": [
      "being treated",
      "to being treated",
      "be treated",
      "having treat"
    ],
    "explanation": "動名詞の受動態は being＋過去分詞です。"
  },
  {
    "id": "GD-5-09",
    "stage": 5,
    "topic": "g_comparison_advanced",
    "prompt": "The more you practice, ___ you become.",
    "answer": "the better",
    "options": [
      "the better",
      "better",
      "the best",
      "more better"
    ],
    "explanation": "the 比較級 ..., the 比較級 ... の相関構文です。"
  },
  {
    "id": "GD-5-10",
    "stage": 5,
    "topic": "g_comparison_advanced",
    "prompt": "This room is twice ___ large as that one.",
    "answer": "as",
    "options": [
      "as",
      "more",
      "than",
      "so"
    ],
    "explanation": "倍数＋as ... as で大きさの比を表します。"
  },
  {
    "id": "GD-5-11",
    "stage": 5,
    "topic": "g_subjunctive_perfect",
    "prompt": "If I had known about the meeting, I ___ attended it.",
    "answer": "would have",
    "options": [
      "would have",
      "will have",
      "would be",
      "had been"
    ],
    "explanation": "過去の事実に反する結果は would have＋過去分詞です。"
  },
  {
    "id": "GD-5-12",
    "stage": 5,
    "topic": "g_subjunctive_perfect",
    "prompt": "If she had left earlier, she ___ the train.",
    "answer": "would have caught",
    "options": [
      "would have caught",
      "will catch",
      "would catch yesterday",
      "has caught"
    ],
    "explanation": "過去の反実仮想を表す仮定法過去完了です。"
  },
  {
    "id": "GD-5-13",
    "stage": 5,
    "topic": "g_relative_adverb",
    "prompt": "That was the day ___ we first met.",
    "answer": "when",
    "options": [
      "when",
      "who",
      "what",
      "which"
    ],
    "explanation": "day を先行詞とし節内の時を表す関係副詞 when です。"
  },
  {
    "id": "GD-5-14",
    "stage": 5,
    "topic": "g_inf_advanced",
    "prompt": "He is believed ___ in Canada now.",
    "answer": "to be living",
    "options": [
      "to be living",
      "to living",
      "living to",
      "be living"
    ],
    "explanation": "be believed to ... で「〜だと考えられている」を表します。"
  },
  {
    "id": "GD-5-15",
    "stage": 5,
    "topic": "g_modal_perfect",
    "prompt": "She can't ___ seen us. We were behind the wall.",
    "answer": "have",
    "options": [
      "have",
      "be",
      "has",
      "having"
    ],
    "explanation": "can't have＋過去分詞は過去の可能性を強く否定します。"
  },
  {
    "id": "GD-5-16",
    "stage": 5,
    "topic": "g_comparison_advanced",
    "prompt": "This is by far ___ interesting book I have read.",
    "answer": "the most",
    "options": [
      "the most",
      "more",
      "much",
      "as"
    ],
    "explanation": "by far は最上級を強調します。"
  },
  {
    "id": "GD-6-01",
    "stage": 6,
    "topic": "g_emphasis_inversion",
    "prompt": "Never ___ such a beautiful sunset before.",
    "answer": "have I seen",
    "options": [
      "have I seen",
      "I have seen",
      "I saw",
      "I did seen"
    ],
    "explanation": "否定語 Never が文頭に出ると助動詞と主語が倒置します。"
  },
  {
    "id": "GD-6-02",
    "stage": 6,
    "topic": "g_emphasis_inversion",
    "prompt": "It was Tom ___ solved the problem, not Jack.",
    "answer": "who",
    "options": [
      "who",
      "what",
      "which",
      "where"
    ],
    "explanation": "人を強調する It is ... who ... の強調構文です。"
  },
  {
    "id": "GD-6-03",
    "stage": 6,
    "topic": "g_apposition",
    "prompt": "The news ___ the team had won made us happy.",
    "answer": "that",
    "options": [
      "that",
      "which",
      "what",
      "where"
    ],
    "explanation": "that節は news の内容を説明する同格です。"
  },
  {
    "id": "GD-6-04",
    "stage": 6,
    "topic": "g_apposition",
    "prompt": "We discussed the possibility ___ the plan might fail.",
    "answer": "that",
    "options": [
      "that",
      "what",
      "which",
      "who"
    ],
    "explanation": "possibility の具体的な内容を同格の that節で示します。"
  },
  {
    "id": "GD-6-05",
    "stage": 6,
    "topic": "g_relative_compound",
    "prompt": "___ finishes first will receive a prize.",
    "answer": "Whoever",
    "options": [
      "Whoever",
      "Whichever book",
      "Whenever",
      "Wherever"
    ],
    "explanation": "whoever は「誰でも〜する人」という名詞節を作ります。"
  },
  {
    "id": "GD-6-06",
    "stage": 6,
    "topic": "g_relative_compound",
    "prompt": "___ hard you try, you cannot change the past.",
    "answer": "However",
    "options": [
      "However",
      "Whatever",
      "Whoever",
      "Whenever"
    ],
    "explanation": "however＋形容詞・副詞は「どんなに〜しても」です。"
  },
  {
    "id": "GD-6-07",
    "stage": 6,
    "topic": "g_wish_asif",
    "prompt": "I wish I ___ listened to your advice yesterday.",
    "answer": "had",
    "options": [
      "had",
      "have",
      "will have",
      "would"
    ],
    "explanation": "過去の後悔には wish＋過去完了を使います。"
  },
  {
    "id": "GD-6-08",
    "stage": 6,
    "topic": "g_wish_asif",
    "prompt": "He talks as if he ___ everything, but he doesn't.",
    "answer": "knew",
    "options": [
      "knew",
      "know",
      "will know",
      "knowing"
    ],
    "explanation": "現在の事実に反する as if 節では仮定法過去が適切です。"
  },
  {
    "id": "GD-6-09",
    "stage": 6,
    "topic": "g_perception_part",
    "prompt": "I had my bike ___ at the shop yesterday.",
    "answer": "repaired",
    "options": [
      "repaired",
      "repairing",
      "repair",
      "repairs"
    ],
    "explanation": "have＋目的語＋過去分詞で「〜してもらう」を表します。"
  },
  {
    "id": "GD-6-10",
    "stage": 6,
    "topic": "g_perception_part",
    "prompt": "I saw the child ___ in the pool when I arrived.",
    "answer": "swimming",
    "options": [
      "swimming",
      "swum",
      "swims",
      "to swim"
    ],
    "explanation": "進行中の動作を知覚する see＋O＋現在分詞です。"
  },
  {
    "id": "GD-6-11",
    "stage": 6,
    "topic": "g_reported_speech",
    "prompt": "He said, \"I am tired.\" → He said that ___ tired.",
    "answer": "he was",
    "options": [
      "he was",
      "I am",
      "he will be",
      "I was"
    ],
    "explanation": "発言者に合わせて人称を変え、時制を一致させます。"
  },
  {
    "id": "GD-6-12",
    "stage": 6,
    "topic": "g_reported_speech",
    "prompt": "She asked me, \"Where do you live?\" → She asked me ___.",
    "answer": "where I lived",
    "options": [
      "where I lived",
      "where did I live",
      "where she lived",
      "where do I live"
    ],
    "explanation": "間接話法の疑問文は平叙文の語順になります。"
  },
  {
    "id": "GD-6-13",
    "stage": 6,
    "topic": "g_emphasis_inversion",
    "prompt": "Only after the meeting ___ the truth.",
    "answer": "did I learn",
    "options": [
      "did I learn",
      "I learned",
      "I did learned",
      "learned I"
    ],
    "explanation": "Only＋副詞句が文頭に出ると主節で倒置が起こります。"
  },
  {
    "id": "GD-6-14",
    "stage": 6,
    "topic": "g_noun_clause",
    "prompt": "It depends on ___ the weather improves.",
    "answer": "whether",
    "options": [
      "whether",
      "that",
      "what",
      "which"
    ],
    "explanation": "前置詞 on の後の「〜かどうか」は whether 節で表します。"
  },
  {
    "id": "GD-6-15",
    "stage": 6,
    "topic": "g_relative_nonrestrictive",
    "prompt": "He missed the bus, ___ made him late.",
    "answer": "which",
    "options": [
      "which",
      "that",
      "what",
      "where"
    ],
    "explanation": "which が前の節全体を受ける非制限用法です。"
  },
  {
    "id": "GD-6-16",
    "stage": 6,
    "topic": "g_subjunctive_perfect",
    "prompt": "If I had accepted that job, I ___ abroad now.",
    "answer": "would be living",
    "options": [
      "would be living",
      "will live",
      "would have lived yesterday",
      "had lived"
    ],
    "explanation": "過去の反実仮想の現在の結果を would be living で表します。"
  },
  {
    "id": "GD-7-01",
    "stage": 7,
    "topic": "g_participial_clause",
    "prompt": "___ all the work, she went home early.",
    "answer": "Having finished",
    "options": [
      "Having finished",
      "Having finish",
      "To having finished",
      "Having been finished"
    ],
    "explanation": "主節より前に完了した動作は having＋過去分詞で示せます。"
  },
  {
    "id": "GD-7-02",
    "stage": 7,
    "topic": "g_participial_clause",
    "prompt": "Weather ___, we will hold the event outdoors.",
    "answer": "permitting",
    "options": [
      "permitting",
      "permitted by",
      "to permitting",
      "permit"
    ],
    "explanation": "独立分詞構文 Weather permitting は「天候が許せば」です。"
  },
  {
    "id": "GD-7-03",
    "stage": 7,
    "topic": "g_conjunction_advanced",
    "prompt": "You can use my laptop ___ you promise to return it tonight.",
    "answer": "as long as",
    "options": [
      "as long as",
      "even though",
      "as soon as",
      "so that"
    ],
    "explanation": "as long as は条件「〜する限り」を表します。"
  },
  {
    "id": "GD-7-04",
    "stage": 7,
    "topic": "g_conjunction_advanced",
    "prompt": "Take an umbrella ___ it rains later.",
    "answer": "in case",
    "options": [
      "in case",
      "even though",
      "as far as",
      "as if"
    ],
    "explanation": "in case は「〜の場合に備えて」です。"
  },
  {
    "id": "GD-7-05",
    "stage": 7,
    "topic": "obj_it",
    "prompt": "I found it difficult to explain the rule.",
    "answer": "to explain the rule",
    "options": [
      "to explain the rule",
      "it",
      "difficult",
      "I"
    ],
    "explanation": "形式目的語 it に対応する真の目的語は to不定詞句です。",
    "instruction": "it が表している本当の内容（真の目的語）を選ぼう。"
  },
  {
    "id": "GD-7-06",
    "stage": 7,
    "topic": "subj_clause",
    "prompt": "What matters most is your effort.",
    "answer": "What matters most",
    "options": [
      "What matters most",
      "is",
      "your effort",
      "most is"
    ],
    "explanation": "what節全体が主語になっています。",
    "instruction": "「誰が・何が」に当たる主語全体を選ぼう。"
  },
  {
    "id": "GD-7-07",
    "stage": 7,
    "topic": "g_seem",
    "prompt": "She seems ___ the news before we told her.",
    "answer": "to have heard",
    "options": [
      "to have heard",
      "to hear",
      "to hearing",
      "having heard"
    ],
    "explanation": "seem より前の出来事は完了不定詞 to have＋過去分詞で示します。"
  },
  {
    "id": "GD-7-08",
    "stage": 7,
    "topic": "g_seem",
    "prompt": "It appears ___ the data was incomplete.",
    "answer": "that",
    "options": [
      "that",
      "what",
      "which",
      "who"
    ],
    "explanation": "It appears that ... で「〜のようだ」を表します。"
  },
  {
    "id": "GD-7-09",
    "stage": 7,
    "topic": "g_intransitive",
    "prompt": "We arrived ___ the station at noon.",
    "answer": "at",
    "options": [
      "at",
      "to",
      "on",
      "of"
    ],
    "explanation": "arrive は自動詞で、特定地点には arrive at を使います。"
  },
  {
    "id": "GD-7-10",
    "stage": 7,
    "topic": "g_transitive",
    "prompt": "We discussed ___ yesterday.",
    "answer": "the problem",
    "options": [
      "the problem",
      "about the problem",
      "to the problem",
      "of the problem"
    ],
    "explanation": "discuss は他動詞で、目的語を直接取ります。"
  },
  {
    "id": "GD-7-11",
    "stage": 7,
    "topic": "g_reflexive",
    "prompt": "The two sisters helped ___ with their homework.",
    "answer": "each other",
    "options": [
      "each other",
      "herself",
      "itself",
      "one"
    ],
    "explanation": "互いに助け合ったことを表す each other が適切です。"
  },
  {
    "id": "GD-7-12",
    "stage": 7,
    "topic": "g_tag_question",
    "prompt": "You haven't met my brother, ___?",
    "answer": "have you",
    "options": [
      "have you",
      "haven't you",
      "do you",
      "did you"
    ],
    "explanation": "否定文の付加疑問には肯定形 have you を使います。"
  },
  {
    "id": "GD-7-13",
    "stage": 7,
    "topic": "g_participial_clause",
    "prompt": "___ what to say, I remained silent.",
    "answer": "Not knowing",
    "options": [
      "Not knowing",
      "Knowing not to",
      "Not knew",
      "Not know"
    ],
    "explanation": "分詞構文の否定は分詞の前に not を置きます。"
  },
  {
    "id": "GD-7-14",
    "stage": 7,
    "topic": "g_conjunction_advanced",
    "prompt": "We will miss the last train ___ we leave now.",
    "answer": "unless",
    "options": [
      "unless",
      "although",
      "because",
      "whereas"
    ],
    "explanation": "unless は「〜しない限り」という条件を表します。"
  },
  {
    "id": "GD-7-15",
    "stage": 7,
    "topic": "basic_5patterns",
    "prompt": "The new policy reduced traffic in the city.",
    "answer": "traffic",
    "options": [
      "traffic",
      "The new policy",
      "reduced",
      "in the city"
    ],
    "explanation": "他動詞 reduced の目的語は traffic です。",
    "instruction": "動詞の「何を」に当たる部分を選ぼう。"
  },
  {
    "id": "GD-7-16",
    "stage": 7,
    "topic": "g_relative_compound",
    "prompt": "You may take ___ of these two books you prefer.",
    "answer": "whichever",
    "options": [
      "whichever",
      "whoever",
      "wherever",
      "however"
    ],
    "explanation": "限定された選択肢の中から「どちらでも」を表す whichever が適切です。"
  }
];
