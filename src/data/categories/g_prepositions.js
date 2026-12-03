export const g_prepositionsCategory = {
  categoryId: "g_prepositions",
  title: "前置詞句",
  description: "前置詞句の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_prepositions-b-1",
      tokens: [
        "We",
        "met",
        "at",
        "the",
        "entrance."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (前置詞句)",
      hint: "「前置詞句」に当たる部分をなぞってください。",
      translation: "私たちは入口で会った。",
      modifiedIndices: [],
      grammarPoints: [
        "prepositions",
        "前置詞",
        "前置詞句",
        "場所",
        "時",
        "方向",
        "preposition",
        "prepositional phrase"
      ],
      level: 1,
      explanation: "対象：at the entrance. — 前置詞句"
    },
    {
      id: "g_prepositions-b-2",
      tokens: [
        "She",
        "walked",
        "across",
        "the",
        "bridge."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (前置詞句)",
      hint: "「前置詞句」に当たる部分をなぞってください。",
      translation: "彼女は橋を渡った。",
      modifiedIndices: [],
      grammarPoints: [
        "prepositions",
        "前置詞",
        "前置詞句",
        "場所",
        "時",
        "方向",
        "preposition",
        "prepositional phrase"
      ],
      level: 1,
      explanation: "対象：across the bridge. — 前置詞句"
    },
    {
      id: "g_prepositions-b-3",
      tokens: [
        "The",
        "store",
        "closes",
        "before",
        "sunset."
      ],
      targetIndices: [
        3,
        4
      ],
      targetRole: "M (前置詞句)",
      hint: "「前置詞句」に当たる部分をなぞってください。",
      translation: "店は日没前に閉まる。",
      modifiedIndices: [],
      grammarPoints: [
        "prepositions",
        "前置詞",
        "前置詞句",
        "場所",
        "時",
        "方向",
        "preposition",
        "prepositional phrase"
      ],
      level: 1,
      explanation: "対象：before sunset. — 前置詞句"
    }
  ]
};
