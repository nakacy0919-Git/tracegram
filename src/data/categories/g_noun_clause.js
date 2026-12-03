export const g_noun_clauseCategory = {
  categoryId: "g_noun_clause",
  title: "名詞節・間接疑問文",
  description: "名詞節・間接疑問文の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_noun_clause-b-1",
      tokens: [
        "She",
        "knows",
        "that",
        "the",
        "shop",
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
      targetRole: "O (名詞節・間接疑問文)",
      hint: "「名詞節・間接疑問文」に当たる部分をなぞってください。",
      translation: "彼女は店が閉まっていると知っている。",
      modifiedIndices: [],
      grammarPoints: [
        "noun_clause",
        "名詞節",
        "間接疑問文",
        "that節",
        "if節",
        "whether節",
        "疑問詞節",
        "indirect question",
        "noun clause"
      ],
      level: 1,
      explanation: "対象：that the shop is closed. — 名詞節・間接疑問文"
    },
    {
      id: "g_noun_clause-b-2",
      tokens: [
        "Tell",
        "me",
        "what",
        "you",
        "found."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "O (名詞節・間接疑問文)",
      hint: "「名詞節・間接疑問文」に当たる部分をなぞってください。",
      translation: "何を見つけたか教えて。",
      modifiedIndices: [],
      grammarPoints: [
        "noun_clause",
        "名詞節",
        "間接疑問文",
        "that節",
        "if節",
        "whether節",
        "疑問詞節",
        "indirect question",
        "noun clause"
      ],
      level: 1,
      explanation: "対象：what you found. — 名詞節・間接疑問文"
    },
    {
      id: "g_noun_clause-b-3",
      tokens: [
        "I",
        "wonder",
        "if",
        "the",
        "train",
        "is",
        "late."
      ],
      targetIndices: [
        2,
        3,
        4,
        5,
        6
      ],
      targetRole: "O (名詞節・間接疑問文)",
      hint: "「名詞節・間接疑問文」に当たる部分をなぞってください。",
      translation: "電車が遅れているのかと思う。",
      modifiedIndices: [],
      grammarPoints: [
        "noun_clause",
        "名詞節",
        "間接疑問文",
        "that節",
        "if節",
        "whether節",
        "疑問詞節",
        "indirect question",
        "noun clause"
      ],
      level: 1,
      explanation: "対象：if the train is late. — 名詞節・間接疑問文"
    }
  ]
};
