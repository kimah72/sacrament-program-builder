# ⛪ Sacrament Meeting Program Builder

A live-preview meeting program builder built with React, Vite, and Bootstrap. Fill out the form on the left and watch your program come together in real time on the right.

> Built in one day as a hands-on introduction to React fundamentals.

---

## ✨ Features

- **Live preview** — the program updates instantly as you type, no submit button needed
- **Dynamic speakers list** — add and remove speakers with name and topic fields
- **Full meeting structure** — ward name, date, presiding/conducting officers, hymns, prayers, and announcements
- **Clean program layout** — the preview is styled to feel like a real printed sacrament program
- **Responsive two-panel layout** — form and preview scroll independently

---

## 🧠 React Concepts Practiced

This project was built intentionally to cover core React fundamentals:

| Concept | Where it's used |
|---|---|
| `useState` | Managing program fields and speakers list in `App.jsx` |
| Props | Passing data and handler functions from `App` down to `ProgramForm` and `ProgramPreview` |
| Controlled inputs | Every form field is owned by React state, not the DOM |
| List rendering | `.map()` used to render speakers dynamically in both form and preview |
| Lifting state up | All state lives in `App.jsx` — child components only report changes |
| Conditional rendering | Announcements section only renders when content exists |

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── ProgramForm.jsx       ← Left panel: all form inputs
│   ├── ProgramPreview.jsx    ← Right panel: live program preview
│   └── SpeakerItem.jsx       ← Reusable speaker name + topic row
├── App.jsx                   ← Root component, holds all state
├── App.css                   ← Custom styles
└── main.jsx                  ← Entry point, Bootstrap imported here
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/kimah/sacrament-program-builder.git
cd sacrament-program-builder

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ Built With

- [React](https://react.dev/) — UI library
- [Vite](https://vitejs.dev/) — build tool and dev server
- [Bootstrap 5](https://getbootstrap.com/) — layout and component styling
- Plain CSS — preview panel typography and print-style polish

---

## 📖 Background

I'm a junior at BYU-Idaho studying web development, comfortable with Angular and JavaScript. I built this project from scratch in a single session to learn React before a web dev internship interview — picking a domain I knew well so I could focus entirely on the new framework rather than the problem space.

---

## 🔮 Possible Future Features

- Save and load programs with `localStorage` (would introduce `useEffect`)
- Print-friendly stylesheet for actual Sunday use
- Export to PDF
- Multiple program templates

---

*Made with ☕ and a desire to learn React the right way — by building something real.*