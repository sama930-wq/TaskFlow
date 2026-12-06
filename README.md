# TaskFlow — Mini Task Manager

TaskFlow is a bilingual (English / Arabic) task management web application built with React and Vite. It is a **front-end-only** project: tasks and preferences are saved in the current browser using LocalStorage. There is no backend, real authentication, or cloud synchronization, in line with the task requirements.

## Project Links

- **Live Demo:** https://task-flow-lime-theta.vercel.app/
- **GitHub Repository:** https://github.com/sama930-wq/TaskFlow

## Run locally

1. Install Node.js (Node 20.19+ recommended).
2. Open this project folder in VS Code.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

To check the production build:

```bash
npm run build
```

## Features

- Color themes: Violet, Black, Blue, Red and Pink, each blended with white (and with dark mode). Chosen from Settings or the account menu, and remembered.
- Working account menu in the sidebar (settings, language, dark mode, color themes).
- Personalised welcome banner (time-aware greeting, your name, today's summary).
- Collapsible sidebar (icon rail on desktop, slide-in drawer on mobile) with remembered state.
- Smooth motion: page transitions, staggered cards, animated counters and progress, delete/undo animation, and `prefers-reduced-motion` support.
- Dashboard with total, completed, in-progress, and pending task counts.
- Create, edit, delete, and update task status.
- Required