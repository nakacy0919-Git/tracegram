export const g_seemCategory = {
  categoryId: "g_seem",
  title: "seem・appear の構文",
  description: "seem・appear の構文の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_seem-i-1",
      tokens: [
        "He",
        "appears",
        "to",
        "know",
        "the",
        "answer."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "seem・appear の構文",
      hint: "「seem・appear の構文」に当たる部分をなぞってください。",
      translation: "彼は答えを知っているようだ。",
      modifiedIndices: [],
      grammarPoints: [
        "seem",
        "seem",
        "appear",
        "不定詞",
        "It seems that",
        "形式主語",
        "様態"
      ],
      level: 2,
      explanation: "対象：to know the answer. — seem・appear の構文"
    },
    {
      id: "g_seem-a-2",
      tokens: [
        "It",
        "seems",
        "that",
        "the",
        "store",
        "is",
        "closed."
      ],
      targetIndices: [
        2,
        3,
        4,
        5,
        6
      ],
      targetRole: "seem・appear の構文",
      hint: "「seem・appear の構文」に当たる部分をなぞってください。",
      translation: "店は閉まっているようだ。",
      modifiedIndices: [],
      grammarPoints: [
        "seem",
        "seem",
        "appear",
        "不定詞",
        "It seems that",
        "形式主語",
        "様態"
      ],
      level: 3,
      explanation: "対象：that the store is closed. — seem・appear の構文"
    },
    {
      id: "g_seem-a-3",
      tokens: [
        "They",
        "seem",
        "to",
        "have",
        "lost",
        "their",
        "way."
      ],
      targetIndices: [
        2,
        3,
        4,
        5,
        6
      ],
      targetRole: "seem・appear の構文",
      hint: "「seem・appear の構文」に当たる部分をなぞってください。",
      translation: "彼らは道に迷ったようだ。",
      modifiedIndices: [],
      grammarPoints: [
        "seem",
        "seem",
        "appear",
        "不定詞",
        "It seems that",
        "形式主語",
        "様態"
      ],
      level: 3,
      explanation: "対象：to have lost their way. — seem・appear の構文"
    }
  ]
};
