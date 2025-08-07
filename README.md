# Pair Programming Task Manager

A monorepo containing a full-stack Task Manager application built for pair programming technical tests.

## 🏗️ Architecture

```
pair-programming/
├── server/
│   ├── express/          # Express.js API server
│   ├── fastify/          # Fastify API server
│   └── nestjs/           # NestJS API server
├── client/
│   ├── react/            # React frontend application
│   ├── vue/              # Vue.js frontend application
│   └── angular/          # Angular frontend application
└── packages/
    └── shared/           # Shared types and database logic
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation
```bash
# Install all dependencies
pnpm install

# Install server dependencies (choose one)
cd server/express && pnpm install   # Express server
cd server/fastify && pnpm install   # Fastify server
cd server/nestjs && pnpm install    # NestJS server

# Install client dependencies (choose one)
cd client/react && pnpm install     # React client
cd client/vue && pnpm install       # Vue client  
cd client/angular && pnpm install   # Angular client

# Install shared package dependencies
cd packages/shared && pnpm install
```

### Development
Start both services in development mode:

**Terminal 1 - API Server (choose one):**
```bash
# Express server (port 3001)
cd server/express && pnpm dev

# Fastify server (port 3002)  
cd server/fastify && pnpm dev

# NestJS server (port 3003)
cd server/nestjs && pnpm dev

```

**Terminal 2 - Frontend Client (choose one):**
```bash
# React client (port 3000)
cd client/react && pnpm dev

# Vue client (port 3100)
cd client/vue && pnpm dev

# Angular client (port 3200)
cd client/angular && pnpm dev
```
Clients run on:
- React: `http://localhost:3000`
- Vue: `http://localhost:3100`  
- Angular: `http://localhost:3200`

> **Note:** Each client has proxy configuration to connect to the API servers. All clients are compatible with all server implementations.

## 📋 Current Features

### ✅ Implemented
- **Backend**: Three server implementations with identical APIs:
  - **Express** (port 3001) - Traditional Node.js framework
  - **Fastify** (port 3002) - High-performance alternative  
  - **NestJS** (port 3003) - Enterprise-grade framework
- **API Endpoints**: GET `/api/tasks`, GET `/api/tasks/:id`, POST `/api/tasks`
- **Frontend**: Three client implementations with identical functionality:
  - **React** (port 3000) - React 18 with Vite and React Router
  - **Vue** (port 3100) - Vue 3 with Composition API and Vue Router
  - **Angular** (port 3200) - Angular 17 with standalone components
- **Pages**: `/tasks` page displaying tasks from API, `/tasks/create` page with form
- **Navigation**: Button on tasks page redirecting to create page
- **UI Components**: Reusable `Button` and `Card` components in all frameworks
- **Shared Package**: Common types and database logic
- **TypeScript**: Full type safety across all applications
- **API Integration**: All clients configured to communicate with any server
 
- Task creation POST endpoint processing
- Task editing/deletion
- User authentication

## 🛠️ Technology Stack

### Backend (Choose Your Framework)

#### Express Server (`server/express/`)
- **Express.js** - Traditional web framework
- **lowdb** - JSON file database
- **TypeScript** - Type safety
- **CORS** - Cross-origin support

#### Fastify Server (`server/fastify/`)
- **Fastify** - High-performance web framework
- **lowdb** - JSON file database
- **TypeScript** - Type safety
- **@fastify/cors** - CORS plugin

### Frontend (`client/react/`)
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

### Shared (`packages/shared/`)
- **TypeScript** - Type definitions
- **lowdb** - Database logic and initialization
- **ESM** - Modern ES modules

## 📁 Project Structure

### Server Structure
```
server/express/
├── src/
│   ├── db/database.ts       # Database setup
│   ├── routes/tasks.ts      # Task API routes
│   ├── types/task.ts        # Type definitions
│   └── index.ts             # Server entry
├── db.json                  # JSON database
└── package.json
```

### Client Structure
```
client/react/
├── src/
│   ├── api/tasks.ts         # API client
│   ├── components/ui/       # Reusable components
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   ├── pages/               # Route components
│   │   ├── TasksPage.tsx
│   │   └── CreateTaskPage.tsx
│   ├── types/task.ts        # Type definitions
│   └── App.tsx              # Main app
└── package.json
```

## 🔗 API Endpoints

### Available
- `GET /health` - Health check
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get specific task
- `POST /api/tasks` - Create task (implemented but not connected)

### Response Format
```json
{
  "success": true,
  "data": [...],
  "count": 2
}
```

## 🎯 Usage for Pair Programming

This codebase is designed for technical interviews and pair programming sessions:

### For Interviewers
1. Clone the repository
2. Follow the Quick Start guide
3. Present tasks like:
   - "Implement the form submission"
   - "Add task deletion functionality" 
   - "Add input validation"
   - "Implement task status toggling"

### For Candidates
1. Explore the existing codebase
2. Understand the architecture
3. Implement requested features
4. Discuss design decisions

## 🧪 Sample Data

The server automatically creates sample tasks on first run:
```json
{
  "tasks": [
    {
      "id": "1",
      "title": "Sample Task 1",
      "description": "This is a sample task to demonstrate the API",
      "completed": false,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

## 🔧 Common Development Tasks

### Adding a New Feature
1. Define types in both `server/express/src/types/` and `client/react/src/types/`
2. Implement API endpoint in `server/express/src/routes/`
3. Add API client method in `client/react/src/api/`
4. Create/update React components
5. Test the integration

### Debugging
- Server logs: Check terminal running `pnpm dev` in server/express
- Client errors: Check browser console
- API requests: Check Network tab in browser dev tools

## 📝 Next Steps for Implementation

Popular pair programming tasks:

1. **Connect Create Form**
   - Wire up form submission to API
   - Handle success/error states
   - Redirect after creation

2. **Add Task Management**
   - Toggle task completion status
   - Edit task details
   - Delete tasks

3. **Enhance UX**
   - Add loading states
   - Improve error handling
   - Add form validation

4. **Advanced Features**
   - Search and filtering
   - Task categories
   - Due dates
   - User authentication

## 🤝 Contributing

This is a template for technical interviews. Feel free to:
- Fork for your own use
- Suggest improvements
- Report issues

## 📄 License

MIT License - feel free to use for educational and interview purposes.
