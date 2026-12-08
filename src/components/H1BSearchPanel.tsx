import { useId } from "react";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SearchFilters from "@/components/SearchFilters";
import { RefineFilters, SearchScope } from "@/types/h1b";
import { useTranslation } from "@/contexts/TranslationContext";
import { SEARCH_SCOPES, countActiveFilters, formatMessage } from "@/lib/h1bFilters";
import { cn } from "@/lib/utils";

interface H1BSearchPanelProps {
  size?: "hero" | "compact";
  query: string;
  onQueryChange: (query: string) => void;
  scope: SearchScope;
  onScopeChange: (scope: SearchScope) => void;
  filters: RefineFilters;
  onFiltersChange: (filters: RefineFilters) => void;
  filtersOpen: boolean;
  onFiltersOpenChange: (open: boolean) => void;
  onSubmit: () => void;
  onResetFilters: () => void;
  salaryError?: boolean;
}

// One search area: the keyword box, the "search in" choice and the refine panel are a single form,
// so Search, Enter and Apply Filters all send the keyword and the chosen filters together.
const H1BSearchPanel = ({
  size = "hero", query, onQueryChange, scope, onScopeChange, filters, onFiltersChange,
  filtersOpen, onFiltersOpenChange, onSubmit, onResetFilters, salaryError,
}: H1BSearchPanelProps) => {
  const { t } = useTranslation();
  const id = useId();
  const inputId = `${id}-keyword`;
  const scopeId = `${id}-scope`;
  const helpId = `${id}-help`;
  const panelId = `${id}-refine`;
  const panelTitleId = `${id}-refine-title`;
  const hero = size === "hero";
  const activeCount = countActiveFilters(filters);

  return (
    <form
      role="search"
      aria-label={t.search.searchLabel}
      className="text-left"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_11rem_auto] sm:items-end">
        <div className="space-y-1.5">
          <Label htmlFor={inputId} className="text-sm font-medium text-gray-800">
            {t.search.searchLabel}
          </Label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
              aria-hidden="true"
            />
            <Input
              id={inputId}
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              placeholder={t.search.keywordPlaceholder}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-describedby={helpId}
              className={cn(
                "rounded-xl border-2 border-gray-300 pl-12 text-base placeholder:text-gray-500 focus-visible:border-purple-600 focus-visible:ring-purple-600",
                hero ? "h-14 sm:text-lg" : "h-12",
              )}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={scopeId} className="text-sm font-medium text-gray-800">
            {t.search.searchIn}
          </Label>
          <Select value={scope} onValueChange={(value) => onScopeChange(value as SearchScope)}>
            <SelectTrigger
              id={scopeId}
              className={cn(
                "rounded-xl border-2 border-gray-300 text-base text-gray-900 focus:ring-purple-600",
                hero ? "h-14" : "h-12",
              )}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SEARCH_SCOPES.map((option) => (
                <SelectItem key={option} value={option} className="min-h-11">
                  {t.search.scopes[option]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          type="submit"
          className={cn(
            "rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 text-base text-white hover:from-purple-700 hover:to-blue-700 focus-visible:ring-purple-600",
            hero ? "h-14 sm:px-8 sm:text-lg" : "h-12",
          )}
        >
          <Search className="mr-2 h-5 w-5" aria-hidden="true" />
          {t.search.searchButton}
        </Button>
      </div>

      <p id={helpId} className="mt-2 text-sm text-gray-600">
        {t.search.scopeHelp[scope]} {t.search.advancedHint}
      </p>

      <div className="mt-4">
        <Button
          type="button"
          variant="outline"
          aria-expanded={filtersOpen}
          aria-controls={panelId}
          onClick={() => onFiltersOpenChange(!filtersOpen)}
          className="min-h-11 w-full border-purple-300 px-4 text-base text-purple-700 hover:bg-purple-50 hover:text-purple-800 focus-visible:ring-purple-600 sm:w-auto"
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" aria-hidden="true" />
          {t.search.advancedSearch}
          {activeCount > 0 && (
            <>
              <span
                aria-hidden="true"
                className="ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-purple-700 px-1.5 text-xs font-semibold text-white"
              >
                {activeCount}
              </span>
              <span className="sr-only">
                ({formatMessage(t.search.activeFilterCount, { count: activeCount })})
              </span>
            </>
          )}
          <ChevronDown
            className={cn("ml-2 h-4 w-4 transition-transform", filtersOpen && "rotate-180")}
            aria-hidden="true"
          />
        </Button>
      </div>

      <div
        id={panelId}
        role="region"
        aria-labelledby={panelTitleId}
        hidden={!filtersOpen}
        className="mt-4 border-t border-gray-200 pt-5"
      >
        <h2 id={panelTitleId} className="text-lg font-semibold text-gray-900">
          {t.search.filters.refineTitle}
        </h2>
        <p className="mb-5 mt-1 text-sm text-gray-600">{t.search.filters.refineDescription}</p>
        <SearchFilters
          filters={filters}
          onChange={onFiltersChange}
          onReset={onResetFilters}
          salaryError={salaryError}
        />
      </div>
    </form>
  );
};

export default H1BSearchPanel;
