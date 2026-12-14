import { jsonLdString } from "@/lib/seo"

export default function JsonLd({ nodes }: { nodes: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(nodes) }} />
}
