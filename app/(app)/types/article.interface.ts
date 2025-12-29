import { IUser } from "@/types/interfaces/general/user.interface";

export interface IArticle {
  _id: string;
  title: string;
  text: string;
  tags: string[];
  viewsCount: number;
  user: IUser;
  comments: [];
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}
