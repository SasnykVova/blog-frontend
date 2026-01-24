import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface ICreateArticleRequestData {
  title: string;
  text: string;
  tags: string;
  image: File | null;
}

export const uploadArtcileImage = async (image: File | null) => {
  if (!image) throw new Error("No image provided");

  const formData = new FormData();
  formData.append("image", image);

  try {
    const response = await axiosInstance.post("/uploads", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.url;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<IApiError>;

      if (axiosError.response) {
        throw new Error(axiosError.response.data.message);
      }

      throw new Error("No response from server");
    }

    throw new Error("Upload image failed");
  }
};

export const createArticle = async (formData: ICreateArticleRequestData) => {
  try {
    const imageUrl = await uploadArtcileImage(formData.image);

    const requestData = {
      title: formData.title,
      text: formData.text,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      imageUrl,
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
