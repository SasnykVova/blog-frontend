import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";
import { IGetCommetsByPostIdRequestData } from "./getCommetsByPostId";

export const getRecentComments = async (): Promise<
  IGetCommetsByPostIdRequestData[]
> => {
  try {
    const response = await axiosInstance.get(`/comments`);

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

    throw new Error("Get commets by post id failed");
  }
};

export const useGetRecentComments = () => {
  return useQuery({
    queryKey: ["getRecentComments"],
    queryFn: getRecentComments,
  });
};
