"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  leaveComentFormSchema,
  TLeaveComentFormSchema,
} from "../validations/leaveComentFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";
import { useCreateComment } from "@/services/api/comments/createComment";
import { useParams } from "next/navigation";
import { toast } from "sonner";

const LeaveComentForm: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();

  const {
    mutate: createComment,
    isPending,
    isSuccess,
    isError,
    error,
  } = useCreateComment();

  const form = useForm<TLeaveComentFormSchema>({
    resolver: zodResolver(leaveComentFormSchema),
    defaultValues: {
      text: "",
    },
  });

  const onSubmit = (formData: TLeaveComentFormSchema) => {
    const newComment = {
      postId: id,
      parentId: null,
      content: formData.text,
    };
    createComment(newComment);
  };

  useEffect(() => {
    if (isSuccess) {
      form.reset();
    }
  }, [isSuccess, form]);

  useEffect(() => {
    if (isError && error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem className="relative">
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Write your opinion about this article..."
                  className="min-h-30"
                />
              </FormControl>
              <Button
                size="icon"
                className=" absolute right-2 bottom-2 rounded-2xl"
                disabled={!form.formState.isValid || isPending}
              >
                {isPending ? <Spinner /> : <Send />}
              </Button>

              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};

export default LeaveComentForm;
