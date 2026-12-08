// 09 · Tailwind & conditional class
function Badge({ label, isActive }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${
        isActive ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
      }`}
    >
      {label}: {isActive ? "Active" : "Inactive"}
    </span>
  )
}

export default function Exercise09() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge label="React" isActive={true} />
      <Badge label="jQuery" isActive={false} />
    </div>
  )
}