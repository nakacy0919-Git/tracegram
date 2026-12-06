import {unitNumber,unitQuery} from './unitNumbers.mjs';
export const GRAMMAR_TOPICS = {
  "basic_find_verb": {
    "title": "動詞の発見",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "動詞",
      "述語動詞",
      "V",
      "verb"
    ]
  },
  "basic_remove_m": {
    "title": "修飾語の除外",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "修飾語",
      "M",
      "前置詞句",
      "文の骨格"
    ]
  },
  "basic_5patterns": {
    "title": "5文型",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "5文型",
      "五文型",
      "文型",
      "SV",
      "SVC",
      "SVO",
      "SVOO",
      "SVOC",
      "S V O C M"
    ]
  },
  "subj_prep": {
    "title": "前置詞句を含む主語",
    "strand": "特殊構文",
    "stage": "中高共通",
    "aliases": [
      "主語",
      "前置詞句",
      "名詞句",
      "長い主語"
    ]
  },
  "subj_verbal": {
    "title": "準動詞の主語",
    "strand": "準動詞",
    "stage": "中高共通",
    "aliases": [
      "主語",
      "不定詞",
      "動名詞",
      "名詞的用法"
    ]
  },
  "subj_clause": {
    "title": "名詞節の主語",
    "strand": "接続詞・節",
    "stage": "中高共通",
    "aliases": [
      "主語",
      "名詞節",
      "that節",
      "what節"
    ]
  },
  "subj_it": {
    "title": "形式主語",
    "strand": "特殊構文",
    "stage": "中高共通",
    "aliases": [
      "形式主語",
      "真主語",
      "it"
    ]
  },
  "subj_inversion": {
    "title": "倒置・無生物主語",
    "strand": "特殊構文",
    "stage": "中高共通",
    "aliases": [
      "倒置",
      "無生物主語",
      "there構文"
    ]
  },
  "verb_transitive": {
    "title": "自動詞と他動詞",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "自動詞",
      "他動詞",
      "intransitive",
      "transitive"
    ]
  },
  "verb_tense": {
    "title": "動詞の時制",
    "strand": "助動詞・態",
    "stage": "中高共通",
    "aliases": [
      "時制",
      "完了",
      "進行形",
      "助動詞"
    ]
  },
  "verb_passive": {
    "title": "受動態",
    "strand": "助動詞・態",
    "stage": "中高共通",
    "aliases": [
      "受動態",
      "受け身",
      "受身",
      "passive"
    ]
  },
  "verb_phrasal": {
    "title": "群動詞",
    "strand": "助動詞・態",
    "stage": "中高共通",
    "aliases": [
      "群動詞",
      "句動詞",
      "助動詞",
      "phrasal verb"
    ]
  },
  "obj_svoo": {
    "title": "第4文型",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "第4文型",
      "SVOO",
      "間接目的語",
      "直接目的語",
      "授与動詞"
    ]
  },
  "obj_verbal": {
    "title": "準動詞の目的語",
    "strand": "準動詞",
    "stage": "中高共通",
    "aliases": [
      "目的語",
      "不定詞",
      "動名詞"
    ]
  },
  "obj_clause": {
    "title": "名詞節の目的語",
    "strand": "接続詞・節",
    "stage": "中高共通",
    "aliases": [
      "目的語",
      "名詞節",
      "that節",
      "疑問詞節",
      "間接疑問文"
    ]
  },
  "obj_it": {
    "title": "形式目的語",
    "strand": "特殊構文",
    "stage": "中高共通",
    "aliases": [
      "形式目的語",
      "真目的語",
      "it"
    ]
  },
  "comp_svc": {
    "title": "第2文型",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "第2文型",
      "SVC",
      "補語",
      "連結動詞"
    ]
  },
  "comp_svoc": {
    "title": "第5文型",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "第5文型",
      "SVOC",
      "目的格補語"
    ]
  },
  "comp_causative": {
    "title": "知覚・使役動詞",
    "strand": "動詞・文型",
    "stage": "中高共通",
    "aliases": [
      "知覚動詞",
      "使役動詞",
      "原形不定詞",
      "補語"
    ]
  },
  "comp_clause": {
    "title": "補語の節・句",
    "strand": "接続詞・節",
    "stage": "中高共通",
    "aliases": [
      "補語",
      "that節",
      "名詞節",
      "to不定詞"
    ]
  },
  "mod_adj": {
    "title": "分詞の形容詞用法",
    "strand": "分詞・関係詞",
    "stage": "中高共通",
    "aliases": [
      "分詞",
      "現在分詞",
      "過去分詞",
      "形容詞用法",
      "名詞修飾"
    ]
  },
  "mod_adv": {
    "title": "副詞句・副詞節",
    "strand": "分詞・関係詞",
    "stage": "中高共通",
    "aliases": [
      "副詞句",
      "副詞節",
      "前置詞句",
      "修飾語"
    ]
  },
  "mod_participle": {
    "title": "分詞構文",
    "strand": "分詞・関係詞",
    "stage": "中高共通",
    "aliases": [
      "分詞構文",
      "現在分詞",
      "過去分詞"
    ]
  },
  "mod_adj_extended": {
    "title": "形容詞句・後置修飾",
    "strand": "分詞・関係詞",
    "stage": "中高共通",
    "aliases": [
      "形容詞句",
      "関係詞",
      "後置修飾",
      "分詞"
    ]
  },
  "relative_clause": {
    "title": "関係詞節",
    "strand": "分詞・関係詞",
    "stage": "中高共通",
    "aliases": [
      "関係詞",
      "関係代名詞",
      "関係副詞",
      "関係詞節",
      "relative clause"
    ]
  },
  "g_be_verb": {
    "title": "be動詞",
    "strand": "基本文",
    "stage": "中学",
    "aliases": [
      "be動詞",
      "be verb",
      "am",
      "is",
      "are",
      "was",
      "were"
    ]
  },
  "g_present_simple": {
    "title": "一般動詞・現在形",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "一般動詞",
      "現在形",
      "三単現",
      "三人称単数",
      "習慣",
      "simple present",
      "present tense"
    ]
  },
  "g_past_simple": {
    "title": "一般動詞・過去形",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "過去形",
      "規則動詞",
      "不規則動詞",
      "simple past",
      "past tense"
    ]
  },
  "g_future_forms": {
    "title": "未来表現",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "未来形",
      "未来表現",
      "will",
      "be going to",
      "future"
    ]
  },
  "g_present_progressive": {
    "title": "現在進行形",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "現在進行形",
      "進行形",
      "present progressive",
      "present continuous"
    ]
  },
  "g_past_progressive": {
    "title": "過去進行形",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "過去進行形",
      "進行形",
      "past progressive",
      "past continuous"
    ]
  },
  "g_present_perfect": {
    "title": "現在完了形",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "現在完了",
      "完了形",
      "経験",
      "継続",
      "完了結果",
      "have pp",
      "present perfect"
    ]
  },
  "g_perfect_progressive": {
    "title": "現在完了進行形",
    "strand": "時制・相",
    "stage": "中学",
    "aliases": [
      "現在完了進行形",
      "完了進行形",
      "have been ing",
      "present perfect continuous"
    ]
  },
  "g_past_future_perfect": {
    "title": "過去完了・未来完了",
    "strand": "時制・相",
    "stage": "高校",
    "aliases": [
      "過去完了",
      "未来完了",
      "大過去",
      "had pp",
      "will have pp",
      "past perfect",
      "future perfect"
    ]
  },
  "g_modal_basic": {
    "title": "助動詞の基本",
    "strand": "助動詞・態",
    "stage": "中学",
    "aliases": [
      "助動詞",
      "can",
      "could",
      "may",
      "must",
      "should",
      "have to",
      "modal verb"
    ]
  },
  "g_modal_perfect": {
    "title": "助動詞＋完了形",
    "strand": "助動詞・態",
    "stage": "高校",
    "aliases": [
      "助動詞完了形",
      "must have",
      "should have",
      "cannot have",
      "may have",
      "modal perfect",
      "過去の推量"
    ]
  },
  "g_passive_advanced": {
    "title": "受動態の発展",
    "strand": "助動詞・態",
    "stage": "高校",
    "aliases": [
      "受け身",
      "受動態",
      "助動詞受動態",
      "完了受動態",
      "進行受動態",
      "passive voice"
    ]
  },
  "g_intransitive": {
    "title": "自動詞",
    "strand": "動詞・文型",
    "stage": "中学",
    "aliases": [
      "自動詞",
      "第1文型",
      "SV",
      "intransitive verb"
    ]
  },
  "g_transitive": {
    "title": "他動詞",
    "strand": "動詞・文型",
    "stage": "中学",
    "aliases": [
      "他動詞",
      "第3文型",
      "SVO",
      "transitive verb"
    ]
  },
  "g_negative": {
    "title": "否定文",
    "strand": "基本文",
    "stage": "中学",
    "aliases": [
      "否定文",
      "not",
      "don't",
      "doesn't",
      "didn't",
      "negative"
    ]
  },
  "g_questions": {
    "title": "疑問文・疑問詞",
    "strand": "基本文",
    "stage": "中学",
    "aliases": [
      "疑問文",
      "疑問詞",
      "wh疑問文",
      "yes no",
      "who",
      "what",
      "when",
      "where",
      "why",
      "how",
      "which",
      "whose",
      "question"
    ]
  },
  "g_imperative": {
    "title": "命令文・感嘆文",
    "strand": "基本文",
    "stage": "中学",
    "aliases": [
      "命令文",
      "感嘆文",
      "let's",
      "imperative",
      "exclamation",
      "what a",
      "how"
    ]
  },
  "g_pronouns": {
    "title": "代名詞・所有格",
    "strand": "名詞・品詞",
    "stage": "中学",
    "aliases": [
      "代名詞",
      "人称代名詞",
      "所有格",
      "目的格",
      "所有代名詞",
      "指示代名詞",
      "数量代名詞",
      "pronoun"
    ]
  },
  "g_reflexive": {
    "title": "再帰代名詞・代用表現",
    "strand": "名詞・品詞",
    "stage": "高校",
    "aliases": [
      "再帰代名詞",
      "代名詞",
      "one",
      "ones",
      "another",
      "other",
      "reflexive pronoun"
    ]
  },
  "g_articles_nouns": {
    "title": "冠詞・名詞・数量",
    "strand": "名詞・品詞",
    "stage": "中学",
    "aliases": [
      "冠詞",
      "可算名詞",
      "不可算名詞",
      "複数形",
      "数量詞",
      "article",
      "noun",
      "quantifier",
      "a an the",
      "much",
      "many"
    ]
  },
  "g_prepositions": {
    "title": "前置詞句",
    "strand": "名詞・品詞",
    "stage": "中学",
    "aliases": [
      "前置詞",
      "前置詞句",
      "場所",
      "時",
      "方向",
      "preposition",
      "prepositional phrase"
    ]
  },
  "g_adjectives_adverbs": {
    "title": "形容詞・副詞",
    "strand": "名詞・品詞",
    "stage": "中学",
    "aliases": [
      "形容詞",
      "副詞",
      "頻度副詞",
      "程度副詞",
      "adjective",
      "adverb"
    ]
  },
  "g_comparison_equal": {
    "title": "比較・原級",
    "strand": "比較",
    "stage": "中学",
    "aliases": [
      "比較",
      "原級",
      "as as",
      "同等比較",
      "equal comparison"
    ]
  },
  "g_comparison_degree": {
    "title": "比較級・最上級",
    "strand": "比較",
    "stage": "中学",
    "aliases": [
      "比較級",
      "最上級",
      "比較",
      "than",
      "the most",
      "better",
      "comparative",
      "superlative"
    ]
  },
  "g_comparison_advanced": {
    "title": "比較の発展",
    "strand": "比較",
    "stage": "高校",
    "aliases": [
      "比較構文",
      "the more",
      "the 比較級",
      "倍数表現",
      "no more than",
      "比較",
      "倍数"
    ]
  },
  "g_inf_noun": {
    "title": "不定詞・名詞的用法",
    "strand": "準動詞",
    "stage": "中学",
    "aliases": [
      "不定詞",
      "to不定詞",
      "名詞的用法",
      "infinitive",
      "noun use"
    ]
  },
  "g_inf_adj": {
    "title": "不定詞・形容詞的用法",
    "strand": "準動詞",
    "stage": "中学",
    "aliases": [
      "不定詞",
      "形容詞的用法",
      "to不定詞",
      "後置修飾",
      "名詞修飾",
      "adjectival infinitive"
    ]
  },
  "g_inf_adv": {
    "title": "不定詞・副詞的用法",
    "strand": "準動詞",
    "stage": "中学",
    "aliases": [
      "不定詞",
      "副詞的用法",
      "to不定詞",
      "目的",
      "理由",
      "adverbial infinitive"
    ]
  },
  "g_inf_advanced": {
    "title": "不定詞の発展",
    "strand": "準動詞",
    "stage": "高校",
    "aliases": [
      "不定詞",
      "完了不定詞",
      "受動不定詞",
      "意味上の主語",
      "too to",
      "enough to",
      "形式主語",
      "infinitive"
    ]
  },
  "g_wh_inf": {
    "title": "疑問詞＋to不定詞",
    "strand": "準動詞",
    "stage": "中学",
    "aliases": [
      "疑問詞to不定詞",
      "how to",
      "what to",
      "where to",
      "wh infinitive"
    ]
  },
  "g_gerund": {
    "title": "動名詞",
    "strand": "準動詞",
    "stage": "中学",
    "aliases": [
      "動名詞",
      "gerund",
      "ing",
      "動名詞目的語",
      "動名詞主語"
    ]
  },
  "g_gerund_advanced": {
    "title": "動名詞の発展",
    "strand": "準動詞",
    "stage": "高校",
    "aliases": [
      "動名詞",
      "意味上の主語",
      "完了動名詞",
      "受動動名詞",
      "gerund",
      "being",
      "having"
    ]
  },
  "g_present_part_modifier": {
    "title": "現在分詞の名詞修飾",
    "strand": "分詞・関係詞",
    "stage": "中学",
    "aliases": [
      "現在分詞",
      "現在分詞修飾",
      "現在分詞が名詞を修飾",
      "ing修飾",
      "分詞",
      "後置修飾",
      "present participle",
      "participial modifier",
      "現在分詞が修飾している",
      "現在分詞の形容詞的用法",
      "現在分詞の形容詞用法",
      "現在分詞による修飾",
      "現在分詞で名詞を修飾",
      "現在分詞 後置修飾"
    ]
  },
  "g_past_part_modifier": {
    "title": "過去分詞の名詞修飾",
    "strand": "分詞・関係詞",
    "stage": "中学",
    "aliases": [
      "過去分詞",
      "過去分詞修飾",
      "過去分詞が名詞を修飾",
      "分詞",
      "後置修飾",
      "past participle",
      "過去分詞が修飾している",
      "過去分詞の形容詞的用法",
      "過去分詞の形容詞用法",
      "過去分詞による修飾"
    ]
  },
  "g_relative_subject": {
    "title": "関係代名詞・主格",
    "strand": "分詞・関係詞",
    "stage": "中学",
    "aliases": [
      "関係詞",
      "関係代名詞",
      "主格",
      "who",
      "which",
      "that",
      "relative pronoun"
    ]
  },
  "g_relative_object": {
    "title": "関係代名詞・目的格",
    "strand": "分詞・関係詞",
    "stage": "中学",
    "aliases": [
      "関係詞",
      "関係代名詞",
      "目的格",
      "省略",
      "whom",
      "which",
      "that",
      "relative pronoun"
    ]
  },
  "g_relative_possessive": {
    "title": "関係代名詞・所有格",
    "strand": "分詞・関係詞",
    "stage": "高校",
    "aliases": [
      "関係詞",
      "関係代名詞",
      "所有格",
      "whose",
      "relative pronoun"
    ]
  },
  "g_relative_adverb": {
    "title": "関係副詞",
    "strand": "分詞・関係詞",
    "stage": "高校",
    "aliases": [
      "関係詞",
      "関係副詞",
      "where",
      "when",
      "why",
      "how",
      "relative adverb"
    ]
  },
  "g_relative_what": {
    "title": "関係代名詞 what",
    "strand": "分詞・関係詞",
    "stage": "高校",
    "aliases": [
      "関係詞",
      "関係代名詞what",
      "先行詞を含む",
      "what節",
      "free relative"
    ]
  },
  "g_relative_nonrestrictive": {
    "title": "関係詞・非制限用法",
    "strand": "分詞・関係詞",
    "stage": "高校",
    "aliases": [
      "関係詞",
      "関係代名詞",
      "関係副詞",
      "非制限用法",
      "継続用法",
      "nonrestrictive",
      "non-defining"
    ]
  },
  "g_relative_compound": {
    "title": "複合関係詞",
    "strand": "分詞・関係詞",
    "stage": "高校",
    "aliases": [
      "複合関係詞",
      "複合関係代名詞",
      "複合関係副詞",
      "whoever",
      "whatever",
      "whenever",
      "wherever",
      "however"
    ]
  },
  "g_participial_clause": {
    "title": "分詞構文の発展",
    "strand": "分詞・関係詞",
    "stage": "高校",
    "aliases": [
      "分詞構文",
      "完了分詞構文",
      "独立分詞構文",
      "受動分詞構文",
      "participial construction"
    ]
  },
  "g_conjunction_coord": {
    "title": "等位接続詞・重文",
    "strand": "接続詞・節",
    "stage": "中学",
    "aliases": [
      "接続詞",
      "等位接続詞",
      "重文",
      "and",
      "but",
      "or",
      "so",
      "coordinating conjunction"
    ]
  },
  "g_conjunction_sub": {
    "title": "従属接続詞・副詞節",
    "strand": "接続詞・節",
    "stage": "中学",
    "aliases": [
      "接続詞",
      "従属接続詞",
      "複文",
      "副詞節",
      "because",
      "when",
      "if",
      "although",
      "while",
      "subordinating conjunction"
    ]
  },
  "g_noun_clause": {
    "title": "名詞節・間接疑問文",
    "strand": "接続詞・節",
    "stage": "中学",
    "aliases": [
      "名詞節",
      "間接疑問文",
      "that節",
      "if節",
      "whether節",
      "疑問詞節",
      "indirect question",
      "noun clause"
    ]
  },
  "g_conjunction_advanced": {
    "title": "接続詞の発展",
    "strand": "接続詞・節",
    "stage": "高校",
    "aliases": [
      "接続詞",
      "譲歩",
      "条件",
      "目的",
      "結果",
      "as long as",
      "unless",
      "so that",
      "even if",
      "in case"
    ]
  },
  "g_subjunctive_past": {
    "title": "仮定法過去",
    "strand": "仮定法",
    "stage": "中学",
    "aliases": [
      "仮定法",
      "仮定法過去",
      "if I were",
      "wish",
      "subjunctive",
      "second conditional"
    ]
  },
  "g_subjunctive_perfect": {
    "title": "仮定法過去完了・発展",
    "strand": "仮定法",
    "stage": "高校",
    "aliases": [
      "仮定法",
      "仮定法過去完了",
      "混合仮定法",
      "had pp",
      "would have",
      "third conditional",
      "without"
    ]
  },
  "g_wish_asif": {
    "title": "wish・as if の仮定法",
    "strand": "仮定法",
    "stage": "高校",
    "aliases": [
      "仮定法",
      "wish",
      "as if",
      "if only",
      "仮定法過去",
      "仮定法過去完了"
    ]
  },
  "g_emphasis_inversion": {
    "title": "強調・倒置",
    "strand": "特殊構文",
    "stage": "高校",
    "aliases": [
      "強調構文",
      "倒置",
      "否定語倒置",
      "強調のdo",
      "cleft",
      "inversion",
      "emphasis"
    ]
  },
  "g_reported_speech": {
    "title": "話法・時制の一致",
    "strand": "特殊構文",
    "stage": "高校",
    "aliases": [
      "話法",
      "直接話法",
      "間接話法",
      "時制の一致",
      "reported speech",
      "sequence of tenses"
    ]
  },
  "g_there_it": {
    "title": "There構文・形式主語",
    "strand": "特殊構文",
    "stage": "中学",
    "aliases": [
      "there is",
      "there are",
      "存在構文",
      "形式主語",
      "it構文",
      "真主語"
    ]
  },
  "g_svoc_inf": {
    "title": "SVOC・O＋to不定詞",
    "strand": "動詞・文型",
    "stage": "中学",
    "aliases": [
      "第5文型",
      "SVOC",
      "want O to",
      "tell O to",
      "ask O to",
      "目的格補語",
      "不定詞"
    ]
  },
  "g_perception_part": {
    "title": "知覚・使役と分詞",
    "strand": "動詞・文型",
    "stage": "高校",
    "aliases": [
      "知覚動詞",
      "使役動詞",
      "現在分詞",
      "過去分詞",
      "SVOC",
      "目的格補語",
      "have O pp",
      "see O ing"
    ]
  },
  "g_seem": {
    "title": "seem・appear の構文",
    "strand": "特殊構文",
    "stage": "高校",
    "aliases": [
      "seem",
      "appear",
      "不定詞",
      "It seems that",
      "形式主語",
      "様態"
    ]
  },
  "g_apposition": {
    "title": "同格のthat・同格",
    "strand": "接続詞・節",
    "stage": "高校",
    "aliases": [
      "同格",
      "同格のthat",
      "名詞節",
      "apposition",
      "appositive clause"
    ]
  },
  "g_tag_question": {
    "title": "付加疑問・否定疑問",
    "strand": "基本文",
    "stage": "高校",
    "aliases": [
      "付加疑問文",
      "否定疑問文",
      "tag question",
      "negative question"
    ]
  }
};
export const GRAMMAR_STRANDS = ['基本文','動詞・文型','時制・相','助動詞・態','名詞・品詞','比較','準動詞','分詞・関係詞','接続詞・節','仮定法','特殊構文'];
export const normalizeGrammar = s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[‐‑–—－]/g,'-').replace(/受け身|受身/g,'受動態').replace(/五文型/g,'5文型').replace(/第([一二三四五])文型/g,(_,n)=>'第'+('一二三四五'.indexOf(n)+1)+'文型').replace(/to\s+不定詞/g,'to不定詞').trim();
export function matchesGrammar(course,{query='',strand='',stage='',topic=''}={}){
 const t=GRAMMAR_TOPICS[course.categoryId];if(topic&&course.categoryId!==topic)return false;
 if(strand&&t?.strand!==strand)return false;
 if(stage&&t?.stage!==stage&&t?.stage!=='中高共通')return false;
 const q=normalizeGrammar(query);if(!q)return true;
 const num=unitQuery(query);if(num!==null)return unitNumber(course)===num;
 const searchable=normalizeGrammar([course.title,course.description,course.categoryId,t?.title,t?.strand,...(t?.aliases||[]),...(course.problems||[]).flatMap(p=>[p.targetRole,...(p.grammarPoints||[])])].join(' '));
 const terms=q.split(/[\s、・,]+/).filter(Boolean);
 return searchable.includes(q)||terms.every(word=>searchable.includes(word));
}
export function grammarRank(course,query){
 const t=GRAMMAR_TOPICS[course.categoryId],q=normalizeGrammar(query);if(!q)return 0;
 const title=normalizeGrammar(t?.title||course.title);if(title===q)return 100;
 if((t?.aliases||[]).some(a=>normalizeGrammar(a)===q))return course.categoryId.startsWith('g_')?90:65;
 if(title.includes(q))return 70;
 return course.categoryId.startsWith('g_')?30:10;
}
