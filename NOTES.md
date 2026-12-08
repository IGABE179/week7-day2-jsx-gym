# NOTES: JSX Gym

Week 7 · Day 2 classwork: JSX syntax and rendering elements.

## Part A. The 10 exercises: what I corrected and why

| # | Exercise | Correction | Why |
| --- | --- | --- | --- |
| 01 | One root | Wrapped `<h1>` and `<p>` in `<header>`, then in a Fragment `<>…</>` | A component must return one root; a Fragment groups without adding a DOM element |
| 02 | Close every tag | `<img … />`, `<input … />`, `<br />`, `</li>` added | Every JSX tag must be closed |
| 03 | Attribute conversion | `class` → `className`, `for` → `htmlFor`, `tabindex="0"` → `tabIndex={0}`, `onclick="…"` → `onClick={handleClick}` | JSX uses DOM property names (camelCase) and events take a function, not a string |
| 04 | Dynamic greeting | `{name}`, `{city}`, `{year + 1}` | Curly braces insert any JavaScript expression |
| 05 | Attribute expressions | `src={imagePath}`, ``alt={`Portrait of ${userName}`}``, `width={96}` | `src="{imagePath}"` would be the literal text "{imagePath}" |
| 06 | Expression vs statement | `if` before `return`, and a ternary inside `{}` | `if` is a statement; only expressions can go inside `{}` |
| 07 | Fragment practice | `<>` around `h3`, `p`, `ul` | DevTools Elements shows no extra `div` |
| 08 | Style object | `style={{ backgroundColor, padding: 16, borderRadius: 12, border }}` | JSX style is a JavaScript object with camelCase names, not a CSS string |
| 09 | Conditional class | `className={isActive ? "…green…" : "…gray…"}` | Tailwind classes chosen with a ternary, no inline layout styles |
| 10 | Arrays and comments | `technologies.map(tech => <li key={tech.id}>…)` and `{/* … */}` | Lists need stable keys; JSX comments go inside braces |

## Part B. HTML-to-JSX conversion (CourseRegistration)

- `class` → `className`, `tabindex="0"` → `tabIndex={0}`, `for` → `htmlFor`
- `<input …>`, `<img …>` and `<br>` are now self-closed
- The image uses `src={imagePath}`, and the course and seats use `{course}` and `{seats}`
- `onclick="register()"` → `onClick={register}` (a function reference, not a call)
- The label's `htmlFor="reg-email"` matches the input's `id`, so clicking "Email" focuses the input
- The sample image is `public/images/bootcamp.svg`, so the path is `/images/bootcamp.svg`

## Part C. Peer review: three corrections I can explain

1. `onclick="register()"` became `onClick={register}`: React needs the function itself so it can call it on click. `register()` would run during rendering.
2. `for` became `htmlFor`: `for` is a reserved word in JavaScript, so React uses the DOM property name.
3. `<input>` became `<input />`: JSX is stricter than HTML and every tag must be closed.

**React Components panel vs Elements panel:** the Components tab shows `App`, `ExerciseCard`, `Exercise01`… (my components). The Elements tab shows only real HTML tags (`article`, `h2`, `ul`…). Exercise 07's Fragment appears in neither as an element.

## Self-check answers

1. **JSX, element, component, DOM node:** JSX is the HTML-like syntax. A React element is the immutable object JSX creates. A component is the function that returns elements. A DOM node is the real element in the browser.
2. **How JSX is transformed:** Vite uses the automatic JSX transform (`jsx()` from `react/jsx-runtime`). `React.createElement` is only a conceptual comparison because modern tooling doesn't call it directly.
3. **One root, closed tags, className, htmlFor, tabIndex:** JSX becomes JavaScript function calls, so it needs one returned value, explicit endings, and DOM property names (`class` and `for` are reserved words in JavaScript).
4. **`src={photo}` vs `src="{photo}"`:** braces insert the variable's value; quotes make the literal text "{photo}". Examples: `{student.name}` and `{score >= 60 ? "Pass" : "Retry"}`.
5. **Ternary yes, `if` no:** a ternary is an expression that produces a value; `if` and `const` are statements that don't.
6. **`<>` vs keyed `<Fragment>`:** use `<>…</>` to group normally. In a `.map()` list the Fragment needs a key, so use `<Fragment key={id}>`.
7. **`{count && <span>Found</span>}` with 0:** it shows "0". Fix: `{count > 0 && <span>Found</span>}`.
8. **Style object:** `style={{ backgroundColor: "white", padding: 12 }}`. Tailwind is better for fixed layout, spacing, hover and responsive styles. JSX comments are `{/* … */}`.
9. **Image paths:** files in `public/images` use `/images/name.png`. Files in `src/assets` are imported (`import pic from "./assets/pic.png"`) and used as `src={pic}`. `alt` describes the image for screen readers; use `alt=""` only for decoration.
10. **Immutable elements and keys:** an element is a snapshot of the UI at one moment; React creates new elements instead of changing old ones. A key lets React match list items between renders.