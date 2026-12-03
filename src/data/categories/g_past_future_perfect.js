export const g_past_future_perfectCategory = {
  categoryId: "g_past_future_perfect",
  title: "過去完了・未来完了",
  description: "過去完了・未来完了の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_past_future_perfect-i-1",
      tokens: [
        "The",
        "show",
        "had",
        "ended",
        "before",
        "we",
        "arrived."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "V (過去完了・未来完了)",
      hint: "過去完了を作る had と過去分詞をなぞってください。",
      translation: "私たちが着く前に公演は終わっていた。",
      modifiedIndices: [],
      grammarPoints: [
        "past_future_perfect",
        "過去完了",
        "未来完了",
        "大過去",
        "had pp",
        "will have pp",
        "past perfect",
        "future perfect"
      ],
      level: 2,
      explanation: "対象：had ended — 過去完了・未来完了"
    },
    {
      id: "g_past_future_perfect-a-2",
      tokens: [
        "By",
        "next",
        "June,",
        "I",
        "will",
        "have",
        "completed",
        "the",
        "course."
      ],
      targetIndices: [
        4,
        5,
        6
      ],
      targetRole: "V (過去完了・未来完了)",
      hint: "未来完了を作る will have と過去分詞をなぞってください。",
      translation: "来年6月までにその講座を終えているだろう。",
      modifiedIndices: [],
      grammarPoints: [
        "past_future_perfect",
        "過去完了",
        "未来完了",
        "大過去",
        "had pp",
        "will have pp",
        "past perfect",
        "future perfect"
      ],
      level: 3,
      explanation: "対象：will have completed — 過去完了・未来完了"
    },
    {
      id: "g_past_future_perfect-a-3",
      tokens: [
        "She",
        "had",
        "never",
        "seen",
        "snow",
        "before",
        "that",
        "trip."
      ],
      targetIndices: [
        1,
        3
      ],
      targetRole: "V (過去完了・未来完了)",
      hint: "過去完了の had と過去分詞をなぞってください。副詞は含めません。",
      translation: "その旅行まで彼女は雪を見たことがなかった。",
      modifiedIndices: [],
      grammarPoints: [
        "past_future_perfect",
        "過去完了",
        "未来完了",
        "大過去",
        "had pp",
        "will have pp",
        "past perfect",
        "future perfect"
      ],
      level: 3,
      explanation: "対象：had ... seen — 過去完了・未来完了"
    }
  ]
};
