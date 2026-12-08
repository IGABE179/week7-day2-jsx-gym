// 05 · Attribute expressions
const userName = "Olga Igabe"
const imagePath = "/images/profile.png"

export default function Exercise05() {
  return (
    <figure className="flex items-center gap-3">
      <img src={imagePath} alt={`Portrait of ${userName}`} width={96} height={96} className="rounded-xl object-cover" />
      <figcaption className="text-sm text-slate-600">{userName}</figcaption>
    </figure>
  )
}