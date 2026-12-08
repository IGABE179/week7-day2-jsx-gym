// 07 · Fragment practice
// Inspect in DevTools (Elements): the h2, p and ul are direct children of the card, no extra div.
export default function Exercise07() {
  return (
    <>
      <h3 className="font-semibold">What I learned today</h3>
      <p className="text-sm text-slate-600">Three JSX rules:</p>
      <ul className="list-disc pl-5 text-sm">
        <li>One root element</li>
        <li>Close every tag</li>
        <li>Use className and htmlFor</li>
      </ul>
    </>
  )
}