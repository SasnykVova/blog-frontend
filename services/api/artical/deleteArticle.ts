import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

export const deleteArticle = async (id: string) => {
  try {
    const response = await axiosInstance.delete(`/posts/${id}`);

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

    throw new Error("Delete article failed!");
  }
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["deleteArticle"],
    mutationFn: (id: string) => deleteArticle(id),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["getAllArticles"],
      });
    },
  });
};
