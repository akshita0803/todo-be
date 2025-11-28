# Todo Backend (Express + TypeScript + mongodb driver)

This is a minimal Todo backend built with Express and TypeScript using the official `mongodb` driver (no Mongoose).

Environment variables

- `MONGO_URI` - MongoDB connection string (default: `mongodb://localhost:27017`)
- `MONGO_DB` - Database name (default: `todo_db`)
- `PORT` - Server port (default: `3000`)

Install & run

```bash
cd /path/to/backend
npm install
npm run dev    # development with ts-node-dev
# or
npm run build
npm start
```

API Endpoints

- GET /todos - list all todos
- GET /todos/:id - get a todo by id
- POST /todos - create a todo (body: { title, description? })
- PUT /todos/:id - update a todo (body any updatable fields)
- DELETE /todos/:id - delete a todo

Example create

```bash
curl -X POST http://localhost:3000/todos \
  -H 'Content-Type: application/json' \
  -d '{"title":"Buy milk","description":"Get 2 liters"}'
```

Notes

- Uses the official `mongodb` package and handles ObjectId conversions.
- Keep a running local MongoDB instance or provide a connection string.
