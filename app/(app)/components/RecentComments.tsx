"use client";

import { useGetRecentComments } from "@/services/api/comments/getRecentComments";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SecondarySpinner } from "@/components/ui/spinner";
import { Typography } from "@/components/ui/Typography";
import { formatDate } from "@/utils/formatDate";
import { getInitials } from "@/utils/getInitials";
import { AlertCircleIcon } from "lucide-react";
import React from "react";

const RecentComments: React.FunctionComponent = () => {
  const {
    data: recentComments,
    isLoading,
    isError,
    error,
  } = useGetRecentComments();

  const contentSwitcher = () => {
    if (isLoading) {
      return (
        <div className="h-50">
          <div className=" flex justify-center items-center h-full">
            <SecondarySpinner className=" size-6" />
          </div>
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
    if (!isLoading && recentComments && recentComments.length === 0) {
      return <div>No comments...</div>;
    }

    return (
      <div>
        {recentComments &&
          recentComments.map(({ _id, authorId, createdAt, content }, i) => (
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
                    <Typography
                      as="span"
                      variant="body"
                      className=" font-medium"
                    >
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
              {recentComments.length - 1 !== i && (
                <Separator className="my-2" />
              )}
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
