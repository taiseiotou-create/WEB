# プロジェクト: WEB

デザイナー向けポートフォリオサイト。

## Claude への指示
- 回答・説明・コードコメント・コミットメッセージは**日本語**で書く。
- 変更する前に、何をするかを短く説明する。大きな変更は先に計画を見せる。
- 初心者にもわかるように、専門用語には簡単な補足をつける。
- 秘密情報（APIキー、パスワード、`.env`）はコミットしない。

## 構成（決まったら追記）
- 技術スタック: 素の HTML / CSS / JavaScript（ビルド不要）
- ファイル: `index.html`（構成）/ `styles.css`（見た目。色は先頭の `:root` で一括管理）/ `script.js`（作品データ `works` 配列と動き）
- 確認方法: `index.html` をブラウザで開く。Playwright でスクリーンショットを撮って見た目を確認する
- 作品の追加・変更は `script.js` の `works` 配列を編集する（`image` に画像パス、`glyph` に作品を表す1文字、`palette` に色 [メイン, 背景, サブ]）
- FVのスライドと、作品詳細の最初の画像は、`logo: { src, bg, size, tall }` があればロゴマークを色の面の中央に置いて見せる（`logoArt()`）。**商品がある作品（sotto のタオル、アヒルさんのシール・カレンダーなど）は logo を付けず、商品そのものの写真（`image`）を見せる**。logo を使うのはWebサイトの作品など。ロゴは高解像度で用意する：HSと暮らすは公式サイトのSVGを淡い水色 #e6f4fa の面に（白だとサイトの背景と区別できないため）、HSVCJ は `brand/hsvcj/` の正式データ（2026年12月更新）から切り出したSVGを、ロゴの紺 #1E3A5F の面に白抜きで、ひとこと、そばに。は2026年12月に作った消印のロゴ（正式データは `brand/kotoba/`。基本形・白抜き・1色・丸だけ・小さい簡略版・横1行の題字のSVG。文字は輪郭の図形にしてある）を、サイトの生成り #f7f4ea の面に
- 画像がない作品は、`poster()` が glyph と palette から作品ごとの図柄（SVG）を自動生成して表示する
- 作品の詳細は全画面のページとして開く（参考：gooddesigncompany.com の brands ページ）。大きな写真 → 左に作品名・右に説明 → 制作物のカード（3列）→「worksに戻る」→ other works
- 制作物のカードは `gallery: [{ src: "images/…", title: "題", tag: "分類", caption: "説明", thumb: "カード用の画像（省略可）" }]` で足す。カードを押すと大きく表示される。`credit` は詳細に添える一文
- Webサイトの作品は `layout: "web"` を足す（参考：gooddesigncompany.com の projects ページ）。`gallery` の画面が、淡いグレーの面に影つきで1枚ずつ縦に積まれる。`image` にはブラウザの窓を描いた表紙画像を入れる。`figure: { src, alt }` を足すと、説明の下に図解を大きく見せる
- サイトの画面を撮るときは、日本語書体 Noto Sans CJK JP を入れ（`apt-get install -y fonts-noto-cjk`）、1440×1016・2倍の解像度（deviceScaleFactor: 2）で撮って WebP で保存する。書体が無いと中国語用の書体で代用され、文字の形が崩れる
- WebP 画像を足したり差し替えたりしたら `python3 tools/make-variants.py` を実行する。表示の大きさに合わせた小さい版（`-w640` など）と一覧 `images/sizes.js` が作られ、縮小表示のざらつきを防ぐ
- 画像のまわりに線は引かない。白い画面は、グレーの面と影で背景から浮かせる
- `draft: true` の作品は下書き。アドレスの末尾に `?draft` を付けたときだけ表示される（ただしデータ自体は公開ファイルに含まれるので、見られて困るものは入れない）
- 自主企画「sotto」の正式なロゴ・マークのデータ（SVG）は `brand/sotto/`。川上さんが Illustrator で確定した形なので、形・比率は変えない（マークは藍 #2B4C7E の1色、文字は墨 #45423C）
- デザイン方針：白背景・黒文字のミニマル（参考：gooddesigncompany.com の雰囲気）。欧文は Libre Caslon Text、和文は Shippori Mincho。装飾より作品を主役にする
- 構成：ヘッダー（works / archive / about / contact）→ FV（公開作品のスライド。`FEATURED`・`SLIDE_MS` で調整）→ works（3列グリッド。カテゴリの絞り込みは作品データから自動生成、`INITIAL` 件を超えたら「＋」）→ archive（実務の実績・ログイン）→ about → contact
- `images/` の紙の写真素材と `tools/make-paper.py` は、前のデザインで使っていたもの（現在は未使用）
- 「このポートフォリオサイト」と「グラフィック個展」は作品から外した（個展は about の経歴にだけ残している）
- contact の「お問い合わせフォーム」リンクは、今は仮のページ `contact.html`（準備中の案内）へつながる。本番のフォーム（Googleフォームなど）ができたら、`index.html` の `.contact-form-link` の href をそのURLに差し替え、`contact.html` は消してよい
- 制作物のカードは横長の画像の真ん中を切り抜いて見せるため、極端に横長の画像（5枚1組のポスターなど）は粗くなる。元の画像からカードの比率（405:286）で切り抜いた `-thumb.webp` を作り、`thumb` に指定する（路面電車の企画のポスター・天井・柱などで実施済み）
- 画像の粗さは、表示の大きさ×画面の高精細の倍率に対して画素が足りているかで調べる。目安：パソコンの全幅（FV・詳細の最初の画像）は横2900px以上、拡大表示は横2000px以上。sotto の写真は元が横1400〜1600pxと小さかったため、AIの超解像（Real-ESRGAN x4plus、ncnn版。GPUなしで1枚30分ほど）で2倍に作り直している（表紙 `images/sotto/cover.webp` ・写真 `photo-*.webp`・`tape.webp` の7枚、横2800〜3200px）。画像生成（Codex）では元と同じ約150万画素までしか作れず、高解像度化には使えない。アヒルさんの小さかった絵6枚（900〜1536px）も同じ方法で2000px以上に作り直した（平らな塗りの絵は x4plus-anime、水彩風の絵と写真は x4plus。水彩風の絵は紙のざらつきが少しなめらかになる）
- デザインの参考調査は `docs/design-research.md`
- `works` 配列は**公開作品だけ**（自主制作・個人のサイト）。`url` に公開URLを入れると詳細に「サイトを見る」リンクが出る
- 会社員・業務委託の実績は**非公開**。勤務先・取引先の会社名は、サイトの文面にもこのリポジトリにも書かない（広告代理店、求人メディアの会社、のように業種で書く）。パスワードで暗号化した `private-works.js` に入っていて、サイトの「実務の実績」でIDとパスワードを入れた人だけが読める
  - 編集手順: ① `PORTFOLIO_ID=… PORTFOLIO_PASSWORD=… node tools/private-works.mjs decrypt` で `private/works.json` に戻す → ② 編集 → ③ 同じ書き方で `encrypt` → ④ `private-works.js` をコミット
  - `private/` フォルダ（暗号化前の元データ）とID・パスワードは**絶対にコミットしない**（`.gitignore` 済み）
  - パスワードを変えたいときは、①で復号したあと新しいパスワードで③を実行する

## Codex（ChatGPT）との連携
Claude が設計・指示役、Codex が実装・レビュー・調査の実行役。
- クラウドでは「WEB」環境を使う（OpenAIへの通信許可と Codex の自動インストール済み）。
- セッション開始時に `codex login status` を確認する。未ログインなら `codex login --device-auth` をバックグラウンドで起動し、表示されたURLとコードをユーザーに伝える。
- 調査・実装を頼む: `codex exec --skip-git-repo-check "依頼内容"`（書き込みを許すときは `--sandbox workspace-write`）
- レビューを頼む: `codex review`
- Claude と Codex に同じファイルを同時に編集させない。Codex の結果は Claude が確認してからユーザーに要約する。
