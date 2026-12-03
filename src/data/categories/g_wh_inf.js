export const g_wh_infCategory = {
  categoryId: "g_wh_inf",
  title: "疑問詞＋to不定詞",
  description: "疑問詞＋to不定詞の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_wh_inf-b-1",
      tokens: [
        "She",
        "asked",
        "where",
        "to",
        "meet."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "O (疑問詞＋to不定詞)",
      hint: "「疑問詞＋to不定詞」に当たる部分をなぞってください。",
      translation: "彼女はどこで会えばよいか尋ねた。",
      modifiedIndices: [],
      grammarPoints: [
        "wh_inf",
        "疑問詞to不定詞",
        "how to",
        "what to",
        "where to",
        "wh infinitive"
      ],
      level: 1,
      explanation: "対象：where to meet. — 疑問詞＋to不定詞"
    },
    {
      id: "g_wh_inf-b-2",
      tokens: [
        "We",
        "learned",
        "how",
        "to",
        "save",
        "energy."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "O (疑問詞＋to不定詞)",
      hint: "「疑問詞＋to不定詞」に当たる部分をなぞってください。",
      translation: "私たちは省エネの方法を学んだ。",
      modifiedIndices: [],
      grammarPoints: [
        "wh_inf",
        "疑問詞to不定詞",
        "how to",
        "what to",
        "where to",
        "wh infinitive"
      ],
      level: 1,
      explanation: "対象：how to save energy. — 疑問詞＋to不定詞"
    },
    {
      id: "g_wh_inf-b-3",
      tokens: [
        "He",
        "could",
        "not",
        "decide",
        "what",
        "to",
        "wear."
      ],
      targetIndices: [
        4,
        5,
        6
      ],
      targetRole: "O (疑問詞＋to不定詞)",
      hint: "「疑問詞＋to不定詞」に当たる部分をなぞってください。",
      translation: "彼は何を着るか決められなかった。",
      modifiedIndices: [],
      grammarPoints: [
        "wh_inf",
        "疑問詞to不定詞",
        "how to",
        "what to",
        "where to",
        "wh infinitive"
      ],
      level: 1,
      explanation: "対象：what to wear. — 疑問詞＋to不定詞"
    }
  ]
};
