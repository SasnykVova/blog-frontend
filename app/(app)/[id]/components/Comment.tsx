import { useCreateComment } from "@/api/comments/createComment";
import { ICommentWithReplies } from "@/api/comments/getCommetsByPostId";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/utils/formatDate";
import { getInitials } from "@/utils/getInitials";
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  leaveComentFormSchema,
  TLeaveComentFormSchema,
} from "../validations/leaveComentFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

interface ICommentProps {
  comment: ICommentWithReplies;
}

const Comment: React.FunctionComponent<ICommentProps> = ({ comment }) => {
  const [isReply, _setIsReply] = useState<boolean>(false);
  const [showReplyForm, setShowReplyForm] = useState<boolean>(false);
  const [showReplies, setShowReplies] = useState(false);
  const [replyCommentId, setReplyCommentId] = useState<string>("");

  const { id } = useParams<{ id: string }>();

  const {
    mutate: createComment,
    isPending,
    isError,
    error,
  } = useCreateComment();

  const form = useForm<TLeaveComentFormSchema>({
    resolver: zodResolver(leaveComentFormSchema),
    defaultValues: {
      text: "",
    },
  });

  const onSubmit = async (formData: TLeaveComentFormSchema) => {
    const newComment = {
      postId: id,
      parentId: replyCommentId,
      content: formData.text,
    };
    await createComment(newComment);

    form.reset();
    setReplyCommentId("");
    setShowReplyForm((prev) => !prev);
    setShowReplies(true);
  };

  useEffect(() => {
    if (isError && error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  return (
    <div className={`${!isReply ? "mb-6" : ""}`}>
      <div className="flex gap-4">
        {/* Avatar with tree line for replies */}
        <div className="shrink-0 relative">
          <Avatar>
            <AvatarImage
              src={comment.authorId.fullName}
              alt={comment.authorId.fullName || "User"}
            />
            <AvatarFallback>
              {getInitials(comment.authorId.fullName)}
            </AvatarFallback>
          </Avatar>
          {/* Vertical line for replies */}
          {/* {!isReply && comment.replies.length > 0 && showReplies && (
            <div className="absolute left-1/2 top-12 bottom-0 w-0.5 bg-indigo-200 -translate-x-1/2" />
          )} */}
        </div>

        {/* Comment content */}
        <div className="flex-1">
          {/* Author and date */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-(--color-text-primary)">
              {comment.authorId.fullName}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span className="text-xs text-(--color-text-secondary)">
              {formatDate(comment.createdAt)}
            </span>
          </div>

          {/* Comment text */}
          <p className="text-(--color-text-primary) mb-3 leading-relaxed">
            {comment.content}
          </p>

          {/* Action buttons - only for parent comments */}
          {!isReply && (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowReplyForm(!showReplyForm);
                  setReplyCommentId(comment._id);
                }}
                className="text-(--color-text-primary) hover:bg-indigo-50 -ml-2"
              >
                <MessageCircle className="w-4 h-4 mr-1.5" />
                Reply
              </Button>

              {/* Show/Hide replies button */}
              {comment.replies.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReplies(!showReplies)}
                  className="text-(--color-text-secondary) hover:bg-gray-100 -ml-2"
                >
                  {showReplies ? (
                    <>
                      <ChevronUp className="w-4 h-4 mr-1.5" />
                      Hide answers
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 mr-1.5" />
                      {comment.replies.length}{" "}
                      {comment.replies.length === 1
                        ? "відповідь"
                        : comment.replies.length < 5
                        ? "відповіді"
                        : "відповідей"}
                    </>
                  )}
                </Button>
              )}
            </div>
          )}

          {/* Reply form */}
          {showReplyForm && (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-4 mb-4 p-4 bg-indigo-50 rounded-lg border border-indigo-200"
              >
                <FormField
                  control={form.control}
                  name="text"
                  render={({ field }) => (
                    <FormItem className="relative">
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Write your opinion about this article..."
                          className="mb-3 bg-white"
                        />
                      </FormControl>
                      <div className="flex gap-2">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={!form.formState.isValid || isPending}
                        >
                          {isPending ? <Spinner /> : "Answer"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          disabled={isPending}
                          onClick={() => {
                            form.reset();
                            setShowReplyForm(false);
                            setReplyCommentId("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          )}
        </div>
      </div>

      {/* Replies with tree visualization */}
      {comment.replies.length > 0 && showReplies && (
        <div className="ml-14 mt-4">
          {comment.replies.map((reply, i) => (
            <div key={reply._id} className="flex gap-4 ml-6 relative py-4">
              <div
                className={`absolute -left-5 top-0 w-0.5 ${
                  comment.replies.length - 1 !== i ? "h-full" : "h-full"
                } bg-indigo-200 -translate-x-1/2`}
              />
              {/* Horizontal connecting line */}

              <div className="absolute -left-6 top-[40%] w-6 h-0.5 bg-indigo-200" />

              {/* Circle connector */}
              <div className="absolute -left-6 top-[40%] w-2 h-2 rounded-full bg-indigo-300 -translate-y-1/2" />

              {/* Reply avatar */}
              <div className="shrink-0">
                <Avatar>
                  <AvatarImage
                    src={comment.authorId.fullName}
                    alt={comment.authorId.fullName || "User"}
                  />
                  <AvatarFallback>
                    {getInitials(comment.authorId.fullName)}
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Reply content */}
              <div className="flex-1">
                {/* Author and date */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-(--color-text-primary)]">
                    {reply.authorId.fullName}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span className="text-xs text-(--color-text-secondary)">
                    {formatDate(reply.createdAt)}
                  </span>
                </div>

                {/* Reply text */}
                <p className="text-(--color-text-primary) leading-relaxed">
                  {reply.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Comment;
