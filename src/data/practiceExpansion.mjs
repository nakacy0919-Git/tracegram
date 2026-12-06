// Original, classroom-ready practice. Brackets define the exact trace answer.
// Each row contains an English sentence, Japanese translation, and optional role.
const bank = [];
const add=(topics,hint,role,rows)=>{for(const topic of topics.split(' '))for(const [english,translation,override] of rows)bank.push({topic,hint,role:override||role,english,translation})};
add('basic_find_verb g_present_simple','文の中心になる現在形の動詞をなぞろう。','V (動詞)',[
 ['A small ferry [crosses] the river every morning.','小さな渡し船が毎朝川を渡る。'],
 ['The bakery [opens] at seven.','そのパン屋は7時に開く。'],
 ['Our neighbors [grow] vegetables.','近所の人たちは野菜を育てている。'],
 ['This machine [uses] solar energy.','この機械は太陽エネルギーを利用する。']]);
add('basic_remove_m g_prepositions mod_adv','場所・時を表す前置詞句をなぞろう。','M (修飾語)',[
 ['We waited [under the bridge.]','私たちは橋の下で待った。'],
 ['The concert begins [after lunch.]','コンサートは昼食後に始まる。'],
 ['A lantern hangs [above the entrance.]','入り口の上にランタンが下がっている。'],
 ['They walked [along the coast.]','彼らは海岸沿いを歩いた。']]);
add('basic_5patterns comp_svc','主語の状態や身分を表す補語をなぞろう。','C (補語)',[
 ['The soup smells [wonderful.]','そのスープはとてもいい香りがする。'],
 ['The sky became [dark.]','空が暗くなった。'],
 ['My cousin is [a pilot.]','いとこはパイロットだ。'],
 ['The village remained [quiet.]','村は静かなままだった。']]);
add('subj_prep','前置詞句も含めて主語全体をなぞろう。','S (主語)',[
 ['[The flowers on the balcony] need water.','ベランダの花には水が必要だ。'],
 ['[A house near the station] looks empty.','駅の近くの家は空き家のようだ。'],
 ['[The boxes beside the door] are heavy.','ドアのそばの箱は重い。'],
 ['[The path through the forest] leads to a lake.','森を通る小道は湖へ続いている。']]);
add('subj_verbal','文の主語となる不定詞句・動名詞句をなぞろう。','S (主語)',[
 ['[Learning a new language] takes time.','新しい言語を学ぶには時間がかかる。'],
 ['[To cross the desert alone] is dangerous.','一人で砂漠を横断するのは危険だ。'],
 ['[Keeping a diary] helps me reflect.','日記をつけることは振り返りに役立つ。'],
 ['[To admit a mistake] requires courage.','間違いを認めるには勇気が必要だ。']]);
add('subj_clause','文の主語になる名詞節をなぞろう。','S (主語)',[
 ['[Whether the bus will come] is uncertain.','バスが来るかどうかは不確かだ。'],
 ['[How she solved the puzzle] remains a mystery.','彼女がどうやって謎を解いたかは謎のままだ。'],
 ['[That the team won] surprised everyone.','チームが勝ったことが全員を驚かせた。'],
 ['[Why the alarm stopped] is unclear.','警報がなぜ止まったかは不明だ。']]);
add('subj_it g_there_it','形式主語 it に対応する真の主語をなぞろう。','S (真主語)',[
 ['It is useful [to keep a record.]','記録をつけることは役に立つ。'],
 ['It is unlikely [that the shop will open today.]','その店が今日開く可能性は低い。'],
 ['It was hard [to hear the announcement.]','アナウンスを聞き取るのは難しかった。'],
 ['It is wonderful [that you could join us.]','あなたが参加できて本当によかった。']]);
add('subj_inversion','動詞の後ろに置かれた主語をなぞろう。','S (主語)',[
 ['At the top of the hill stands [an old tower.]','丘の頂上に古い塔が立っている。'],
 ['Beside the window sat [a sleepy cat.]','窓のそばに眠そうな猫が座っていた。'],
 ['Into the room rushed [a group of children.]','部屋に子どもたちの一団が駆け込んだ。'],
 ['Beyond the village lies [a deep valley.]','村の向こうに深い谷がある。']]);
