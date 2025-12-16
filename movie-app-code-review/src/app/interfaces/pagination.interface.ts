// PROS:
// Using the generic T is a great solution.
// The contract is easy to reuse for any entities.
// The hasMore field is convenient for the UI (the "Load more" button).
export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginationResponse<T> {
  data: T[];
  total: number;
  hasMore: boolean;
}
