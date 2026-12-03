export const g_transitiveCategory = {
  categoryId: "g_transitive",
  title: "他動詞",
  description: "他動詞の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_transitive-b-1",
      tokens: [
        "She",
        "entered",
        "the",
        "room",
        "quietly."
      ],
      targetIndices: [
        1
      ],
      targetRole: "V (他動詞)",
      hint: "「他動詞」に当たる部分をなぞってください。",
      translation: "彼女は静かに部屋に入った。",
      modifiedIndices: [],
      grammarPoints: [
        "transitive",
        "他動詞",
        "第3文型",
        "SVO",
        "transitive verb"
      ],
      level: 1,
      explanation: "対象：entered — 他動詞"
    },
    {
      id: "g_transitive-b-2",
      tokens: [
        "The",
        "students",
        "discussed",
        "the",
        "issue."
      ],
      targetIndices: [
        2
      ],
      targetRole: "V (他動詞)",
      hint: "「他動詞」に当たる部分をなぞってください。",
      translation: "生徒たちはその問題を話し合った。",
      modifiedIndices: [],
      grammarPoints: [
        "transitive",
        "他動詞",
        "第3文型",
        "SVO",
        "transitive verb"
      ],
      level: 1,
      explanation: "対象：discussed — 他動詞"
    },
    {
      id: "g_transitive-b-3",
      tokens: [
        "He",
        "answered",
        "the",
        "question",
        "clearly."
      ],
      targetIndices: [
        1
      ],
      targetRole: "V (他動詞)",
      hint: "「他動詞」に当たる部分をなぞってください。",
      translation: "彼は質問にはっきり答えた。",
      modifiedIndices: [],
      grammarPoints: [
        "transitive",
        "他動詞",
        "第3文型",
        "SVO",
        "transitive verb"
      ],
      level: 1,
      explanation: "対象：answered — 他動詞"
    }
  ]
};