add('verb_transitive g_transitive g_past_simple','直接目的語を取る過去形の動詞をなぞろう。','V (動詞)',[
 ['We [packed] our bags yesterday.','私たちは昨日荷物を詰めた。'],
 ['She [repaired] the bicycle.','彼女は自転車を修理した。'],
 ['The guide [explained] the rules.','ガイドは規則を説明した。'],
 ['They [discovered] a new species.','彼らは新種を発見した。']]);
add('g_intransitive','直接目的語を取らない動詞をなぞろう。','V (自動詞)',[
 ['The hikers [rested] beside the stream.','ハイカーたちは小川のそばで休んだ。'],
 ['The snow [melted] quickly.','雪はすぐに溶けた。'],
 ['A bird [landed] on the roof.','鳥が屋根に降り立った。'],
 ['The baby [slept] peacefully.','赤ちゃんは安らかに眠った。']]);
add('verb_tense g_present_progressive','現在進行形の be動詞と ing形をなぞろう。','V (動詞)',[
 ['The students [are preparing] a presentation.','生徒たちは発表を準備している。'],
 ['I [am checking] the timetable.','私は時刻表を確認している。'],
 ['The chef [is chopping] onions.','料理人は玉ねぎを刻んでいる。'],
 ['We [are building] a model bridge.','私たちは橋の模型を作っている。']]);
add('verb_passive g_passive_advanced','受動態の動詞のまとまりをなぞろう。','V (受動態)',[
 ['The tickets [have been sold.]','チケットは売れてしまった。'],
 ['The road [is being repaired.]','道路は修理中だ。'],
 ['These files [must be stored] safely.','これらのファイルは安全に保管しなければならない。'],
 ['The results [will be announced] tomorrow.','結果は明日発表される。']]);
add('verb_phrasal','句動詞全体をなぞろう。','V (群動詞)',[
 ['Please [turn off] the lights.','明かりを消してください。'],
 ['We [ran into] an old friend.','私たちは旧友に偶然会った。'],
 ['They [look after] injured birds.','彼らはけがをした鳥の世話をする。'],
 ['She [gave up] her seat.','彼女は席を譲った。']]);
add('obj_svoo','第4文型で「何を」に当たる直接目的語をなぞろう。','O2 (直接目的語)',[
 ['The coach gave us [some advice.]','コーチは私たちに助言をくれた。'],
 ['I sent my aunt [a birthday card.]','私はおばに誕生日カードを送った。'],
 ['The guide showed them [a rare painting.]','ガイドは彼らに珍しい絵を見せた。'],
 ['My sister made me [a paper lantern.]','姉は私に紙のランタンを作ってくれた。']]);
add('obj_verbal g_inf_noun','動詞の目的語となる to不定詞句をなぞろう。','O (目的語)',[
 ['We hope [to visit the island.]','私たちはその島を訪れたいと思っている。'],
 ['She plans [to study marine biology.]','彼女は海洋生物学を学ぶ予定だ。'],
 ['He promised [to return the book.]','彼は本を返すと約束した。'],
 ['They agreed [to share the cost.]','彼らは費用を分担することに同意した。']]);
add('obj_clause g_noun_clause','動詞の目的語となる名詞節をなぞろう。','O (名詞節)',[
 ['I wonder [why the lights went out.]','なぜ明かりが消えたのだろう。'],
 ['We believe [that everyone can learn.]','誰もが学べると私たちは信じている。'],
 ['She asked [whether the train was late.]','彼女は列車が遅れているか尋ねた。'],
 ['He explained [how the machine works.]','彼は機械の仕組みを説明した。']]);
