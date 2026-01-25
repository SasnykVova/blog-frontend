"use client";

import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/Typography";
import React from "react";
import PopularSingleTag from "./PopularSingleTag";
import { useGetPopularTags } from "@/services/api/artical/getPopularTags";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const PopularTagsSection: React.FunctionComponent = () => {
  const tagsSkeletonData = [
    { width: "92" },
    { width: "110" },
    { width: "126" },
    { width: "85" },
  ];

  const SKELETON_COUNT = 7;

  const { data: tags, isLoading, isError, error } = useGetPopularTags();

  console.log(tags);

  const renderContent = () => {
    if (isError) {
      return (
        <Alert variant="destructive" className="p-5.5">
          <AlertCircleIcon />
          <AlertTitle>{error.message}</AlertTitle>
        </Alert>
      );
    }

    if (!isLoading && (!tags || tags?.length === 0)) {
      return <div>No articles with any tags</div>;
    }

    return (
      <div className="flex gap-4 flex-wrap">
        {isLoading
          ? Array.from({ length: SKELETON_COUNT }).map((_, i) => {
              const width = tagsSkeletonData[i % tagsSkeletonData.length].width;

              return (
                <Skeleton
                  key={i}
                  className="h-6 rounded-sm"
                  style={{ width: `${width}px` }}
                />
              );
            })
          : tags?.map((tag) => <PopularSingleTag key={tag._id} tag={tag} />)}
      </div>
    );
  };

  return (
    <Card className=" p-5">
      <Typography as="h2" variant="h3" className="mb-5">
        Popular tags
      </Typography>
      {renderContent()}
    </Card>
  );
};

export default PopularTagsSection;
