export const g_articles_nounsCategory = {
  categoryId: "g_articles_nouns",
  title: "冠詞・名詞・数量",
  description: "冠詞・名詞・数量の対象となる語・句・節をなぞって確認する。",
  problems: [
    {
      id: "g_articles_nouns-b-1",
      tokens: [
        "He",
        "bought",
        "an",
        "orange."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "冠詞・名詞・数量",
      hint: "冠詞を含む単数の名詞句をなぞってください。",
      translation: "彼はオレンジを一つ買った。",
      modifiedIndices: [],
      grammarPoints: [
        "articles_nouns",
        "冠詞",
        "可算名詞",
        "不可算名詞",
        "複数形",
        "数量詞",
        "article",
        "noun",
        "quantifier",
        "a an the",
        "much",
        "many"
      ],
      level: 1,
      explanation: "対象：an orange. — 冠詞・名詞・数量"
    },
    {
      id: "g_articles_nouns-b-2",
      tokens: [
        "There",
        "are",
        "many",
        "bicycles",
        "outside."
      ],
      targetIndices: [
        2,
        3
      ],
      targetRole: "冠詞・名詞・数量",
      hint: "数量を表す many を含む複数の名詞句をなぞってください。",
      translation: "外にたくさんの自転車がある。",
      modifiedIndices: [],
      grammarPoints: [
        "articles_nouns",
        "冠詞",
        "可算名詞",
        "不可算名詞",
        "複数形",
        "数量詞",
        "article",
        "noun",
        "quantifier",
        "a an the",
        "much",
        "many"
      ],
      level: 1,
      explanation: "対象：many bicycles — 冠詞・名詞・数量"
    },
    {
      id: "g_articles_nouns-b-3",
      tokens: [
        "We",
        "have",
        "a",
        "little",
        "time",
        "before",
        "class."
      ],
      targetIndices: [
        2,
        3,
        4
      ],
      targetRole: "冠詞・名詞・数量",
      hint: "数量を表す a little を含む名詞句をなぞってください。",
      translation: "授業まで少し時間がある。",
      modifiedIndices: [],
      grammarPoints: [
        "articles_nouns",
        "冠詞",
        "可算名詞",
        "不可算名詞",
        "複数形",
        "数量詞",
        "article",
        "noun",
        "quantifier",
        "a an the",
        "much",
        "many"
      ],
      level: 1,
      explanation: "対象：a little time — 冠詞・名詞・数量"
    }
  ]
};
