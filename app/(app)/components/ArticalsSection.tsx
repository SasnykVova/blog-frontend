"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Typography } from "@/components/ui/Typography";
import { Separator } from "@/components/ui/separator";
import {
  AlertCircleIcon,
  Eye,
  MessageCircle,
  Pencil,
  Trash2,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/utils/getInitials";

import { SecondarySpinner } from "@/components/ui/spinner";
import { formatDate } from "@/utils/formatDate";
import { toast } from "sonner";
import { Alert, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/state/authStore";
import ConfirmDeleteArticleDialog from "./ConfirmDeleteArticleDialog";
import { useGetAllArticles } from "@/api/artical/getAllArticles";
import { useArticleSortFilterStore } from "@/state/articleSortFilterStore";

const ArticalsSection: React.FunctionComponent = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string>("");

  const { sort } = useArticleSortFilterStore();
  const { data: articles, isLoading, isError, error } = useGetAllArticles(sort);
  const { user: currentUser } = useAuthStore();

  console.log(articles);

  const onOpenChange = () => {
    setIsOpen((prev) => !prev);
  };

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

  const fallbackImage = "/images/fallback-img.png";

  return (
    <>
      <ConfirmDeleteArticleDialog
        open={isOpen}
        onOpenChange={onOpenChange}
        selectedArticleId={selectedArticleId}
        setSelectedArticleId={setSelectedArticleId}
      />
      <div className=" grid grid-cols-3 gap-10">
        {articles &&
          articles.map(
            ({
              _id,
              title,
              comments,
              user,
              createdAt,
              imageUrl,
              viewsCount,
              tags,
            }) => {
              const isAuthor = currentUser?._id === user._id;
              console.log("image url", imageUrl);

              return (
                <Card
                  key={_id}
                  className="overflow-hidden h-full flex flex-col group relative"
                >
                  {isAuthor && (
                    <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Link href={`/${_id}/edit`}>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="shadow-lg"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>

                      <Button
                        variant="secondary"
                        size="icon"
                        className="shadow-lg hover:bg-red-500 hover:text-white"
                        onClick={() => {
                          onOpenChange();
                          setSelectedArticleId(_id);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                  <Link
                    href={`/${_id}`}
                    className="relative w-full aspect-video overflow-hidden group"
                  >
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        fill
                        alt="Articals image"
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-120"
                        loading="eager"
                      />
                    ) : (
                      <Image
                        src={fallbackImage}
                        fill
                        alt="Articals image"
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-120"
                        loading="eager"
                      />
                    )}
                  </Link>
                  <div className=" p-4">
                    <div className=" flex gap-1 mb-4 flex-wrap">
                      {tags.length > 0 &&
                        tags.map((tag, i) => (
                          <div
                            key={i}
                            className="px-2 rounded-sm bg-(--tag) whitespace-nowrap"
                          >
                            # {tag}
                          </div>
                        ))}
                    </div>
                    <Link href={`/${_id}`}>
                      <Typography
                        variant="subtitle"
                        className=" hover:underline hover:text-blue-700 duration-200"
                      >
                        {title}
                      </Typography>
                    </Link>
                    <Separator className="my-4" />
                    <div className="flex gap-2 justify-between">
                      <div className=" flex gap-2">
                        <Avatar>
                          <AvatarImage
                            src={user.fullName}
                            alt={user?.fullName || "User"}
                          />
                          <AvatarFallback>
                            {getInitials(user.fullName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <Typography variant="subtitle">
                            {user.fullName}
                          </Typography>
                          <Typography variant="caption">
                            {formatDate(createdAt)}
                          </Typography>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <Eye className="w-4 h-4" />
                          <span className="text-xs">{viewsCount}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-xs">{comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            }
          )}
      </div>
    </>
  );
};

export default ArticalsSection;
