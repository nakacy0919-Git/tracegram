// Plain-language prompts and non-answer context markers shared by every registered unit.
// Context anchors manually checked against the original sentences and target spans.
const verifiedAnchors={"g_inf_adj-b-1":[3],"g_inf_adj-b-2":[3],"g_inf_adj-b-3":[2],"g_inf_adj-b-4":[4],"g_inf_adj-b-5":[3],"g_inf_adj-b-6":[4],"g_inf_adj-b-7":[3],"g_inf_adj-b-8":[2],"g_inf_adj-b-9":[5],"g_inf_adj-b-10":[4],"g_inf_adj-b-11":[4],"g_present_part_modifier-b-1":[1],"g_present_part_modifier-b-2":[2],"g_present_part_modifier-b-3":[1],"g_present_part_modifier-b-4":[1],"g_present_part_modifier-b-5":[1],"g_present_part_modifier-b-6":[1],"g_present_part_modifier-b-7":[1],"g_present_part_modifier-b-8":[2],"g_present_part_modifier-b-9":[1],"g_past_part_modifier-b-1":[2],"g_past_part_modifier-b-2":[1],"g_past_part_modifier-b-3":[1],"g_past_part_modifier-b-4":[1],"g_past_part_modifier-b-5":[2],"g_past_part_modifier-b-6":[1],"g_past_part_modifier-b-7":[1],"g_past_part_modifier-b-8":[1],"g_past_part_modifier-b-9":[1],"g_relative_subject-b-1":[1],"g_relative_subject-b-2":[3],"g_relative_subject-b-3":[1],"g_relative_subject-b-4":[1],"g_relative_subject-b-5":[1],"g_relative_subject-b-6":[1],"g_relative_subject-b-7":[1],"g_relative_subject-b-8":[3],"g_relative_subject-b-9":[1],"g_relative_object-b-1":[1],"g_relative_object-b-2":[3],"g_relative_object-b-3":[1],"g_relative_object-b-4":[1],"g_relative_object-b-5":[1],"g_relative_object-b-6":[3],"g_relative_object-b-7":[1],"g_relative_object-b-8":[1],"g_relative_object-b-9":[3],"g_relative_possessive-i-1":[1],"g_relative_possessive-a-2":[3],"g_relative_possessive-a-3":[3],"g_relative_possessive-i-4":[1],"g_relative_possessive-i-5":[3],"g_relative_possessive-i-6":[1],"g_relative_possessive-i-7":[3],"g_relative_possessive-a-8":[1],"g_relative_possessive-a-9":[3],"g_relative_possessive-a-10":[1],"g_relative_possessive-a-11":[3],"g_relative_adverb-i-1":[3],"g_relative_adverb-a-2":[3],"g_relative_adverb-a-3":[3],"g_relative_adverb-i-4":[3],"g_relative_adverb-i-5":[5],"g_relative_adverb-i-6":[4],"g_relative_adverb-i-7":[3],"g_relative_adverb-i-8":[3],"g_relative_adverb-i-9":[3],"g_relative_nonrestrictive-i-1":[1],"g_relative_nonrestrictive-a-2":[3],"g_relative_nonrestrictive-a-3":[0,1,2],"g_relative_nonrestrictive-i-4":[1],"g_relative_nonrestrictive-i-5":[1],"g_relative_nonrestrictive-i-6":[3],"g_relative_nonrestrictive-i-7":[4],"g_relative_nonrestrictive-a-8":[0,1,2,3],"g_relative_nonrestrictive-a-9":[1],"g_relative_nonrestrictive-a-10":[2],"g_relative_nonrestrictive-a-11":[3],"g_apposition-i-1":[1],"g_apposition-a-2":[3],"g_apposition-a-3":[1]};
const modifierTopics=new Set(['mod_adj','mod_adj_extended','relative_clause','g_inf_adj','g_present_part_modifier','g_past_part_modifier','g_relative_subject','g_relative_object','g_relative_possessive','g_relative_adverb','g_relative_nonrestrictive','g_apposition']);
const clean=s=>String(s||'').replace(/【[^】]*】/g,'').trim();
const normalize=s=>String(s).toLowerCase().replace(/[^a-z]/g,'');
export function prepareGrammarProblem(topic,p,fallback){
 const t=new Set(p.targetIndices||[p.targetIndex]);const tokens=p.tokens||[];
 let marks=[...new Set(verifiedAnchors[p.id]??p.modifiedIndices??(Number.isInteger(p.modifiedIndex)?[p.modifiedIndex]:[]))].filter(i=>Number.isInteger(i)&&i>=0&&i<tokens.length&&!t.has(i));
 const original=clean(p.hint);let hint=p.plainInstruction||original;
 const role=p.targetRole||'';
 const first=Math.min(...t),last=Math.max(...t);
 const generic=/^「[^」]+」に当たる部分をなぞってください。?$/.test(original);
 if(!hint||generic)hint=clean(fallback)||original;
 if(!p.plainInstruction){
  if(topic==='subj_it'||topic==='obj_it'||role.includes('真主語')||role.includes('真目的語')){
   if(!marks.length){const candidates=tokens.map((w,i)=>normalize(w)==='it'&&!t.has(i)?i:-1).filter(i=>i>=0&&i<first);if(candidates.length===1)marks=candidates}
   hint=(marks.length?'光っている it が代わりに置かれている、':'')+(topic==='obj_it'||role.includes('真目的語')?'「何を〜と考えたか」などの内容全体（真の目的語）':'「何が〜なのか」を表す内容全体（真の主語）')+'をなぞろう。';
  }else if(topic==='g_there_it'){
   if(normalize(tokens[0])==='there'){marks=[0];hint='何がある・いるのかを表す名詞のまとまりをなぞろう。'}
   else if(normalize(tokens[0])==='it'){marks=[0].filter(i=>!t.has(i));hint='光っている it が表す、何が〜なのかという内容全体をなぞろう。'}
  }else if(modifierTopics.has(topic)||topic==='mod_adj'){
   // Infer only a clear preceding noun for simple postmodifiers. Do not guess for
   // premodifiers or complex/ambiguous constructions; keep original authored cues.
   // Existing items without an authored anchor use a verbal instruction instead.
   if(marks.length){
    const head=topic==='g_relative_nonrestrictive'?'光っている語や内容に情報を付け足す、コンマの後の関係詞のまとまり':topic==='g_apposition'?'光っている名詞の内容を説明する that から始まる部分':topic==='g_inf_adj'?'光っている名詞を説明する to から始まる部分':topic==='g_present_part_modifier'?'光っている名詞が何をしているかを説明する ing の部分':topic==='g_past_part_modifier'?'光っている名詞がどのように〜されたかを説明する部分':'光っている名詞を詳しく説明する部分';
    hint=head+'を、ひとまとまりでなぞろう。';
   }else if(topic==='g_inf_adj')hint='名詞を後ろから詳しく説明する to から始まる部分をなぞろう。';
   else if(topic==='g_present_part_modifier')hint='名詞が何をしているかを説明する ing の部分をなぞろう。';
   else if(topic==='g_past_part_modifier')hint='名詞がどのように〜されたかを説明する過去分詞の部分をなぞろう。';
  }else if(topic==='basic_find_verb')hint='文の中心になる「どうする・どんな状態か」を表す動詞をなぞろう。助動詞が付く場合はまとめて選ぼう。';
  else if(topic==='basic_remove_m')hint='場所・時などの情報を付け足す、前置詞から始まるまとまりをなぞろう。';
  else if(topic==='mod_adv')hint='いつ・どこで・どのように・なぜ、などの情報を付け足す部分をなぞろう。';
  else if(topic==='mod_participle'||topic==='g_participial_clause')hint='主な出来事の時・理由・状況などを説明する分詞のまとまり（分詞構文）をなぞろう。';
  else if(topic==='comp_causative'||topic==='comp_svoc')hint=(marks.length?'光っている人や物':'目的語に当たる人や物')+'が「何をする・どんな状態になる」かを説明する部分をなぞろう。';
  else if(topic==='basic_5patterns'&&/^S\s/.test(role))hint='文の中心となる「誰が・何が」に当たるまとまり（主語）をなぞろう。';
  else if(topic==='basic_5patterns'&&/^O1/.test(role))hint='「誰に」に当たる受け取る相手のまとまりをなぞろう。';
  else if(topic==='basic_5patterns'&&/^O2/.test(role))hint='「何を」に当たる渡す物・内容のまとまりをなぞろう。';
  else if(topic==='g_inf_adv')hint='「何のために？」に答える to から始まるまとまりをなぞろう。';
  else if(topic==='g_inf_noun'||topic==='g_gerund')hint='動詞の後の「何をすること」を表す '+(topic==='g_gerund'?'ing':'to')+' から始まるまとまりをなぞろう。';
  else if(topic==='g_present_progressive'||topic==='g_past_progressive')hint=(topic==='g_present_progressive'?'今している':'その時していた')+'動作を表す be動詞と ing形をまとめてなぞろう。';
  else if(topic==='g_prepositions')hint='場所・時・方向などを示す、前置詞から始まるまとまりをなぞろう。';
  else if(topic==='g_relative_object'&&!marks.length)hint='名詞を後ろから説明する関係詞のまとまりをなぞろう。関係代名詞が省略されている場合もあるよ。';
  else if(generic&&!fallback)hint=original;
 }
 // Preserve exact authored distinctions, but explain frequent technical terms.
 hint=hint.replace(/述語動詞/g,'文の中心となる動詞').replace(/先行詞/g,'説明される名詞').replace(/形容詞のカタマリ/g,'名詞を詳しく説明する部分').replace(/副詞のカタマリ/g,'時・場所・理由などを説明する部分').replace(/塊|カタマリ/g,'まとまり').replace(/光っている/g,marks.length?'光っている':'注目する');
 if(!hint)hint='指定された文法のまとまりをなぞろう。';
 return {...p,hint,grammarTopic:topic,modifiedIndices:marks};
}
