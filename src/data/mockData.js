import {prepareGrammarProblem} from '../lib/grammarInstructions.mjs';
import {PRACTICE_EXPANSION} from './practiceExpansion.mjs';
import {ADDITIONAL_TRACE_PRACTICE} from './traceDiagnosticBank.mjs';
// ==========================================
// 1. 作成した全ファイルをインポート（実際のファイル名に合わせました！）
// ==========================================
import { basicFindVerbCategory } from './categories/basic_find_verb';
import { basicRemoveMCategory } from './categories/basic_remove_m';
import { basic5patternsCategory } from './categories/basic_5patterns';

import { subjectCategory } from './categories/subject'; // ← subj_prep の代わり
import { subjVerbalCategory } from './categories/subj_verbal';
import { subjClauseCategory } from './categories/subj_clause';
import { subjItCategory } from './categories/subj_it';
import { subjInversionCategory } from './categories/subj_inversion';

import { verbCategory } from './categories/verb'; // ← verb_transitive の代わり
import { verbTenseCategory } from './categories/verb_tense';
import { verbPassiveCategory } from './categories/verb_passive';
import { verbPhrasalCategory } from './categories/verb_phrasal';

import { objectCategory } from './categories/object'; // ← obj_svoo の代わり
import { objVerbalCategory } from './categories/obj_verbal';
import { objClauseCategory } from './categories/obj_clause';
import { objItCategory } from './categories/obj_it';

import { complementCategory } from './categories/complement'; // ← comp_svc の代わり
import { compSvocCategory } from './categories/comp_svoc';
import { compCausativeCategory } from './categories/comp_causative';
import { compClauseCategory } from './categories/comp_clause';

import { participleCategory } from './categories/participle'; // ← mod_adj の代わり
import { modAdvCategory } from './categories/mod_adv';
import { modParticipleCategory } from './categories/mod_participle';
import { modAdjCategory } from './categories/mod_adj';
import { relativeClauseCategory } from './categories/relativeClause';

