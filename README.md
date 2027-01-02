# スタジオサイタマ 公式サイト（studiosaitama.com）

スタジオサイタマ合同会社（Studio Saitama LLC）の公式サイト <https://studiosaitama.com/> のソースです。

スタジオサイタマ（Studio Saitama／すたじおさいたま）は、埼玉県さいたま市のさいたま事務所を拠点に活動する会社です。これまでの「仕事」はAIに任せ、気のいい仲間と喋るところから仕事をつくります。AI導入設計・AIエージェント設計、事業構想、ブランド戦略設計、コミュニティ運営まで、取引先と一緒に進めています。

*Studio Saitama LLC is a creative and technology company working from its office in Saitama City, Japan. This repository holds the source of its official website.*

| ページ | URL |
|---|---|
| トップ | <https://studiosaitama.com/> |
| 取り組み・実績の一覧 | <https://studiosaitama.com/projects/> |
| 主な取り組みの個別のページ | `https://studiosaitama.com/projects/<名前>/` |
| お知らせの一覧 | <https://studiosaitama.com/news/> |
| ミズベクエストの紹介ページ（体験デモつき） | <https://studiosaitama.com/mizube-quest/> |
| 会社概要・よくある質問 | <https://studiosaitama.com/company/> |
| 代表のプロフィール | <https://studiosaitama.com/company/chiaki-kato/> |
| 代表の考えの記録 | <https://studiosaitama.com/company/chiaki-kato/kangae/> |
| 情報セキュリティ基本方針 | <https://studiosaitama.com/company/security-policy/> |
| 埼玉のAI、略してサイ | <https://studiosaitama.com/ai/>（`/aix/` から転送します） |
| 声の記録（話したことをAIの手がかりにするまで） | <https://studiosaitama.com/ai/voice/> |
| サイ坊（自社のAIエージェント）の紹介 | <https://studiosaitama.com/ai/saibo/> |
| 勝手に開発シリーズ（自社の実験） | <https://studiosaitama.com/ai/lab/> |
| AIで試したこと（年表と、小さな実験の記録） | <https://studiosaitama.com/ai/trials/> |
| 没企画シリーズ（やってみて、やめた企画） | <https://studiosaitama.com/projects/botsu/> |
| サイ図鑑（街で見つけたサイの記録） | <https://studiosaitama.com/zukan/> |
| 落書き帳（イラストと落書き） | <https://studiosaitama.com/rakugaki/> |
| 2027年の年賀状（160枚の一覧） | <https://studiosaitama.com/projects/nengajo/2027/> |

会社の基本の情報（商号・所在地・設立・代表社員・事業内容）は会社概要のページに、お問い合わせの窓口はトップの CONTACT にあります。

## 作り

- Next.js 15（App Router）・React 19・TypeScript・Tailwind CSS
- `next.config.mjs` の `output: "export"` で静的な HTML に書き出し、GitHub Pages で配信します（独自ドメインは `public/CNAME`）

