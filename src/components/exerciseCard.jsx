// A wrapper for each exercise: number and title as props, the exercise itself as children
export default function ExerciseCard({ number, title, children }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-indigo-600">
        {number} · {title}
      </h2>
      {children}
    </article>
  )
}