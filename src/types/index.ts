// ── Dashboard ──────────────────────────────────────────────────
export type PageMode = 'Overview' | 'AddItem' | 'EditItem';

export interface Pagination {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

// ── Auth ───────────────────────────────────────────────────────
export type AuthMode = 'login' | 'register';

export interface AuthFormData {
  email: string;
  password: string;
  username: string;
}
