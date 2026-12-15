# スタジオサイタマ 公式サイト（studiosaitama.com）

スタジオサイタマ合同会社（Studio Saitama LLC）の公式サイト <https://studiosaitama.com/> のソースです。

スタジオサイタマ（Studio Saitama／すたじおさいたま）は、埼玉県さいたま市のさいたま事務所を拠点に活動するクリエイティブ＆テクノロジーカンパニーです。AI活用設計・AIエージェント設計、事業構想、ブランド戦略設計、コミュニティ運営まで、領域を跨いでスモールチームをサポートします。

*Studio Saitama LLC is a creative and technology company working from its office in Saitama City, Japan. This repository holds the source of its official website.*

| ページ | URL |
|---|---|
| トップ | <https://studiosaitama.com/> |
| 会社概要・よくある質問 | <https://studiosaitama.com/company/> |
| AI協業（AIX） | <https://studiosaitama.com/aix/> |

会社の基本の情報（商号・所在地・設立・代表社員・事業内容）は会社概要のページに、お問い合わせの窓口はトップの CONTACT にあります。

## 作り

- Next.js 15（App Router）・React 19・TypeScript・Tailwind CSS
- `next.config.mjs` の `output: "export"` で静的な HTML に書き出し、GitHub Pages で配信します（独自ドメインは `public/CNAME`）

| 場所 | 中身 |
|---|---|
| `app/` | ページ（トップ・`company/`・`aix/`・404）、共通のレイアウト、アイコン |
| `components/` | 各節の部品（ナビ・フッター・3D の表示など） |
| `lib/site.ts` | サイトに載せる会社の事実の正本。題名・説明・構造化データ・会社概要はここから読みます |
| `lib/seo.ts` | 題名・説明と構造化データ（JSON-LD）の組み立て |
| `public/` | 画像・3D モデル・`robots.txt`・`sitemap.xml` |
| `scripts/` | 画像の最適化、OG 画像の生成、検索順位の見張り（説明は `docs/seo-rank-watch.md`） |
| `data/seo/` | 検索順位の見張りの公開の設定と、空のひな形（実測の数字はこのリポに入れません） |

## 手元で動かす

Node.js 20 と pnpm 9 を使います。

```sh
pnpm install
pnpm dev
pnpm build
```

`pnpm dev` は開発用のサーバーを起こし、`pnpm build` は `out/` に静的な HTML を書き出します。

`next.config.mjs` は組み立ての時に型と ESLint のエラーを止めません。型は別に調べます。

```sh
pnpm exec tsc --noEmit
```

## 公開

`main` に入った変更は、`.github/workflows/deploy.yml` が組み立てて GitHub Pages に出します。変更はブランチを切って、プルリクエストで入れます。

会社の事実を直すときは `lib/site.ts` を直します。公開されている事実だけを書き、本店の番地・電話番号・金額・取引先の名前は載せません。
