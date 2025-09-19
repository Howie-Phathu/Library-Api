import { Author, CreateAuthorData, UpdateAuthorData } from '../models/Author';

// In-memory storage for authors
let authors: Author[] = [];
let nextId = 1;

export class AuthorService {
  // Create a new author
  static create(data: CreateAuthorData): Author {
    const now = new Date();
    const author: Author = {
      id: nextId++,
      name: data.name,
      email: data.email,
      bio: data.bio,
      createdAt: now,
      updatedAt: now
    };
    
    authors.push(author);
    return author;
  }

  // Get all authors
  static getAll(): Author[] {
    return [...authors];
  }

  // Get author by ID
  static getById(id: number): Author | undefined {
    return authors.find(author => author.id === id);
  }

  // Update author by ID
  static update(id: number, data: UpdateAuthorData): Author | null {
    const authorIndex = authors.findIndex(author => author.id === id);
    
    if (authorIndex === -1) {
      return null;
    }

    const existingAuthor = authors[authorIndex];
    const updatedAuthor: Author = {
      ...existingAuthor,
      ...data,
      updatedAt: new Date()
    };

    authors[authorIndex] = updatedAuthor;
    return updatedAuthor;
  }

  // Delete author by ID
  static delete(id: number): boolean {
    const authorIndex = authors.findIndex(author => author.id === id);
    
    if (authorIndex === -1) {
      return false;
    }

    authors.splice(authorIndex, 1);
    return true;
  }

  // Check if author exists
  static exists(id: number): boolean {
    return authors.some(author => author.id === id);
  }

  // Get authors count
  static getCount(): number {
    return authors.length;
  }
}

