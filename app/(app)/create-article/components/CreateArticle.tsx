"use client";

import { useAuthStore } from "@/state/authStore";
import CreateArticleBreadcrumbs from "./CreateArticleBreadcrumbs";
import CreateArticleForm from "./CreateArticleForm";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SecondarySpinner } from "@/components/ui/spinner";

const CreateArticle: React.FunctionComponent = () => {
  const { user, isHydrated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isHydrated && !user) {
      router.replace("/");
    }
  }, [user, isHydrated, router]);

  if (!isHydrated || !user) {
    return (
      <div className=" flex justify-center items-center h-full">
        <SecondarySpinner className=" size-8" />
      </div>
    );
  }

  return (
    <div className="max-w-200 mx-auto mb-8">
      <CreateArticleBreadcrumbs />
      <CreateArticleForm />
    </div>
  );
};

export default CreateArticle;
