# Study Tracker — starter project

## Run
Open `index.html` in your browser. No installation or external libraries are required.

## Project structure
- `index.html` — page structure and interface elements
- `css/style.css` — all visual styles and CSS variables
- `js/app.js` — intentionally empty JavaScript starting point

## What is already prepared
- Dark dashboard layout
- Statistics cards
- Subject and duration inputs
- Add-session button
- Example session list with delete buttons
- Empty-state message
- Semantic labels and stable element IDs
- Separate HTML, CSS, and JavaScript files

## Your implementation checklist

| What you implement | Where to start |
|---|---|
| JavaScript logic | `js/app.js` |
| Event handlers | `#session-form`, `#add-session-button`, `.delete-button` |
| Read input values | `#subject-input`, `#duration-input` |
| Create new records | `#session-list` |
| Validate data | Before adding a new session |
| Update the interface | `#study-time`, `#tasks-count`, `#progress-value`, `#session-count` |
| Empty list state | `#empty-state` |
| Connect files | Already demonstrated in the bottom of `index.html` |
| CSS variables | Top of `css/style.css` under `:root` |
| Button and input styles | `.add-button`, `.field input` |
| Session card styles | `.session-item`, `.subject-icon` |

## Suggested order
1. Read input values when the form is submitted.
2. Prevent the form's default page reload.
3. Validate the subject and duration.
4. Create a session item and append it to `#session-list`.
5. Implement deletion for each session.
6. Recalculate study time and session count.
7. Add task completion logic and calculate progress.

The initial numbers and three sessions are static sample content. They will not update until you implement the JavaScript.
