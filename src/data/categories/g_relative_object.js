export const g_relative_objectCategory = {
  categoryId: "g_relative_object",
  title: "関係代名詞・目的格",
  description: "関係代名詞・目的格の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_relative_object-b-1",
      tokens: [
        "The",
        "cake",
        "which",
        "she",
        "baked",
        "was",
        "delicious."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (関係代名詞・目的格)",
      hint: "「関係代名詞・目的格」に当たる部分をなぞってください。",
      translation: "彼女が焼いたケーキはおいしかった。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_object",
        "関係詞",
        "関係代名詞",
        "目的格",
        "省略",
        "whom",
        "which",
        "that",
        "relative pronoun"
      ],
      level: 1,
      explanation: "対象：which she baked — 関係代名詞・目的格"
    },
    {
      id: "g_relative_object-b-2",
      tokens: [
        "I",
        "met",
        "the",
        "person",
        "whom",
        "you",
        "recommended."
      ],
      targetIndices: [
        4,
        5,
        6
      ],
      targetRole: "M (関係代名詞・目的格)",
      hint: "「関係代名詞・目的格」に当たる部分をなぞってください。",
      translation: "あなたが推薦した人に会った。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_object",
        "関係詞",
        "関係代名詞",
        "目的格",
        "省略",
        "whom",
        "which",
        "that",
        "relative pronoun"
      ],
      level: 1,
      explanation: "対象：whom you recommended. — 関係代名詞・目的格"
    },
    {
      id: "g_relative_object-b-3",
      tokens: [
        "The",
        "film",
        "we",
        "watched",
        "last",
        "night",
        "was",
        "funny."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "M (関係代名詞・目的格)",
      hint: "「関係代名詞・目的格」に当たる部分をなぞってください。",
      translation: "昨夜見た映画は面白かった。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_object",
        "関係詞",
        "関係代名詞",
        "目的格",
        "省略",
        "whom",
        "which",
        "that",
        "relative pronoun"
      ],
      level: 1,
      explanation: "対象：we watched last night — 関係代名詞・目的格"
    }
  ]
};
