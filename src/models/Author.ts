// Author interface definition
export interface Author {
  id: number;
  name: string;
  email: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Author creation data (without id and timestamps)
export interface CreateAuthorData {
  name: string;
  email: string;
  bio?: string;
}

// Author update data (all fields optional except id)
export interface UpdateAuthorData {
  name?: string;
  email?: string;
  bio?: string;
}

