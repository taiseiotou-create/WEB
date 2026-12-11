// ============================
// 作品データ：ここを書き換えれば作品一覧が変わる
//   ※ ここは誰でも見られる「公開」作品だけ。会社での実績は private/works.json に書いて
//     tools/private-works.mjs で暗号化する（手順は CLAUDE.md を参照）
//   image:   画像ファイルのパス（例: "images/work1.jpg"）。空なら自動生成のポスターを表示
//   glyph:   ポスターに大きく描く1文字（省略するとタイトルの1文字目）
//   url:     作品サイトのURL。あれば詳細に「サイトを見る」リンクが出る
//   palette: ポスターの色 [メイン, 背景, サブ]
//   gallery: 詳細に並べる制作物 [{ src: "images/…", title: "題", tag: "分類", caption: "説明", thumb: "カード用の画像（省略可）" }, …]
//            3列のカードで並び、押すと大きく表示される
//   layout:  "web" にすると Webサイト向けの見せ方になる（画面を1枚ずつ、淡いグレーの面に影つきで縦へ積む）
//            gallery の画像が最初から面つきのときは panel: true を足す
//   figure:  説明の下に大きく見せる図解 { src: "images/…", alt: "図の内容の説明" }
//   credit:  詳細に添える一文（例: 「自主企画（架空ブランド）／協力：◯◯」）
//   draft:   true にすると下書き。アドレスの末尾に ?draft を付けたときだけ表示される
// ============================
const works = [
  { title: "白いアヒルが、乗っています。", glyph: "電", category: "Advertising", year: "2026 — 自主企画",
    image: "images/tram/cover.webp",
    desc: "鹿児島の路面電車を1両まるごと使った、化膿性汗腺炎（HS）の啓発キャンペーンの自主企画。HSの患者会 HSVCJ の白いアヒルさんが、電車に「乗っている」という設定です。街を走る車体で予告し、車内の30枚のポスターは5枚1組の6つの主題（導入、病気を知る、見えない痛み、患者会、患者向けサイト、LINE）に分け、主題ごとに色を決めました。絵だけの1枚、コピーだけの1枚、説明の1枚、QRコードの1枚を順に並べ、乗っているあいだに「知る → 自分ごとにする → 次の行動」まで進めます。枠の種類と寸法は鹿児島市交通局のメディアガイド（7500形）に、車体の形は同局のペーパークラフトに合わせました。",
    role: "企画、コピー、アートディレクション、デザイン（AIと協働）",
    point: "場所ごとに見られ方が違うことから組み立てたこと。遠くから眺めるポスターは色の面と短いコピーに、手もとの柱やカードリーダーはQRコードに、握るつり革はひとことに。「立っているほうが、楽な日もある。」のように、車内で起きていることとして病気を伝えたこと",
    credit: "自主企画です。実際に掲出されたものではありません。車体と車内の写真は、デザインをもとにAIで生成したイメージです。アヒルさんの絵はAIで描き、病気の図は患者会のサイト hsvcj.jp の説明に合わせて作図しました（医師の監修を受けたものではありません）。キャラクター：HS Voices Connect Japan（声つな）のアヒルさん",
    gallery: [
      { src: "images/tram/interior.webp", title: "車内ジャック（掲出イメージ）", tag: "2026  advertising", caption: "窓の上のポスター、天井、柱、つり革まで、1両を色の面と白いアヒルさんでそろえる" },
      { src: "images/tram/posters-all.webp", title: "側面ポスター 30枚", tag: "2026  advertising", caption: "5枚1組で6つの主題。主題ごとにキーカラーを決め、車内を見渡すと色のかたまりで内容が分かれて見える" },
      { src: "images/tram/poster-copy.webp", title: "「白いアヒルが、乗っています。」", tag: "2026  advertising", caption: "導入の1枚。青の面に、筆の調子の書体で" },
      { src: "images/tram/set-hs.webp", thumb: "images/tram/set-hs-thumb.webp", title: "病気を知る（紫）", tag: "2026  advertising", caption: "病名、どんな病気か、できやすい場所、うつらないこと、受診の案内。説明は1枚に1つだけ" },
      { src: "images/tram/set-pain.webp", thumb: "images/tram/set-pain-thumb.webp", title: "見えない痛み（青緑）", tag: "2026  advertising", caption: "席が空いているのに立つアヒルさん。「立っているほうが、楽な日もある。」" },
      { src: "images/tram/poster-stand.webp", title: "「立っているほうが、楽な日もある。」", tag: "2026  advertising", caption: "座るとつらい日があることを、説明しすぎずに気づいてもらう" },
      { src: "images/tram/set-org.webp", thumb: "images/tram/set-org-thumb.webp", title: "患者会（紺）", tag: "2026  advertising", caption: "紫陽花は会のシンボル。3つの活動、啓発週間、検索の案内" },
      { src: "images/tram/set-sites.webp", thumb: "images/tram/set-sites-thumb.webp", title: "患者向けサイト（ティール／れんが色）", tag: "2026  advertising", caption: "記録サイト「HSと暮らす」と、毎日のお便り「ひとこと、そばに。」" },
      { src: "images/tram/set-line.webp", thumb: "images/tram/set-line-thumb.webp", title: "LINE（緑）", tag: "2026  advertising", caption: "「今日は、どう？」から、友だち追加のQRコードへ" },
      { src: "images/tram/wrap.webp", title: "車体のデザイン", tag: "2026  advertising", caption: "上はもとの7500形（ユートラムIII）。塗り分けの形を生かし、帯を青、上とすそを白に。窓とドアのガラスには貼らない" },
      { src: "images/tram/ceiling.webp", thumb: "images/tram/ceiling-thumb.webp", title: "天井 4枚", tag: "2026  advertising", caption: "長さ2mの面。見上げた人に、主題ごとのひとことを" },
      { src: "images/tram/small.webp", thumb: "images/tram/small-thumb.webp", title: "中央額面・柱・つり革・ダクトカバー・カードリーダー", tag: "2026  advertising", caption: "降りぎわの中央額面は3つの行き先。柱は、のぞくアヒルさんとQRコードを交互に" },
    ],
    palette: ["#0e9bdc", "#f4f8fb", "#1e3a5f"] },
  { title: "sotto（そっと）", glyph: "布", category: "Branding", year: "2026 — 制作中",
    image: "images/sotto/cover.webp",   // 超解像（Real-ESRGAN）で2倍の解像度に作り直したもの
    desc: "鹿児島の竹からうまれた、こすれにくい布もののブランド。HS（化膿性汗腺炎）の当事者が毎日気にしている「肌への摩擦」に寄り添い、縫い目を外に出し、肌にあたるタグを無くした肌着とタオルを、誰にでもやさしい日用品として届ける企画です。名前とコピーから考え、ロゴとマーク、タオルのタグ、パッケージ、ポスター、Webサイトまでを一貫して設計しました。",
    role: "企画、ネーミング、コピー、ロゴ・マーク、タグの仕様、パッケージ、ポスター、Webサイトのデザイン（AIと協働）",
    point: "「病気の人のための商品」ではなく「誰にでもやさしい布もの」として伝えたこと。パッケージにマークの形の窓をあけ、タオルそのものがマークになり、買う前に手ざわりを確かめられるようにしたこと",
    credit: "自主企画（架空のブランド）です。商品・価格は実在しません。商品の写真は、デザインをもとにAIで生成したイメージです。協力：HSVCJ",
    gallery: [
      { src: "images/sotto/photo-lineup.webp", title: "商品一式", tag: "2026  product / package", caption: "帯を巻いたタオル3色、贈りものの箱、テープループの付いたタオル。生成り・若葉・藍の3色でそろえた" },
      { src: "images/sotto/logo.jpg", title: "ロゴ", tag: "2026  CI/VI", caption: "角のない細い線の文字と、半月を3枚重ねたマーク。横組み・縦組み・藍の地の3通り" },
      { src: "images/sotto/mark.jpg", title: "マーク「たたむ」", tag: "2026  CI/VI", caption: "半月は竹の葉であり、折れた一枚の布。3枚で「竹・布・肌」、三つ折りにたたんだタオルの姿になる" },
      { src: "images/sotto/tape.webp", thumb: "images/sotto/photo-tape.webp", title: "テープループのタグ", tag: "2026  product", caption: "肌にあたるタグをやめ、ロゴを刺繍した白いテープをヘムと一緒に縫い込んだ。輪になっていて、タオル掛けにもなる" },
      { src: "images/sotto/photo-sleeve.webp", title: "窓のある帯", tag: "2026  package", caption: "帯にマークの形の穴をあけた。印刷ではなく、タオルそのものがマークになる。同じ帯で、生成り・若葉・藍の3色" },
      { src: "images/sotto/photo-touch.webp", title: "ふれて確かめる窓", tag: "2026  package", caption: "窓から指を入れて、手ざわりを確かめられる。「こすれない」を、買う前に肌で知ってもらうための仕掛け" },
      { src: "images/sotto/photo-box.webp", title: "贈りものの箱", tag: "2026  package", caption: "ふたの3つの窓から、若葉・生成り・藍のタオルが1枚ずつのぞく。「竹・布・肌」が、開ける前から伝わる" },
      { src: "images/sotto/color-type.jpg", thumb: "images/sotto/color-type-thumb.jpg", title: "色と書体", tag: "2026  CI/VI", caption: "HSVCJの青とつながる藍、布の生成り、鹿児島の竹の若葉" },
      { src: "images/sotto/poster.jpg", title: "店頭ポスター", tag: "2026  communication", caption: "B2・3枚連作。半月とマークだけで組んだ" },
      { src: "images/sotto/website.jpg", title: "Webサイト", tag: "2026  web", caption: "パソコンとスマホの画面" },
    ],
    palette: ["#2B4C7E", "#F4F0E6", "#A9C29A"] },
  { title: "HSVCJ 公式サイト", glyph: "声", category: "Web", year: "2026", layout: "web",
    logo: { src: "images/hsvcj/logo-white.svg", bg: "#1e3a5f", size: 56 },   // 正式データ（brand/hsvcj）を、ロゴの紺の面に白抜きで
    image: "images/hsvcj/cover.webp",
    url: "https://hsvcj.jp/",
    desc: "化膿性汗腺炎（HS）の患者会 HSVCJ（HS Voices Connect Japan／声でつながる会）の公式サイト。「HSを知る。経験を伝える。」を掲げ、病気と受診の情報、患者の体験、会からのお知らせを発信しています。症状が気になっている人、HSと暮らしている人、医療・研究に関わる人、活動を支えたい人、それぞれに入口を用意しました。記録サイト「HSと暮らす」などの関連サイトや LINE にも、ここからつながります。日本語と英語に対応。",
    role: "企画、構成、コピー、デザイン、実装（AIと協働）",
    point: "会のシンボルである紫陽花の写真を大きく使い、病気の話でも重くなりすぎない入口にしたこと。「特定の治療法は勧めない」「読むだけでも利用できる」と、会の立場をはっきり書いたこと",
    credit: "画面は公開中のサイトのものです。運営：HS Voices Connect Japan",
    figure: { src: "images/hsvcj/diagram.webp", alt: "だれに、何を届けるか。症状が気になっている人には「これって、HS？」で症状の特徴と受診のポイントを。HSと暮らしている人には病気と受診の情報、患者の体験、お知らせを。医療・研究に関わる人には連携の案内を。活動を支えたい人には情報の共有、体験談の提供、寄付などの方法を届ける。ここから「HSと暮らす」「ひとこと、そばに。」、LINE、SNS につながる。" },
    gallery: [
      { src: "images/hsvcj/top.webp", title: "トップページ", tag: "2026  web", caption: "「HSを知る。経験を伝える。」会のシンボルの紫陽花を、画面いっぱいに見せる" },
      { src: "images/hsvcj/top-2.webp", title: "トップページ（サイトと活動の案内）", tag: "2026  web", caption: "関連サイトや主なページへの入口を、カードを横に送って選ぶ" },
      { src: "images/hsvcj/top-3.webp", title: "トップページ（会の紹介）", tag: "2026  web", caption: "HSの当事者による患者会であること、特定の治療法を勧めないことを伝える" },
      { src: "images/hsvcj/top-4.webp", title: "トップページ（活動とお知らせ）", tag: "2026  web", caption: "3つの活動と、新しいお知らせ" },
      { src: "images/hsvcj/about.webp", title: "HSVCJについて", tag: "2026  web", caption: "会の活動内容と運営の紹介" },
      { src: "images/hsvcj/hs.webp", title: "化膿性汗腺炎（HS）とは", tag: "2026  web", caption: "症状や特徴、受診、日常生活への影響を説明するページ" },
      { src: "images/hsvcj/check.webp", title: "これって、HS？", tag: "2026  web", caption: "しこりや腫れを繰り返している人へ。HSの特徴と、皮膚科で相談するときのポイント" },
      { src: "images/hsvcj/medical.webp", title: "医療・研究に関わる方へ", tag: "2026  web", caption: "会の考え方と、医療・研究との連携についての案内" },
      { src: "images/hsvcj/news.webp", title: "お知らせ・活動の記録", tag: "2026  web", caption: "活動報告やHSの話題を、カテゴリーごとに読める" },
      { src: "images/hsvcj/support.webp", title: "活動を支える", tag: "2026  web", caption: "情報の共有、体験談の提供、寄付など、協力の方法" },
      { src: "images/hsvcj/en.webp", title: "英語版", tag: "2026  web", caption: "日本語と英語を切り替えられる" },
      { src: "images/hsvcj/mobile.webp", panel: true, title: "スマートフォン", tag: "2026  web", caption: "スマートフォンでの表示" },
    ],
    palette: ["#1e3a5f", "#f2f0f7", "#8f86c9"] },
  { title: "HSVCJ関連サイト「HSと暮らす」", glyph: "波", category: "Web", year: "2026", layout: "web",
    logo: { src: "images/hs/logo.svg", bg: "#e6f4fa", size: 54 },   // 公式データ（サイトのSVG）
    image: "images/hs/cover.webp",
    url: "https://pat.hsvcj.jp/v25n/",
    desc: "化膿性汗腺炎（HS）と暮らす人のためのWebサイト。病気と治療の基本を読めるだけでなく、その日の痛みや症状、使った薬を記録し、診察の前に経過をまとめて医師に見せられます。記録は利用者の端末の中だけに保存し、内容を外へ送らない作りです。日本語と英語に対応。当事者の会 HSVCJ（HS Voices Connect Japan）のサイトとして制作しました。",
    role: "企画、構成、コピー、デザイン、実装（AIと協働）",
    point: "体調がつらい日でも続けられるよう、1問ずつ選ぶだけの入力にしたこと。診断や判定はせず、「診察で伝える」ための整理に徹したこと",
    credit: "画面は公開中のサイトのものです。運営：HS Voices Connect Japan",
    figure: { src: "images/hs/diagram.webp", alt: "このサイトでできること。知る、記録する、まとめる、伝える、の4つの流れ。診察のあとは、次の診察までまた記録する。ねらいは、変化を具体的に伝えられること、診察の時間を相談に使えること、安心して続けられること。" },
    gallery: [
      { src: "images/hs/top.webp", title: "トップページ", tag: "2026  web", caption: "「HSを知る。症状と治療を記録する。」読む情報と、記録の道具を1つの入口にまとめた" },
      { src: "images/hs/top-2.webp", title: "トップページ（基本情報）", tag: "2026  web", caption: "はじめての人への案内と、HSの基本情報への入口" },
      { src: "images/hs/top-3.webp", title: "トップページ（体験テーマ）", tag: "2026  web", caption: "暮らしの体験テーマを、場面から探せる" },
      { src: "images/hs/record.webp", title: "今日の記録", tag: "2026  web", caption: "その日の状態を、1問ずつ選んで記録する。必要な項目だけ入力できる" },
      { src: "images/hs/summary.webp", title: "経過まとめ", tag: "2026  web", caption: "記録した変化や質問を、期間を選んで診察で見せやすい形に整理する" },
      { src: "images/hs/treatment.webp", title: "治療・薬の記録", tag: "2026  web", caption: "使っている薬や日々のケアを残し、診察で振り返る" },
      { src: "images/hs/note.webp", title: "診察メモ", tag: "2026  web", caption: "医師の説明や、次回の診察で聞きたいことを残す" },
      { src: "images/hs/guide.webp", title: "HSについて知る", tag: "2026  web", caption: "症状、受診の目安、治療を、順を追って説明するページ" },
      { src: "images/hs/voices.webp", title: "体験テーマ", tag: "2026  web", caption: "仕事、服、家族など、暮らしの体験をテーマごとに読める" },
      { src: "images/hs/en.webp", title: "英語版", tag: "2026  web", caption: "日本語と英語を切り替えられる" },
      { src: "images/hs/mobile.webp", panel: true, title: "スマートフォン", tag: "2026  web", caption: "片手で使えるよう、主な機能を画面の下に並べた" },
    ],
    palette: ["#2f8fc8", "#fdf3f6", "#f3a6c0"] },
  { title: "ひとこと、そばに。", glyph: "便", category: "Web", year: "2026", layout: "web",
    logo: { src: "images/kotoba/logo.svg", bg: "#f7f4ea", size: 54 },
    image: "images/kotoba/cover.webp",
    url: "https://kotoba.hsvcj.jp/",
    desc: "HS（化膿性汗腺炎）の患者さんへ、アヒルさんから毎日ひとつの言葉が届くWebサイト。画面のまん中に置かれた封筒を開くと、縦書きの短い言葉と、その日のアヒルさんの絵が現れます。気に入った言葉は「しまう」で自分のブラウザーの中にとっておけ、過ぎた日のお便りも一覧から読めます。日本語と英語に対応。当事者の会 HSVCJ（HS Voices Connect Japan）のサイトとして制作しました。",
    role: "企画、構成、コピー、デザイン、実装（AIと協働）",
    point: "航空便の封筒、消印、封ろうといった手紙の道具立てで、「自分あてに届いた」と感じられるようにしたこと。登録も入力もいらず、開いて読むだけで完結するようにしたこと",
    credit: "画面は公開中のサイトのものです。運営：HS Voices Connect Japan",
    figure: { src: "images/kotoba/diagram.webp", alt: "1日1通の、手紙のしくみ。届く、ひらく、読む、しまう、の4つの流れ。次の日にはまた新しい1通が届く。読むだけで完結し、これまでのお便りも読め、しまった言葉は自分のブラウザーの中だけに保存される。" },
    gallery: [
      { src: "images/kotoba/top.webp", title: "今日の一通", tag: "2026  web", caption: "今日の日付の封筒が、画面のまん中に届いている" },
      { src: "images/kotoba/open.webp", title: "封筒をひらく", tag: "2026  web", caption: "「ひらく」を押すと封が開き、「あなたへ」と書かれた便せんが出てくる" },
      { src: "images/kotoba/letter.webp", title: "今日のひとこと", tag: "2026  web", caption: "縦書きの短い言葉と、その日のアヒルさんの絵。気に入ったら「この言葉をしまう」" },
      { src: "images/kotoba/letters.webp", title: "これまでのお便り", tag: "2026  web", caption: "過ぎた日のお便りを、一覧から開ける" },
      { src: "images/kotoba/en.webp", title: "英語版", tag: "2026  web", caption: "日本語と英語を切り替えられる" },
      { src: "images/kotoba/mobile.webp", panel: true, title: "スマートフォン", tag: "2026  web", caption: "封筒が届く、ひらく、読む、の流れをスマートフォンで" },
    ],
    palette: ["#456d86", "#f6f1e8", "#b5775f"] },
  { title: "「受診メモ」のLP", glyph: "度", category: "Web", year: "2026", layout: "web",
    // LPは独自のロゴを持たないので、最初の画面の見出しと2人を背景なしで切り出したもの（key.webp）を、LPのピンクの面に置く
    logo: { src: "images/memo/key.webp", bg: "#f3ccce", size: 84 },
    image: "images/memo/cover.webp",
    url: "https://memo.hsvcj.jp/",
    desc: "HS（化膿性汗腺炎）の患者会「声つな」（HS Voices Connect Japan）が、皮膚科に行く前に症状を整理できる「受診メモ」をLINEで無料配布するためのLP（1枚で完結する案内ページ）。くり返すできものを、頼んでもいないのに何度も訪ねてくる「できもの」の2人組に見立てました。玄関、居間、台所、夜と、2人が居座っていく一日を追いながら、できやすい場所、診断までにかかる年月、病気のあらまし、受診メモの使い方へと読み進められます。",
    role: "企画、構成、コピー、デザイン、実装（AIと協働）",
    point: "「二度あることは、何度でもある。」という入口の笑いのすぐあとに、「笑いごとではないことは、わかっています。」と受け止める場面を置き、つらさを軽く扱わないようにしたこと。どこまで読んでもすぐ受け取れるよう、LINEのボタンを画面の下にいつも出していること",
    credit: "画面は公開中のページのものです。運営：HS Voices Connect Japan",
    gallery: [
      { src: "images/memo/top.webp", title: "玄関", tag: "2026  web", caption: "「二度あることは、何度でもある。」ドアを開けると、「どうも。また来ました。」と2人が立っている" },
      { src: "images/memo/title.webp", title: "病名を伝える", tag: "2026  web", caption: "インターホンごしの2人とともに、化膿性汗腺炎という病名を、ふりがなつきで大きく示す" },
      { src: "images/memo/visits.webp", title: "ご訪問先", tag: "2026  web", caption: "できやすい場所を、訪問先を書いた名刺に見立てて並べた" },
      { src: "images/memo/data.webp", title: "診断まで、平均7.2年", tag: "2026  web", caption: "診断がつくまでの年月を大きな数字で。出典もページに記している" },
      { src: "images/memo/scene.webp", title: "台所、お借りします。", tag: "2026  web", caption: "夕方の場面。くつろいだ2人は、台所で料理まで始める" },
      { src: "images/memo/memo.webp", title: "だから、「受診メモ」", tag: "2026  web", caption: "LINEで届く、症状を整理する、診察で画面を見せる、の3つの手順で使い方を説明" },
      { src: "images/memo/cta.webp", title: "メモを1枚", tag: "2026  web", caption: "クリップボードに見立てた受け取りの案内。使い方、費用、解除のしかたを添えた" },
      { src: "images/memo/mobile.webp", panel: true, title: "スマートフォン", tag: "2026  web", caption: "スマートフォンでは見出しを縦書きにして、2人を画面いっぱいに見せる" },
    ],
    palette: ["#6b3537", "#f3ccce", "#e8443a"] },
  { title: "コエとカタチ", glyph: "結", category: "Web", year: "2026", layout: "web",
    logo: { src: "images/koe/logo.svg", bg: "#d6e9f1", size: 60 },   // サイトのロゴ（青い糸の文字）を、サイトで使っている水色の面に
    image: "images/koe/cover.webp",
    // url は、正式なアドレスが決まったら入れる（入れると詳細に「サイトを見る」リンクが出る）
    desc: "患者会・家族会の「伝えたいこと」を、Webサイトや紹介資料などの形にするデザイン支援「コエとカタチ」の案内サイト。自身も患者で、患者会の代表を務める立場から、まず話を聞くところから一緒に進める個人の事業です。スマートフォンで読む人を基本に、1列で読み進める構成にしました。縦書きの見出しと、色や形の違う声を1本の赤い糸でつなぐ紙版画風の絵で「聞く。結ぶ。届ける。」という考え方を表し、頼めることと料金の目安、制作実績、つくり手、進め方、相談までを順に案内します。",
    role: "企画、構成、コピー、デザイン、実装（AIと協働）",
    point: "料金の目安を最初から見せ、画面の下に「料金・制作実績・相談する」のボタンをいつも出して、迷わず次へ進めるようにしたこと。パソコンでは、スマートフォン幅の本文をまん中に置き、左に読んでいる場所に合わせて変わる写真や映像、右にメニューを固定したこと。相談フォームは、入力した内容を画面の中でメールの文面に変えるだけで、送信も保存もしないこと",
    credit: "画面は2026年12月時点の試作のものです。",
    gallery: [
      { src: "images/koe/top.webp", title: "あなたのこえを、活動のかたちへ。", tag: "2026  web", caption: "縦書きの見出しと、声を赤い糸でつなぐ紙版画風の絵。パソコンでは、本文の左右に案内とメニューを固定する" },
      { src: "images/koe/concept.webp", title: "聞く。結ぶ。届ける。", tag: "2026  web", caption: "考え方を短い言葉で。アーチ形に切り抜いた写真が、ゆっくり入れ替わる" },
      { src: "images/koe/service.webp", title: "今の困りごとから、頼めることを。", tag: "2026  web", caption: "活動を伝える、発信を続ける、支援につなげる、の3つ。それぞれに料金の目安を添えた" },
      { src: "images/koe/works.webp", title: "制作実績", tag: "2026  web", caption: "患者会の活動のなかで手がけたWebサイトやグラフィックを紹介" },
      { src: "images/koe/about.webp", title: "つくり手について", tag: "2026  web", caption: "「私も、患者会の活動に取り組む一人です。」つくり手の立場を、自分の言葉で伝える" },
      { src: "images/koe/contact.webp", title: "相談する", tag: "2026  web", caption: "初回相談は60分無料。入力した内容は、画面の中で相談メールの文面になる" },
      { src: "images/koe/price.webp", title: "料金の目安", tag: "2026  web", caption: "できること・料金のページ。項目ごとの目安の金額を一覧にした" },
      { src: "images/koe/mobile.webp", panel: true, title: "スマートフォン", tag: "2026  web", caption: "スマートフォンを基本に設計。画面の下に、料金・制作実績・相談するのボタンをいつも出している" },
    ],
    palette: ["#367b9e", "#fbfaf6", "#b63b41"] },
  { title: "HSVCJ「アヒルさん」のキャラクター展開", glyph: "鳥", category: "Branding", year: "2026",
    image: "images/duck/cover.webp",
    desc: "化膿性汗腺炎（HS）の患者会 HSVCJ のキャラクター「アヒルさん」の展開。胸に HS と入った水色のTシャツの白いアヒルです。病気の話は重くなりがちなので、会の入口に立って「今日はどう？」と声をかけてくれる存在として、サイト、毎日のお便り、LINEスタンプ、シール、カレンダーへと広げました。お便りサイト「ひとこと、そばに。」では、毎日ちがう絵で登場します。",
    role: "キャラクターの展開の企画、絵の方向づけ、スタンプ・シール・カレンダー・サイトのデザイン（AIと協働）",
    point: "どの媒体でも同じアヒルさんに見えるよう、水色のTシャツ・紺のズボン・黄色のくちばしと足、という色と形を守ったこと。元気な姿だけでなく、「あとでやる」と座りこむ姿も描き、調子の出ない日にも寄り添えるようにしたこと",
    credit: "キャラクター：HS Voices Connect Japan（声つな）のアヒルさん。ホログラムシールの画像は、実物の写真をもとにAIで描き直したものです（「実物」の1枚を除く）。カレンダーの画像は、印刷用のデータをもとに実物の姿を描いたものです。",
    gallery: [
      { src: "images/duck/sticker-art.webp", title: "ホログラムシール", tag: "2026  goods", caption: "「あとでやる、アヒルさん」。洗濯物を横に、ソファでスマホを見る姿。光るホログラムの地に、太い線と赤い題字" },
      { src: "images/duck/sticker-stack.webp", title: "ホログラムシール（重ね）", tag: "2026  goods", caption: "角度で青緑や紫にきらめく地と、白いふち" },
      { src: "images/duck/sticker-close.webp", title: "ホログラムシール（実物）", tag: "2026  goods", caption: "刷り上がった実物の写真" },
      { src: "images/duck/calendar.webp", title: "2027年 卓上カレンダー", tag: "2026  goods", caption: "「日本を旅するアヒルさんたちを探してね」。各地の風景のにぎわいの中にアヒルさんたちが隠れている、探し絵のカレンダー。1月の鹿児島・桜島から12月の道後温泉まで、12か月で日本を旅する。皮膚に関する記念日・啓発日も、日付に印をつけて載せた。リングとじの卓上型" },
      { src: "images/duck/line-stamp.webp", title: "LINEスタンプ", tag: "2026  communication", caption: "「声つな アヒルさんのごあいさつ」。あいさつを中心にした8種類を、LINE STORE で販売" },
      { src: "images/duck/daily-24.webp", title: "毎日のお便りの絵", tag: "2026  illustration", caption: "お便りサイト「ひとこと、そばに。」のために、その日の言葉に合わせて1日1枚" },
      { src: "images/duck/daily-all.webp", title: "毎日のお便りの絵（一覧）", tag: "2026  illustration", caption: "2か月あまりの絵を並べたもの。服と色は変えず、持ち物としぐさで毎日を描き分ける" },
      { src: "images/duck/daily-one.webp", title: "12月1日の絵", tag: "2026  illustration", caption: "「ひとつ飾ると、そこが十二月。」小さな枝に、星をひとつ" },
      { src: "images/duck/hs-week.webp", title: "HS啓発週間の絵", tag: "2026  illustration", caption: "紫のリボンと、色ちがいのTシャツの3羽" },
      { src: "images/duck/skin-day.webp", title: "皮膚の日のお知らせ", tag: "2026  communication", caption: "11月12日「皮膚の日」に合わせた画像。「見えないところにも、皮膚の痛みがある。」" },
      { src: "images/duck/scene-letter.webp", title: "お便りを書くアヒルさん", tag: "2026  illustration", caption: "お便りサイト「ひとこと、そばに。」の案内に使う絵" },
      { src: "images/duck/scene-line.webp", title: "スマホを見るアヒルさん", tag: "2026  illustration", caption: "LINE公式アカウントの案内に使う絵" },
      { src: "images/kotoba/open.webp", title: "お便りサイトでの登場", tag: "2026  web", caption: "封筒の封ろう、切手、便せんにもアヒルさん" },
      { src: "images/hs/top-2.webp", title: "「HSと暮らす」での登場", tag: "2026  web", caption: "記録サイトでは、案内役として3羽で登場する" },
    ],
    palette: ["#1f9fe0", "#f4f8fb", "#f5b82e"] },
];

