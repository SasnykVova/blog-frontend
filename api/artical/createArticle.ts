import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface ICreateArticleRequestData {
  title: string;
  text: string;
  tags: string;
}

export const createArticle = async (formData: ICreateArticleRequestData) => {
  try {
    const requestData = {
      title: formData.title,
      text: formData.text,
      tags: formData.tags.split(","),
    };

    const response = await axiosInstance.post("/posts", requestData);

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

    throw new Error("Create article failed");
  }
};

export const useCreateArticle = () => {
  return useMutation({
    mutationKey: ["createArticle"],
    mutationFn: (formData: ICreateArticleRequestData) =>
      createArticle(formData),
  });
};
