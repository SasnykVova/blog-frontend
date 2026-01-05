import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface ICreateCommentReqBody {
  postId: string;
  parentId: string | null;
  content: string;
}

export const createComment = async (body: ICreateCommentReqBody) => {
  try {
    const { postId, ...reqBody } = body;
    const response = await axiosInstance.post(`/${postId}/comments`, reqBody);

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

export const useCreateComment = () => {
  const queryclient = useQueryClient();
  return useMutation({
    mutationKey: ["createComment"],
    mutationFn: (body: ICreateCommentReqBody) => createComment(body),
    onSuccess: () => {
      queryclient.invalidateQueries({
        queryKey: ["getCommetsByPostId"],
      });
    },
  });
};
