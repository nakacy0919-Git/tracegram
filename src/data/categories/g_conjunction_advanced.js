export const g_conjunction_advancedCategory = {
  categoryId: "g_conjunction_advanced",
  title: "接続詞の発展",
  description: "接続詞の発展の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_conjunction_advanced-i-1",
      tokens: [
        "You",
        "can",
        "join",
        "us",
        "as",
        "long",
        "as",
        "you",
        "arrive",
        "early."
      ],
      targetIndices: [
        4,
        5,
        6,
        7,
        8,
        9
      ],
      targetRole: "M (接続詞の発展)",
      hint: "「接続詞の発展」に当たる部分をなぞってください。",
      translation: "早く到着するなら参加できる。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_advanced",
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
      ],
      level: 2,
      explanation: "対象：as long as you arrive early. — 接続詞の発展"
    },
    {
      id: "g_conjunction_advanced-a-2",
      tokens: [
        "I",
        "spoke",
        "slowly",
        "so",
        "that",
        "everyone",
        "could",
        "understand."
      ],
      targetIndices: [
        3,
        4,
        5,
        6,
        7
      ],
      targetRole: "M (接続詞の発展)",
      hint: "「接続詞の発展」に当たる部分をなぞってください。",
      translation: "皆が理解できるようゆっくり話した。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_advanced",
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
      ],
      level: 3,
      explanation: "対象：so that everyone could understand. — 接続詞の発展"
    },
    {
      id: "g_conjunction_advanced-a-3",
      tokens: [
        "Even",
        "if",
        "it",
        "rains,",
        "the",
        "event",
        "will",
        "go",
        "ahead."
      ],
      targetIndices: [
        0,
        1,
        2,
        3
      ],
      targetRole: "M (接続詞の発展)",
      hint: "「接続詞の発展」に当たる部分をなぞってください。",
      translation: "雨でも行事は行われる。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_advanced",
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
      ],
      level: 3,
      explanation: "対象：Even if it rains, — 接続詞の発展"
    }
  ]
};
