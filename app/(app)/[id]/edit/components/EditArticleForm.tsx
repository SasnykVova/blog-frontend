"use client";

import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/Typography";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MarkdownEditor } from "@/app/(app)/create-article/components/MarkdownEditor";
import {
  createArticleFormSchema,
  TCreateArticleForm,
} from "@/app/(app)/create-article/validations/createArticleFormSchema";
import { useUpadetArticle } from "@/api/artical/updateArticle";
import { IArticle } from "@/app/(app)/types/article.interface";

interface IEditArticleFormProps {
  article: IArticle;
}

const EditArticleForm: React.FunctionComponent<IEditArticleFormProps> = ({
  article,
}) => {
  const router = useRouter();

  const {
    mutate: updateArticle,
    isPending,
    isSuccess,
    isError,
    error,
  } = useUpadetArticle();

  const form = useForm<TCreateArticleForm>({
    resolver: zodResolver(createArticleFormSchema),
    defaultValues: {
      title: "",
      text: "",
      tags: "",
      imageUrl: "",
    },
  });

  const onSubmit = (formData: TCreateArticleForm) => {
    updateArticle(formData);
  };

  useEffect(() => {
    if (article) {
      form.reset({
        title: article.title,
        text: article.text,
        tags: article.tags.join(","),
        imageUrl: article.imageUrl,
      });
    }
  }, [article, form]);

  useEffect(() => {
    if (isSuccess) {
      form.reset();
      router.push("/");
      toast.success("Article updated successfully!");
    }
  }, [router, isSuccess, form]);

  useEffect(() => {
    if (isError && error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  return (
    <Card className="p-4 lg:p-8">
      <Typography as="h1" variant="h2" className="mb-5">
        Edit Article
      </Typography>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Article title</FormLabel>
                <FormControl>
                  <Input type="text" {...field} placeholder="Enter a title" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Article content (Markdown)</FormLabel>
                <FormControl>
                  <MarkdownEditor
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags (via comma)</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    placeholder="React, TypeScript, Next"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="imageUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Artical image</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    placeholder="https://example.com/image.jpg"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex gap-4 mt-5">
            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => form.reset()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending || !form.formState.isDirty}
            >
              {isPending ? (
                <>
                  <Spinner /> Loading...
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
};

export default EditArticleForm;