// ==========================================
// 2. アプリのメニューに表示するリスト
// ==========================================
import { g_be_verbCategory } from './categories/g_be_verb';
import { g_present_simpleCategory } from './categories/g_present_simple';
import { g_past_simpleCategory } from './categories/g_past_simple';
import { g_future_formsCategory } from './categories/g_future_forms';
import { g_present_progressiveCategory } from './categories/g_present_progressive';
import { g_past_progressiveCategory } from './categories/g_past_progressive';
import { g_present_perfectCategory } from './categories/g_present_perfect';
import { g_perfect_progressiveCategory } from './categories/g_perfect_progressive';
import { g_past_future_perfectCategory } from './categories/g_past_future_perfect';
import { g_modal_basicCategory } from './categories/g_modal_basic';
import { g_modal_perfectCategory } from './categories/g_modal_perfect';
import { g_passive_advancedCategory } from './categories/g_passive_advanced';
import { g_intransitiveCategory } from './categories/g_intransitive';
import { g_transitiveCategory } from './categories/g_transitive';
import { g_negativeCategory } from './categories/g_negative';
import { g_questionsCategory } from './categories/g_questions';
import { g_imperativeCategory } from './categories/g_imperative';
import { g_pronounsCategory } from './categories/g_pronouns';
import { g_reflexiveCategory } from './categories/g_reflexive';
import { g_articles_nounsCategory } from './categories/g_articles_nouns';
import { g_prepositionsCategory } from './categories/g_prepositions';
import { g_adjectives_adverbsCategory } from './categories/g_adjectives_adverbs';
import { g_comparison_equalCategory } from './categories/g_comparison_equal';
import { g_comparison_degreeCategory } from './categories/g_comparison_degree';
import { g_comparison_advancedCategory } from './categories/g_comparison_advanced';
import { g_inf_nounCategory } from './categories/g_inf_noun';
import { g_inf_adjCategory } from './categories/g_inf_adj';
import { g_inf_advCategory } from './categories/g_inf_adv';
import { g_inf_advancedCategory } from './categories/g_inf_advanced';
import { g_wh_infCategory } from './categories/g_wh_inf';
import { g_gerundCategory } from './categories/g_gerund';
import { g_gerund_advancedCategory } from './categories/g_gerund_advanced';
import { g_present_part_modifierCategory } from './categories/g_present_part_modifier';
import { g_past_part_modifierCategory } from './categories/g_past_part_modifier';
import { g_relative_subjectCategory } from './categories/g_relative_subject';
import { g_relative_objectCategory } from './categories/g_relative_object';
import { g_relative_possessiveCategory } from './categories/g_relative_possessive';
import { g_relative_adverbCategory } from './categories/g_relative_adverb';
import { g_relative_whatCategory } from './categories/g_relative_what';
import { g_relative_nonrestrictiveCategory } from './categories/g_relative_nonrestrictive';
import { g_relative_compoundCategory } from './categories/g_relative_compound';
import { g_participial_clauseCategory } from './categories/g_participial_clause';
import { g_conjunction_coordCategory } from './categories/g_conjunction_coord';
import { g_conjunction_subCategory } from './categories/g_conjunction_sub';
import { g_noun_clauseCategory } from './categories/g_noun_clause';
import { g_conjunction_advancedCategory } from './categories/g_conjunction_advanced';
import { g_subjunctive_pastCategory } from './categories/g_subjunctive_past';
import { g_subjunctive_perfectCategory } from './categories/g_subjunctive_perfect';
import { g_wish_asifCategory } from './categories/g_wish_asif';
import { g_emphasis_inversionCategory } from './categories/g_emphasis_inversion';
import { g_reported_speechCategory } from './categories/g_reported_speech';
import { g_there_itCategory } from './categories/g_there_it';
import { g_svoc_infCategory } from './categories/g_svoc_inf';
import { g_perception_partCategory } from './categories/g_perception_part';
import { g_seemCategory } from './categories/g_seem';
import { g_appositionCategory } from './categories/g_apposition';
import { g_tag_questionCategory } from './categories/g_tag_question';
const REGISTERED_SETS = [
  // 🔰 0. BASIC (基礎固め)
  { categoryId: 'basic_find_verb', title: 'Step 1: 動詞(V)の発見', description: '長い文の中から「動詞」だけを見つけ出す特訓', problems: basicFindVerbCategory.problems },
  { categoryId: 'basic_remove_m', title: 'Step 2: 飾り(M)を捨てる', description: '前置詞のカタマリをなぞって除外する特訓', problems: basicRemoveMCategory.problems },
  { categoryId: 'basic_5patterns', title: 'Step 3: 5文型とM', description: '残った単語をS・O・Cに仕分ける総仕上げ', problems: basic5patternsCategory.problems },

  // 🟢 1. SUBJECT (主語) マスター
  { categoryId: 'subj_prep', title: 'Sub-1: 前置詞句の修飾', description: 'The boys in the park... のようにMを伴う主語', problems: subjectCategory.problems },
  { categoryId: 'subj_verbal', title: 'Sub-2: 準動詞の主語', description: 'To master English / Playing games... などのカタマリ', problems: subjVerbalCategory.problems },
  { categoryId: 'subj_clause', title: 'Sub-3: 名詞節の主語', description: 'That he is alive / What I need... などの節', problems: subjClauseCategory.problems },
  { categoryId: 'subj_it', title: 'Sub-4: 形式主語 (it)', description: 'It is true that... / It is hard to... などの構文', problems: subjItCategory.problems },
  { categoryId: 'subj_inversion', title: 'Sub-5: 倒置・無生物主語', description: '文頭のMに惑わされず、後ろに隠れたSを見つける特訓', problems: subjInversionCategory.problems },

  // 🟠 2. VERB (動詞) マスター
  { categoryId: 'verb_transitive', title: 'Sub-1: 自動詞と他動詞', description: '目的語をとるかどうかの見極め', problems: verbCategory.problems },
  { categoryId: 'verb_tense', title: 'Sub-2: 動詞のカタマリ（完了・進行形）', description: 'have been studying のように2語以上でセットになる動詞を見抜く', problems: verbTenseCategory.problems },
  { categoryId: 'verb_passive', title: 'Sub-3: 受動態のカタマリ', description: 'is known to / has been made などの受動態', problems: verbPassiveCategory.problems },
  { categoryId: 'verb_phrasal', title: 'Sub-4: 助動詞と群動詞', description: '句動詞 look forward to などを1つのVとしてなぞる', problems: verbPhrasalCategory.problems },

  // 🔵 3. OBJECT (目的語) マスター
  { categoryId: 'obj_svoo', title: 'Sub-1: 第4文型 (O1 / O2)', description: '「誰に(O1)」「何を(O2)」を正確に分ける', problems: objectCategory.problems },
  { categoryId: 'obj_verbal', title: 'Sub-2: 準動詞の目的語', description: '動詞の後に続く to do や ~ing のカタマリ', problems: objVerbalCategory.problems },
  { categoryId: 'obj_clause', title: 'Sub-3: 名詞節の目的語', description: 'that節 や 疑問詞節のカタマリ', problems: objClauseCategory.problems },
  { categoryId: 'obj_it', title: 'Sub-4: 形式目的語 (it)', description: 'find it easy to do のように、後ろの真目的語とリンクさせる', problems: objItCategory.problems },

  // 🟣 4. COMPLEMENT (補語) マスター
  { categoryId: 'comp_svc', title: 'Sub-1: 第2文型 (SVC)', description: '主語の状態・変化を表す形容詞・名詞', problems: complementCategory.problems },
  { categoryId: 'comp_svoc', title: 'Sub-2: 第5文型 (SVOC)', description: '目的語の役職や状態を表す名詞・形容詞', problems: compSvocCategory.problems },
  { categoryId: 'comp_causative', title: 'Sub-3: 知覚・使役動詞の補語', description: 'Oの後にくる 原形不定詞 や 分詞(ing/ed)', problems: compCausativeCategory.problems },
  { categoryId: 'comp_clause', title: 'Sub-4: 補語になる節・句', description: 'The problem is that... / My dream is to...', problems: compClauseCategory.problems },

  // 🟡 5. MODIFIER (修飾語) マスター
  { categoryId: 'mod_adj', title: 'Sub-1: 形容詞のカタマリ', description: '名詞を修飾する分詞・関係詞・同格のthat', problems: participleCategory.problems },
  { categoryId: 'mod_adv', title: 'Sub-2: 副詞のカタマリ', description: '動詞・文全体を修飾する前置詞句や副詞節', problems: modAdvCategory.problems },
  { categoryId: 'mod_participle', title: 'Sub-3: 分詞構文', description: 'Seeing the police... のように現れる副詞句', problems: modParticipleCategory.problems },
  { categoryId: 'mod_adj_extended', title: '形容詞句・関係詞の応用', description: '後置修飾・分詞・関係詞をより深く学ぶ', problems: modAdjCategory.problems },
  { categoryId: 'relative_clause', title: '関係詞節マスター', description: '関係代名詞・関係副詞のまとまりを見つける', problems: relativeClauseCategory.problems },
  { categoryId: 'g_be_verb', title: 'be動詞', description: 'be動詞の対象範囲をなぞる演習', problems: g_be_verbCategory.problems },
  { categoryId: 'g_present_simple', title: '一般動詞・現在形', description: '一般動詞・現在形の対象範囲をなぞる演習', problems: g_present_simpleCategory.problems },
  { categoryId: 'g_past_simple', title: '一般動詞・過去形', description: '一般動詞・過去形の対象範囲をなぞる演習', problems: g_past_simpleCategory.problems },
  { categoryId: 'g_future_forms', title: '未来表現', description: '未来表現の対象範囲をなぞる演習', problems: g_future_formsCategory.problems },
  { categoryId: 'g_present_progressive', title: '現在進行形', description: '現在進行形の対象範囲をなぞる演習', problems: g_present_progressiveCategory.problems },
  { categoryId: 'g_past_progressive', title: '過去進行形', description: '過去進行形の対象範囲をなぞる演習', problems: g_past_progressiveCategory.problems },
  { categoryId: 'g_present_perfect', title: '現在完了形', description: '現在完了形の対象範囲をなぞる演習', problems: g_present_perfectCategory.problems },
  { categoryId: 'g_perfect_progressive', title: '現在完了進行形', description: '現在完了進行形の対象範囲をなぞる演習', problems: g_perfect_progressiveCategory.problems },
  { categoryId: 'g_past_future_perfect', title: '過去完了・未来完了', description: '過去完了・未来完了の対象範囲をなぞる演習', problems: g_past_future_perfectCategory.problems },
  { categoryId: 'g_modal_basic', title: '助動詞の基本', description: '助動詞の基本の対象範囲をなぞる演習', problems: g_modal_basicCategory.problems },
  { categoryId: 'g_modal_perfect', title: '助動詞＋完了形', description: '助動詞＋完了形の対象範囲をなぞる演習', problems: g_modal_perfectCategory.problems },
  { categoryId: 'g_passive_advanced', title: '受動態の発展', description: '受動態の発展の対象範囲をなぞる演習', problems: g_passive_advancedCategory.problems },
  { categoryId: 'g_intransitive', title: '自動詞', description: '自動詞の対象範囲をなぞる演習', problems: g_intransitiveCategory.problems },
  { categoryId: 'g_transitive', title: '他動詞', description: '他動詞の対象範囲をなぞる演習', problems: g_transitiveCategory.problems },
  { categoryId: 'g_negative', title: '否定文', description: '否定文の対象範囲をなぞる演習', problems: g_negativeCategory.problems },
  { categoryId: 'g_questions', title: '疑問文・疑問詞', description: '疑問文・疑問詞の対象範囲をなぞる演習', problems: g_questionsCategory.problems },
  { categoryId: 'g_imperative', title: '命令文・感嘆文', description: '命令文・感嘆文の対象範囲をなぞる演習', problems: g_imperativeCategory.problems },
  { categoryId: 'g_pronouns', title: '代名詞・所有格', description: '代名詞・所有格の対象範囲をなぞる演習', problems: g_pronounsCategory.problems },
  { categoryId: 'g_reflexive', title: '再帰代名詞・代用表現', description: '再帰代名詞・代用表現の対象範囲をなぞる演習', problems: g_reflexiveCategory.problems },
  { categoryId: 'g_articles_nouns', title: '冠詞・名詞・数量', description: '冠詞・名詞・数量の対象範囲をなぞる演習', problems: g_articles_nounsCategory.problems },
  { categoryId: 'g_prepositions', title: '前置詞句', description: '前置詞句の対象範囲をなぞる演習', problems: g_prepositionsCategory.problems },
  { categoryId: 'g_adjectives_adverbs', title: '形容詞・副詞', description: '形容詞・副詞の対象範囲をなぞる演習', problems: g_adjectives_adverbsCategory.problems },
  { categoryId: 'g_comparison_equal', title: '比較・原級', description: '比較・原級の対象範囲をなぞる演習', problems: g_comparison_equalCategory.problems },
  { categoryId: 'g_comparison_degree', title: '比較級・最上級', description: '比較級・最上級の対象範囲をなぞる演習', problems: g_comparison_degreeCategory.problems },
  { categoryId: 'g_comparison_advanced', title: '比較の発展', description: '比較の発展の対象範囲をなぞる演習', problems: g_comparison_advancedCategory.problems },
  { categoryId: 'g_inf_noun', title: '不定詞・名詞的用法', description: '不定詞・名詞的用法の対象範囲をなぞる演習', problems: g_inf_nounCategory.problems },
  { categoryId: 'g_inf_adj', title: '不定詞・形容詞的用法', description: '不定詞・形容詞的用法の対象範囲をなぞる演習', problems: g_inf_adjCategory.problems },
  { categoryId: 'g_inf_adv', title: '不定詞・副詞的用法', description: '不定詞・副詞的用法の対象範囲をなぞる演習', problems: g_inf_advCategory.problems },
  { categoryId: 'g_inf_advanced', title: '不定詞の発展', description: '不定詞の発展の対象範囲をなぞる演習', problems: g_inf_advancedCategory.problems },
  { categoryId: 'g_wh_inf', title: '疑問詞＋to不定詞', description: '疑問詞＋to不定詞の対象範囲をなぞる演習', problems: g_wh_infCategory.problems },
  { categoryId: 'g_gerund', title: '動名詞', description: '動名詞の対象範囲をなぞる演習', problems: g_gerundCategory.problems },
  { categoryId: 'g_gerund_advanced', title: '動名詞の発展', description: '動名詞の発展の対象範囲をなぞる演習', problems: g_gerund_advancedCategory.problems },
  { categoryId: 'g_present_part_modifier', title: '現在分詞の名詞修飾', description: '現在分詞の名詞修飾の対象範囲をなぞる演習', problems: g_present_part_modifierCategory.problems },
  { categoryId: 'g_past_part_modifier', title: '過去分詞の名詞修飾', description: '過去分詞の名詞修飾の対象範囲をなぞる演習', problems: g_past_part_modifierCategory.problems },
  { categoryId: 'g_relative_subject', title: '関係代名詞・主格', description: '関係代名詞・主格の対象範囲をなぞる演習', problems: g_relative_subjectCategory.problems },
  { categoryId: 'g_relative_object', title: '関係代名詞・目的格', description: '関係代名詞・目的格の対象範囲をなぞる演習', problems: g_relative_objectCategory.problems },
  { categoryId: 'g_relative_possessive', title: '関係代名詞・所有格', description: '関係代名詞・所有格の対象範囲をなぞる演習', problems: g_relative_possessiveCategory.problems },
  { categoryId: 'g_relative_adverb', title: '関係副詞', description: '関係副詞の対象範囲をなぞる演習', problems: g_relative_adverbCategory.problems },
  { categoryId: 'g_relative_what', title: '関係代名詞 what', description: '関係代名詞 whatの対象範囲をなぞる演習', problems: g_relative_whatCategory.problems },
  { categoryId: 'g_relative_nonrestrictive', title: '関係詞・非制限用法', description: '関係詞・非制限用法の対象範囲をなぞる演習', problems: g_relative_nonrestrictiveCategory.problems },
  { categoryId: 'g_relative_compound', title: '複合関係詞', description: '複合関係詞の対象範囲をなぞる演習', problems: g_relative_compoundCategory.problems },
  { categoryId: 'g_participial_clause', title: '分詞構文の発展', description: '分詞構文の発展の対象範囲をなぞる演習', problems: g_participial_clauseCategory.problems },
  { categoryId: 'g_conjunction_coord', title: '等位接続詞・重文', description: '等位接続詞・重文の対象範囲をなぞる演習', problems: g_conjunction_coordCategory.problems },
  { categoryId: 'g_conjunction_sub', title: '従属接続詞・副詞節', description: '従属接続詞・副詞節の対象範囲をなぞる演習', problems: g_conjunction_subCategory.problems },
  { categoryId: 'g_noun_clause', title: '名詞節・間接疑問文', description: '名詞節・間接疑問文の対象範囲をなぞる演習', problems: g_noun_clauseCategory.problems },
  { categoryId: 'g_conjunction_advanced', title: '接続詞の発展', description: '接続詞の発展の対象範囲をなぞる演習', problems: g_conjunction_advancedCategory.problems },
  { categoryId: 'g_subjunctive_past', title: '仮定法過去', description: '仮定法過去の対象範囲をなぞる演習', problems: g_subjunctive_pastCategory.problems },
  { categoryId: 'g_subjunctive_perfect', title: '仮定法過去完了・発展', description: '仮定法過去完了・発展の対象範囲をなぞる演習', problems: g_subjunctive_perfectCategory.problems },
  { categoryId: 'g_wish_asif', title: 'wish・as if の仮定法', description: 'wish・as if の仮定法の対象範囲をなぞる演習', problems: g_wish_asifCategory.problems },
  { categoryId: 'g_emphasis_inversion', title: '強調・倒置', description: '強調・倒置の対象範囲をなぞる演習', problems: g_emphasis_inversionCategory.problems },
  { categoryId: 'g_reported_speech', title: '話法・時制の一致', description: '話法・時制の一致の対象範囲をなぞる演習', problems: g_reported_speechCategory.problems },
  { categoryId: 'g_there_it', title: 'There構文・形式主語', description: 'There構文・形式主語の対象範囲をなぞる演習', problems: g_there_itCategory.problems },
  { categoryId: 'g_svoc_inf', title: 'SVOC・O＋to不定詞', description: 'SVOC・O＋to不定詞の対象範囲をなぞる演習', problems: g_svoc_infCategory.problems },
  { categoryId: 'g_perception_part', title: '知覚・使役と分詞', description: '知覚・使役と分詞の対象範囲をなぞる演習', problems: g_perception_partCategory.problems },
  { categoryId: 'g_seem', title: 'seem・appear の構文', description: 'seem・appear の構文の対象範囲をなぞる演習', problems: g_seemCategory.problems },
  { categoryId: 'g_apposition', title: '同格のthat・同格', description: '同格のthat・同格の対象範囲をなぞる演習', problems: g_appositionCategory.problems },
  { categoryId: 'g_tag_question', title: '付加疑問・否定疑問', description: '付加疑問・否定疑問の対象範囲をなぞる演習', problems: g_tag_questionCategory.problems },
];
 
