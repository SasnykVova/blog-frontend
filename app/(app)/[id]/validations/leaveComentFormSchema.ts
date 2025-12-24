import z from "zod";

export const leaveComentFormSchema = z.object({
  text: z.string().min(1),
});

export type TLeaveComentFormSchema = z.infer<typeof leaveComentFormSchema>;
