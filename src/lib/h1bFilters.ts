import { RefineFilters, SearchFilters, SearchScope } from "@/types/h1b";

export const QUARTER_OPTIONS = ["Q1", "Q2", "Q3", "Q4"];
export const YEAR_OPTIONS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
// Common US states for healthcare H1B cases
export const STATE_OPTIONS = [
  "CA", "NY", "TX", "FL", "IL", "PA", "OH", "MI", "NC", "NJ",
  "VA", "WA", "AZ", "MA", "GA", "IN", "TN", "MO", "MD", "WI",
];
export const EMPLOYER_TYPE_OPTIONS = [
  "Hospital/Medical Center", "University/Academic", "Health System", "Clinic",
  "For-Profit", "Non-Profit", "Government", "Government/VA", "Staffing/Consulting", "Other",
] as const;
export const SEARCH_SCOPES: SearchScope[] = ["all", "employer", "jobTitle", "location"];

export const EMPTY_REFINE_FILTERS: RefineFilters = {
  quarters: [],
  years: [],
  states: [],
  employerTypes: [],
  minSalary: undefined,
  maxSalary: undefined,
};

export const countActiveFilters = (filters: RefineFilters): number =>
  filters.quarters.length +
  filters.years.length +
  filters.states.length +
  filters.employerTypes.length +
  (filters.minSalary ? 1 : 0) +
  (filters.maxSalary ? 1 : 0);

export const toggleValue = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

// Fills {placeholders} in a translated string.
export const formatMessage = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));

// Limit length and drop wildcard / quoting characters so the term is matched literally.
export const sanitizeSearchTerm = (input: string): string =>
  input.trim().slice(0, 100).replace(/[%_\\*"]/g, "").trim();

// Columns each "search in" choice looks at.
const SCOPE_COLUMNS: Record<SearchScope, string[]> = {
  all: ["SOC_TITLE", "EMPLOYER_NAME", "JOB_TITLE", "WORKSITE_CITY"],
  employer: ["EMPLOYER_NAME"],
  jobTitle: ["JOB_TITLE", "SOC_TITLE"],
  location: ["WORKSITE_CITY", "WORKSITE_STATE"],
};

export const buildKeywordCondition = (term: string, scope: SearchScope = "all"): string => {
  // Quoted so commas and brackets in a keyword ("Acme, Inc.") stay part of the value.
  const conditions = SCOPE_COLUMNS[scope].map((column) => `${column}.ilike."%${term}%"`);
  // A two-letter keyword such as "TX" also matches the state code when searching everything.
  if (scope === "all" && /^[A-Za-z]{2}$/.test(term)) {
    conditions.push(`WORKSITE_STATE.eq.${term.toUpperCase()}`);
  }
  return conditions.join(",");
};

// Applies keyword + refine filters to a healthcare_h1b_cases query.
// Every filter is combined with AND; several values of one filter match with "in".
export const applyH1BFilters = <T,>(queryBuilder: T, filters?: SearchFilters): T => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let query: any = queryBuilder;
  if (!filters) return query;

  const term = filters.searchQuery ? sanitizeSearchTerm(filters.searchQuery) : "";
  if (term) {
    query = query.or(buildKeywordCondition(term, filters.searchScope ?? "all"));
  }

  if (filters.minSalary) query = query.gte("WAGE_RATE_OF_PAY_FROM", filters.minSalary);
  if (filters.maxSalary) query = query.lte("WAGE_RATE_OF_PAY_FROM", filters.maxSalary);

  if (filters.states?.length) query = query.in("WORKSITE_STATE", filters.states);
  if (filters.employerTypes?.length) query = query.in("employer_type", filters.employerTypes);
  if (filters.years?.length) query = query.in("Year", filters.years);
  if (filters.quarters?.length) query = query.in("Quarter", filters.quarters);

  return query;
};
