// 10 · Arrays and comments
const technologies = [
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "react", name: "React" },
]

export default function Exercise10() {
  return (
    <ul className="flex flex-wrap gap-2">
      {/* This JSX comment does not appear on the screen */}
      {technologies.map((tech) => (
        <li key={tech.id} className="rounded bg-indigo-50 px-3 py-1 text-indigo-700">
          {tech.name}
        </li>
      ))}
    </ul>
  )
}