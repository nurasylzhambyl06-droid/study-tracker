# Study Tracker

A lightweight personal productivity application for tracking study sessions, managing study time, and maintaining focus.

Built with vanilla JavaScript as a practical learning project to develop independent programming, problem-solving, and frontend development skills.

## Features

- **Study session management** — Add and delete study sessions with a subject name and duration.
- **Study statistics** — Track total study time and the number of sessions.
- **Persistent storage** — Save study sessions using localStorage.
- **Focus timer** — Start, pause, resume, and reset a study timer.
- **Daily motivation** — Retrieve random motivational quotes through an external REST API.
- **Input validation** — Prevent invalid study session entries.
- **Responsive interface** — A dark-themed interface designed for different screen sizes.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| Vanilla JavaScript | Application logic and DOM manipulation |
| localStorage | Persistent client-side storage |
| Fetch API | External API integration |
| Git & GitHub | Version control and project hosting |

No frontend frameworks or additional dependencies are required.

## Project Structure

```text
study-tracker/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/nurasylzhambyl06-droid/study-tracker.git
```

Navigate to the project directory:

```bash
cd study-tracker
```

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code.

An internet connection is required to retrieve motivational quotes.

## How It Works

### Study Session Management

Study sessions are represented as JavaScript objects stored in an array. The interface is updated dynamically whenever sessions are added or deleted.

### Local Storage

Session data is serialized using `JSON.stringify()` and stored in localStorage. When the application is reopened, the saved data is retrieved and reconstructed using `JSON.parse()`.

### Focus Timer

The timer uses `setInterval()` to track elapsed time and `clearInterval()` to pause or reset the active interval.

A timer identifier prevents multiple intervals from running simultaneously.

### API Integration

Motivational quotes are retrieved from the DummyJSON Quotes API:

```text
https://dummyjson.com/quotes/random
```

The application uses asynchronous JavaScript, Fetch API, and error handling to manage API requests and update the interface.

## Learning Outcomes

This project helped me practice:

- Breaking programming problems into smaller tasks.
- Working with arrays, objects, and functions.
- DOM manipulation and event handling.
- Separating application data from its visual representation.
- Managing application state.
- Persistent browser storage.
- Asynchronous programming with async/await.
- REST API integration.
- Debugging and version control.
- Reviewing and improving existing code.

The core JavaScript functionality was implemented as part of my hands-on learning practice. AI-assisted tools were used for guidance, debugging, documentation, and visual improvements.

## Current Limitations

- Study data is stored locally in the browser and is not synchronized across devices.
- The application does not include user accounts or a backend.
- Motivational quotes depend on external API availability.
- The focus timer may experience timing drift due to browser scheduling.

## Future Improvements

- Editing existing study sessions.
- Weekly and monthly study statistics.
- Subject-based filtering.
- Pomodoro timer mode.
- Exporting study data.

## Author

**Nurasyl Zhambyl**

Second-year student at Astana IT University, interested in software development, algorithms, and artificial intelligence.

[GitHub Profile](https://github.com/nurasylzhambyl06-droid)