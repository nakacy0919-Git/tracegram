export const g_conjunction_subCategory = {
  categoryId: "g_conjunction_sub",
  title: "従属接続詞・副詞節",
  description: "従属接続詞・副詞節の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_conjunction_sub-b-1",
      tokens: [
        "Call",
        "me",
        "when",
        "you",
        "arrive."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (従属接続詞・副詞節)",
      hint: "「従属接続詞・副詞節」に当たる部分をなぞってください。",
      translation: "着いたら電話して。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_sub",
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
      ],
      level: 1,
      explanation: "対象：when you arrive. — 従属接続詞・副詞節"
    },
    {
      id: "g_conjunction_sub-b-2",
      tokens: [
        "If",
        "it",
        "rains,",
        "we",
        "will",
        "stay",
        "inside."
      ],
      targetIndices: [
        0,
        1,
        2
      ],
      targetRole: "M (従属接続詞・副詞節)",
      hint: "「従属接続詞・副詞節」に当たる部分をなぞってください。",
      translation: "雨なら屋内にいる。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_sub",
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
      ],
      level: 1,
      explanation: "対象：If it rains, — 従属接続詞・副詞節"
    },
    {
      id: "g_conjunction_sub-b-3",
      tokens: [
        "Although",
        "she",
        "was",
        "tired,",
        "she",
        "kept",
        "working."
      ],
      targetIndices: [
        0,
        1,
        2,
        3
      ],
      targetRole: "M (従属接続詞・副詞節)",
      hint: "「従属接続詞・副詞節」に当たる部分をなぞってください。",
      translation: "疲れていたが彼女は働き続けた。",
      modifiedIndices: [],
      grammarPoints: [
        "conjunction_sub",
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
      ],
      level: 1,
      explanation: "対象：Although she was tired, — 従属接続詞・副詞節"
    }
  ]
};
