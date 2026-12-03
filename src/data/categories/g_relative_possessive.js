export const g_relative_possessiveCategory = {
  categoryId: "g_relative_possessive",
  title: "関係代名詞・所有格",
  description: "関係代名詞・所有格の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_relative_possessive-i-1",
      tokens: [
        "The",
        "boy",
        "whose",
        "bike",
        "was",
        "stolen",
        "called",
        "the",
        "police."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "M (関係代名詞・所有格)",
      hint: "「関係代名詞・所有格」に当たる部分をなぞってください。",
      translation: "自転車を盗まれた少年は警察に電話した。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_possessive",
        "関係詞",
        "関係代名詞",
        "所有格",
        "whose",
        "relative pronoun"
      ],
      level: 2,
      explanation: "対象：whose bike was stolen — 関係代名詞・所有格"
    },
    {
      id: "g_relative_possessive-a-2",
      tokens: [
        "We",
        "visited",
        "a",
        "village",
        "whose",
        "streets",
        "were",
        "narrow."
      ],
      targetIndices: [
        4,
        5,
        6,
        7
      ],
      targetRole: "M (関係代名詞・所有格)",
      hint: "「関係代名詞・所有格」に当たる部分をなぞってください。",
      translation: "道の狭い村を訪れた。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_possessive",
        "関係詞",
        "関係代名詞",
        "所有格",
        "whose",
        "relative pronoun"
      ],
      level: 3,
      explanation: "対象：whose streets were narrow. — 関係代名詞・所有格"
    },
    {
      id: "g_relative_possessive-a-3",
      tokens: [
        "She",
        "knows",
        "a",
        "writer",
        "whose",
        "books",
        "sell",
        "well."
      ],
      targetIndices: [
        4,
        5,
        6,
        7
      ],
      targetRole: "M (関係代名詞・所有格)",
      hint: "「関係代名詞・所有格」に当たる部分をなぞってください。",
      translation: "彼女は本がよく売れる作家を知っている。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_possessive",
        "関係詞",
        "関係代名詞",
        "所有格",
        "whose",
        "relative pronoun"
      ],
      level: 3,
      explanation: "対象：whose books sell well. — 関係代名詞・所有格"
    }
  ]
};
