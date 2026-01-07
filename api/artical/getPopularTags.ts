import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { IPopularTag } from "@/types/interfaces/general/popularTag.interface";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

export const getPopularTags = async (): Promise<IPopularTag[]> => {
  try {
    const response = await axiosInstance.get("/tags");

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

    throw new Error("Get popular tags failed!");
  }
};

export const useGetPopularTags = () => {
  return useQuery({
    queryKey: ["getPopularTags"],
    queryFn: getPopularTags,
  });
};
