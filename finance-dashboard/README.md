# Finance Dashboard

A clean, interactive finance dashboard built with React, Vite, Tailwind CSS, and Recharts.

## Features
- Dashboard overview with summary cards (Balance, Income, Expenses)
- Transactions list with search/filter, sort
- Role-based UI (Viewer/Admin) - Admin can add/delete
- Insights with pie chart (spending breakdown), highest category highlight
- Responsive design
- LocalStorage persistence
- Live charts and thoughtful UX (empty states, hover effects)

## Setup
1. `npm install`
2. `npm run dev` - opens http://localhost:5173/
3. Switch role dropdown to test Admin features
4. Add transaction, search, see insights update live

## Tech Stack
- React 18
- Tailwind CSS
- Vite (fast HMR)
- Recharts (visualizations)
- Lucide React (icons)
- date-fns (dates)
- LocalStorage

## Demo Behavior
- Viewer: read-only
- Admin: add (demo), delete, edit (hover buttons)
- Search filters description/category
- Charts update with data
- Responsive on mobile/tablet

Clean code structure with components, mock data ready for API swap.

