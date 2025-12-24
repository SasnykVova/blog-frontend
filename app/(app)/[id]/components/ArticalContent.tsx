import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Tag from "@/components/ui/Tag";
import { Typography } from "@/components/ui/Typography";
import { getInitials } from "@/utils/getInitials";
import { Eye, MessageCircle } from "lucide-react";
import Image from "next/image";
import React from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

const ArticalContent: React.FunctionComponent = () => {
  const artical = {
    title: "Next JS is about something feature",
    imageUrl: "",
    tags: ["React", "Next"],
    user: {
      fullName: "John Doe",
      avataUrl: "",
    },
    date: "23 December 2025",
    viewsCount: 11,
    coments: ["12", "12"],
    text: "## Hello\nThis is **markdown**\n ### React\n Some text",
  };

  const fallback = "/images/fallback-img.png";

  return (
    <Card className="mb-8">
      <div className=" relative w-full aspect-video">
        <Image
          src={artical.imageUrl || fallback}
          fill
          alt="Artical thumbnail"
        />
      </div>
      <div className="p-4 lg:p-8">
        <div className="flex gap-4 mb-5">
          {artical.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <Typography as="h1" variant="h1" className="mb-5">
          {artical.title}
        </Typography>
        <div className="flex gap-2 justify-between items-center">
          <div className=" flex gap-2">
            <Avatar>
              <AvatarImage
                src={artical.user.fullName}
                alt={artical.user.fullName || "User"}
              />
              <AvatarFallback>
                {getInitials(artical.user.fullName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <Typography variant="subtitle">
                {artical.user.fullName}
              </Typography>
              <Typography variant="caption">{artical.date}</Typography>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span className="text-xs">{artical.viewsCount}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">{artical.coments.length}</span>
            </div>
          </div>
        </div>
        <Separator className=" my-5" />
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <ReactMarkdown
            skipHtml
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {artical.text}
          </ReactMarkdown>
        </article>
      </div>
    </Card>
  );
};

export default ArticalContent;
