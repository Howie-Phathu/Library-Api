import { Author, CreateAuthorData, UpdateAuthorData } from '../models/Author';
export declare class AuthorService {
    static create(data: CreateAuthorData): Author;
    static getAll(): Author[];
    static getById(id: number): Author | undefined;
    static update(id: number, data: UpdateAuthorData): Author | null;
    static delete(id: number): boolean;
    static exists(id: number): boolean;
    static getCount(): number;
}
//# sourceMappingURL=AuthorService.d.ts.map