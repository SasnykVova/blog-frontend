import { Card } from "@/components/ui/card";
import Image from "next/image";
import React from "react";
import { IPopularTag } from "./PopularTagsSection";
import { Typography } from "@/components/ui/Typography";
import { Separator } from "@/components/ui/separator";
import { Eye, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/utils/getInitials";

interface IAuthor {
  fullName: string;
}

interface IArtical {
  _id: string;
  title: string;
  viewQuantity: number;
  comments: number;
  author: IAuthor;
  date: string;
  imageUrl: string;
  tags: IPopularTag[];
}

const ArticalsSection: React.FunctionComponent = () => {
  const articalsMocked: IArtical[] = [
    {
      _id: "12",
      title: "Some title",
      viewQuantity: 10,
      comments: 12,
      author: { fullName: "John Doe" },
      date: "12 December 2025",
      imageUrl: "",
      tags: [
        { label: "React", _id: "react", articleQuantity: 25 },
        { label: "Next.js", _id: "nextjs", articleQuantity: 18 },
      ],
    },
  ];

  const fallbackImage = "/images/fallback-img.png";

  return (
    <div className=" grid grid-cols-4">
      {articalsMocked.map(
        ({
          _id,
          title,
          viewQuantity,
          comments,
          author,
          date,
          imageUrl,
          tags,
        }) => (
          <Card key={_id}>
            <div className=" relative w-full aspect-video">
              <Image
                src={imageUrl || fallbackImage}
                fill
                alt="Articals image"
                className="overflow-hidden"
              />
            </div>
            <div className=" p-4">
              <div className=" flex gap-1 mb-4">
                {tags.map((tag) => (
                  <div key={tag._id} className="px-2 rounded-sm bg-(--tag)">
                    # {tag.label}
                  </div>
                ))}
              </div>
              <Typography variant="subtitle">{title}</Typography>
              <Separator className="my-4" />
              <div className="flex gap-2">
                <div className=" flex gap-2">
                  <Avatar>
                    <AvatarImage
                      src={author.fullName}
                      alt={author?.fullName || "User"}
                    />
                    <AvatarFallback>
                      {getInitials(author.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Typography variant="subtitle">
                      {author.fullName}
                    </Typography>
                    <Typography variant="caption">{date}</Typography>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    <span className="text-xs">{viewQuantity}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs">{comments}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )
      )}
    </div>
  );
};

export default ArticalsSection;
