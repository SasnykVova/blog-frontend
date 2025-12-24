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
import React from "react";
import { useForm } from "react-hook-form";
import {
  leaveComentFormSchema,
  TLeaveComentFormSchema,
} from "../validations/leaveComentFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";

const LeaveComentForm: React.FunctionComponent = () => {
  const isLoading = false;

  const form = useForm<TLeaveComentFormSchema>({
    resolver: zodResolver(leaveComentFormSchema),
    defaultValues: {
      text: "",
    },
  });

  const onSubmit = (formData: TLeaveComentFormSchema) => {
    console.log(formData);
    form.reset();
  };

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
                disabled={!form.formState.isValid || isLoading}
              >
                {isLoading ? <Spinner /> : <Send />}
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
