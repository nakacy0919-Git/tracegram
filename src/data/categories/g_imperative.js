export const g_imperativeCategory = {
  categoryId: "g_imperative",
  title: "命令文・感嘆文",
  description: "命令文・感嘆文の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_imperative-b-1",
      tokens: [
        "Do",
        "not",
        "touch",
        "the",
        "painting."
      ],
      targetIndices: [
        0,
        1,
        2
      ],
      targetRole: "命令文・感嘆文",
      hint: "禁止を表す命令文の動詞部分（否定語を含む）をなぞってください。",
      translation: "その絵に触らないでください。",
      modifiedIndices: [],
      grammarPoints: [
        "imperative",
        "命令文",
        "感嘆文",
        "let's",
        "imperative",
        "exclamation",
        "what a",
        "how"
      ],
      level: 1,
      explanation: "対象：Do not touch — 命令文・感嘆文"
    },
    {
      id: "g_imperative-b-2",
      tokens: [
        "What",
        "a",
        "beautiful",
        "view",
        "this",
        "is!"
      ],
      targetIndices: [
        0,
        1,
        2,
        3
      ],
      targetRole: "命令文・感嘆文",
      hint: "What で始まる感嘆文の名詞句を、What からなぞってください。",
      translation: "なんて美しい景色だろう。",
      modifiedIndices: [],
      grammarPoints: [
        "imperative",
        "命令文",
        "感嘆文",
        "let's",
        "imperative",
        "exclamation",
        "what a",
        "how"
      ],
      level: 1,
      explanation: "対象：What a beautiful view — 命令文・感嘆文"
    },
    {
      id: "g_imperative-b-3",
      tokens: [
        "How",
        "quickly",
        "the",
        "time",
        "passed!"
      ],
      targetIndices: [
        0,
        1
      ],
      targetRole: "命令文・感嘆文",
      hint: "How で始まる感嘆文の How ＋ 副詞をなぞってください。",
      translation: "なんて早く時間が過ぎたのだろう。",
      modifiedIndices: [],
      grammarPoints: [
        "imperative",
        "命令文",
        "感嘆文",
        "let's",
        "imperative",
        "exclamation",
        "what a",
        "how"
      ],
      level: 1,
      explanation: "対象：How quickly — 命令文・感嘆文"
    }
  ]
};
