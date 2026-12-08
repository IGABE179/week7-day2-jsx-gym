// 01 · One root
// Broken: return (<h1>Welcome</h1> <p>React Class</p>) has two roots.

// Fix A: a meaningful parent element
export function WithParent() {
  return (
    <header>
      <h1 className="text-2xl font-bold">Welcome</h1>
      <p className="text-slate-600">React Class</p>
    </header>
  )
}

// Fix B: a Fragment (no extra element in the DOM)
export function WithFragment() {
  return (
    <>
      <h1 className="text-2xl font-bold">Welcome</h1>
      <p className="text-slate-600">React Class</p>
    </>
  )
}

export default function Exercise01() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <p className="mb-1 text-xs text-slate-500">With a &lt;header&gt; parent</p>
        <WithParent />
      </div>
      <div>
        <p className="mb-1 text-xs text-slate-500">With a Fragment</p>
        <WithFragment />
      </div>
    </div>
  )
}