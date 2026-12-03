export const g_there_itCategory = {
  categoryId: "g_there_it",
  title: "There構文・形式主語",
  description: "There構文・形式主語の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_there_it-b-1",
      tokens: [
        "There",
        "was",
        "a",
        "long",
        "line",
        "outside."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "S (There構文・形式主語)",
      hint: "「There構文・形式主語」に当たる部分をなぞってください。",
      translation: "外には長い列があった。",
      modifiedIndices: [],
      grammarPoints: [
        "there_it",
        "there is",
        "there are",
        "存在構文",
        "形式主語",
        "it構文",
        "真主語"
      ],
      level: 1,
      explanation: "対象：a long line — There構文・形式主語"
    },
    {
      id: "g_there_it-b-2",
      tokens: [
        "It",
        "is",
        "easy",
        "to",
        "make",
        "this",
        "soup."
      ],
      targetIndices: [
        3,
        4,
        5,
        6
      ],
      targetRole: "S (There構文・形式主語)",
      hint: "「There構文・形式主語」に当たる部分をなぞってください。",
      translation: "このスープを作るのは簡単だ。",
      modifiedIndices: [],
      grammarPoints: [
        "there_it",
        "there is",
        "there are",
        "存在構文",
        "形式主語",
        "it構文",
        "真主語"
      ],
      level: 1,
      explanation: "対象：to make this soup. — There構文・形式主語"
    },
    {
      id: "g_there_it-b-3",
      tokens: [
        "It",
        "is",
        "true",
        "that",
        "she",
        "won",
        "the",
        "race."
      ],
      targetIndices: [
        3,
        4,
        5,
        6,
        7
      ],
      targetRole: "S (There構文・形式主語)",
      hint: "「There構文・形式主語」に当たる部分をなぞってください。",
      translation: "彼女がレースに勝ったのは本当だ。",
      modifiedIndices: [],
      grammarPoints: [
        "there_it",
        "there is",
        "there are",
        "存在構文",
        "形式主語",
        "it構文",
        "真主語"
      ],
      level: 1,
      explanation: "対象：that she won the race. — There構文・形式主語"
    }
  ]
};
