export const g_reported_speechCategory = {
  categoryId: "g_reported_speech",
  title: "話法・時制の一致",
  description: "話法・時制の一致の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_reported_speech-i-1",
      tokens: [
        "She",
        "said",
        "that",
        "she",
        "needed",
        "a",
        "break."
      ],
      targetIndices: [
        2,
        3,
        4,
        5,
        6
      ],
      targetRole: "O (話法・時制の一致)",
      hint: "「話法・時制の一致」に当たる部分をなぞってください。",
      translation: "彼女は休憩が必要だと言った。",
      modifiedIndices: [],
      grammarPoints: [
        "reported_speech",
        "話法",
        "直接話法",
        "間接話法",
        "時制の一致",
        "reported speech",
        "sequence of tenses"
      ],
      level: 2,
      explanation: "対象：that she needed a break. — 話法・時制の一致"
    },
    {
      id: "g_reported_speech-a-2",
      tokens: [
        "He",
        "asked",
        "me",
        "whether",
        "I",
        "had",
        "seen",
        "the",
        "film."
      ],
      targetIndices: [
        3,
        4,
        5,
        6,
        7,
        8
      ],
      targetRole: "O (話法・時制の一致)",
      hint: "「話法・時制の一致」に当たる部分をなぞってください。",
      translation: "彼は私にその映画を見たか尋ねた。",
      modifiedIndices: [],
      grammarPoints: [
        "reported_speech",
        "話法",
        "直接話法",
        "間接話法",
        "時制の一致",
        "reported speech",
        "sequence of tenses"
      ],
      level: 3,
      explanation: "対象：whether I had seen the film. — 話法・時制の一致"
    },
    {
      id: "g_reported_speech-a-3",
      tokens: [
        "Mina",
        "told",
        "us",
        "that",
        "she",
        "would",
        "return",
        "soon."
      ],
      targetIndices: [
        3,
        4,
        5,
        6,
        7
      ],
      targetRole: "O (話法・時制の一致)",
      hint: "「話法・時制の一致」に当たる部分をなぞってください。",
      translation: "ミナはすぐ戻ると言った。",
      modifiedIndices: [],
      grammarPoints: [
        "reported_speech",
        "話法",
        "直接話法",
        "間接話法",
        "時制の一致",
        "reported speech",
        "sequence of tenses"
      ],
      level: 3,
      explanation: "対象：that she would return soon. — 話法・時制の一致"
    }
  ]
};
