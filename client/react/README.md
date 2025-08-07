# React Task Manager Client

A modern React client application built with Vite, React Router, and TypeScript for managing tasks.

## Features

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Responsive Design** - Mobile-first approach
- **API Integration** - Connected to Express backend

## Pages

- `/tasks` - Task list view with API integration
- `/tasks/create` - Task creation form
- `404` - Not found page with navigation

## Components

### UI Components (`src/components/ui/`)
- **Button** - Reusable button with variants (primary, secondary, outline)
- **Card** - Container component with header, title, and content sections

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

From the monorepo root:
```bash
cd client/react
pnpm install
```

### Development

Start the development server:
```bash
pnpm dev
```

The application will start on `http://localhost:3000`

### Building

Build for production:
```bash
pnpm build
```

### Preview

Preview the production build:
```bash
pnpm preview
```

## Project Structure

```
client/react/
├── src/
│   ├── api/
│   │   └── tasks.ts         # API client functions
│   ├── components/
│   │   └── ui/              # Reusable UI components
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── index.ts
│   ├── pages/
│   │   ├── TasksPage.tsx    # Task list page
│   │   ├── CreateTaskPage.tsx # Task creation page
│   │   └── index.ts
│   ├── types/
│   │   └── task.ts          # TypeScript interfaces
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/
├── dist/                    # Build output
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## API Integration

The client connects to the Express API server running on `http://localhost:3001`. Vite proxy configuration handles API requests during development.

### API Client (`src/api/tasks.ts`)
- `getAllTasks()` - Fetch all tasks
- `getTask(id)` - Fetch a specific task
- `createTask(data)` - Create a new task

## Routing

The application uses **React Router** for navigation:

```tsx
<Routes>
  <Route path="/" element={<Navigate to="/tasks" replace />} />
  <Route path="/tasks" element={<TasksPage />} />
  <Route path="/tasks/create" element={<CreateTaskPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

## Styling

The application uses **Tailwind CSS** for styling with:
- Responsive design patterns
- Consistent color scheme
- Hover and focus states
- Loading and error states

## TypeScript

Strong typing throughout the application:
- Task interfaces
- API response types
- Component props
- Event handlers

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm type-check` - Run TypeScript type checking

## Browser Support

- Chrome (latest)
- Firefox (latest)  
- Safari (latest)
- Edge (latest)

## Future Enhancements

This implementation provides a solid foundation for expansion:

- [ ] Task editing functionality
- [ ] Task deletion
- [ ] Task status toggle
- [ ] Search and filtering
- [ ] Sorting options
- [ ] Pagination
- [ ] Real-time updates
- [ ] Error boundaries
- [ ] Loading skeletons
- [ ] Unit tests
- [ ] E2E tests
- [ ] PWA features
- [ ] Dark mode
- [ ] Accessibility improvements

## Development Notes

### Vite Configuration
- Proxy setup for API requests
- React plugin configuration
- Development server on port 3000

### Tailwind Configuration
- Content paths configured for all source files
- PostCSS integration
- Responsive design utilities

### TypeScript Configuration
- Strict type checking
- ESNext module resolution
- JSX support