// 下書き（draft: true）は、アドレスの末尾に ?draft を付けたときだけ見せる
if (!new URLSearchParams(location.search).has("draft")) {
  for (let i = works.length - 1; i >= 0; i--) if (works[i].draft) works.splice(i, 1);
}

// ============================
// 共通の道具
// ============================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function esc(t) {   // 文字をそのまま表示する（HTMLとして解釈させない）
  return String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const pad = (n) => String(n).padStart(2, "0");
const color = (v, d) => (/^#[0-9a-f]{3,8}$/i.test(v || "") ? v : d);   // 色の欄には色の値だけを通す

// ============================
// 作品ごとのイメージ（画像がないときに自動で描く）
//   作品を表す1文字（glyph）と色（palette）で、作品ごとに違う図柄にする
// ============================
// 画像のタグを作る。images/sizes.js に小さい版の一覧があれば、表示する大きさに合った版をブラウザに選ばせる
//   sizes: その場所での表示幅の目安（例 "33vw" は画面の幅の3分の1）
function imgAttrs(src, sizes) {
  const v = (window.IMG_SIZES || {})[src];
  if (!v || !v[1].length) return `src="${esc(src)}"`;
  const set = v[1].map((w) => `${src.replace(/\.webp$/, `-w${w}.webp`)} ${w}w`).concat(`${src} ${v[0]}w`).join(", ");
  return `src="${esc(src)}" srcset="${esc(set)}" sizes="${esc(sizes)}"`;
}
const SIZES_CARD = "(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw";
function poster(work, i, sizes = SIZES_CARD) {
  if (work.image) return `<img ${imgAttrs(work.image, sizes)} alt="" loading="lazy">`;
  const p = work.palette || [];
  const a = color(p[0], "#141414"), b = color(p[1], "#f5f5f5"), c = color(p[2], "#141414");
  const g = esc(work.glyph || [...work.title][0]);
  const font = `font-family="Shippori Mincho, serif" font-weight="800"`;
  const layouts = [
    `<circle cx="300" cy="375" r="230" fill="${a}"/><text x="300" y="465" font-size="300" text-anchor="middle" fill="${b}" ${font}>${g}</text>`,
    `<rect x="0" y="0" width="600" height="420" fill="${a}"/><text x="40" y="620" font-size="360" fill="${c}" ${font}>${g}</text>`,
    `<text x="300" y="560" font-size="500" text-anchor="middle" fill="none" stroke="${a}" stroke-width="3" ${font}>${g}</text><circle cx="470" cy="160" r="46" fill="${a}"/>`,
    `<path d="M0 750 L600 120 L600 750 Z" fill="${a}"/><text x="60" y="380" font-size="300" fill="${c}" ${font}>${g}</text>`,
    `<g fill="${a}">${Array.from({ length: 6 }, (_, k) => `<rect x="${k * 100}" y="0" width="50" height="750" opacity="${0.25 + k * 0.12}"/>`).join("")}</g><text x="300" y="490" font-size="320" text-anchor="middle" fill="${c}" ${font}>${g}</text>`,
  ];
  return `<svg viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="600" height="750" fill="${b}"/>${layouts[i % layouts.length]}</svg>`;
}

// ロゴマークの絵：作品の色の面の中央に、ロゴを置く（FVと詳細の最初の画像で使う）
//   商品がある作品（sotto・アヒルさんなど）には logo を付けず、商品そのものの写真（image）を見せる
//   logo: { src: 画像, bg: 背景色, size: 横幅の割合(%), tall: 縦長のときは高さで合わせる }
function logoArt(w, sizes) {
  const l = w.logo;
  if (!l || !/^images\/[\w\-./]+$/.test(l.src || "")) return "";
  const size = Math.min(90, Math.max(10, Number(l.size) || 50));
  const dim = l.tall ? `height:${size * 1.6}%` : `width:${size}%`;
  // ブラウザに伝える表示幅。横長のロゴは面の幅の size%（上限84%）で出るので、その幅を伝える
  // （実際より小さく伝えると、小さい版が選ばれて引き伸ばされ、粗く見える）
  const shown = l.tall ? sizes : `${Math.min(size, 84)}vw`;
  return `<div class="logo-art" style="background:${color(l.bg, "#ffffff")}"><img ${imgAttrs(l.src, shown)} alt="" style="${dim}"></div>`;
}

// ============================
// 作品の詳細（全画面のページとして開く）
//   大きな写真 → 作品名と説明 → 制作物のカード → worksに戻る → other works
// ============================
let shownWorks = works.slice();   // 詳細で見られる作品の一覧（ログイン後は非公開作品も足す）
const modal = $("#modal");
const zoom = $("#zoom");
let openIndex = 0;
let shots = [];      // いま開いている作品の制作物（gallery）
let shotIndex = 0;
const okImage = (p) => /^images\/[\w\-./]+$/.test(p || "") && !p.includes("..");   // images/ フォルダの中の画像だけを通す
function openWork(i) {
  openIndex = (i + shownWorks.length) % shownWorks.length;
  const w = shownWorks[openIndex];
  const url = /^https?:\/\//.test(w.url || "") ? w.url : "";   // http(s) のURLだけリンクにする
  const shortUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const web = w.layout === "web";       // Webサイト向けの見せ方
  modal.classList.toggle("is-web", web);
  $("#modal-art").innerHTML = logoArt(w, "60vw") || poster(w, openIndex, "90vw");   // ロゴがあればロゴを最初に見せる
  // 図解（あれば）
  const fig = $("#modal-figure");
  const hasFig = w.figure && okImage(w.figure.src);
  fig.hidden = !hasFig;
  fig.innerHTML = hasFig ? `<img ${imgAttrs(w.figure.src, "(max-width: 760px) 860px, 90vw")} alt="${esc(w.figure.alt || "")}" loading="lazy">` : "";
  $("#modal-title").textContent = w.title;
  $("#modal-meta").textContent = [w.company, w.category, w.year].filter(Boolean).join(" — ");
  $("#modal-desc").textContent = w.desc || "";
  $("#modal-role").textContent = w.role || "—";
  $("#modal-point").textContent = w.point || "—";
  const credit = $("#modal-credit");
  credit.textContent = w.credit || "";
  credit.hidden = !w.credit;
  // 制作物のカード
  shots = (w.gallery || []).filter((g) => okImage(g.src));
  $("#modal-gallery").innerHTML = shots.map((g, k) => `
    <li><button type="button" class="dcard${g.panel ? " is-panel" : ""}" data-shot="${k}">
      <span class="dcard-art"><img ${imgAttrs(okImage(g.thumb) ? g.thumb : g.src, web ? (g.panel ? "90vw" : "78vw") : "(max-width: 760px) 50vw, 30vw")} alt="" loading="lazy"></span>
      <span class="dcard-work">${esc(w.title)}</span>
      <span class="dcard-title">${esc(g.title || g.caption || "")}</span>
      ${g.tag ? `<span class="dcard-tag">${esc(g.tag)}</span>` : ""}
    </button></li>`).join("");
  // other works：この作品の次から順に、最大4つ
  const others = [];
  for (let k = 1; k < shownWorks.length && others.length < 4; k++) others.push((openIndex + k) % shownWorks.length);
  $("#modal-other").innerHTML = others.map((n) => `
    <li><button type="button" class="dcard" data-index="${n}">
      <span class="dcard-art">${poster(shownWorks[n], n, "(max-width: 760px) 46vw, 23vw")}</span>
      <span class="dcard-title">${esc(shownWorks[n].title)}</span>
      <span class="dcard-tag">${esc(shownWorks[n].year || "")}</span>
    </button></li>`).join("");
  $(".other").hidden = others.length === 0;
  const link = $("#modal-link");
  link.textContent = web ? `${shortUrl} ↗` : "サイトを見る ↗";
  link.hidden = !url;
  if (url) link.href = url; else link.removeAttribute("href");
  if (!modal.open) {
    modal.showModal();
    history.pushState({ work: true }, "");   // ブラウザの「戻る」で一覧に戻れるようにする
  }
  modal.scrollTop = 0;
}
// 閉じる：×、サイト名、「worksに戻る」、Esc、ブラウザの「戻る」
["#modal-close", "#modal-home", "#modal-back"].forEach((id) => $(id).addEventListener("click", () => modal.close()));
modal.addEventListener("close", () => { if (history.state && history.state.work) history.back(); });
addEventListener("popstate", () => { if (zoom.open) zoom.close(); if (modal.open) modal.close(); });
$("#modal-other").addEventListener("click", (e) => {
  const b = e.target.closest(".dcard");
  if (b) openWork(Number(b.dataset.index));
});

// 制作物を大きく見る（左右キーでも前後に移動できる）
function showShot(k) {
  shotIndex = (k + shots.length) % shots.length;
  const g = shots[shotIndex];
  const img = $("#zoom-img");
  const zv = (window.IMG_SIZES || {})[g.src];
  if (zv && zv[1].length) {
    img.srcset = zv[1].map((w) => `${g.src.replace(/\.webp$/, `-w${w}.webp`)} ${w}w`).concat(`${g.src} ${zv[0]}w`).join(", ");
    img.sizes = "90vw";
  } else { img.removeAttribute("srcset"); img.removeAttribute("sizes"); }
  img.src = g.src;
  img.alt = g.title || "";
  $("#zoom-title").textContent = g.title || "";
  $("#zoom-cap").textContent = g.caption || "";
  $("#zoom-count").textContent = `${pad(shotIndex + 1)} / ${pad(shots.length)}`;
  if (!zoom.open) zoom.showModal();
  zoom.scrollTop = 0;
}
$("#modal-gallery").addEventListener("click", (e) => {
  const b = e.target.closest(".dcard");
  if (b) showShot(Number(b.dataset.shot));
});
$("#zoom-prev").addEventListener("click", () => showShot(shotIndex - 1));
$("#zoom-next").addEventListener("click", () => showShot(shotIndex + 1));
$("#zoom-close").addEventListener("click", () => zoom.close());
zoom.addEventListener("click", (e) => { if (e.target === zoom || e.target.tagName === "FIGURE") zoom.close(); });
zoom.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showShot(shotIndex - 1);
  if (e.key === "ArrowRight") showShot(shotIndex + 1);
});

