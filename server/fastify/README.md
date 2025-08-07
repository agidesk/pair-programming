# Fastify Task Manager API

A high-performance Node.js + Fastify API server with TypeScript and lowdb for managing tasks.

## Features

- **Fastify** - Fast and low overhead web framework
- **TypeScript** - Type-safe development
- **lowdb** - Simple JSON file database (via shared package)
- **CORS** enabled for cross-origin requests
- **RESTful API** design
- **Health check** endpoint
- **Structured logging** with Fastify's built-in logger

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task *(ready for implementation)*
- `DELETE /api/tasks/:id` - Delete a task *(ready for implementation)*

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

From the monorepo root:
```bash
cd server/fastify
pnpm install
```

### Development

Start the development server with hot reload:
```bash
pnpm dev
```

The server will start on `http://localhost:3002`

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
server/fastify/
├── src/
│   ├── routes/
│   │   └── tasks.ts         # Task routes with type safety
│   └── index.ts             # Server entry point
├── dist/                    # Compiled JavaScript
├── db.json                  # JSON database file (shared)
├── package.json
├── tsconfig.json
└── README.md
```

## Database

The application uses the shared **@agidesk/shared** package which provides:
- **lowdb** integration with JSON file storage
- **Type definitions** for Task, CreateTaskRequest, etc.
- **Database initialization** with sample data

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

## Fastify Features

- **High Performance** - Built for speed and low overhead
- **Type Safety** - Full TypeScript integration with request/reply typing
- **Plugin Architecture** - Modular design with plugin system
- **Schema Validation** - JSON Schema support for request/response validation
- **Built-in Logging** - Structured logging with configurable levels
- **Async/Await** - Native async support throughout

## Environment Variables

- `PORT` - Server port (default: 3002)
- `NODE_ENV` - Environment mode (development/production)

## Scripts

- `pnpm dev` - Start development server with hot reload
- `pnpm build` - Compile TypeScript
- `pnpm start` - Start production server
- `pnpm type-check` - Run TypeScript type checking

## Performance Benefits

Fastify offers several advantages over Express:

- **2x faster** request processing
- **Lower memory footprint**
- **Built-in JSON schema validation**
- **Native async/await support**
- **Plugin encapsulation**
- **Better TypeScript integration**

## Future Enhancements

This implementation provides a solid foundation for expansion:

- [ ] Request/response schema validation with JSON Schema
- [ ] Rate limiting with `@fastify/rate-limit`
- [ ] Authentication with `@fastify/jwt`
- [ ] API documentation with `@fastify/swagger`
- [ ] Database connection pooling
- [ ] Caching with `@fastify/redis`
- [ ] File upload support
- [ ] WebSocket integration
- [ ] Monitoring and metrics
- [ ] Unit and integration tests

## Comparison with Express

| Feature | Fastify | Express |
|---------|---------|---------|
| Performance | ~2x faster | Baseline |
| TypeScript | Native support | Requires setup |
| Schema Validation | Built-in | Manual/plugins |
| Plugin System | Encapsulated | Global |
| Async/Await | Native | Manual |
| JSON Parsing | Optimized | Standard |

## Development Notes

### Route Registration
Routes are organized using async plugin registration pattern:
```typescript
await registerTaskRoutes(server, db);
```

### Type Safety
Full TypeScript support with request/reply typing:
```typescript
fastify.get<{ Params: TaskParams }>('/api/tasks/:id', async (request, reply) => {
  // request.params.id is properly typed
});
```

### Error Handling
Centralized error handling with proper HTTP status codes and consistent response format.
