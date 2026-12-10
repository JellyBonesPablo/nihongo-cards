// 317 basic kanji (roughly JLPT N5–N4), in 21 sets from easiest to harder. Not tied to a textbook.
// Format per line: kanji | meaning | on-yomi | kun-yomi | example word | example reading | example meaning
window.KANJI_DATA = [
{ book: 1, lesson: 1, title: "Numbers & Money", items: `
一|one|イチ・イツ|ひと(つ)|一つ|ひとつ|one (thing)
二|two|ニ|ふた(つ)|二人|ふたり|two people
三|three|サン|みっ(つ)|三月|さんがつ|March
四|four|シ|よん・よ・よっ(つ)|四時|よじ|four o'clock
五|five|ゴ|いつ(つ)|五歳|ごさい|five years old
六|six|ロク|むっ(つ)|六百|ろっぴゃく|six hundred
七|seven|シチ|なな・なな(つ)|七時|しちじ|seven o'clock
八|eight|ハチ|やっ(つ)|八百|はっぴゃく|eight hundred
九|nine|ク・キュウ|ここの(つ)|九時|くじ|nine o'clock
十|ten|ジュウ・ジッ|とお|十日|とおか|the tenth day
百|hundred|ヒャク・ビャク・ピャク||三百|さんびゃく|three hundred
千|thousand|セン・ゼン|ち|三千|さんぜん|three thousand
万|ten thousand|マン||一万円|いちまんえん|10,000 yen
円|yen; circle|エン|まる(い)|百円|ひゃくえん|100 yen
時|time; o'clock|ジ|とき|時間|じかん|time; hours
` },
{ book: 1, lesson: 2, title: "Days & Places", items: `
日|day; sun|ニチ・ニ・ジツ|ひ・び・か|日本|にほん|Japan
本|book; origin|ホン・ボン・ポン|もと|本|ほん|book
人|person|ジン・ニン|ひと|日本人|にほんじん|Japanese person
月|moon; month|ゲツ・ガツ|つき|月曜日|げつようび|Monday
火|fire|カ|ひ|火曜日|かようび|Tuesday
水|water|スイ|みず|水曜日|すいようび|Wednesday
木|tree|モク|き|木曜日|もくようび|Thursday
金|gold; money|キン|かね|お金|おかね|money
土|soil|ド|つち|土曜日|どようび|Saturday
曜|day of the week|ヨウ||日曜日|にちようび|Sunday
上|up; above|ジョウ|うえ・あ(がる)|上|うえ|top; above
下|down; below|カ|した・くだ(さい)・さ(がる)|地下鉄|ちかてつ|subway
中|middle; inside|チュウ・ジュウ|なか|中国|ちゅうごく|China
半|half|ハン|なか(ば)|三時半|さんじはん|half past three
` },
{ book: 1, lesson: 3, title: "Nature & People", items: `
山|mountain|サン|やま|富士山|ふじさん|Mt. Fuji
川|river|セン|かわ|川|かわ|river
元|origin|ゲン・ガン|もと|元気|げんき|healthy; energetic
気|spirit; air|キ||天気|てんき|weather
天|heaven; sky|テン||天気予報|てんきよほう|weather forecast
私|I; private|シ|わたし|私|わたし|I
今|now|コン|いま|今日|きょう|today
田|rice field|デン|た・だ|山田さん|やまださん|Mr./Ms. Yamada
女|woman|ジョ|おんな|女の人|おんなのひと|woman
男|man|ダン・ナン|おとこ|男の人|おとこのひと|man
見|see|ケン|み(る)|見物|けんぶつ|sightseeing
行|go|コウ・ギョウ|い(く)・おこな(う)|旅行|りょこう|travel
食|eat|ショク|た(べる)|食べ物|たべもの|food
飲|drink|イン|の(む)|飲み物|のみもの|drink
` },
{ book: 1, lesson: 4, title: "Directions & School", items: `
東|east|トウ|ひがし|東京|とうきょう|Tokyo
西|west|セイ・サイ|にし|西口|にしぐち|west exit
南|south|ナン|みなみ|南口|みなみぐち|south exit
北|north|ホク・ボク|きた|北海道|ほっかいどう|Hokkaido
口|mouth; exit|コウ|くち・ぐち|出口|でぐち|exit
出|exit; go out|シュツ|で(る)・だ(す)|出かける|でかける|to go out
右|right|ウ・ユウ|みぎ|右|みぎ|right
左|left|サ|ひだり|左|ひだり|left
分|minute; divide; understand|フン・プン・ブン|わ(かる)|五分|ごふん|five minutes
先|ahead; previous|セン|さき|先生|せんせい|teacher
生|life; birth|セイ・ショウ|う(まれる)・い(きる)|学生|がくせい|student
大|big|ダイ・タイ|おお(きい)|大学|だいがく|university
学|learning|ガク|まな(ぶ)|学校|がっこう|school
外|outside|ガイ|そと|外国|がいこく|foreign country
国|country|コク・ゴク|くに|国|くに|country
` },
{ book: 1, lesson: 5, title: "Family & Work", items: `
京|capital|キョウ||京都|きょうと|Kyoto
子|child|シ|こ|子供|こども|child
小|small|ショウ|ちい(さい)・こ|小学校|しょうがっこう|elementary school
会|meet; association|カイ|あ(う)|会社|かいしゃ|company
社|company; shrine|シャ・ジャ|やしろ|社長|しゃちょう|company president
父|father|フ|ちち・とう|お父さん|おとうさん|father
母|mother|ボ|はは・かあ|お母さん|おかあさん|mother
高|high; expensive|コウ|たか(い)|高校|こうこう|high school
校|school|コウ||学校|がっこう|school
毎|every|マイ||毎日|まいにち|every day
語|word; language|ゴ|かた(る)|日本語|にほんご|Japanese language
文|sentence; writing|ブン・モン||文学|ぶんがく|literature
帰|return|キ|かえ(る)|帰国|きこく|returning to one's country
入|enter|ニュウ|はい(る)・い(れる)|入口|いりぐち|entrance
` },
{ book: 1, lesson: 6, title: "Work & News", items: `
員|member|イン||会社員|かいしゃいん|office worker
新|new|シン|あたら(しい)|新聞|しんぶん|newspaper
聞|hear; ask|ブン|き(く)|新聞|しんぶん|newspaper
作|make|サク|つく(る)|作文|さくぶん|essay
仕|serve|シ||仕事|しごと|job
事|thing; matter|ジ|こと|事|こと|thing; matter
電|electricity|デン||電話|でんわ|telephone
車|car|シャ|くるま|電車|でんしゃ|train
休|rest|キュウ|やす(む)|休み|やすみ|holiday; day off
言|say|ゲン・ゴン|い(う)|言葉|ことば|word; language
読|read|ドク|よ(む)|読書|どくしょ|reading books
思|think|シ|おも(う)|思い出|おもいで|memory
次|next|ジ|つぎ|次|つぎ|next
何|what|カ|なに・なん|何時|なんじ|what time
` },
{ book: 1, lesson: 7, title: "Time & Talk", items: `
午|noon|ゴ||午前|ごぜん|a.m.
後|after; behind|ゴ・コウ|あと・うし(ろ)|午後|ごご|p.m.
前|before; front|ゼン|まえ|名前|なまえ|name
名|name|メイ・ミョウ|な|有名|ゆうめい|famous
白|white|ハク|しろ(い)|白い|しろい|white
雨|rain|ウ|あめ|大雨|おおあめ|heavy rain
書|write|ショ|か(く)|辞書|じしょ|dictionary
友|friend|ユウ|とも|友だち|ともだち|friend
間|interval; between|カン|あいだ|時間|じかん|time; hours
家|house; family|カ・ケ|いえ・うち|家族|かぞく|family
話|talk; story|ワ|はな(す)・はなし|電話|でんわ|telephone
少|few; little|ショウ|すく(ない)・すこ(し)|少し|すこし|a little
古|old|コ|ふる(い)|古い|ふるい|old (things)
知|know|チ|し(る)|知っている|しっている|to know
来|come|ライ|く(る)|来年|らいねん|next year
` },
{ book: 1, lesson: 8, title: "Town & Travel", items: `
住|live|ジュウ|す(む)|住所|じゅうしょ|address
正|correct|セイ・ショウ|ただ(しい)|お正月|おしょうがつ|New Year
年|year|ネン|とし|去年|きょねん|last year
売|sell|バイ|う(る)|売店|ばいてん|stall; kiosk
買|buy|バイ|か(う)|買い物|かいもの|shopping
町|town|チョウ|まち|町|まち|town
長|long; chief|チョウ|なが(い)|社長|しゃちょう|company president
道|road; way|ドウ|みち|北海道|ほっかいどう|Hokkaido
雪|snow|セツ|ゆき|大雪|おおゆき|heavy snow
立|stand|リツ|た(つ)|国立|こくりつ|national
自|self|ジ|みずか(ら)|自転車|じてんしゃ|bicycle
夜|night|ヤ|よる・よ|今夜|こんや|tonight
朝|morning|チョウ|あさ|毎朝|まいあさ|every morning
持|hold|ジ|も(つ)|お金持ち|おかねもち|rich person
` },
{ book: 1, lesson: 9, title: "Letters & Places", items: `
手|hand|シュ|て|切手|きって|postage stamp
紙|paper|シ|かみ|手紙|てがみ|letter
好|like|コウ|す(き)|大好き|だいすき|love; really like
近|near|キン|ちか(い)|近所|きんじょ|neighborhood
明|bright|メイ|あか(るい)|説明|せつめい|explanation
病|illness|ビョウ|やまい|病気|びょうき|illness
院|institution|イン||病院|びょういん|hospital
映|reflect; project|エイ|うつ(る)|映画|えいが|movie
画|picture; stroke|ガ・カク||映画|えいが|movie
歌|song|カ|うた・うた(う)|歌手|かしゅ|singer
市|city; market|シ|いち|市役所|しやくしょ|city hall
所|place|ショ|ところ・どころ|台所|だいどころ|kitchen
勉|endeavor|ベン||勉強|べんきょう|study
強|strong|キョウ|つよ(い)|強い|つよい|strong
有|exist; have|ユウ|あ(る)|有名|ゆうめい|famous
旅|travel|リョ|たび|旅行|りょこう|travel
` },
{ book: 1, lesson: 10, title: "Old Stories", items: `
昔|old times|セキ|むかし|昔話|むかしばなし|folk tale
々|(repetition mark)|||時々|ときどき|sometimes
神|god; spirit|シン・ジン|かみ|神社|じんじゃ|shrine
早|early|ソウ|はや(い)|早く|はやく|early; quickly
起|wake up|キ|お(きる)・お(こす)|起きる|おきる|to get up
牛|cow|ギュウ|うし|牛乳|ぎゅうにゅう|milk
使|use|シ|つか(う)|大使館|たいしかん|embassy
働|work|ドウ|はたら(く)|働く|はたらく|to work
連|take along|レン|つ(れる)|連れて行く|つれていく|to take (someone)
別|separate|ベツ|わか(れる)|別に|べつに|not particularly
度|degrees; times|ド||今度|こんど|next time
赤|red|セキ|あか(い)|赤ちゃん|あかちゃん|baby
青|blue|セイ|あお(い)|青い|あおい|blue
色|color|ショク・シキ|いろ|景色|けしき|scenery
` },
{ book: 2, lesson: 11, title: "Food & Airports", items: `
物|thing|ブツ・モツ|もの|動物|どうぶつ|animal
鳥|bird|チョウ|とり|焼き鳥|やきとり|grilled chicken skewers
料|fee; materials|リョウ||料理|りょうり|cooking; cuisine
理|reason; logic|リ||無理|むり|impossible; unreasonable
特|special|トク||特に|とくに|especially
安|cheap; peaceful|アン|やす(い)|安心|あんしん|relief; peace of mind
飯|meal; cooked rice|ハン|めし|ご飯|ごはん|rice; meal
肉|meat|ニク||牛肉|ぎゅうにく|beef
悪|bad|アク|わる(い)|悪い|わるい|bad
体|body|タイ|からだ|体|からだ|body
同|same|ドウ|おな(じ)|同じ|おなじ|same
着|wear; arrive|チャク|き(る)・つ(く)|着物|きもの|kimono
空|sky; empty|クウ|そら・あ(く)|空港|くうこう|airport
港|port|コウ|みなと|空港|くうこう|airport
昼|noon|チュウ|ひる|昼ご飯|ひるごはん|lunch
海|sea|カイ|うみ|海外|かいがい|overseas
` },
{ book: 2, lesson: 12, title: "Family & Music", items: `
彼|he|ヒ|かれ|彼女|かのじょ|she; girlfriend
代|generation; fee|ダイ|か(わる)|電気代|でんきだい|electricity bill
留|stay|リュウ|と(める)|留学生|りゅうがくせい|international student
族|family; tribe|ゾク||家族|かぞく|family
親|parent; intimate|シン|おや|両親|りょうしん|parents
切|cut|セツ|き(る)|大切|たいせつ|important; precious
英|England; excellent|エイ||英語|えいご|English
店|store|テン|みせ|店員|てんいん|store clerk
去|leave; past|キョ・コ|さ(る)|去年|きょねん|last year
急|hurry; sudden|キュウ|いそ(ぐ)|急行|きゅうこう|express (train)
乗|ride|ジョウ|の(る)|乗り物|のりもの|vehicle
当|hit; this|トウ|あ(たる)|本当|ほんとう|truth; really
音|sound|オン|おと|音楽|おんがく|music
楽|fun; music|ガク・ラク|たの(しい)|楽しい|たのしい|fun
医|medicine; doctor|イ||医者|いしゃ|doctor
者|person|シャ|もの|学者|がくしゃ|scholar
` },
{ book: 2, lesson: 13, title: "Travel & Places", items: `
死|death|シ|し(ぬ)|死ぬ|しぬ|to die
意|mind; meaning|イ||意味|いみ|meaning
味|taste|ミ|あじ|味|あじ|taste; flavor
注|pour; note|チュウ|そそ(ぐ)|注意|ちゅうい|caution; warning
夏|summer|カ|なつ|夏休み|なつやすみ|summer vacation
魚|fish|ギョ|さかな|金魚|きんぎょ|goldfish
寺|temple|ジ|てら|お寺|おてら|temple
広|wide|コウ|ひろ(い)|広島|ひろしま|Hiroshima
足|foot; leg; suffice|ソク|あし・た(りる)|足|あし|foot; leg
転|roll; turn|テン|ころ(ぶ)|運転|うんてん|driving
借|borrow|シャク|か(りる)|借りる|かりる|to borrow
走|run|ソウ|はし(る)|走る|はしる|to run
建|build|ケン|た(てる)|建物|たてもの|building
地|ground|チ・ジ||地図|ちず|map
場|place|ジョウ|ば|駐車場|ちゅうしゃじょう|parking lot
通|pass through; commute|ツウ|とお(る)・かよ(う)|通う|かよう|to commute
` },
{ book: 2, lesson: 14, title: "World & Study", items: `
供|offer; companion|キョウ|とも・ども|子供|こども|child
世|world; generation|セ・セイ|よ|世界|せかい|world
界|world; boundary|カイ||世界|せかい|world
全|all|ゼン|まった(く)|全部|ぜんぶ|all
部|part; section|ブ||部屋|へや|room
始|begin|シ|はじ(める)・はじ(まる)|始める|はじめる|to begin
週|week|シュウ||毎週|まいしゅう|every week
以|by means of; compared with|イ||以外|いがい|other than
考|think|コウ|かんが(える)|考える|かんがえる|to think; consider
開|open|カイ|あ(ける)・ひら(く)|開ける|あける|to open
屋|shop; roof|オク|や|本屋|ほんや|bookstore
方|direction; person|ホウ|かた|読み方|よみかた|how to read
運|carry; luck|ウン|はこ(ぶ)|運動|うんどう|exercise
動|move|ドウ|うご(く)|動物|どうぶつ|animal
教|teach|キョウ|おし(える)|教室|きょうしつ|classroom
室|room|シツ||教室|きょうしつ|classroom
` },
{ book: 2, lesson: 15, title: "Life Events", items: `
歳|age; years old|サイ||二十歳|はたち|twenty years old
習|learn|シュウ|なら(う)|練習|れんしゅう|practice
主|master; main|シュ|ぬし・おも|主人|しゅじん|husband; owner
結|tie; bind|ケツ|むす(ぶ)|結婚|けっこん|marriage
婚|marriage|コン||結婚式|けっこんしき|wedding ceremony
集|gather|シュウ|あつ(める)・あつ(まる)|集める|あつめる|to collect
発|departure; emit|ハツ・ハッ||発表|はっぴょう|presentation
表|express; surface|ヒョウ|おもて・あらわ(す)|表|ひょう|table; chart
品|goods|ヒン|しな|品物|しなもの|goods; article
字|character; letter|ジ||漢字|かんじ|kanji
活|lively; activity|カツ||生活|せいかつ|life; living
写|copy|シャ|うつ(す)|写真|しゃしん|photograph
真|true|シン|ま|写真|しゃしん|photograph
歩|walk|ホ・ポ|ある(く)|散歩|さんぽ|walk; stroll
野|field|ヤ|の|野菜|やさい|vegetable
` },
{ book: 2, lesson: 16, title: "Classes & Exams", items: `
目|eye|モク|め|目的|もくてき|purpose
的|target; -ic|テキ|まと|目的|もくてき|purpose
力|power|リョク・リキ|ちから|力|ちから|power; strength
洋|ocean; Western|ヨウ||洋服|ようふく|clothes (Western)
服|clothes|フク||服|ふく|clothes
堂|hall|ドウ||食堂|しょくどう|cafeteria
授|give; teach|ジュ|さず(ける)|授業|じゅぎょう|class
業|business; vocation|ギョウ||授業|じゅぎょう|class
試|try; test|シ|こころ(みる)|試験|しけん|exam
験|test; effect|ケン||試験|しけん|exam
貸|lend|タイ|か(す)|貸す|かす|to lend
図|drawing; map|ズ・ト||図書館|としょかん|library
館|large building|カン||図書館|としょかん|library
終|end|シュウ|お(わる)|終わる|おわる|to end
宿|lodge|シュク|やど|宿題|しゅくだい|homework
題|topic; title|ダイ||問題|もんだい|problem; question
` },
{ book: 2, lesson: 17, title: "Seasons & Research", items: `
春|spring|シュン|はる|春休み|はるやすみ|spring break
秋|autumn|シュウ|あき|秋|あき|autumn
冬|winter|トウ|ふゆ|冬休み|ふゆやすみ|winter vacation
花|flower|カ|はな|花火|はなび|fireworks
様|honorable Mr./Ms.|ヨウ|さま|お客様|おきゃくさま|customer; guest
不|not; un-|フ・ブ||不便|ふべん|inconvenient
姉|older sister|シ|あね|お姉さん|おねえさん|older sister
兄|older brother|キョウ・ケイ|あに|お兄さん|おにいさん|older brother
漢|China; Chinese|カン||漢字|かんじ|kanji
卒|graduate|ソツ||卒業|そつぎょう|graduation
工|craft; construction|コウ・ク||工学|こうがく|engineering
研|sharpen; study|ケン|と(ぐ)|研究|けんきゅう|research
究|research|キュウ|きわ(める)|研究|けんきゅう|research
質|quality|シツ||質問|しつもん|question
問|question|モン|と(う)|問題|もんだい|problem; question
多|many|タ|おお(い)|多い|おおい|many; a lot
` },
{ book: 2, lesson: 18, title: "Shopping & Feelings", items: `
皿|plate; dish|ベイ|さら|お皿|おさら|plate
声|voice|セイ|こえ|声|こえ|voice
茶|tea|チャ・サ||お茶|おちゃ|green tea
止|stop|シ|と(まる)・と(める)|中止|ちゅうし|cancellation
枚|(counter for flat things)|マイ||一枚|いちまい|one (sheet)
両|both|リョウ||両親|りょうしん|parents
無|nothing; without|ム・ブ|な(い)|無料|むりょう|free of charge
払|pay|フツ|はら(う)|払う|はらう|to pay
心|heart; mind|シン|こころ|心配|しんぱい|worry
笑|laugh|ショウ|わら(う)|笑う|わらう|to laugh
絶|discontinue; absolutely|ゼツ|た(える)|絶対に|ぜったいに|definitely
対|opposite; versus|タイ・ツイ||反対|はんたい|opposition
痛|pain|ツウ|いた(い)|頭痛|ずつう|headache
最|most|サイ|もっと(も)|最近|さいきん|recently
続|continue|ゾク|つづ(く)・つづ(ける)|続ける|つづける|to continue
` },
{ book: 2, lesson: 19, title: "Weather & Life", items: `
信|trust; believe|シン||信じる|しんじる|to believe
経|pass through; manage|ケイ|へ(る)|経済|けいざい|economy
台|stand; (machine counter)|ダイ・タイ||台風|たいふう|typhoon
風|wind; style|フウ・フ|かぜ|台風|たいふう|typhoon
犬|dog|ケン|いぬ|子犬|こいぬ|puppy
重|heavy|ジュウ|おも(い)|重い|おもい|heavy
初|first|ショ|はじ(め)・はじ(めて)|初めて|はじめて|for the first time
若|young|ジャク|わか(い)|若い|わかい|young
送|send|ソウ|おく(る)|送る|おくる|to send
幸|happiness|コウ|しあわ(せ)|幸せ|しあわせ|happy
計|measure; plan|ケイ|はか(る)|時計|とけい|clock; watch
遅|late; slow|チ|おそ(い)|遅刻|ちこく|being late
配|distribute|ハイ|くば(る)|心配|しんぱい|worry
弟|younger brother|ダイ・テイ|おとうと|兄弟|きょうだい|siblings
妹|younger sister|マイ|いもうと|姉妹|しまい|sisters
` },
{ book: 2, lesson: 20, title: "Records & Directions", items: `
記|record; write down|キ|しる(す)|日記|にっき|diary
銀|silver|ギン||銀行|ぎんこう|bank
回|times; turn|カイ|まわ(る)|今回|こんかい|this time
夕|evening|セキ|ゆう|夕方|ゆうがた|evening
黒|black|コク|くろ(い)|黒い|くろい|black
用|use; business|ヨウ|もち(いる)|用事|ようじ|errand; business
守|protect; keep|シュ|まも(る)|留守|るす|being away from home
末|end|マツ|すえ|週末|しゅうまつ|weekend
待|wait|タイ|ま(つ)|待つ|まつ|to wait
残|remain|ザン|のこ(る)|残念|ざんねん|regrettable; too bad
番|number; turn|バン||番号|ばんごう|number
駅|station|エキ||駅員|えきいん|station attendant
説|explain; theory|セツ|と(く)|小説|しょうせつ|novel
案|plan; idea|アン||案内|あんない|guidance; guide
内|inside|ナイ|うち|案内|あんない|guidance; guide
忘|forget|ボウ|わす(れる)|忘れ物|わすれもの|lost article
` },
{ book: 2, lesson: 21, title: "Feelings & Change", items: `
顔|face|ガン|かお|笑顔|えがお|smiling face
情|feeling; emotion|ジョウ|なさ(け)|表情|ひょうじょう|facial expression
怒|anger|ド|おこ(る)|怒る|おこる|to get angry
変|change; strange|ヘン|か(わる)・か(える)|大変|たいへん|tough; terrible
相|mutual; partner|ソウ・ショウ|あい|相談|そうだん|consultation
横|side; horizontal|オウ|よこ|横|よこ|side
比|compare|ヒ|くら(べる)|比べる|くらべる|to compare
化|change; -ization|カ・ケ|ば(ける)|文化|ぶんか|culture
違|differ|イ|ちが(う)|違う|ちがう|to be different; wrong
悲|sad|ヒ|かな(しい)|悲しい|かなしい|sad
調|investigate; tone|チョウ|しら(べる)|調子|ちょうし|condition
査|investigate|サ||調査|ちょうさ|investigation; survey
果|fruit; result|カ|は(たす)|結果|けっか|result
感|feeling|カン||感じる|かんじる|to feel
答|answer|トウ|こた(える)|答え|こたえ|answer
` }
];