// ============================
// ファーストビュー：作品のビジュアルを大きく、ゆっくり切り替える
// ============================
const FEATURED = works.map((_, i) => i);   // FVで見せる作品（works の番号）。全部見せる
const SLIDE_MS = 5500;                     // 1枚を見せる時間（ミリ秒）
const slidesEl = $("#hero-slides");
const captionEl = $("#hero-caption");
const countEl = $("#hero-count");
const pauseBtn = $("#hero-pause");
slidesEl.setAttribute("aria-hidden", "true");
// 縦長の絵柄を切らずに中央へ置き、左右は絵柄の背景色で埋める
slidesEl.innerHTML = FEATURED.map((wi) => {
  const w = works[wi];
  const bg = w.image || w.logo ? "" : ` style="background:${color((w.palette || [])[1], "#f5f5f5")}"`;
  const art = logoArt(w, "60vw") || (w.image ? poster(w, wi, "(max-width: 760px) 180vw, 100vw") : poster(w, wi).replace('preserveAspectRatio="xMidYMid slice"', 'preserveAspectRatio="xMidYMid meet"'));
  return `<div class="slide"${bg}>${art}</div>`;
}).join("");
const slides = [...slidesEl.children];
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
let current = 0;
let timer = null;
let playing = !motionQuery.matches;   // 「動きを減らす」設定の人には、最初は止めておく

