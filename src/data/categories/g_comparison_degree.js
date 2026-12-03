export const g_comparison_degreeCategory = {
  categoryId: "g_comparison_degree",
  title: "比較級・最上級",
  description: "比較級・最上級の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_comparison_degree-b-1",
      tokens: [
        "My",
        "new",
        "bike",
        "is",
        "lighter",
        "than",
        "the",
        "old",
        "one."
      ],
      targetIndices: [
        4,
        5
      ],
      targetRole: "比較級・最上級",
      hint: "「比較級・最上級」に当たる部分をなぞってください。",
      translation: "新しい自転車は古いものより軽い。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_degree",
        "比較級",
        "最上級",
        "比較",
        "than",
        "the most",
        "better",
        "comparative",
        "superlative"
      ],
      level: 1,
      explanation: "対象：lighter than — 比較級・最上級"
    },
    {
      id: "g_comparison_degree-b-2",
      tokens: [
        "This",
        "is",
        "the",
        "busiest",
        "station",
        "in",
        "the",
        "city."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "比較級・最上級",
      hint: "「比較級・最上級」に当たる部分をなぞってください。",
      translation: "ここは市内で最も混む駅だ。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_degree",
        "比較級",
        "最上級",
        "比較",
        "than",
        "the most",
        "better",
        "comparative",
        "superlative"
      ],
      level: 1,
      explanation: "対象：the busiest — 比較級・最上級"
    },
    {
      id: "g_comparison_degree-b-3",
      tokens: [
        "She",
        "speaks",
        "English",
        "more",
        "fluently",
        "than",
        "I",
        "do."
      ],
      targetIndices: [
        3,
        4,
        5
      ],
      targetRole: "比較級・最上級",
      hint: "「比較級・最上級」に当たる部分をなぞってください。",
      translation: "彼女は私より流暢に英語を話す。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_degree",
        "比較級",
        "最上級",
        "比較",
        "than",
        "the most",
        "better",
        "comparative",
        "superlative"
      ],
      level: 1,
      explanation: "対象：more fluently than — 比較級・最上級"
    }
  ]
};