add('obj_it','形式目的語 it が指す真の目的語をなぞろう。','O (真目的語)',[
 ['I find it relaxing [to listen to the rain.]','雨音を聞くと落ち着く。'],
 ['We thought it important [to check the facts.]','事実を確認することが重要だと思った。'],
 ['She made it clear [that she needed help.]','彼女は助けが必要だとはっきり示した。'],
 ['They found it difficult [to reach an agreement.]','合意に達するのが難しいと分かった。']]);
add('comp_svoc','目的語の状態や身分を示す補語をなぞろう。','C (補語)',[
 ['Keep the water [warm.]','水を温かいままにしてください。'],
 ['They painted the fence [blue.]','彼らは柵を青く塗った。'],
 ['The team chose Maya [captain.]','チームはマヤを主将に選んだ。'],
 ['The music made everyone [calm.]','音楽は皆を落ち着かせた。']]);
add('comp_causative g_perception_part','目的語の動作・状態を表す分詞句をなぞろう。','C (補語)',[
 ['I saw a rabbit [running across the field.]','ウサギが野原を走るのを見た。'],
 ['We heard the wind [blowing through the trees.]','木々の間を風が吹くのが聞こえた。'],
 ['She had her watch [repaired.]','彼女は腕時計を修理してもらった。'],
 ['He found the window [broken.]','彼は窓が割れているのを見つけた。']]);
add('comp_clause','主語の内容を説明する補語全体をなぞろう。','C (補語)',[
 ['Our goal is [to reduce waste.]','私たちの目標はごみを減らすことだ。'],
 ['The question is [whether we can finish today.]','問題は今日終えられるかどうかだ。'],
 ['The good news is [that the library will reopen.]','よい知らせは図書館が再開することだ。'],
 ['Her hobby is [collecting postcards.]','彼女の趣味は絵はがきを集めることだ。']]);
add('mod_adj mod_adj_extended g_present_part_modifier','名詞を後ろから説明する現在分詞句をなぞろう。','M (修飾語)',[
 ['The man [selling fruit] smiled at us.','果物を売っている男性が私たちにほほ笑んだ。'],
 ['A boat [carrying tourists] passed by.','観光客を乗せた船が通り過ぎた。'],
 ['The girl [wearing a yellow scarf] waved.','黄色いスカーフを身につけた少女が手を振った。'],
 ['The dog [chasing a butterfly] is mine.','チョウを追いかけている犬は私の犬だ。']]);
add('mod_participle g_participial_clause','文頭の分詞構文全体をなぞろう。','M (分詞構文)',[
 ['[Hearing the bell,] we went inside.','ベルを聞いて私たちは中に入った。'],
 ['[Feeling tired,] she took a short break.','疲れを感じたので彼女は少し休憩した。'],
 ['[Having checked the map,] he chose another route.','地図を確認してから彼は別の道を選んだ。'],
 ['[Not knowing the answer,] I asked for help.','答えが分からなかったので助けを求めた。']]);
add('relative_clause g_relative_subject','主格の関係代名詞から始まる関係詞節をなぞろう。','M (関係詞節)',[
 ['The woman [who repairs clocks] lives nearby.','時計を修理する女性が近くに住んでいる。'],
 ['I met a student [who speaks Arabic.]','アラビア語を話す生徒に会った。'],
 ['The robot [that cleans the floor] needs charging.','床を掃除するロボットは充電が必要だ。'],
 ['We visited a farm [that grows olives.]','オリーブを栽培する農場を訪ねた。']]);
add('g_be_verb','主節の be動詞をなぞろう。','V (be動詞)',[
 ['The streets [are] quiet tonight.','今夜は通りが静かだ。'],
 ['I [am] ready for the trip.','私は旅行の準備ができている。'],
 ['The water [was] cold.','水は冷たかった。'],
 ['Those shoes [were] too small.','その靴は小さすぎた。']]);
add('g_future_forms','未来を表す動詞のまとまりをなぞろう。','V (未来)',[
 ['We [will meet] at the gate.','私たちは門で会う予定だ。'],
 ['She [is going to bake] bread tomorrow.','彼女は明日パンを焼く予定だ。'],
 ['They [will open] the new station next month.','彼らは来月新しい駅を開業する。'],
 ['I [am going to call] the hotel.','私はホテルに電話するつもりだ。']]);