// 作品名ボタンは1つだけ作り、文字を入れ替える（フォーカスが外れないように）
captionEl.innerHTML = `<button type="button" class="caption-btn" id="caption-btn"></button><small id="caption-year"></small>`;
const captionBtn = $("#caption-btn");
const captionYear = $("#caption-year");

function showSlide(n) {
  slides[current].classList.remove("is-active");
  current = (n + slides.length) % slides.length;
  slides[current].classList.add("is-active");
  const w = works[FEATURED[current]];
  // 作品名はすぐ切り替え（表示中の作品と、押したときに開く作品を必ずそろえる）
  captionBtn.textContent = w.title;
  captionYear.textContent = w.year;
  captionEl.classList.remove("is-fade");
  void captionEl.offsetWidth;
  captionEl.classList.add("is-fade-in");
  countEl.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
}
function startSlides() {
  clearInterval(timer);
  if (!playing) return;
  // 詳細を開いている間と、作品名にキーボードで合わせている間は送らない
  timer = setInterval(() => { if (!modal.open && document.activeElement !== captionBtn) showSlide(current + 1); }, SLIDE_MS);
}
function updatePause() {
  pauseBtn.textContent = playing ? "pause" : "play";
  pauseBtn.setAttribute("aria-pressed", String(!playing));
  pauseBtn.setAttribute("aria-label", playing ? "スライドを一時停止" : "スライドを再生");
  startSlides();
}
pauseBtn.addEventListener("click", () => {
  playing = !playing;
  if (playing) showSlide(current + 1);   // 再生したらすぐ次へ進める
  updatePause();
});
motionQuery.addEventListener("change", () => { if (motionQuery.matches) playing = false; updatePause(); });
slides[0].classList.add("is-active");
showSlide(0);
updatePause();
slidesEl.addEventListener("click", () => openWork(FEATURED[current]));
captionBtn.addEventListener("click", () => openWork(FEATURED[current]));

