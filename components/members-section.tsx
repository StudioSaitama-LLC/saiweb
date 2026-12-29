import { User } from "lucide-react"
import SectionHeading from "@/components/section-heading"
import { COMPANY } from "@/lib/site"

interface Member {
  id: number
  name: string
  nameEn: string
  position: string
  description: string
  image: string
  // プロフィールのページがある人だけ。箱の終わりに、そのページへのリンクを出す。
  profile?: { href: string; label: string }
}

// メンバーの節。トップと会社概要の両方で、同じ中身を使う。
// variant: "home" は、トップの節（大きな英字の見出しと、終わりに会社概要への入口）。
//          "page" は、中のページの節（ほかの節と同じ大きさの見出しだけ。名前の字も、見出しより大きくならないように小さくする）。
export default function MembersSection({ variant = "home" }: { variant?: "home" | "page" }) {
  const members: Member[] = [
    {
      id: 1,
      name: "CHIAKI KATO",
      nameEn: "",
      position: "代表社員\nTECHNICAL DIRECTOR",
      description:
        "慶應義塾大学卒業後、株式会社NTT データ入社。NTT データにて大規模システム開発を経験後、理化学研究所発VRベンチャーハコスコにて開発部長/プロダクトマネージャとしてXR関連新規技術、事業開発に従事。好きな釣りは渓流トラウト。",
      image: "/images/chiaki.webp",
      profile: { href: COMPANY.representative.path, label: `${COMPANY.representative.name}（${COMPANY.representative.nameReading}）のプロフィール` },
    },
    {
      id: 2,
      name: "TOMOHIRO SOENO",
      nameEn: "",
      position: "業務執行社員\nBRANDING DIRECTOR",
      description:
        "慶應義塾大学卒業後、株式会社博報堂入社。ブランド戦略部門にてアウターブランディングをはじめ、組織のインターナルブランディングやマーケティングコミュニケーションなど広範に従事。好きな釣りはレイクトラウト・マルタウグイ・サツキマスなど5月の釣り。",
      image: "/images/tomhirosoeno.webp",
    },
    {
      id: 3,
      name: "William Taka",
      nameEn: "",
      position: "業務執行社員\nSALES DIRECTOR",
      description:
        "慶應義塾大学卒業後、メガバンク入行。国内スタートアップにて営業企画マネージャーとしてIPOを経験。その後、外資系メーカーを経て、Google JapanにてStrategy Planning、Sales Opsとして日本法人の戦略策定、実行を担う。好きな釣りはサビキ釣り。",
      image: "/images/takagi.webp",
    },
    {
      id: 4,
      name: "TAKAHIRO ITO",
      nameEn: "",
      position: "BizDev",
      description:
        "慶應義塾大学卒業後、大手外資系IT企業に入社。ITコンサルタントとして業務改善、システム導入のコンサルティングの提案からデリバリーまでを推進。特に人事領域のコンサルティングを強みとし、タレントマネジメントや、人材組織管理・給与・勤怠などの基幹業務システムのプロジェクトに従事。スタートアップのM&A支援・PMI なども行っている。好きな釣りは小鮒釣り。",
      image: "/images/ito.webp",
    },
    {
      id: 5,
      name: "MASANARI MURAMOTO",
      nameEn: "",
      position: "CREATIVE PRODUCER",
      description:
        "2016年 オーストラリアから帰国し、株式会社カラス入社。2020年にCEKAI に参加。クリエイティブ・アートディレクション、プランニング・コピーライティングを領域に、東京五輪やグローバルブランドを多数担当した。2025年から拠点をNYに移す。好きな釣りはエギング。",
      image: "/images/mura.webp",
    },
    {
      id: 6,
      name: "more friends",
      nameEn: "",
      position: "サイの仲間達",
      description:
        "プロジェクトに合わせてチームを拡張し、必要に応じてパートナーと連携します。",
      image: "/images/friends.webp",
    },
  ]

  // 押せない箱なので、重ねても動かさない（プロフィールのページがある人は、箱の終わりの文字のリンクで移る）。絵の alt は、すぐ下の名前と重なるので空にする。
  const grid = (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {members.map((member) => (
        <div key={member.id} className="nav-pill rounded-3xl p-8 text-center">
          {/* Profile Image */}
          <div className="mb-6 flex justify-center">
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              {member.image ? (
                <img
                  src={member.image}
                  alt=""
                  width={128}
                  height={128}
                  loading="lazy"
                  decoding="async"
                  className="object-cover w-full h-full"
                />
              ) : (
                <User size={48} className="text-gray-400" />
              )}
            </div>
          </div>

          {/* Member Info */}
          <div className="space-y-4">
            <h3 className={`font-medium text-[#2563EB] japanese-text ${variant === "home" ? "text-2xl" : "text-[18px] md:text-[22px]"}`}>{member.name}</h3>
            <p className="text-[15px] text-neutral-800 font-normal whitespace-pre-line">{member.position}</p>
            <p className="font-japanese font-normal text-[15px] leading-[1.8] text-slate-800">{member.description}</p>
            {member.profile ? (
              <p>
                <a href={member.profile.href} className="inline-flex min-h-[44px] items-center japanese-text text-[15px] text-blue-600 underline underline-offset-4 hover:text-blue-700">{member.profile.label}</a>
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )

  if (variant === "page") {
    return (
      <section id="member" aria-labelledby="member-heading" className="max-w-7xl mx-auto px-6 mt-16 scroll-mt-28">
        <h2 id="member-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">メンバー</h2>
        <div className="mt-6">{grid}</div>
      </section>
    )
  }

  return (
    <section id="member" aria-labelledby="member-heading" className="hero-gradient py-24 snap-start">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading id="member-heading" en="MEMBER" ja="メンバー（MEMBER）" label="メンバー" />
        <div className="mt-14">{grid}</div>
        <div className="mt-14 flex justify-center">
          <a href="/company/" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 px-7 py-2.5 text-[16px] md:text-[17px] japanese-text text-blue-700 transition-colors hover:bg-blue-600 hover:text-white">
            会社概要を見る
          </a>
        </div>
      </div>
    </section>
  )
}
