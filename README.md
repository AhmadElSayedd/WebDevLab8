# Posts API

A simple REST API for managing blog posts built with Express.js.

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

## Running the Server

**Production:**
```bash
npm start
```

**Development (with auto-reload):**
```bash
npm run dev
```

The server will run on the port specified in your `.env` file (default: 3000).

## API Endpoints

### GET `/`
Returns a welcome message.

### GET `/about`
Returns the about page message.

### GET `/post`
Retrieves all posts or a specific post by ID.
- **Query Parameters:**
  - `id` (optional): Get a specific post by ID

### POST `/post`
Creates a new post.
- **Request Body:**
  ```json
  {
    "title": "Post Title",
    "content": "Post content"
  }
  ```

## Technologies Used

- Node.js
- Express.js
- CORS
- dotenv
