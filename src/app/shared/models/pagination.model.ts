export interface PaginationParams {
  page: number;
  size: number;
  sort?: string;
  direction?: 'asc' | 'desc';
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface FilterParams {
  [key: string]: any;
}

export class PaginationState {
  page: number = 0;
  size: number = 10;
  totalElements: number = 0;
  totalPages: number = 0;

  constructor(initial?: Partial<PaginationState>) {
    if (initial) {
      Object.assign(this, initial);
    }
  }

  get hasNextPage(): boolean {
    return this.page < this.totalPages - 1;
  }

  get hasPreviousPage(): boolean {
    return this.page > 0;
  }

  nextPage(): void {
    if (this.hasNextPage) {
      this.page++;
    }
  }

  previousPage(): void {
    if (this.hasPreviousPage) {
      this.page--;
    }
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.page = page;
    }
  }

  reset(): void {
    this.page = 0;
  }
}
