export const g_appositionCategory = {
  categoryId: "g_apposition",
  title: "同格のthat・同格",
  description: "同格のthat・同格の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_apposition-i-1",
      tokens: [
        "The",
        "idea",
        "that",
        "everyone",
        "should",
        "help",
        "is",
        "important."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "M (同格のthat・同格)",
      hint: "「同格のthat・同格」に当たる部分をなぞってください。",
      translation: "皆が協力すべきという考えは大切だ。",
      modifiedIndices: [],
      grammarPoints: [
        "apposition",
        "同格",
        "同格のthat",
        "名詞節",
        "apposition",
        "appositive clause"
      ],
      level: 2,
      explanation: "対象：that everyone should help — 同格のthat・同格"
    },
    {
      id: "g_apposition-a-2",
      tokens: [
        "We",
        "heard",
        "the",
        "rumor",
        "that",
        "the",
        "shop",
        "would",
        "close."
      ],
      targetIndices: [
        4,
        5,
        6,
        7,
        8
      ],
      targetRole: "M (同格のthat・同格)",
      hint: "「同格のthat・同格」に当たる部分をなぞってください。",
      translation: "店が閉まるといううわさを聞いた。",
      modifiedIndices: [],
      grammarPoints: [
        "apposition",
        "同格",
        "同格のthat",
        "名詞節",
        "apposition",
        "appositive clause"
      ],
      level: 3,
      explanation: "対象：that the shop would close. — 同格のthat・同格"
    },
    {
      id: "g_apposition-a-3",
      tokens: [
        "The",
        "fact",
        "that",
        "she",
        "survived",
        "gave",
        "us",
        "hope."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (同格のthat・同格)",
      hint: "「同格のthat・同格」に当たる部分をなぞってください。",
      translation: "彼女が生き延びたという事実が希望をくれた。",
      modifiedIndices: [],
      grammarPoints: [
        "apposition",
        "同格",
        "同格のthat",
        "名詞節",
        "apposition",
        "appositive clause"
      ],
      level: 3,
      explanation: "対象：that she survived — 同格のthat・同格"
    }
  ]
};
