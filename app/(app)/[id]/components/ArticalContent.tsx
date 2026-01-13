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
import { IArticle } from "../../types/article.interface";
import { formatDate } from "@/utils/formatDate";

interface IArticalContentProps {
  article: IArticle;
}

const ArticalContent: React.FunctionComponent<IArticalContentProps> = ({
  article,
}) => {
  const fallback = "/images/fallback-img.png";

  return (
    <Card className="mb-8 rounded-xl overflow-hidden">
      <div className=" relative w-full aspect-video overflow-hidden group">
        {article.imageUrl ? (
          <Image
            src={article.imageUrl}
            fill
            alt="Artical thumbnail"
            className=" object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        ) : (
          <Image
            src={fallback}
            fill
            alt="Artical thumbnail"
            className=" object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        )}
      </div>
      <div className="p-4 lg:p-8">
        <div className="flex gap-4 mb-5">
          {article.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <Typography as="h1" variant="h1" className="mb-5">
          {article.title}
        </Typography>
        <div className="flex gap-2 justify-between items-center">
          <div className=" flex gap-2">
            <Avatar>
              <AvatarImage
                src={article.user.avatarUrl}
                alt={article.user.fullName || "User"}
              />
              <AvatarFallback>
                {getInitials(article.user.fullName || "User")}
              </AvatarFallback>
            </Avatar>
            <div>
              <Typography variant="subtitle">
                {article.user.fullName}
              </Typography>
              <Typography variant="caption">
                {formatDate(article.createdAt)}
              </Typography>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span className="text-xs">{article.viewsCount}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">
                {!article?.comments ? 0 : article?.comments?.length}
              </span>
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
            {article.text}
          </ReactMarkdown>
        </article>
      </div>
    </Card>
  );
};

export default ArticalContent;
