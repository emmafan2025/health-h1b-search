import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RefineFilters, SearchScope } from "@/types/h1b";
import { useTranslation } from "@/contexts/TranslationContext";
import { formatMessage } from "@/lib/h1bFilters";

interface ActiveFilterChipsProps {
  query: string;
  scope: SearchScope;
  filters: RefineFilters;
  onRemoveQuery: () => void;
  onFiltersChange: (filters: RefineFilters) => void;
  onClearAll: () => void;
}

const formatSalary = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

// The keyword and every applied filter as a removable chip.
const ActiveFilterChips = ({ query, scope, filters, onRemoveQuery, onFiltersChange, onClearAll }: ActiveFilterChipsProps) => {
  const { t } = useTranslation();
  const f = t.search.filters;
  const c = t.search.chips;

  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  if (query) {
    const where = scope === "all" ? "" : ` · ${t.search.searchIn}: ${t.search.scopes[scope]}`;
    chips.push({ key: "keyword", label: `${c.keyword}: ${query}${where}`, onRemove: onRemoveQuery });
  }
  filters.quarters.forEach((quarter) =>
    chips.push({
      key: `quarter-${quarter}`,
      label: `${f.quarter}: ${quarter}`,
      onRemove: () => onFiltersChange({ ...filters, quarters: filters.quarters.filter((item) => item !== quarter) }),
    }),
  );
  filters.years.forEach((year) =>
    chips.push({
      key: `year-${year}`,
      label: `${f.year}: ${year}`,
      onRemove: () => onFiltersChange({ ...filters, years: filters.years.filter((item) => item !== year) }),
    }),
  );
  filters.states.forEach((state) =>
    chips.push({
      key: `state-${state}`,
      label: `${f.workState}: ${state}`,
      onRemove: () => onFiltersChange({ ...filters, states: filters.states.filter((item) => item !== state) }),
    }),
  );
  filters.employerTypes.forEach((type) =>
    chips.push({
      key: `type-${type}`,
      label: `${f.employerType}: ${f.employerTypes[type as keyof typeof f.employerTypes] ?? type}`,
      onRemove: () =>
        onFiltersChange({ ...filters, employerTypes: filters.employerTypes.filter((item) => item !== type) }),
    }),
  );
  if (filters.minSalary) {
    chips.push({
      key: "min-salary",
      label: `${c.minSalary}: ${formatSalary(filters.minSalary)}`,
      onRemove: () => onFiltersChange({ ...filters, minSalary: undefined }),
    });
  }
  if (filters.maxSalary) {
    chips.push({
      key: "max-salary",
      label: `${c.maxSalary}: ${formatSalary(filters.maxSalary)}`,
      onRemove: () => onFiltersChange({ ...filters, maxSalary: undefined }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <section aria-label={c.heading} className="mt-4 border-t border-gray-200 pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-medium text-gray-700" aria-hidden="true">{c.heading}</span>
        <ul className="contents">
          {chips.map((chip) => (
            <li key={chip.key} className="max-w-full">
              <button
                type="button"
                onClick={chip.onRemove}
                aria-label={formatMessage(c.remove, { label: chip.label })}
                className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-purple-300 bg-purple-50 px-4 text-left text-sm font-medium text-purple-900 transition-colors hover:border-purple-500 hover:bg-purple-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
              >
                <span className="break-words py-1">{chip.label}</span>
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <Button
          type="button"
          variant="ghost"
          onClick={onClearAll}
          className="min-h-11 px-3 text-sm text-purple-700 underline underline-offset-4 hover:bg-purple-50 hover:text-purple-800 focus-visible:ring-purple-600"
        >
          {c.clearAll}
        </Button>
      </div>
    </section>
  );
};

export default ActiveFilterChips;
