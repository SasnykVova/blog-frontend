import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Typography } from "@/components/ui/Typography";
import { MessageSquareText } from "lucide-react";
import Link from "next/link";
import LeaveComentForm from "./LeaveComentForm";
import { IArticle } from "../../types/article.interface";

interface IArticalCommentsProps {
  article: IArticle;
}

const ArticalComments: React.FunctionComponent<IArticalCommentsProps> = ({
  article,
}) => {
  const isAuth = true;

  return (
    <Card className="p-4 lg:p-8">
      <Typography as="h3" variant="h3" className="mb-5">
        Comments (0)
      </Typography>
      <div className="mb-5">
        {!isAuth ? (
          <div className="p-4 rounded-md bg-background">
            <Typography
              variant="body"
              className="text-muted-foreground font-medium"
            >
              Please log in or register to leave comments.
            </Typography>
          </div>
        ) : (
          <LeaveComentForm />
        )}
      </div>
      <div className="p-4">
        {article.comments && article.comments.length === 0 && (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MessageSquareText />
              </EmptyMedia>
              <EmptyTitle>No Comments Yet</EmptyTitle>
              <EmptyDescription>
                There are no comments yet. Be the first!
              </EmptyDescription>
            </EmptyHeader>
            {!isAuth && (
              <EmptyContent>
                <Link href="/login">
                  <Button>Log In</Button>
                </Link>
              </EmptyContent>
            )}
          </Empty>
        )}
      </div>
    </Card>
  );
};

export default ArticalComments;
