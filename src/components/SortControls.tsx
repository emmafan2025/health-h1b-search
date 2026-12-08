import { useId } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ArrowUp, ArrowDown } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

interface SortControlsProps {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSortChange: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
}

const SortControls = ({ sortBy, sortOrder, onSortChange }: SortControlsProps) => {
  const { t } = useTranslation();
  const sortId = useId();
  
  const sortOptions = [
    { value: 'wage_rate_of_pay_from', label: t.search.sort.salary },
    { value: 'employer_name', label: t.search.sort.employerName },
    { value: 'year', label: t.search.sort.year },
    { value: 'created_at', label: t.search.sort.createdDate }
  ];

  const toggleSortOrder = () => {
    onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <Label htmlFor={sortId} className="text-sm font-medium text-gray-700">{t.search.sort.sortBy}</Label>
      <Select value={sortBy} onValueChange={(value) => onSortChange(value, sortOrder)}>
        <SelectTrigger id={sortId} className="h-11 w-44 border-gray-300 bg-white text-gray-900 focus:ring-purple-600">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem key={option.value} value={option.value} className="min-h-11">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <Button
        type="button"
        variant="outline"
        onClick={toggleSortOrder}
        aria-label={`${t.search.sort.order}: ${sortOrder === 'asc' ? t.search.sort.ascending : t.search.sort.descending}`}
        className="min-h-11 border-gray-300 bg-white text-gray-900 focus-visible:ring-purple-600"
      >
        {sortOrder === 'asc' ? (
          <>
            <ArrowUp className="h-4 w-4 mr-1" aria-hidden="true" />
            {t.search.sort.ascending}
          </>
        ) : (
          <>
            <ArrowDown className="h-4 w-4 mr-1" aria-hidden="true" />
            {t.search.sort.descending}
          </>
        )}
      </Button>
    </div>
  );
};

export default SortControls;
