export const g_gerundCategory = {
  categoryId: "g_gerund",
  title: "動名詞",
  description: "動名詞の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_gerund-b-1",
      tokens: [
        "She",
        "finished",
        "washing",
        "the",
        "dishes."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "O (動名詞)",
      hint: "「動名詞」に当たる部分をなぞってください。",
      translation: "彼女は皿洗いを終えた。",
      modifiedIndices: [],
      grammarPoints: [
        "gerund",
        "動名詞",
        "gerund",
        "ing",
        "動名詞目的語",
        "動名詞主語"
      ],
      level: 1,
      explanation: "対象：washing the dishes. — 動名詞"
    },
    {
      id: "g_gerund-b-2",
      tokens: [
        "They",
        "avoided",
        "driving",
        "at",
        "night."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "O (動名詞)",
      hint: "「動名詞」に当たる部分をなぞってください。",
      translation: "彼らは夜の運転を避けた。",
      modifiedIndices: [],
      grammarPoints: [
        "gerund",
        "動名詞",
        "gerund",
        "ing",
        "動名詞目的語",
        "動名詞主語"
      ],
      level: 1,
      explanation: "対象：driving at night. — 動名詞"
    },
    {
      id: "g_gerund-b-3",
      tokens: [
        "We",
        "practiced",
        "speaking",
        "English."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "O (動名詞)",
      hint: "「動名詞」に当たる部分をなぞってください。",
      translation: "私たちは英語を話す練習をした。",
      modifiedIndices: [],
      grammarPoints: [
        "gerund",
        "動名詞",
        "gerund",
        "ing",
        "動名詞目的語",
        "動名詞主語"
      ],
      level: 1,
      explanation: "対象：speaking English. — 動名詞"
    }
  ]
};
