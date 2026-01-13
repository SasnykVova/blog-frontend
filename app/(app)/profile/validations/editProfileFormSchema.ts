import { z } from "zod";

export const editProfileFormSchema = z.object({
  fullName: z
    .string()
    .min(3, "Title is required and must be at least 3 characters!"),
  email: z.email(),
  avatar: z
    .instanceof(File)
    .nullable()
    .refine((file) => file !== null, "Image is required")
    .refine((file) => file === null || file.size > 0, "Image is required")
    .refine(
      (file) =>
        file === null ||
        ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Only JPG, PNG or WEBP images are allowed"
    )
    .refine(
      (file) => file === null || file.size <= 5 * 1024 * 1024,
      "Image must be smaller than 5MB"
    ),
});

export type TEditProfileSchema = z.infer<typeof editProfileFormSchema>;
