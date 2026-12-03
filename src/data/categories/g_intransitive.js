export const g_intransitiveCategory = {
  categoryId: "g_intransitive",
  title: "自動詞",
  description: "自動詞の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_intransitive-b-1",
      tokens: [
        "The",
        "guests",
        "arrived",
        "at",
        "noon."
      ],
      targetIndices: [
        2
      ],
      targetRole: "V (自動詞)",
      hint: "「自動詞」に当たる部分をなぞってください。",
      translation: "来客は正午に到着した。",
      modifiedIndices: [],
      grammarPoints: [
        "intransitive",
        "自動詞",
        "第1文型",
        "SV",
        "intransitive verb"
      ],
      level: 1,
      explanation: "対象：arrived — 自動詞"
    },
    {
      id: "g_intransitive-b-2",
      tokens: [
        "The",
        "river",
        "flows",
        "into",
        "the",
        "sea."
      ],
      targetIndices: [
        2
      ],
      targetRole: "V (自動詞)",
      hint: "「自動詞」に当たる部分をなぞってください。",
      translation: "川は海へ流れる。",
      modifiedIndices: [],
      grammarPoints: [
        "intransitive",
        "自動詞",
        "第1文型",
        "SV",
        "intransitive verb"
      ],
      level: 1,
      explanation: "対象：flows — 自動詞"
    },
    {
      id: "g_intransitive-b-3",
      tokens: [
        "The",
        "old",
        "machine",
        "stopped",
        "suddenly."
      ],
      targetIndices: [
        3
      ],
      targetRole: "V (自動詞)",
      hint: "「自動詞」に当たる部分をなぞってください。",
      translation: "古い機械は突然止まった。",
      modifiedIndices: [],
      grammarPoints: [
        "intransitive",
        "自動詞",
        "第1文型",
        "SV",
        "intransitive verb"
      ],
      level: 1,
      explanation: "対象：stopped — 自動詞"
    }
  ]
};
