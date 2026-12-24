import ContactPrefill from "@/components/contact-prefill"
import SectionHeading from "@/components/section-heading"
import { CONTACT_SUBJECTS, projectSubject } from "@/lib/contact"
import { PROJECTS } from "@/lib/projects"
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

// ほかのページの「お問い合わせ」から来た時に、件名へ先に入れておく言葉（鍵は、取り組みの slug か、lib/contact.ts の鍵）。
const SUBJECTS = { ...CONTACT_SUBJECTS, ...Object.fromEntries(PROJECTS.map((p) => [p.slug, projectSubject(p.name)])) }

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="hero-gradient py-24 snap-start">
      <div className="max-w-7xl mx-auto px-6">
        {/* Contact Title */}
        <div className="mb-14">
          <SectionHeading id="contact-heading" en="CONTACT" ja="お問い合わせ（CONTACT）" label="お問い合わせ" />
        </div>
        {/* Contact Form */}
        <div className="max-w-4xl mx-auto">
          <div className="nav-pill rounded-3xl p-8 md:p-12">
            <ContactPrefill subjects={SUBJECTS} />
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
                {/* 書きかけの内容が消えないように、別のタブで開く。 */}
                <a href="/company/#contact-privacy" target="_blank" rel="noopener" className={linkClass}>
                  お問い合わせでいただいた情報について
                  <span className="sr-only">（別のタブで開きます）</span>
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
    </section>
  )
}
