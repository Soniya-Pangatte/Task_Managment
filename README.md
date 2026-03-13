# TaskFlow - Modern Task Management App

A beautiful, feature-rich Kanban-style task management application built with Next.js 16, React 19, TypeScript, and Tailwind CSS. Perfect for a CSE student portfolio project.

![TaskFlow Preview](https://via.placeholder.com/800x400/6366f1/ffffff?text=TaskFlow+Preview)

## Features

### Core Functionality
- **Kanban Board**: Drag-and-drop task management with 4 columns (To Do, In Progress, Review, Done)
- **Task Management**: Create, edit, delete tasks with title, description, priority, and due dates
- **User Authentication**: Secure login and registration system
- **Analytics Dashboard**: Visual insights into task progress and productivity

### UI/UX Features
- **Dark/Light Mode**: System-aware theme switching
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop
- **Modern UI**: Clean, professional interface using shadcn/ui components
- **Smooth Animations**: Polished drag-and-drop and transition effects

### Analytics & Charts
- Task completion statistics
- Weekly progress bar chart
- Priority distribution visualization
- Status breakdown pie chart

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui + Radix UI
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Context API

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout with providers
│   └── page.tsx             # Main page component
├── components/
│   ├── auth/                # Authentication components
│   │   ├── auth-page.tsx
│   │   ├── login-form.tsx
│   │   └── register-form.tsx
│   ├── board/               # Kanban board components
│   │   ├── kanban-board.tsx
│   │   ├── kanban-column.tsx
│   │   ├── task-card.tsx
│   │   └── task-dialog.tsx
│   ├── analytics/           # Analytics components
│   │   ├── stats-cards.tsx
│   │   └── task-charts.tsx
│   ├── layout/              # Layout components
│   │   ├── header.tsx
│   │   ├── sidebar.tsx
│   │   ├── mobile-nav.tsx
│   │   └── theme-toggle.tsx
│   ├── ui/                  # shadcn/ui components
│   └── dashboard.tsx        # Main dashboard component
├── lib/
│   ├── auth-context.tsx     # Authentication context
│   ├── task-context.tsx     # Task management context
│   ├── theme-context.tsx    # Theme context
│   └── utils.ts             # Utility functions
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Register/Login**: Create a new account or login with existing credentials
2. **Create Tasks**: Click the "Add Task" button to create new tasks
3. **Drag & Drop**: Move tasks between columns by dragging them
4. **Edit Tasks**: Click the menu icon on any task to edit or delete
5. **View Analytics**: Switch to the Analytics tab to see your productivity metrics
6. **Toggle Theme**: Use the sun/moon icon to switch between light and dark mode

## Key Learning Points (For Resume)

This project demonstrates proficiency in:

- **Modern React Patterns**: Hooks, Context API, Custom Hooks
- **TypeScript**: Strong typing, interfaces, type guards
- **Next.js 16**: App Router, Server Components, Client Components
- **State Management**: Context-based state with localStorage persistence
- **UI/UX Design**: Responsive design, accessibility, dark mode
- **Data Visualization**: Recharts integration for analytics
- **Component Architecture**: Modular, reusable component design
- **CSS**: Tailwind CSS, CSS variables, theming

## Resume Description

> **TaskFlow - Task Management Application**
> 
> Built a full-featured Kanban-style task management app using Next.js 16, React 19, and TypeScript. Implemented drag-and-drop functionality, user authentication, real-time analytics with Recharts, and dark/light mode theming. Features a responsive design with shadcn/ui components and Tailwind CSS.
> 
> **Technologies**: Next.js, React, TypeScript, Tailwind CSS, Recharts, shadcn/ui

## Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real-time collaboration
- [ ] Task comments and attachments
- [ ] Calendar view
- [ ] Email notifications
- [ ] Team management

## License

MIT License - feel free to use this project for your portfolio!

## Author

Built as a portfolio project for CSE students.

---

Made with Next.js and React
