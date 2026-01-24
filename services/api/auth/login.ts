import { axiosInstance } from "@/lib/axios/axiosInstance";
import { useAuthStore } from "@/state/authStore";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface ILoginRequest {
  email: string;
  password: string;
}

export const login = async (formData: ILoginRequest) => {
  try {
    const response = await axiosInstance.post("/login", formData);

    const data = response.data;

    const userData = {
      _id: data._id,
      fullName: data.fullName,
      email: data.email,
      avatarUrl: data?.avatarUrl ?? "",
    };

    useAuthStore.getState().setToken(data.token);
    useAuthStore.getState().setUser(userData);

    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<IApiError>;

      if (axiosError.response) {
        throw new Error(axiosError.response.data.message);
      }

      throw new Error("No response from server");
    }

    throw new Error("Unexpected error");
  }
};

export const useLogin = () => {
  return useMutation({
    mutationKey: ["login"],
    mutationFn: (formData: ILoginRequest) => login(formData),
  });
};
