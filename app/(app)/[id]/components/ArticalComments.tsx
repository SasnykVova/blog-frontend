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
import { useGetCommetsByPostId } from "@/services/api/comments/getCommetsByPostId";
import { useParams } from "next/navigation";
import { SecondarySpinner } from "@/components/ui/spinner";
import Comment from "./Comment";
import { Skeleton } from "@/components/ui/skeleton";

interface IArticalCommentsProps {
  article: IArticle;
}

const ArticalComments: React.FunctionComponent<
  IArticalCommentsProps
> = ({}) => {
  const isAuth = true;

  const { id } = useParams<{ id: string }>();

  const { data, isLoading } = useGetCommetsByPostId(id);

  return (
    <Card className="p-4 lg:p-8">
      <Typography as="h3" variant="h3" className="mb-5">
        Comments ({isLoading ? <Skeleton /> : !data ? 0 : data.totalCount})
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
        {isLoading ? (
          <div className=" flex justify-center items-center h-full">
            <SecondarySpinner className=" size-8" />
          </div>
        ) : !data || data?.comments.length > 0 ? (
          data?.comments.map((comment) => (
            <Comment key={comment._id} comment={comment} />
          ))
        ) : (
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
