import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CircleUserRound,
  Replace,
  Trash2,
  Upload,
  UserIcon,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  editProfileFormSchema,
  TEditProfileSchema,
} from "../validations/editProfileFormSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/state/authStore";
import { urlToFile } from "@/utils/urlToFile";
import { useUpdateUser } from "@/services/api/user/updateUser";
import { toast } from "sonner";

type InitialFile = File & { _isInitial?: boolean };

const EditProfileForm: React.FunctionComponent = () => {
  const [preview, setPreview] = useState<string>("");

  const avatarRef = useRef<HTMLInputElement | null>(null);

  const { user } = useAuthStore();

  console.log(user);

  const {
    mutate: updateUser,
    isPending,
    isSuccess,
    isError,
    error,
  } = useUpdateUser();

  const submit = (formData: TEditProfileSchema) => {
    updateUser(formData);
  };

  const form = useForm<TEditProfileSchema>({
    resolver: zodResolver(editProfileFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      avatar: null,
    },
  });

  const avatar = useWatch({
    control: form.control,
    name: "avatar",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    form.setValue("avatar", file, {
      shouldDirty: true,
      shouldTouch: true,
    });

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

    form.setValue("avatar", null, { shouldDirty: true });

    if (avatarRef.current) {
      avatarRef.current.value = "";
    }
  };

  useEffect(() => {
    if (!user) return;
    let isMounted = true;

    const initForm = async () => {
      let downloadedImage: InitialFile | null = null;

      if (user.avatarUrl?.trim()) {
        try {
          const file = (await urlToFile(user.avatarUrl)) as InitialFile;

          if (file && isMounted) {
            file._isInitial = true;
            downloadedImage = file;

            setPreview(URL.createObjectURL(downloadedImage));
          }
        } catch (e) {
          console.error("Failed to load avatar", e);
        }
      }

      if (isMounted) {
        form.reset({
          fullName: user.fullName ?? "",
          email: user.email ?? "",
          avatar: downloadedImage,
        });
      }
    };

    initForm();
    return () => {
      isMounted = false;
    };
  }, [user, form]);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  useEffect(() => {
    if (isError && error) {
      toast.error(error.message);
    }
  }, [isError, error]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Profile successfully updated!");
    }
  }, [isSuccess]);

  return (
    <Form {...form}>
      <form
        className="space-y-8 items-start"
        onSubmit={form.handleSubmit(submit)}
      >
        <h3 className="flex items-center text-left gap-2 text-(--color-text-primary) mb-4">
          <CircleUserRound className="w-5 h-5 text-(--color-text-primary)" />
          Avatar
        </h3>
        <div className="flex flex-col  items-center gap-4 pb-6 border-b border-(--color-border)">
          <div className="w-full max-w-md">
            <FormField
              control={form.control}
              name="avatar"
              render={() => (
                <FormItem>
                  <FormLabel className="block w-full text-center">
                    Your avatar
                  </FormLabel>
                  <FormControl>
                    <div className="flex justify-center">
                      <Input
                        accept="image/*"
                        ref={avatarRef}
                        onChange={handleFileChange}
                        type="file"
                        className=" hidden"
                      />
                      {!avatar ? (
                        <button
                          type="button"
                          onClick={() => avatarRef.current?.click()}
                          className={`w-35 h-35 border-2 border-dashed rounded-full p-8 text-center cursor-pointer transition-all ${
                            avatar
                              ? "border-(--color-primary) bg-indigo-50"
                              : error
                                ? "border-red-500 bg-red-50"
                                : "border-(--color-border) hover:border-(--color-primary) hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex flex-col items-center gap-3">
                            <div
                              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                                avatar ? "bg-indigo-100" : "bg-gray-100"
                              }`}
                            >
                              <Upload />
                            </div>
                          </div>
                        </button>
                      ) : (
                        <div className="relative w-35 h-35 group rounded-full overflow-hidden border-2 border-(--color-border)">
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
                                onClick={() => avatarRef.current?.click()}
                              >
                                <Replace />
                              </Button>
                              <Button
                                variant="secondary"
                                size="sm"
                                className="shadow-lg bg-red-500 text-white hover:bg-red-600"
                                type="button"
                                onClick={handleClearImage}
                              >
                                <Trash2 />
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
          </div>
        </div>

        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-(--color-text-primary) mb-4">
            <UserIcon className="w-5 h-5 text-(--color-text-primary)" />
            Personal information
          </h3>
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input type="text" {...field} placeholder="John Doe" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    placeholder="johndo@gmail.com"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            disabled={!form.formState.isDirty || isPending}
            className="flex items-center gap-2"
          >
            {isPending && <Spinner />}
            Save changes
          </Button>
        </div>

        {/* Account Info */}
        <div className="pt-6 border-t border-(--color-border)">
          <p className="text-sm text-(--color-text-secondary)">
            {/* Дата реєстрації:{" "} */}
            {/* {new Date(user.createdAt).toLocaleDateString("uk-UA", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })} */}
          </p>
        </div>
      </form>
    </Form>
  );
};

export default EditProfileForm;
