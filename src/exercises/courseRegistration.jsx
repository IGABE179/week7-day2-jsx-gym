// Part B · HTML-to-JSX conversion
const course = "Advanced Frontend"
const seats = 8
const imagePath = "/images/bootcamp.svg"

function register() {
  alert("Registration clicked")
}

export default function CourseRegistration() {
  return (
    <section className="registration space-y-3" tabIndex={0}>
      <h2 className="text-xl font-bold">Registration</h2>
      <div className="flex flex-col gap-1">
        <label htmlFor="reg-email" className="text-sm font-medium">
          Email
        </label>
        <input id="reg-email" type="email" required className="rounded-lg border p-2" />
      </div>
      <img src={imagePath} alt="Students learning" className="w-full max-w-sm rounded-lg" />
      <p>Course: {course}</p>
      <p>Seats left: {seats}</p>
      <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white" onClick={register}>
        Join
      </button>
      <br />
    </section>
  )
}