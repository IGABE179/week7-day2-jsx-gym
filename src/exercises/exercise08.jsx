// 08 · Style object: style={{ ... }} = braces for JavaScript + an object
const isUrgent = true
const borderColor = isUrgent ? "#dc2626" : "#0f766e"

export default function Exercise08() {
  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        padding: 16,
        borderRadius: 12,
        border: `2px solid ${borderColor}`,
      }}
    >
      {isUrgent ? "Urgent: the assignment is due today." : "Reminder: check the class notes."}
    </div>
  )
}