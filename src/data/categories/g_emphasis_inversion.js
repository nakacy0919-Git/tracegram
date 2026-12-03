export const g_emphasis_inversionCategory = {
  categoryId: "g_emphasis_inversion",
  title: "強調・倒置・省略",
  description: "強調・倒置・省略の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_emphasis_inversion-i-1",
      tokens: [
        "Never",
        "have",
        "I",
        "seen",
        "such",
        "a",
        "view."
      ],
      targetIndices: [
        1,
        2,
        3
      ],
      targetRole: "強調・倒置・省略",
      hint: "否定語 Never による倒置で語順が変わった助動詞と主語・動詞をなぞってください。",
      translation: "こんな景色を見たことがない。",
      modifiedIndices: [],
      grammarPoints: [
        "emphasis_inversion",
        "強調構文",
        "倒置",
        "省略",
        "否定語倒置",
        "強調のdo",
        "cleft",
        "inversion",
        "emphasis"
      ],
      level: 2,
      explanation: "対象：have I seen — 強調・倒置・省略"
    },
    {
      id: "g_emphasis_inversion-a-2",
      tokens: [
        "It",
        "was",
        "in",
        "Osaka",
        "that",
        "we",
        "first",
        "met."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "強調・倒置・省略",
      hint: "It ... that の強調構文で強調されている場所の表現をなぞってください。",
      translation: "初めて会ったのは大阪だった。",
      modifiedIndices: [],
      grammarPoints: [
        "emphasis_inversion",
        "強調構文",
        "倒置",
        "省略",
        "否定語倒置",
        "強調のdo",
        "cleft",
        "inversion",
        "emphasis"
      ],
      level: 3,
      explanation: "対象：in Osaka — 強調・倒置・省略"
    },
    {
      id: "g_emphasis_inversion-a-3",
      tokens: [
        "I",
        "do",
        "appreciate",
        "your",
        "help."
      ],
      targetIndices: [
        1,
        2
      ],
      targetRole: "強調・倒置・省略",
      hint: "強調の do とその後の動詞をなぞってください。",
      translation: "本当にあなたの助けに感謝している。",
      modifiedIndices: [],
      grammarPoints: [
        "emphasis_inversion",
        "強調構文",
        "倒置",
        "省略",
        "否定語倒置",
        "強調のdo",
        "cleft",
        "inversion",
        "emphasis"
      ],
      level: 3,
      explanation: "対象：do appreciate — 強調・倒置・省略"
    }
  ]
};
