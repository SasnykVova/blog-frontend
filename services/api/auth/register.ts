import { axiosInstance } from "@/lib/axios/axiosInstance";
import { useAuthStore } from "@/state/authStore";
import { IApiError } from "@/types/interfaces/general/api";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError } from "axios";

interface IRegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export const register = async (formData: IRegisterRequest) => {
  try {
    const response = await axiosInstance.post("/register", formData);

    const data = response.data;
    console.log(data);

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

export const useRegister = () => {
  return useMutation({
    mutationKey: ["register"],
    mutationFn: (formData: IRegisterRequest) => register(formData),
  });
};
