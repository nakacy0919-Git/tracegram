// Independent, teacher-readable worked examples; not drawn from the scored quiz pool.
// Each phrase is explicitly annotated, never guessed by substring matching.
export const COURSE_PREVIEWS = {
  "basic_find_verb": {
    "focus": "V：動詞",
    "parts": [
      [
        "The little bird"
      ],
      [
        "sings",
        "V"
      ],
      [
        "every morning."
      ]
    ]
  },
  "basic_remove_m": {
    "focus": "M：修飾語",
    "parts": [
      [
        "We read books"
      ],
      [
        "after lunch.",
        "M"
      ]
    ]
  },
  "basic_5patterns": {
    "focus": "S・V・O と M",
    "parts": [
      [
        "Mia",
        "S"
      ],
      [
        "reads",
        "V"
      ],
      [
        "comics",
        "O"
      ],
      [
        "after school.",
        "M"
      ]
    ]
  },
  "subj_prep": {
    "focus": "S：前置詞句を含む主語",
    "parts": [
      [
        "The cat under the table",
        "S"
      ],
      [
        "is asleep."
      ]
    ]
  },
  "subj_verbal": {
    "focus": "S：不定詞・動名詞",
    "parts": [
      [
        "Collecting stamps",
        "S"
      ],
      [
        "takes time."
      ]
    ]
  },
  "subj_clause": {
    "focus": "S：名詞節",
    "parts": [
      [
        "What she said",
        "S"
      ],
      [
        "made sense."
      ]
    ]
  },
  "subj_it": {
    "focus": "形式主語 → 真主語",
    "parts": [
      [
        "It",
        "it"
      ],
      [
        "is useful"
      ],
      [
        "to keep a diary.",
        "S"
      ]
    ]
  },
  "subj_inversion": {
    "focus": "S：倒置された主語",
    "parts": [
      [
        "Here comes"
      ],
      [
        "our train.",
        "S"
      ]
    ]
  },
  "verb_transitive": {
    "focus": "V：他動詞",
    "parts": [
      [
        "Liam"
      ],
      [
        "entered",
        "V"
      ],
      [
        "the classroom.",
        "O"
      ]
    ]
  },
  "verb_tense": {
    "focus": "V：完了・進行形",
    "parts": [
      [
        "She"
      ],
      [
        "has been studying",
        "V"
      ],
      [
        "all day."
      ]
    ]
  },
  "verb_passive": {
    "focus": "V：受動態",
    "parts": [
      [
        "The bridge"
      ],
      [
        "was built",
        "V"
      ],
      [
        "in 1990."
      ]
    ]
  },
  "verb_phrasal": {
    "focus": "V：群動詞",
    "parts": [
      [
        "We"
      ],
      [
        "will look after",
        "V"
      ],
      [
        "the puppy."
      ]
    ]
  },
  "obj_svoo": {
    "focus": "S・V・O₁・O₂",
    "parts": [
      [
        "Leo",
        "S"
      ],
      [
        "sent",
        "V"
      ],
      [
        "his aunt",
        "O1"
      ],
      [
        "a photo.",
        "O2"
      ]
    ]
  },
  "obj_verbal": {
    "focus": "O：不定詞・動名詞",
    "parts": [
      [
        "They enjoy"
      ],
      [
        "making videos.",
        "O"
      ]
    ]
  },
  "obj_clause": {
    "focus": "O：名詞節",
    "parts": [
      [
        "I remember"
      ],
      [
        "where we met.",
        "O"
      ]
    ]
  },
  "obj_it": {
    "focus": "形式目的語 → 真目的語",
    "parts": [
      [
        "I find"
      ],
      [
        "it",
        "it"
      ],
      [
        "fun"
      ],
      [
        "to draw maps.",
        "O"
      ]
    ]
  },
  "comp_svc": {
    "focus": "S・V・C：第2文型",
    "parts": [
      [
        "The soup",
        "S"
      ],
      [
        "tastes",
        "V"
      ],
      [
        "salty.",
        "C"
      ]
    ]
  },
  "comp_svoc": {
    "focus": "S・V・O・C：第5文型",
    "parts": [
      [
        "The joke",
        "S"
      ],
      [
        "made",
        "V"
      ],
      [
        "us",
        "O"
      ],
      [
        "happy.",
        "C"
      ]
    ]
  },
  "comp_causative": {
    "focus": "C：知覚・使役動詞",
    "parts": [
      [
        "I heard"
      ],
      [
        "the birds",
        "O"
      ],
      [
        "sing.",
        "C"
      ]
    ]
  },
  "comp_clause": {
    "focus": "C：節・句",
    "parts": [
      [
        "My goal is"
      ],
      [
        "to teach abroad.",
        "C"
      ]
    ]
  },
  "mod_adj": {
    "focus": "M：名詞を修飾する分詞",
    "parts": [
      [
        "The"
      ],
      [
        "fallen",
        "M"
      ],
      [
        "leaves covered the path."
      ]
    ]
  },
  "mod_adv": {
    "focus": "M：副詞句・副詞節",
    "parts": [
      [
        "We stayed inside"
      ],
      [
        "because it rained.",
        "M"
      ]
    ]
  },
  "mod_participle": {
    "focus": "M：分詞構文",
    "parts": [
      [
        "Hearing the bell,",
        "M"
      ],
      [
        "we left the room."
      ]
    ]
  },
  "mod_adj_extended": {
    "focus": "M：後置修飾",
    "parts": [
      [
        "The cake"
      ],
      [
        "made by Emi",
        "M"
      ],
      [
        "was delicious."
      ]
    ]
  },
  "relative_clause": {
    "focus": "M：関係詞節",
    "parts": [
      [
        "I met a girl"
      ],
      [
        "who speaks French.",
        "M"
      ]
    ]
  }
};
export const ROLE_LABELS = {S:'S',V:'V',O:'O',O1:'O₁',O2:'O₂',C:'C',M:'M',it:'it'};
export function getCoursePreview(course){
  if(COURSE_PREVIEWS[course?.categoryId])return COURSE_PREVIEWS[course.categoryId];
  // For user-created courses, use existing token-index annotations if valid.
  const problem=course?.problems?.find(p=>Array.isArray(p.tokens)&&p.tokens.length>0&&p.tokens.length<=12&&Array.isArray(p.targetIndices)&&p.targetIndices.length&&p.targetIndices.every(i=>Number.isInteger(i)&&i>=0&&i<p.tokens.length));
  if(!problem)return null;
  const match=String(problem.targetRole||'').match(/^(O1|O2|[SVOCM])(?:\s|\(|$)/);
  const role=match?.[1]||'target';
  const target=new Set(problem.targetIndices),parts=[];
  problem.tokens.forEach((token,i)=>{const r=target.has(i)?role:null;const prev=parts.at(-1);if(prev&&(prev[1]||null)===r)prev[0]+=' '+token;else parts.push(r?[token,r]:[token])});
  return {focus:problem.targetRole||'なぞる範囲',parts};
}
