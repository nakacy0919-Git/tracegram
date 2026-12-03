export const g_negativeCategory = {
  categoryId: "g_negative",
  title: "否定文",
  description: "否定文の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_negative-b-1",
      tokens: [
        "Mika",
        "does",
        "not",
        "drink",
        "coffee."
      ],
      targetIndices: [
        1,
        2,
        3
      ],
      targetRole: "V (否定文)",
      hint: "「否定文」に当たる部分をなぞってください。",
      translation: "ミカはコーヒーを飲まない。",
      modifiedIndices: [],
      grammarPoints: [
        "negative",
        "否定文",
        "not",
        "don't",
        "doesn't",
        "didn't",
        "negative"
      ],
      level: 1,
      explanation: "対象：does not drink — 否定文"
    },
    {
      id: "g_negative-b-2",
      tokens: [
        "We",
        "did",
        "not",
        "hear",
        "the",
        "bell."
      ],
      targetIndices: [
        1,
        2,
        3
      ],
      targetRole: "V (否定文)",
      hint: "「否定文」に当たる部分をなぞってください。",
      translation: "私たちはベルを聞かなかった。",
      modifiedIndices: [],
      grammarPoints: [
        "negative",
        "否定文",
        "not",
        "don't",
        "doesn't",
        "didn't",
        "negative"
      ],
      level: 1,
      explanation: "対象：did not hear — 否定文"
    },
    {
      id: "g_negative-b-3",
      tokens: [
        "The",
        "door",
        "is",
        "not",
        "open."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "V (否定文)",
      hint: "「否定文」に当たる部分をなぞってください。",
      translation: "ドアは開いていない。",
      modifiedIndices: [],
      grammarPoints: [
        "negative",
        "否定文",
        "not",
        "don't",
        "doesn't",
        "didn't",
        "negative"
      ],
      level: 1,
      explanation: "対象：is not — 否定文"
    }
  ]
};
