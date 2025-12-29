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
import {
  createArticleFormSchema,
  TCreateArticleForm,
} from "../validations/createArticleFormSchema";
import { MarkdownEditor } from "./MarkdownEditor";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCreateArticle } from "@/api/artical/createArticle";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const CreateArticleForm: React.FunctionComponent = () => {
  const router = useRouter();

  const {
    mutate: createArticle,
    isPending,
    isSuccess,
    isError,
    error,
  } = useCreateArticle();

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
    createArticle(formData);
  };

  useEffect(() => {
    if (isSuccess) {
      form.reset();
      router.push("/");
      toast.success("Article created successfully!");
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
        Create a new article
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
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Spinner /> Loading...
                </>
              ) : (
                "Create an article"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
};

export default CreateArticleForm;
