export const g_present_perfectCategory = {
  categoryId: "g_present_perfect",
  title: "現在完了形",
  description: "現在完了形の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_present_perfect-b-1",
      tokens: [
        "I",
        "have",
        "visited",
        "Kyoto",
        "twice."
      ],
      targetIndices: [
        1,
        2
      ],
      targetRole: "V (現在完了形)",
      hint: "現在完了の have / has と過去分詞をなぞってください。",
      translation: "私は京都を二度訪れたことがある。",
      modifiedIndices: [],
      grammarPoints: [
        "present_perfect",
        "現在完了",
        "完了形",
        "経験",
        "継続",
        "完了結果",
        "have pp",
        "present perfect"
      ],
      level: 1,
      explanation: "対象：have visited — 現在完了形"
    },
    {
      id: "g_present_perfect-b-2",
      tokens: [
        "She",
        "has",
        "lived",
        "here",
        "since",
        "April."
      ],
      targetIndices: [
        1,
        2
      ],
      targetRole: "V (現在完了形)",
      hint: "継続を表す現在完了の have / has と過去分詞をなぞってください。",
      translation: "彼女は4月からここに住んでいる。",
      modifiedIndices: [],
      grammarPoints: [
        "present_perfect",
        "現在完了",
        "完了形",
        "経験",
        "継続",
        "完了結果",
        "have pp",
        "present perfect"
      ],
      level: 1,
      explanation: "対象：has lived — 現在完了形"
    },
    {
      id: "g_present_perfect-b-3",
      tokens: [
        "They",
        "have",
        "already",
        "finished",
        "lunch."
      ],
      targetIndices: [
        1,
        3
      ],
      targetRole: "V (現在完了形)",
      hint: "現在完了を作る助動詞と過去分詞をなぞってください。副詞は含めません。",
      translation: "彼らはすでに昼食を終えた。",
      modifiedIndices: [],
      grammarPoints: [
        "present_perfect",
        "現在完了",
        "完了形",
        "経験",
        "継続",
        "完了結果",
        "have pp",
        "present perfect"
      ],
      level: 1,
      explanation: "対象：have ... finished — 現在完了形"
    }
  ]
};
