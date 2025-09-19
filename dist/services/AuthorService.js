"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorService = void 0;
// In-memory storage for authors
let authors = [];
let nextId = 1;
class AuthorService {
    // Create a new author
    static create(data) {
        const now = new Date();
        const author = {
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
    static getAll() {
        return [...authors];
    }
    // Get author by ID
    static getById(id) {
        return authors.find(author => author.id === id);
    }
    // Update author by ID
    static update(id, data) {
        const authorIndex = authors.findIndex(author => author.id === id);
        if (authorIndex === -1) {
            return null;
        }
        const existingAuthor = authors[authorIndex];
        const updatedAuthor = {
            ...existingAuthor,
            ...data,
            updatedAt: new Date()
        };
        authors[authorIndex] = updatedAuthor;
        return updatedAuthor;
    }
    // Delete author by ID
    static delete(id) {
        const authorIndex = authors.findIndex(author => author.id === id);
        if (authorIndex === -1) {
            return false;
        }
        authors.splice(authorIndex, 1);
        return true;
    }
    // Check if author exists
    static exists(id) {
        return authors.some(author => author.id === id);
    }
    // Get authors count
    static getCount() {
        return authors.length;
    }
}
exports.AuthorService = AuthorService;
//# sourceMappingURL=AuthorService.js.map