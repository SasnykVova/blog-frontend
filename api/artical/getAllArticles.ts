import { IArticle } from "@/app/(app)/types/article.interface";
import { axiosInstance } from "@/lib/axios/axiosInstance";
import { TArticleSort } from "@/state/articleSortFilterStore";
import { IApiError } from "@/types/interfaces/general/api";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

export const getAllArticles = async (
  sort?: TArticleSort
): Promise<IArticle[]> => {
  try {
    const response = await axiosInstance.get(`/posts?sort=${sort}`);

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

    throw new Error("Get all articles failed");
  }
};

export const useGetAllArticles = (sort?: TArticleSort) => {
  return useQuery({
    queryKey: ["getAllArticles", sort],
    queryFn: () => getAllArticles(sort),
  });
};
