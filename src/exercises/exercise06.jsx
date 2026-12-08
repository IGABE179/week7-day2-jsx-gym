// 06 · Expression vs statement
// An "if" is a statement, so it cannot go inside {}. Compute first, or use a ternary.
const score = 72

export default function Exercise06() {
  // Way 1: compute the value before return (an if statement is fine here)
  let result
  if (score >= 60) {
    result = "Pass"
  } else {
    result = "Retry"
  }

  return (
    <div className="space-y-1">
      <p>Score: {score}</p>
      <p>Computed before return: {result}</p>
      {/* Way 2: a ternary is an expression, so it can go inside {} */}
      <p>Ternary in JSX: {score >= 60 ? "Pass" : "Retry"}</p>
    </div>
  )
}