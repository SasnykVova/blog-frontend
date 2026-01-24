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
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import {
  createArticleFormSchema,
  TCreateArticleForm,
} from "../validations/createArticleFormSchema";
import { MarkdownEditor } from "./MarkdownEditor";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCreateArticle } from "@/services/api/artical/createArticle";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Replace, Trash2, Upload } from "lucide-react";
import Image from "next/image";

const CreateArticleForm: React.FunctionComponent = () => {
  const [preview, setPreview] = useState<string>("");

  const router = useRouter();

  const articleImageRef = useRef<HTMLInputElement | null>(null);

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
      image: null,
    },
  });

  const onSubmit = (formData: TCreateArticleForm) => {
    createArticle(formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    form.setValue("image", file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview("");
    }
  };

  const handleClearImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview("");
    }

    form.setValue("image", null);

    if (articleImageRef.current) {
      articleImageRef.current.value = "";
    }
  };

  const articleImage = form.watch("image");

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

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
            name="image"
            render={() => (
              <FormItem>
                <FormLabel>Artical image</FormLabel>
                <FormControl>
                  <div>
                    <Input
                      accept="image/*"
                      ref={articleImageRef}
                      onChange={handleFileChange}
                      type="file"
                      className=" hidden"
                    />
                    {!articleImage ? (
                      <button
                        type="button"
                        onClick={() => articleImageRef.current?.click()}
                        className={`w-full border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                          articleImage
                            ? "border-(--color-primary) bg-indigo-50"
                            : error
                              ? "border-red-500 bg-red-50"
                              : "border-(--color-border) hover:border-(--color-primary) hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center ${
                              articleImage ? "bg-indigo-100" : "bg-gray-100"
                            }`}
                          >
                            <Upload
                              className={`w-8 h-8 ${
                                articleImage
                                  ? "text-(--color-primary)"
                                  : "text-gray-400"
                              }`}
                            />
                          </div>
                          <div>
                            <p className="text-(--color-text-primary) mb-1">
                              <span className="text-(--color-text-primary)">
                                Click to select
                              </span>{" "}
                              or drag and drop the file
                            </p>
                            <p className="text-sm text-(--color-text-secondary)">
                              PNG, JPG, GIF до 5MB
                            </p>
                          </div>
                        </div>
                      </button>
                    ) : (
                      <div className="relative h-48 group rounded-lg overflow-hidden border-2 border-(--color-border)">
                        <Image
                          src={preview}
                          alt="Preview"
                          fill
                          className="w-full h-64"
                        />
                        <div className="absolute inset-0 bg-transparent hover:backdrop-blur-sm transition-all flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-3">
                            <Button
                              variant="secondary"
                              size="sm"
                              className="shadow-lg"
                              type="button"
                              onClick={() => articleImageRef.current?.click()}
                            >
                              <Replace />
                              Replace
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              className="shadow-lg bg-red-500 text-white hover:bg-red-600"
                              type="button"
                              onClick={handleClearImage}
                            >
                              <Trash2 />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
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
