"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  TArticleSort,
  useArticleSortFilterStore,
} from "@/state/articleSortFilterStore";

interface ITabsData {
  value: TArticleSort;
  label: string;
}

const ArticalSwitcherSection: React.FC = () => {
  const { sort, setSort } = useArticleSortFilterStore();

  const tabsData: ITabsData[] = [
    { value: "new", label: "New articles" },
    { value: "popular", label: "Popular articles" },
  ];

  return (
    <div className="border-b border-gray-200 mb-5">
      <div className="flex gap-4">
        {tabsData.map(({ value, label }) => {
          const isActive = sort === value;

          return (
            <Button
              key={value}
              variant="ghost"
              onClick={() => setSort(value)}
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-colors",
                isActive ? "text-primary" : "text-gray-500 hover:text-gray-700"
              )}
            >
              {label}
              {isActive && (
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default ArticalSwitcherSection;
