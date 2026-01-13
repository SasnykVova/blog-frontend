import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { uploadArtcileImage } from "../artical/createArticle";
import { useAuthStore } from "@/state/authStore";

interface IUpdateUserRequestData {
  fullName: string;
  email: string;
  avatar: File | null;
}

type TAvatarUrl = string | null;

export const updateUser = async (formData: IUpdateUserRequestData) => {
  try {
    let avatarUrl: TAvatarUrl = null;

    if (formData.avatar) {
      avatarUrl = await uploadArtcileImage(formData.avatar);
    }

    const requestData = {
      fullName: formData.fullName,
      email: formData.email,
      avatarUrl,
    };

    const response = await axiosInstance.put("/me", requestData);

    const data = response.data;

    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<IApiError>;

      if (axiosError.response) {
        throw new Error(axiosError.response.data.message);
      }

      throw new Error("No response from server");
    }

    throw new Error("Update user failed!");
  }
};

export const useUpdateUser = () => {
  return useMutation({
    mutationKey: ["updateUser"],
    mutationFn: (formData: IUpdateUserRequestData) => updateUser(formData),
    onSuccess(updatedFields) {
      const store = useAuthStore.getState();

      if (!store.user) return;

      store.setUser({
        ...store.user,
        ...updatedFields,
      });
    },
  });
};