// ============================
// 公開作品の一覧
// ============================
const INITIAL = 9;                   // 最初に見せる件数。残りは「＋」で表示
const grid = $("#grid");
const moreBtn = $("#more");
grid.innerHTML = works.map((w, i) => `
  <li data-category="${esc(w.category)}">
    <button class="card" type="button" data-index="${i}" aria-haspopup="dialog">
      <span class="card-art" aria-hidden="true">${poster(w, i)}</span>
      <span class="card-title">${esc(w.title)}</span>
      <span class="card-year">${esc(w.year)}</span>
    </button>
  </li>`).join("");
const items = [...grid.children];
// 絞り込みボタンは、作品のカテゴリから自動で作る
const cats = [...new Set(works.map((w) => w.category))];
$("#filters").innerHTML = ["all", ...cats].map((c, k) =>
  `<button class="filter${k === 0 ? " is-active" : ""}" data-filter="${esc(c)}" aria-pressed="${k === 0}">${esc(c.toLowerCase())}</button>`).join("");
let expanded = false;
let filter = "all";

function applyGrid() {
  let shown = 0, matched = 0;
  items.forEach((li) => {
    const match = filter === "all" || li.dataset.category === filter;
    if (match) matched++;
    const visible = match && (expanded || filter !== "all" || matched <= INITIAL);
    li.hidden = !visible;
    if (visible) shown++;
  });
  moreBtn.hidden = expanded || filter !== "all" || matched <= INITIAL;
  $("#count").textContent = `${shown}件の作品を表示中`;
}
moreBtn.addEventListener("click", () => {
  expanded = true;
  applyGrid();
  items.slice(INITIAL).forEach((li) => li.classList.add("is-in"));
  items[INITIAL]?.querySelector(".card")?.focus();   // 追加された作品へ移動
});
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filter = btn.dataset.filter;
  $$(".filter").forEach((b) => {
    const on = b === btn;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  items.forEach((li) => li.classList.add("is-in"));
  applyGrid();
});
applyGrid();
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openWork(Number(card.dataset.index));
});

