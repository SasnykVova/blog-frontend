import { axiosInstance } from "@/lib/axios/axiosInstance";
import { IApiError } from "@/types/interfaces/general/api";
import { useQuery } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

export interface IGetCommetsByPostIdRequestData {
  _id: string;
  postId: string;
  authorId: {
    _id: string;
    fullName: string;
    avatarUrl: string;
  };
  parentId: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICommentWithReplies extends IGetCommetsByPostIdRequestData {
  replies: ICommentWithReplies[];
}

export interface ICommentsTreeResponse {
  totalCount: number;
  comments: ICommentWithReplies[];
}

export const getCommetsByPostId = async (
  postId: string
): Promise<ICommentsTreeResponse> => {
  try {
    const response = await axiosInstance.get<IGetCommetsByPostIdRequestData[]>(
      `/${postId}/comments`
    );

    const data = response.data;

    const map: Record<string, ICommentWithReplies> = {};
    const roots: ICommentWithReplies[] = [];

    data.forEach((c) => {
      map[c._id] = { ...c, replies: [] };
    });
    data.forEach((c) => {
      if (c.parentId) {
        map[c.parentId]?.replies.push(map[c._id]);
      } else {
        roots.push(map[c._id]);
      }
    });

    return {
      totalCount: data.length,
      comments: roots,
    };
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

export const useGetCommetsByPostId = (postId: string) => {
  return useQuery({
    queryKey: ["getCommetsByPostId", postId],
    queryFn: () => getCommetsByPostId(postId),
    enabled: !!postId,
  });
};
