export const g_relative_whatCategory = {
  categoryId: "g_relative_what",
  title: "関係代名詞 what",
  description: "関係代名詞 whatの対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_relative_what-i-1",
      tokens: [
        "What",
        "you",
        "said",
        "surprised",
        "me."
      ],
      targetIndices: [
        0,
        1,
        2
      ],
      targetRole: "S (関係代名詞 what)",
      hint: "関係代名詞 what が導く主語の節全体をなぞってください。",
      translation: "あなたが言ったことに驚いた。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_what",
        "関係詞",
        "関係代名詞what",
        "先行詞を含む",
        "what節",
        "free relative"
      ],
      level: 2,
      explanation: "対象：What you said — 関係代名詞 what"
    },
    {
      id: "g_relative_what-a-2",
      tokens: [
        "I",
        "like",
        "what",
        "you",
        "made."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "O (関係代名詞 what)",
      hint: "関係代名詞 what が導く目的語の節全体をなぞってください。",
      translation: "あなたが作ったものが好きだ。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_what",
        "関係詞",
        "関係代名詞what",
        "先行詞を含む",
        "what節",
        "free relative"
      ],
      level: 3,
      explanation: "対象：what you made. — 関係代名詞 what"
    },
    {
      id: "g_relative_what-a-3",
      tokens: [
        "This",
        "is",
        "what",
        "I",
        "wanted."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "C (関係代名詞 what)",
      hint: "関係代名詞 what が導く補語の節全体をなぞってください。",
      translation: "これは私が欲しかったものだ。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_what",
        "関係詞",
        "関係代名詞what",
        "先行詞を含む",
        "what節",
        "free relative"
      ],
      level: 3,
      explanation: "対象：what I wanted. — 関係代名詞 what"
    }
  ]
};