| 場所 | 中身 |
|---|---|
| `app/` | ページ（トップ・`projects/`・`projects/[slug]/`・`projects/botsu/`・`projects/wazao-ippon/log/`・`projects/nengajo/2027/`・`news/`・`news/[slug]/`・`company/`・`company/security-policy/`・`ai/`・`ai/voice/`・`ai/saibo/`・`ai/lab/`・`ai/trials/`・`zukan/`・`rakugaki/`・404）、共通のレイアウト、アイコン |
| `components/` | 各節の部品（ナビ・フッター・3D の表示など） |
| `lib/site.ts` | サイトに載せる会社の事実の正本。題名・説明・構造化データ・会社概要はここから読みます |
| `lib/people.ts` | 代表のプロフィールの正本（名前とよみ・経歴・これまでの活動・取材と寄稿と登壇・本人のアカウント）。プロフィールのページ（`/company/chiaki-kato/`）と人物の構造化データはここから読みます。公開済みの事実だけを書き、出どころの無い年は書きません。写真の原本はこのリポに置かず、社内の素材置き場にあります |
| `lib/kangae.ts` | 代表の「考えの記録」の正本（発言・主題・取り組み）。ページ（`/company/chiaki-kato/kangae/`）、取り組みのページから発言へ戻るリンク（`components/related-kangae.tsx`）、発言の構造化データはここから読みます。載せるのは、公開した文、仲間とのチャットや社内の資料に本人が書いた文、本人が話した言葉だけです。相手の名前と発言、取引先の名前と案件、金額、個人の事情は書かず、録音の文字起こしと、チャットや資料の写しはこのリポに置きません。番号は通し番号で、後から変えません（決まりはファイルの頭の注釈） |
| `lib/nengajo-2027.ts` | 2027年の年賀状の一覧（番号と、サイと羊の持ち物）。だれに送ったかは書きません。画像は差出人の住所を抜いた軽い写しで、刷った物の原本はこのリポに置かず、社内の素材置き場にあります |
| `lib/contact.ts` | お問い合わせのフォームへのリンクと、フォームの件名に先に入れておく言葉 |
| `lib/projects.ts` | 取り組みのデータの正本。トップの PROJECTS、一覧、個別のページ、構造化データはここから読みます |
| `lib/news.ts` | お知らせのデータの型と、配信済みのプレスリリース。トップの NEWS・`/news/`・フィード（`/feed.json`・`/feed.xml`）はここから読みます |
| `lib/posts/` | お知らせの記事と、日々の記録（1〜2 文）。1 件 1 ファイルの JSON で、ファイル名が `slug` になります。足したら `node scripts/posts.mjs sync` でサイトマップをそろえ、`node scripts/posts.mjs check` で形・画像・リンク先を確かめます（`pnpm build` も最初に確かめ、誤りがあれば止まります） |
| `lib/seo.ts` | 題名・説明と構造化データ（JSON-LD）の組み立て |
| `public/` | 画像・`robots.txt`・`sitemap.xml`・IndexNow の鍵のファイル。トップの 3D は `3d/`（3D のデータ・先に出す静止画・3D を映すプログラムと、その許諾の `THIRD-PARTY-LICENSES.txt`）と、読み込みに失敗したときの予備の `suigetsu-rhino.glb`。3D の原本はこのリポに置かず、社内の素材置き場にあります |
| `public/mizube-quest/` | ミズベクエストの紹介ページ。ほかのページと違い、HTML をそのまま置いています（文・題名・説明・構造化データは `index.html` を直します） |
| `assets/fonts/` | 和文の書体の元のファイルと許諾（SIL Open Font License） |
| `scripts/` | 和文の書体づくり、AI 向けの案内（`llms.txt`）づくり、IndexNow への知らせ、画像の最適化、OG 画像の生成、検索順位の見張り（説明は `docs/seo-rank-watch.md`） |
| `data/seo/` | 検索順位の見張りの公開の設定と、空のひな形（実測の数字はこのリポに入れません） |

## 検索エンジンと AI に向けたファイル

- `public/sitemap.xml` は手で書いています。ページを足したら URL を足し、ページを直したらそのページの `lastmod` を直します。`lib/posts/` の記事の分は `node scripts/posts.mjs sync` が足します。
- `llms.txt`（AI に向けたサイトの案内）は、`pnpm build` の最後に `scripts/build-llms.mjs` が `out/` に作ります。`sitemap.xml` にあるページの題名・説明と、トップの構造化データにある会社の事実を並べるだけなので、手で直すものはありません。
- 公開のたびに、`sitemap.xml` の `lastmod` が直近 2 日のうちの URL を、`scripts/indexnow.mjs` が IndexNow（Bing などが受け取る更新の知らせ）へ送ります。送れなくても公開は成功のままです。

## 手元で動かす

Node.js 20 と pnpm 9 を使います。

```sh
pnpm install
pnpm dev
pnpm build
```

`pnpm dev` は開発用のサーバーを起こし、`pnpm build` は `out/` に静的な HTML を書き出します。

どちらも先に `scripts/build-fonts.mjs` を動かし、サイトで使う文字だけの和文の書体（Zen Kaku Gothic New）を `app/fonts/` に作ります。使う文字は `app/`・`components/`・`lib/` の文から集めるので、文を足しても手で直すものはありません（`pnpm dev` の途中で新しい漢字を足したときだけ、起こし直すと書体に入ります）。`next build` を直接動かすときは、先に `node scripts/build-fonts.mjs` を動かします。

`next.config.mjs` は組み立ての時に型と ESLint のエラーを止めません。型は別に調べます。

```sh
pnpm exec tsc --noEmit
```

## 公開

`main` に入った変更は、`.github/workflows/deploy.yml` が組み立てて GitHub Pages に出します。変更はブランチを切って、プルリクエストで入れます。

会社の事実を直すときは `lib/site.ts` を直します。公開されている事実だけを書き、本店の番地・電話番号・金額は載せません。