add('g_past_progressive','過去進行形の be動詞と ing形をなぞろう。','V (過去進行形)',[
 ['We [were watching] the sunset at six.','6時に私たちは夕日を見ていた。'],
 ['He [was fixing] his bike when I arrived.','私が着いた時彼は自転車を直していた。'],
 ['The children [were drawing] maps.','子どもたちは地図を描いていた。'],
 ['I [was listening] to a podcast.','私はポッドキャストを聞いていた。']]);
add('g_present_perfect','現在完了の have / has と過去分詞をなぞろう。','V (現在完了)',[
 ['I [have lost] my key.','鍵をなくしてしまった。'],
 ['She [has visited] Kenya twice.','彼女はケニアを2回訪れたことがある。'],
 ['We [have lived] here for five years.','私たちはここに5年間住んでいる。'],
 ['The guests [have arrived.]','お客さんはもう到着した。']]);
add('g_perfect_progressive','現在完了進行形の have / has been と ing形をなぞろう。','V (現在完了進行形)',[
 ['They [have been studying] since breakfast.','彼らは朝食からずっと勉強している。'],
 ['She [has been swimming] for an hour.','彼女は1時間ずっと泳いでいる。'],
 ['I [have been looking] for my passport.','私はずっとパスポートを探している。'],
 ['It [has been raining] all afternoon.','午後ずっと雨が降っている。']]);
add('g_past_future_perfect','主節の過去完了または未来完了の動詞をなぞろう。','V (完了形)',[
 ['The train [had departed] before we arrived.','私たちが着く前に列車は出発していた。'],
 ['She [had finished] the report by noon.','彼女は正午までに報告書を完成させていた。'],
 ['By Friday, we [will have completed] the project.','金曜までにはプロジェクトを完成させているだろう。'],
 ['They [will have painted] the room by evening.','夕方までには部屋を塗り終えているだろう。']]);
add('g_modal_basic','助動詞と後に続く動詞をなぞろう。','V (助動詞)',[
 ['You [should check] the address.','住所を確認した方がいい。'],
 ['We [must protect] these wetlands.','私たちはこの湿地を守らなければならない。'],
 ['She [can solve] the problem.','彼女は問題を解くことができる。'],
 ['It [may snow] tonight.','今夜は雪が降るかもしれない。']]);
add('g_modal_perfect','助動詞・have・過去分詞をまとめてなぞろう。','V (助動詞＋完了)',[
 ['You [should have called] me.','私に電話すべきだったのに。'],
 ['He [must have missed] the bus.','彼はバスに乗り遅れたに違いない。'],
 ['They [might have taken] another road.','彼らは別の道を通ったかもしれない。'],
 ['She [could have won] the race.','彼女はそのレースに勝てたかもしれない。']]);
add('g_negative','否定語を含めて主節の動詞をなぞろう。','V (否定)',[
 ['She [does not eat] meat.','彼女は肉を食べない。'],
 ['We [did not expect] rain.','私たちは雨を予想していなかった。'],
 ['The shop [does not open] on Sundays.','その店は日曜日は営業しない。'],
 ['I [cannot find] my glasses.','眼鏡が見つからない。']]);
add('g_questions','文頭の疑問詞をなぞろう。','疑問詞',[
 ['[When] does the festival begin?','祭りはいつ始まりますか。'],
 ['[Which] train goes to the airport?','どの列車が空港へ行きますか。'],
 ['[Why] did the meeting end early?','会議はなぜ早く終わったのですか。'],
 ['[How] did you make this soup?','このスープをどうやって作ったのですか。']]);
add('g_imperative','命令文の動詞をなぞろう。否定の場合は否定語も含めよう。','命令文',[
 ['[Close] the window, please.','窓を閉めてください。'],
 ['[Do not feed] the animals.','動物に餌を与えないでください。'],
 ['[Bring] a notebook tomorrow.','明日ノートを持ってきてください。'],
 ['[Be] careful on the stairs.','階段では気をつけてください。']]);
