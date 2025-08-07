# Task Manager - Vue Client

A Vue 3 client application for task management built with Vite, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Vue 3** with Composition API and `<script setup>` syntax
- **TypeScript** for type safety
- **Vue Router** for client-side routing
- **Tailwind CSS** for styling
- **Vite** for fast development and building
- **Shared Types** from `@agidesk/shared` package

## 🛠️ Tech Stack

- Vue 3.4+
- TypeScript 5.3+
- Vue Router 4.2+
- Vite 5.0+
- Tailwind CSS 3.3+

## 📦 Installation

From the monorepo root:

```bash
# Install all dependencies
pnpm install

# Navigate to Vue client
cd client/vue

# Install client-specific dependencies (if needed)
pnpm install
```

## 🏃‍♂️ Development

```bash
# Start development server (from monorepo root or client/vue)
pnpm dev

# The app will be available at http://localhost:3100
```

The development server includes:
- Hot module replacement
- TypeScript checking
- API proxy to backend server (port 3001)

## 🏗️ Building

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview

# Type check without building
pnpm type-check
```

## 📁 Project Structure

```
client/vue/
├── src/
│   ├── components/
│   │   └── ui/           # Reusable UI components
│   │       ├── Button.vue
│   │       ├── Card.vue
│   │       ├── CardHeader.vue
│   │       ├── CardTitle.vue
│   │       ├── CardContent.vue
│   │       └── index.ts
│   ├── pages/            # Page components
│   │   ├── TasksPage.vue
│   │   ├── CreateTaskPage.vue
│   │   └── NotFoundPage.vue
│   ├── api/              # API services
│   │   └── tasks.ts
│   ├── router/           # Vue Router configuration
│   │   └── index.ts
│   ├── App.vue           # Root component
│   ├── main.ts           # Application entry point
│   └── style.css         # Global styles
├── public/               # Static assets
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🎯 Available Routes

- `/` - Redirects to `/tasks`
- `/tasks` - List all tasks
- `/tasks/create` - Create a new task
- `/*` - 404 Not Found page

## 🧩 Components

### UI Components

All UI components are located in `src/components/ui/` and follow consistent naming conventions:

- **Button** - Reusable button with variants (primary, secondary, outline) and sizes (sm, md, lg)
- **Card** - Container component with padding options
- **CardHeader** - Card header section
- **CardTitle** - Styled title for cards
- **CardContent** - Main content area for cards

### Pages

- **TasksPage** - Displays list of tasks with loading and error states
- **CreateTaskPage** - Form for creating new tasks
- **NotFoundPage** - 404 error page

## 🔗 API Integration

The Vue client communicates with the backend through the `tasksApi` service:

- `getAllTasks()` - Fetch all tasks
- `getTask(id)` - Fetch a specific task
- `createTask(task)` - Create a new task

API calls are proxied to `http://localhost:3001` during development.

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Consistent Design System** matching React and Vue clients
- **Responsive Design** with mobile-first approach
- **Dark/Light Mode** ready (Tailwind classes)

## 🔧 Configuration

### Vite Configuration

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3100,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
```

### TypeScript Configuration

```json
// tsconfig.json
{
  "extends": "@vue/tsconfig/tsconfig.dom.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## 🤝 Integration with Monorepo

This Vue client is part of a monorepo that includes:

- **Shared Types** (`@agidesk/shared`) - Common TypeScript interfaces
- **Multiple Backends** - Express, Fastify, NestJS servers

## 📝 Development Notes

- Uses Vue 3 Composition API with `<script setup>` syntax
- TypeScript strict mode enabled
- ESLint and Prettier configurations inherited from monorepo
- Hot module replacement for fast development
- Automatic type checking during development

## 🚀 Production Deployment

The built application is a static SPA that can be deployed to any static hosting service:

```bash
pnpm build
# Deploy the dist/ folder to your hosting service
```

## 🧪 Testing

```bash
# Run unit tests (when configured)
pnpm test

# Run type checking
pnpm type-check
```

---

**Part of the Task Manager Monorepo** - Built for pair programming technical interviews and CRUD operations demonstration.
