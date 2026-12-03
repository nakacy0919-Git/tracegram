export const g_reflexiveCategory = {
  categoryId: "g_reflexive",
  title: "再帰代名詞・代用表現",
  description: "再帰代名詞・代用表現の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_reflexive-i-1",
      tokens: [
        "I",
        "introduced",
        "myself",
        "to",
        "the",
        "group."
      ],
      targetIndices: [
        2
      ],
      targetRole: "再帰代名詞・代用表現",
      hint: "「再帰代名詞・代用表現」に当たる部分をなぞってください。",
      translation: "私はグループに自己紹介した。",
      modifiedIndices: [],
      grammarPoints: [
        "reflexive",
        "再帰代名詞",
        "代名詞",
        "one",
        "ones",
        "another",
        "other",
        "reflexive pronoun"
      ],
      level: 2,
      explanation: "対象：myself — 再帰代名詞・代用表現"
    },
    {
      id: "g_reflexive-a-2",
      tokens: [
        "This",
        "pen",
        "is",
        "broken;",
        "I",
        "need",
        "another",
        "one."
      ],
      targetIndices: [
        6,
        7
      ],
      targetRole: "再帰代名詞・代用表現",
      hint: "「再帰代名詞・代用表現」に当たる部分をなぞってください。",
      translation: "このペンは壊れているので別のものが必要だ。",
      modifiedIndices: [],
      grammarPoints: [
        "reflexive",
        "再帰代名詞",
        "代名詞",
        "one",
        "ones",
        "another",
        "other",
        "reflexive pronoun"
      ],
      level: 3,
      explanation: "対象：another one. — 再帰代名詞・代用表現"
    },
    {
      id: "g_reflexive-a-3",
      tokens: [
        "The",
        "two",
        "sisters",
        "help",
        "each",
        "other."
      ],
      targetIndices: [
        4,
        5
      ],
      targetRole: "再帰代名詞・代用表現",
      hint: "「再帰代名詞・代用表現」に当たる部分をなぞってください。",
      translation: "姉妹は互いに助け合う。",
      modifiedIndices: [],
      grammarPoints: [
        "reflexive",
        "再帰代名詞",
        "代名詞",
        "one",
        "ones",
        "another",
        "other",
        "reflexive pronoun"
      ],
      level: 3,
      explanation: "対象：each other. — 再帰代名詞・代用表現"
    }
  ]
};
