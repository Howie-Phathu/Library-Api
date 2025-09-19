# Library Management API

A RESTful API for managing a library system with authors and books, built with TypeScript and Express.js.

## Features

- **Authors Management**: Full CRUD operations for authors
- **Books Management**: Full CRUD operations for books with author relationships
- **Advanced Search**: Filter books by title, author, year, genre with sorting and pagination
- **Validation**: Comprehensive input validation and error handling
- **Security**: Helmet for security headers, CORS support
- **Logging**: Request logging middleware

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

4. Start the server:
   ```bash
   npm start
   ```

   Or for development with hot reload:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

## API Endpoints

### Health Check

- **GET** `/health` - Check if the API is running

### Authors

#### Create Author
- **POST** `/authors`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "Award-winning author" // optional
  }
  ```

#### Get All Authors
- **GET** `/authors`

#### Get Author by ID
- **GET** `/authors/:id`

#### Update Author
- **PUT** `/authors/:id`
- **Body:** Same as create (all fields optional)

#### Delete Author
- **DELETE** `/authors/:id`

#### Get Books by Author
- **GET** `/authors/:id/books`

### Books

#### Create Book
- **POST** `/books`
- **Body:**
  ```json
  {
    "title": "The Great Book",
    "isbn": "978-1234567890",
    "authorId": 1,
    "publicationYear": 2023,
    "genre": "Fiction", // optional
    "description": "A great book" // optional
  }
  ```

#### Get All Books (with search/filtering)
- **GET** `/books`
- **Query Parameters:**
  - `q` - Search term (searches title, genre, description)
  - `authorId` - Filter by author ID
  - `year` - Filter by publication year
  - `genre` - Filter by genre
  - `sortBy` - Sort by field (`title`, `year`, `createdAt`, `updatedAt`)
  - `sortOrder` - Sort order (`asc`, `desc`)
  - `limit` - Number of results per page
  - `offset` - Number of results to skip

**Example:**
```
GET /books?q=fiction&year=2023&sortBy=title&sortOrder=asc&limit=10&offset=0
```

#### Get Book by ID
- **GET** `/books/:id`

#### Update Book
- **PUT** `/books/:id`
- **Body:** Same as create (all fields optional)

#### Delete Book
- **DELETE** `/books/:id`

## Response Format

All responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "count": 1, // for list operations
  "pagination": { // for paginated results
    "limit": 10,
    "offset": 0,
    "total": 100
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error Type",
  "message": "Error description"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `409` - Conflict (duplicate ISBN)
- `500` - Internal Server Error

## Validation Rules

### Authors
- `name`: Required, non-empty string
- `email`: Required, valid email format
- `bio`: Optional string

### Books
- `title`: Required, non-empty string
- `isbn`: Required, non-empty string (must be unique)
- `authorId`: Required, must reference existing author
- `publicationYear`: Required, valid year (1000 to current year + 5)
- `genre`: Optional string
- `description`: Optional string

## Example Usage

### 1. Create an Author
```bash
curl -X POST http://localhost:3000/authors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "bio": "Science fiction writer"
  }'
```

### 2. Create a Book
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Future is Now",
    "isbn": "978-1234567890",
    "authorId": 1,
    "publicationYear": 2023,
    "genre": "Science Fiction",
    "description": "A thrilling sci-fi adventure"
  }'
```

### 3. Search Books
```bash
curl "http://localhost:3000/books?q=science&genre=Fiction&sortBy=title&limit=5"
```

### 4. Get Author's Books
```bash
curl http://localhost:3000/authors/1/books
```

## Testing with Postman

1. Import the following collection into Postman:

### Authors Collection
- **POST** `{{baseUrl}}/authors` - Create Author
- **GET** `{{baseUrl}}/authors` - Get All Authors
- **GET** `{{baseUrl}}/authors/{{authorId}}` - Get Author by ID
- **PUT** `{{baseUrl}}/authors/{{authorId}}` - Update Author
- **DELETE** `{{baseUrl}}/authors/{{authorId}}` - Delete Author
- **GET** `{{baseUrl}}/authors/{{authorId}}/books` - Get Author's Books

### Books Collection
- **POST** `{{baseUrl}}/books` - Create Book
- **GET** `{{baseUrl}}/books` - Get All Books
- **GET** `{{baseUrl}}/books?q={{searchTerm}}&authorId={{authorId}}&year={{year}}&genre={{genre}}&sortBy={{sortBy}}&sortOrder={{sortOrder}}&limit={{limit}}&offset={{offset}}` - Search Books
- **GET** `{{baseUrl}}/books/{{bookId}}` - Get Book by ID
- **PUT** `{{baseUrl}}/books/{{bookId}}` - Update Book
- **DELETE** `{{baseUrl}}/books/{{bookId}}` - Delete Book

Set `baseUrl` environment variable to `http://localhost:3000`

## Error Handling

The API includes comprehensive error handling:

- **Validation Errors**: Invalid input data
- **Not Found**: Resource doesn't exist
- **Conflict**: Duplicate ISBN
- **Server Errors**: Internal server issues

All errors are logged with timestamps and request details.

## Development

### Project Structure
```
src/
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/         # Type definitions
├── routes/         # Route definitions
├── services/       # Business logic
└── index.ts        # Application entry point
```

### Scripts
- `npm run build` - Compile TypeScript
- `npm start` - Run production server
- `npm run dev` - Run development server with hot reload
- `npm run watch` - Run development server with file watching

## License

MIT License
