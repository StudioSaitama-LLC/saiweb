// WAZAO-IPPON の活動の記録（/projects/wazao-ippon/log/）。年ごとに、日付の順に並べる。
// 出どころは、公式サイト・Instagram・PR TIMES・写真の撮影日・社内の記録。値段、人の名前（公開していない職人・顧客）、協賛の中身は書かない。
import type { TimelineItem } from "@/components/timeline"

export const WAZAO_LOG_PATH = "/projects/wazao-ippon/log/"

export type WazaoItem = TimelineItem & { id: string }
// headBreak: head を、言葉の切れ目ごとに「/」で区切った物（年ごとの写真カードの題で使う。くわしくは lib/projects.ts の titleBreak）。
//   カードの欄は狭い（スマートフォンで 8 字ほど）ので、1 つのまとまりは、題の後ろの印を足しても 7 字ほどまでにする。
export type WazaoYear = { year: string; head: string; headBreak?: string; text: string; cover: { src: string; alt: string; width: number; height: number }; items: WazaoItem[] }

const IMG = "/images/wazao-log"
const ph = (name: string, alt: string) => ({ src: `${IMG}/${name}.webp`, alt, width: 640, height: 480 })
const cover = (name: string, alt: string) => ({ src: `${IMG}/cover-${name}.webp`, alt, width: 1200, height: 750 })
// 動画は重いので、このリポには入れず、公式サイトの写真と同じ置き場から流す。1 つの話に、横長（-film）と縦長（-reel）の 2 本。
// 差し替える時は、同じ名前で上書きせず、番号を上げた新しいファイルを置いて、ここの番号を替える（見た人の手元に、古い動画が残るため）。
const VIDEO = "https://pub-197a2129a35c40e8ab8fb64a949e43e6.r2.dev/videos/wazao-log"
// YouTube にも出した動画は、film の 3 つ目に、YouTube の URL の「v=」の後ろの文字を足す（動画の窓に「YouTube で見る」が出る）。
// 例: film("egi-makurazaki", 1, "ISdzDdOkNCM")。YouTube に出していない動画は、2 つ目までで書く。
const film = (name: string, no: number, youtubeId?: string) => ({ wide: `${VIDEO}/${name}-film-${no}.mp4`, tall: `${VIDEO}/${name}-reel-${no}.mp4`, ...(youtubeId ? { youtube: `https://www.youtube.com/watch?v=${youtubeId}` } : {}) })
const site = (slug: string, label = "公式サイトの記事") => [{ label, href: `https://wazao-ippon.com/${slug}` }]
const pr = (no: string) => [{ label: "プレスリリース", href: `https://prtimes.jp/main/html/rd/p/0000000${no}.000056466.html` }]

