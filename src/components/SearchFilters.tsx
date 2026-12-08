import { useId } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MultiSelectPopover from "@/components/MultiSelectPopover";
import { RefineFilters } from "@/types/h1b";
import { useTranslation } from "@/contexts/TranslationContext";
import {
  EMPLOYER_TYPE_OPTIONS, QUARTER_OPTIONS, STATE_OPTIONS, YEAR_OPTIONS, formatMessage, toggleValue,
} from "@/lib/h1bFilters";
import { cn } from "@/lib/utils";

interface SearchFiltersProps {
  filters: RefineFilters;
  onChange: (filters: RefineFilters) => void;
  onReset: () => void;
  salaryError?: boolean;
}

interface ToggleChipsProps<T extends string | number> {
  label: string;
  hint: string;
  options: T[];
  selected: T[];
  onToggle: (value: T) => void;
}

// Short lists (quarter, year) are shown as on/off buttons; any combination can be on.
const ToggleChips = <T extends string | number>({ label, hint, options, selected, onToggle }: ToggleChipsProps<T>) => {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className="space-y-2">
      <div id={labelId} className="text-sm font-medium text-gray-800">
        {label} <span className="font-normal text-gray-600">({hint})</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const pressed = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={pressed}
              onClick={() => onToggle(option)}
              className={cn(
                "inline-flex min-h-11 min-w-[3.5rem] items-center justify-center gap-1 rounded-full border px-4 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2",
                pressed
                  ? "border-purple-700 bg-purple-700 text-white hover:bg-purple-800"
                  : "border-gray-300 bg-white text-gray-800 hover:border-purple-400 hover:bg-purple-50",
              )}
            >
              {pressed && <Check className="h-4 w-4" aria-hidden="true" />}
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// The "refine your results" panel. It only narrows results; free text lives in the main search box.
const SearchFilters = ({ filters, onChange, onReset, salaryError = false }: SearchFiltersProps) => {
  const { t } = useTranslation();
  const f = t.search.filters;
  const id = useId();
  const minId = `${id}-min`;
  const maxId = `${id}-max`;
  const salaryLabelId = `${id}-salary`;
  const salaryErrorId = `${id}-salary-error`;

  const selectedText = (count: number) => formatMessage(f.selectedCount, { count });
  const parseSalary = (value: string) => {
    const parsed = parseInt(value, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ToggleChips
          label={f.quarter}
          hint={f.multiHint}
          options={QUARTER_OPTIONS}
          selected={filters.quarters}
          onToggle={(quarter) => onChange({ ...filters, quarters: toggleValue(filters.quarters, quarter) })}
        />
        <ToggleChips
          label={f.year}
          hint={f.multiHint}
          options={YEAR_OPTIONS}
          selected={filters.years}
          onToggle={(year) => onChange({ ...filters, years: toggleValue(filters.years, year) })}
        />
        <MultiSelectPopover
          label={f.workState}
          hint={f.multiHint}
          options={STATE_OPTIONS.map((state) => ({ value: state, label: state }))}
          selected={filters.states}
          onChange={(states) => onChange({ ...filters, states })}
          emptyText={f.anyState}
          selectedText={selectedText}
          clearText={f.clearSelection}
          doneText={f.done}
          columns={2}
        />
        <MultiSelectPopover
          label={f.employerType}
          hint={f.multiHint}
          options={EMPLOYER_TYPE_OPTIONS.map((type) => ({ value: type, label: f.employerTypes[type] }))}
          selected={filters.employerTypes}
          onChange={(employerTypes) => onChange({ ...filters, employerTypes })}
          emptyText={f.anyEmployerType}
          selectedText={selectedText}
          clearText={f.clearSelection}
          doneText={f.done}
        />
      </div>

      <div role="group" aria-labelledby={salaryLabelId} className="space-y-2">
        <div id={salaryLabelId} className="text-sm font-medium text-gray-800">{f.salaryRange}</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={minId} className="text-sm text-gray-700">{f.minSalary}</Label>
            <Input
              id={minId}
              type="number"
              inputMode="numeric"
              min={0}
              step={1000}
              placeholder="60000"
              value={filters.minSalary ?? ""}
              onChange={(e) => onChange({ ...filters, minSalary: parseSalary(e.target.value) })}
              aria-invalid={salaryError || undefined}
              aria-describedby={salaryError ? salaryErrorId : undefined}
              className="h-11 border-gray-300 text-base placeholder:text-gray-500 focus-visible:ring-purple-600"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={maxId} className="text-sm text-gray-700">{f.maxSalary}</Label>
            <Input
              id={maxId}
              type="number"
              inputMode="numeric"
              min={0}
              step={1000}
              placeholder="150000"
              value={filters.maxSalary ?? ""}
              onChange={(e) => onChange({ ...filters, maxSalary: parseSalary(e.target.value) })}
              aria-invalid={salaryError || undefined}
              aria-describedby={salaryError ? salaryErrorId : undefined}
              className="h-11 border-gray-300 text-base placeholder:text-gray-500 focus-visible:ring-purple-600"
            />
          </div>
        </div>
        {salaryError && (
          <p id={salaryErrorId} role="alert" className="text-sm font-medium text-red-700">
            {f.salaryError}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          className="min-h-11 bg-gradient-to-r from-purple-600 to-blue-600 px-6 text-white hover:from-purple-700 hover:to-blue-700 focus-visible:ring-purple-600"
        >
          {f.applyFilters}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onReset}
          className="min-h-11 border-purple-300 px-6 text-purple-700 hover:bg-purple-50 hover:text-purple-800 focus-visible:ring-purple-600"
        >
          {f.resetAll}
        </Button>
      </div>
    </div>
  );
};

export default SearchFilters;
