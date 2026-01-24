"use client";

import React, { useEffect } from "react";
import EditArticleBreadcrumbs from "./EditArticleBreadcrumbs";
import EditArticleForm from "./EditArticleForm";
import { useAuthStore } from "@/state/authStore";
import { useParams, useRouter } from "next/navigation";
import { useGetOne } from "@/services/api/artical/getOne";
import { SecondarySpinner } from "@/components/ui/spinner";

const EditArticle: React.FunctionComponent = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const { data: article, isLoading } = useGetOne(id);
  const { user, isHydrated } = useAuthStore();

  const isAuthorized = !!article && !!user && article.user._id === user._id;

  useEffect(() => {
    if (!isLoading && isHydrated && article && !isAuthorized) {
      router.replace("/");
    }
  }, [isLoading, isHydrated, article, isAuthorized, router]);

  if (isLoading || !isHydrated || !isAuthorized) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-61px)]">
        <SecondarySpinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="max-w-200 mx-auto mb-8">
      <EditArticleBreadcrumbs />
      <EditArticleForm article={article} />
    </div>
  );
};

export default EditArticle;
