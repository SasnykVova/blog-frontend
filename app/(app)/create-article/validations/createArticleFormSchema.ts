import { z } from "zod";

export const createArticleFormSchema = z.object({
  title: z
    .string()
    .min(3, "Title is required and must be at least 3 characters!"),
  text: z
    .string()
    .min(10, "Post text is required and must be at least 10 characters!"),
  tags: z.string().min(1, "At least 1 tag must be specified."),
  imageUrl: z.string().url("Must be a valid URL!").optional().or(z.literal("")),
});

export type TCreateArticleForm = z.infer<typeof createArticleFormSchema>;