add('g_pronouns','目的格の代名詞をなぞろう。','代名詞',[
 ['The teacher welcomed [them.]','先生は彼らを歓迎した。'],
 ['We invited [him] to dinner.','私たちは彼を夕食に招待した。'],
 ['Could you help [me?]','私を手伝ってくれませんか。'],
 ['The guide showed [us] the way.','ガイドが私たちに道を教えた。']]);
add('g_reflexive','再帰代名詞・相互代名詞をなぞろう。','代名詞',[
 ['She taught [herself] French.','彼女は独学でフランス語を学んだ。'],
 ['The children enjoyed [themselves.]','子どもたちは楽しく過ごした。'],
 ['We helped [each other] during the trip.','旅行中私たちは助け合った。'],
 ['He hurt [himself] while cooking.','彼は調理中にけがをした。']]);
add('g_articles_nouns','冠詞を含む単数名詞句をなぞろう。','名詞句',[
 ['She bought [an atlas.]','彼女は地図帳を買った。'],
 ['We saw [a rainbow.]','私たちは虹を見た。'],
 ['He carried [an umbrella.]','彼は傘を持っていた。'],
 ['They rented [a canoe.]','彼らはカヌーを借りた。']]);
add('g_adjectives_adverbs','動詞を修飾する副詞のまとまりをなぞろう。','M (副詞)',[
 ['The turtle moved [very slowly.]','カメはとてもゆっくり動いた。'],
 ['She answered [quite clearly.]','彼女はかなり明確に答えた。'],
 ['The children listened [carefully.]','子どもたちは注意深く聞いた。'],
 ['He spoke [surprisingly well.]','彼は驚くほど上手に話した。']]);
add('g_comparison_equal','as ～ as の比較部分をなぞろう。比較対象は除こう。','比較',[
 ['This desk is [as wide as] that one.','この机はあの机と同じくらい幅が広い。'],
 ['She sings [as beautifully as] her sister.','彼女は姉と同じくらい美しく歌う。'],
 ['The river is not [as deep as] the lake.','川は湖ほど深くない。'],
 ['He works [as carefully as] his partner.','彼は相棒と同じくらい注意深く作業する。']]);
add('g_comparison_degree','比較級＋than、または the＋最上級をなぞろう。比較対象は除こう。','比較',[
 ['This path is [shorter than] the other one.','この道はもう一方より短い。'],
 ['Maya is [the tallest] in her class.','マヤはクラスで一番背が高い。'],
 ['The second test was [easier than] the first.','2回目のテストは1回目より簡単だった。'],
 ['This is [the oldest] building in town.','これは町で一番古い建物だ。']]);
add('g_comparison_advanced','倍数表現と as ～ as をなぞろう。比較対象は除こう。','比較',[
 ['This box is [twice as heavy as] that one.','この箱はあの箱の2倍重い。'],
 ['The new hall is [three times as large as] the old one.','新しいホールは古いものの3倍広い。'],
 ['My route is [half as long as] yours.','私の経路はあなたの半分の長さだ。'],
 ['The blue tank is [twice as deep as] the red one.','青い水槽は赤いものの2倍深い。']]);
add('g_inf_adj','名詞を後ろから説明する to不定詞句をなぞろう。','M (不定詞)',[
 ['I have a letter [to write.]','書くべき手紙がある。'],
 ['We need a room [to practice in.]','練習するための部屋が必要だ。'],
 ['She found a friend [to travel with.]','彼女は一緒に旅行する友達を見つけた。'],
 ['He has many books [to return.]','彼には返すべき本がたくさんある。']]);
add('g_inf_adv','動作の目的を示す to不定詞句をなぞろう。','M (不定詞)',[
 ['She went to the market [to buy spices.]','彼女は香辛料を買うため市場へ行った。'],
 ['We stopped [to take a photo.]','私たちは写真を撮るため立ち止まった。'],
 ['He called [to confirm the booking.]','彼は予約を確認するために電話した。'],
 ['I opened the window [to let in some fresh air.]','新鮮な空気を入れるため窓を開けた。']]);
