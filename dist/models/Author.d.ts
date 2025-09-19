export interface Author {
    id: number;
    name: string;
    email: string;
    bio?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateAuthorData {
    name: string;
    email: string;
    bio?: string;
}
export interface UpdateAuthorData {
    name?: string;
    email?: string;
    bio?: string;
}
//# sourceMappingURL=Author.d.ts.map