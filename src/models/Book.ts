// Book interface definition
export interface Book {
  id: number;
  title: string;
  isbn: string;
  authorId: number;
  publicationYear: number;
  genre?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Book creation data (without id and timestamps)
export interface CreateBookData {
  title: string;
  isbn: string;
  authorId: number;
  publicationYear: number;
  genre?: string;
  description?: string;
}

// Book update data (all fields optional except id)
export interface UpdateBookData {
  title?: string;
  isbn?: string;
  authorId?: number;
  publicationYear?: number;
  genre?: string;
  description?: string;
}