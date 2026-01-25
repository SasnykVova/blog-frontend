"use client";

import React, { useCallback, useEffect, useState } from "react";

import { AlertCircleIcon } from "lucide-react";

import { SecondarySpinner } from "@/components/ui/spinner";

import { toast } from "sonner";
import { Alert, AlertTitle } from "@/components/ui/alert";

import ConfirmDeleteArticleDialog from "./ConfirmDeleteArticleDialog";
import { useGetAllArticles } from "@/services/api/artical/getAllArticles";
import { useArticleSortFilterStore } from "@/state/articleSortFilterStore";
import ArticleCard from "./ArticleCard";
import { getPages } from "@/utils/getPages";
import Paginator from "@/components/ui/Paginator";
import { useRouter, useSearchParams } from "next/navigation";

const ArticalsSection: React.FunctionComponent = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string>("");

  const { sort } = useArticleSortFilterStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const page = Number(searchParams.get("page") ?? 1);

  const setPage = useCallback(
    (p: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(p));
      router.push(`?${params.toString()}`, { scroll: false });
    },
    [searchParams, router],
  );

  const { data, isLoading, isError, error } = useGetAllArticles(sort, 12, page);

  console.log(data);

  const onOpenChange = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort]);

  useEffect(() => {
    if (isError && error) {
      toast.error(error?.message);
    }
  }, [isError, error]);

  if (isLoading) {
    return (
      <div className=" flex justify-center items-center h-full">
        <SecondarySpinner className=" size-8" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="destructive" className="p-5.5">
        <AlertCircleIcon />
        <AlertTitle>{error.message}</AlertTitle>
      </Alert>
    );
  }

  if (!data || data.items.length === 0) {
    return <div>No articles data</div>;
  }

  const { items: articles, totalPages } = data;

  const visiblePages = getPages(page, totalPages);

  return (
    <>
      <ConfirmDeleteArticleDialog
        open={isOpen}
        onOpenChange={onOpenChange}
        selectedArticleId={selectedArticleId}
        setSelectedArticleId={setSelectedArticleId}
      />
      <div className=" grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {articles &&
          articles.map((article) => (
            <ArticleCard
              key={article._id}
              article={article}
              onOpenChange={onOpenChange}
              setSelectedArticleId={setSelectedArticleId}
            />
          ))}
      </div>
      <Paginator
        isLoading={isLoading}
        visiblePages={visiblePages}
        totalPages={totalPages}
        page={page}
        setPage={setPage}
      />
    </>
  );
};

export default ArticalsSection;
