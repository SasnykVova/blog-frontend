"use client";

import React from "react";
import ArticalBreadcrumbs from "./ArticalBreadcrumbs";
import ArticalContent from "./ArticalContent";
import ArticalComments from "./ArticalComments";
import { useParams } from "next/navigation";
import { useGetOne } from "@/services/api/artical/getOne";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import ArticleLoading from "../loading";

const Artical: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();

  const { data: article, isLoading, isError } = useGetOne(id);

  if (isLoading) {
    return (
      <div className=" max-w-200 mx-auto mb-8">
        <ArticleLoading />
      </div>
    );
  }

  if (isError || !article) {
    return (
      <Alert variant="destructive" className="p-5.5">
        <AlertCircleIcon />
        <AlertTitle>No article was found with the given ID.</AlertTitle>
      </Alert>
    );
  }

  return (
    <div className=" max-w-200 mx-auto mb-8">
      <ArticalBreadcrumbs article={article} />
      <ArticalContent article={article} />
      <ArticalComments article={article} />
    </div>
  );
};

export default Artical;
