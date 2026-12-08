// 02 · Close every tag
// Broken HTML had <img>, <input>, <br> and two <li> without closing tags.
export default function Exercise02() {
  return (
    <section className="flex flex-col items-start gap-3 sm:flex-row">
      <img src="/images/profile.png" alt="Portrait of Olga Igabe" className="h-16 w-16 rounded-full object-cover" />
      <div>
        <h3 className="font-semibold">Contact card</h3>
        <p className="text-sm">Olga Igabe</p>
        <br />
        <ul className="list-disc pl-5 text-sm">
          <li>Kigali, Rwanda</li>
          <li>github.com/IGABE179</li>
        </ul>
        <input type="text" name="message" placeholder="Leave a message" className="mt-2 rounded-lg border p-2 text-sm" />
      </div>
    </section>
  )
}