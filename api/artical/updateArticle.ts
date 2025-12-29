import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface IUpdateArticleRequestData {
  title: string;
  text: string;
  tags: string;
}

export const updateArticle = async (formData: IUpdateArticleRequestData) => {
  try {
    const requestData = {
      title: formData.title,
      text: formData.text,
      tags: formData.tags.split(","),
    };

    const response = await axiosInstance.patch("/posts", requestData);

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

    throw new Error("Update article failed!");
  }
};

export const useUpadetArticle = () => {
  return useMutation({
    mutationKey: ["updateArticle"],
    mutationFn: (formData: IUpdateArticleRequestData) =>
      updateArticle(formData),
  });
};
