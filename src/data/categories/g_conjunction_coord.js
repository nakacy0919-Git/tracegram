export const g_conjunction_coordCategory = {
  categoryId: "g_conjunction_coord",
  title: "等位接続詞・重文",
  description: "等位接続詞・重文の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_conjunction_coord-b-1",
      tokens: [
        "I",
        "called",
        "her,",
        "but",
        "she",
        "was",
        "busy."
      ],
      targetIndices: [
        3
      ],
      targetRole: "等位接続詞・重文",
      hint: "「等位接続詞・重文」に当たる部分をなぞってください。",
      translation: "彼女に電話したが忙しかった。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_coord",
        "接続詞",
        "等位接続詞",
        "重文",
        "and",
        "but",
        "or",
        "so",
        "coordinating conjunction"
      ],
      level: 1,
      explanation: "対象：but — 等位接続詞・重文"
    },
    {
      id: "g_conjunction_coord-b-2",
      tokens: [
        "We",
        "can",
        "walk,",
        "or",
        "we",
        "can",
        "take",
        "a",
        "bus."
      ],
      targetIndices: [
        3
      ],
      targetRole: "等位接続詞・重文",
      hint: "「等位接続詞・重文」に当たる部分をなぞってください。",
      translation: "歩いてもバスに乗ってもよい。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_coord",
        "接続詞",
        "等位接続詞",
        "重文",
        "and",
        "but",
        "or",
        "so",
        "coordinating conjunction"
      ],
      level: 1,
      explanation: "対象：or — 等位接続詞・重文"
    },
    {
      id: "g_conjunction_coord-b-3",
      tokens: [
        "It",
        "was",
        "late,",
        "so",
        "we",
        "went",
        "home."
      ],
      targetIndices: [
        3
      ],
      targetRole: "等位接続詞・重文",
      hint: "「等位接続詞・重文」に当たる部分をなぞってください。",
      translation: "遅かったので帰宅した。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_coord",
        "接続詞",
        "等位接続詞",
        "重文",
        "and",
        "but",
        "or",
        "so",
        "coordinating conjunction"
      ],
      level: 1,
      explanation: "対象：so — 等位接続詞・重文"
    }
  ]
};
