// Minna no Nihongo Shokyū I & II grammar points, by lesson (1–50).
// Format per line: pattern | meaning / usage | example (Japanese) | example (English)
window.GRAMMAR_DATA = [
{ book: 1, lesson: 1, title: "はじめまして", items: `
N₁ は N₂ です|N₁ is N₂ (は marks the topic)|わたしはマイク・ミラーです。|I am Mike Miller.
N₁ は N₂ じゃ（では）ありません|N₁ is not N₂|サントスさんは学生じゃありません。|Mr. Santos is not a student.
S か|question marker|ミラーさんはアメリカ人ですか。|Are you American, Mr. Miller?
N も|N also; too|わたしも会社員です。|I'm a company employee, too.
N₁ の N₂|N₂ of / belonging to N₁|ミラーさんはIMCの社員です。|Mr. Miller is an IMC employee.
` },
{ book: 1, lesson: 2, title: "ほんの気持ちです", items: `
これ／それ／あれ|this / that / that over there (pronouns)|これは辞書です。|This is a dictionary.
この／その／あの N|this / that / that ... over there + noun|この本はわたしのです。|This book is mine.
そうです／そうじゃありません|Yes, it is. / No, it isn't.|「それはテレホンカードですか。」「はい、そうです。」|"Is that a phone card?" "Yes, it is."
S₁ か、S₂ か|Is it S₁ or S₂? (alternative question)|それは「９」ですか、「７」ですか。|Is that a 9 or a 7?
N₁ の N₂ (content)|N₂ about N₁; N₂ of N₁ (content)|これはコンピューターの本です。|This is a book about computers.
N の (replacing a noun)|the one belonging to N|あれはだれのかばんですか。― 佐藤さんのです。|Whose bag is that? — It's Ms. Sato's.
` },
{ book: 1, lesson: 3, title: "これをください", items: `
ここ／そこ／あそこ は N です|here / there / over there is N|ここは食堂です。|This is the dining hall.
N は place です|N is at/in (place)|電話はあそこです。|The telephone is over there.
どこ／どちら|where (どちら is polite)|トイレはどこですか。|Where is the toilet?
N₁ の N₂ (origin)|N₂ made in / by N₁|これは日本のワインです。|This is Japanese wine.
いくら|how much|この時計はいくらですか。|How much is this watch?
` },
{ book: 1, lesson: 4, title: "そちらは何時から何時までですか", items: `
今 ～時～分 です|It's ~:~ now|今４時５分です。|It's 4:05 now.
V ます／ません／ました／ませんでした|polite verb forms: non-past / negative / past / past negative|きのう勉強しませんでした。|I didn't study yesterday.
N (time) に V|at (a specific time)|６時に起きます。|I get up at six.
N₁ から N₂ まで|from N₁ to/until N₂|９時から５時まで働きます。|I work from nine to five.
N₁ と N₂|N₁ and N₂ (joining nouns)|銀行の休みは土曜日と日曜日です。|The bank is closed on Saturdays and Sundays.
S ね|seeking agreement / sympathy|毎日10時まで勉強します。― 大変ですね。|I study until 10 every day. — That's tough.
` },
{ book: 1, lesson: 5, title: "この電車は甲子園へ行きますか", items: `
N (place) へ 行きます／来ます／帰ります|へ: direction of movement|京都へ行きます。|I'm going to Kyoto.
どこ［へ］も 行きません|go nowhere (疑問詞 + も + negative)|どこ［へ］も行きません。|I'm not going anywhere.
N (vehicle) で|by (means of transport)|電車で行きます。|I go by train.
N (person／animal) と V|with (someone)|家族と日本へ来ました。|I came to Japan with my family.
いつ|when (no に)|いつ日本へ来ましたか。|When did you come to Japan?
S よ|telling the listener something new|この電車は甲子園へ行きませんよ。|This train doesn't go to Koshien, you know.
` },
{ book: 1, lesson: 6, title: "いっしょに行きませんか", items: `
N を V (transitive)|を marks the direct object|ジュースを飲みます。|I drink juice.
N を します|do N (sports, games, events...)|サッカーをします。|I play soccer.
何を しますか|What will you do?|月曜日何をしますか。|What will you do on Monday?
N (place) で V|で marks where an action takes place|駅で新聞を買います。|I buy a newspaper at the station.
V ませんか|Won't you ...? (invitation)|いっしょに京都へ行きませんか。|Won't you come to Kyoto with me?
V ましょう|Let's ...|ちょっと休みましょう。|Let's take a short break.
` },
{ book: 1, lesson: 7, title: "ごめんください", items: `
N (tool／means) で V|with; by means of|はしで食べます。|I eat with chopsticks.
"Word／Sentence" は ～語 で 何ですか|How do you say ~ in (language)?|「ありがとう」は英語で何ですか。|How do you say "arigatou" in English?
N (person) に あげます／かします／おしえます|give / lend / teach to someone|わたしは木村さんに花をあげました。|I gave Ms. Kimura flowers.
N (person) に もらいます／かります／ならいます|receive / borrow / learn from someone|わたしはカリナさんにチョコレートをもらいました。|I received chocolate from Karina.
もう V ました|already did ...|もう荷物を送りましたか。― いいえ、まだです。|Have you sent the package yet? — No, not yet.
` },
{ book: 1, lesson: 8, title: "そろそろ失礼します", items: `
N は な-adj［な］です／い-adj です|adjectives as predicates|ワット先生は親切です。富士山は高いです。|Mr. Watt is kind. Mt. Fuji is high.
な-adj じゃありません／い-adj くないです|negative of adjectives|この本はおもしろくないです。|This book isn't interesting.
な-adj な N／い-adj N|adjectives modifying nouns|奈良は静かな町です。|Nara is a quiet town.
とても／あまり|very / not very (+ negative)|あまり寒くないです。|It's not very cold.
N は どうですか|How is N?|日本の生活はどうですか。― 楽しいです。|How is life in Japan? — It's fun.
S₁ が、S₂|S₁, but S₂|日本の食べ物はおいしいですが、高いです。|Japanese food is tasty but expensive.
` },
{ book: 1, lesson: 9, title: "残念です", items: `
N が 好きです／きらいです／上手です／下手です|objects of likes, skills etc. take が|わたしはイタリア料理が好きです。|I like Italian food.
N が あります／わかります|have / understand (object takes が)|わたしは車があります。日本語がわかります。|I have a car. I understand Japanese.
どんな N|what kind of N|どんなスポーツが好きですか。|What kind of sports do you like?
よく／だいたい／少し／全然|degree adverbs (全然 + negative)|英語がよくわかります。|I understand English well.
S₁ から、S₂|S₂ because S₁ (reason)|時間がありませんから、新聞を読みません。|I don't read newspapers because I have no time.
どうして|why|どうして朝新聞を読みませんか。|Why don't you read the newspaper in the morning?
` },
{ book: 1, lesson: 10, title: "ナンプラー、ありますか", items: `
N が あります／います|there is N (あります: things, います: living beings)|コンピューターがあります。男の人がいます。|There is a computer. There is a man.
place に N が あります／います|there is N at a place|わたしの部屋に机があります。|There is a desk in my room.
N は place に あります／います|N is at a place|東京ディズニーランドは千葉県にあります。|Tokyo Disneyland is in Chiba Prefecture.
N₁ の 上／下／中…|position relative to N₁|机の上に写真があります。|There is a photo on the desk.
N₁ や N₂［など］|N₁, N₂ and so on (non-exhaustive)|箱の中に手紙や写真があります。|There are letters, photos and so on in the box.
` },
{ book: 1, lesson: 11, title: "これ、お願いします", items: `
counters (ひとつ, ～人, ～台, ～枚)|quantity words placed after the particle, before the verb|りんごを４つ買いました。|I bought four apples.
period に ～回 V|~ times per (period)|１か月に２回映画を見ます。|I see a movie twice a month.
～時間／～週間／～か月／～年|duration (no particle)|国で３か月日本語を勉強しました。|I studied Japanese for three months in my country.
どのくらい|how long|東京から大阪まで新幹線でどのくらいかかりますか。|How long does it take from Tokyo to Osaka by Shinkansen?
N だけ|only N|休みは日曜日だけです。|My only day off is Sunday.
` },
{ book: 1, lesson: 12, title: "祇園祭はどうでしたか", items: `
N／な-adj でした／じゃありませんでした|past forms of nouns and な-adjectives|きのうは雨でした。|It was rainy yesterday.
い-adj かったです／くなかったです|past forms of い-adjectives|きのうは暑かったです。|It was hot yesterday.
N₁ は N₂ より adj です|N₁ is more ~ than N₂|この車はあの車より大きいです。|This car is bigger than that one.
N₁ と N₂ と どちらが adj ですか|Which is more ~, N₁ or N₂?|サッカーと野球とどちらがおもしろいですか。|Which is more interesting, soccer or baseball?
N₁［の中］で 何／どこ／だれ／いつ が いちばん adj ですか|What/where/who/when is the most ~ in N₁?|日本料理［の中］で何がいちばんおいしいですか。|What is the most delicious Japanese food?
` },
{ book: 1, lesson: 13, title: "別々にお願いします", items: `
N が ほしいです|want (a thing)|わたしは友達がほしいです。|I want friends.
V ます-stem たいです|want to do ...|わたしは沖縄へ行きたいです。|I want to go to Okinawa.
place へ V-stem／N に 行きます|go (somewhere) to do ...|神戸へインド料理を食べに行きます。|I'm going to Kobe to eat Indian food.
どこか／何か|somewhere / something|冬休みはどこか行きましたか。|Did you go anywhere during the winter vacation?
ご～|polite prefix (ご注文, ご家族)|ご注文は？|May I take your order?
` },
{ book: 1, lesson: 14, title: "みどり町までお願いします", items: `
verb groups I / II / III|classify verbs before making forms (書きます I, 食べます II, します・来ます III)|かきます→かいて、たべます→たべて|かく→かいて (I), たべる→たべて (II)
V て ください|Please do ...|すみませんが、この漢字の読み方を教えてください。|Excuse me, please tell me how to read this kanji.
V て います (progressive)|is doing ... (action in progress)|ミラーさんは今電話をかけています。|Mr. Miller is on the phone now.
V ましょうか|Shall I ...? (offer)|あしたも来ましょうか。|Shall I come tomorrow, too?
S₁ が、S₂ (prefatory)|が as a softener before a request|失礼ですが、お名前は？|Excuse me, but may I have your name?
` },
{ book: 1, lesson: 15, title: "ご家族は？", items: `
V て も いいですか|May I ...?|写真を撮ってもいいですか。|May I take a photo?
V て は いけません|You must not ...|ここでたばこを吸ってはいけません。|You must not smoke here.
V て います (state / occupation)|result state, residence, job, habit|わたしは結婚しています。大阪に住んでいます。|I'm married. I live in Osaka.
知って います／知りません|know / don't know|市役所の電話番号を知っていますか。― いいえ、知りません。|Do you know the city hall's number? — No, I don't.
N に V (入ります, 乗ります, 座ります)|に marks the place one enters / gets onto|ここに座ってください。|Please sit here.
` },
{ book: 1, lesson: 16, title: "使い方を教えてください", items: `
V₁ て、V₂ て、V₃|do V₁, V₂ and then V₃ (sequence)|朝ジョギングをして、シャワーを浴びて、会社へ行きます。|In the morning I jog, shower, and go to the office.
い-adj くて／な-adj・N で、～|connecting adjectives and nouns|ミラーさんは若くて、元気です。|Mr. Miller is young and energetic.
V₁ て から、V₂|after doing V₁, V₂|仕事が終わってから、飲みに行きます。|After work, I'll go for a drink.
N₁ は N₂ が adj|describing a feature of N₁|大阪は食べ物がおいしいです。|The food in Osaka is delicious.
どうやって|how; in what way|大学までどうやって行きますか。|How do you get to the university?
どれ／どの N|which one / which N (of three or more)|ミラーさんはどの人ですか。|Which person is Mr. Miller?
` },
{ book: 1, lesson: 17, title: "どうしましたか", items: `
V ない form|plain negative (書かない, 食べない, しない, 来ない)|かきます→かかない、たべます→たべない|書きます→書かない (do not write)
V ない で ください|Please don't ...|ここで写真を撮らないでください。|Please don't take photos here.
V な ければ なりません|must ...; have to ...|薬を飲まなければなりません。|I have to take medicine.
V な くても いいです|don't have to ...|あした来なくてもいいです。|You don't have to come tomorrow.
N (object) は|making the object the topic|荷物はここに置かないでください。|Please don't put your bags here.
N (time) までに V|by (a deadline)|会議は５時までに終わります。|The meeting will finish by five.
` },
{ book: 1, lesson: 18, title: "趣味は何ですか", items: `
V dictionary form|plain non-past (書く, 食べる, する, 来る)|かきます→かく、たべます→たべる|書きます→書く (write)
N／V dict こと が できます|can do ...; be able to ...|ミラーさんは漢字を読むことができます。|Mr. Miller can read kanji.
わたしの趣味は N／V dict こと です|My hobby is (doing) ...|わたしの趣味は写真を撮ることです。|My hobby is taking photos.
V₁ dict／N の／period まえに、V₂|before ~|寝るまえに、本を読みます。|I read a book before going to bed.
なかなか ～ない|not easily; hardly|日本ではなかなか馬を見ることができません。|You don't often get to see horses in Japan.
ぜひ|by all means; definitely|ぜひ北海道へ行きたいです。|I really want to go to Hokkaido.
` },
{ book: 1, lesson: 19, title: "ダイエットはあしたから", items: `
V た form|plain past (書いた, 食べた, した, 来た)|かきます→かいた、たべます→たべた|書きます→書いた (wrote)
V た ことが あります|have done ... before (experience)|馬に乗ったことがあります。|I have ridden a horse.
V₁ たり、V₂ たり します|do things like V₁ and V₂|日曜日はテニスをしたり、映画を見たりします。|On Sundays I play tennis, watch movies and so on.
い-adj く／な-adj・N に なります|become ~|寒くなります。元気になります。25歳になります。|It gets cold. / Get well. / Turn 25.
` },
{ book: 1, lesson: 20, title: "夏休みはどうするの？", items: `
polite style vs plain style|です／ます (polite) vs plain forms (with friends and family)|あした東京へ行く。|I'm going to Tokyo tomorrow. (plain)
plain-style questions|drop か; rising intonation|コーヒー、飲む？― うん、飲む。|Want some coffee? — Yeah.
plain style: dropping particles|は／が／を／へ often dropped in casual speech|ごはん［を］食べる？|Will you eat?
plain style: だ after nouns/な-adj|だ is often dropped in questions; だよ／だね in statements|今日は休みだよ。|I have the day off today.
～けど|but (casual form of が)|その カレーライス［は］おいしい？― うん、辛いけど、おいしい。|Is that curry good? — Yeah, it's spicy but good.
` },
{ book: 1, lesson: 21, title: "わたしもそう思います", items: `
plain form と 思います|I think that ...|あした雨が降ると思います。|I think it will rain tomorrow.
"S"／plain form と 言います|(someone) says ...|寝るまえに、「お休みなさい」と言います。|Before going to bed, we say "oyasuminasai".
plain form でしょう？|..., right? (confirming)|あしたパーティーに行くでしょう？|You're going to the party tomorrow, right?
N₁ (place) で N₂ が あります|N₂ (an event) takes place at N₁|東京で日本とブラジルのサッカーの試合があります。|There's a Japan–Brazil soccer match in Tokyo.
N でも V ませんか|How about N or something?|ちょっとビールでも飲みませんか。|How about a beer or something?
V ないと……|I must ... (short for ないといけません)|もう帰らないと……。|I have to go home now.
` },
{ book: 1, lesson: 22, title: "どんな部屋をお探しですか", items: `
noun modification by clauses|plain-form clause before a noun describes it|これはミラーさんが住んでいるうちです。|This is the house Mr. Miller lives in.
N が (inside a modifying clause)|the subject in a noun-modifying clause takes が|これはミラーさんが作ったケーキです。|This is the cake Mr. Miller made.
V dict 時間／約束／用事|time / promise / errand to do ...|わたしは朝ごはんを食べる時間がありません。|I don't have time to eat breakfast.
V ましょうか → 何を V ましょうか|offering choices|どこで食べましょうか。|Where shall we eat?
` },
{ book: 1, lesson: 23, title: "どうやって行きますか", items: `
V dict／V ない／adj／N の とき、～|when ~|図書館で本を借りるとき、カードが要ります。|You need a card when you borrow books from the library.
V dict と、～|whenever / if ... then (natural result)|このボタンを押すと、お釣りが出ます。|If you press this button, the change comes out.
N が adj／V|が for describing what one perceives|音が小さいです。電気が明るくなりました。|The sound is low. The light got brighter.
N (place) を V (movement)|を marks the place one passes through|公園を散歩します。橋を渡ります。|I take a walk in the park. I cross the bridge.
` },
{ book: 1, lesson: 24, title: "手伝いに行きましょうか", items: `
くれます|(someone) gives (to me / my group)|佐藤さんはわたしにクリスマスカードをくれました。|Ms. Sato gave me a Christmas card.
V て あげます|do ... for someone|わたしは木村さんに本を貸してあげました。|I lent Ms. Kimura a book (as a favor).
V て もらいます|have someone do ... (for me)|わたしは山田さんに図書館の電話番号を教えてもらいました。|Mr. Yamada kindly told me the library's phone number.
V て くれます|(someone) kindly does ... for me|母はわたしにセーターを送ってくれました。|My mother sent me a sweater.
N が V (who did it)|が for the doer when asking/telling who|だれが手伝いに行きますか。― カリナさんが行きます。|Who will go to help? — Karina will.
` },
{ book: 1, lesson: 25, title: "いろいろお世話になりました", items: `
plain past ら、～|if ... (conditional)|お金があったら、旅行します。|If I had money, I would travel.
V たら、～|when / after ... (certain to happen)|10時になったら、出かけましょう。|When it gets to ten, let's go out.
V て／い-adj くて／な-adj・N で も、～|even if ...|雨が降っても、洗濯します。|I'll do the laundry even if it rains.
もし／いくら|もし (if) with たら; いくら (however much) with ても|いくら考えても、わかりません。|However much I think about it, I don't understand.
N が (in subordinate clause)|subject of a たら／ても clause takes が|友達が来たら、いっしょに出かけます。|When my friend comes, we'll go out together.
` },
{ book: 2, lesson: 26, title: "ごみはどこに出したらいいですか", items: `
plain form んです|explaining / asking for explanation|どうして遅れたんですか。― バスが来なかったんです。|Why were you late? — The bus didn't come.
V て いただけませんか|Could you please ...? (polite request)|いい先生を紹介していただけませんか。|Could you introduce me to a good teacher?
疑問詞 V たら いいですか|What/where/how should I ...?|どこでカメラを買ったらいいですか。|Where should I buy a camera?
N (object) は 好きです／上手です etc.|は for the object when topicalized|運動会は参加しますか。|Will you take part in the sports day?
` },
{ book: 2, lesson: 27, title: "何でも作れるんですね", items: `
potential verbs|can do ... (書ける, 食べられる, 来られる, できる)|わたしは日本語が少し話せます。|I can speak a little Japanese.
見えます／聞こえます|be visible / be audible (spontaneous)|新幹線から富士山が見えます。|You can see Mt. Fuji from the Shinkansen.
できます (come into being)|be completed; be made|駅の前に大きいスーパーができました。|A big supermarket opened in front of the station.
N しか V ない|only N (emphasizing smallness)|ローマ字しか書けません。|I can only write romaji.
N は (contrast)|は for contrasting two things|ワインは飲みますが、ビールは飲みません。|I drink wine, but not beer.
` },
{ book: 2, lesson: 28, title: "出張も多いし、試験もあるし……", items: `
V₁ ます-stem ながら V₂|do V₂ while doing V₁|音楽を聞きながら食事します。|I eat while listening to music.
V て います (habit)|habitual action|毎朝ジョギングをしています。|I go jogging every morning.
plain form し、plain form し、～|... and what's more ... (listing reasons)|鈴木さんはピアノも弾けるし、歌も歌えるし、ダンスもできます。|Mr. Suzuki can play piano, sing, and dance.
それに|in addition; moreover|この店は安いし、それにおいしいです。|This shop is cheap, and moreover, delicious.
それで|and so; that's why|それで、よくこの店に来ます。|That's why I often come to this shop.
` },
{ book: 2, lesson: 29, title: "忘れ物をしてしまったんです", items: `
V て います (result state)|state resulting from a change (開いています, 壊れています)|窓が閉まっています。|The window is closed.
N は V て います|topic form of the result state|このいすは壊れています。|This chair is broken.
V て しまいました|unfortunately did ...; (regret)|電車にかばんを忘れてしまいました。|I (unfortunately) left my bag on the train.
V て しまいます|finish doing ... completely|シュミットさんが持ってきたワインは全部飲んでしまいました。|We drank all the wine Mr. Schmidt brought.
ありました (discovery)|I found it! (there was ...)|［かばんが］ありましたよ。|Here it is! (I found the bag.)
` },
{ book: 2, lesson: 30, title: "非常袋を準備しておかないと", items: `
V て あります|has been done (on purpose; result remains)|机の上にメモが置いてあります。|A memo has been left on the desk.
N は V て あります|topic form of てあります|カレンダーに今月の予定が書いてあります。|This month's schedule is written on the calendar.
V て おきます|do ... in advance / leave as is|旅行のまえに、切符を買っておきます。|I'll buy the tickets before the trip.
まだ V て います|still doing ...|まだ雨が降っています。|It's still raining.
とか|... and things like that|どんなスポーツをしていますか。― テニスとか水泳とか。|What sports do you do? — Tennis, swimming, things like that.
` },
{ book: 2, lesson: 31, title: "料理を習おうと思っています", items: `
volitional form|let's ... (plain): 書こう, 食べよう, しよう, 来よう|ちょっと休もうか。|Shall we take a little break?
volitional と 思って います|I'm thinking of doing ...|週末は海に行こうと思っています。|I'm thinking of going to the beach this weekend.
V dict／V ない つもりです|intend (not) to ...|国へ帰っても、柔道を続けるつもりです。|I intend to continue judo even after going back home.
V dict／N の 予定です|be planned / scheduled to ...|７月の終わりにドイツへ出張する予定です。|I'm scheduled to go to Germany on business at the end of July.
まだ V て いません|have not done ... yet|銀行はまだ開いていません。|The bank isn't open yet.
` },
{ book: 2, lesson: 32, title: "病気かもしれません", items: `
V た／V ない ほうが いいです|you'd better (not) ...|毎日運動したほうがいいです。|You should exercise every day.
plain form でしょう|probably ...|あしたは雨が降るでしょう。|It will probably rain tomorrow.
plain form かもしれません|might ...; maybe|約束の時間に間に合わないかもしれません。|I might not make it in time for the appointment.
きっと／たぶん／もしかしたら|surely / probably / possibly (degrees of certainty)|もしかしたら、３月に卒業できないかもしれません。|I might possibly not be able to graduate in March.
何か 心配な こと|something + adjective + こと|何か心配なことがありますか。|Is there something worrying you?
` },
{ book: 2, lesson: 33, title: "これはどういう意味ですか", items: `
imperative form|command (書け, 食べろ, しろ, 来い) – used in signs, sports, by men|急げ！|Hurry!
prohibitive V dict な|Don't ...! (strong)|動くな！|Don't move!
X は Y という 意味です|X means Y|この漢字は「止まれ」という意味です。|This kanji means "Stop".
"S"／plain form と 言って いました|(someone) said ...|田中さんは「あした休みます」と言っていました。|Mr. Tanaka said, "I'll be off tomorrow."
"S"／plain form と 伝えて いただけませんか|Could you tell (someone) that ...?|ワンさんに「あとで電話をください」と伝えていただけませんか。|Could you tell Mr. Wang to call me later?
` },
{ book: 2, lesson: 34, title: "わたしがしたとおりに、してください", items: `
V₁ た／N の とおりに、V₂|do V₂ exactly as V₁ / as N|わたしが言うとおりに、書いてください。|Please write exactly as I say.
V₁ た／N の あとで、V₂|after V₁, V₂|仕事が終わったあとで、飲みに行きます。|I'll go for a drink after work.
V₁ て／V₁ ないで V₂ (manner)|do V₂ with / without doing V₁|しょうゆをつけて食べます。|We eat it dipped in soy sauce.
V₁ ないで、V₂ (instead)|do V₂ instead of V₁|日曜日はどこも行かないで、うちでゆっくり休みます。|On Sunday I won't go anywhere; I'll rest at home.
` },
{ book: 2, lesson: 35, title: "旅行社へ行けば、わかります", items: `
conditional ば form|if ... (書けば, 食べれば, すれば, 来れば, 高ければ)|ボタンを押せば、窓が開きます。|If you press the button, the window opens.
N なら、～|if it's N ...; as for N ...|温泉なら、白馬がいいですよ。|If it's hot springs you want, Hakuba is good.
疑問詞 V ば いいですか|What/how should I ...?|本を借りたいんですが、どうすればいいですか。|I'd like to borrow a book. What should I do?
V ば V dict ほど|the more ..., the more ...|パソコンは使えば使うほど上手になります。|The more you use a computer, the better you get.
` },
{ book: 2, lesson: 36, title: "頭と体を使うようにしています", items: `
V₁ dict／V₁ ない ように、V₂|do V₂ so that V₁ (can) happen|速く泳げるように、毎日練習しています。|I practice every day so that I can swim fast.
V dict／V ない ように なります|come to (be able to) ...; change in ability/habit|毎日練習すれば、泳げるようになります。|If you practice every day, you'll become able to swim.
V dict／V ない ように します|try to ...; make an effort to ...|毎日運動するようにしています。|I make a point of exercising every day.
V dict／V ない ように して ください|Please make sure to (not) ...|あしたは絶対に遅れないようにしてください。|Please make sure you are absolutely not late tomorrow.
` },
{ book: 2, lesson: 37, title: "海を埋め立てて造られました", items: `
passive verbs|書かれる, 食べられる, される, 来られる|先生に褒められました。|I was praised by the teacher.
N₁ (person) は N₂ に passive|N₁ is ~ed by N₂|わたしは先生に注意されました。|I was warned by the teacher.
N₁ は N₂ に N₃ を passive|N₁ has N₃ ~ed by N₂ (often suffering)|わたしは犬に手をかまれました。|My hand was bitten by a dog.
N (thing) が／は passive|impersonal passive (events, products)|大阪で展覧会が開かれます。|An exhibition will be held in Osaka.
N によって passive|by N (creator, inventor)|「源氏物語」は紫式部によって書かれました。|The Tale of Genji was written by Murasaki Shikibu.
N₁ は N₂ から／で 造られます|made from (raw material) / of (material)|ビールは麦から造られます。|Beer is made from barley.
` },
{ book: 2, lesson: 38, title: "片づけるのが好きなんです", items: `
V plain の は adj です|doing ... is ~|テニスは楽しいです → テニスをするのは楽しいです。|Playing tennis is fun.
V plain の が adj です|like / be good at doing ...|わたしは花を育てるのが好きです。|I like growing flowers.
V plain の を 忘れました|forgot to ...|かぎをかけるのを忘れました。|I forgot to lock the door.
V plain の を 知って いますか|Do you know that ...?|鈴木さんが来月結婚するのを知っていますか。|Do you know that Mr. Suzuki is getting married next month?
V plain の は N です (emphasis)|It is N that ...|初めて会ったのはいつですか。|When was it that you first met?
` },
{ book: 2, lesson: 39, title: "遅れて、すみません", items: `
V て／V なくて、～ (cause of feeling)|because of ... (emotion / state follows)|ニュースを聞いて、びっくりしました。|I was surprised to hear the news.
い-adj くて／な-adj で、～|because it is ~ (cause)|話が複雑で、よくわかりませんでした。|The story was complicated, so I didn't understand it well.
N で (cause)|because of N (accidents, disasters)|地震でビルが倒れました。|Buildings fell down because of the earthquake.
plain form ので、～|because ... (objective, polite reason)|用事があるので、お先に失礼します。|I have an errand, so I'll excuse myself.
途中で|on the way; midway|実は来る途中で事故があって……|Actually, there was an accident on the way here...
` },
{ book: 2, lesson: 40, title: "友達ができたかどうか、心配です", items: `
疑問詞 plain form か、～|embedded question with a question word|JL107便は何時に到着するか、調べてください。|Please check what time flight JL107 arrives.
plain form か どうか、～|whether or not ...|まちがいがないかどうか、調べてください。|Please check whether there are any mistakes.
V て みます|try doing ...|このズボンをはいてみてもいいですか。|May I try these trousers on?
い-adj → ～さ|turns an adjective into a noun (高さ, 長さ)|山の高さはどうやって測るか、知っていますか。|Do you know how to measure the height of a mountain?
` },
{ book: 2, lesson: 41, title: "荷物を預かっていただけませんか", items: `
いただきます／くださいます／やります|receive (humble) / give (honorific) / give (to juniors)|わたしは社長にお土産をいただきました。|I received a souvenir from the company president.
V て いただきます|have (a superior) do ... for me|わたしは課長に手紙の間違いを直していただきました。|My section chief kindly corrected the mistakes in my letter.
V て くださいます|(a superior) kindly does ... for me|部長の奥さんはわたしにお茶を教えてくださいました。|The manager's wife kindly taught me tea ceremony.
V て やります|do ... for a junior / animal / plant|わたしは息子に紙飛行機を作ってやりました。|I made a paper plane for my son.
V て くださいませんか|Would you kindly ...? (very polite)|ちょっとペンを貸してくださいませんか。|Would you kindly lend me a pen?
N に V (purpose)|as N (お祝いに, お礼に)|田中さんが結婚のお祝いにこの時計をくださいました。|Mr. Tanaka gave me this watch as a wedding present.
` },
{ book: 2, lesson: 42, title: "ボーナスは何に使いますか", items: `
V dict／N の ために、～|in order to ...; for the sake of N|自分の店を持つために、貯金しています。|I'm saving money to open my own shop.
V dict の／N に 使います／いいです／かかります|used for / good for / takes (time, money) for|このはさみは花を切るのに使います。|These scissors are used for cutting flowers.
量詞 は|at least (amount)|わたしは［少なくとも］１か月に１回は映画を見ます。|I see a movie at least once a month.
量詞 も|as many/much as ...|わたしはボーナスで100万円もパソコンを買いました。|I spent as much as a million yen of my bonus on a computer.
` },
{ book: 2, lesson: 43, title: "やさしそうですね", items: `
V ます-stem そうです (about to)|look as if it's about to ...|今にも雨が降りそうです。|It looks like it's going to rain any minute.
い-adj／な-adj そうです (appearance)|looks ~ (judged by appearance)|このりんごはおいしそうです。|This apple looks delicious.
V て きます (go and come back)|go and do ... (and come back)|ちょっとたばこを買ってきます。|I'll just go and buy some cigarettes.
V て 来ます (direction)|come doing ... / change toward the present|あ、雨が降ってきました。|Oh, it's started to rain.
` },
{ book: 2, lesson: 44, title: "この写真みたいにしてください", items: `
V ます-stem／adj すぎます|too ...; overdo|ゆうべお酒を飲みすぎました。|I drank too much last night.
V ます-stem やすいです／にくいです|easy / hard to ...|このパソコンは使いやすいです。|This computer is easy to use.
い-adj く／な-adj・N に します|make something ~|音を大きくします。|I'll turn the volume up.
N に します (decision)|decide on N (choosing)|部屋はシングルにしますか、ツインにしますか。|Would you like a single or a twin room?
` },
{ book: 2, lesson: 45, title: "一生懸命練習したのに", items: `
V dict／V た／V ない／adj／N の 場合は、～|in case of ...; if ...|会議に間に合わない場合は、連絡してください。|If you can't make it to the meeting, please contact us.
plain form のに、～|even though ... (disappointment, surprise)|約束をしたのに、彼女は来ませんでした。|Even though we had a date, she didn't come.
` },
{ book: 2, lesson: 46, title: "もうすぐ着くはずです", items: `
V dict ところです|be about to ...|これから昼ごはんを食べるところです。|I'm just about to eat lunch.
V て いる ところです|be in the middle of ...|今、故障の原因を調べているところです。|We're investigating the cause of the breakdown right now.
V た ところです|have just done ...|たった今バスが出たところです。|The bus has just left.
V た ばかりです|just did ... (feels recent; looser than たところ)|木村さんは先月この会社に入ったばかりです。|Ms. Kimura only joined this company last month.
plain form はずです|should be ...; be expected to ...|ミラーさんはきょう来るはずです。|Mr. Miller should be coming today.
` },
{ book: 2, lesson: 47, title: "婚約したそうです", items: `
plain form そうです (hearsay)|I hear that ...|天気予報によると、あしたは寒くなるそうです。|According to the forecast, it'll get cold tomorrow.
plain form ようです (inference)|it seems that ... (based on evidence)|人が大勢集まっていますね。― 事故のようですね。|Lots of people have gathered. — Looks like an accident.
声／音／におい／味 が します|a voice / sound / smell / taste is perceived|隣の部屋で変な音がします。|There's a strange noise in the next room.
N によると|according to N|新聞によると、日本の人口は減っているそうです。|According to the paper, Japan's population is decreasing.
` },
{ book: 2, lesson: 48, title: "休ませていただけませんか", items: `
causative verbs|make / let someone do (書かせる, 食べさせる, させる, 来させる)|部長は加藤さんを大阪へ出張させます。|The department head is sending Mr. Kato to Osaka on business.
N を causative (intransitive verbs)|make / let someone (go, come, etc.)|わたしは娘を自由に遊ばせました。|I let my daughter play freely.
N に N を causative (transitive verbs)|make / let someone do something|わたしは息子に野菜を食べさせます。|I make my son eat vegetables.
causative て いただけませんか|Could you let me ...? (polite permission)|しばらくここに車を止めさせていただけませんか。|Could you let me park my car here for a while?
` },
{ book: 2, lesson: 49, title: "よろしくお伝えください", items: `
honorific verbs (尊敬語)|special honorifics: いらっしゃる, おっしゃる, 召し上がる, なさる, ご覧になる, ご存じだ|社長は何を召し上がりますか。|What will the president have (to eat/drink)?
passive form as honorific|書かれる, 来られる (honorific use of passive)|部長はあした京都へ行かれます。|The department head is going to Kyoto tomorrow.
お V ます-stem に なります|honorific form of regular verbs|社長はもうお帰りになりました。|The president has already left.
お V ます-stem ください／ご N ください|Please ... (honorific request)|どうぞお掛けください。|Please have a seat.
` },
{ book: 2, lesson: 50, title: "心から感謝いたします", items: `
humble verbs (謙譲語)|special humble verbs: まいる, いたす, いただく, 申す, 拝見する, 存じる, 伺う, お目にかかる|わたしはミラーと申します。|My name is Miller.
お V ます-stem します／ご N します|humble form (doing something for a superior)|重そうですね。お持ちしましょうか。|That looks heavy. Shall I carry it for you?
ございます／でございます|extra-polite equivalents of あります／です|電話はエレベーターの横にございます。|The telephone is next to the elevator.
おります|humble equivalent of います|わたしは毎朝７時ごろうちにおります。|I am at home at about seven every morning.
` }
];
