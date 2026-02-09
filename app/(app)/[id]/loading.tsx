import { Skeleton } from "@/components/ui/skeleton";

export default function ArticleLoading() {
  return (
    <div className=" max-w-200 mx-auto mb-8">
      <div className="flex gap-3 items-center my-4">
        <Skeleton className="w-10 h-4 rounded-sm" />
        <Skeleton className="w-2 h-3 rounded-sm" />
        <Skeleton className="w-120 h-4 rounded-sm" />
      </div>
      <Skeleton className="w-full h-300 rounded-xl" />
    </div>
  );
}
