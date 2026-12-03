export const g_relative_subjectCategory = {
  categoryId: "g_relative_subject",
  title: "関係代名詞・主格",
  description: "関係代名詞・主格の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_relative_subject-b-1",
      tokens: [
        "The",
        "teacher",
        "who",
        "teaches",
        "art",
        "is",
        "kind."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (関係代名詞・主格)",
      hint: "「関係代名詞・主格」に当たる部分をなぞってください。",
      translation: "美術を教える先生は親切だ。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_subject",
        "関係詞",
        "関係代名詞",
        "主格",
        "who",
        "which",
        "that",
        "relative pronoun"
      ],
      level: 1,
      explanation: "対象：who teaches art — 関係代名詞・主格"
    },
    {
      id: "g_relative_subject-b-2",
      tokens: [
        "I",
        "saw",
        "a",
        "robot",
        "that",
        "could",
        "dance."
      ],
      targetIndices: [
        4,
        5,
        6
      ],
      targetRole: "M (関係代名詞・主格)",
      hint: "「関係代名詞・主格」に当たる部分をなぞってください。",
      translation: "踊れるロボットを見た。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_subject",
        "関係詞",
        "関係代名詞",
        "主格",
        "who",
        "which",
        "that",
        "relative pronoun"
      ],
      level: 1,
      explanation: "対象：that could dance. — 関係代名詞・主格"
    },
    {
      id: "g_relative_subject-b-3",
      tokens: [
        "The",
        "train",
        "which",
        "leaves",
        "at",
        "eight",
        "is",
        "full."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "M (関係代名詞・主格)",
      hint: "「関係代名詞・主格」に当たる部分をなぞってください。",
      translation: "8時に出る電車は満員だ。",
      modifiedIndices: [],
      grammarPoints: [
        "relative_subject",
        "関係詞",
        "関係代名詞",
        "主格",
        "who",
        "which",
        "that",
        "relative pronoun"
      ],
      level: 1,
      explanation: "対象：which leaves at eight — 関係代名詞・主格"
    }
  ]
};
