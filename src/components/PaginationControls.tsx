import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaginationInfo } from "@/types/h1b";
import { useTranslation } from "@/contexts/TranslationContext";
import { formatMessage } from "@/lib/h1bFilters";

interface PaginationControlsProps {
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const PaginationControls = ({ pagination, onPageChange, onPageSizeChange }: PaginationControlsProps) => {
  const { t } = useTranslation();
  const p = t.search.pagination;
  const pageSizeId = useId();
  const { currentPage, pageSize, totalCount, totalPages } = pagination;

  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="mt-6 flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-sm text-gray-700">
          {formatMessage(p.showing, {
            start: startItem.toLocaleString(),
            end: endItem.toLocaleString(),
            total: totalCount.toLocaleString(),
          })}
        </span>
        <div className="flex items-center gap-2">
          <Label htmlFor={pageSizeId} className="text-sm font-normal text-gray-700">{p.perPage}</Label>
          <Select value={pageSize.toString()} onValueChange={(value) => onPageSizeChange(parseInt(value))}>
            <SelectTrigger id={pageSizeId} className="h-11 w-24 border-gray-300 text-gray-900 focus:ring-purple-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["10", "20", "50", "100"].map((size) => (
                <SelectItem key={size} value={size} className="min-h-11">{size}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <nav aria-label={p.navLabel} className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="min-h-11 border-gray-300 text-gray-900 focus-visible:ring-purple-600"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          {p.previous}
        </Button>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }
            
            return (
              <Button
                key={pageNum}
                type="button"
                variant={pageNum === currentPage ? "default" : "outline"}
                onClick={() => onPageChange(pageNum)}
                aria-label={formatMessage(p.goToPage, { page: pageNum })}
                aria-current={pageNum === currentPage ? "page" : undefined}
                className={
                  pageNum === currentPage
                    ? "min-h-11 min-w-11 bg-purple-700 px-2 text-white hover:bg-purple-800 focus-visible:ring-purple-600"
                    : "min-h-11 min-w-11 border-gray-300 px-2 text-gray-900 focus-visible:ring-purple-600"
                }
              >
                {pageNum}
              </Button>
            );
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="min-h-11 border-gray-300 text-gray-900 focus-visible:ring-purple-600"
        >
          {p.next}
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </nav>
    </div>
  );
};

export default PaginationControls;
