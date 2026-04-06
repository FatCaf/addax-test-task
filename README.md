# Calendar Task Manager

A calendar application with task management, drag-and-drop, and public holiday integration.

## Production URL
[https://addax-test-task-jp0tft6pk-trello-doma.vercel.app/](https://addax-test-task-jp0tft6pk-trello-doma.vercel.app/)

## Technologies Used
- React
- TypeScript
- Vite
- TanStack Query
- Zustand
- styled-components
- @dnd-kit
- Day.js
- Node.js (Vercel Functions)
- MongoDB (Mongoose)
- Prettier
- ESLint

## Project Structure
```text
addax-test-task/
├── api/                # Backend Serverless Functions (Vercel)
│   ├── models/         # Mongoose Models
│   ├── tasks/          # Task API Endpoints
│   └── utils/          # Database connection & helpers
├── src/                # Frontend Source Code
│   ├── components/     # React Components
│   ├── hooks/          # Custom React Hooks
│   ├── services/       # API Service Layers
│   ├── store/          # Zustand State Stores
│   ├── styles/         # styled-components definitions
│   ├── types/          # TypeScript Interfaces
│   └── utils/          # Helper functions
├── public/             # Static Assets
├── .prettierrc         # Prettier Configuration
└── eslint.config.js    # ESLint Configuration
```