export const WAZAO_LOG: WazaoYear[] = [
  {
    year: "2020",
    head: "渓流から、和竿へ",
    headBreak: "渓流から、/和竿へ",
    text: "渓流釣りに通ううちに、埼玉県川口市の和竿師と出会いました。竹の竿でルアーを投げてみるところから、すべてが始まります。",
    cover: cover("2020", "渓流の岩の上に置いた、和竿と赤いリール"),
    items: [
      { id: "2020-ig", date: "2020.9.18", kind: "発信", head: "Instagramを始める", text: "最初の投稿は、渓流の動画「都市から川へ」。", links: [{ label: "WAZAO-IPPONのInstagram", href: "https://www.instagram.com/wazaoippon/" }] },
      { id: "2020-hokkaido", date: "2020.10", kind: "釣り行", head: "秋の北海道へ、和竿を持って初めての旅", text: "9月に北海道で釣りをして帰り、布袋竹の和竿を手に入れて、10月にもう一度渡りました。リールを付けて、渓流のルアー釣りを試しています。この後、北海道へは毎年通うことになります。", place: "北海道", links: site("editorials/hokkaido-2020-okawari"), image: ph("2020-iwana", "渓流の浅瀬に並べた、イワナと和竿") },
      { id: "2020-mag", date: "2020.10.29", kind: "発信", head: "フリーマガジン「渓流への渇望」", text: "「サカナスゴイサイタマ編集部」の名前で、渓流の写真と文をInstagramに載せました。", links: site("editorials/hokkaido-2020-okawari"), image: ph("2020-mag", "渓流の水の中に置いた、和竿と赤いリール") },
      { id: "2020-bamboo", date: "2020.12.8", kind: "訪問", head: "川口の竿師の倉庫で、竹の見かたを教わる", text: "7種類ほどの竹が立ち並ぶ倉庫で、竹を曲げ比べさせてもらいました。曲げた竹が戻ろうとする力の弱いものを、竿師は「だらしない」と呼びます。", place: "埼玉県川口市", links: site("editorials/darashinai-bamboo"), image: ph("2020-bamboo", "竹の束に囲まれて、細い竹を曲げる竿師") },
      { id: "2020-ttc", date: "2020.12.20", kind: "教室", head: "親子の和竿づくり教室「つくって、つって、くらって」", text: "和竿師に教わって竹の竿をつくり、小学校のプールでニジマスを釣り、さばいて炭火で焼いて食べる教室です。", place: "川口市立安行小学校", links: [...pr("03"), ...site("editorials/oyako-wazao-class-2020")] },
    ],
  },
  {
    year: "2021",
    head: "店を開き、注文が来る",
    headBreak: "店を開き、/注文が来る",
    text: "和竿だけを扱うオンラインストアを開き、埼玉の工芸館と上野の文化会館で初めて竿を並べました。渓流ルアー用の和竿の受注も、この年に始めています。",
    cover: cover("2021", "畳の上に並べた、色と節のちがう和竿"),
    items: [
      { id: "2021-open", date: "2021.1.15", kind: "商品", head: "和竿のオンラインストア「WAZAO-IPPON」の開店を発表", text: "竿を売るほか、家に眠る和竿の修理とオーダーメイドを受け付け、素材も販売しました。", links: pr("04") },
      { id: "2021-lineup", date: "2021.3.31", kind: "商品", head: "品ぞろえを広げる", text: "テンカラ、ヘラ、タナゴに加え、ハゼやキス、カワハギの竿、鮎竿、青い漆で直した昭和の竿まで並べました。", links: pr("07"), image: ph("2021-lineup", "木の台に並べた、細い和竿") },
      { id: "2021-ogawa", date: "2021.4.20–25", kind: "展示", head: "埼玉伝統工芸会館でのポップアップ", text: "和竿師による製作の実演と販売、修理と加工の受付をしました。", place: "埼玉県小川町", links: site("editorials/ogawamachi-ueno-events-2021"), image: ph("2021-joints", "和竿の継ぎ目と、巻いた糸の模様") },
      { id: "2021-order", date: "2021.5.31", kind: "開発", head: "渓流ルアー用の和竿の受注生産を始める", text: "埼玉県の伝統工芸士と一緒に開発した、布袋竹の竿です。", links: [...pr("09"), ...site("editorials/inheritor-record", "公式サイトの記事（開発の記録）")] },
      { id: "2021-ueno", date: "2021.6.1–6", kind: "展示", head: "東京文化会館でのポップアップ", text: "渓流ルアー用の和竿を展示し、その場で振ってもらいました。", place: "東京都・上野", links: [...pr("09"), ...site("editorials/ogawamachi-ueno-events-2021")] },
      { id: "2021-pvc", date: "2021.7.28", kind: "商品", head: "塩ビ管で、竿を梱包する", text: "海外へ送る時は塩ビ管に入れる、という手順を1月に書き出していました。7月に灰色の管、11月に紺色の管で梱包しています。", links: site("editorials/packing-with-pvc") },
      { id: "2021-en", date: "2021.8", kind: "発信", head: "英語での発信を始める", text: "英語で和竿を紹介すると、海外からの問い合わせが増えました。" },
      { id: "2021-atlia", date: "2021.8.14–15", kind: "教室", head: "アトリアの講座「和竿師からまなぶ！ 竹釣竿に初挑戦」", text: "館が主催する子どもと親子向けの講座で、つくり方の動画と持ち帰る資料をつくり、当日の補助もしました。", place: "川口市立アートギャラリー・アトリア", links: [{ label: "館の年報（PDF）", href: "https://atlia.jp/wp-content/uploads/2025/02/annual_2021_R3.pdf" }, ...site("editorials/atlia-bamboo-rod-class-2021")], image: ph("2021-atlia", "竹の竿の握りを確かめる手") },
      { id: "2021-ogawa-class", date: "2021.8.22", kind: "教室", head: "小川町でも、竹の竿づくりの教室", text: "アトリアの講座の一週間後、和竿師が教える同じ竿づくりの教室がありました。講座のためにつくった動画を、ここでも流しました。", place: "埼玉県小川町", links: site("editorials/atlia-bamboo-rod-class-2021") },
      { id: "2021-hokkaido", date: "2021.9", kind: "釣り行", head: "秋の北海道へ、2回目の旅", text: "釧路、帯広、標津、斜里を回り、リールを付ける型の和竿を試しました。", place: "北海道", links: site("editorials/tuna-the-shout-of-2021"), image: ph("2021-hokkaido", "オレンジ色の網の中の、2匹のイワナ") },
      { id: "2021-overseas-inquiry", date: "2021.9–", kind: "商品", head: "Instagramに、海外から竿の買い方を尋ねる問い合わせが届き始める", text: "問い合わせで国や街の名を書いてきた人の中では、イタリアがいちばん多くなっています。当時のサイトは日本語だけでした。", links: site("editorials/letters-from-italy") },
      { id: "2021-kochi", date: "2021.11.13", kind: "訪問", head: "高知の竹竿工房を訪ねる", text: "竹のルアー竿を作るマルタケ屋を訪ねて、白い布の上に並んだ竿を見ました。", place: "高知県", links: site("editorials/kochi-bamboo-squid-2021") },
      { id: "2021-kochi-ika", date: "2021.11.14", kind: "釣り行", head: "高知の夜明け前の海で、コウイカを釣る", text: "暗いうちから海に出て、赤い竹竿と餌木でコウイカを釣りました。", place: "高知県", links: site("editorials/kochi-bamboo-squid-2021"), image: ph("2021-kochi", "夜の舗装の上に並んだ、コウイカと赤い竹竿と餌木") },
      { id: "2021-hachiku", date: "2021.12.24", kind: "訪問", head: "淡竹（はちく）の仕分けと、油抜きを見せてもらう", text: "20年近く寝かせたという淡竹を、節と丸さと虫食いを見ながら分けていく作業です。最後に、竹を火であぶって油を抜くところも見せてもらいました。", place: "埼玉県川口市", links: site("editorials/darashinai-bamboo"), image: ph("2021-hachiku", "地面に広げた竹の山と、選り分ける竿師の手") },
      { id: "2021-school", date: "2021", kind: "教室", head: "栄東中学・高等学校での授業", text: "代表の母校で、生徒がWAZAO-IPPONを題材に、SNSと動画の使い方を考える全10回の講座を開きました。", place: "埼玉県さいたま市" },
    ],
  },
  {
    year: "2022",
    head: "竿から、釣り道具の文化へ",
    headBreak: "竿から、/釣り道具の/文化へ",
    text: "鹿児島県枕崎市で、イカ釣りの道具「餌木（えぎ）」の職人を訪ねました。関心は、竿から日本の釣り道具全体へ広がっていきます。",
    cover: cover("2022", "箱に入った、削りかけの餌木の木型"),
    items: [
      { id: "2022-fes", date: "2022.1.21–23", kind: "出展", head: "釣りフェスティバル2022に初めて出展", text: "トラウトルアー用の和竿を「釣りの情緒を解放するIPPON」として紹介しました。", place: "オンライン開催" },
      { id: "2022-three-piece", date: "2022.1.26", kind: "開発", head: "三本継ぎの渓流ルアー竿の試作を、動画に撮る", text: "しまうと50センチ、つなぐと約4フィートの、布袋竹の竿です。川の奥まで持っていけるように、川口の職人につくってもらいました。三本継ぎの和竿は、この年の秋に北海道の川で使っています。", links: site("editorials/three-piece-retake-2022"), image: ph("2022-three-piece", "竹の筒と、3本に分けた和竿") },
      { id: "2022-egi-feb", date: "2022.2.19–20", kind: "訪問", head: "枕崎の餌木の工房と、坊津の資料館へ", text: "薩摩烏賊餌木の工房「山神工房」で、餌木の形に木を削るところを見せてもらいました。翌日は坊津歴史資料センター輝津館で、昔の餌木の展示を見ています。", place: "鹿児島県枕崎市・南さつま市", links: site("editorials/satsuma-egi-bonotsu-2022"), image: ph("2022-egi-box", "「枕崎烏賊餌木」と書かれた木箱と、布を巻いた餌木") },
      { id: "2022-nichinan", date: "2022.2.21–22", kind: "釣り行", head: "日南の港で、車の鍵を海に落とす", text: "餌木を見に行った旅の続きで、宮崎県の日南市の港へ。レンタカーの鍵を海に落とし、16分後にはエギングを始めました。合鍵は鹿児島の便利屋さんが届けてくれて、イカは翌日の夜、鹿児島の港で1杯釣っています。", place: "宮崎県日南市・鹿児島県", links: site("editorials/nichinan-key-2022"), image: ph("2022-nichinan", "青空の下の、深い青緑色の港") },
      { id: "2022-kurokawa", date: "2022.3.4", kind: "訪問", head: "福岡の和竿工房を訪ねる", text: "九州を回る旅の初日に、和竿工房（くろかわ）へ。塗りの竿が並び、竹の束が立つ部屋で、竿を曲げて見せてもらいました。", place: "福岡県", links: [...site("editorials/kurokawa-rod-fukuoka-2022", "公式サイトの記事（工房の訪問）"), ...site("editorials/kyushu-2022-fukuoka-makurazaki", "公式サイトの記事（九州の旅）")], image: ph("2022-kurokawa", "黒く塗った竿に、筆で入った「くろかわ作」の銘") },
      { id: "2022-kyushu", date: "2022.3.5–8", kind: "訪問", head: "九州を回る旅。佐賀の牡蠣の筏から、鹿児島の夜のイカまで", text: "福岡の和竿工房を訪ねた翌日は佐賀の牡蠣を育てる筏へ、その次の日はTULALAのリール「リスぐるま」を見ました。鹿児島では、昼に阿久根の釣具店で昔の餌木を見て、夜更けに長島町のあたりの岸壁でイカを3杯釣っています。", place: "佐賀県・鹿児島県", links: site("editorials/kyushu-2022-fukuoka-makurazaki") },
      { id: "2022-egi", date: "2022.3.8", kind: "訪問", head: "枕崎の餌木の職人を、もう一度訪ねる", text: "2月に続いて、薩摩烏賊餌木の工房「山神工房」へ。木を削り、色を重ねるところを見せてもらいました。", place: "鹿児島県枕崎市", links: [{ label: "代表が書いた記事（BRUTUS.jp）", href: "https://brutus.jp/post-200491/" }, ...site("editorials/kyushu-2022-fukuoka-makurazaki", "公式サイトの記事（九州の旅）")], image: ph("2022-egi", "削った木の餌木を手に持つ職人の手元"), video: { title: "枕崎の餌木の職人を訪ねる", note: "2022年2月と3月の訪問から", alt: "小刀で木を削り、餌木の形を出す手元", poster: `${IMG}/2022-egi-video.webp`, seconds: 69, ...film("egi-makurazaki", 1, "ISdzDdOkNCM") } },
      { id: "2022-egi-sale", date: "2022.3.26", kind: "商品", head: "枕崎の餌木の販売を知らせる", text: "工房から届いた餌木を、WAZAO-IPPONで販売すると知らせました。" },
      { id: "2022-tulala", date: "2022.4", kind: "協働", head: "ロッドメーカーのTULALAとの交流が始まる", text: "一緒に釣りに出かけ、催しにも出るようになりました。", links: site("editorials/ogaken-26h-2022") },
      { id: "2022-tulala-trip", date: "2022.4.8–15", kind: "釣り行", head: "大阪を起点に、岐阜の川と北陸の港、和歌山の磯をまわる", text: "ロッドメーカーのTULALAの人と一緒の旅で、移動に26時間を使いました。北陸の夜の港でソイ、岐阜の夜明けの川でイワナを釣りました。イワナは、竹のグリップの竿に来ています。", place: "大阪府・岐阜県・和歌山県ほか", links: site("editorials/ogaken-26h-2022"), image: ph("2022-tulala-trip", "赤い網の中のイワナと、竹のグリップに付けた緑のリール") },
      { id: "2022-14peaks", date: "2022.5.28–29", kind: "出展", head: "西湖のキャンプの催しに、合同ブースで出る", text: "登山家が中心になって開いた「14PEAKS HIMALAYA CAMP & DAY」に、ロッドメーカーのTULALAと同じブースで出ました。湖のほとりのブースに、竹の竿が並びました。", place: "山梨県富士河口湖町・西湖", links: site("editorials/himalaya-camp-saiko-2022") },
      { id: "2022-tanakichi", date: "2022.6.5", kind: "訪問", head: "手賀沼のタナゴ釣りの店、たなきちを訪ねる", text: "ドラマ「ちょい釣りダンディ」のタナゴ釣りの回に使う竿と小道具の相談で、「淡水小物釣具工房 たなきち」へ。細い竿と小さな道具を見ました。", place: "千葉県・手賀沼", links: site("editorials/tanakichi-to-saonaka-2022"), image: ph("2022-tanakichi", "木目の机に並んだ、塗りの小箱や巾着などの小さな道具") },
      { id: "2022-saonaka", date: "2022.7", kind: "協働", head: "江戸和竿師の竿中親方と出会う", text: "たなきちの店主、育房（いくぼう）さんの紹介でした。この出会いから、釣りの世界の先輩たちとの交流が広がりました。", links: site("editorials/tanakichi-to-saonaka-2022") },
      { id: "2022-saoyoshi", date: "2022.7", kind: "協働", head: "横浜竿の竿師、竿好さんと出会う", text: "竿好（さおよし）さんは、海の竿「横浜竿」を作る竿師です。翌年には一緒にカワハギ釣りの船に乗り、工房で竹の火入れを見せてもらいました。", links: site("editorials/saoyoshi-yokohama-rod-2022"), image: ph("2022-saoyoshi", "革の上に置いた、スピニングリール付きの和竿") },
      { id: "2022-drama", date: "2022.7.4", kind: "協働", head: "ドラマ「ちょい釣りダンディ」の制作に関わる", text: "釣りの漫画を原作にした、BSテレ東の全12話のドラマです。この日から放送が始まりました。", links: site("editorials/choi-tsuri-dandy-tv") },
      { id: "2022-museum", date: "2022.7.17", kind: "教室", head: "博物館の催しで、和竿づくりの実演を配信", place: "埼玉県立歴史と民俗の博物館" },
      { id: "2022-kit", date: "2022.8.7", kind: "商品", head: "家で竹の釣り竿をつくれる「おうちで竹竿キット」を売り出す", text: "2021年から、川口の和竿の組合の事業として、竿づくりのキットと教材の動画をつくってきました。キットには、穂先と手元の2本を継いでつくる竿の材料一式と、写真つきの手順書が入っています。つくり方は、工程ごとの動画でも見られます。" },
      { id: "2022-hokkaido", date: "2022.9", kind: "釣り行", head: "秋の北海道へ、3回目の旅", text: "根室、知床、標津、帯広で、トラウトや鮭を和竿で狙いました。", place: "北海道", links: [...site("editorials/hokkaido-2022-autumn-nemuro", "公式サイトの記事（釧路から根室へ）"), ...site("editorials/hokkaido-2022-autumn-shiretoko", "公式サイトの記事（知床へ）")], image: ph("2022-hokkaido", "北海道の渓流と、リールを付けた和竿") },
      { id: "2022-furuyama", date: "2022.10.11", kind: "訪問", head: "千葉の、古山さんの食堂で過ごす夜", text: "僕らが「シーバス釣りのレジェンド」と呼ぶ古山さんの食堂で、卓を囲んで食事をしました。10月30日の夜には、壁ぎわに何十本もの竿が立てかけてあり、翌年の2月1日の夜には、道具箱に頭の赤いルアーが並んでいました。", place: "千葉県", links: site("editorials/furuyama-seabass") },
      { id: "2022-koshiki", date: "2022.11.4–6", kind: "釣り行", head: "甑島で、枕崎の餌木を使う", text: "高速船で甑島へ渡り、夜の海で、枕崎の工房の親方から授かった餌木を使いました。イカは、餌木の腰に抱きついていました。", place: "鹿児島県・甑島", links: site("editorials/satsuma-egi-bonotsu-2022"), image: ph("2022-koshiki", "濡れたコンクリートの上の、イカと緑の餌木") },
      { id: "2022-classic", date: "2022.11.10", kind: "発信", head: "「クラシックをおもちゃのように」", text: "伝統を、身近な遊びとして扱う。その考えを投稿に書きました。" },
      { id: "2022-tanbo", date: "2022.12", kind: "発信", head: "連載「#和製釣具探訪」", text: "鹿児島の餌木の起源と形を、日本語と英語で紹介し続けました。", image: ph("2022-trays", "箱に並んだ、色とりどりの餌木") },
      { id: "2022-handcraft", date: "2022.12.18", kind: "出展", head: "第13回ハンドクラフトエキシビションに初めて出展", text: "手づくりの釣り具の展示即売会です。", place: "東京都昭島市" },
      { id: "2022-noritake", date: "2022.12.25", kind: "訪問", head: "名古屋の花屋、フラワーノリタケを訪ねる", text: "店の中の植物の飾りを見て回りました。翌月の釣りフェスティバル2023では、ブースの森づくりをこの店にお願いしています。", place: "愛知県名古屋市", links: site("editorials/plant-decoration-trip") },
      { id: "2022-kusaki", date: "2022.12.26", kind: "協働", head: "日本草木研究所と、竹林を探す", text: "研究所の代表、古谷知華さんと一緒に、竹林を探しに出かけました。翌年の春は、古谷さんの相談から長良川のサツキマスに挑み、5月には研究所と鯖街道の山を歩いています。", links: site("editorials/tomoka-furuya-kusaki") },
      { id: "2022-sakekazari", date: "2022.12.30", kind: "発信", head: "鮭のしめ飾りを、初めてつくる", text: "この年の暮れから毎年、年の瀬に鮭を飾っています。", links: site("editorials/salmon-ornament-ritual") },
    ],
  },
  {
    year: "2023",
    head: "いちばん遠くまで歩いた年",
    headBreak: "いちばん/遠くまで/歩いた年",
    text: "石垣島から北海道まで、釣り道具と作り手を訪ね歩きました。長良川での11日間は、のちの「なんなら釣れなくてもいい。」という言葉につながります。",
    cover: cover("2023", "番号の札を付けて並べた、昔の継ぎ竿"),
    items: [
      { id: "2023-fes", date: "2023.1.20–22", kind: "出展", head: "釣りフェスティバル2023。会場での出展は初めて", text: "一番小さなブースに、名古屋の花屋「FlowerNoritake」と植物の「空想の森」をつくり、和竿を置きました。", place: "パシフィコ横浜", links: [...site("editorials/tsuri-fes-2023"), ...site("editorials/plant-decoration-trip", "公式サイトの記事（花屋と森づくり）")], image: ph("2023-forest", "枝葉と苔でつくった森のブースに置いた和竿") },
      { id: "2023-jgfa", date: "2023.1.28", kind: "訪問", head: "JGFAの新春パーティーに出る", text: "ジャパンゲームフィッシュ協会（JGFA）の第22回新春パーティーに、何人かで申し込んで出ました。", place: "東京都・大塚", links: site("editorials/jgfa-new-year") },
      { id: "2023-ishigaki", date: "2023.2.10", kind: "釣り行", head: "石垣島で、島のエギを探す", text: "船から和竿でルアー釣りを試し、島の人がつくる「焼きエギ」を訪ねました。", place: "沖縄県石垣島", links: [...site("editorials/wazao-expedition-01a-ishigaki-escape", "公式サイトの記事（船の釣り）"), ...site("editorials/wazao-expedition-01b-ishigaki-egi", "公式サイトの記事（エギ）"), ...site("editorials/deadstock-record", "公式サイトの記事（デッドストックの一年半）")], image: ph("2023-ishigaki", "針金に吊るした、石垣島の木のエギ"), video: { title: "石垣島で、島のエギを探す", note: "2023年2月の訪問から", alt: "「エギ売ります！」の看板の横に吊るした、木のエギ", poster: `${IMG}/2023-ishigaki-video.webp`, seconds: 72, ...film("egi-ishigaki", 1, "y3SeE0NfTXM") } },
      { id: "2023-brutus", date: "2023.2.23", kind: "掲載", head: "BRUTUS.jpに記事が2本", text: "「竹の和竿をルアーロッドに。〈WAZAO-IPPON〉が考える、情緒ある釣り道とは」と、代表が書いた「薩摩烏賊餌木の魅力」。", links: [{ label: "BRUTUS.jpの記事", href: "https://brutus.jp/post-200318/" }, ...site("editorials/brutus", "公式サイトのお知らせ")] },
      { id: "2023-miyako", date: "2023.2.25", kind: "訪問", head: "宮古島と池間島のエギを訪ねる", text: "遠浅の海に合わせて、ゆっくり沈むようにつくられたエギです。", place: "沖縄県宮古島市", links: site("editorials/miyako-ikema-egi-2023"), image: ph("2023-miyako", "白い箱に置いた、オレンジ色のエギ") },
      { id: "2023-tsurijoho", date: "2023.3–", kind: "協働", head: "釣り雑誌「つり情報」の連載に参加", text: "東京湾のトラフグやタイを、和竿で狙いました。", place: "東京湾", links: [...site("editorials/tsuri-joho-tairaba-2023", "公式サイトの記事（タイラバ）"), ...site("editorials/tokyo-bay-fugu-kattou", "公式サイトの記事（トラフグ）")], image: ph("2023-tsurijoho", "東京湾の船の上で、大きく曲がる和竿") },
      { id: "2023-pickup", date: "2023.4.7", kind: "訪問", head: "和竿教室の生徒だった方を訪ねる", text: "江戸和竿の竿師・寿作（初代）が東京・中野で開いていた教室の、生徒だった方から連絡をもらいました。竿づくりの道具やテキスト、雑誌の連載「竿つくり入門」を見せてもらい、昔の話を聞きました。", links: site("editorials/watanabe-rod-class-2023"), image: ph("2023-souko", "札を付けて布の上に並べた、古い和竿の部品と道具") },
      { id: "2023-kawahagi", date: "2023.4.9", kind: "釣り行", head: "横浜竿の職人と、カワハギ釣り", text: "船に乗った人の7割ほどが、和竿を使っていました。", place: "神奈川県三浦市", links: [...site("editorials/wazao-kawahagi-koajiro"), ...site("editorials/saoyoshi-yokohama-rod-2022", "公式サイトの記事（竿師との一年）")], image: ph("2023-kawahagi", "船の上から海へ向けた、赤い和竿") },
      { id: "2023-masuo", date: "2023.4.16", kind: "出展", head: "「鱒王GP2023」にブースを出す", text: "TULALAに誘われ、釣り雑誌が主催する大会の会場に道具を並べました。", place: "浜名湖フィッシングリゾート", links: site("editorials/masuou-gp-2023"), image: ph("2023-masuo", "ブースに並べた和竿とルアー") },
      { id: "2023-satsuki", date: "2023.4.26–", kind: "釣り行", head: "長良川のサツキマスに、11日間", text: "川に通い続けても、思うような結果は出ませんでした。このときの経験が、のちの「なんなら釣れなくてもいい。」につながります。", place: "岐阜県・長良川", links: [...site("editorials/satsukimasu-fishing-journal-part1", "公式サイトの記事（Part 1）"), ...site("editorials/satsukimasu-fishing-journal-part2", "公式サイトの記事（Part 2）"), ...site("editorials/soeno-tomohiro-portrait", "公式サイトの記事（釣行記を書いた人）")], video: { title: "長良川のサツキマスに、11日間", note: "2023年4月と5月の釣り行から", alt: "夕方の広い川に立つ、2人の釣り人", poster: `${IMG}/2023-satsuki-video.webp`, seconds: 60, ...film("satsukimasu", 1, "rKLlosKoe-0") } },
      { id: "2023-tanago", date: "2023.5–11", kind: "協働", head: "SANTASSÉのデザイナーと、タナゴ釣りを5回", text: "霞ヶ浦のまわりから始めて、最後は琵琶湖まで行きました。", place: "茨城県・滋賀県", links: site("editorials/tanago-with-onuki"), image: ph("2023-tanago", "手のひらに乗せた、小さなタナゴ") },
      { id: "2023-chuzenji", date: "2023.5.11–18", kind: "釣り行", head: "中禅寺湖で、初めてのレイクトラウト", text: "長良川から戻って間もなく、メンバーのひとりが湖へ通い、18日の夕方に30センチの1尾を釣りました。", place: "栃木県・中禅寺湖", links: site("editorials/chuzenji-laketrout-30cm") },
      { id: "2023-rebuild", date: "2023.5.14", kind: "商品", head: "デッドストック和竿の「リビルド」を始める", text: "大量に引き取った昔の和竿を、職人が直して、また使える竿にする取り組みです。", links: [...site("editorials/saito-deadstock-2023"), ...site("editorials/deadstock-record", "公式サイトの記事（デッドストックの一年半）")], image: ph("2023-rebuild", "漆を塗った和竿の節") },
      { id: "2023-sabakaido", date: "2023.5.24", kind: "訪問", head: "鯖街道の山で、竹と草木を探す", text: "和竿に使える布袋竹を求めて、日本草木研究所と一緒に山を歩きました。", place: "滋賀県", links: site("editorials/saba-kaido-kyoto-shiga") },
      { id: "2023-hiire", date: "2023.5.26", kind: "訪問", head: "江戸和竿師の工房で、渓流竿の火入れ", text: "竹に火をとおして真っすぐにする、竿づくりの工程です。", links: site("editorials/hi-ire-saonaka") },
      { id: "2023-hdp", date: "2023.5.30", kind: "掲載", head: "Hot-Dog PRESSの特集「日本のハンドメイド図鑑」", links: site("editorials/hot-dog-press-feature"), image: ph("2023-hdp", "金色の背景の上の、リールを付けた和竿") },
      { id: "2023-brutus-h", date: "2023.5.31", kind: "掲載", head: "BRUTUSの取材で、北海道へ", text: "旭川から女満別まで2泊3日。湖、川、海で、4種のトラウトを和竿で釣りました。", place: "北海道", links: [{ label: "BRUTUS.jpの記事", href: "https://brutus.jp/post-244284/" }, ...site("editorials/brutus-hokkaido-2023", "公式サイトの記事（取材の3日間）")], image: ph("2023-brutus", "夕暮れの湖に立つ釣り人") },
      { id: "2023-koubou", date: "2023.6", kind: "訪問", head: "和竿の工房へ、引き取りに行く", text: "和竿の工房へ、和竿を引き取りに行きました。畳の作業場には、竿づくりの道具が並んでいました。", links: site("editorials/saito-deadstock-2023") },
      { id: "2023-hawaii", date: "2023.6.7–", kind: "釣り行", head: "ハワイで、和竿を振る", text: "ワイキキの運河でバラクーダを狙いました。", place: "ハワイ", links: site("editorials/hawaii-five-hour-search"), image: ph("2023-hawaii", "ハワイで使った和竿と、紅白のルアー") },
      { id: "2023-mino", date: "2023.8.1", kind: "発信", head: "雨よけに、蓑を手に入れる", text: "シロギス釣りの会に向けて、雨と水しぶきを避ける服を探し、フリマアプリで蓑（みの）を買いました。8月1日には、届いていました。", links: site("editorials/mino-arrived") },
      { id: "2023-series", date: "2023.8.5", kind: "発信", head: "「和竿遠征」と「和竿的道具図鑑」", text: "石垣島の旅、横浜竿、江戸和竿の職人、竿づくりの古い教本を、毎日のように投稿しました。" },
      { id: "2023-biku", date: "2023.8.13", kind: "訪問", head: "渓流魚の田舎料理の店を訪ねる", text: "ヤマメやイワナを出す店で、釣った魚を食べることの意味を考えました。", image: ph("2023-biku", "店の灯りの前に吊るして干した魚") },
      { id: "2023-wajima", date: "2023.8.17", kind: "訪問", head: "輪島で、漆の作家と野鍛冶を訪ねる", text: "漆芸家の工房を訪ね、夕方の海で和竿を振りました。能登半島地震の、4か月あまり前のことです。", place: "石川県輪島市", links: site("editorials/wajima-urushi-fishing"), image: ph("2023-wajima", "夕焼けに染まる、輪島の磯") },
      { id: "2023-noto", date: "2023.8.18–19", kind: "訪問", head: "能登から京都へ、釣具店に寄りながら", text: "能登町の「うみとさかなの科学館」で海女漁とイカ漁の展示を見て、七尾の釣具店ではイイダコ釣りのルアー「タコダマ」を見つけました。福井の図書館と敦賀の釣りエサ店にも寄り、19日の夜に京都へ着いています。", place: "石川県・福井県", links: site("editorials/noto-to-kyoto-road-2023"), image: ph("2023-takodama", "青い箱に入った、紅白と銀のタコダマ") },
      { id: "2023-kyozao", date: "2023.8.19–20", kind: "訪問", head: "京都で、途絶えたとされる京竿の足跡を追う", text: "輪島にいる時に届いた問い合わせをきっかけに京都へ向かい、博物館、閉じた釣具店、工房の跡を1日で回りました。", place: "京都市", links: site("editorials/kyozao-detective"), image: ph("2023-kyoto", "旅の途中で見た、夕焼けの水辺と山") },
      { id: "2023-take", date: "2023.8.21", kind: "訪問", head: "帰り道の山で、竿に使える竹を探す", text: "京都からの帰り道、山道を走りながら布袋竹を探しました。その山を戦前から見てきた方とも、立ち話をしています。", links: site("editorials/noto-to-kyoto-road-2023"), image: ph("2023-take", "葉の茂る竹やぶと、節のはっきりした竹") },
      { id: "2023-site", date: "2023.8.31", kind: "発信", head: "公式サイトを、読み物中心に作り直す", text: "商品よりも先に、訪ねた土地と人の記録を並べました。", links: site("news/site-renewal-2023") },
      { id: "2023-hokkaido", date: "2023.9.18", kind: "釣り行", head: "秋の北海道へ、4回目の旅", text: "昔のハゼ竿をルアー用に直して持ち込み、アメマスや鮭を釣りました。穂先を折った失敗も、そのまま公開しました。", place: "北海道", links: [...site("editorials/hokkaido-2023-autumn"), ...site("editorials/deadstock-record", "公式サイトの記事（デッドストックの一年半）")], image: ph("2023-hokkaido", "網に入ったアメマスと、和竿") },
      { id: "2023-akita", date: "2023.9.23", kind: "訪問", head: "秋田の「ソウゾウの森会議」に招かれる", text: "イワナの映画を見て、源流から秋田を考える話し合いに加わりました。帰り道に、盛岡と仙台の竿師も訪ねました。", place: "秋田県・岩手県・宮城県", links: [...site("editorials/akita-sozo-no-mori-2023", "公式サイトの記事（ソウゾウの森会議）"), ...site("editorials/tohoku-wazao-pilgrimage", "公式サイトの記事（盛岡竿と仙台竿）")], image: ph("2023-tohoku", "東北で見た、漆塗りの竿の握り") },
      { id: "2023-editorials", date: "2023.10.2", kind: "発信", head: "公式サイトに読み物を並べ始める", text: "釣りの名著の紹介、和竿の扱い方、遠征の記録を載せました。", links: site("editorials", "読み物の一覧") },
      { id: "2023-balsa", date: "2023.10.14", kind: "訪問", head: "「バルサ50」の生みの親を訪ねる", text: "日本のルアーづくりの初めの頃を支えた、木工の作家です。", place: "埼玉県", links: site("editorials/nishioka-balsa50-2023"), image: ph("2023-balsa", "作家の工房に積まれた、木のルアーの山") },
      { id: "2023-expo", date: "2023.11.3–5", kind: "出展", head: "日本工芸産地博覧会2023に出展", text: "江戸和竿の組合と一緒に出展し、触って、投げて、しならせる体験の会を開きました。", place: "万博記念公園（大阪府）", links: [...site("editorials/japan-craft-expo-osaka"), ...site("editorials/deadstock-record", "公式サイトの記事（デッドストックの一年半）"), ...site("news/japan-craft-expo-2023", "公式サイトのお知らせ")], image: ph("2023-expo", "万博記念公園の会場の棚に並べた和竿") },
      { id: "2023-handcraft", date: "2023.12.3", kind: "出展", head: "第14回ハンドクラフトエキシビションに出展", place: "科学技術館（東京都）", links: site("news/handcraft-exhibition-14", "公式サイトのお知らせ"), image: ph("2023-handcraft", "白と黒の柄の布に並べた和竿と、鹿の角") },
      { id: "2023-shimekazari", date: "2023.12.27–30", kind: "発信", head: "2023年の年の瀬。しめ飾り展、須佐、鮭のしめ飾り", text: "12月27日に、東京・駒場の民芸店のしめ飾り展の写真と、山口県萩市・須佐の様子を発信しました。30日には東京で、鮭と秋田の藁のしめ飾りをつくっています。", links: site("editorials/beniya-mingei") },
    ],
  },
  {
    year: "2024",
    head: "眠っていた竿を、直して出す",
    headBreak: "眠っていた/竿を、/直して出す",
    text: "デッドストックの和竿を直した「レジスタンス」を発表しました。北海道では18日間かけて4種類の竹を試し、渓流ルアー用の竿を仕上げていきます。",
    cover: cover("2024", "川の中の苔むした岩に立てかけた和竿"),
    items: [
      { id: "2024-flag", date: "2024.1", kind: "発信", head: "「釣りは手段で、和竿は旗。」", text: "自分たちが何をしているのかを、公式サイトに書きました。", links: site("editorials/about-wazao-ippon") },
      { id: "2024-fes", date: "2024.1.19–21", kind: "出展", head: "釣りフェスティバル2024に出展", text: "前の年に続いて枝葉の「森」をつくり、「なんなら、釣れなくてもいい。」の板を立てました。", place: "パシフィコ横浜", links: [...site("editorials/tsuri-fes-2024", "公式サイトの記事（三日間の記録）"), ...site("editorials/wazao-statement", "公式サイトの記事（この言葉の話）")], image: ph("2024-fes", "ブースに立てた「なんなら、釣れなくてもいい。」の板") },
      { id: "2024-yokohama", date: "2024.3.30–4.2", kind: "展示", head: "横浜高島屋「LOVE横浜竿展」", text: "百貨店から声がかかり、横浜竿を中心に紹介しました。竿師も店に立ちました。", place: "横浜高島屋", links: site("editorials/yokohama-rod-popup-2024"), image: ph("2024-yokohama", "百貨店の売場に並べた、漆塗りの横浜竿") },
      { id: "2024-tsubame", date: "2024.6.18–19", kind: "訪問", head: "燕で、煙管の工房と鎚起銅器の仕事場を訪ねる", text: "並んだ煙管を見て、和竿とどこか似ていると思いました。翌年の釣りフェスには、この工房に注文した煙管を並べています。", place: "新潟県燕市", links: site("editorials/tsubame-sanjo-pipe-and-rod") },
      { id: "2024-sendai", date: "2024.7.18", kind: "訪問", head: "仙台竿の工房を、もう一度訪ねる", text: "東北をめぐる旅の初日に、前の年の秋に訪ねた仙台竿の工房へ。継ぎ口の内側を、指先で探りながら少しずつ削る仕事の話を聞きました。", place: "宮城県", links: [...site("editorials/sendai-rod-revisit-2024", "公式サイトの記事（この日の訪問）"), ...site("editorials/tohoku-wazao-pilgrimage", "公式サイトの記事（前の年の訪問）")] },
      { id: "2024-shonai", date: "2024.7.19", kind: "訪問", head: "鶴岡で、庄内竿の工房と致道博物館を訪ねる", text: "苦竹1本からつくる庄内竿の仕事を、竿師の工房で見せてもらいました。翌年5月には、鶴岡の磯で開かれた庄内竿釣り大会に参加しています。", place: "山形県鶴岡市", links: site("editorials/shonai-rod-tsuruoka-2024") },
      { id: "2024-akita-iwana", date: "2024.7.20–21", kind: "訪問", head: "秋田・湯沢で、イワナの環境DNAの調査に加わる", text: "映画『ミルクの中のイワナ』が企画した「鱒の未来地図プログラム」に参加しました。1日目は講義と実習、2日目は沢に入って釣りと採水をしています。", place: "秋田県湯沢市", links: site("editorials/akita-iwana-dna") },
      { id: "2024-north", date: "2024.7.31", kind: "掲載", head: "『North Angler's』2024年7月号", text: "北海道の釣り人の連載で、和竿での釣りが紹介されました。" },
      { id: "2024-resistance", date: "2024.8.10", kind: "商品", head: "2024 SUMMER COLLECTION「レジスタンス」", text: "1950〜70年代につくられて眠っていた、のべ竿を直した一点物です。9月には、このうち「IPPON DEADSTOCK 70's」の3本を、Instagramで1本ずつ紹介しました。", links: [...pr("11"), ...site("editorials/deadstock-record", "公式サイトの記事（デッドストックの一年半）")], image: ph("2024-resistance", "直して仕上げた、レジスタンスののべ竿") },
      { id: "2024-wwd", date: "2024.8.19", kind: "掲載", head: "WWDJAPANの読者プレゼント", text: "ファッションのサイトで、レジスタンスの和竿を2名に贈る企画が載りました。", links: site("editorials/wwd-present"), image: ph("2024-wwd", "黒い背景に置いた和竿と、添えた手") },
      { id: "2024-hokkaido", date: "2024.9", kind: "開発", head: "秋の北海道へ、5回目の旅。18日間で4種類の竹を試す", text: "知床、根室、札幌を回り、渓流ルアー用の竿の素材を比べました。この時の試作では、布袋竹と高野竹は折れ、矢竹がいちばん安定していました。", place: "北海道", links: [...site("editorials/shall-we-dance-salmon-part-a", "公式サイトの記事（Part A）"), ...site("editorials/shall-we-dance-salmon-part-b", "Part B"), ...site("editorials/shall-we-dance-salmon-interlude", "幕間"), ...site("editorials/shall-we-dance-salmon-part-c", "Part C")], image: ph("2024-hokkaido", "網に入ったトラウトと、和竿の先") },
      { id: "2024-murakami", date: "2024.10.25–26", kind: "釣り行", head: "村上の三面川で、鮭の調査に初めて加わる", text: "新潟・村上の三面川の「鮭有効利用調査」に、2日間参加しました。2日目には燕の玉川堂のメンバーが加わり、端材を叩いてつくってきてくれた銅のスプーンと和竿で、鮭が釣れました。", place: "新潟県村上市", links: site("editorials/miomote-river-salmon-survey") },
      { id: "2024-kii", date: "2024.11.3–6", kind: "訪問", head: "紀伊半島を回る。鳥羽の海の博物館から、串本へ", text: "大阪へ行くつもりで関東を出て、気づけば紀伊半島を回っていました。鳥羽市立海の博物館で、海女の魔よけの印や、お札の入った釣道具箱、エギの展示を見ています。11月6日の夜明けは、串本の海辺にいました。旅のあいだには、堤防からイカ釣りにも出ています。", place: "三重県・和歌山県", links: site("editorials/kii-peninsula-2024") },
    ],
  },
  {
    year: "2025",
    head: "4年かけた竿を、世に出す",
    headBreak: "4年かけた/竿を、/世に出す",
    text: "渓流ルアー用の和竿「Inheritor」の受注生産を始めました。庄内の磯、貴船の川床、高浜の祭りと、竿を持って土地の行事にも加わっています。",
    cover: cover("2025", "渓流ルアー用の和竿Inheritor。握りと、継ぐ前の3本"),
    items: [
      { id: "2025-fes", date: "2025.1.17–19", kind: "出展", head: "釣りフェス2025に出展", text: "石垣島のエギ、燕の煙管、秋田の天然の釣り糸など、訪ねた土地の道具を標本のように並べました。真ん中には、自社で持つサイの彫刻「水月〜シロサイ〜」を立てました。", place: "パシフィコ横浜", links: [...site("editorials/tsuri-fes-2025", "公式サイトの記事（三日間の記録）"), ...site("editorials/lighter-nightclub-design", "公式サイトの記事（会場に並べたライター）"), { label: "彫刻の話と写真", href: "/news/suigetsu-ritz-carlton-tokyo/" }], image: ph("2025-fes", "木の箱に納めた煙管の道具と、編んだ籠") },
      { id: "2025-inheritor", date: "2025.2", kind: "商品", head: "「Inheritor」の受注生産を始める", text: "2021年に最初の竿の受注を始めてから4年、開発を重ねた渓流ルアー用の和竿です。職人の手づくりで、月に3本まで受けています。", links: [...site("editorials/mountain-stream-lure"), ...site("editorials/inheritor-record", "公式サイトの記事（開発の記録）"), ...pr("12")], image: ph("2025-inheritor", "Inheritorの、漆で仕上げた竹の節") },
      { id: "2025-digit", date: "2025.2", kind: "掲載", head: "Dig-itに掲載", text: "Inheritorの受注生産の開始が記事になりました。", links: [{ label: "Dig-itの記事", href: "https://dig-it.media/lightning/article/859135/" }] },
      { id: "2025-oikon", date: "2025.3.23–24", kind: "釣り行", head: "仲間を送り出す日。金魚の釣り堀から、富山のホタルイカへ", text: "異国へ旅立つ仲間を送る会を開きました。昼は埼玉の金魚の釣り堀でそろって竿を出し、夜は富山へ走って、未明の海岸でホタルイカを探しました。", place: "埼玉県滑川町・富山県", links: site("editorials/masutaro-oikon") },
      { id: "2025-shonai", date: "2025.5.4", kind: "協働", head: "第一回 庄内竿釣り大会に参加", text: "地元の会が開いた、庄内竿でクロダイを狙う大会です。かつて藩士が武芸として釣りを競った磯に立ちました。", place: "山形県鶴岡市", links: site("editorials/shonai-rod-tournament-1st"), image: ph("2025-shonai", "夜明けの磯に立てた、長い庄内竿") },
      { id: "2025-kifune", date: "2025.5.30", kind: "展示", head: "京都・貴船「SANTASSÉ at KIFUNE」", text: "ファッションのレーベルの催しに加わり、貴船の川床に和竿を並べました。会期中の貴船祭では、神輿も担ぎました。", place: "京都市・貴船", links: site("editorials/santasse-at-kifune-2025"), image: ph("2025-kifune", "貴船の席に並べた、木のエギ") },
      { id: "2025-takahama", date: "2025.6.21", kind: "訪問", head: "7年に一度の祭り、高浜七年祭", text: "海辺の町の祭りと、漁村の暮らしを訪ねました。", place: "福井県高浜町", links: site("editorials/takahama-shichinen-matsuri-2025"), image: ph("2025-takahama", "海を背にした神輿と、担ぐ人たち") },
      { id: "2025-basics", date: "2025.8.6", kind: "発信", head: "和竿の基礎と、各地の竿の連載", text: "「和竿って何釣り用の竿なの？」という質問から、竿に表れる土地のちがいまでを書きました。" },
      { id: "2025-hokkaido", date: "2025.9.13–", kind: "釣り行", head: "秋の北海道へ、6回目の旅", text: "フェリーで渡り、知床で鮭を、朱鞠内湖で湖の魚を追いました。", place: "北海道", links: site("editorials/hokkaido-2025-record"), image: ph("2025-hokkaido", "北海道の川で、網に入った魚") },
      { id: "2025-wwd-reuse", date: "2025.10.4", kind: "出展", head: "「WWDJAPAN REUSE MARKET 2025」に、小さく出店する", text: "ファッションのリユースの市に、木の餌木を持っていきました。フライフィッシングの道具のランヤードを、アクセサリーとして身につけた人もいました。", place: "ゴールドウイン本社", links: site("editorials/wwd-reuse-bear-mate") },
      { id: "2025-murakami", date: "2025.11.21", kind: "釣り行", head: "村上の三面川で、鮭の調査", text: "雨で水が多く、調査の班に鮭は釣れませんでした。翌日は、高松の催しへ向かっています。", place: "新潟県村上市", links: site("editorials/murakami-salmon-journey-2025") },
      { id: "2025-kawahagi", date: "2025.11.30", kind: "釣り行", head: "全員が和竿の、カワハギの会に出る", text: "小網代港の釣船、丸十丸が開いている「和竿で釣るカワハギの会」に参加しました。参加者は全員が和竿で、釣果ではなく釣りの楽しさを競う会です。", place: "神奈川県三浦市", links: site("editorials/wazao-kawahagi-koajiro") },
    ],
  },
  {
    year: "2026",
    head: "水辺の記録を、海の向こうへ",
    headBreak: "水辺の/記録を、/海の向こうへ",
    text: "季節の魚を追う連載「釣暦」を始め、撮りためた写真を写真集にまとめました。11月には、ニューヨークで和竿と道具を並べています。",
    cover: cover("2026", "ニューヨークの会場の机に並べた和竿とエギ"),
    items: [
      { id: "2026-fes", date: "2026.1", kind: "出展", head: "釣りフェス2026「壁｜REAL ≒ FAKE ≒ LURE」", text: "各地で拾った本当の言葉と、つくった「嘘」の情景を並べた壁を見せました。", place: "パシフィコ横浜", links: site("editorials/tsuri-fes-2026"), image: ph("2026-fes", "赤い字で「WAZAO IPPON」と書いた、ブースの壁") },
      { id: "2026-koyomi", date: "2026.4.25", kind: "発信", head: "連載「釣暦」を始める", text: "1月から12月まで、月ごとに季節の魚を釣りに行き、釣り方と来歴、旅、食べることを書く連載です。最初は霞ヶ浦の鮒でした。", place: "茨城県・霞ヶ浦", links: site("editorials/funa-nokkomi"), image: ph("2026-funa", "霞ヶ浦で釣った鮒と網") },
      { id: "2026-tabi", date: "2026.5.25", kind: "商品", head: "パスポートの大きさの和竿「TABI」", text: "たたむと約15センチ。10本を継ぐ、矢竹の竿です。", links: site("editorials/passport-rod"), image: ph("2026-tabi", "たたんで並べた、10本継ぎの和竿TABI") },
      { id: "2026-kifune", date: "2026.5.30", kind: "展示", head: "貴船の川床に、2年目の席", place: "京都市・貴船", links: site("editorials/hasu-kawadoko"), image: ph("2026-kifune", "貴船の川床に置いたガラスの箱と和竿。うしろに滝") },
      { id: "2026-kaga", date: "2026.7.4", kind: "訪問", head: "金沢で、鮎の毛鉤釣りと加賀竿に出会う", text: "「ドブ釣り」という古い釣りを教わり、加賀竿の工房を訪ねました。", place: "石川県金沢市", links: site("editorials/kaga-ayu-dobuzuri"), image: ph("2026-kaga", "赤い漆で塗り分けた、加賀竿") },
      { id: "2026-koyomi2", date: "2026.8.18", kind: "発信", head: "「釣暦」の12か月がそろう", text: "1月のワカサギから12月のハゼまで、各月の読み物を公開しました。", links: site("editorials/tsurigoyomi") },
      { id: "2026-mizube", date: "2026", kind: "開発", head: "探検アプリ「ミズベクエスト」の試作", text: "Apple Watchで水温を測り、訪れた場所や空の様子と一緒に残すアプリです。9月には、北海道の川と海で試しました。", links: [{ label: "ミズベクエスト", href: "/projects/mizube-quest/" }, ...site("editorials/mizube-quest")], image: ph("2026-mizube", "川の中で身をかがめ、和竿を持ったまま、時計を着けた手を水に入れる人") },
      { id: "2026-hokkaido", date: "2026.9", kind: "釣り行", head: "秋の北海道へ、イトウを追う旅", text: "埼玉から車で北上し、八戸からフェリーで渡って、イトウの川と朱鞠内湖を回りました。", place: "北海道" },
      { id: "2026-book", date: "2026.11", kind: "発信", head: "写真集『THE LONG WAY AROUND』", text: "旅で撮りためた写真を、上下2巻にまとめました。文は代表が書いています。", links: [{ label: "写真集を並べた展示", href: "/news/wazao-ippon-new-york/" }], image: ph("2026-book", "会場の机に並べた写真集と道具") },
      { id: "2026-ny", date: "2026.11.12–14", kind: "展示", head: "ニューヨークのポップアップ「THE LONG WAY AROUND」", text: "写真のプリントと、旅をともにした和竿、釣り道具を並べ、写真集を手に取って見てもらいました。", place: "ニューヨーク", links: [{ label: "展示の報告と写真", href: "/news/wazao-ippon-new-york/" }, ...site("editorials/the-long-way-around-new-york")], image: ph("2026-ny", "ニューヨークの会場に吊るした、木の古いエギ") },
    ],
  },
]

