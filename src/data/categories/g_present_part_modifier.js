export const g_present_part_modifierCategory = {
  categoryId: "g_present_part_modifier",
  title: "現在分詞の名詞修飾",
  description: "現在分詞の名詞修飾の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_present_part_modifier-b-1",
      tokens: [
        "The",
        "woman",
        "carrying",
        "a",
        "red",
        "bag",
        "is",
        "my",
        "aunt."
      ],
      targetIndices: [
        2,
        3,
        4,
        5
      ],
      targetRole: "M (現在分詞の名詞修飾)",
      hint: "「現在分詞の名詞修飾」に当たる部分をなぞってください。",
      translation: "赤いかばんを持っている女性は私のおばだ。",
      modifiedIndices: [],
      grammarPoints: [
        "present_part_modifier",
        "現在分詞",
        "現在分詞修飾",
        "現在分詞が名詞を修飾",
        "ing修飾",
        "分詞",
        "後置修飾",
        "present participle",
        "participial modifier"
      ],
      level: 1,
      explanation: "対象：carrying a red bag — 現在分詞の名詞修飾"
    },
    {
      id: "g_present_part_modifier-b-2",
      tokens: [
        "A",
        "shining",
        "star",
        "appeared",
        "in",
        "the",
        "sky."
      ],
      targetIndices: [
        1
      ],
      targetRole: "M (現在分詞の名詞修飾)",
      hint: "「現在分詞の名詞修飾」に当たる部分をなぞってください。",
      translation: "輝く星が空に現れた。",
      modifiedIndices: [],
      grammarPoints: [
        "present_part_modifier",
        "現在分詞",
        "現在分詞修飾",
        "現在分詞が名詞を修飾",
        "ing修飾",
        "分詞",
        "後置修飾",
        "present participle",
        "participial modifier"
      ],
      level: 1,
      explanation: "対象：shining — 現在分詞の名詞修飾"
    },
    {
      id: "g_present_part_modifier-b-3",
      tokens: [
        "The",
        "students",
        "waiting",
        "outside",
        "are",
        "volunteers."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "M (現在分詞の名詞修飾)",
      hint: "「現在分詞の名詞修飾」に当たる部分をなぞってください。",
      translation: "外で待っている生徒はボランティアだ。",
      modifiedIndices: [],
      grammarPoints: [
        "present_part_modifier",
        "現在分詞",
        "現在分詞修飾",
        "現在分詞が名詞を修飾",
        "ing修飾",
        "分詞",
        "後置修飾",
        "present participle",
        "participial modifier"
      ],
      level: 1,
      explanation: "対象：waiting outside — 現在分詞の名詞修飾"
    }
  ]
};
