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
    "explanation": "My shoes は複数なので、今の状態を表す be動詞 are を使います。wet は靴の状態を表す語です。"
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
  },
  {
    "id": "GDT-1-5",
    "stage": 1,
    "topic": "g_present_simple",
    "type": "trace",
    "prompt": "Nora feeds her cat every morning.",
    "instruction": "毎日の習慣を表す中心の動詞をなぞろう。",
    "tokens": [
      "Nora",
      "feeds",
      "her",
      "cat",
      "every",
      "morning."
    ],
    "targetIndices": [
      1
    ],
    "modifiedIndices": [],
    "answer": [
      1
    ],
    "translation": "ノラは毎朝猫に餌をやります。",
    "explanation": "毎日の習慣を現在形で表します。主語が三人称単数（Nora や Sam のような、話し手・聞き手以外の一人）のとき、動詞に s を付けます。"
  },
  {
    "id": "GDT-1-6",
    "stage": 1,
    "topic": "g_past_simple",
    "type": "trace",
    "prompt": "We found a shell yesterday.",
    "instruction": "過去に起きた動作を表す動詞をなぞろう。",
    "tokens": [
      "We",
      "found",
      "a",
      "shell",
      "yesterday."
    ],
    "targetIndices": [
      1
    ],
    "modifiedIndices": [],
    "answer": [
      1
    ],
    "translation": "昨日貝殻を見つけました。",
    "explanation": "過去の時を示す語があり、動詞も過去形です。"
  },
  {
    "id": "GDT-1-7",
    "stage": 1,
    "topic": "g_negative",
    "type": "trace",
    "prompt": "Mina does not drink coffee.",
    "instruction": "「〜しない」を表す do の仲間から動詞までなぞろう。",
    "tokens": [
      "Mina",
      "does",
      "not",
      "drink",
      "coffee."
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
    "translation": "ミナはコーヒーを飲みません。",
    "explanation": "do の仲間と not、その後の動詞の原形が否定のまとまりを作ります。"
  },
  {
    "id": "GDT-1-8",
    "stage": 1,
    "topic": "g_questions",
    "type": "trace",
    "prompt": "What time does the shop close?",
    "instruction": "「何時に」を尋ねる疑問詞のまとまりをなぞろう。",
    "tokens": [
      "What",
      "time",
      "does",
      "the",
      "shop",
      "close?"
    ],
    "targetIndices": [
      0,
      1
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1
    ],
    "translation": "その店は何時に閉まりますか。",
    "explanation": "What time の2語で時刻を尋ねます。"
  },
  {
    "id": "GDT-2-5",
    "stage": 2,
    "topic": "g_future_forms",
    "type": "trace",
    "prompt": "We are going to visit the zoo tomorrow.",
    "instruction": "これからする予定を表す be going to とその後の動詞をなぞろう。",
    "tokens": [
      "We",
      "are",
      "going",
      "to",
      "visit",
      "the",
      "zoo",
      "tomorrow."
    ],
    "targetIndices": [
      1,
      2,
      3,
      4
    ],
    "modifiedIndices": [],
    "answer": [
      1,
      2,
      3,
      4
    ],
    "translation": "明日動物園を訪れる予定です。",
    "explanation": "be going to の後に動詞の原形を置いて予定を表します。"
  },
  {
    "id": "GDT-2-6",
    "stage": 2,
    "topic": "g_modal_basic",
    "type": "trace",
    "prompt": "This robot can carry heavy boxes.",
    "instruction": "「〜できる」を表す助動詞と動詞をなぞろう。",
    "tokens": [
      "This",
      "robot",
      "can",
      "carry",
      "heavy",
      "boxes."
    ],
    "targetIndices": [
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3
    ],
    "translation": "このロボットは重い箱を運べます。",
    "explanation": "can は能力を表し、その後に動詞の原形を置きます。"
  },
  {
    "id": "GDT-2-7",
    "stage": 2,
    "topic": "g_comparison_equal",
    "type": "trace",
    "prompt": "The blue rope is as long as the red one.",
    "instruction": "「同じくらい〜」を表す2つの as と間の形容詞をなぞろう。",
    "tokens": [
      "The",
      "blue",
      "rope",
      "is",
      "as",
      "long",
      "as",
      "the",
      "red",
      "one."
    ],
    "targetIndices": [
      4,
      5,
      6
    ],
    "modifiedIndices": [],
    "answer": [
      4,
      5,
      6
    ],
    "translation": "青いロープは赤いものと同じくらい長いです。",
    "explanation": "as＋形容詞の原級＋as で同程度の比較を表します。比較する相手は含めません。"
  },
  {
    "id": "GDT-2-8",
    "stage": 2,
    "topic": "g_conjunction_sub",
    "type": "trace",
    "prompt": "I closed the window because the room was cold .",
    "instruction": "「なぜ？」に答える because から始まる部分をなぞろう。",
    "tokens": [
      "I",
      "closed",
      "the",
      "window",
      "because",
      "the",
      "room",
      "was",
      "cold",
      "."
    ],
    "targetIndices": [
      4,
      5,
      6,
      7,
      8
    ],
    "modifiedIndices": [],
    "answer": [
      4,
      5,
      6,
      7,
      8
    ],
    "translation": "部屋が寒かったので窓を閉めました。",
    "explanation": "because が理由を示し、その後の主語と動詞も理由の内容に含まれます。"
  },
  {
    "id": "GDT-3-5",
    "stage": 3,
    "topic": "g_present_perfect",
    "type": "trace",
    "prompt": "I have visited that island twice.",
    "instruction": "今までの経験を表す have と過去分詞をなぞろう。",
    "tokens": [
      "I",
      "have",
      "visited",
      "that",
      "island",
      "twice."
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
    "translation": "その島を2回訪れたことがあります。",
    "explanation": "have＋過去分詞で今までの経験を表します。回数や時を示す語は選びません。"
  },
  {
    "id": "GDT-3-6",
    "stage": 3,
    "topic": "verb_passive",
    "type": "trace",
    "prompt": "The gate was locked at six.",
    "instruction": "「〜された」を表す be動詞と過去分詞をなぞろう。",
    "tokens": [
      "The",
      "gate",
      "was",
      "locked",
      "at",
      "six."
    ],
    "targetIndices": [
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3
    ],
    "translation": "門は6時に施錠されました。",
    "explanation": "主語は動作をする側ではなく受ける側なので be＋過去分詞を使います。"
  },
  {
    "id": "GDT-3-7",
    "stage": 3,
    "topic": "g_relative_object",
    "type": "trace",
    "prompt": "The scarf my aunt knitted is warm.",
    "instruction": "光っている物を「誰がどうしたものか」と説明する部分全体をなぞろう。",
    "tokens": [
      "The",
      "scarf",
      "my",
      "aunt",
      "knitted",
      "is",
      "warm."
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
    "translation": "おばが編んだマフラーは暖かいです。",
    "explanation": "目的格の関係代名詞が省略されていても、その後の主語と動詞を含む節が名詞を説明します。"
  },
  {
    "id": "GDT-3-8",
    "stage": 3,
    "topic": "g_wh_inf",
    "type": "trace",
    "prompt": "I know where to park the car .",
    "instruction": "「どこで〜すればよいか」のまとまりをなぞろう。",
    "tokens": [
      "I",
      "know",
      "where",
      "to",
      "park",
      "the",
      "car",
      "."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5,
      6
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3,
      4,
      5,
      6
    ],
    "translation": "どこに車を止めればよいか知っています。",
    "explanation": "疑問詞 where と to不定詞がまとまりになり、know の内容を表します。"
  },
  {
    "id": "GDT-4-5",
    "stage": 4,
    "topic": "g_relative_nonrestrictive",
    "type": "trace",
    "prompt": "My uncle, who lives in Sendai, visits us every summer.",
    "instruction": "光っている名詞に追加情報を伝える、コンマの後のまとまりをなぞろう。",
    "tokens": [
      "My",
      "uncle,",
      "who",
      "lives",
      "in",
      "Sendai,",
      "visits",
      "us",
      "every",
      "summer."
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
    "translation": "おじは仙台に住んでいて、毎夏私たちを訪ねます。",
    "explanation": "コンマで区切られた関係詞節は、すでに話題になっている人について補足情報を伝えます。"
  },
  {
    "id": "GDT-4-6",
    "stage": 4,
    "topic": "g_past_future_perfect",
    "type": "trace",
    "prompt": "The guests had left before I arrived.",
    "instruction": "ある過去の出来事より前に完了した動作を表す had と過去分詞をなぞろう。",
    "tokens": [
      "The",
      "guests",
      "had",
      "left",
      "before",
      "I",
      "arrived."
    ],
    "targetIndices": [
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3
    ],
    "translation": "私が到着する前に客たちは帰っていました。",
    "explanation": "過去の到着よりさらに前に起きたことを had＋過去分詞で表します。"
  },
  {
    "id": "GDT-4-7",
    "stage": 4,
    "topic": "obj_svoo",
    "type": "trace",
    "prompt": "Lena sent her cousin a postcard.",
    "instruction": "「誰に」に当たる受け取る相手をなぞろう。",
    "tokens": [
      "Lena",
      "sent",
      "her",
      "cousin",
      "a",
      "postcard."
    ],
    "targetIndices": [
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3
    ],
    "translation": "レナはいとこに絵はがきを送りました。",
    "explanation": "動詞の後に受け取る相手と物が並ぶ第4文型です。受け取る相手だけを選びます。"
  },
  {
    "id": "GDT-4-8",
    "stage": 4,
    "topic": "g_svoc_inf",
    "type": "trace",
    "prompt": "The coach asked us to stay calm .",
    "instruction": "光っている人が「何をするように」言われたかを表す to からのまとまりをなぞろう。",
    "tokens": [
      "The",
      "coach",
      "asked",
      "us",
      "to",
      "stay",
      "calm",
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
    "translation": "コーチは私たちに落ち着いているよう頼みました。",
    "explanation": "ask や tell の後の人と to不定詞を組み合わせると、依頼や指示の内容を表せます。"
  },
  {
    "id": "GDT-5-5",
    "stage": 5,
    "topic": "g_relative_possessive",
    "type": "trace",
    "prompt": "The artist whose studio is nearby paints landscapes.",
    "instruction": "光っている人の持ち物や家族について説明する whose からのまとまりをなぞろう。",
    "tokens": [
      "The",
      "artist",
      "whose",
      "studio",
      "is",
      "nearby",
      "paints",
      "landscapes."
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
    "translation": "アトリエが近くにある画家は風景画を描きます。",
    "explanation": "whose は直前の名詞との所有・関係を示し、その後の名詞と動詞までが説明の範囲です。"
  },
  {
    "id": "GDT-5-6",
    "stage": 5,
    "topic": "g_comparison_advanced",
    "type": "trace",
    "prompt": "This garden is twice as wide as ours.",
    "instruction": "「〜の2倍の大きさ」を表す倍数と as から2つ目の as までなぞろう。",
    "tokens": [
      "This",
      "garden",
      "is",
      "twice",
      "as",
      "wide",
      "as",
      "ours."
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
    "translation": "この庭は私たちの庭の2倍の幅です。",
    "explanation": "倍数＋as＋原級＋as で比を表します。比較対象は含めません。"
  },
  {
    "id": "GDT-5-7",
    "stage": 5,
    "topic": "g_gerund_advanced",
    "type": "trace",
    "prompt": "He admitted having copied the answer .",
    "instruction": "光っている動詞に続く「以前に〜したこと」を表す having からのまとまりをなぞろう。",
    "tokens": [
      "He",
      "admitted",
      "having",
      "copied",
      "the",
      "answer",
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
    "translation": "彼は答えを写したことを認めました。",
    "explanation": "having＋過去分詞は主節の動詞より前の行為を表す完了動名詞です。"
  },
  {
    "id": "GDT-5-8",
    "stage": 5,
    "topic": "g_subjunctive_past",
    "type": "trace",
    "prompt": "If I knew the password, I could open the file.",
    "instruction": "現実とは違う「もし今〜なら」の条件全体を if からなぞろう。",
    "tokens": [
      "If",
      "I",
      "knew",
      "the",
      "password,",
      "I",
      "could",
      "open",
      "the",
      "file."
    ],
    "targetIndices": [
      0,
      1,
      2,
      3,
      4
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "translation": "パスワードを知っていればファイルを開けるのに。",
    "explanation": "現在の事実と異なる仮定を if＋過去形で表します。"
  },
  {
    "id": "GDT-6-5",
    "stage": 6,
    "topic": "g_emphasis_inversion",
    "type": "trace",
    "prompt": "It was last Monday that we met her.",
    "instruction": "「〜こそ」と特に強調されている時の表現だけをなぞろう。",
    "tokens": [
      "It",
      "was",
      "last",
      "Monday",
      "that",
      "we",
      "met",
      "her."
    ],
    "targetIndices": [
      2,
      3
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3
    ],
    "translation": "私たちが彼女に会ったのは先週の月曜日でした。",
    "explanation": "It was A that ... の A に置かれた部分が強調されています。"
  },
  {
    "id": "GDT-6-6",
    "stage": 6,
    "topic": "g_apposition",
    "type": "trace",
    "prompt": "The hope that peace would return united the community.",
    "instruction": "光っている名詞が「具体的にどんな内容か」を説明する that のまとまりをなぞろう。",
    "tokens": [
      "The",
      "hope",
      "that",
      "peace",
      "would",
      "return",
      "united",
      "the",
      "community."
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
    "translation": "平和が戻るという希望が地域を団結させました。",
    "explanation": "同格の that は名詞の具体的な内容を表し、後ろに文として必要な主語と動詞がそろいます。"
  },
  {
    "id": "GDT-6-7",
    "stage": 6,
    "topic": "g_wish_asif",
    "type": "trace",
    "prompt": "I wish I had brought my camera .",
    "instruction": "過去のことへの「〜していればよかった」という願いの内容をなぞろう。",
    "tokens": [
      "I",
      "wish",
      "I",
      "had",
      "brought",
      "my",
      "camera",
      "."
    ],
    "targetIndices": [
      2,
      3,
      4,
      5,
      6
    ],
    "modifiedIndices": [],
    "answer": [
      2,
      3,
      4,
      5,
      6
    ],
    "translation": "カメラを持ってきていればよかった。",
    "explanation": "wish の後の過去完了は、実現しなかった過去のことへの後悔を表します。"
  },
  {
    "id": "GDT-6-8",
    "stage": 6,
    "topic": "g_relative_compound",
    "type": "trace",
    "prompt": "Wherever you go, keep your ticket with you.",
    "instruction": "「どこへ行っても」に当たる条件全体をなぞろう。",
    "tokens": [
      "Wherever",
      "you",
      "go,",
      "keep",
      "your",
      "ticket",
      "with",
      "you."
    ],
    "targetIndices": [
      0,
      1,
      2
    ],
    "modifiedIndices": [],
    "answer": [
      0,
      1,
      2
    ],
    "translation": "どこへ行っても切符を持っていてください。",
    "explanation": "wherever は場所について例外のない条件を表します。"
  },
  {
    "id": "GDT-7-5",
    "stage": 7,
    "topic": "g_participial_clause",
    "type": "trace",
    "prompt": "The rain having stopped, we continued our hike.",
    "instruction": "主な出来事とは別の主語を持つ、文頭の分詞構文全体をなぞろう。",
    "tokens": [
      "The",
      "rain",
      "having",
      "stopped,",
      "we",
      "continued",
      "our",
      "hike."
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
    "translation": "雨がやんだのでハイキングを続けました。",
    "explanation": "独立分詞構文は主節とは異なる主語を持ち、having＋過去分詞は先に終わった出来事を表します。"
  },
  {
    "id": "GDT-7-6",
    "stage": 7,
    "topic": "g_conjunction_advanced",
    "type": "trace",
    "prompt": "You may borrow the bike as long as you return it tonight .",
    "instruction": "「〜という条件で」を表す as long as から始まる部分をなぞろう。",
    "tokens": [
      "You",
      "may",
      "borrow",
      "the",
      "bike",
      "as",
      "long",
      "as",
      "you",
      "return",
      "it",
      "tonight",
      "."
    ],
    "targetIndices": [
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "modifiedIndices": [],
    "answer": [
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "translation": "今夜返すなら自転車を借りてよいです。",
    "explanation": "as long as は条件を示す接続表現で、後の節までが条件の内容です。"
  },
  {
    "id": "GDT-7-7",
    "stage": 7,
    "topic": "obj_it",
    "type": "trace",
    "prompt": "They found it difficult to reach an agreement .",
    "instruction": "光っている it に対応する「何を難しいと感じたか」の内容をなぞろう。",
    "tokens": [
      "They",
      "found",
      "it",
      "difficult",
      "to",
      "reach",
      "an",
      "agreement",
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
    "translation": "彼らは合意に達するのが難しいと感じました。",
    "explanation": "形式目的語 it が先に置かれ、本当の内容は後ろの不定詞句です。"
  },
  {
    "id": "GDT-7-8",
    "stage": 7,
    "topic": "g_seem",
    "type": "trace",
    "prompt": "The children seem to be enjoying the trip .",
    "instruction": "光っている動詞に続く「今〜しているようだ」の内容をなぞろう。",
    "tokens": [
      "The",
      "children",
      "seem",
      "to",
      "be",
      "enjoying",
      "the",
      "trip",
      "."
    ],
    "targetIndices": [
      3,
      4,
      5,
      6,
      7
    ],
    "modifiedIndices": [
      2
    ],
    "answer": [
      3,
      4,
      5,
      6,
      7
    ],
    "translation": "子どもたちは旅行を楽しんでいるようです。",
    "explanation": "seem＋to be＋ing形で、今進行しているように見える動作を表します。"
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
      "explanation": "The windows は複数なので、今の状態を表す be動詞 are を使います。open は窓の状態を表す語です。",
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
  },
  {
    "topic": "g_present_simple",
    "problem": {
      "id": "newtrace-g_present_simple-b-215",
      "tokens": [
        "Sam",
        "waters",
        "the",
        "plants",
        "every",
        "evening."
      ],
      "targetIndices": [
        1
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "毎日の習慣を表す中心の動詞をなぞろう。",
      "plainInstruction": "毎日の習慣を表す中心の動詞をなぞろう。",
      "translation": "サムは毎晩植物に水をやります。",
      "explanation": "毎日の習慣を現在形で表します。主語が三人称単数（Nora や Sam のような、話し手・聞き手以外の一人）のとき、動詞に s を付けます。",
      "level": 1,
      "grammarPoints": [
        "g_present_simple"
      ]
    }
  },
  {
    "topic": "g_past_simple",
    "problem": {
      "id": "newtrace-g_past_simple-b-216",
      "tokens": [
        "They",
        "chose",
        "a",
        "new",
        "song",
        "last",
        "week."
      ],
      "targetIndices": [
        1
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "過去に起きた動作を表す動詞をなぞろう。",
      "plainInstruction": "過去に起きた動作を表す動詞をなぞろう。",
      "translation": "彼らは先週新しい曲を選びました。",
      "explanation": "過去の時を示す語があり、動詞も過去形です。",
      "level": 1,
      "grammarPoints": [
        "g_past_simple"
      ]
    }
  },
  {
    "topic": "g_negative",
    "problem": {
      "id": "newtrace-g_negative-b-217",
      "tokens": [
        "Tom",
        "did",
        "not",
        "open",
        "the",
        "box."
      ],
      "targetIndices": [
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜しない」を表す do の仲間から動詞までなぞろう。",
      "plainInstruction": "「〜しない」を表す do の仲間から動詞までなぞろう。",
      "translation": "トムは箱を開けませんでした。",
      "explanation": "do の仲間と not、その後の動詞の原形が否定のまとまりを作ります。",
      "level": 1,
      "grammarPoints": [
        "g_negative"
      ]
    }
  },
  {
    "topic": "g_questions",
    "problem": {
      "id": "newtrace-g_questions-b-218",
      "tokens": [
        "What",
        "time",
        "did",
        "you",
        "leave",
        "home?"
      ],
      "targetIndices": [
        0,
        1
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「何時に」を尋ねる疑問詞のまとまりをなぞろう。",
      "plainInstruction": "「何時に」を尋ねる疑問詞のまとまりをなぞろう。",
      "translation": "何時に家を出ましたか。",
      "explanation": "What time の2語で時刻を尋ねます。",
      "level": 1,
      "grammarPoints": [
        "g_questions"
      ]
    }
  },
  {
    "topic": "g_future_forms",
    "problem": {
      "id": "newtrace-g_future_forms-b-225",
      "tokens": [
        "She",
        "is",
        "going",
        "to",
        "bake",
        "bread",
        "this",
        "weekend."
      ],
      "targetIndices": [
        1,
        2,
        3,
        4
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "これからする予定を表す be going to とその後の動詞をなぞろう。",
      "plainInstruction": "これからする予定を表す be going to とその後の動詞をなぞろう。",
      "translation": "彼女は今週末パンを焼く予定です。",
      "explanation": "be going to の後に動詞の原形を置いて予定を表します。",
      "level": 1,
      "grammarPoints": [
        "g_future_forms"
      ]
    }
  },
  {
    "topic": "g_modal_basic",
    "problem": {
      "id": "newtrace-g_modal_basic-b-226",
      "tokens": [
        "My",
        "cousin",
        "can",
        "repair",
        "computers."
      ],
      "targetIndices": [
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜できる」を表す助動詞と動詞をなぞろう。",
      "plainInstruction": "「〜できる」を表す助動詞と動詞をなぞろう。",
      "translation": "私のいとこはコンピューターを修理できます。",
      "explanation": "can は能力を表し、その後に動詞の原形を置きます。",
      "level": 1,
      "grammarPoints": [
        "g_modal_basic"
      ]
    }
  },
  {
    "topic": "g_comparison_equal",
    "problem": {
      "id": "newtrace-g_comparison_equal-b-227",
      "tokens": [
        "This",
        "tower",
        "is",
        "as",
        "tall",
        "as",
        "that",
        "building."
      ],
      "targetIndices": [
        3,
        4,
        5
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「同じくらい〜」を表す2つの as と間の形容詞をなぞろう。",
      "plainInstruction": "「同じくらい〜」を表す2つの as と間の形容詞をなぞろう。",
      "translation": "この塔はあの建物と同じくらい高いです。",
      "explanation": "as＋形容詞の原級＋as で同程度の比較を表します。比較する相手は含めません。",
      "level": 1,
      "grammarPoints": [
        "g_comparison_equal"
      ]
    }
  },
  {
    "topic": "g_conjunction_sub",
    "problem": {
      "id": "newtrace-g_conjunction_sub-b-228",
      "tokens": [
        "We",
        "stayed",
        "inside",
        "because",
        "it",
        "was",
        "raining",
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
      "hint": "「なぜ？」に答える because から始まる部分をなぞろう。",
      "plainInstruction": "「なぜ？」に答える because から始まる部分をなぞろう。",
      "translation": "雨が降っていたので屋内にいました。",
      "explanation": "because が理由を示し、その後の主語と動詞も理由の内容に含まれます。",
      "level": 1,
      "grammarPoints": [
        "g_conjunction_sub"
      ]
    }
  },
  {
    "topic": "g_present_perfect",
    "problem": {
      "id": "newtrace-g_present_perfect-b-235",
      "tokens": [
        "We",
        "have",
        "tried",
        "this",
        "game",
        "before."
      ],
      "targetIndices": [
        1,
        2
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "今までの経験を表す have と過去分詞をなぞろう。",
      "plainInstruction": "今までの経験を表す have と過去分詞をなぞろう。",
      "translation": "以前このゲームを試したことがあります。",
      "explanation": "have＋過去分詞で今までの経験を表します。回数や時を示す語は選びません。",
      "level": 1,
      "grammarPoints": [
        "g_present_perfect"
      ]
    }
  },
  {
    "topic": "verb_passive",
    "problem": {
      "id": "newtrace-verb_passive-b-236",
      "tokens": [
        "The",
        "room",
        "was",
        "decorated",
        "for",
        "the",
        "party."
      ],
      "targetIndices": [
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜された」を表す be動詞と過去分詞をなぞろう。",
      "plainInstruction": "「〜された」を表す be動詞と過去分詞をなぞろう。",
      "translation": "部屋はパーティーのために飾られました。",
      "explanation": "主語は動作をする側ではなく受ける側なので be＋過去分詞を使います。",
      "level": 1,
      "grammarPoints": [
        "verb_passive"
      ]
    }
  },
  {
    "topic": "g_relative_object",
    "problem": {
      "id": "newtrace-g_relative_object-b-237",
      "tokens": [
        "The",
        "bread",
        "my",
        "father",
        "baked",
        "smells",
        "wonderful."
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
      "hint": "光っている物を「誰がどうしたものか」と説明する部分全体をなぞろう。",
      "plainInstruction": "光っている物を「誰がどうしたものか」と説明する部分全体をなぞろう。",
      "translation": "父が焼いたパンはいい匂いがします。",
      "explanation": "目的格の関係代名詞が省略されていても、その後の主語と動詞を含む節が名詞を説明します。",
      "level": 1,
      "grammarPoints": [
        "g_relative_object"
      ]
    }
  },
  {
    "topic": "g_wh_inf",
    "problem": {
      "id": "newtrace-g_wh_inf-b-238",
      "tokens": [
        "She",
        "knows",
        "where",
        "to",
        "buy",
        "fresh",
        "bread",
        "."
      ],
      "targetIndices": [
        2,
        3,
        4,
        5,
        6
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「どこで〜すればよいか」のまとまりをなぞろう。",
      "plainInstruction": "「どこで〜すればよいか」のまとまりをなぞろう。",
      "translation": "どこで焼きたてのパンを買えばよいか知っています。",
      "explanation": "疑問詞 where と to不定詞がまとまりになり、know の内容を表します。",
      "level": 1,
      "grammarPoints": [
        "g_wh_inf"
      ]
    }
  },
  {
    "topic": "g_relative_nonrestrictive",
    "problem": {
      "id": "newtrace-g_relative_nonrestrictive-i-245",
      "tokens": [
        "Our",
        "guide,",
        "who",
        "speaks",
        "three",
        "languages,",
        "helped",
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
      "hint": "光っている名詞に追加情報を伝える、コンマの後のまとまりをなぞろう。",
      "plainInstruction": "光っている名詞に追加情報を伝える、コンマの後のまとまりをなぞろう。",
      "translation": "ガイドは3言語を話し、私たちを助けてくれました。",
      "explanation": "コンマで区切られた関係詞節は、すでに話題になっている人について補足情報を伝えます。",
      "level": 2,
      "grammarPoints": [
        "g_relative_nonrestrictive"
      ]
    }
  },
  {
    "topic": "g_past_future_perfect",
    "problem": {
      "id": "newtrace-g_past_future_perfect-i-246",
      "tokens": [
        "The",
        "show",
        "had",
        "ended",
        "before",
        "we",
        "reached",
        "the",
        "hall."
      ],
      "targetIndices": [
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "ある過去の出来事より前に完了した動作を表す had と過去分詞をなぞろう。",
      "plainInstruction": "ある過去の出来事より前に完了した動作を表す had と過去分詞をなぞろう。",
      "translation": "私たちがホールに着く前に公演は終わっていました。",
      "explanation": "過去の到着よりさらに前に起きたことを had＋過去分詞で表します。",
      "level": 2,
      "grammarPoints": [
        "g_past_future_perfect"
      ]
    }
  },
  {
    "topic": "obj_svoo",
    "problem": {
      "id": "newtrace-obj_svoo-i-247",
      "tokens": [
        "Owen",
        "showed",
        "his",
        "neighbor",
        "a",
        "photograph."
      ],
      "targetIndices": [
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「誰に」に当たる受け取る相手をなぞろう。",
      "plainInstruction": "「誰に」に当たる受け取る相手をなぞろう。",
      "translation": "オーウェンは近所の人に写真を見せました。",
      "explanation": "動詞の後に受け取る相手と物が並ぶ第4文型です。受け取る相手だけを選びます。",
      "level": 2,
      "grammarPoints": [
        "obj_svoo"
      ]
    }
  },
  {
    "topic": "g_svoc_inf",
    "problem": {
      "id": "newtrace-g_svoc_inf-i-248",
      "tokens": [
        "The",
        "nurse",
        "told",
        "me",
        "to",
        "sit",
        "here",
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
      "hint": "光っている人が「何をするように」言われたかを表す to からのまとまりをなぞろう。",
      "plainInstruction": "光っている人が「何をするように」言われたかを表す to からのまとまりをなぞろう。",
      "translation": "看護師は私にここに座るよう言いました。",
      "explanation": "ask や tell の後の人と to不定詞を組み合わせると、依頼や指示の内容を表せます。",
      "level": 2,
      "grammarPoints": [
        "g_svoc_inf"
      ]
    }
  },
  {
    "topic": "g_relative_possessive",
    "problem": {
      "id": "newtrace-g_relative_possessive-i-255",
      "tokens": [
        "The",
        "student",
        "whose",
        "sister",
        "lives",
        "abroad",
        "studies",
        "French."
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
      "hint": "光っている人の持ち物や家族について説明する whose からのまとまりをなぞろう。",
      "plainInstruction": "光っている人の持ち物や家族について説明する whose からのまとまりをなぞろう。",
      "translation": "姉妹が海外に住む生徒はフランス語を学びます。",
      "explanation": "whose は直前の名詞との所有・関係を示し、その後の名詞と動詞までが説明の範囲です。",
      "level": 2,
      "grammarPoints": [
        "g_relative_possessive"
      ]
    }
  },
  {
    "topic": "g_comparison_advanced",
    "problem": {
      "id": "newtrace-g_comparison_advanced-i-256",
      "tokens": [
        "The",
        "new",
        "screen",
        "is",
        "twice",
        "as",
        "large",
        "as",
        "the",
        "old",
        "one."
      ],
      "targetIndices": [
        4,
        5,
        6,
        7
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜の2倍の大きさ」を表す倍数と as から2つ目の as までなぞろう。",
      "plainInstruction": "「〜の2倍の大きさ」を表す倍数と as から2つ目の as までなぞろう。",
      "translation": "新しい画面は古いものの2倍の大きさです。",
      "explanation": "倍数＋as＋原級＋as で比を表します。比較対象は含めません。",
      "level": 2,
      "grammarPoints": [
        "g_comparison_advanced"
      ]
    }
  },
  {
    "topic": "g_gerund_advanced",
    "problem": {
      "id": "newtrace-g_gerund_advanced-i-257",
      "tokens": [
        "She",
        "denied",
        "having",
        "taken",
        "the",
        "key",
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
      "hint": "光っている動詞に続く「以前に〜したこと」を表す having からのまとまりをなぞろう。",
      "plainInstruction": "光っている動詞に続く「以前に〜したこと」を表す having からのまとまりをなぞろう。",
      "translation": "彼女は鍵を取ったことを否定しました。",
      "explanation": "having＋過去分詞は主節の動詞より前の行為を表す完了動名詞です。",
      "level": 2,
      "grammarPoints": [
        "g_gerund_advanced"
      ]
    }
  },
  {
    "topic": "g_subjunctive_past",
    "problem": {
      "id": "newtrace-g_subjunctive_past-i-258",
      "tokens": [
        "If",
        "we",
        "lived",
        "closer,",
        "we",
        "could",
        "meet",
        "more",
        "often."
      ],
      "targetIndices": [
        0,
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "現実とは違う「もし今〜なら」の条件全体を if からなぞろう。",
      "plainInstruction": "現実とは違う「もし今〜なら」の条件全体を if からなぞろう。",
      "translation": "もっと近くに住んでいれば頻繁に会えるのに。",
      "explanation": "現在の事実と異なる仮定を if＋過去形で表します。",
      "level": 2,
      "grammarPoints": [
        "g_subjunctive_past"
      ]
    }
  },
  {
    "topic": "g_emphasis_inversion",
    "problem": {
      "id": "newtrace-g_emphasis_inversion-a-265",
      "tokens": [
        "It",
        "was",
        "at",
        "noon",
        "that",
        "the",
        "lights",
        "went",
        "out."
      ],
      "targetIndices": [
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜こそ」と特に強調されている時の表現だけをなぞろう。",
      "plainInstruction": "「〜こそ」と特に強調されている時の表現だけをなぞろう。",
      "translation": "明かりが消えたのは正午でした。",
      "explanation": "It was A that ... の A に置かれた部分が強調されています。",
      "level": 3,
      "grammarPoints": [
        "g_emphasis_inversion"
      ]
    }
  },
  {
    "topic": "g_apposition",
    "problem": {
      "id": "newtrace-g_apposition-a-266",
      "tokens": [
        "The",
        "belief",
        "that",
        "practice",
        "matters",
        "motivated",
        "the",
        "team."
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
      "hint": "光っている名詞が「具体的にどんな内容か」を説明する that のまとまりをなぞろう。",
      "plainInstruction": "光っている名詞が「具体的にどんな内容か」を説明する that のまとまりをなぞろう。",
      "translation": "練習が大切だという信念がチームを励ましました。",
      "explanation": "同格の that は名詞の具体的な内容を表し、後ろに文として必要な主語と動詞がそろいます。",
      "level": 3,
      "grammarPoints": [
        "g_apposition"
      ]
    }
  },
  {
    "topic": "g_wish_asif",
    "problem": {
      "id": "newtrace-g_wish_asif-a-267",
      "tokens": [
        "She",
        "wishes",
        "she",
        "had",
        "saved",
        "the",
        "receipt",
        "."
      ],
      "targetIndices": [
        2,
        3,
        4,
        5,
        6
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "過去のことへの「〜していればよかった」という願いの内容をなぞろう。",
      "plainInstruction": "過去のことへの「〜していればよかった」という願いの内容をなぞろう。",
      "translation": "彼女はレシートを取っておけばよかったと思っています。",
      "explanation": "wish の後の過去完了は、実現しなかった過去のことへの後悔を表します。",
      "level": 3,
      "grammarPoints": [
        "g_wish_asif"
      ]
    }
  },
  {
    "topic": "g_relative_compound",
    "problem": {
      "id": "newtrace-g_relative_compound-a-268",
      "tokens": [
        "Wherever",
        "we",
        "travel,",
        "we",
        "try",
        "local",
        "food."
      ],
      "targetIndices": [
        0,
        1,
        2
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「どこへ行っても」に当たる条件全体をなぞろう。",
      "plainInstruction": "「どこへ行っても」に当たる条件全体をなぞろう。",
      "translation": "どこへ旅行しても地元の料理を試します。",
      "explanation": "wherever は場所について例外のない条件を表します。",
      "level": 3,
      "grammarPoints": [
        "g_relative_compound"
      ]
    }
  },
  {
    "topic": "g_participial_clause",
    "problem": {
      "id": "newtrace-g_participial_clause-a-275",
      "tokens": [
        "The",
        "meeting",
        "having",
        "ended,",
        "we",
        "returned",
        "to",
        "our",
        "desks."
      ],
      "targetIndices": [
        0,
        1,
        2,
        3
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "主な出来事とは別の主語を持つ、文頭の分詞構文全体をなぞろう。",
      "plainInstruction": "主な出来事とは別の主語を持つ、文頭の分詞構文全体をなぞろう。",
      "translation": "会議が終わったので席に戻りました。",
      "explanation": "独立分詞構文は主節とは異なる主語を持ち、having＋過去分詞は先に終わった出来事を表します。",
      "level": 3,
      "grammarPoints": [
        "g_participial_clause"
      ]
    }
  },
  {
    "topic": "g_conjunction_advanced",
    "problem": {
      "id": "newtrace-g_conjunction_advanced-a-276",
      "tokens": [
        "You",
        "can",
        "join",
        "us",
        "as",
        "long",
        "as",
        "you",
        "arrive",
        "on",
        "time",
        "."
      ],
      "targetIndices": [
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ],
      "modifiedIndices": [],
      "targetRole": "TRACE",
      "hint": "「〜という条件で」を表す as long as から始まる部分をなぞろう。",
      "plainInstruction": "「〜という条件で」を表す as long as から始まる部分をなぞろう。",
      "translation": "時間通りに来るなら参加できます。",
      "explanation": "as long as は条件を示す接続表現で、後の節までが条件の内容です。",
      "level": 3,
      "grammarPoints": [
        "g_conjunction_advanced"
      ]
    }
  },
  {
    "topic": "obj_it",
    "problem": {
      "id": "newtrace-obj_it-a-277",
      "tokens": [
        "We",
        "found",
        "it",
        "difficult",
        "to",
        "compare",
        "the",
        "results",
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
      "hint": "光っている it に対応する「何を難しいと感じたか」の内容をなぞろう。",
      "plainInstruction": "光っている it に対応する「何を難しいと感じたか」の内容をなぞろう。",
      "translation": "結果を比較するのが難しいと感じました。",
      "explanation": "形式目的語 it が先に置かれ、本当の内容は後ろの不定詞句です。",
      "level": 3,
      "grammarPoints": [
        "obj_it"
      ]
    }
  },
  {
    "topic": "g_seem",
    "problem": {
      "id": "newtrace-g_seem-a-278",
      "tokens": [
        "The",
        "team",
        "seems",
        "to",
        "be",
        "making",
        "progress",
        "."
      ],
      "targetIndices": [
        3,
        4,
        5,
        6
      ],
      "modifiedIndices": [
        2
      ],
      "targetRole": "TRACE",
      "hint": "光っている動詞に続く「今〜しているようだ」の内容をなぞろう。",
      "plainInstruction": "光っている動詞に続く「今〜しているようだ」の内容をなぞろう。",
      "translation": "チームは進歩しているようです。",
      "explanation": "seem＋to be＋ing形で、今進行しているように見える動作を表します。",
      "level": 3,
      "grammarPoints": [
        "g_seem"
      ]
    }
  }
];
