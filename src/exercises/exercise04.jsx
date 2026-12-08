// 04 · Dynamic greeting
const name = "Olga"
const city = "Kigali"
const year = 2026

export default function Exercise04() {
  return (
    <div>
      <p className="text-lg">
        Hello, {name} from {city}
      </p>
      <p className="text-sm text-slate-600">
        This year is {year}; next year will be {year + 1}.
      </p>
    </div>
  )
}