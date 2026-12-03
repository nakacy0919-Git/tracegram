export const g_past_part_modifierCategory = {
  categoryId: "g_past_part_modifier",
  title: "過去分詞の名詞修飾",
  description: "過去分詞の名詞修飾の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_past_part_modifier-b-1",
      tokens: [
        "The",
        "damaged",
        "roof",
        "needs",
        "repair."
      ],
      targetIndices: [
        1
      ],
      targetRole: "M (過去分詞の名詞修飾)",
      hint: "「過去分詞の名詞修飾」に当たる部分をなぞってください。",
      translation: "壊れた屋根は修理が必要だ。",
      modifiedIndices: [],
      grammarPoints: [
        "past_part_modifier",
        "過去分詞",
        "過去分詞修飾",
        "過去分詞が名詞を修飾",
        "分詞",
        "後置修飾",
        "past participle"
      ],
      level: 1,
      explanation: "対象：damaged — 過去分詞の名詞修飾"
    },
    {
      id: "g_past_part_modifier-b-2",
      tokens: [
        "The",
        "letters",
        "written",
        "in",
        "French",
        "are",
        "on",
        "the",
        "desk."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "M (過去分詞の名詞修飾)",
      hint: "「過去分詞の名詞修飾」に当たる部分をなぞってください。",
      translation: "フランス語で書かれた手紙は机の上にある。",
      modifiedIndices: [],
      grammarPoints: [
        "past_part_modifier",
        "過去分詞",
        "過去分詞修飾",
        "過去分詞が名詞を修飾",
        "分詞",
        "後置修飾",
        "past participle"
      ],
      level: 1,
      explanation: "対象：written in French — 過去分詞の名詞修飾"
    },
    {
      id: "g_past_part_modifier-b-3",
      tokens: [
        "The",
        "photos",
        "taken",
        "yesterday",
        "look",
        "great."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "M (過去分詞の名詞修飾)",
      hint: "「過去分詞の名詞修飾」に当たる部分をなぞってください。",
      translation: "昨日撮った写真は素晴らしい。",
      modifiedIndices: [],
      grammarPoints: [
        "past_part_modifier",
        "過去分詞",
        "過去分詞修飾",
        "過去分詞が名詞を修飾",
        "分詞",
        "後置修飾",
        "past participle"
      ],
      level: 1,
      explanation: "対象：taken yesterday — 過去分詞の名詞修飾"
    }
  ]
};
