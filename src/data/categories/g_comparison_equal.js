export const g_comparison_equalCategory = {
  categoryId: "g_comparison_equal",
  title: "比較・原級",
  description: "比較・原級の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_comparison_equal-b-1",
      tokens: [
        "Rina",
        "runs",
        "as",
        "fast",
        "as",
        "her",
        "brother."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "比較・原級",
      hint: "「比較・原級」に当たる部分をなぞってください。",
      translation: "リナは兄と同じくらい速く走る。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_equal",
        "比較",
        "原級",
        "as as",
        "同等比較",
        "equal comparison"
      ],
      level: 1,
      explanation: "対象：as fast as — 比較・原級"
    },
    {
      id: "g_comparison_equal-b-2",
      tokens: [
        "This",
        "room",
        "is",
        "not",
        "as",
        "warm",
        "as",
        "the",
        "kitchen."
      ],
      targetIndices: [
        3,
        4,
        5,
        6
      ],
      targetRole: "比較・原級",
      hint: "「比較・原級」に当たる部分をなぞってください。",
      translation: "この部屋は台所ほど暖かくない。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_equal",
        "比較",
        "原級",
        "as as",
        "同等比較",
        "equal comparison"
      ],
      level: 1,
      explanation: "対象：not as warm as — 比較・原級"
    },
    {
      id: "g_comparison_equal-b-3",
      tokens: [
        "Please",
        "come",
        "as",
        "soon",
        "as",
        "possible."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "比較・原級",
      hint: "「比較・原級」に当たる部分をなぞってください。",
      translation: "できるだけ早く来てください。",
      modifiedIndices: [],
      grammarPoints: [
        "comparison_equal",
        "比較",
        "原級",
        "as as",
        "同等比較",
        "equal comparison"
      ],
      level: 1,
      explanation: "対象：as soon as possible. — 比較・原級"
    }
  ]
};
