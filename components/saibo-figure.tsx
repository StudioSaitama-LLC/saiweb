// サイ坊の絵。元の絵は会社のキャラクターの素材（1 こま 192×208 のドット絵）。
export type SaiboPose = "hello" | "run" | "jump" | "think" | "wait" | "determined"

// 1 枚の絵。文のとなりに添える飾りなので、読み上げには出さない。
export function SaiboPose({ pose, className = "w-16" }: { pose: SaiboPose; className?: string }) {
  return <img src={`/images/saibo/saibo-${pose}.webp`} alt="" width={192} height={208} loading="lazy" decoding="async" className={`h-auto ${className}`} />
}

// 手を振る絵。4 こまを横に並べた 1 枚を、こま送りで 5 回だけ動かして止める（動きを減らす設定では動かさない）。
export function SaiboWave({ className = "w-48" }: { className?: string }) {
  return (
    <div role="img" aria-label="手を振るサイ坊。サイの着ぐるみを着た、ドット絵のキャラクター" className={`aspect-[192/208] overflow-hidden ${className}`}>
      <img src="/images/saibo/saibo-wave.webp" alt="" width={768} height={208} decoding="async" className="saibo-wave h-full w-[400%] max-w-none" />
    </div>
  )
}