## 取り組みを足す・直す

取り組みは `lib/projects.ts` の 1 件を足すか直すと、トップ・一覧（カード・表・年ごと）・構造化データに出ます。

- 載せるのは、公開すると決めた取り組みだけです。このリポは誰でも読めるので、決まる前の下書きも入れません。金額・契約の条件・取引先の個人名は書きません
- `detail` を付けた取り組みは、個別のページ `/projects/<slug>/` ができます。`detail.lede` は「スタジオサイタマは、〜で〜を担当しました」のように、主語・場所・年・役割が 1 文で分かる形にします（検索結果の説明にも使います）
- `detail.image` は写真です。写真を使わない取り組みは、代わりに `detail.panel`（名前の札）を付けます
- `detail.sections` を付けると、個別のページの本文が「どんな取り組みか」「どう関わったか」などの節に分かれます。したことの一覧は、節の `points`（短い見出しと 1〜2 文）に書きます
- トップと一覧の導入の文（`PROJECTS_COPY`）は、載せている取り組みに合わせて書いています。足したら、ここも見直します
- `slug` は URL になります。一度公開したら変えません
- 個別のページを足したら、`public/sitemap.xml` にその URL を足します（手書きです）。写真は `public/images/projects/` に webp で置き、`node scripts/card-images.mjs add /images/projects/<名前>.webp` で、スマホ用の軽い版を作ります（足し忘れると、重い元の写真がそのまま出ます）。写真を差し替えた時は `node scripts/card-images.mjs` で作り直します（作り直しを忘れると、組み立ての前の確かめで止まります）
- トップの SPECIALITY の「たとえば」に並ぶ仕事は、`lib/site.ts` の `SERVICES` の `examples` で選びます。`slug` の個別のページへのリンクになります
- 一覧の画面に、絞り込みの入口は置いていません。`/projects/#tag=DX`・`/projects/#area=…` のような # つきのリンクで開いた時だけ、その語や領域の取り組みに絞って出ます
- 埼玉のAIのページ（`/ai/`）の「AIを使った取り組み」は、`lib/projects.ts` の `AI_CASE_LIST` で選びます。先頭の 1 件が大きく出ます
- 一覧の 3 つの見せ方は、同じ HTML を CSS で並べ替えています。中身は最初から HTML にあるので、見せ方を足すときも中身をスクリプトで後から差し込む形にしません
- 選んだ見せ方は、同じタブの中でだけ覚えます（個別のページから戻った時に、同じ見せ方で開きます）。見せ方ごとに URL は分けません
- 個別のページの終わりの「一覧へ」は、`/projects/#<slug>`（一覧の中の、その取り組みの所）へ戻します

## ページどうしのつなぎ方

- メニューとフッターは、`lib/site.ts` の `SITE_MENU` から同じ並びで出します
- 情報セキュリティ基本方針は `SITE_MENU` に入れず、`lib/site.ts` の `SECURITY_POLICY` を使ってフッター最下段と会社概要の「会社情報」からリンクします。方針の末尾には「会社概要へ」を置きます
- 埼玉のAIの中のページは、`lib/site.ts` の `AI_PAGES` に並べます（`/ai/`・`/ai/voice/`・`/ai/saibo/`・`/ai/lab/`・`/ai/trials/` の 5 つ）。メニュー・フッター・ページの頭の並び・入口のカードが、この一覧を使います
- ページの終わりのお問い合わせは、`components/contact-cta.tsx` の `ContactCta` でそろえます
- お問い合わせへのリンクは `/?about=<鍵>#contact` の形で、フォームの件名が先に入ります。リンクは `lib/contact.ts` の `contactHref` でつくります。鍵は、取り組みなら `slug`、ほかのページは同じファイルの `CONTACT_SUBJECTS` にあるものです。ページを足したら、ここに件名を足します
- 外のサイトへのリンクは、`components/external-link.tsx` の `ExternalLink` を使います（別のタブで開き、↗ と読み上げの注が付きます）

## 並びと日付

- お知らせと、取り組みの一覧は、新しい順に並べます。取り組みの一覧のカードと表だけは、自分たちで始めたことを先に置きます
- 年表や活動の記録のように、経緯を読むものは、古い順に並べます。導入の文に「古い順に」と一言添えます
- 日付は「2021年3月19日」と書きます。幅の狭い行の中だけ「2021.3.19」にします（月と日の頭に 0 を付けません）。そろっていない所は、そのページを直す時に合わせます
