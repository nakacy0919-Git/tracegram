export const g_inf_nounCategory = {
  categoryId: "g_inf_noun",
  title: "不定詞・名詞的用法",
  description: "不定詞・名詞的用法の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_inf_noun-b-1",
      tokens: [
        "He",
        "decided",
        "to",
        "join",
        "the",
        "club."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "O (不定詞・名詞的用法)",
      hint: "「不定詞・名詞的用法」に当たる部分をなぞってください。",
      translation: "彼は部に入ることを決めた。",
      modifiedIndices: [],
      grammarPoints: [
        "inf_noun",
        "不定詞",
        "to不定詞",
        "名詞的用法",
        "infinitive",
        "noun use"
      ],
      level: 1,
      explanation: "対象：to join the club. — 不定詞・名詞的用法"
    },
    {
      id: "g_inf_noun-b-2",
      tokens: [
        "We",
        "plan",
        "to",
        "build",
        "a",
        "small",
        "garden."
      ],
      targetIndices: [
        2,
        3,
        4,
        5,
        6
      ],
      targetRole: "O (不定詞・名詞的用法)",
      hint: "「不定詞・名詞的用法」に当たる部分をなぞってください。",
      translation: "私たちは小さな庭を作る計画だ。",
      modifiedIndices: [],
      grammarPoints: [
        "inf_noun",
        "不定詞",
        "to不定詞",
        "名詞的用法",
        "infinitive",
        "noun use"
      ],
      level: 1,
      explanation: "対象：to build a small garden. — 不定詞・名詞的用法"
    },
    {
      id: "g_inf_noun-b-3",
      tokens: [
        "She",
        "promised",
        "to",
        "return",
        "the",
        "book."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "O (不定詞・名詞的用法)",
      hint: "「不定詞・名詞的用法」に当たる部分をなぞってください。",
      translation: "彼女は本を返すと約束した。",
      modifiedIndices: [],
      grammarPoints: [
        "inf_noun",
        "不定詞",
        "to不定詞",
        "名詞的用法",
        "infinitive",
        "noun use"
      ],
      level: 1,
      explanation: "対象：to return the book. — 不定詞・名詞的用法"
    }
  ]
};
