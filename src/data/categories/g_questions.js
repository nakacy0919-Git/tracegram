export const g_questionsCategory = {
  categoryId: "g_questions",
  title: "疑問文・疑問詞",
  description: "疑問文・疑問詞の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_questions-b-1",
      tokens: [
        "Where",
        "did",
        "you",
        "buy",
        "that",
        "bag?"
      ],
      targetIndices: [
        0
      ],
      targetRole: "疑問文・疑問詞",
      hint: "「疑問文・疑問詞」に当たる部分をなぞってください。",
      translation: "そのかばんをどこで買いましたか。",
      modifiedIndices: [],
      grammarPoints: [
        "questions",
        "疑問文",
        "疑問詞",
        "wh疑問文",
        "yes no",
        "選択疑問文",
        "who",
        "what",
        "when",
        "where",
        "why",
        "how",
        "which",
        "whose",
        "question"
      ],
      level: 1,
      explanation: "対象：Where — 疑問文・疑問詞"
    },
    {
      id: "g_questions-b-2",
      tokens: [
        "How",
        "many",
        "books",
        "did",
        "you",
        "borrow?"
      ],
      targetIndices: [
        0,
        1,
        2
      ],
      targetRole: "疑問文・疑問詞",
      hint: "「疑問文・疑問詞」に当たる部分をなぞってください。",
      translation: "何冊本を借りましたか。",
      modifiedIndices: [],
      grammarPoints: [
        "questions",
        "疑問文",
        "疑問詞",
        "wh疑問文",
        "yes no",
        "選択疑問文",
        "who",
        "what",
        "when",
        "where",
        "why",
        "how",
        "which",
        "whose",
        "question"
      ],
      level: 1,
      explanation: "対象：How many books — 疑問文・疑問詞"
    },
    {
      id: "g_questions-b-3",
      tokens: [
        "Does",
        "your",
        "brother",
        "play",
        "chess?"
      ],
      targetIndices: [
        0
      ],
      targetRole: "疑問文・疑問詞",
      hint: "「疑問文・疑問詞」に当たる部分をなぞってください。",
      translation: "あなたの兄はチェスをしますか。",
      modifiedIndices: [],
      grammarPoints: [
        "questions",
        "疑問文",
        "疑問詞",
        "wh疑問文",
        "yes no",
        "選択疑問文",
        "who",
        "what",
        "when",
        "where",
        "why",
        "how",
        "which",
        "whose",
        "question"
      ],
      level: 1,
      explanation: "対象：Does — 疑問文・疑問詞"
    }
  ]
};
