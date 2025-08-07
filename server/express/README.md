# Express Task Manager API

A minimal Node.js + Express API server with TypeScript and lowdb for managing tasks.

## Features

- **Express.js** - Fast, unopinionated web framework
- **TypeScript** - Type-safe development
- **lowdb** - Simple JSON file database
- **CORS** enabled for cross-origin requests
- **RESTful API** design
- **Health check** endpoint

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

From the monorepo root:
```bash
cd server/express
pnpm install
```

### Development

Start the development server with hot reload:
```bash
pnpm dev
```

The server will start on `http://localhost:3001`

### Building

Compile TypeScript to JavaScript:
```bash
pnpm build
```

### Production

Start the compiled server:
```bash
pnpm start
```

## Project Structure

```
server/express/
├── src/
│   ├── db/
│   │   └── database.ts      # Database initialization
│   ├── routes/
│   │   └── tasks.ts         # Task routes
│   ├── types/
│   │   └── task.ts          # TypeScript interfaces
│   └── index.ts             # Server entry point
├── dist/                    # Compiled JavaScript
├── db.json                  # JSON database file
├── package.json
├── tsconfig.json
└── README.md
```

## Database

The application uses **lowdb** with a JSON file (`db.json`) as the database. Sample data is automatically created on first run.

### Sample Task Structure
```json
{
  "id": "1",
  "title": "Sample Task",
  "description": "Task description",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## API Response Format

All API responses follow this structure:
```json
{
  "success": true,
  "data": {},
  "count": 0
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message"
}
```

## Environment Variables

- `PORT` - Server port (default: 3001)

## Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Compile TypeScript
- `pnpm start` - Start production server
- `pnpm type-check` - Run TypeScript type checking

## Future Enhancements

This is a minimal implementation ready for expansion:

- [ ] Task update (PUT/PATCH) endpoints
- [ ] Task deletion (DELETE) endpoint
- [ ] Task filtering and sorting
- [ ] User authentication
- [ ] Input validation middleware
- [ ] Database migrations
- [ ] API documentation (OpenAPI/Swagger)
- [ ] Unit and integration tests
