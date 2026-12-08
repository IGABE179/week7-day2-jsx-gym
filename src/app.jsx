import ExerciseCard from "./components/exerciseCard.jsx"
import CourseRegistration from "./exercises/courseRegistration.jsx"
import Exercise01 from "./exercises/exercise01.jsx"
import Exercise02 from "./exercises/exercise02.jsx"
import Exercise03 from "./exercises/exercise03.jsx"
import Exercise04 from "./exercises/exercise04.jsx"
import Exercise05 from "./exercises/exercise05.jsx"
import Exercise06 from "./exercises/exercise06.jsx"
import Exercise07 from "./exercises/exercise07.jsx"
import Exercise08 from "./exercises/exercise08.jsx"
import Exercise09 from "./exercises/exercise09.jsx"
import Exercise10 from "./exercises/exercise10.jsx"

const exercises = [
  { id: "01", title: "One root", Component: Exercise01 },
  { id: "02", title: "Close every tag", Component: Exercise02 },
  { id: "03", title: "HTML attribute conversion", Component: Exercise03 },
  { id: "04", title: "Dynamic greeting", Component: Exercise04 },
  { id: "05", title: "Attribute expressions", Component: Exercise05 },
  { id: "06", title: "Expression vs statement", Component: Exercise06 },
  { id: "07", title: "Fragment practice", Component: Exercise07 },
  { id: "08", title: "Style object", Component: Exercise08 },
  { id: "09", title: "Tailwind & conditional class", Component: Exercise09 },
  { id: "10", title: "Arrays and comments", Component: Exercise10 },
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-4xl space-y-8 p-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-900">JSX Gym</h1>
          <p className="text-slate-600">Ten JSX exercises and one HTML-to-JSX conversion.</p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {exercises.map(({ id, title, Component }) => (
            <ExerciseCard key={id} number={id} title={title}>
              <Component />
            </ExerciseCard>
          ))}
        </section>

        <ExerciseCard number="Part B" title="HTML-to-JSX conversion">
          <CourseRegistration />
        </ExerciseCard>
      </main>
    </div>
  )
}