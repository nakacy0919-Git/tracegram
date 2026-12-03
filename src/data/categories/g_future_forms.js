export const g_future_formsCategory = {
  categoryId: "g_future_forms",
  title: "未来表現",
  description: "未来表現の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_future_forms-b-1",
      tokens: [
        "We",
        "are",
        "going",
        "to",
        "visit",
        "Nara",
        "tomorrow."
      ],
      targetIndices: [
        1,
        2,
        3,
        4
      ],
      targetRole: "V (未来表現)",
      hint: "「未来表現」に当たる部分をなぞってください。",
      translation: "私たちは明日奈良を訪れる予定だ。",
      modifiedIndices: [],
      grammarPoints: [
        "future_forms",
        "未来形",
        "未来表現",
        "will",
        "be going to",
        "future"
      ],
      level: 1,
      explanation: "対象：are going to visit — 未来表現"
    },
    {
      id: "g_future_forms-b-2",
      tokens: [
        "The",
        "concert",
        "will",
        "begin",
        "at",
        "six."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "V (未来表現)",
      hint: "「未来表現」に当たる部分をなぞってください。",
      translation: "コンサートは6時に始まるだろう。",
      modifiedIndices: [],
      grammarPoints: [
        "future_forms",
        "未来形",
        "未来表現",
        "will",
        "be going to",
        "future"
      ],
      level: 1,
      explanation: "対象：will begin — 未来表現"
    },
    {
      id: "g_future_forms-b-3",
      tokens: [
        "She",
        "is",
        "going",
        "to",
        "study",
        "abroad",
        "next",
        "year."
      ],
      targetIndices: [
        1,
        2,
        3,
        4
      ],
      targetRole: "V (未来表現)",
      hint: "「未来表現」に当たる部分をなぞってください。",
      translation: "彼女は来年留学する予定だ。",
      modifiedIndices: [],
      grammarPoints: [
        "future_forms",
        "未来形",
        "未来表現",
        "will",
        "be going to",
        "future"
      ],
      level: 1,
      explanation: "対象：is going to study — 未来表現"
    }
  ]
};