// カタログはここだけを情報源にする。メニュー、難易度、検索、復習で共用する。
export const CATALOG_GROUPS = [
  { id: 'BASIC', title: '基礎', subtitle: '動詞の発見と5文型', accent: 'rose' },
  { id: 'SUBJECT', title: '主語 S', subtitle: '長い主語・名詞節', accent: 'violet' },
  { id: 'VERB', title: '動詞 V', subtitle: '時制・受動態・群動詞', accent: 'amber' },
  { id: 'OBJECT', title: '目的語 O', subtitle: '目的語・準動詞・名詞節', accent: 'blue' },
  { id: 'COMPLEMENT', title: '補語 C', subtitle: '第2・第5文型', accent: 'emerald' },
  { id: 'MODIFIER', title: '修飾語 M', subtitle: '分詞・関係詞・副詞句', accent: 'cyan' },
  { id: 'CUSTOM', title: '先生の教材', subtitle: 'この端末で作成', accent: 'teal' },
];

const CATEGORY_GROUPS = {
  BASIC: ['basic_find_verb', 'basic_remove_m', 'basic_5patterns', 'g_negative', 'g_questions', 'g_imperative', 'g_pronouns', 'g_reflexive', 'g_articles_nouns', 'g_conjunction_coord', 'g_wish_asif', 'g_emphasis_inversion', 'g_tag_question'],
  SUBJECT: ['subj_prep', 'subj_verbal', 'subj_clause', 'subj_it', 'subj_inversion', 'g_relative_what', 'g_there_it'],
  VERB: ['verb_transitive', 'verb_tense', 'verb_passive', 'verb_phrasal', 'g_be_verb', 'g_present_simple', 'g_past_simple', 'g_future_forms', 'g_present_progressive', 'g_past_progressive', 'g_present_perfect', 'g_perfect_progressive', 'g_past_future_perfect', 'g_modal_basic', 'g_modal_perfect', 'g_passive_advanced', 'g_intransitive', 'g_transitive'],
  OBJECT: ['obj_svoo', 'obj_verbal', 'obj_clause', 'obj_it', 'g_inf_noun', 'g_wh_inf', 'g_gerund', 'g_gerund_advanced', 'g_noun_clause', 'g_reported_speech'],
  COMPLEMENT: ['comp_svc', 'comp_svoc', 'comp_causative', 'comp_clause', 'g_svoc_inf', 'g_perception_part', 'g_seem'],
  MODIFIER: ['mod_adj', 'mod_adv', 'mod_participle', 'mod_adj_extended', 'relative_clause', 'g_prepositions', 'g_adjectives_adverbs', 'g_comparison_equal', 'g_comparison_degree', 'g_comparison_advanced', 'g_inf_adj', 'g_inf_adv', 'g_inf_advanced', 'g_present_part_modifier', 'g_past_part_modifier', 'g_relative_subject', 'g_relative_object', 'g_relative_possessive', 'g_relative_adverb', 'g_relative_nonrestrictive', 'g_relative_compound', 'g_participial_clause', 'g_conjunction_sub', 'g_conjunction_advanced', 'g_subjunctive_past', 'g_subjunctive_perfect', 'g_apposition'],
  CUSTOM: ['custom'],
};

