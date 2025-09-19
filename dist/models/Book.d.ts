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
export interface CreateBookData {
    title: string;
    isbn: string;
    authorId: number;
    publicationYear: number;
    genre?: string;
    description?: string;
}
export interface UpdateBookData {
    title?: string;
    isbn?: string;
    authorId?: number;
    publicationYear?: number;
    genre?: string;
    description?: string;
}
//# sourceMappingURL=Book.d.ts.map