export const DIAGNOSTIC_TRACE_BANK=[
  {
    "id": "GDT-1-1",
    "stage": 1,
    "topic": "g_be_verb",
    "type": "trace",
    "prompt": "My shoes are wet.",
    "instruction": "今の状態を表す be動詞を1語なぞろう。",
    "tokens": [
      "My",
      "shoes",
      "are",
      "wet."
    ],
    "targetIndices": [
      2
    ],
    "modifiedIndices": [],
    "answer": [
      2
    ],
    "translation": "靴がぬれています。",
    "explanation": "複数主語には are を使います。"
  },
  {
    "id": "GDT-1-2",
    "stage": 1,
    "topic": "g_present_progressive",
    "type": "trace",
    "prompt": "Mia is drawing a map.",
    "instruction": "今している動作を表す be動詞＋ing形をまとめてなぞろう。",
    "tokens": [
      "Mia",
      "is",
      "drawing",
      "a",
      "map."
    ],
    "targetIndices": [
      1,
      2
    ],
    "modifiedIndices": [],
    "answer": [
      1,
      2
    ],
    "translation": "ミアは地図を描いています。",
    "explanation": "be動詞と現在分詞で進行中の動作を表します。"
  },
  {
    "id": "GDT-1-3",
    "stage": 1,
    "topic": "g_prepositions",
    "type": "trace",
    "prompt": "We ate lunch under the tree .",
    "instruction": "「どこで」を表す前置詞から始まるまとまりをなぞろう。",
    "tokens": [
      "We",
      "ate",
      "lunch",
      "under",
      "the",
      "tree",
      "."
    ],
    "targetIndices": [
      3,
      4,
      5
    ],
    "modifiedIndices": [],
    "answer": [
      3,
      4,
      5
    ],
    "translation": "私たちは木の下で昼食をとりました。",
    "explanation": "前置詞とその後の名詞をまとめます。"
  },
  {
    "id": "GDT-1-4",
    "stage": 1,
    "topic": "basic_find_verb",
    "type": "trace",
    "prompt": "The little dog runs fast.",
    "instruction": "文の中心になる「どうする」を表す動詞をなぞろう。",
    "tokens": [
      "The",
      "little",
      "dog",
      "runs",
      "fast."
    ],
    "targetIndices": [
      3
    ],
    "modifiedIndices": [],
    "answer": [
      3
    ],
    "translation": "小さな犬は速く走ります。",
    "explanation": "主語が行う動作を表す動詞です。"
  },
  {
    "id": "GDT-2-1",
    "stage": 2,
    "topic": "g_inf_adv",
    "type": "trace",
    "prompt": "I called Mia to ask a question .",
    "instruction": "「何のために？」に答える to から始まるまとまりをなぞろう。",
    "tokens": [
      "I",
      "called",
      "Mia",
      "to",
      "ask",
      "a",
      "question",
      "."
    ],
    "targetIndices": [
      3,
      4,
      5,
      6
    ],
    "modifiedIndices": [],
    "answer": [
      3,
      4,
      5,
      6
    ],
    "translation": "質問するためにミアに電話しました。",
    "explanation": "目的を表す不定詞です。"
  },
  {
    "id": "GDT-2-2",
    "stage": 2,
    "topic": "g_inf_adj",
    "type": "trace",
    "prompt": "I need a pen to write with .",
    "instruction": "光っている名詞が「どんなものか」を説明する to から始まる部分をなぞろう。",
    "tokens": [
      "I",
      "need",
      "a",
      "pen",
      "to",
      "write",
      "with",
      "."
    ],
    "targetIndices": [
      4,
      5,
      6
    ],
    "modifiedIndices": [
      3
    ],
    "answer": [
      4,
      5,
      6
    ],
    "translation": "書くためのペンが必要です。",
    "explanation": "名詞を後ろから説明する不定詞です。"
  },
  {
    "id": "GDT-2-3",
    "stage": 2,
    "topic": "g_gerund",
    "type": "trace",
    "prompt": "We enjoy making paper flowers .",
    "instruction": "光っている動詞の後の「何をすること」を表す ing のまとまりをなぞろう。",
    "tokens": [
      "We",
      "enjoy",
      "making",
      "paper",
      "flowers",
      "."
    ],
    "targetIndices": [
      2,
      3,
      4
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4
    ],
    "translation": "私たちは紙の花を作るのを楽しみます。",
    "explanation": "enjoy の目的語は動名詞句です。"
  },
  {
    "id": "GDT-2-4",
    "stage": 2,
    "topic": "g_comparison_degree",
    "type": "trace",
    "prompt": "This bag is lighter than mine.",
    "instruction": "「より〜」を表す比較級と than をなぞろう。比べる相手は含めないよ。",
    "tokens": [
      "This",
      "bag",
      "is",
      "lighter",
      "than",
      "mine."
    ],
    "targetIndices": [
      3,
      4
    ],
    "modifiedIndices": [],
    "answer": [
      3,
      4
    ],
    "translation": "このバッグは私のものより軽いです。",
    "explanation": "比較級＋than で比較します。"
  },
  {
    "id": "GDT-3-1",
    "stage": 3,
    "topic": "g_relative_subject",
    "type": "trace",
    "prompt": "The girl who plays the piano is my cousin.",
    "instruction": "光っている人が「どんな人か」を説明する who から始まるまとまりをなぞろう。",
    "tokens": [
      "The",
      "girl",
      "who",
      "plays",
      "the",
      "piano",
      "is",
      "my",
      "cousin."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4,
      5
    ],
    "translation": "ピアノを弾く少女は私のいとこです。",
    "explanation": "who が導く節が直前の名詞を説明します。"
  },
  {
    "id": "GDT-3-2",
    "stage": 3,
    "topic": "g_past_part_modifier",
    "type": "trace",
    "prompt": "The letter written in French arrived today.",
    "instruction": "光っている物が「どのように〜されたか」を説明する部分をなぞろう。",
    "tokens": [
      "The",
      "letter",
      "written",
      "in",
      "French",
      "arrived",
      "today."
    ],
    "targetIndices": [
      2,
      3,
      4
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4
    ],
    "translation": "フランス語で書かれた手紙が今日届きました。",
    "explanation": "過去分詞句が名詞を修飾します。"
  },
  {
    "id": "GDT-3-3",
    "stage": 3,
    "topic": "g_present_part_modifier",
    "type": "trace",
    "prompt": "The boy carrying a guitar is my friend.",
    "instruction": "光っている人が「何をしているか」を説明する ing から始まるまとまりをなぞろう。",
    "tokens": [
      "The",
      "boy",
      "carrying",
      "a",
      "guitar",
      "is",
      "my",
      "friend."
    ],
    "targetIndices": [
      2,
      3,
      4
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4
    ],
    "translation": "ギターを持っている少年は私の友達です。",
    "explanation": "現在分詞句が名詞を修飾します。"
  },
  {
    "id": "GDT-3-4",
    "stage": 3,
    "topic": "g_noun_clause",
    "type": "trace",
    "prompt": "I know where the library is .",
    "instruction": "光っている動詞の後の「何を知っているか」という内容全体をなぞろう。",
    "tokens": [
      "I",
      "know",
      "where",
      "the",
      "library",
      "is",
      "."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4,
      5
    ],
    "translation": "図書館がどこにあるか知っています。",
    "explanation": "間接疑問文全体が目的語です。"
  },
  {
    "id": "GDT-4-1",
    "stage": 4,
    "topic": "subj_it",
    "type": "trace",
    "prompt": "It is difficult to solve this puzzle .",
    "instruction": "光っている it が代わりに置かれている「何が〜なのか」の内容をなぞろう。",
    "tokens": [
      "It",
      "is",
      "difficult",
      "to",
      "solve",
      "this",
      "puzzle",
      "."
    ],
    "targetIndices": [
      3,
      4,
      5,
      6
    ],
    "modifiedIndices": [
      0
    ],
    "answer": [
      3,
      4,
      5,
      6
    ],
    "translation": "このパズルを解くことは難しいです。",
    "explanation": "形式主語 it に対応する真主語は不定詞句です。"
  },
  {
    "id": "GDT-4-2",
    "stage": 4,
    "topic": "comp_svoc",
    "type": "trace",
    "prompt": "The music made me calm .",
    "instruction": "光っている人や物が「どんな状態になったか」を表す部分をなぞろう。",
    "tokens": [
      "The",
      "music",
      "made",
      "me",
      "calm",
      "."
    ],
    "targetIndices": [
      4
    ],
    "modifiedIndices": [
      3
    ],
    "answer": [
      4
    ],
    "translation": "その音楽は私を落ち着かせました。",
    "explanation": "目的語の状態を表す補語です。"
  },
  {
    "id": "GDT-4-3",
    "stage": 4,
    "topic": "mod_participle",
    "type": "trace",
    "prompt": "Seeing the dark clouds, we went inside.",
    "instruction": "文の最初にある「〜したとき・〜したので」に当たる部分をなぞろう。",
    "tokens": [
      "Seeing",
      "the",
      "dark",
      "clouds,",
      "we",
      "went",
      "inside."
    ],
    "targetIndices": [
      0,
      1,
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "translation": "黒い雲を見て私たちは中に入りました。",
    "explanation": "文頭の分詞構文が主節の状況を表します。"
  },
  {
    "id": "GDT-4-4",
    "stage": 4,
    "topic": "g_relative_adverb",
    "type": "trace",
    "prompt": "This is the park where we first met .",
    "instruction": "光っている場所が「どんな場所か」を説明する where から始まる部分をなぞろう。",
    "tokens": [
      "This",
      "is",
      "the",
      "park",
      "where",
      "we",
      "first",
      "met",
      "."
    ],
    "targetIndices": [
      4,
      5,
      6,
      7
    ],
    "modifiedIndices": [
      3
    ],
    "answer": [
      4,
      5,
      6,
      7
    ],
    "translation": "ここは私たちが初めて会った公園です。",
    "explanation": "関係副詞 where の節が場所を説明します。"
  },
  {
    "id": "GDT-5-1",
    "stage": 5,
    "topic": "g_modal_perfect",
    "type": "trace",
    "prompt": "You should have checked the address.",
    "instruction": "「〜すべきだった」を表す助動詞から過去分詞までなぞろう。",
    "tokens": [
      "You",
      "should",
      "have",
      "checked",
      "the",
      "address."
    ],
    "targetIndices": [
      1,
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      1,
      2,
      3
    ],
    "translation": "住所を確認すべきでした。",
    "explanation": "should have＋過去分詞で過去の後悔を表します。"
  },
  {
    "id": "GDT-5-2",
    "stage": 5,
    "topic": "g_passive_advanced",
    "type": "trace",
    "prompt": "The hall is being cleaned now.",
    "instruction": "「今〜されている」を表す動詞のまとまりをなぞろう。",
    "tokens": [
      "The",
      "hall",
      "is",
      "being",
      "cleaned",
      "now."
    ],
    "targetIndices": [
      2,
      3,
      4
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3,
      4
    ],
    "translation": "ホールは今清掃されています。",
    "explanation": "進行形の受動態は be being＋過去分詞です。"
  },
  {
    "id": "GDT-5-3",
    "stage": 5,
    "topic": "g_subjunctive_perfect",
    "type": "trace",
    "prompt": "If I had saved the file, I would not have lost it.",
    "instruction": "過去の事実とは違う「もし〜していたら」の部分を if からなぞろう。",
    "tokens": [
      "If",
      "I",
      "had",
      "saved",
      "the",
      "file,",
      "I",
      "would",
      "not",
      "have",
      "lost",
      "it."
    ],
    "targetIndices": [
      0,
      1,
      2,
      3,
      4,
      5
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2,
      3,
      4,
      5
    ],
    "translation": "ファイルを保存していたら失わなかったでしょう。",
    "explanation": "if＋過去完了が過去の反実仮想を表します。"
  },
  {
    "id": "GDT-5-4",
    "stage": 5,
    "topic": "obj_it",
    "type": "trace",
    "prompt": "I found it useful to keep a diary .",
    "instruction": "光っている it が代わりに置かれている「何を〜と感じたか」の内容をなぞろう。",
    "tokens": [
      "I",
      "found",
      "it",
      "useful",
      "to",
      "keep",
      "a",
      "diary",
      "."
    ],
    "targetIndices": [
      4,
      5,
      6,
      7
    ],
    "modifiedIndices": [
      2
    ],
    "answer": [
      4,
      5,
      6,
      7
    ],
    "translation": "日記をつけることが役立つとわかりました。",
    "explanation": "形式目的語 it に対応する真目的語は不定詞句です。"
  },
  {
    "id": "GDT-6-1",
    "stage": 6,
    "topic": "g_emphasis_inversion",
    "type": "trace",
    "prompt": "Never have I heard such a sound.",
    "instruction": "文頭の Never に続き、普通と語順が変わった助動詞・主語・動詞をなぞろう。",
    "tokens": [
      "Never",
      "have",
      "I",
      "heard",
      "such",
      "a",
      "sound."
    ],
    "targetIndices": [
      1,
      2,
      3
    ],
    "modifiedIndices": [
      0
    ],
    "answer": [
      1,
      2,
      3
    ],
    "translation": "こんな音を聞いたことはありません。",
    "explanation": "否定語が文頭に来ると倒置が起こります。"
  },
  {
    "id": "GDT-6-2",
    "stage": 6,
    "topic": "g_apposition",
    "type": "trace",
    "prompt": "The news that the team had won surprised me.",
    "instruction": "光っている名詞の具体的な内容を説明する that から始まる部分をなぞろう。",
    "tokens": [
      "The",
      "news",
      "that",
      "the",
      "team",
      "had",
      "won",
      "surprised",
      "me."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5,
      6
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4,
      5,
      6
    ],
    "translation": "チームが勝ったという知らせに驚きました。",
    "explanation": "同格の that 節が名詞の内容を示します。"
  },
  {
    "id": "GDT-6-3",
    "stage": 6,
    "topic": "g_relative_compound",
    "type": "trace",
    "prompt": "Whoever finds the key can open the box.",
    "instruction": "「〜する人なら誰でも」に当たる主語全体をなぞろう。",
    "tokens": [
      "Whoever",
      "finds",
      "the",
      "key",
      "can",
      "open",
      "the",
      "box."
    ],
    "targetIndices": [
      0,
      1,
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "translation": "鍵を見つけた人なら誰でも箱を開けられます。",
    "explanation": "複合関係代名詞 whoever の節が主語です。"
  },
  {
    "id": "GDT-6-4",
    "stage": 6,
    "topic": "g_reported_speech",
    "type": "trace",
    "prompt": "Ken said that he needed help .",
    "instruction": "光っている動詞の後の「何と言ったか」の内容を that からなぞろう。",
    "tokens": [
      "Ken",
      "said",
      "that",
      "he",
      "needed",
      "help",
      "."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4,
      5
    ],
    "translation": "ケンは助けが必要だと言いました。",
    "explanation": "間接話法の that 節が発言内容を示します。"
  },
  {
    "id": "GDT-7-1",
    "stage": 7,
    "topic": "g_participial_clause",
    "type": "trace",
    "prompt": "Having read the report, I understood the issue.",
    "instruction": "主節より前に終えた動作を表す Having から始まる部分をなぞろう。",
    "tokens": [
      "Having",
      "read",
      "the",
      "report,",
      "I",
      "understood",
      "the",
      "issue."
    ],
    "targetIndices": [
      0,
      1,
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "translation": "報告書を読んで問題を理解しました。",
    "explanation": "完了分詞構文は主節より前の動作を示します。"
  },
  {
    "id": "GDT-7-2",
    "stage": 7,
    "topic": "g_seem",
    "type": "trace",
    "prompt": "He seems to have forgotten the date .",
    "instruction": "光っている動詞の後で「以前に〜したようだ」の内容を to からなぞろう。",
    "tokens": [
      "He",
      "seems",
      "to",
      "have",
      "forgotten",
      "the",
      "date",
      "."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5,
      6
    ],
    "modifiedIndices": [
      1
    ],
    "answer": [
      2,
      3,
      4,
      5,
      6
    ],
    "translation": "彼は日付を忘れたようです。",
    "explanation": "完了不定詞は seem より前の出来事を表します。"
  },
  {
    "id": "GDT-7-3",
    "stage": 7,
    "topic": "subj_clause",
    "type": "trace",
    "prompt": "What you do next matters most.",
    "instruction": "文の中心となる「何が」に当たる what から始まる主語全体をなぞろう。",
    "tokens": [
      "What",
      "you",
      "do",
      "next",
      "matters",
      "most."
    ],
    "targetIndices": [
      0,
      1,
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "translation": "次に何をするかが最も重要です。",
    "explanation": "what が導く名詞節全体が主語です。"
  },
  {
    "id": "GDT-7-4",
    "stage": 7,
    "topic": "g_perception_part",
    "type": "trace",
    "prompt": "I had my watch repaired .",
    "instruction": "光っている人や物が「どのように〜されたか」を表す部分をなぞろう。",
    "tokens": [
      "I",
      "had",
      "my",
      "watch",
      "repaired",
      "."
    ],
    "targetIndices": [
      4
    ],
    "modifiedIndices": [
      3
    ],
    "answer": [
      4
    ],
    "translation": "腕時計を修理してもらいました。",
    "explanation": "have＋目的語＋過去分詞で何かをしてもらうことを表します。"
  }
];
export const ADDITIONAL_TRACE_PRACTICE=[
  {
    "topic": "g_be_verb",
    "problem": {
      "id": "newtrace-g_be_verb-b-11",
      "tokens": [
        "The",
        "windows",
        "are",
        "open."
      ],
      "targetIndices": [
        2
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "今の状態を表す be動詞を1語なぞろう。",
      "plainInstruction": "今の状態を表す be動詞を1語なぞろう。",
      "translation": "窓が開いています。",
      "explanation": "複数主語には are を使います。",
      "level": 1,
      "grammarPoints": [
        "g_be_verb"
      ]
    }
  },
  {
    "topic": "g_present_progressive",
    "problem": {
      "id": "newtrace-g_present_progressive-b-12",
      "tokens": [
        "Leo",
        "is",
        "washing",
        "his",
        "bike."
      ],
      "targetIndices": [
        1,
        2
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "今している動作を表す be動詞＋ing形をまとめてなぞろう。",
      "plainInstruction": "今している動作を表す be動詞＋ing形をまとめてなぞろう。",
      "translation": "レオは自転車を洗っています。",
      "explanation": "be動詞と現在分詞で進行中の動作を表します。",
      "level": 1,
      "grammarPoints": [
        "g_present_progressive"
      ]
    }
  },
  {
    "topic": "g_prepositions",
    "problem": {
      "id": "newtrace-g_prepositions-b-13",
      "tokens": [
        "They",
        "waited",
        "near",
        "the",
        "gate",
        "."
      ],
      "targetIndices": [
        2,
        3,
        4
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「どこで」を表す前置詞から始まるまとまりをなぞろう。",
      "plainInstruction": "「どこで」を表す前置詞から始まるまとまりをなぞろう。",
      "translation": "彼らは門の近くで待ちました。",
      "explanation": "前置詞とその後の名詞をまとめます。",
      "level": 1,
      "grammarPoints": [
        "g_prepositions"
      ]
    }
  },
  {
    "topic": "basic_find_verb",
    "problem": {
      "id": "newtrace-basic_find_verb-b-14",
      "tokens": [
        "My",
        "uncle",
        "works",
        "here."
      ],
      "targetIndices": [
        2
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "文の中心になる「どうする」を表す動詞をなぞろう。",
      "plainInstruction": "文の中心になる「どうする」を表す動詞をなぞろう。",
      "translation": "私のおじはここで働きます。",
      "explanation": "主語が行う動作を表す動詞です。",
      "level": 1,
      "grammarPoints": [
        "basic_find_verb"
      ]
    }
  },
  {
    "topic": "g_inf_adv",
    "problem": {
      "id": "newtrace-g_inf_adv-b-21",
      "tokens": [
        "We",
        "went",
        "outside",
        "to",
        "watch",
        "the",
        "stars",
        "."
      ],
      "targetIndices": [
        3,
        4,
        5,
        6
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「何のために？」に答える to から始まるまとまりをなぞろう。",
      "plainInstruction": "「何のために？」に答える to から始まるまとまりをなぞろう。",
      "translation": "星を見るために外へ出ました。",
      "explanation": "目的を表す不定詞です。",
      "level": 1,
      "grammarPoints": [
        "g_inf_adv"
      ]
    }
  },
  {
    "topic": "g_inf_adj",
    "problem": {
      "id": "newtrace-g_inf_adj-b-22",
      "tokens": [
        "She",
        "found",
        "a",
        "chair",
        "to",
        "sit",
        "on",
        "."
      ],
      "targetIndices": [
        4,
        5,
        6
      ],
      "modifiedIndices": [
        3
      ],
      "targetRole": "TRACE",
      "hint": "光っている名詞が「どんなものか」を説明する to から始まる部分をなぞろう。",
      "plainInstruction": "光っている名詞が「どんなものか」を説明する to から始まる部分をなぞろう。",
      "translation": "彼女は座る椅子を見つけました。",
      "explanation": "名詞を後ろから説明する不定詞です。",
      "level": 1,
      "grammarPoints": [
        "g_inf_adj"
      ]
    }
  },
  {
    "topic": "g_gerund",
    "problem": {
      "id": "newtrace-g_gerund-b-23",
      "tokens": [
        "He",
        "enjoys",
        "taking",
        "photos",
        "."
      ],
      "targetIndices": [
        2,
        3
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている動詞の後の「何をすること」を表す ing のまとまりをなぞろう。",
      "plainInstruction": "光っている動詞の後の「何をすること」を表す ing のまとまりをなぞろう。",
      "translation": "彼は写真を撮るのを楽しみます。",
      "explanation": "enjoy の目的語は動名詞句です。",
      "level": 1,
      "grammarPoints": [
        "g_gerund"
      ]
    }
  },
  {
    "topic": "g_comparison_degree",
    "problem": {
      "id": "newtrace-g_comparison_degree-b-24",
      "tokens": [
        "My",
        "room",
        "is",
        "smaller",
        "than",
        "yours."
      ],
      "targetIndices": [
        3,
        4
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「より〜」を表す比較級と than をなぞろう。比べる相手は含めないよ。",
      "plainInstruction": "「より〜」を表す比較級と than をなぞろう。比べる相手は含めないよ。",
      "translation": "私の部屋はあなたの部屋より小さいです。",
      "explanation": "比較級＋than で比較します。",
      "level": 1,
      "grammarPoints": [
        "g_comparison_degree"
      ]
    }
  },
  {
    "topic": "g_relative_subject",
    "problem": {
      "id": "newtrace-g_relative_subject-b-31",
      "tokens": [
        "The",
        "man",
        "who",
        "teaches",
        "science",
        "is",
        "kind."
      ],
      "targetIndices": [
        2,
        3,
        4
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている人が「どんな人か」を説明する who から始まるまとまりをなぞろう。",
      "plainInstruction": "光っている人が「どんな人か」を説明する who から始まるまとまりをなぞろう。",
      "translation": "科学を教える男性は親切です。",
      "explanation": "who が導く節が直前の名詞を説明します。",
      "level": 1,
      "grammarPoints": [
        "g_relative_subject"
      ]
    }
  },
  {
    "topic": "g_past_part_modifier",
    "problem": {
      "id": "newtrace-g_past_part_modifier-b-32",
      "tokens": [
        "The",
        "cake",
        "made",
        "by",
        "Emi",
        "looks",
        "delicious."
      ],
      "targetIndices": [
        2,
        3,
        4
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている物が「どのように〜されたか」を説明する部分をなぞろう。",
      "plainInstruction": "光っている物が「どのように〜されたか」を説明する部分をなぞろう。",
      "translation": "エミが作ったケーキはおいしそうです。",
      "explanation": "過去分詞句が名詞を修飾します。",
      "level": 1,
      "grammarPoints": [
        "g_past_part_modifier"
      ]
    }
  },
  {
    "topic": "g_present_part_modifier",
    "problem": {
      "id": "newtrace-g_present_part_modifier-b-33",
      "tokens": [
        "The",
        "woman",
        "talking",
        "to",
        "Ken",
        "is",
        "our",
        "teacher."
      ],
      "targetIndices": [
        2,
        3,
        4
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている人が「何をしているか」を説明する ing から始まるまとまりをなぞろう。",
      "plainInstruction": "光っている人が「何をしているか」を説明する ing から始まるまとまりをなぞろう。",
      "translation": "ケンと話している女性は私たちの先生です。",
      "explanation": "現在分詞句が名詞を修飾します。",
      "level": 1,
      "grammarPoints": [
        "g_present_part_modifier"
      ]
    }
  },
  {
    "topic": "g_noun_clause",
    "problem": {
      "id": "newtrace-g_noun_clause-b-34",
      "tokens": [
        "She",
        "knows",
        "when",
        "the",
        "bus",
        "leaves",
        "."
      ],
      "targetIndices": [
        2,
        3,
        4,
        5
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている動詞の後の「何を知っているか」という内容全体をなぞろう。",
      "plainInstruction": "光っている動詞の後の「何を知っているか」という内容全体をなぞろう。",
      "translation": "彼女はバスがいつ出発するか知っています。",
      "explanation": "間接疑問文全体が目的語です。",
      "level": 1,
      "grammarPoints": [
        "g_noun_clause"
      ]
    }
  },
  {
    "topic": "subj_it",
    "problem": {
      "id": "newtrace-subj_it-i-41",
      "tokens": [
        "It",
        "is",
        "exciting",
        "to",
        "visit",
        "new",
        "places",
        "."
      ],
      "targetIndices": [
        3,
        4,
        5,
        6
      ],
      "modifiedIndices": [
        0
      ],
      "targetRole": "TRACE",
      "hint": "光っている it が代わりに置かれている「何が〜なのか」の内容をなぞろう。",
      "plainInstruction": "光っている it が代わりに置かれている「何が〜なのか」の内容をなぞろう。",
      "translation": "新しい場所を訪れることはわくわくします。",
      "explanation": "形式主語 it に対応する真主語は不定詞句です。",
      "level": 2,
      "grammarPoints": [
        "subj_it"
      ]
    }
  },
  {
    "topic": "comp_svoc",
    "problem": {
      "id": "newtrace-comp_svoc-i-42",
      "tokens": [
        "The",
        "news",
        "made",
        "her",
        "happy",
        "."
      ],
      "targetIndices": [
        4
      ],
      "modifiedIndices": [
        3
      ],
      "targetRole": "TRACE",
      "hint": "光っている人や物が「どんな状態になったか」を表す部分をなぞろう。",
      "plainInstruction": "光っている人や物が「どんな状態になったか」を表す部分をなぞろう。",
      "translation": "その知らせは彼女を幸せにしました。",
      "explanation": "目的語の状態を表す補語です。",
      "level": 2,
      "grammarPoints": [
        "comp_svoc"
      ]
    }
  },
  {
    "topic": "mod_participle",
    "problem": {
      "id": "newtrace-mod_participle-i-43",
      "tokens": [
        "Feeling",
        "tired,",
        "I",
        "went",
        "home."
      ],
      "targetIndices": [
        0,
        1
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "文の最初にある「〜したとき・〜したので」に当たる部分をなぞろう。",
      "plainInstruction": "文の最初にある「〜したとき・〜したので」に当たる部分をなぞろう。",
      "translation": "疲れを感じたので家に帰りました。",
      "explanation": "文頭の分詞構文が主節の状況を表します。",
      "level": 2,
      "grammarPoints": [
        "mod_participle"
      ]
    }
  },
  {
    "topic": "g_relative_adverb",
    "problem": {
      "id": "newtrace-g_relative_adverb-i-44",
      "tokens": [
        "That",
        "is",
        "the",
        "shop",
        "where",
        "I",
        "bought",
        "this",
        "hat",
        "."
      ],
      "targetIndices": [
        4,
        5,
        6,
        7,
        8
      ],
      "modifiedIndices": [
        3
      ],
      "targetRole": "TRACE",
      "hint": "光っている場所が「どんな場所か」を説明する where から始まる部分をなぞろう。",
      "plainInstruction": "光っている場所が「どんな場所か」を説明する where から始まる部分をなぞろう。",
      "translation": "あれはこの帽子を買った店です。",
      "explanation": "関係副詞 where の節が場所を説明します。",
      "level": 2,
      "grammarPoints": [
        "g_relative_adverb"
      ]
    }
  },
  {
    "topic": "g_modal_perfect",
    "problem": {
      "id": "newtrace-g_modal_perfect-i-51",
      "tokens": [
        "We",
        "should",
        "have",
        "brought",
        "an",
        "umbrella."
      ],
      "targetIndices": [
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜すべきだった」を表す助動詞から過去分詞までなぞろう。",
      "plainInstruction": "「〜すべきだった」を表す助動詞から過去分詞までなぞろう。",
      "translation": "傘を持ってくるべきでした。",
      "explanation": "should have＋過去分詞で過去の後悔を表します。",
      "level": 2,
      "grammarPoints": [
        "g_modal_perfect"
      ]
    }
  },
  {
    "topic": "g_passive_advanced",
    "problem": {
      "id": "newtrace-g_passive_advanced-i-52",
      "tokens": [
        "The",
        "bridge",
        "is",
        "being",
        "repaired",
        "today."
      ],
      "targetIndices": [
        2,
        3,
        4
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「今〜されている」を表す動詞のまとまりをなぞろう。",
      "plainInstruction": "「今〜されている」を表す動詞のまとまりをなぞろう。",
      "translation": "橋は今日修理されています。",
      "explanation": "進行形の受動態は be being＋過去分詞です。",
      "level": 2,
      "grammarPoints": [
        "g_passive_advanced"
      ]
    }
  },
  {
    "topic": "g_subjunctive_perfect",
    "problem": {
      "id": "newtrace-g_subjunctive_perfect-i-53",
      "tokens": [
        "If",
        "we",
        "had",
        "left",
        "earlier,",
        "we",
        "would",
        "have",
        "caught",
        "the",
        "bus."
      ],
      "targetIndices": [
        0,
        1,
        2,
        3,
        4
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "過去の事実とは違う「もし〜していたら」の部分を if からなぞろう。",
      "plainInstruction": "過去の事実とは違う「もし〜していたら」の部分を if からなぞろう。",
      "translation": "もっと早く出ていたらバスに間に合ったでしょう。",
      "explanation": "if＋過去完了が過去の反実仮想を表します。",
      "level": 2,
      "grammarPoints": [
        "g_subjunctive_perfect"
      ]
    }
  },
  {
    "topic": "obj_it",
    "problem": {
      "id": "newtrace-obj_it-i-54",
      "tokens": [
        "She",
        "found",
        "it",
        "hard",
        "to",
        "explain",
        "her",
        "idea",
        "."
      ],
      "targetIndices": [
        4,
        5,
        6,
        7
      ],
      "modifiedIndices": [
        2
      ],
      "targetRole": "TRACE",
      "hint": "光っている it が代わりに置かれている「何を〜と感じたか」の内容をなぞろう。",
      "plainInstruction": "光っている it が代わりに置かれている「何を〜と感じたか」の内容をなぞろう。",
      "translation": "彼女は考えを説明するのが難しいと感じました。",
      "explanation": "形式目的語 it に対応する真目的語は不定詞句です。",
      "level": 2,
      "grammarPoints": [
        "obj_it"
      ]
    }
  },
  {
    "topic": "g_emphasis_inversion",
    "problem": {
      "id": "newtrace-g_emphasis_inversion-a-61",
      "tokens": [
        "Never",
        "have",
        "we",
        "seen",
        "such",
        "a",
        "view."
      ],
      "targetIndices": [
        1,
        2,
        3
      ],
      "modifiedIndices": [
        0
      ],
      "targetRole": "TRACE",
      "hint": "文頭の Never に続き、普通と語順が変わった助動詞・主語・動詞をなぞろう。",
      "plainInstruction": "文頭の Never に続き、普通と語順が変わった助動詞・主語・動詞をなぞろう。",
      "translation": "こんな景色を見たことはありません。",
      "explanation": "否定語が文頭に来ると倒置が起こります。",
      "level": 3,
      "grammarPoints": [
        "g_emphasis_inversion"
      ]
    }
  },
  {
    "topic": "g_apposition",
    "problem": {
      "id": "newtrace-g_apposition-a-62",
      "tokens": [
        "The",
        "idea",
        "that",
        "everyone",
        "could",
        "join",
        "pleased",
        "us."
      ],
      "targetIndices": [
        2,
        3,
        4,
        5
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている名詞の具体的な内容を説明する that から始まる部分をなぞろう。",
      "plainInstruction": "光っている名詞の具体的な内容を説明する that から始まる部分をなぞろう。",
      "translation": "誰もが参加できるという考えに私たちは喜びました。",
      "explanation": "同格の that 節が名詞の内容を示します。",
      "level": 3,
      "grammarPoints": [
        "g_apposition"
      ]
    }
  },
  {
    "topic": "g_relative_compound",
    "problem": {
      "id": "newtrace-g_relative_compound-a-63",
      "tokens": [
        "Whoever",
        "finishes",
        "the",
        "task",
        "may",
        "leave."
      ],
      "targetIndices": [
        0,
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜する人なら誰でも」に当たる主語全体をなぞろう。",
      "plainInstruction": "「〜する人なら誰でも」に当たる主語全体をなぞろう。",
      "translation": "課題を終えた人なら誰でも帰れます。",
      "explanation": "複合関係代名詞 whoever の節が主語です。",
      "level": 3,
      "grammarPoints": [
        "g_relative_compound"
      ]
    }
  },
  {
    "topic": "g_reported_speech",
    "problem": {
      "id": "newtrace-g_reported_speech-a-64",
      "tokens": [
        "Mia",
        "said",
        "that",
        "she",
        "had",
        "lost",
        "her",
        "ticket",
        "."
      ],
      "targetIndices": [
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている動詞の後の「何と言ったか」の内容を that からなぞろう。",
      "plainInstruction": "光っている動詞の後の「何と言ったか」の内容を that からなぞろう。",
      "translation": "ミアは切符をなくしたと言いました。",
      "explanation": "間接話法の that 節が発言内容を示します。",
      "level": 3,
      "grammarPoints": [
        "g_reported_speech"
      ]
    }
  },
  {
    "topic": "g_participial_clause",
    "problem": {
      "id": "newtrace-g_participial_clause-a-71",
      "tokens": [
        "Having",
        "finished",
        "her",
        "work,",
        "Mia",
        "went",
        "home."
      ],
      "targetIndices": [
        0,
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "主節より前に終えた動作を表す Having から始まる部分をなぞろう。",
      "plainInstruction": "主節より前に終えた動作を表す Having から始まる部分をなぞろう。",
      "translation": "仕事を終えてミアは帰宅しました。",
      "explanation": "完了分詞構文は主節より前の動作を示します。",
      "level": 3,
      "grammarPoints": [
        "g_participial_clause"
      ]
    }
  },
  {
    "topic": "g_seem",
    "problem": {
      "id": "newtrace-g_seem-a-72",
      "tokens": [
        "She",
        "seems",
        "to",
        "have",
        "missed",
        "the",
        "train",
        "."
      ],
      "targetIndices": [
        2,
        3,
        4,
        5,
        6
      ],
      "modifiedIndices": [
        1
      ],
      "targetRole": "TRACE",
      "hint": "光っている動詞の後で「以前に〜したようだ」の内容を to からなぞろう。",
      "plainInstruction": "光っている動詞の後で「以前に〜したようだ」の内容を to からなぞろう。",
      "translation": "彼女は電車に乗り遅れたようです。",
      "explanation": "完了不定詞は seem より前の出来事を表します。",
      "level": 3,
      "grammarPoints": [
        "g_seem"
      ]
    }
  },
  {
    "topic": "subj_clause",
    "problem": {
      "id": "newtrace-subj_clause-a-73",
      "tokens": [
        "What",
        "we",
        "learn",
        "today",
        "will",
        "help",
        "us",
        "tomorrow."
      ],
      "targetIndices": [
        0,
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "文の中心となる「何が」に当たる what から始まる主語全体をなぞろう。",
      "plainInstruction": "文の中心となる「何が」に当たる what から始まる主語全体をなぞろう。",
      "translation": "今日学ぶことが明日役立ちます。",
      "explanation": "what が導く名詞節全体が主語です。",
      "level": 3,
      "grammarPoints": [
        "subj_clause"
      ]
    }
  },
  {
    "topic": "g_perception_part",
    "problem": {
      "id": "newtrace-g_perception_part-a-74",
      "tokens": [
        "She",
        "had",
        "her",
        "photo",
        "printed",
        "."
      ],
      "targetIndices": [
        4
      ],
      "modifiedIndices": [
        3
      ],
      "targetRole": "TRACE",
      "hint": "光っている人や物が「どのように〜されたか」を表す部分をなぞろう。",
      "plainInstruction": "光っている人や物が「どのように〜されたか」を表す部分をなぞろう。",
      "translation": "彼女は写真を印刷してもらいました。",
      "explanation": "have＋目的語＋過去分詞で何かをしてもらうことを表します。",
      "level": 3,
      "grammarPoints": [
        "g_perception_part"
      ]
    }
  }
];
