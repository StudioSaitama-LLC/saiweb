// お知らせの記事と日々の記録を、lib/posts/<slug>.json（1 件 1 ファイル）から読む。組み立ての時だけ動く。
// 形の検査は scripts/posts.mjs（組み立ての最初に動き、誤りがあれば止める）。ここでは読んで並べるだけにする。
// 検査の対象にならない名前のファイル（「.」で始まるものなど）は、ここでも読まない。
// ファイルを読む（fs）ので、ブラウザで動く部品（"use client"）からは読み込まない。

import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import type { NewsArticle, NewsNote } from "./news"

type Post = ({ type: "article" } & NewsArticle) | ({ type: "note" } & NewsNote)

const DIR = join(process.cwd(), "lib", "posts")

// 新しい順。同じ日のものは slug の順にして、いつ組み立てても同じ並びにする。
const POSTS = readdirSync(DIR)
  .filter((file) => /^[a-z0-9][a-z0-9-]*\.json$/.test(file))
  .map((file) => JSON.parse(readFileSync(join(DIR, file), "utf8")) as Post)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export const POST_ARTICLES: NewsArticle[] = POSTS.filter((p) => p.type === "article")
export const POST_NOTES: NewsNote[] = POSTS.filter((p) => p.type === "note")
