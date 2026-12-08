// 03 · HTML attribute conversion
// class -> className, for -> htmlFor, tabindex="0" -> tabIndex={0}, onclick="..." -> onClick={function}
export default function Exercise03() {
  function handleClick() {
    alert("Form button clicked")
  }

  return (
    <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-1">
        <label htmlFor="fullName" className="text-sm font-medium">
          Full name
        </label>
        <input id="fullName" className="rounded-lg border p-2" type="text" tabIndex={0} />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          Email address
        </label>
        <input id="email" className="rounded-lg border p-2" type="email" autoComplete="email" aria-required="true" />
      </div>
      <button type="button" className="rounded-lg bg-indigo-600 px-4 py-2 text-white" onClick={handleClick}>
        Send
      </button>
    </form>
  )
}