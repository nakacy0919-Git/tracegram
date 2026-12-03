export const g_perception_partCategory = {
  categoryId: "g_perception_part",
  title: "知覚・使役と分詞",
  description: "知覚・使役と分詞の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_perception_part-i-1",
      tokens: [
        "We",
        "heard",
        "someone",
        "singing",
        "outside."
      ],
      targetIndices: [
        3,
        4
      ],
      targetRole: "C (知覚・使役と分詞)",
      hint: "「知覚・使役と分詞」に当たる部分をなぞってください。",
      translation: "外で誰かが歌っているのが聞こえた。",
      modifiedIndices: [],
      grammarPoints: [
        "perception_part",
        "知覚動詞",
        "使役動詞",
        "現在分詞",
        "過去分詞",
        "SVOC",
        "目的格補語",
        "have O pp",
        "see O ing"
      ],
      level: 2,
      explanation: "対象：singing outside. — 知覚・使役と分詞"
    },
    {
      id: "g_perception_part-a-2",
      tokens: [
        "She",
        "had",
        "her",
        "jacket",
        "repaired."
      ],
      targetIndices: [
        4
      ],
      targetRole: "C (知覚・使役と分詞)",
      hint: "「知覚・使役と分詞」に当たる部分をなぞってください。",
      translation: "彼女は上着を修理してもらった。",
      modifiedIndices: [],
      grammarPoints: [
        "perception_part",
        "知覚動詞",
        "使役動詞",
        "現在分詞",
        "過去分詞",
        "SVOC",
        "目的格補語",
        "have O pp",
        "see O ing"
      ],
      level: 3,
      explanation: "対象：repaired. — 知覚・使役と分詞"
    },
    {
      id: "g_perception_part-a-3",
      tokens: [
        "I",
        "found",
        "the",
        "door",
        "locked."
      ],
      targetIndices: [
        4
      ],
      targetRole: "C (知覚・使役と分詞)",
      hint: "「知覚・使役と分詞」に当たる部分をなぞってください。",
      translation: "ドアに鍵がかかっていると分かった。",
      modifiedIndices: [],
      grammarPoints: [
        "perception_part",
        "知覚動詞",
        "使役動詞",
        "現在分詞",
        "過去分詞",
        "SVOC",
        "目的格補語",
        "have O pp",
        "see O ing"
      ],
      level: 3,
      explanation: "対象：locked. — 知覚・使役と分詞"
    }
  ]
};
