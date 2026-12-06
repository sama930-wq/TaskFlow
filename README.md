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
- Required task fields: title, description, priority, status, and due date.
- Priority levels: Low, Medium, High.
- Statuses: Pending, In Progress, Completed.
- Undo for deleted tasks (6-second Undo button in the notification toast).
- Quick "mark as completed" button on every task card.
- Editable display name in Settings.
- Important task marker and categories as additional organization features.
- Subtasks with calculated completion progress.
- Search by task text and filters by status, priority, and category.
- List, Kanban board, and Calendar views.
- English / Arabic language switch with automatic LTR / RTL direction.
- Adaptive light / dark theme, including the navigation sidebar.
- Notifications for tasks due today or overdue.
- JSON import and export for local backup.
- Responsive layout for desktop and mobile.
- Local profile label: **Sama**. This is a display name only, not a registered account.

## Data and privacy

Tasks, language, and theme are stored in the browser's LocalStorage on this device. Clearing browser data can remove them. Use Export JSON to keep a backup. The project intentionally does not implement login or a backend because the original assignment explicitly prohibits backend use.

## Screenshots

| Dashboard | Tasks list |
|---|---|
| ![Dashboard](screenshots/01-dashboard.png) | ![Tasks list](screenshots/02-tasks-list.png) |

| Kanban board | Calendar |
|---|---|
| ![Kanban board](screenshots/03-kanban-board.png) | ![Calendar](screenshots/04-calendar.png) |

| Add task form | Dark mode + blue theme |
|---|---|
| ![Add task](screenshots/05-add-task-form.png) | ![Dark mode](screenshots/06-dark-mode-blue.png) |

| Arabic (RTL) + pink theme | Account menu + color themes |
|---|---|
| ![Arabic RTL](screenshots/07-arabic-rtl-pink.png) | ![Account menu](screenshots/08-profile-menu-color-themes.png) |

| Collapsed sidebar + black theme | Mobile dashboard | Mobile menu drawer |
|---|---|---|
| ![Collapsed sidebar](screenshots/09-collapsed-sidebar-black.png) | ![Mobile dashboard](screenshots/10-mobile-dashboard.png) | ![Mobile drawer](screenshots/11-mobile-menu-drawer.png) |

## Git workflow

Use small, descriptive commits while developing, for example:

- `chore: initialize React and Vite`
- `feat: build responsive application layout`
- `feat: add task creation and editing`
- `feat: add filters and calendar view`
- `feat: add Arabic and dark mode`
- `docs: add README and screenshots`

## AI assistance

AI tools were used as a development aid for planning, code review, and implementation suggestions. The project owner should review, test, and be prepared to explain every part of the submitted code, as required by the assignment.