add('g_inf_advanced','意味上の主語 for ～ を含む不定詞句をなぞろう。','不定詞',[
 ['It is safe [for children to swim here.]','子どもがここで泳ぐのは安全だ。'],
 ['It is difficult [for me to lift this box.]','私がこの箱を持ち上げるのは難しい。'],
 ['It is essential [for everyone to wear a helmet.]','全員がヘルメットをかぶることは必須だ。'],
 ['It was unusual [for the lake to freeze.]','湖が凍るのは珍しいことだった。']]);
add('g_wh_inf','疑問詞＋to不定詞句をなぞろう。','O (不定詞)',[
 ['We learned [how to use the compass.]','コンパスの使い方を学んだ。'],
 ['She knows [where to buy tickets.]','彼女はどこで切符を買えばよいか知っている。'],
 ['I cannot decide [which bus to take.]','どのバスに乗るべきか決められない。'],
 ['He forgot [when to submit the form.]','彼はいつ書類を提出すべきか忘れた。']]);
add('g_gerund','目的語となる動名詞句をなぞろう。','O (動名詞)',[
 ['She enjoys [painting landscapes.]','彼女は風景画を描くのを楽しむ。'],
 ['We avoided [making unnecessary noise.]','私たちは余計な騒音を立てないようにした。'],
 ['He suggested [taking a short break.]','彼は少し休むことを提案した。'],
 ['I finished [packing my suitcase.]','スーツケースに荷物を詰め終えた。']]);
add('g_gerund_advanced','完了・受動の動名詞句全体をなぞろう。','O (動名詞)',[
 ['She denied [having broken the glass.]','彼女はガラスを割ったことを否定した。'],
 ['He dislikes [being interrupted.]','彼は話を遮られるのが嫌いだ。'],
 ['I regret [having missed the concert.]','コンサートに行けなかったことを後悔している。'],
 ['They appreciated [being invited to the event.]','彼らはイベントに招かれたことに感謝した。']]);
add('g_past_part_modifier','名詞を説明する過去分詞句をなぞろう。','M (過去分詞)',[
 ['The invitations [printed on recycled paper] look lovely.','再生紙に印刷された招待状はすてきだ。'],
 ['The bridge [built in 1920] is still in use.','1920年に建てられた橋は今も使われている。'],
 ['The bread [made with local flour] tastes great.','地元の小麦粉で作られたパンはおいしい。'],
 ['The photos [taken by the students] are on display.','生徒たちが撮った写真が展示されている。']]);
add('g_relative_object','目的格の関係詞節全体をなぞろう。省略にも注意しよう。','M (関係詞節)',[
 ['The song [that we heard] was beautiful.','私たちが聞いた歌は美しかった。'],
 ['The jacket [I bought yesterday] fits well.','昨日買った上着はぴったりだ。'],
 ['The film [which you recommended] was exciting.','あなたが勧めた映画はわくわくするものだった。'],
 ['The book [she borrowed] is on the table.','彼女が借りた本がテーブルにある。']]);
add('g_relative_possessive','whose から始まる関係詞節全体をなぞろう。','M (関係詞節)',[
 ['The woman [whose daughter plays violin] is a doctor.','娘がバイオリンを弾く女性は医師だ。'],
 ['I met a writer [whose books I admire.]','私が本を高く評価している作家に会った。'],
 ['The tree [whose branches broke] was very old.','枝が折れた木はとても古かった。'],
 ['The student [whose bag was missing] looked worried.','かばんがなくなった生徒は心配そうだった。']]);
add('g_relative_adverb','関係副詞から始まるまとまりをなぞろう。','M (関係詞節)',[
 ['This is the park [where we met.]','ここは私たちが出会った公園だ。'],
 ['I remember the morning [when the snow began.]','雪が降り始めた朝を覚えている。'],
 ['Tell me the reason [why you changed your mind.]','考えを変えた理由を教えてください。'],
 ['We visited the village [where my father grew up.]','父が育った村を訪ねた。']]);
