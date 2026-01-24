"use client";

import React from "react";
import ArticalBreadcrumbs from "./ArticalBreadcrumbs";
import ArticalContent from "./ArticalContent";
import ArticalComments from "./ArticalComments";
import { useParams } from "next/navigation";
import { useGetOne } from "@/services/api/artical/getOne";
import { SecondarySpinner } from "@/components/ui/spinner";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";

const Artical: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();

  const { data: article, isLoading, isError, error } = useGetOne(id);

  if (isLoading) {
    return (
      <div className=" flex justify-center items-center pt-80">
        <SecondarySpinner className=" size-8" />
      </div>
    );
  }

  if (isError || !article) {
    return (
      <Alert variant="destructive" className="p-5.5 pt-10">
        <AlertCircleIcon />
        <AlertTitle>{error?.message}</AlertTitle>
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