// ============================
// 実務の実績（ログインした人だけ）
//   private-works.js の暗号化データを、入力されたIDとパスワードで復号して表示する。
//   正しいIDとパスワードがないと、ファイルを直接見ても中身は読めない。
// ============================
(() => {
  const form = $("#login"), msg = $("#login-msg"), area = $("#private"), lock = $("#lock");
  const KEY = "portfolio-login";   // このタブを閉じるまでログイン状態を覚えておく
  const data = window.PRIVATE_WORKS;
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function unlock(id, pw) {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey("raw", enc.encode(`${id}\n${pw}`), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt: unb64(data.salt), iterations: data.iter },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(data.iv) }, key, unb64(data.data));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  function show(content) {
    const offset = works.length;
    const list = content.works.map((w) => {
      const g = content.groups.find((x) => x.key === w.group);
      return { ...w, category: w.label || w.category, company: g ? g.label : "" };
    });
    shownWorks = works.concat(list);
    $("#private-note").textContent = content.note || "";
    let n = 0;
    $("#private-groups").innerHTML = content.groups.map((g) => {
      const rows = list.map((w, i) => ({ w, i })).filter(({ w }) => w.group === g.key);
      if (!rows.length) return "";
      return `<section class="pgroup" aria-label="${esc(g.label)}">
        <header class="pgroup-head"><h3>${esc(g.label)}</h3><span class="pgroup-en">${esc(g.en || "")}</span><span class="pgroup-count">${rows.length} works</span></header>
        ${g.summary ? `<p class="pgroup-summary">${esc(g.summary)}</p>` : ""}
        <ol class="rows">${rows.map(({ w, i }) => `
          <li><button class="row-btn" type="button" data-index="${offset + i}" aria-haspopup="dialog">
            <span class="row-no">${pad(++n)}</span>
            <span class="row-title">${esc(w.title)}</span>
            <span class="row-year">${esc(w.year)}</span>
          </button></li>`).join("")}</ol>
      </section>`;
    }).join("");
    lock.hidden = true;
    area.hidden = false;
  }

  async function tryLogin(id, pw, quiet) {
    if (!data || !crypto?.subtle) { msg.textContent = "このブラウザでは実績データを開けませんでした。"; return; }
    try {
      const content = await unlock(id, pw);
      try { sessionStorage.setItem(KEY, JSON.stringify([id, pw])); } catch {}
      show(content);
    } catch {
      if (!quiet) {
        msg.textContent = "IDかパスワードが違います。";
        form.classList.remove("is-shake"); void form.offsetWidth; form.classList.add("is-shake");
      }
      try { sessionStorage.removeItem(KEY); } catch {}
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("#login-btn");
    btn.disabled = true;
    msg.textContent = "確認しています…";
    await tryLogin($("#login-id").value.trim(), $("#login-pw").value, false);
    if (!area.hidden) msg.textContent = "";
    btn.disabled = false;
  });
  $("#private-groups").addEventListener("click", (e) => {
    const b = e.target.closest(".row-btn");
    if (b) openWork(Number(b.dataset.index));
  });
  $("#logout").addEventListener("click", () => {
    try { sessionStorage.removeItem(KEY); } catch {}
    shownWorks = works.slice();
    $("#private-groups").innerHTML = "";
    area.hidden = true;
    lock.hidden = false;
    form.reset();
    msg.textContent = "ログアウトしました。";
    $("#login-id").focus();
  });
  // 同じタブで再読み込みしたときは、ログイン状態を復元
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (saved) tryLogin(saved[0], saved[1], true);
  } catch {}
})();

