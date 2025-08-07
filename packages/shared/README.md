# @agidesk/shared

Shared utilities, types, and database logic for the Task Manager monorepo.

## Features

- **TypeScript Types** - Shared interfaces for Task, API responses, and requests
- **Database Logic** - lowdb integration with sample data initialization
- **ESM Support** - Modern ES modules with proper exports

## Exports

### Main Export
```typescript
import { DatabaseSchema, initializeDatabase } from '@agidesk/shared/db';
import { Task, CreateTaskRequest } from '@agidesk/shared/types';
```

### Specific Exports
```typescript
// Types only
import { Task, CreateTaskRequest, ApiResponse } from '@agidesk/shared/types';

// Database only  
import { DatabaseSchema, initializeDatabase } from '@agidesk/shared/db';
```

## Types

### Task
```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### API Types
```typescript
interface CreateTaskRequest {
  title: string;
  description?: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
}
```

## Database

### DatabaseSchema
```typescript
interface DatabaseSchema {
  tasks: Task[];
}
```

### Initialize Database
```typescript
import { initializeDatabase } from '@agidesk/shared/db';

const db = await initializeDatabase();
// Returns a lowdb instance with sample data
```

## Usage in Workspaces

### Server (Express)
```typescript
import { DatabaseSchema, initializeDatabase } from '@agidesk/shared/db';
import { Task, CreateTaskRequest } from '@agidesk/shared/types';
```

### Client (React)
```typescript
import { Task, CreateTaskRequest, ApiResponse } from '@agidesk/shared/types';
```

## Development

```bash
# Build the package
pnpm build

# Watch mode
pnpm dev

# Type check
pnpm type-check
```

## Package Structure

```
packages/shared/
├── src/
│   ├── types/
│   │   ├── task.ts      # Task interfaces
│   │   └── index.ts     # Type exports
│   ├── db/
│   │   ├── database.ts  # Database logic
│   │   └── index.ts     # DB exports
│   └── index.ts         # Main exports
├── dist/                # Compiled output
├── package.json
├── tsconfig.json
└── README.md
```

## Dependencies

- **lowdb** - JSON file database
- **node:crypto** - For UUID generation

This package is designed to be consumed by other workspaces in the monorepo and provides a single source of truth for shared logic and types.