add('g_relative_what','what が導く名詞節全体をなぞろう。','名詞節',[
 ['[What she discovered] amazed us.','彼女が発見したことは私たちを驚かせた。'],
 ['[What matters most] is kindness.','最も大切なことは親切さだ。'],
 ['I understand [what you mean.]','あなたの言いたいことは分かる。'],
 ['He showed me [what he had created.]','彼は自分が作ったものを私に見せた。']]);
add('g_relative_nonrestrictive','コンマで区切られた非制限用法の関係詞節をなぞろう。','M (関係詞節)',[
 ['My uncle, [who lives in Peru,] sent a letter.','ペルーに住む叔父が手紙を送った。'],
 ['The library, [which opened in May,] is popular.','その図書館は5月に開館し、人気がある。'],
 ['We visited Lisbon, [which is the capital of Portugal.]','リスボンを訪ねた。そこはポルトガルの首都だ。'],
 ['Ms. Chen, [who teaches biology,] led the tour.','生物を教えるチェン先生が見学を引率した。']]);
add('g_relative_compound','複合関係詞で始まる節全体をなぞろう。','複合関係詞',[
 ['[Whoever finishes first] can choose a seat.','最初に終えた人は誰でも席を選べる。'],
 ['Choose [whichever book you like.]','好きな本をどれでも選んでください。'],
 ['[Wherever you go,] keep your passport safe.','どこへ行ってもパスポートを安全に保ってください。'],
 ['You may eat [whatever is on the table.]','テーブルにあるものは何でも食べてよい。']]);
add('g_conjunction_coord','2つの節をつなぐ等位接続詞をなぞろう。','接続詞',[
 ['I wanted to join, [but] I was busy.','参加したかったが忙しかった。'],
 ['The sun came out, [so] we went outside.','日が差したので外に出た。'],
 ['She cooked dinner, [and] he washed the dishes.','彼女は夕食を作り、彼は皿を洗った。'],
 ['We can walk, [or] we can take a taxi.','歩いてもいいし、タクシーに乗ってもいい。']]);
add('g_conjunction_sub g_conjunction_advanced','従属接続詞で始まる副詞節全体をなぞろう。','M (副詞節)',[
 ['[Although it was cold,] we went hiking.','寒かったけれどハイキングに出かけた。'],
 ['We left early [because the weather was changing.]','天気が変わりつつあったので早く出発した。'],
 ['Take a map [so that you do not get lost.]','迷わないように地図を持っていきなさい。'],
 ['I will help you [as long as you ask.]','頼んでくれさえすれば手伝うよ。']]);
add('g_subjunctive_past','現在の事実と異なる仮定の if 節をなぞろう。','M (仮定法)',[
 ['[If I were taller,] I could reach the shelf.','もっと背が高ければ棚に手が届くのに。'],
 ['[If we lived closer,] we would meet more often.','もっと近くに住んでいれば頻繁に会うのに。'],
 ['[If the museum were open,] we could see the exhibition.','博物館が開いていればその展覧会を見られるのに。'],
 ['[If I had a boat,] I would explore the coast.','船があれば海岸を探検するのに。']]);
add('g_subjunctive_perfect','過去の事実と異なる仮定の if 節をなぞろう。','M (仮定法)',[
 ['[If I had set the alarm,] I would have arrived on time.','目覚ましをセットしていたら時間通りに着いただろう。'],
 ['[If she had studied more,] she could have passed.','もっと勉強していたら彼女は合格できただろう。'],
 ['[If we had checked the forecast,] we would have stayed home.','予報を確認していたら家にいただろう。'],
 ['[If he had worn a helmet,] he might have avoided injury.','ヘルメットを着用していたらけがを防げたかもしれない。']]);