export const WAZAO_LOG_COUNT = WAZAO_LOG.reduce((n, y) => n + y.items.length, 0)

// 訪ねた土地。at は緯度・経度（地図に印を打つ位置）。
// log は、years に書いた年のうち、上の記録にその土地の件がある年（一覧の年から、その年の記録へ移るリンクにする）。
export const WAZAO_PLACES: { name: string; what: string; years: string; log: string[]; at: [number, number] }[] = [
  { name: "北海道", what: "知床・根室・朱鞠内湖ほか。竿のテスト", years: "2020〜2025年", log: ["2020", "2025"], at: [43.5, 143.3] },
  { name: "秋田・岩手・宮城", what: "源流の話し合いと、東北の竿師", years: "2023・2024年", log: ["2023", "2024"], at: [39.6, 140.6] },
  { name: "山形・庄内", what: "庄内竿の工房と、釣り大会", years: "2024・2025年", log: ["2024", "2025"], at: [38.7, 139.95] },
  { name: "新潟・村上と燕", what: "三面川の鮭の調査と、煙管の工房", years: "2024・2025年", log: ["2024", "2025"], at: [37.75, 139.05] },
  { name: "茨城・霞ヶ浦", what: "タナゴと鮒", years: "2023・2026年", log: ["2023", "2026"], at: [36.1, 140.35] },
  { name: "埼玉・東京・千葉", what: "職人の工房、教室、催し、タナゴ釣りの店", years: "2020年〜", log: ["2020"], at: [35.95, 139.35] },
  { name: "神奈川", what: "横浜竿と、カワハギ", years: "2023年〜", log: ["2023"], at: [35.3, 139.4] },
  { name: "山梨・西湖", what: "湖のほとりの、キャンプの催し", years: "2022年", log: ["2022"], at: [35.5, 138.6] },
  { name: "静岡・浜名湖", what: "釣り大会の会場", years: "2023年", log: ["2023"], at: [34.85, 137.65] },
  { name: "岐阜・長良川", what: "サツキマス", years: "2023年", log: ["2023"], at: [35.6, 136.85] },
  { name: "石川・輪島と金沢", what: "漆と野鍛冶、加賀竿", years: "2023・2026年", log: ["2023", "2026"], at: [36.9, 136.8] },
  { name: "福井・高浜", what: "七年祭", years: "2025年", log: ["2025"], at: [35.9, 135.7] },
  { name: "京都・滋賀", what: "京竿、鯖街道の山、琵琶湖のタナゴ、貴船の川床", years: "2023・2025・2026年", log: ["2023", "2025", "2026"], at: [35.2, 135.95] },
  { name: "大阪", what: "工芸の博覧会", years: "2023年", log: ["2023"], at: [34.6, 135.2] },
  { name: "三重・和歌山", what: "鳥羽の海の博物館と、串本の海", years: "2024年", log: ["2024"], at: [34.0, 136.3] },
  { name: "高知", what: "竹竿の工房と、夜明け前のコウイカ", years: "2021年", log: ["2021"], at: [33.55, 133.55] },
  { name: "福岡・佐賀", what: "和竿の工房と、有明海の牡蠣の筏", years: "2022年", log: ["2022"], at: [33.6, 130.45] },
  { name: "鹿児島・枕崎と甑島", what: "薩摩烏賊餌木", years: "2022年", log: ["2022"], at: [31.4, 130.4] },
  { name: "沖縄・宮古島と石垣島", what: "島のエギ", years: "2023年", log: ["2023"], at: [24.6, 124.7] },
]
