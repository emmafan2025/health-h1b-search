
export interface H1BCase {
  CASE_NUMBER: string; // Primary key
  EMPLOYER_NAME?: string;
  JOB_TITLE?: string;
  SOC_CODE?: string;
  SOC_TITLE?: string;
  FULL_TIME_POSITION?: string; // Changed from boolean to string (CHAR(1))
  BEGIN_DATE?: string;
  END_DATE?: string;
  WORKSITE_ADDRESS1?: string;
  WORKSITE_CITY?: string;
  WORKSITE_COUNTY?: string;
  WORKSITE_STATE?: string;
  WORKSITE_POSTAL_CODE?: string;
  WAGE_RATE_OF_PAY_FROM?: number;
  WAGE_RATE_OF_PAY_TO?: number;
  WAGE_UNIT_OF_PAY?: string;
  PW_WAGE_LEVEL?: string;
  Year?: number;
  Quarter?: string;
  TRADE_NAME_DBA?: string;
  employer_type?: string;
}

export type SearchScope = 'all' | 'employer' | 'jobTitle' | 'location';

// Filters chosen in the "refine your results" panel. Every list is multi-select.
export interface RefineFilters {
  quarters: string[];
  years: number[];
  states: string[];
  employerTypes: string[];
  minSalary?: number;
  maxSalary?: number;
}

// What the data hook receives: the typed keyword plus the refine filters.
export interface SearchFilters extends Partial<RefineFilters> {
  searchQuery?: string;
  searchScope?: SearchScope;
}

export interface PaginationInfo {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}
