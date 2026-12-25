// お問い合わせのフォーム（トップの #contact）へのリンクと、フォームの件名に先に入れておく言葉。
// 取り組みのページなどから来た人が、何の話かを書き直さなくて済むようにする。
// about は、件名を引くための鍵（取り組みは slug）。住所に書かれた文字をそのまま画面に出さないように、鍵から件名を引く。
export const contactHref = (about?: string) => (about ? `/?about=${encodeURIComponent(about)}#contact` : "/#contact")

// 取り組みの個別のページから来た時の件名。
export const projectSubject = (name: string) => `${name}の取り組みについて`

// 取り組みのほかのページから来た時の件名。
export const CONTACT_SUBJECTS: Record<string, string> = {
  ai: "AIについて",
  voice: "声の記録について",
  saibo: "AIエージェントについて",
  lab: "勝手に開発シリーズの実験について",
  trials: "AIで試したことについて",
  botsu: "没企画シリーズについて",
  zukan: "街で見つけたサイについて",
  rakugaki: "落書き帳の絵について",
}
