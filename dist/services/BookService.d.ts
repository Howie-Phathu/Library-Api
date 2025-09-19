import { Book, CreateBookData, UpdateBookData } from '../models/Book';
export declare class BookService {
    static create(data: CreateBookData): Book;
    static getAll(): Book[];
    static getById(id: number): Book | undefined;
    static getByAuthorId(authorId: number): Book[];
    static update(id: number, data: UpdateBookData): Book | null;
    static delete(id: number): boolean;
    static isbnExists(isbn: string, excludeId?: number): boolean;
    static getCount(): number;
    static search(query: string, authorId?: number, year?: number, genre?: string, sortBy?: string, sortOrder?: 'asc' | 'desc', limit?: number, offset?: number): Book[];
}
//# sourceMappingURL=BookService.d.ts.map