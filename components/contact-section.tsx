import { COMPANY } from "@/lib/site"

// 送り先は Formspree（外部のフォームのサービス）。name は、届くメールの項目名になる。
// autoComplete は、ブラウザが覚えている名前・会社名・メールアドレスを入れられるようにするため。
const FIELDS = [
  { id: "name", label: "お名前", type: "text", required: true, autoComplete: "name", placeholder: "例：埼玉 太郎" },
  { id: "company", label: "会社名・団体名", type: "text", required: false, autoComplete: "organization", placeholder: "例：株式会社〇〇" },
  { id: "email", label: "メールアドレス", type: "email", required: true, autoComplete: "email", placeholder: "your@email.com" },
  { id: "title", label: "件名", type: "text", required: true, autoComplete: "off", placeholder: "例：AIの活用について" },
] as const

const labelClass = "block text-lg font-medium text-blue-600 mb-3 japanese-text"
const inputClass =
  "w-full px-4 py-3 rounded-lg border border-blue-500 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white bg-opacity-80"
const linkClass = "text-blue-700 underline underline-offset-4 hover:text-blue-800"

export default function ContactSection() {
  return (
    <div id="contact" className="hero-gradient py-24 snap-start">
      <div className="max-w-7xl mx-auto px-6">
        {/* Contact Title */}
        <div className="mb-16">
          <h2 className="hilowave-text text-left text-[clamp(40px,16vw,256px)]">CONTACT</h2>
        </div>
        {/* Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="nav-pill rounded-3xl p-8 md:p-12">
            <form action="https://formspree.io/f/xgvyoboy" method="POST" className="space-y-8">
              {FIELDS.map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className={labelClass}>
                    {field.label}
                    {field.required ? null : <span className="ml-2 text-sm text-gray-600">任意</span>}
                  </label>
                  <input
                    type={field.type}
                    id={field.id}
                    name={field.id}
                    required={field.required}
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    className={inputClass}
                  />
                </div>
              ))}
              <div>
                <label htmlFor="content" className={labelClass}>
                  お問い合わせ内容
                </label>
                <textarea id="content" name="content" required placeholder="お問い合わせ内容を入力してください" className={`${inputClass} min-h-[160px]`} />
              </div>

              <p className="font-japanese font-normal text-sm leading-[1.75] text-gray-700">
                いただいた情報は、お返事と、ご相談への対応のために使います。くわしくは
                <a href="/company/#contact-privacy" className={linkClass}>
                  お問い合わせでいただいた情報について
                </a>
                をご覧ください。
              </p>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-4 rounded-full transition-colors duration-300">
                送信
              </button>
            </form>
            <p className="mt-6 text-center font-japanese font-normal text-sm leading-[1.75] text-gray-700">
              メールでもご連絡いただけます：
              <a href={`mailto:${COMPANY.email}`} className={linkClass}>
                {COMPANY.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
