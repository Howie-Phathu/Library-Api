import { Book, CreateBookData, UpdateBookData } from '../models/Book';
import { AuthorService } from './AuthorService';

// In-memory storage for books
let books: Book[] = [];
let nextId = 1;

export class BookService {
  // Create a new book
  static create(data: CreateBookData): Book {
    // Validate that the author exists
    if (!AuthorService.exists(data.authorId)) {
      throw new Error('Author not found');
    }

    // Check for duplicate ISBN
    if (this.isbnExists(data.isbn)) {
      throw new Error('Book with this ISBN already exists');
    }

    const now = new Date();
    const book: Book = {
      id: nextId++,
      title: data.title,
      isbn: data.isbn,
      authorId: data.authorId,
      publicationYear: data.publicationYear,
      genre: data.genre,
      description: data.description,
      createdAt: now,
      updatedAt: now
    };
    
    books.push(book);
    return book;
  }

  // Get all books
  static getAll(): Book[] {
    return [...books];
  }

  // Get book by ID
  static getById(id: number): Book | undefined {
    return books.find(book => book.id === id);
  }

  // Get books by author ID
  static getByAuthorId(authorId: number): Book[] {
    return books.filter(book => book.authorId === authorId);
  }

  // Update book by ID
  static update(id: number, data: UpdateBookData): Book | null {
    const bookIndex = books.findIndex(book => book.id === id);
    
    if (bookIndex === -1) {
      return null;
    }

    // If authorId is being updated, validate it exists
    if (data.authorId && !AuthorService.exists(data.authorId)) {
      throw new Error('Author not found');
    }

    // If ISBN is being updated, check for duplicates
    if (data.isbn && this.isbnExists(data.isbn, id)) {
      throw new Error('Book with this ISBN already exists');
    }

    const existingBook = books[bookIndex];
    const updatedBook: Book = {
      ...existingBook,
      ...data,
      updatedAt: new Date()
    };

    books[bookIndex] = updatedBook;
    return updatedBook;
  }

  // Delete book by ID
  static delete(id: number): boolean {
    const bookIndex = books.findIndex(book => book.id === id);
    
    if (bookIndex === -1) {
      return false;
    }

    books.splice(bookIndex, 1);
    return true;
  }

  // Check if ISBN already exists
  static isbnExists(isbn: string, excludeId?: number): boolean {
    return books.some(book => book.isbn === isbn && book.id !== excludeId);
  }

  // Get books count
  static getCount(): number {
    return books.length;
  }

  // Search books by title, author name, or year with advanced filtering
  static search(query: string, authorId?: number, year?: number, genre?: string, sortBy?: string, sortOrder?: 'asc' | 'desc', limit?: number, offset?: number): Book[] {
    let filteredBooks = [...books];

    if (query) {
      const searchTerm = query.toLowerCase();
      filteredBooks = filteredBooks.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.genre?.toLowerCase().includes(searchTerm) ||
        book.description?.toLowerCase().includes(searchTerm)
      );
    }

    if (authorId) {
      filteredBooks = filteredBooks.filter(book => book.authorId === authorId);
    }

    if (year) {
      filteredBooks = filteredBooks.filter(book => book.publicationYear === year);
    }

    if (genre) {
      filteredBooks = filteredBooks.filter(book => 
        book.genre?.toLowerCase().includes(genre.toLowerCase())
      );
    }

    // Sorting
    if (sortBy) {
      filteredBooks.sort((a, b) => {
        let aValue: any, bValue: any;
        
        switch (sortBy) {
          case 'title':
            aValue = a.title.toLowerCase();
            bValue = b.title.toLowerCase();
            break;
          case 'year':
            aValue = a.publicationYear;
            bValue = b.publicationYear;
            break;
          case 'createdAt':
            aValue = a.createdAt;
            bValue = b.createdAt;
            break;
          case 'updatedAt':
            aValue = a.updatedAt;
            bValue = b.updatedAt;
            break;
          default:
            return 0;
        }

        if (sortOrder === 'desc') {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        } else {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        }
      });
    }

    // Pagination
    if (offset) {
      filteredBooks = filteredBooks.slice(offset);
    }
    
    if (limit) {
      filteredBooks = filteredBooks.slice(0, limit);
    }

    return filteredBooks;
  }
}