export const getCategoryGroup = (id) =>
  Object.keys(CATEGORY_GROUPS).find(group => CATEGORY_GROUPS[group].includes(id)) || 'CUSTOM';

export const getProblemLevel = (problem) => {
  if (problem && Number.isInteger(Number(problem.level)) &&
      Number(problem.level) >= 1 && Number(problem.level) <= 3) return Number(problem.level);
  const match = String(problem?.id || '').match(/-([bia])-\d+$/i);
  return match ? ({ b: 1, i: 2, a: 3 })[match[1].toLowerCase()] : 1;
};

const DETAILED_HINTS = {
  "g_be_verb": "be動詞をなぞってください。",
  "g_present_simple": "主節の一般動詞（現在形）をなぞってください。",
  "g_past_simple": "主節の一般動詞（過去形）をなぞってください。",
  "g_future_forms": "未来を表す助動詞・表現とその後の動詞をまとめてなぞってください。",
  "g_present_progressive": "現在進行形を作る be動詞と現在分詞をなぞってください。",
  "g_past_progressive": "過去進行形を作る be動詞と現在分詞をなぞってください。",
  "g_perfect_progressive": "have / has ＋ been ＋ 現在分詞のまとまりをなぞってください。",
  "g_modal_basic": "助動詞と後に続く動詞をなぞってください。",
  "g_modal_perfect": "助動詞 ＋ have ＋ 過去分詞をまとめてなぞってください。",
  "g_passive_advanced": "受動態を作る助動詞・be動詞・過去分詞のまとまりをなぞってください。",
  "g_intransitive": "直接目的語を取らない述語動詞をなぞってください。",
  "g_transitive": "直接目的語を取る述語動詞をなぞってください。",
  "g_negative": "否定語を含む述語動詞のまとまりをなぞってください。",
  "g_pronouns": "代名詞をなぞってください。",
  "g_reflexive": "再帰代名詞・代用表現・相互代名詞のまとまりをなぞってください。",
  "g_prepositions": "前置詞から始まる句全体をなぞってください。",
  "g_adjectives_adverbs": "名詞または動詞を修飾する形容詞・副詞のまとまりをなぞってください。",
  "g_comparison_equal": "原級の比較表現をなぞってください。比較対象は除きます（慣用表現は全体）。",
  "g_comparison_degree": "比較級＋than または the＋最上級をなぞってください。比較対象は除きます。",
  "g_inf_noun": "目的語になっている to不定詞句をなぞってください。",
  "g_inf_adj": "名詞を後ろから修飾する to不定詞句全体をなぞってください。",
  "g_inf_adv": "動作の目的を表す to不定詞句全体をなぞってください。",
  "g_inf_advanced": "to不定詞句（意味上の主語がある場合は for から）をなぞってください。",
  "g_wh_inf": "疑問詞＋to不定詞のまとまり全体をなぞってください。",
  "g_gerund": "目的語になっている動名詞句全体をなぞってください。",
  "g_gerund_advanced": "目的語になっている動名詞句全体（意味上の主語も含む）をなぞってください。",
  "g_present_part_modifier": "名詞を修飾する現在分詞・現在分詞句全体をなぞってください。",
  "g_past_part_modifier": "名詞を修飾する過去分詞・過去分詞句全体をなぞってください。",
  "g_relative_subject": "主格の関係代名詞から始まる関係詞節全体をなぞってください。",
  "g_relative_object": "目的格の関係代名詞節全体（関係代名詞が省略されていても）をなぞってください。",
  "g_relative_possessive": "whose から始まる関係詞節全体をなぞってください。",
  "g_relative_adverb": "関係副詞から始まる関係詞節全体をなぞってください。",
  "g_relative_nonrestrictive": "コンマで導かれる非制限用法の関係詞節全体をなぞってください。",
  "g_relative_compound": "複合関係詞から始まる節全体をなぞってください。",
  "g_participial_clause": "文頭の分詞構文全体をなぞってください。",
  "g_conjunction_coord": "2つの節をつなぐ等位接続詞をなぞってください。",
  "g_conjunction_sub": "従属接続詞が導く副詞節全体をなぞってください。",
  "g_noun_clause": "動詞の目的語となる名詞節（接続詞・疑問詞を含む）をなぞってください。",
  "g_conjunction_advanced": "条件・目的・譲歩などを示す従属節全体をなぞってください。",
  "g_subjunctive_past": "仮定の条件を示す if 節全体をなぞってください。",
  "g_subjunctive_perfect": "現実に反する仮定の条件を示す節・句全体をなぞってください。",
  "g_wish_asif": "wish または as if に続く仮定法の表現をなぞってください（as if は含める）。",
  "g_reported_speech": "話した・尋ねた内容を表す名詞節全体をなぞってください。",
  "g_there_it": "存在構文の主語または形式主語 it に対応する真主語をなぞってください。",
  "g_svoc_inf": "目的語の後の to不定詞句全体をなぞってください。",
  "g_perception_part": "目的語の動作・状態を表す分詞句をなぞってください。",
  "g_seem": "seem / appear の後の不定詞句、または that 節全体をなぞってください。",
  "g_apposition": "直前の名詞の内容を説明する同格の that 節全体をなぞってください。"
};
// 教材原本は変更せず、画面表示に必要な属性だけ補う。
export const PROBLEM_SETS = REGISTERED_SETS.map(category => ({
  ...category,
  groupId: getCategoryGroup(category.categoryId),
  problems: [...category.problems,...[...ADDITIONAL_TRACE_PRACTICE,...PRACTICE_EXPANSION].filter(item=>item.topic===category.categoryId).map(item=>item.problem)].map(problem=>prepareGrammarProblem(category.categoryId,{...problem,level:getProblemLevel(problem)},DETAILED_HINTS[category.categoryId])),
}));
