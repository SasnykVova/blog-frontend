"use client";

import { useGetRecentComments } from "@/services/api/comments/getRecentComments";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Typography } from "@/components/ui/Typography";
import { formatDate } from "@/utils/formatDate";
import { getInitials } from "@/utils/getInitials";
import { AlertCircleIcon } from "lucide-react";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const RecentComments: React.FunctionComponent = () => {
  const {
    data: recentComments,
    isLoading,
    isError,
    error,
  } = useGetRecentComments();

  const commentsSkeletons = new Array(4).fill(null).map((_, i) => (
    <React.Fragment key={i}>
      <div className="flex gap-2">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex gap-2 items-center">
            <Skeleton className="w-25 h-5 rounded-sm" />
            <Skeleton className="w-1 h-1 rounded-full" />
            <Skeleton className="w-20 h-5 rounded-sm" />
          </div>
          <Skeleton className="w-full h-5 rounded-sm" />
        </div>
      </div>
      <Separator className="last:hidden" />
    </React.Fragment>
  ));

  const contentSwitcher = () => {
    if (isLoading) {
      return <div className="flex flex-col gap-4">{commentsSkeletons}</div>;
    }
    if (isError) {
      return (
        <Alert variant="destructive" className="p-5.5">
          <AlertCircleIcon />
          <AlertTitle>{error.message}</AlertTitle>
        </Alert>
      );
    }
    if (!Array.isArray(recentComments) || recentComments.length === 0) {
      return <div>No comments...</div>;
    }

    return (
      <div>
        {recentComments.map(({ _id, authorId, createdAt, content }, i) => (
          <React.Fragment key={_id}>
            <div key={_id} className=" flex gap-2">
              <Avatar>
                <AvatarImage
                  src={authorId.avatarUrl}
                  alt={authorId.avatarUrl || "User"}
                />
                <AvatarFallback>
                  {getInitials(authorId.fullName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center mb-2">
                  <Typography as="span" variant="body" className=" font-medium">
                    {authorId.fullName}
                  </Typography>
                  <span className="w-1 h-1 rounded-full bg-gray-300 mx-2" />
                  <Typography
                    as="span"
                    variant="body-sm"
                    className=" text-ring"
                  >
                    {formatDate(createdAt)}
                  </Typography>
                </div>
                <Typography variant="body">{content}</Typography>
              </div>
            </div>
            {recentComments.length - 1 !== i && <Separator className="my-2" />}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <Card className=" p-5 mb-8">
      <Typography as="h2" variant="h3" className="mb-5">
        Recent comments
      </Typography>
      {contentSwitcher()}
    </Card>
  );
};

export default RecentComments;
