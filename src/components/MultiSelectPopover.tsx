import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectPopoverProps {
  label: string;
  hint: string;
  options: MultiSelectOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  emptyText: string;
  selectedText: (count: number) => string;
  clearText: string;
  doneText: string;
  columns?: 1 | 2;
}

// A labelled button that opens a list of checkboxes; any combination can be ticked.
const MultiSelectPopover = ({
  label, hint, options, selected, onChange, emptyText, selectedText, clearText, doneText, columns = 1,
}: MultiSelectPopoverProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;

  const selectedLabels = options.filter((option) => selected.includes(option.value)).map((option) => option.label);
  const summary =
    selectedLabels.length === 0 ? emptyText
    : selectedLabels.length <= 3 ? selectedLabels.join(", ")
    : selectedText(selectedLabels.length);

  const toggle = (value: string) =>
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);

  return (
    <div className="space-y-2">
      <div id={labelId} className="text-sm font-medium text-gray-800">
        {label} <span className="font-normal text-gray-600">({hint})</span>
      </div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            aria-labelledby={`${labelId} ${valueId}`}
            className="w-full min-h-11 h-auto justify-between gap-2 border-gray-300 px-3 py-2 text-left font-normal text-gray-900 hover:bg-purple-50 focus-visible:ring-purple-600"
          >
            <span id={valueId} className={cn("truncate", selectedLabels.length === 0 && "text-gray-600")}>
              {summary}
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-gray-600" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[min(22rem,calc(100vw-2rem))] p-2">
          <div
            role="group"
            aria-labelledby={labelId}
            className={cn("grid max-h-72 gap-x-2 overflow-y-auto p-1", columns === 2 ? "grid-cols-2" : "grid-cols-1")}
          >
            {options.map((option) => {
              const optionId = `${id}-${option.value}`;
              return (
                <div
                  key={option.value}
                  className="flex min-h-11 items-center gap-3 rounded-md px-2 hover:bg-purple-50 focus-within:bg-purple-50"
                >
                  <Checkbox
                    id={optionId}
                    checked={selected.includes(option.value)}
                    onCheckedChange={() => toggle(option.value)}
                    className="h-5 w-5 border-purple-700 focus-visible:ring-purple-600 data-[state=checked]:bg-purple-700 data-[state=checked]:text-white"
                  />
                  <label htmlFor={optionId} className="flex-1 cursor-pointer py-2.5 text-sm text-gray-900">
                    {option.label}
                  </label>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 border-t border-gray-200 pt-2">
            <Button
              type="button"
              variant="ghost"
              className="min-h-11 text-purple-700 hover:bg-purple-50 hover:text-purple-800 focus-visible:ring-purple-600"
              onClick={() => onChange([])}
              disabled={selected.length === 0}
            >
              {clearText}
            </Button>
            <Button
              type="button"
              className="min-h-11 bg-purple-700 text-white hover:bg-purple-800 focus-visible:ring-purple-600"
              onClick={() => setOpen(false)}
            >
              {doneText}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default MultiSelectPopover;
