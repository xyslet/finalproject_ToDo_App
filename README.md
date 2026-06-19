# finalproject_ToDo_App

A RESTful ToDo API built with Node.js and Express.

## Features

- Create, read, update, and delete todos
- In-memory storage (can be extended to use a database)
- CORS enabled for frontend integration
- Comprehensive test coverage with Jest
- Docker support for containerized deployment

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run with nodemon (auto-restart on file changes)
npm run dev
```

### Production

```bash
# Start the server
npm start
```

The API will be available at `http://localhost:3000`

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## API Endpoints

### Health Check
- `GET /health` - Check server status

### Todos
- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a specific todo
- `POST /api/todos` - Create a new todo
  - Body: `{ "title": "string", "description": "string (optional)" }`
- `PUT /api/todos/:id` - Update a todo
  - Body: `{ "title": "string (optional)", "description": "string (optional)", "completed": boolean (optional) }`
- `DELETE /api/todos/:id` - Delete a todo

## Docker

### Build the image
```bash
docker build -t todo-app .
```

### Run the container
```bash
docker run -p 3000:3000 todo-app
```

## Project Structure

```
├── src/
│   └── app.js           # Main Express application
├── tests/
│   └── app.test.js      # API tests
├── Dockerfile           # Docker configuration
├── package.json         # Project dependencies and scripts
└── README.md            # This file
```

## License

MIT