add('g_wish_asif','wish の後の仮定法表現（as if の場合は as if から）をなぞろう。','仮定法',[
 ['I wish [I could play the piano.]','ピアノが弾けたらいいのに。'],
 ['She wishes [she had brought a coat.]','コートを持ってきていればよかったと彼女は思っている。'],
 ['She spends money [as if she were rich.]','彼女はお金持ちであるかのようにお金を使う。'],
 ['I wish [the festival were longer.]','祭りがもっと長ければいいのに。']]);
add('g_emphasis_inversion','倒置された助動詞・主語・動詞の部分をなぞろう。','倒置',[
 ['Never [have I felt] so excited.','こんなにわくわくしたことはない。'],
 ['Only then [did we notice] the mistake.','その時初めて私たちは間違いに気づいた。'],
 ['Rarely [does she miss] a class.','彼女が授業を休むことはめったにない。'],
 ['Seldom [do they travel] in winter.','彼らは冬に旅行することはめったにない。']]);
add('g_reported_speech','発言や質問の内容を表す名詞節全体をなぞろう。','O (名詞節)',[
 ['He said [that he was tired.]','彼は疲れていると言った。'],
 ['She told me [that the train had left.]','彼女は列車が出発したと私に言った。'],
 ['They asked [where we lived.]','彼らは私たちがどこに住んでいるか尋ねた。'],
 ['I asked her [whether she had finished.]','彼女に終わったかどうか尋ねた。']]);
add('g_svoc_inf','目的語の後の to不定詞句をなぞろう。','C (補語)',[
 ['The doctor advised me [to rest.]','医師は私に休むよう助言した。'],
 ['We invited them [to join the workshop.]','私たちは彼らをワークショップに招いた。'],
 ['She encouraged him [to try again.]','彼女は彼にもう一度挑戦するよう励ました。'],
 ['The teacher allowed us [to use a dictionary.]','先生は私たちに辞書を使うことを許可した。']]);
add('g_seem','seem / appear の後の to不定詞句、または that 節をなぞろう。','seem・appear',[
 ['She seems [to enjoy the lesson.]','彼女は授業を楽しんでいるようだ。'],
 ['They appear [to be waiting.]','彼らは待っているようだ。'],
 ['It seems [that the road is closed.]','道路は閉鎖されているようだ。'],
 ['He seems [to have forgotten the appointment.]','彼は約束を忘れてしまったようだ。']]);
add('g_apposition','直前の名詞の内容を説明する同格の that 節をなぞろう。','M (同格)',[
 ['The news [that the team had won] spread quickly.','チームが勝ったという知らせがすぐに広まった。'],
 ['The hope [that peace will return] remains strong.','平和が戻るという希望は今も強い。'],
 ['The fact [that he apologized] pleased her.','彼が謝ったという事実が彼女を喜ばせた。'],
 ['The belief [that learning never ends] inspires us.','学びは終わらないという信念が私たちを励ます。']]);
add('g_tag_question','文末の付加疑問部分をなぞろう。','付加疑問',[
 ['You know the way, [don’t you?]','道を知っていますよね。'],
 ['It is cold today, [isn’t it?]','今日は寒いですね。'],
 ['They did not leave, [did they?]','彼らは出発していませんよね。'],
 ['She can swim, [can’t she?]','彼女は泳げますよね。']]);
// Material is appended, never changes old question IDs or their saved learning history.
const counters=new Map();
export const PRACTICE_EXPANSION=bank.map(row=>{
 const i=(counters.get(row.topic)||0)+1;counters.set(row.topic,i);
 const tokens=[],targetIndices=[];let selected=false;
 for(const part of row.english.split(/(\[|\])/)){
  if(part==='['){selected=true;continue}if(part===']'){selected=false;continue}
  for(const word of part.trim().split(/\s+/).filter(Boolean)){if(selected)targetIndices.push(tokens.length);tokens.push(word.replace(/’/g,"'"))}
 }
 return {topic:row.topic,problem:{id:row.topic+'-practice26-'+i,tokens,targetIndices,targetRole:row.role,translation:row.translation,plainInstruction:row.hint,hint:row.hint,modifiedIndices:[],grammarPoints:[],level:tokens.length<=6?1:tokens.length<=11?2:3}};
});
