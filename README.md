# Dev Stack

Dev Stack is a website where developers can explore technologies and build their own development stack.

## Technologies Used

- React and TypeScript
- Vite
- Tailwind CSS
- React-Toastify
- JSON

## Features

1. Add any technology to "Your Stack". The same one cannot be added twice.
2. Remove one technology, or remove all at once, with toast alerts.
3. Fully responsive design with a sticky navbar and a mobile menu.

## Run Locally

```bash
npm install
npm run dev
```

## React Questions

**1. What is JSX, and why is it used in React?**
JSX lets us write HTML-like code inside JavaScript. It makes the UI easy to read and write.

**2. What is the difference between props and state?**
Props are data a component receives from its parent, and the child does not change them. State is data a component keeps itself and can update. When state changes, React renders again.

**3. What does the useState hook do, and where did you use it in this project?**
It stores a value that can change. I used it for the technology list, the selected stack and the loading status in `App.tsx`, and for the mobile menu in `Navbar.tsx`.

**4. What does the useEffect hook do, and why did you need it to load the JSON data?**
It runs code after the component renders. I used it to fetch the JSON once when the page loads. Without it, the fetch would run again on every render.

**5. Why does every item in a .map() list need a unique key prop?**
The key helps React know which item was added, removed or changed, so it updates the list correctly.

**6. What is conditional rendering? Show one place you used it.**
It means showing different UI based on a condition. Example from `YourStack.tsx`:

```tsx
{stack.length === 0 ? <p>Your stack is empty.</p> : <ul>...</ul>}
```

**7. How do you pass data from a parent to a child, and how does a child send something back?**
The parent passes data as props. The parent also passes a function as a prop, and the child calls it. `App` gives `onAdd` to `TechnologyCard`, and the card calls `onAdd(tech)`.