// ============================
// スマホのメニュー
// ============================
const menuBtn = $("#menu-btn");
const menu = $("#menu");
const behindMenu = [$(".logo"), $("#main"), $(".site-footer")];
function setMenu(open) {
  const wasOpen = menu.classList.contains("is-open");
  menu.classList.toggle("is-open", open);
  behindMenu.forEach((el) => { el.inert = open; });   // 開いている間は背後を操作できなくする
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  document.body.style.overflow = open ? "hidden" : "";
  if (!open && wasOpen) menuBtn.focus();                // 閉じたら開閉ボタンへ戻す（開いた後はTabでメニューへ進める）
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => {
  if (!e.target.closest("a") || !menu.classList.contains("is-open")) return;
  behindMenu.forEach((el) => { el.inert = false; });
  menu.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "メニューを開く");
  document.body.style.overflow = "";                    // リンク先へそのまま移動させる
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });
matchMedia("(min-width: 761px)").addEventListener("change", (e) => { if (e.matches && menu.classList.contains("is-open")) setMenu(false); });

// ============================
// スクロールで静かに表示
// ============================
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
}, { rootMargin: "0px 0px -8% 0px" });
$$(".block .label, .block-body > *, .works-head, .grid > li").forEach((el) => {
  el.classList.add("rv");
  io.observe(el);
});

$("#year").textContent = new Date().getFullYear();
