export const g_tag_questionCategory = {
  categoryId: "g_tag_question",
  title: "付加疑問・否定疑問",
  description: "付加疑問・否定疑問の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_tag_question-i-1",
      tokens: [
        "She",
        "likes",
        "music,",
        "doesn't",
        "she?"
      ],
      targetIndices: [
        3,
        4
      ],
      targetRole: "付加疑問・否定疑問",
      hint: "肯定文に付ける付加疑問部分をなぞってください。",
      translation: "彼女は音楽が好きですよね。",
      modifiedIndices: [],
      grammarPoints: [
        "tag_question",
        "付加疑問文",
        "否定疑問文",
        "tag question",
        "negative question"
      ],
      level: 2,
      explanation: "対象：doesn't she? — 付加疑問・否定疑問"
    },
    {
      id: "g_tag_question-a-2",
      tokens: [
        "They",
        "didn't",
        "leave,",
        "did",
        "they?"
      ],
      targetIndices: [
        3,
        4
      ],
      targetRole: "付加疑問・否定疑問",
      hint: "否定文に付ける付加疑問部分をなぞってください。",
      translation: "彼らは出発しませんでしたよね。",
      modifiedIndices: [],
      grammarPoints: [
        "tag_question",
        "付加疑問文",
        "否定疑問文",
        "tag question",
        "negative question"
      ],
      level: 3,
      explanation: "対象：did they? — 付加疑問・否定疑問"
    },
    {
      id: "g_tag_question-a-3",
      tokens: [
        "Didn't",
        "you",
        "hear",
        "the",
        "announcement?"
      ],
      targetIndices: [
        0
      ],
      targetRole: "付加疑問・否定疑問",
      hint: "否定疑問文を作る文頭の助動詞（否定の短縮形）をなぞってください。",
      translation: "アナウンスを聞かなかったのですか。",
      modifiedIndices: [],
      grammarPoints: [
        "tag_question",
        "付加疑問文",
        "否定疑問文",
        "tag question",
        "negative question"
      ],
      level: 3,
      explanation: "対象：Didn't — 付加疑問・否定疑問"
    }
  ]
};
