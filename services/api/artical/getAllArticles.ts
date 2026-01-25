import { IArticle } from "@/app/(app)/types/article.interface";
import { axiosInstance } from "@/lib/axios/axiosInstance";
import { TArticleSort } from "@/state/articleSortFilterStore";
import { IApiError } from "@/types/interfaces/general/api";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface IGetAllArticlesRes {
  items: IArticle[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

export const getAllArticles = async (
  sort?: TArticleSort,
  limit?: number,
  page?: number,
): Promise<IGetAllArticlesRes> => {
  try {
    const response = await axiosInstance.get(
      `/posts?sort=${sort}&limit=${limit}&page=${page}`,
    );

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

export const useGetAllArticles = (
  sort?: TArticleSort,
  limit?: number,
  page?: number,
) => {
  return useQuery({
    queryKey: ["getAllArticles", sort, limit, page],
    queryFn: () => getAllArticles(sort, limit, page),
  });
};
