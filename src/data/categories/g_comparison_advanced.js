export const g_comparison_advancedCategory = {
  categoryId: "g_comparison_advanced",
  title: "比較の発展",
  description: "比較の発展の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_comparison_advanced-i-1",
      tokens: [
        "This",
        "hall",
        "is",
        "twice",
        "as",
        "large",
        "as",
        "ours."
      ],
      targetIndices: [
        3,
        4,
        5,
        6
      ],
      targetRole: "比較の発展",
      hint: "倍数を表す語と as ～ as の範囲（比較の相手を除く）をなぞってください。",
      translation: "このホールは私たちのものの2倍の大きさだ。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_advanced",
        "比較構文",
        "the more",
        "the 比較級",
        "倍数表現",
        "no more than",
        "比較",
        "倍数"
      ],
      level: 2,
      explanation: "対象：twice as large as — 比較の発展"
    },
    {
      id: "g_comparison_advanced-a-2",
      tokens: [
        "The",
        "sooner",
        "we",
        "leave,",
        "the",
        "better."
      ],
      targetIndices: [
        0,
        1,
        4,
        5
      ],
      targetRole: "比較の発展",
      hint: "2か所の the ＋ 比較級を両方なぞってください。",
      translation: "早く出発すればするほどよい。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_advanced",
        "比較構文",
        "the more",
        "the 比較級",
        "倍数表現",
        "no more than",
        "比較",
        "倍数"
      ],
      level: 3,
      explanation: "the + 比較級 を2つ使い、比例関係を示す。"
    },
    {
      id: "g_comparison_advanced-a-3",
      tokens: [
        "The",
        "trip",
        "took",
        "no",
        "more",
        "than",
        "two",
        "hours."
      ],
      targetIndices: [
        3,
        4,
        5
      ],
      targetRole: "比較の発展",
      hint: "「たった～」という意味を作る3語の比較表現をなぞってください。",
      translation: "旅行にはたった2時間しかかからなかった。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_advanced",
        "比較構文",
        "the more",
        "the 比較級",
        "倍数表現",
        "no more than",
        "比較",
        "倍数"
      ],
      level: 3,
      explanation: "対象：no more than — 比較の発展"
    }
  ]
};
